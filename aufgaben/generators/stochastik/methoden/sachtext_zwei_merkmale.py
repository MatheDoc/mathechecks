"""Bedingte Wahrscheinlichkeiten aus einem Sachtext mit zwei Merkmalen.

Der Sachtext nennt genau drei Wahrscheinlichkeiten in Worten, gemischt aus
Einzel-, Schnitt- und bedingten Wahrscheinlichkeiten (auch mit Bedingung gegen
die Baumrichtung, also P_B(A)). Kein Baumdiagramm und keine Tafel sind
vorgegeben. Die drei Angaben bestimmen die Verteilung eindeutig und lassen sich
ohne Gleichung mit Unbekannter auswerten (nur Summen in Tafel bzw. Knoten und
Pfadmultiplikation vorwärts oder rückwärts); Aufgaben mit Gleichung gehören zu
``komplexe_sachverhalte``.

Teilaufgaben (questionOrder: fixed):
  1. Zuordnung: Welche Wahrscheinlichkeit beschreibt eine Angabe? (MC)
  2. bedingte Wahrscheinlichkeit mit A-Bedingung (nicht gegeben)
  3. bedingte Wahrscheinlichkeit mit B-Bedingung (nicht gegeben)
  4. Einzel- oder Schnittwahrscheinlichkeit (nicht gegeben)
  5. Behauptung zur Unabhängigkeit (MC)
  6. Behauptung zum Wert einer bedingten Wahrscheinlichkeit (MC); die falsche
     Behauptung nennt den Wert mit vertauschter Bedingung.

Etwa ein Drittel der Aufgaben hat stochastisch unabhängige Ereignisse.
"""

from __future__ import annotations

import random
from fractions import Fraction

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc, numerical_stochastik_calc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.methoden.shared import ab_intro
from aufgaben.generators.stochastik.methoden.textbausteine import SCENARIOS

_NBSP = " "

# Zellen: 0 = A∩B, 1 = A∩¬B, 2 = ¬A∩B, 3 = ¬A∩¬B
# Einzel-/Schnittwahrscheinlichkeiten: Summe von Zellen
_SUMME: dict[str, tuple[int, ...]] = {
    "pa": (0, 1), "pna": (2, 3), "pb": (0, 2), "pnb": (1, 3),
    "pab": (0,), "panb": (1,), "pnab": (2,), "pnanb": (3,),
}
# bedingte Wahrscheinlichkeiten: (Zähler-Zelle, Bedingungszellen)
_BEDINGT: dict[str, tuple[int, tuple[int, ...]]] = {
    "pba": (0, (0, 1)), "pnba": (1, (0, 1)), "pbna": (2, (2, 3)), "pnbna": (3, (2, 3)),
    "pab_c": (0, (0, 2)), "pnab_c": (2, (0, 2)), "panb_c": (1, (1, 3)), "pnanb_c": (3, (1, 3)),
}
_BEDINGT_A = ["pba", "pnba", "pbna", "pnbna"]
_BEDINGT_B = ["pab_c", "pnab_c", "panb_c", "pnanb_c"]
# vertauschte Bedingung (typischer Fehler)
_UMGEKEHRT = {
    "pba": "pab_c", "pnba": "panb_c", "pbna": "pnab_c", "pnbna": "pnanb_c",
    "pab_c": "pba", "panb_c": "pnba", "pnab_c": "pbna", "pnanb_c": "pnbna",
}

_LATEX: dict[str, str] = {
    "pa": r"P(A)", "pna": r"P(\overline{A})", "pb": r"P(B)", "pnb": r"P(\overline{B})",
    "pab": r"P(A\cap B)", "panb": r"P(A\cap \overline{B})",
    "pnab": r"P(\overline{A}\cap B)", "pnanb": r"P(\overline{A}\cap \overline{B})",
    "pba": r"P_A(B)", "pnba": r"P_A(\overline{B})",
    "pbna": r"P_{\overline{A}}(B)", "pnbna": r"P_{\overline{A}}(\overline{B})",
    "pab_c": r"P_B(A)", "pnab_c": r"P_B(\overline{A})",
    "panb_c": r"P_{\overline{B}}(A)", "pnanb_c": r"P_{\overline{B}}(\overline{A})",
}

# Ereignis-Bausteine je Schlüssel: (Teilereignis, Bedingung) als Symbole
_TEIL = {
    "pba": ("B", "A"), "pnba": (r"\overline{B}", "A"),
    "pbna": ("B", r"\overline{A}"), "pnbna": (r"\overline{B}", r"\overline{A}"),
    "pab_c": ("A", "B"), "pnab_c": (r"\overline{A}", "B"),
    "panb_c": ("A", r"\overline{B}"), "pnanb_c": (r"\overline{A}", r"\overline{B}"),
}


def _wert(key: str, z: list[Fraction]) -> Fraction:
    if key in _SUMME:
        return sum((z[i] for i in _SUMME[key]), Fraction(0))
    zaehler, bed = _BEDINGT[key]
    return z[zaehler] / sum(z[i] for i in bed)


def _zeile(key: str, wert: Fraction) -> list[Fraction]:
    """Lineare Bedingung an die vier Zellen: zeile · z = rhs (rhs als letzter Eintrag)."""
    if key in _SUMME:
        zeile = [Fraction(1 if i in _SUMME[key] else 0) for i in range(4)]
        return zeile + [wert]
    zaehler, bed = _BEDINGT[key]
    zeile = [Fraction(0)] * 4
    zeile[zaehler] += 1
    for i in bed:
        zeile[i] -= wert
    return zeile + [Fraction(0)]


def _rang(matrix: list[list[Fraction]]) -> int:
    m = [list(r) for r in matrix]
    rang, spalten = 0, len(m[0])
    for s in range(spalten):
        pivot = next((r for r in range(rang, len(m)) if m[r][s] != 0), None)
        if pivot is None:
            continue
        m[rang], m[pivot] = m[pivot], m[rang]
        for r in range(len(m)):
            if r != rang and m[r][s] != 0:
                f = m[r][s] / m[rang][s]
                m[r] = [a - f * b for a, b in zip(m[r], m[rang])]
        rang += 1
    return rang


def _eindeutig(keys: list[str], z: list[Fraction]) -> bool:
    zeilen = [_zeile(k, _wert(k, z))[:4] for k in keys] + [[Fraction(1)] * 4]
    return _rang(zeilen) == 4


# Direkt lösbar heißt: ohne Gleichung mit Unbekannter, nur durch Summen
# (Tafel, Knotensumme 1) und Pfadmultiplikation vorwärts oder rückwärts.
_SUMMEN_REGELN = [  # (Summe, Summand, Summand)
    ("pa", "pab", "panb"), ("pna", "pnab", "pnanb"),
    ("pb", "pab", "pnab"), ("pnb", "panb", "pnanb"),
    ("eins", "pa", "pna"), ("eins", "pb", "pnb"),
    ("eins", "pba", "pnba"), ("eins", "pbna", "pnbna"),
    ("eins", "pab_c", "pnab_c"), ("eins", "panb_c", "pnanb_c"),
]
_PRODUKT_REGELN = [  # (Produkt, Faktor, Faktor)
    ("pab", "pa", "pba"), ("panb", "pa", "pnba"),
    ("pnab", "pna", "pbna"), ("pnanb", "pna", "pnbna"),
    ("pab", "pb", "pab_c"), ("pnab", "pb", "pnab_c"),
    ("panb", "pnb", "panb_c"), ("pnanb", "pnb", "pnanb_c"),
]


def _direkt_loesbar(keys: list[str]) -> bool:
    bekannt = set(keys) | {"eins"}
    while True:
        neu = set()
        for regel in _SUMMEN_REGELN + _PRODUKT_REGELN:
            fehlend = [g for g in regel if g not in bekannt]
            if len(fehlend) == 1:
                neu.add(fehlend[0])
        if not neu:
            break
        bekannt |= neu
    return {"pab", "panb", "pnab", "pnanb"} <= bekannt


def _dezimalen(wert: Fraction, stellen: int) -> bool:
    return (wert * 10**stellen).denominator == 1


def _prozent(wert: Fraction) -> str:
    text = f"{float(wert * 100):.2f}".rstrip("0").rstrip(".")
    return text.replace(".", ",") + _NBSP + "%"


def _ziehe_zellen(rng: random.Random, unabhaengig: bool) -> list[Fraction]:
    p_a = Fraction(rng.randint(4, 16), 20)
    if unabhaengig:
        p_ba = p_bna = Fraction(rng.randint(2, 18), 20)
    else:
        while True:
            p_ba = Fraction(rng.randint(1, 19), 20)
            p_bna = Fraction(rng.randint(1, 19), 20)
            if abs(p_ba - p_bna) >= Fraction(1, 10):
                break
    return [p_a * p_ba, p_a * (1 - p_ba), (1 - p_a) * p_bna, (1 - p_a) * (1 - p_bna)]


def _ziehe_zellen_im_bereich(rng: random.Random, unabhaengig: bool, bereiche: dict) -> list[Fraction]:
    """Wie _ziehe_zellen, aber in den plausiblen Bereichen des Szenarios (Prozentschritte)."""
    def zieh(key: str) -> Fraction:
        return Fraction(rng.randint(*bereiche[key]), 100)

    p_a, p_ba = zieh("pa"), zieh("pba")
    p_bna = p_ba if unabhaengig else zieh("pbna")
    while not unabhaengig and p_bna == p_ba:
        p_bna = zieh("pbna")
    return [p_a * p_ba, p_a * (1 - p_ba), (1 - p_a) * p_bna, (1 - p_a) * (1 - p_bna)]


def _waehle_angaben(rng: random.Random, z: list[Fraction]) -> list[str] | None:
    bedingt = _BEDINGT_A + _BEDINGT_B
    einfach = list(_SUMME)
    for _ in range(200):
        # mindestens eine bedingte und eine nicht bedingte Angabe
        anzahl_bedingt = rng.choice([1, 2])
        keys = rng.sample(bedingt, anzahl_bedingt) + rng.sample(einfach, 3 - anzahl_bedingt)
        if not _eindeutig(keys, z) or not _direkt_loesbar(keys):
            continue
        # gegebene bedingte Werte als glatte Prozentangaben (höchstens 1 NKS in %)
        if any(k in _BEDINGT and not _dezimalen(_wert(k, z), 3) for k in keys):
            continue
        if any(k in _SUMME and not _dezimalen(_wert(k, z), 4) for k in keys):
            continue
        rng.shuffle(keys)
        return keys
    return None


def _zuordnung(rng: random.Random, key: str) -> tuple[list[str], int]:
    """MC: Symbol zur Angabe, Distraktoren aus typischen Verwechslungen."""
    richtig = _LATEX[key]
    if key in _BEDINGT:
        teil, bed = _TEIL[key]
        a_teil, b_teil = (bed, teil) if "A" in bed else (teil, bed)
        falsch = [
            f"P_{{{teil}}}({bed})",
            f"P({a_teil}\\cap {b_teil})",
            f"P({teil})",
        ]
    else:
        falsch = {
            "pa": [r"P(B)", r"P(A\cap B)", r"P_B(A)"],
            "pna": [r"P(\overline{B})", r"P(\overline{A}\cap B)", r"P_B(\overline{A})"],
            "pb": [r"P(A)", r"P(A\cap B)", r"P_A(B)"],
            "pnb": [r"P(\overline{A})", r"P(A\cap \overline{B})", r"P_A(\overline{B})"],
            "pab": [r"P_A(B)", r"P_B(A)", r"P(B)"],
            "panb": [r"P_A(\overline{B})", r"P_{\overline{B}}(A)", r"P(\overline{B})"],
            "pnab": [r"P_{\overline{A}}(B)", r"P_B(\overline{A})", r"P(B)"],
            "pnanb": [r"P_{\overline{A}}(\overline{B})", r"P_{\overline{B}}(\overline{A})", r"P(\overline{B})"],
        }[key]
    optionen = [f"${o}$" for o in [richtig] + falsch]
    rng.shuffle(optionen)
    return optionen, optionen.index(f"${richtig}$")


class SachtextZweiMerkmaleGenerator(TaskGenerator):
    generator_key = "stochastik.methoden.sachtext_zwei_merkmale"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks = []
        for index in range(count):
            task = self._aufgabe(rng, index)
            # Szenarien mit plausiblen Bereichen ziehen aus einem eigenen Strom. Der gemeinsame läuft
            # weiter wie zuvor, damit die übrigen Aufgaben gleich bleiben (Arbeitsblätter binden sie ein).
            bereiche = SCENARIOS[index % len(SCENARIOS)].bereiche
            if bereiche:
                task = self._aufgabe(random.Random(f"{seed}-{index}"), index, bereiche)
            tasks.append(task)
        return tasks

    def _aufgabe(self, rng: random.Random, index: int, bereiche: dict | None = None) -> Task:
        scenario = SCENARIOS[index % len(SCENARIOS)]
        unabhaengig = index % 3 == 2
        for _ in range(5000 if bereiche else 500):
            z = _ziehe_zellen_im_bereich(rng, unabhaengig, bereiche) if bereiche else _ziehe_zellen(rng, unabhaengig)
            if not all(_dezimalen(c, 3 if bereiche else 4) and c > 0 for c in z):
                continue
            gegeben = _waehle_angaben(rng, z)
            if gegeben is None:
                continue
            task = self._baue(rng, scenario, z, gegeben, unabhaengig)
            if task is not None:
                return task
        raise RuntimeError(f"Keine Aufgabe für Szenario {index}")

    def _baue(self, rng, scenario, z, gegeben, unabhaengig) -> Task | None:
        texte = scenario.prob_texts

        def satz(k: str) -> str:
            return f"Die Wahrscheinlichkeit, dass {texte[k]}, beträgt {_prozent(_wert(k, z))}."

        # 1. Zuordnung: bevorzugt eine bedingte Angabe
        bedingte = [k for k in gegeben if k in _BEDINGT]
        k1 = rng.choice(bedingte) if bedingte and rng.random() < 0.8 else rng.choice(gegeben)
        opt1, idx1 = _zuordnung(rng, k1)

        # 2./3. bedingte Wahrscheinlichkeiten, nicht gegeben
        k2 = rng.choice([k for k in _BEDINGT_A if k not in gegeben])
        k3_kand = [k for k in _BEDINGT_B if k not in gegeben and k != _UMGEKEHRT[k2]]
        k3 = rng.choice(k3_kand)

        # 4. Einzel- oder Schnittwahrscheinlichkeit, nicht gegeben
        k4 = rng.choice([k for k in _SUMME if k not in gegeben])

        # 5. Unabhängigkeit
        if rng.random() < 0.5:
            claim5, richtig5 = scenario.independence_claim, unabhaengig
        else:
            claim5, richtig5 = scenario.dependence_claim, not unabhaengig

        # 6. Behauptung: Wert einer weiteren bedingten Wahrscheinlichkeit
        rest = [k for k in _BEDINGT if k not in gegeben and k not in (k2, k3)]
        kand6 = [
            k for k in rest
            if abs(_wert(k, z) - _wert(_UMGEKEHRT[k], z)) >= Fraction(3, 100)
        ]
        if not kand6:
            return None
        k6 = rng.choice(kand6)
        richtig6 = rng.random() < 0.5
        wert6 = _wert(k6, z) if richtig6 else _wert(_UMGEKEHRT[k6], z)
        prozent6 = f"{float(wert6 * 100):.1f}".replace(".", ",") + _NBSP + "%"
        # „etwa“ nur, wenn gerundet wird
        etwa = "" if _dezimalen(wert6, 3) else "etwa "

        einleitung = (
            ab_intro(scenario)
            + " ".join(satz(k) for k in gegeben)
            + " Stelle ein Baumdiagramm oder eine Vier-Felder-Tafel auf."
        )

        def bestimme(k: str) -> str:
            return f"Bestimme die Wahrscheinlichkeit, dass {texte[k]}."

        fragen = [
            f"Gib an, welche Wahrscheinlichkeit in der Angabe „{satz(k1)}“ beschrieben wird.",
            bestimme(k2),
            bestimme(k3),
            bestimme(k4),
            f"Überprüfe die folgende Behauptung: {claim5}",
            f"Überprüfe die folgende Behauptung: Die Wahrscheinlichkeit, dass {texte[k6]}, "
            f"beträgt {etwa}{prozent6}.",
        ]
        antworten = [
            mc(opt1, idx1),
            numerical_stochastik_calc(float(_wert(k2, z))),
            numerical_stochastik_calc(float(_wert(k3, z))),
            numerical_stochastik_calc(float(_wert(k4, z))),
            mc(["Richtig", "Falsch"], 0 if richtig5 else 1),
            mc(["Richtig", "Falsch"], 0 if richtig6 else 1),
        ]
        return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)
