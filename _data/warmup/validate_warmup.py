"""Prüft alle Warm-Up-Datendateien unter _data/warmup/<gebiet>/<lernbereich>/<NN>-<sammlung>.yml.

Geprüft wird u. a.:
- check_id vorhanden und in _data/checks.json enthalten; Ordner und Dateiname passen zum Check
  (Lernbereich, zweistellige Nummer, Sammlung)
- keine Felder, die aus checks.json abgeleitet werden (titel, kompetenz, nummer, training_url, ...)
- bekannte Phasen, Bild- und Schritttypen
- auswahl: korrekt ist ein Index innerhalb der Optionen
- eingabe: jedes Feld hat eine numerische loesung
- zuordnen/markieren: Pflichtfelder vorhanden, markieren nur mit Matrix-Bild und gültigen Zeilen
- zeige: verweist nur auf vorhandene Punkt-/Eintrags-ids, Matrixzeilen/-spalten, Baumfelder 1–10,
  Felder 1–8 einer Vier-Felder-Tafel, Pfeile und Lücken eines Verflechtungsdiagramms
  bzw. Bereiche [a, b] und Werte mit 0 ≤ a ≤ b ≤ n (Histogramm, Zahlenstrahl)
- Modulseite lernbereiche/<gebiet>/<lernbereich>/warmup.md existiert
- kein "</script" in Texten (die Daten werden in <script type="application/json"> eingebettet)

Warnungen (ändern den Exit-Code nicht): Idee-Karte beginnt mit einer Frage, mehr als zwei Fragen
in der Idee-Phase, mehr als 15 Schritte insgesamt.

Aufruf: python _data/warmup/validate_warmup.py
Exit-Code 0 = alles in Ordnung, 1 = Probleme gefunden.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

import yaml

REPO_ROOT = Path(__file__).resolve().parents[2]
CHECKS_PATH = REPO_ROOT / "_data" / "checks.json"
WARMUP_ROOT = REPO_ROOT / "_data" / "warmup"
LERNBEREICHE_ROOT = REPO_ROOT / "lernbereiche"

TOP_LEVEL_KEYS = {"check_id", "abschluss", "karten"}
DERIVED_KEYS = {"titel", "kompetenz", "nummer", "training_url", "lernbereich_name"}
PHASES = {"orientierung", "vormachen", "mitmachen"}
STEP_TYPES = {"text", "aufdecken", "auswahl", "eingabe", "zuordnen", "markieren"}
QUESTION_TYPES = {"auswahl", "eingabe", "zuordnen", "markieren"}
MAX_IDEE_QUESTIONS = 2
MAX_STEPS = 15
VISUAL_TYPES = {"graph", "baum", "baum_allgemein", "matrix", "produkt", "verflechtung", "liste", "histogramm", "zahlenstrahl", "vierfelder", "venn"}
MATRIX_AREAS = {"A", "Ay"}
FLOW_PLACES = {"diagramm", "matrix"}
TREE_SLOTS = range(1, 11)
VFT_SLOTS = range(1, 9)
VENN_AREAS = {"a", "ab", "b", "n"}


def is_number(value) -> bool:
    return isinstance(value, (int, float)) and not isinstance(value, bool)


def is_index(value, length: int) -> bool:
    return isinstance(value, int) and not isinstance(value, bool) and 0 <= value < length


def is_number_matrix(value) -> bool:
    return (isinstance(value, list) and value and all(isinstance(z, list) and z for z in value)
            and len({len(z) for z in value}) == 1 and all(is_number(x) for z in value for x in z))


def iter_strings(value):
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        for item in value.values():
            yield from iter_strings(item)
    elif isinstance(value, list):
        for item in value:
            yield from iter_strings(item)


class Visual:
    """Was ein Bild über `zeige` ansprechen kann."""

    def __init__(self, spec, where: str, problems: list[str]):
        self.typ = None
        self.ids: set = set()
        self.area_ids: set = set()
        self.rows = 0
        self.cols = 0
        self.n = 0
        self.stufen: list[int] = []
        self.edges: set = set()
        self.has_matrices = False
        if spec is None:
            return
        if not isinstance(spec, dict):
            problems.append(f"{where}: visual ist kein Objekt")
            return
        self.typ = spec.get("typ")
        if self.typ not in VISUAL_TYPES:
            problems.append(f"{where}: unbekannter visual.typ {self.typ!r}")
            return
        if self.typ == "graph":
            if not spec.get("funktionen") and not spec.get("punkte"):
                problems.append(f"{where}: graph ohne funktionen und ohne punkte")
            for key in ("xSchritt", "ySchritt"):
                if key in spec and not (is_number(spec[key]) and spec[key] > 0):
                    problems.append(f"{where}: graph.{key} muss eine positive Zahl sein")
            for i, punkt in enumerate(spec.get("punkte") or []):
                if not isinstance(punkt, dict) or "id" not in punkt:
                    problems.append(f"{where}: graph.punkte[{i}] ohne id")
                    continue
                if punkt["id"] in self.ids:
                    problems.append(f"{where}: graph.punkte: id {punkt['id']!r} doppelt")
                self.ids.add(punkt["id"])
                if not (is_number(punkt.get("x")) and is_number(punkt.get("y"))):
                    problems.append(f"{where}: graph.punkte[{i}] ({punkt['id']!r}) ohne numerische x/y")
            for i, flaeche in enumerate(spec.get("flaechen") or []):
                if not isinstance(flaeche, dict) or "id" not in flaeche:
                    problems.append(f"{where}: graph.flaechen[{i}] ohne id")
                    continue
                if flaeche["id"] in self.area_ids:
                    problems.append(f"{where}: graph.flaechen: id {flaeche['id']!r} doppelt")
                self.area_ids.add(flaeche["id"])
                if not flaeche.get("term"):
                    problems.append(f"{where}: graph.flaechen[{i}] ({flaeche['id']!r}) ohne term")
                von, bis = flaeche.get("von"), flaeche.get("bis")
                if not (is_number(von) and is_number(bis) and von < bis):
                    problems.append(f"{where}: graph.flaechen[{i}] ({flaeche['id']!r}) braucht von < bis")
        elif self.typ == "liste":
            for i, eintrag in enumerate(spec.get("eintraege") or []):
                if not isinstance(eintrag, dict) or "id" not in eintrag:
                    problems.append(f"{where}: liste.eintraege[{i}] ohne id")
                    continue
                if eintrag["id"] in self.ids:
                    problems.append(f"{where}: liste.eintraege: id {eintrag['id']!r} doppelt")
                self.ids.add(eintrag["id"])
        elif self.typ == "matrix":
            zeilen = spec.get("zeilen")
            if not isinstance(zeilen, list) or not zeilen or not all(isinstance(z, list) for z in zeilen):
                problems.append(f"{where}: matrix.zeilen fehlt oder ist keine Liste von Zeilen")
                return
            self.rows = len(zeilen)
            self.cols = len(zeilen[0])
            if any(len(z) != self.cols for z in zeilen):
                problems.append(f"{where}: matrix.zeilen haben unterschiedlich viele Spalten")
            trenn = spec.get("trenn")
            if trenn is not None and trenn is not False and not is_index(trenn, self.cols):
                problems.append(f"{where}: matrix.trenn {trenn!r} außerhalb der Spalten")
            if "ops" in spec:
                self.check_ops(spec["ops"], f"{where}: matrix.ops", problems)
        elif self.typ == "produkt":
            a, b = spec.get("a"), spec.get("b")
            if not (is_number_matrix(a) and is_number_matrix(b)):
                problems.append(f"{where}: produkt braucht a und b als rechteckige Zahlenmatrizen")
                return
            if len(a[0]) != len(b):
                problems.append(f"{where}: produkt nicht definiert (Spalten von a {len(a[0])} ≠ Zeilen von b {len(b)})")
            self.rows, self.cols = len(a), len(b[0])
            namen = spec.get("namen")
            if namen is not None and not (isinstance(namen, list) and len(namen) == 3):
                problems.append(f"{where}: produkt.namen braucht drei Einträge (A, B, Ergebnis)")
            for pos in spec.get("sichtbar") or []:
                self.check_pos(pos, f"{where}: produkt.sichtbar", problems)
            if spec.get("markiere") is not None:
                self.check_pos(spec["markiere"], f"{where}: produkt.markiere", problems)
        elif self.typ == "verflechtung":
            stufen = spec.get("stufen")
            if not (isinstance(stufen, list) and len(stufen) == 3
                    and all(isinstance(s, list) and s and all(isinstance(n, str) for n in s) for s in stufen)):
                problems.append(f"{where}: verflechtung.stufen braucht drei nichtleere Listen von Namen")
                return
            self.stufen = [len(s) for s in stufen]
            for stufe in (1, 2):
                kanten = spec.get(f"stufe{stufe}")
                if not isinstance(kanten, list) or not kanten:
                    problems.append(f"{where}: verflechtung.stufe{stufe} fehlt oder ist leer")
                    continue
                for kante in kanten:
                    if not (isinstance(kante, list) and len(kante) == 3 and self.is_flow_pos([stufe, *kante[:2]])
                            and is_number(kante[2]) and kante[2] > 0):
                        problems.append(f"{where}: verflechtung.stufe{stufe} enthält {kante!r} "
                                        "(erwartet [von, nach, wert] mit Indizes ab 0 und wert > 0)")
                    elif (stufe, kante[0], kante[1]) in self.edges:
                        problems.append(f"{where}: verflechtung.stufe{stufe}: Pfeil {kante[:2]!r} doppelt")
                    else:
                        self.edges.add((stufe, kante[0], kante[1]))
            matrizen = spec.get("matrizen")
            if matrizen is not None and not (isinstance(matrizen, list) and len(matrizen) == 2
                                             and all(isinstance(name, str) for name in matrizen)):
                problems.append(f"{where}: verflechtung.matrizen braucht zwei Namen (Stufe 1, Stufe 2)")
            self.has_matrices = matrizen is not None
            if "matrizen_zeigen" in spec and not (isinstance(spec["matrizen_zeigen"], bool) and self.has_matrices):
                problems.append(f"{where}: verflechtung.matrizen_zeigen muss true oder false sein und braucht matrizen")
            belegt = set()
            for i, luecke in enumerate(spec.get("luecken") or []):
                ort = luecke.get("ort") if isinstance(luecke, dict) else None
                pos = [luecke.get(key) for key in ("stufe", "von", "nach")] if isinstance(luecke, dict) else None
                if not (pos and isinstance(luecke.get("name"), str) and luecke["name"]
                        and self.is_flow_pos(pos) and ort in FLOW_PLACES):
                    problems.append(f"{where}: verflechtung.luecken[{i}] braucht name, stufe, von, nach und "
                                    "ort (diagramm oder matrix)")
                    continue
                if luecke["name"] in self.ids:
                    problems.append(f"{where}: verflechtung.luecken: name {luecke['name']!r} doppelt")
                self.ids.add(luecke["name"])
                if tuple(pos) in belegt:
                    problems.append(f"{where}: verflechtung.luecken[{i}]: Stelle {pos!r} doppelt")
                belegt.add(tuple(pos))
                if ort == "diagramm" and tuple(pos) not in self.edges:
                    problems.append(f"{where}: verflechtung.luecken[{i}]: an {pos!r} gibt es keinen Pfeil")
                if ort == "matrix" and not self.has_matrices:
                    problems.append(f"{where}: verflechtung.luecken[{i}]: ort matrix braucht matrizen")
        elif self.typ == "baum":
            for key in ("pa", "pba", "pbna"):
                if not is_number(spec.get(key)):
                    problems.append(f"{where}: baum.{key} fehlt oder ist keine Zahl")
            for slot in spec.get("gegeben") or []:
                if slot not in TREE_SLOTS:
                    problems.append(f"{where}: baum.gegeben enthält {slot!r} (erlaubt 1–10)")
        elif self.typ == "vierfelder":
            innen = spec.get("innen")
            if not (isinstance(innen, list) and len(innen) == 4 and all(is_number(v) and 0 <= v <= 1 for v in innen)):
                problems.append(f"{where}: vierfelder.innen braucht vier Wahrscheinlichkeiten (Felder ①–④)")
            elif abs(sum(innen) - 1) > 1e-9:
                problems.append(f"{where}: vierfelder.innen ergeben zusammen {sum(innen)!r} statt 1")
            for slot in spec.get("gegeben") or []:
                if slot not in VFT_SLOTS:
                    problems.append(f"{where}: vierfelder.gegeben enthält {slot!r} (erlaubt 1–8)")
            for key in ("spalten", "zeilen"):
                if key in spec and not (isinstance(spec[key], list) and len(spec[key]) == 2
                                        and all(isinstance(x, str) for x in spec[key])):
                    problems.append(f"{where}: vierfelder.{key} braucht zwei Beschriftungen")
        elif self.typ == "venn":
            self.check_venn(spec.get("markiert", []), f"{where}: venn.markiert", problems)
        elif self.typ == "baum_allgemein":
            if not isinstance(spec.get("baum"), str) or not spec["baum"].strip():
                problems.append(f"{where}: baum_allgemein.baum fehlt (Kurzschreibweise als Text)")
        elif self.typ in ("histogramm", "zahlenstrahl"):
            n = spec.get("n")
            p = spec.get("p")
            if not (isinstance(n, int) and not isinstance(n, bool) and n > 0):
                problems.append(f"{where}: {self.typ}.n fehlt oder ist keine positive ganze Zahl")
                return
            self.n = n
            if self.typ == "histogramm" or p is not None:
                self.check_p(p, f"{where}: {self.typ}.p", problems)
            if self.typ == "histogramm":
                if "kumuliert" in spec and not isinstance(spec["kumuliert"], bool):
                    problems.append(f"{where}: histogramm.kumuliert muss true oder false sein")
                if "p_anzeigen" in spec and not isinstance(spec["p_anzeigen"], bool):
                    problems.append(f"{where}: histogramm.p_anzeigen muss true oder false sein")
                k_min = spec.get("kMin", 0)
                k_max = spec.get("kMax", n)
                if not (is_index(k_min, n + 1) and is_index(k_max, n + 1) and k_min < k_max):
                    problems.append(f"{where}: histogramm.kMin/kMax müssen ganze Zahlen mit 0 ≤ kMin < kMax ≤ n sein")
                self.check_ranges(spec.get("gegen"), f"{where}: histogramm.gegen", problems)
                self.check_ks(spec.get("werte"), f"{where}: histogramm.werte", problems)
            else:
                self.check_marke(spec.get("marke"), f"{where}: zahlenstrahl.marke", problems)
            self.check_ranges(spec.get("bereiche"), f"{where}: {self.typ}.bereiche", problems)

    @staticmethod
    def check_p(p, where: str, problems: list[str]) -> None:
        if not (is_number(p) and 0 < p < 1):
            problems.append(f"{where} fehlt oder liegt nicht zwischen 0 und 1")

    def check_marke(self, marke, where: str, problems: list[str]) -> None:
        if marke is not None and not (is_number(marke) and 0 <= marke <= self.n):
            problems.append(f"{where} {marke!r} liegt nicht zwischen 0 und {self.n}")

    def check_ks(self, ks, where: str, problems: list[str]) -> None:
        if ks is None:
            return
        if not isinstance(ks, list) or not all(is_index(k, self.n + 1) for k in ks):
            problems.append(f"{where} muss eine Liste ganzer Zahlen von 0 bis {self.n} sein")

    def check_ranges(self, ranges, where: str, problems: list[str]) -> None:
        if ranges is None:
            return
        if not isinstance(ranges, list):
            problems.append(f"{where} ist keine Liste von Bereichen [a, b]")
            return
        for rng in ranges:
            if not (isinstance(rng, list) and len(rng) == 2 and all(is_index(v, self.n + 1) for v in rng)
                    and rng[0] <= rng[1]):
                problems.append(f"{where} enthält {rng!r} (erwartet [a, b] mit 0 ≤ a ≤ b ≤ {self.n})")

    def check_venn(self, markiert, where: str, problems: list[str]) -> None:
        if not isinstance(markiert, list) or not all(r in VENN_AREAS for r in markiert):
            problems.append(f"{where}: Liste aus a, ab, b, n erwartet ([] = keine Fläche)")

    def check_pos(self, pos, where: str, problems: list[str]) -> None:
        if not (isinstance(pos, list) and len(pos) == 2 and is_index(pos[0], self.rows) and is_index(pos[1], self.cols)):
            problems.append(f"{where}: {pos!r} ist kein Eintrag [i, j] des Ergebnisses ({self.rows}×{self.cols}, ab 0)")

    def is_flow_pos(self, pos) -> bool:
        """[stufe, von, nach]: Stufe 1 oder 2, Indizes der Güter ab 0."""
        return (isinstance(pos, list) and len(pos) == 3 and pos[0] in (1, 2) and not isinstance(pos[0], bool)
                and is_index(pos[1], self.stufen[pos[0] - 1]) and is_index(pos[2], self.stufen[pos[0]]))

    def check_ops(self, ops, where: str, problems: list[str]) -> None:
        if not isinstance(ops, list) or len(ops) > self.rows or not all(isinstance(op, str) for op in ops):
            problems.append(f"{where}: Liste von höchstens {self.rows} Texten erwartet ('' = keine Umformung)")

    def check_zeige(self, zeige, where: str, problems: list[str]) -> None:
        if not isinstance(zeige, dict):
            problems.append(f"{where}: zeige ist kein Objekt")
            return
        if self.typ is None:
            problems.append(f"{where}: zeige ohne visual auf der Karte")
            return
        allowed = {
            "graph": {"punkte", "flaechen"},
            "liste": {"eintraege"},
            "matrix": {"zeilen", "spalten", "bereich", "werte", "ops"},
            "produkt": {"markiere", "eintraege", "alle", "rechnung"},
            "verflechtung": {"markiere", "nur", "loese", "matrizen"},
            "baum": {"slots"},
            "baum_allgemein": {"baum"},
            "vierfelder": {"slots", "markiere", "bezug"},
            "venn": {"markiert"},
            "histogramm": {"bereiche", "gegen", "werte", "p"},
            "zahlenstrahl": {"bereiche", "marke", "p"},
        }.get(self.typ, set())
        for key in zeige:
            if key not in allowed:
                problems.append(f"{where}: zeige.{key} passt nicht zu visual.typ {self.typ!r}")
        if self.typ in ("graph", "liste"):
            key = "punkte" if self.typ == "graph" else "eintraege"
            for ref in zeige.get(key) or []:
                if ref not in self.ids:
                    problems.append(f"{where}: zeige.{key} verweist auf unbekannte id {ref!r}")
            if self.typ == "graph" and "flaechen" in zeige:
                if not isinstance(zeige["flaechen"], list):
                    problems.append(f"{where}: zeige.flaechen muss eine Liste sein, für „keine Fläche“ [] schreiben")
                else:
                    for ref in zeige["flaechen"]:
                        if ref not in self.area_ids:
                            problems.append(f"{where}: zeige.flaechen verweist auf unbekannte id {ref!r}")
        elif self.typ == "matrix":
            for ref in zeige.get("zeilen") or []:
                if not is_index(ref, self.rows):
                    problems.append(f"{where}: zeige.zeilen enthält {ref!r} (Matrix hat {self.rows} Zeilen)")
            for ref in zeige.get("spalten") or []:
                if not is_index(ref, self.cols):
                    problems.append(f"{where}: zeige.spalten enthält {ref!r} (Matrix hat {self.cols} Spalten)")
            if "bereich" in zeige and zeige["bereich"] not in MATRIX_AREAS:
                problems.append(f"{where}: zeige.bereich {zeige['bereich']!r} (erlaubt A, Ay)")
            if "werte" in zeige:
                werte = zeige["werte"]
                if not (isinstance(werte, list) and len(werte) == self.rows
                        and all(isinstance(z, list) and len(z) == self.cols for z in werte)):
                    problems.append(f"{where}: zeige.werte muss {self.rows}×{self.cols} sein wie die Matrix")
            if "ops" in zeige:
                self.check_ops(zeige["ops"], f"{where}: zeige.ops", problems)
        elif self.typ == "produkt":
            if zeige.get("markiere") is not None:
                self.check_pos(zeige["markiere"], f"{where}: zeige.markiere", problems)
            for pos in zeige.get("eintraege") or []:
                self.check_pos(pos, f"{where}: zeige.eintraege", problems)
        elif self.typ == "verflechtung":
            if not self.stufen:
                return
            if "markiere" in zeige:
                if not isinstance(zeige["markiere"], list):
                    problems.append(f"{where}: zeige.markiere muss eine Liste sein, für „keine Markierung“ [] schreiben")
                else:
                    for pos in zeige["markiere"]:
                        if not self.is_flow_pos(pos):
                            problems.append(f"{where}: zeige.markiere enthält {pos!r} (erwartet [stufe, von, nach], Indizes ab 0)")
            if "nur" in zeige:
                if zeige["nur"] not in FLOW_PLACES or "markiere" not in zeige:
                    problems.append(f"{where}: zeige.nur (diagramm oder matrix) gehört zu zeige.markiere")
                elif zeige["nur"] == "matrix" and not self.has_matrices:
                    problems.append(f"{where}: zeige.nur matrix braucht verflechtung.matrizen")
            for ref in zeige.get("loese") or []:
                if ref not in self.ids:
                    problems.append(f"{where}: zeige.loese verweist auf unbekannte Lücke {ref!r}")
            if "matrizen" in zeige and not (isinstance(zeige["matrizen"], bool) and self.has_matrices):
                problems.append(f"{where}: zeige.matrizen muss true oder false sein und braucht verflechtung.matrizen")
        elif self.typ == "venn":
            self.check_venn(zeige.get("markiert"), f"{where}: zeige.markiert", problems)
        elif self.typ == "baum_allgemein":
            if not isinstance(zeige.get("baum"), str):
                problems.append(f"{where}: zeige.baum muss die Kurzschreibweise als Text sein")
        elif self.typ == "vierfelder":
            for key in ("slots", "markiere", "bezug"):
                if key in zeige and not isinstance(zeige[key], list):
                    problems.append(f"{where}: zeige.{key} muss eine Liste sein, für „keine Markierung“ [] schreiben")
                    continue
                for ref in zeige.get(key) or []:
                    if ref not in VFT_SLOTS:
                        problems.append(f"{where}: zeige.{key} enthält {ref!r} (erlaubt 1–8)")
        elif self.typ == "baum":
            for ref in zeige.get("slots") or []:
                if ref not in TREE_SLOTS:
                    problems.append(f"{where}: zeige.slots enthält {ref!r} (erlaubt 1–10)")
        elif self.typ in ("histogramm", "zahlenstrahl"):
            for key in ("bereiche", "gegen"):
                if key not in zeige:
                    continue
                if zeige[key] is None:
                    problems.append(f"{where}: zeige.{key} ist leer, für „keine Markierung“ [] schreiben")
                else:
                    self.check_ranges(zeige[key], f"{where}: zeige.{key}", problems)
            if "werte" in zeige:
                self.check_ks(zeige["werte"], f"{where}: zeige.werte", problems)
            if "marke" in zeige:
                self.check_marke(zeige["marke"], f"{where}: zeige.marke", problems)
            if "p" in zeige:
                self.check_p(zeige["p"], f"{where}: zeige.p", problems)
            if not zeige:
                problems.append(f"{where}: zeige ist leer")


def validate_step(step, where: str, visual: Visual, problems: list[str]) -> None:
    if not isinstance(step, dict):
        problems.append(f"{where}: Schritt ist kein Objekt")
        return
    typ = step.get("typ")
    if typ not in STEP_TYPES:
        problems.append(f"{where}: unbekannter typ {typ!r}")
        return

    if typ == "text" and not step.get("text"):
        problems.append(f"{where}: text-Schritt ohne text")
    elif typ == "aufdecken" and not step.get("text"):
        problems.append(f"{where}: aufdecken ohne text")
    elif typ == "auswahl":
        optionen = step.get("optionen")
        if not isinstance(optionen, list) or len(optionen) < 2:
            problems.append(f"{where}: auswahl braucht mindestens zwei optionen")
        elif not is_index(step.get("korrekt"), len(optionen)):
            problems.append(
                f"{where}: korrekt {step.get('korrekt')!r} außerhalb der Optionen (0–{len(optionen) - 1})"
            )
    elif typ == "eingabe":
        felder = step.get("felder")
        if not isinstance(felder, list) or not felder:
            problems.append(f"{where}: eingabe ohne felder")
        else:
            for i, feld in enumerate(felder):
                if not isinstance(feld, dict):
                    problems.append(f"{where}: felder[{i}] ist kein Objekt")
                    continue
                if "loesung" not in feld:
                    problems.append(f"{where}: felder[{i}] ohne loesung")
                elif not is_number(feld["loesung"]):
                    problems.append(f"{where}: felder[{i}].loesung {feld['loesung']!r} ist keine Zahl")
                if "toleranz" in feld and not (is_number(feld["toleranz"]) and feld["toleranz"] >= 0):
                    problems.append(f"{where}: felder[{i}].toleranz ist keine nichtnegative Zahl")
                if "zeige" in feld:
                    visual.check_zeige(feld["zeige"], f"{where}.felder[{i}]", problems)
    elif typ == "zuordnen":
        paare = step.get("paare")
        if not isinstance(paare, list) or len(paare) < 2:
            problems.append(f"{where}: zuordnen braucht mindestens zwei paare")
        else:
            for i, paar in enumerate(paare):
                if not isinstance(paar, dict) or not paar.get("links") or not paar.get("rechts"):
                    problems.append(f"{where}: paare[{i}] ohne links/rechts")
    elif typ == "markieren":
        if visual.typ != "matrix":
            problems.append(f"{where}: markieren braucht visual.typ matrix")
        korrekt = step.get("korrekt")
        if not isinstance(korrekt, list):
            problems.append(f"{where}: markieren.korrekt ist keine Liste von Zeilen")
        elif visual.typ == "matrix":
            for ref in korrekt:
                if not is_index(ref, visual.rows):
                    problems.append(f"{where}: markieren.korrekt enthält {ref!r} (Matrix hat {visual.rows} Zeilen)")
        if step.get("bereich", "A") not in MATRIX_AREAS:
            problems.append(f"{where}: markieren.bereich {step.get('bereich')!r} (erlaubt A, Ay)")

    if "zeige" in step:
        visual.check_zeige(step["zeige"], where, problems)
    if "vorher" in step:
        visual.check_zeige(step["vorher"], f"{where}.vorher", problems)


def validate_file(path: Path, checks_by_id: dict) -> list[str]:
    problems: list[str] = []
    try:
        data = yaml.safe_load(path.read_text(encoding="utf-8"))
    except (OSError, yaml.YAMLError) as error:
        return [f"nicht lesbar/parsebar: {error}"]
    if not isinstance(data, dict):
        return ["Datei enthält kein Objekt"]

    for key in data:
        if key in DERIVED_KEYS:
            problems.append(f"Feld {key!r} wird aus checks.json abgeleitet und gehört nicht in die Datei")
        elif key not in TOP_LEVEL_KEYS:
            problems.append(f"unbekanntes Feld {key!r}")

    check_id = data.get("check_id")
    check = checks_by_id.get(check_id) if isinstance(check_id, str) else None
    if not check_id:
        problems.append("check_id fehlt")
    elif check is None:
        problems.append(f"check_id {check_id!r} fehlt in _data/checks.json")
    else:
        expected_dir = f"{check['Gebiet']}/{check['Lernbereich']}"
        expected_name = f"{int(check['Nummer']):02d}-{check['Sammlung']}.yml"
        actual_dir = path.parent.relative_to(WARMUP_ROOT).as_posix()
        if actual_dir != expected_dir or path.name != expected_name:
            problems.append(f"Pfad passt nicht zum Check, erwartet _data/warmup/{expected_dir}/{expected_name}")
        page = LERNBEREICHE_ROOT / check["Gebiet"] / check["Lernbereich"] / "warmup.md"
        if not page.is_file():
            problems.append(f"Modulseite fehlt: {page.relative_to(REPO_ROOT).as_posix()}")

    if not isinstance(data.get("abschluss"), str) or not data["abschluss"].strip():
        problems.append("abschluss fehlt oder ist leer")

    karten = data.get("karten")
    if not isinstance(karten, list) or not karten:
        problems.append("karten fehlt oder ist leer")
        karten = []

    for k, karte in enumerate(karten, start=1):
        where = f"Karte {k}"
        if not isinstance(karte, dict):
            problems.append(f"{where}: kein Objekt")
            continue
        if karte.get("phase") not in PHASES:
            problems.append(f"{where}: unbekannte phase {karte.get('phase')!r}")
        if not karte.get("titel"):
            problems.append(f"{where}: titel fehlt")
        visual = Visual(karte.get("visual"), where, problems)
        schritte = karte.get("schritte")
        if not isinstance(schritte, list) or not schritte:
            problems.append(f"{where}: schritte fehlt oder ist leer")
            continue
        for s, schritt in enumerate(schritte, start=1):
            validate_step(schritt, f"{where}, Schritt {s}", visual, problems)

    if any(re.search(r"</script", text, re.IGNORECASE) for text in iter_strings(data)):
        problems.append('Text enthält "</script" (bricht die Einbettung als JSON)')

    return problems


def collect_warnings(data) -> list[str]:
    """Didaktische Richtwerte aus dem README (Leitlinien 1 und 2); ändern den Exit-Code nicht."""
    warnings: list[str] = []
    karten = data.get("karten") if isinstance(data, dict) else None
    if not isinstance(karten, list):
        return warnings
    total_steps = 0
    idee_questions = 0
    for k, karte in enumerate(karten, start=1):
        if not isinstance(karte, dict) or not isinstance(karte.get("schritte"), list):
            continue
        schritte = [s for s in karte["schritte"] if isinstance(s, dict)]
        total_steps += len(schritte)
        if karte.get("phase") != "orientierung":
            continue
        if schritte and schritte[0].get("typ") in QUESTION_TYPES:
            warnings.append(f"Karte {k} (Idee) beginnt mit einer Frage statt mit einer Erklärung")
        idee_questions += sum(1 for s in schritte if s.get("typ") in QUESTION_TYPES)
    if idee_questions > MAX_IDEE_QUESTIONS:
        warnings.append(f"Idee-Phase enthält {idee_questions} Fragen (Richtwert höchstens {MAX_IDEE_QUESTIONS})")
    if total_steps > MAX_STEPS:
        warnings.append(f"{total_steps} Schritte (Richtwert höchstens {MAX_STEPS})")
    return warnings


def main() -> int:
    checks = json.loads(CHECKS_PATH.read_text(encoding="utf-8"))
    checks_by_id = {c.get("check_id"): c for c in checks if isinstance(c, dict)}

    files = sorted(WARMUP_ROOT.glob("*/*/*.yml")) + sorted(WARMUP_ROOT.glob("*/*/*.yaml"))
    stray = sorted(WARMUP_ROOT.glob("*.y*ml")) + sorted(WARMUP_ROOT.glob("*/*.y*ml"))
    total_problems = 0
    total_warnings = 0

    for path in stray:
        print(f"FEHLER {path.relative_to(REPO_ROOT).as_posix()}: Datendatei gehört nach _data/warmup/<gebiet>/<lernbereich>/")
        total_problems += 1

    for path in files:
        rel = path.relative_to(REPO_ROOT).as_posix()
        problems = validate_file(path, checks_by_id)
        try:
            warnings = collect_warnings(yaml.safe_load(path.read_text(encoding="utf-8")))
        except (OSError, yaml.YAMLError):
            warnings = []
        if problems:
            total_problems += len(problems)
            print(f"FEHLER {rel}")
            for problem in problems:
                print(f"  - {problem}")
        else:
            print(f"ok     {rel}")
        total_warnings += len(warnings)
        for warning in warnings:
            print(f"  WARNUNG {warning}")

    print()
    if total_warnings:
        print(f"{total_warnings} Warnung(en) zu didaktischen Richtwerten (siehe README, Leitlinien 1 und 2).")
    if total_problems:
        print(f"{len(files)} Warm-Up-Dateien geprüft, {total_problems} Problem(e).")
        return 1
    print(f"{len(files)} Warm-Up-Dateien geprüft, keine Probleme.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
