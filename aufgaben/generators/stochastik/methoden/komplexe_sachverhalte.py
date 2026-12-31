"""Bedingte Wahrscheinlichkeiten in komplexen Sachverhalten.

Szenarien und Löser stammen aus ``baumdiagramm_komplex`` (mehr als zwei
Ausgänge, endende Pfade, wiederholte Versuche). Jede Aufgabe hat denselben
Aufbau (questionOrder: fixed):

  1. Baumwahl A–D (MC)
  2. Normal: Anteil innerhalb einer Gruppe (Kante, bevorzugt rückwärts berechnet)
     Gleichung: unbekannter Anteil einer Gruppe der ersten Stufe
  3. Anteil einer Gruppe der ersten Stufe innerhalb eines Ereignisses
     (Bedingung gegen die Baumrichtung, nicht direkt ablesbar)
  4. wie 3, mit anderem Ereignis oder anderer Gruppe
  5. Behauptung zur stochastischen (Un-)Abhängigkeit von Gruppe und Ereignis,
     im Sachkontext formuliert (MC)

Aufgabenarten:
  - normal: Angaben wie in ``baumdiagramm_komplex`` (schrittweise lösbar)
  - Gleichung (nur Bäume mit zwei Gruppen auf der ersten Stufe, jede zweite
    Aufgabe dort): Alle Äste ab Stufe 2 sind gegeben, der Anteil der ersten
    Stufe fehlt; gegeben ist stattdessen die Wahrscheinlichkeit eines
    Ereignisses. Der Anteil folgt aus einer linearen Gleichung.

Etwa ein Drittel der Aufgaben ist so gezogen, dass Gruppe und Ereignis der
Behauptung tatsächlich stochastisch unabhängig sind.
"""

from __future__ import annotations

import random
from fractions import Fraction

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc, numerical_stochastik_calc
from aufgaben.generators.stochastik.mehrstufige_zufallsexperimente._baum_kern import (
    Angabe,
    loese,
    wahre_werte,
)
from aufgaben.generators.stochastik.mehrstufige_zufallsexperimente.baumdiagramm_komplex import (
    _BRUCH_TEXT,
    _PARTIKEL,
    SZENARIEN,
    BaumdiagrammKomplexGenerator,
    _ganz,
    _kandidaten,
    _nebensatz,
    _Szenariohelfer,
    _waehle_angaben,
    _waehle_n,
)
from aufgaben.generators.base import TaskGenerator

_VERBEN_SG = {
    "ist", "wird", "nimmt", "nutzt", "besteht", "fällt", "muss", "braucht",
    "erreicht", "trainiert", "bleibt", "geht",
}


# Szenarien, deren Einzelaussagen nicht zum Subjekt passen (Bibliothek: Subjekt „ein Besuch“,
# Aussagen über Ausleihen): ob-Sätze für die Unabhängigkeitsbehauptung direkt hinterlegt.
_OB_SAETZE = {
    "bibliothek": (
        {"ist eine verspätet zurückgegebene Ausleihe":
             "bei einem Besuch etwas ausgeliehen und verspätet zurückgegeben wird",
         "ist eine rechtzeitig zurückgegebene Ausleihe":
             "bei einem Besuch etwas ausgeliehen und rechtzeitig zurückgegeben wird"},
        {"B": "dabei Bücher ausgeliehen werden",
         "M": "dabei andere Medien ausgeliehen werden",
         "N": "dabei nichts ausgeliehen wird"},
    ),
}


# Gruppen der ersten Stufe, die im Baum enden und deshalb keinen Eintrag in gruppe_gen haben
_GRUPPE_GEN = {
    ("fahrpruefung", "B"): "der im ersten Versuch erfolgreichen Fahrschüler",
    ("qualitaet", "F"): "der bei der ersten Prüfung fehlerfreien Teile",
}

# Ereignisse, die als Relativsatz zu „Besuche“ schief klingen
_UNTER_ALLEN = {
    ("bibliothek", "sind verspätet zurückgegebene Ausleihen"): "allen verspätet zurückgegebenen Ausleihen",
    ("bibliothek", "sind rechtzeitig zurückgegebene Ausleihen"): "allen rechtzeitig zurückgegebenen Ausleihen",
}


def _dativ_plural(der_alle: str) -> str:
    """„der Mitglieder“ -> „Mitgliedern“."""
    nomen = der_alle.removeprefix("der ")
    return nomen if nomen.endswith("n") else nomen + "n"


def _ans_ende(teil: str) -> str:
    """„nimmt an Wettkämpfen teil“ -> „an Wettkämpfen teilnimmt“."""
    woerter = teil.split()
    finit, rest = woerter[0], woerter[1:]
    if rest and rest[-1] in _PARTIKEL:
        return " ".join(rest[:-1] + [rest[-1] + finit])
    return " ".join(rest + [finit])


def _nebensatz_sg(praedikat: str) -> str:
    """Singular-Prädikat in Nebensatzstellung für „ob …“."""
    teile = praedikat.split(" und ")
    if len(teile) > 1 and all(t.split()[0] in _VERBEN_SG for t in teile):
        return " und ".join(_ans_ende(t) for t in teile)
    if praedikat.split()[0] not in _VERBEN_SG:
        raise ValueError(f"Unbekanntes Verb: {praedikat!r}")
    return _ans_ende(praedikat)


def _paare_unabhaengigkeit(h: _Szenariohelfer):
    """(Ereignis, Blätter, Gruppe) mit echter Überschneidung: Das Ereignis liegt
    weder ganz in der Gruppe noch ganz außerhalb, und die Gruppe nicht ganz im
    Ereignis. Nur dann ist Unabhängigkeit überhaupt möglich."""
    paare = []
    for e, bl in h.ereignisse:
        for g in h.baum.kinder(()):
            in_g = [b for b in bl if b[0] == g[0]]
            blaetter_g = [b for b in h.baum.blaetter() if b[0] == g[0]]
            if not in_g or len(in_g) == len(bl) or len(in_g) == len(blaetter_g):
                continue
            paare.append((e, bl, g[0]))
    return paare


def _wkt(werte: dict, blaetter) -> Fraction:
    return sum((werte[("q", b)] for b in blaetter), Fraction(0))


def _ist_unabhaengig(h, werte, paar) -> bool:
    e, bl, g = paar
    p_e = _wkt(werte, bl)
    p_g = _wkt(werte, [b for b in h.baum.blaetter() if b[0] == g])
    p_ge = _wkt(werte, [b for b in bl if b[0] == g])
    return p_ge == p_g * p_e


class KomplexeSachverhalteGenerator(TaskGenerator):
    generator_key = "stochastik.methoden.komplexe_sachverhalte"

    def __init__(self) -> None:
        super().__init__()
        self.komplex = BaumdiagrammKomplexGenerator()

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        helfer = [_Szenariohelfer(sz) for sz in SZENARIEN]
        reihenfolge: list[_Szenariohelfer] = []
        while len(reihenfolge) < count:
            runde = list(helfer)
            rng.shuffle(runde)
            reihenfolge.extend(runde)
        zaehler: dict[str, int] = {}
        tasks = []
        for index, h in enumerate(reihenfolge[:count]):
            k = zaehler.get(h.sz.key, 0)
            zaehler[h.sz.key] = k + 1
            zwei_gruppen = len(h.baum.kinder(())) == 2
            gleichung = zwei_gruppen and k % 2 == 1
            unabhaengig = index % 3 == 0
            tasks.append(self._aufgabe(rng, h, gleichung, unabhaengig))
        return tasks

    # -- eine Aufgabe ---------------------------------------------------------

    def _aufgabe(self, rng, h: _Szenariohelfer, gleichung: bool, unabhaengig: bool) -> Task:
        paare = _paare_unabhaengigkeit(h)
        for versuch in range(4000):
            ziel_unabh = unabhaengig and versuch < 3500
            kanten = h.ziehe_kanten(rng)
            if kanten is None:
                continue
            werte = wahre_werte(h.baum, kanten)
            unabh_paare = [p for p in paare if _ist_unabhaengig(h, werte, p)]
            if ziel_unabh and not unabh_paare:
                continue
            if gleichung:
                auswahl = self._angaben_gleichung(rng, h, kanten, werte)
            else:
                auswahl = self._angaben_normal(rng, h, kanten, werte)
            if auswahl is None:
                continue
            angaben, n, f2 = auswahl
            task = self._baue(rng, h, kanten, werte, angaben, n, f2, gleichung, paare, unabh_paare, ziel_unabh)
            if task is not None:
                return task
        raise RuntimeError(f"Keine gültige Aufgabe für Szenario {h.sz.key}")

    def _angaben_normal(self, rng, h, kanten, werte):
        for _ in range(5):
            auswahl = _waehle_angaben(rng, h, _kandidaten(h, kanten, werte), True)
            if auswahl is None:
                auswahl = _waehle_angaben(rng, h, _kandidaten(h, kanten, werte), False)
            if auswahl is None:
                return None
            angaben, loesung = auswahl
            n = _waehle_n(rng, h.sz, angaben)
            if n is None:
                continue
            gegebene = {a.ziel[0] for a in angaben if a.art == "kante"}
            kand = [p for p in h.baum.knoten() if len(p) >= 2 and p not in gegebene]
            if not kand:
                continue
            rueck = {s.groesse[1] for s in loesung.schritte if s.regel == "division" and s.groesse[0] == "e"}
            f2 = rng.choice([p for p in kand if p in rueck] or kand)
            return angaben, n, ("kante", f2)
        return None

    def _angaben_gleichung(self, rng, h, kanten, werte):
        baum = h.baum
        g1, g2 = baum.kinder(())
        # je innerem Knoten ab Stufe 1 alle Äste bis auf einen (in Prozent)
        angaben = []
        for p in baum.innere():
            if len(p) == 0:
                continue
            kinder = baum.kinder(p)
            weglassen = rng.choice(kinder)
            for k in kinder:
                if k != weglassen:
                    angaben.append(Angabe("kante", (k,), kanten[k], "prozent"))
        # Ereignis, dessen Anteil in beiden Gruppen verschieden ist
        kand = []
        for e, bl in h.ereignisse:
            a = _wkt(werte, [b for b in bl if b[0] == g1[0]]) / kanten[g1]
            b = _wkt(werte, [b for b in bl if b[0] == g2[0]]) / kanten[g2]
            # Fällt das Ereignis mit einer Gruppe zusammen, stünde der gesuchte Anteil schon im Text
            if abs(a - b) >= Fraction(1, 10) and {a, b} != {0, 1}:
                kand.append((e, bl))
        if not kand:
            return None
        e, bl = rng.choice(kand)
        angaben.append(Angabe("summe", bl, _wkt(werte, bl), "prozent"))
        if not loese(baum, angaben + [Angabe("kante", (g1,), kanten[g1], "prozent")]).vollstaendig:
            return None
        n = rng.choice(h.sz.n_werte)
        gruppe = rng.choice([g1, g2])
        return angaben, n, ("gruppe", gruppe)

    def _baue(self, rng, h, kanten, werte, angaben, n, f2, gleichung, paare, unabh_paare, ziel_unabh):
        sz, baum = h.sz, h.baum

        # Fragen 3 und 4: Anteil einer Gruppe innerhalb eines Ereignisses
        bedingt = []
        for e, bl in h.ereignisse:
            gruppen = sorted({b[0] for b in bl})
            if len(gruppen) < 2:
                continue
            for g in gruppen:
                wert = _wkt(werte, [b for b in bl if b[0] == g]) / _wkt(werte, bl)
                if 0 < wert < 1:
                    bedingt.append((e, bl, g, wert))
        if len(bedingt) < 2:
            return None
        rng.shuffle(bedingt)
        f3 = bedingt[0]
        andere = [p for p in bedingt[1:] if p[1] != f3[1]] or bedingt[1:]
        f4 = andere[0]
        if f4[3] == f3[3]:
            return None

        # Frage 5: Behauptung zur (Un-)Abhängigkeit
        if not paare:
            return None
        if ziel_unabh and unabh_paare:
            f5 = rng.choice(unabh_paare)
        else:
            abh = [p for p in paare if p not in unabh_paare]
            if not abh:
                return None
            f5 = rng.choice(abh)
        ist_unabh = f5 in unabh_paare
        behaupte_unabh = rng.random() < 0.5
        e5, _, g5 = f5
        if sz.key in _OB_SAETZE:
            ob_ereignis, ob_gruppe = _OB_SAETZE[sz.key]
            ob_e = f"Ob {ob_ereignis[e5.sg]}"
            ob_g = f"ob {ob_gruppe[g5]}"
        else:
            subjekt, pronomen = sz.subjekt
            ob_e = f"Ob {subjekt} {_nebensatz_sg(e5.sg)}"
            ob_g = f"ob {pronomen} {_nebensatz_sg(sz.sg[g5])}"
        if behaupte_unabh:
            satz5 = f"{ob_e}, ist stochastisch unabhängig davon, {ob_g}."
        else:
            satz5 = f"{ob_e}, hängt stochastisch davon ab, {ob_g}."
        richtig5 = behaupte_unabh == ist_unabh

        # Sachtext
        bruch_texte = {
            a.ziel[0]: rng.choice([
                (t, num) for t, num, nur_personen in _BRUCH_TEXT[a.wert]
                if sz.personen or not nur_personen
            ])
            for a in angaben if a.darstellung == "bruch"
        }

        def ordnung(a):
            if a.art == "summe":
                return (9, ())
            return (len(a.ziel[0]), baum.knoten().index(a.ziel[0]))

        saetze = [h.satz(a, n, bruch_texte) for a in sorted(angaben, key=ordnung)]
        einleitung = " ".join(
            [sz.intro, sz.gesamt.format(N=_ganz(n))]
            + saetze
        )

        # Frage 2
        art2, ziel2 = f2
        if art2 == "kante":
            frage2 = f"Bestimme den Anteil {h.gruppe(ziel2[:-1])}, die {_nebensatz(sz.pl['/'.join(ziel2)])}."
            wert2 = kanten[ziel2]
        else:
            frage2 = f"Bestimme den Anteil {sz.der_alle}, die {_nebensatz(sz.pl[ziel2[0]])}."
            wert2 = kanten[ziel2]

        falsche = self.komplex._falsche_baeume(rng, h)
        optionen = [baum] + falsche
        rng.shuffle(optionen)
        buchstaben = ["A", "B", "C", "D"]

        def frage_bedingt(paar) -> str:
            e, _, g, _ = paar
            gruppe = _GRUPPE_GEN.get((sz.key, g)) or sz.gruppe_gen[g]
            alle = _UNTER_ALLEN.get(
                (sz.key, e.pl), f"allen {_dativ_plural(sz.der_alle)}, die {_nebensatz(e.pl)}"
            )
            return f"Bestimme den Anteil {gruppe} unter {alle}."

        fragen = [
            "Gib an, welches Baumdiagramm (A, B, C oder D) zum Sachverhalt passt.",
            frage2,
            frage_bedingt(f3),
            frage_bedingt(f4),
            f"Überprüfe die folgende Behauptung: {satz5}",
        ]
        antworten = [
            mc(buchstaben, optionen.index(baum)),
            numerical_stochastik_calc(float(wert2)),
            numerical_stochastik_calc(float(f3[3])),
            numerical_stochastik_calc(float(f4[3])),
            mc(["Richtig", "Falsch"], 0 if richtig5 else 1),
        ]
        visual = {
            "type": "plot",
            "spec": {
                "type": "tree-choice",
                "labels": buchstaben,
                "options": [b.to_spec() for b in optionen],
            },
        }
        return Task(einleitung=einleitung, fragen=fragen, antworten=antworten, visual=visual)
