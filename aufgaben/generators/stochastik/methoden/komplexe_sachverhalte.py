"""Bedingte Wahrscheinlichkeiten in komplexen Sachverhalten.

Zwei Aufgabenarten im Verhältnis 2 : 1:

1. Komplexe Bäume (Szenarien und Löser aus ``baumdiagramm_komplex``: mehr als
   zwei Ausgänge, endende Pfade, wiederholte Versuche). Teilaufgaben:
     1. Baumwahl A–D (MC)
     2. Anteil innerhalb einer Gruppe (Kante, bevorzugt rückwärts berechnet)
     3. Anteil innerhalb eines Ereignisses, das über mehrere Gruppen der
        ersten Stufe verteilt ist (Bedingung gegen die Baumrichtung)
     4. wie 3, mit anderem Ereignis oder anderer Gruppe
2. Unbekannte Wahrscheinlichkeit über eine Gleichung (zwei Merkmale A, B):
     - Gesamtwahrscheinlichkeit: P_A(B), P_¬A(B) und P(B) gegeben, gesucht
       P(A) (Gleichung) und P_B(A)
     - Unabhängigkeit als Modellannahme: P(A) und P(¬A∩¬B) gegeben,
       gesucht P(B) (Gleichung) und P(A∩B)
"""

from __future__ import annotations

import random
from fractions import Fraction

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc, numerical_stochastik_calc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.mehrstufige_zufallsexperimente._baum_kern import (
    loese,
    wahre_werte,
)
from aufgaben.generators.stochastik.mehrstufige_zufallsexperimente.baumdiagramm_komplex import (
    _BRUCH_TEXT,
    SZENARIEN,
    BaumdiagrammKomplexGenerator,
    _ganz,
    _kandidaten,
    _nebensatz,
    _Szenariohelfer,
    _waehle_angaben,
    _waehle_n,
)
from aufgaben.generators.stochastik.methoden.shared import ab_intro
from aufgaben.generators.stochastik.methoden.textbausteine import SCENARIOS

_NBSP = " "


def _prozent(wert: Fraction) -> str:
    text = f"{float(wert * 100):.2f}".rstrip("0").rstrip(".")
    return text.replace(".", ",") + _NBSP + "%"


# ---------------------------------------------------------------------------
# 1. Komplexe Bäume
# ---------------------------------------------------------------------------

def _anteil_im_ereignis(werte: dict, blaetter, gruppe: str) -> Fraction:
    gesamt = sum((werte[("q", b)] for b in blaetter), Fraction(0))
    teil = sum((werte[("q", b)] for b in blaetter if b[0] == gruppe), Fraction(0))
    return teil / gesamt


class _BaumAufgabe:
    def __init__(self) -> None:
        self.komplex = BaumdiagrammKomplexGenerator()

    def erzeuge(self, rng: random.Random, h: _Szenariohelfer) -> Task:
        for versuch in range(300):
            streng = versuch < 200
            kanten = h.ziehe_kanten(rng)
            if kanten is None:
                continue
            werte = wahre_werte(h.baum, kanten)
            auswahl = _waehle_angaben(rng, h, _kandidaten(h, kanten, werte), streng)
            if auswahl is None:
                continue
            angaben, loesung = auswahl
            n = _waehle_n(rng, h.sz, angaben)
            if n is None:
                continue
            task = self._baue(rng, h, kanten, werte, angaben, loesung, n)
            if task is not None:
                return task
        raise RuntimeError(f"Keine gültige Aufgabe für Szenario {h.sz.key}")

    def _baue(self, rng, h, kanten, werte, angaben, loesung, n) -> Task | None:
        sz, baum = h.sz, h.baum

        # Frage 2: Kante auf Stufe >= 2, nicht gegeben, bevorzugt rückwärts berechnet
        gegebene_kanten = {a.ziel[0] for a in angaben if a.art == "kante"}
        kanten_kand = [p for p in baum.knoten() if len(p) >= 2 and p not in gegebene_kanten]
        if not kanten_kand:
            return None
        rueck = {s.groesse[1] for s in loesung.schritte if s.regel == "division" and s.groesse[0] == "e"}
        f2 = rng.choice([p for p in kanten_kand if p in rueck] or kanten_kand)

        # Fragen 3 und 4: Anteil einer Gruppe der ersten Stufe innerhalb eines Ereignisses
        paare = []
        for e, bl in h.ereignisse:
            gruppen = sorted({b[0] for b in bl})
            if len(gruppen) < 2:
                continue
            for g in gruppen:
                wert = _anteil_im_ereignis(werte, bl, g)
                if 0 < wert < 1:
                    paare.append((e, bl, g, wert))
        if len(paare) < 2:
            return None
        rng.shuffle(paare)
        f3 = paare[0]
        # möglichst anderes Ereignis, sonst andere Gruppe
        andere = [p for p in paare[1:] if p[1] != f3[1]] or paare[1:]
        f4 = andere[0]
        if f4[3] == f3[3]:
            return None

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
            + ["Zeichne zuerst das Baumdiagramm und trage die gegebenen Werte ein. "
               "Gib Anteile als Dezimalzahl auf 4 NKS gerundet an."]
        )

        falsche = self.komplex._falsche_baeume(rng, h)
        optionen = [baum] + falsche
        rng.shuffle(optionen)
        buchstaben = ["A", "B", "C", "D"]

        alle = loese(baum, angaben).werte
        wert2 = alle[("e", f2)]

        def frage_ereignis(paar) -> str:
            e, _, g, _ = paar
            return (
                f"Bestimme, welcher Anteil {sz.der_alle}, die {_nebensatz(e.pl)}, "
                f"{_nebensatz(sz.pl[g])}."
            )

        fragen = [
            "Gib an, welches Baumdiagramm (A, B, C oder D) zum Sachverhalt passt.",
            f"Bestimme den Anteil {h.gruppe(f2[:-1])}, die {_nebensatz(sz.pl['/'.join(f2)])}.",
            frage_ereignis(f3),
            frage_ereignis(f4),
        ]
        antworten = [
            mc(buchstaben, optionen.index(baum)),
            numerical_stochastik_calc(float(wert2)),
            numerical_stochastik_calc(float(f3[3])),
            numerical_stochastik_calc(float(f4[3])),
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


# ---------------------------------------------------------------------------
# 2. Unbekannte Wahrscheinlichkeit über eine Gleichung
# ---------------------------------------------------------------------------

def _gleichung_gesamt(rng: random.Random, scenario) -> Task:
    t = scenario.prob_texts
    while True:
        p_a = Fraction(rng.randint(4, 16), 20)
        p_ba = Fraction(rng.randint(2, 18), 20)
        p_bna = Fraction(rng.randint(2, 18), 20)
        if abs(p_ba - p_bna) >= Fraction(3, 20):
            break
    p_b = p_a * p_ba + (1 - p_a) * p_bna
    p_ab_c = p_a * p_ba / p_b
    einleitung = (
        ab_intro(scenario)
        + f"Die Wahrscheinlichkeit, dass {t['pba']}, beträgt {_prozent(p_ba)}. "
        f"Die Wahrscheinlichkeit, dass {t['pbna']}, beträgt {_prozent(p_bna)}. "
        f"Insgesamt beträgt die Wahrscheinlichkeit, dass {t['pb']}, {_prozent(p_b)}. "
        "Runde Ergebnisse auf 4 NKS."
    )
    fragen = [
        f"Bestimme die Wahrscheinlichkeit, dass {t['pa']}.",
        f"Bestimme die Wahrscheinlichkeit, dass {t['pab_c']}.",
    ]
    antworten = [
        numerical_stochastik_calc(float(p_a)),
        numerical_stochastik_calc(float(p_ab_c)),
    ]
    return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)


def _gleichung_unabhaengig(rng: random.Random, scenario) -> Task:
    t = scenario.prob_texts
    p_a = Fraction(rng.randint(4, 16), 20)
    p_b = Fraction(rng.randint(2, 18), 20)
    p_nanb = (1 - p_a) * (1 - p_b)
    weder = scenario.weder_noch.get("pnanb") or t["pnanb"]
    einleitung = (
        ab_intro(scenario)
        + "Gehe davon aus, dass $A$ und $B$ stochastisch unabhängig sind. "
        f"Die Wahrscheinlichkeit, dass {t['pa']}, beträgt {_prozent(p_a)}. "
        f"Die Wahrscheinlichkeit, dass {weder}, beträgt {_prozent(p_nanb)}. "
        "Runde Ergebnisse auf 4 NKS."
    )
    fragen = [
        f"Bestimme die Wahrscheinlichkeit, dass {t['pb']}.",
        f"Bestimme die Wahrscheinlichkeit, dass {t['pab']}.",
    ]
    antworten = [
        numerical_stochastik_calc(float(p_b)),
        numerical_stochastik_calc(float(p_a * p_b)),
    ]
    return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)


# ---------------------------------------------------------------------------

class KomplexeSachverhalteGenerator(TaskGenerator):
    generator_key = "stochastik.methoden.komplexe_sachverhalte"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        baum = _BaumAufgabe()
        helfer = [_Szenariohelfer(sz) for sz in SZENARIEN]
        rng.shuffle(helfer)
        szenarien = list(SCENARIOS)
        rng.shuffle(szenarien)
        tasks: list[Task] = []
        i_baum = i_gl = 0
        for index in range(count):
            if index % 3 == 2:
                scenario = szenarien[i_gl % len(szenarien)]
                erzeuge = _gleichung_gesamt if i_gl % 2 == 0 else _gleichung_unabhaengig
                tasks.append(erzeuge(rng, scenario))
                i_gl += 1
            else:
                tasks.append(baum.erzeuge(rng, helfer[i_baum % len(helfer)]))
                i_baum += 1
        return tasks
