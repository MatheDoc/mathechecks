"""Check 06 – Kapitalvergleich mit Einmalzahlungen und Renten (Barwerte, Entscheidung per MC).

Die drei Angebote (sofort, Anzahlung plus spätere Zahlung, Rente) erscheinen in zufälliger
Reihenfolge als A, B, C. Die Reihenfolge kommt aus einem eigenen Zufallsstrom je Aufgabe, damit
die Zahlen des Pools davon unabhängig bleiben.
"""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc, numerical_finanz_geld
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.finanzmathematik.shared import (
    finanz_geld_tolerance_for,
    geld,
    jahren,
    prozent,
    q_of,
    rentenbarwert,
    sample_kapital,
    sample_zinssatz,
    schoen,
)
from aufgaben.generators.finanzmathematik.szenarien import Szenario, szenario_folge


class KapitalvergleichRentenGenerator(TaskGenerator):
    generator_key = "finanzmathematik.rentenrechnung.kapitalvergleich_renten"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        for index, sz in enumerate(szenario_folge(rng, count)):
            verkauf = index % 2 == 0
            reihenfolge = [0, 1, 2]
            random.Random(f"{seed}-{index}").shuffle(reihenfolge)
            ergebnis = None
            while ergebnis is None:
                ergebnis = self._build(rng, sz, verkauf, reihenfolge)
            # Unplausible Aufgaben aus einem eigenen Strom ersetzen, der übrige Pool bleibt gleich
            ersatz = random.Random(f"{seed}-{index}-ersatz")
            while ergebnis is None or not self._plausibel(sz, verkauf, *ergebnis[1:]):
                ergebnis = self._build(ersatz, sz, verkauf, reihenfolge)
            tasks.append(ergebnis[0])
        return tasks

    @staticmethod
    def _plausibel(sz: Szenario, verkauf: bool, preis: float, letzte_rate: int) -> bool:
        """Kleine Beträge nicht über mehr als acht Jahre abzahlen, Kaufpreis passend zum Gegenstand."""
        if sz.stufe.name == "privat_klein" and letzte_rate > 8:
            return False
        return verkauf or sz.kauf_max is None or preis <= sz.kauf_max

    def _build(
        self, rng: random.Random, sz: Szenario, verkauf: bool, reihenfolge: list[int]
    ) -> tuple[Task, float, int] | None:
        """Aufgabe, Sofortpreis und Jahr der letzten Rate."""
        stufe = sz.stufe
        p = sample_zinssatz(rng)
        q = q_of(p)
        basis = sample_kapital(rng, stufe)

        # A: sofort
        text_a = f"{geld(basis)} sofort"
        barwert_a = basis

        # B: Anzahlung + Einmalzahlung später
        ziel_b = basis * rng.uniform(0.94, 1.06)
        anteil_b = rng.choice((0.3, 0.4, 0.5))
        k_b = rng.randint(2, 6)
        b1 = schoen(ziel_b * anteil_b, stufe)
        b2 = schoen((ziel_b - b1) * q**k_b, stufe)
        if b2 <= 0:
            return None
        text_b = f"{geld(b1)} sofort und {geld(b2)} in {jahren(k_b)}"
        barwert_b = b1 + b2 / q**k_b

        # C: Rente (sofort beginnend vorschüssig, nachschüssig ab Ende des 1. Jahres oder aufgeschoben)
        ziel_c = basis * rng.uniform(0.94, 1.06)
        n_c = rng.randint(3, 10)
        variante = rng.choice(("nach", "vor", "aufgeschoben"))
        if variante == "aufgeschoben":
            k_c = rng.randint(2, 4)
            letzte_rate = k_c + n_c
            faktor = rentenbarwert(1.0, q, n_c, False) / q**k_c
            r_c = schoen(ziel_c / faktor, stufe)
            barwert_c = r_c * faktor
            text_c = (
                f"{n_c} Jahreszahlungen von je {geld(r_c)}, die erste Zahlung am Ende des {k_c + 1}. Jahres"
            )
        else:
            vor = variante == "vor"
            letzte_rate = n_c - 1 if vor else n_c
            faktor = rentenbarwert(1.0, q, n_c, vor)
            r_c = schoen(ziel_c / faktor, stufe)
            barwert_c = r_c * faktor
            text_c = (
                f"{n_c} Jahreszahlungen von je {geld(r_c)}, "
                + ("die erste Zahlung sofort" if vor else "die erste Zahlung in einem Jahr")
            )
        if r_c <= 0:
            return None

        barwerte = [barwert_a, barwert_b, barwert_c]
        mindestabstand = max(0.01 * basis, 3 * finanz_geld_tolerance_for(basis))
        sortiert = sorted(barwerte)
        if any(sortiert[i + 1] - sortiert[i] < mindestabstand for i in range(2)):
            return None

        # reihenfolge[i] = Angebotstyp an Position i (0 sofort, 1 Anzahlung + später, 2 Rente)
        texte = [text_a, text_b, text_c]
        bestes_typ = barwerte.index(max(barwerte) if verkauf else min(barwerte))
        bestes = reihenfolge.index(bestes_typ)
        labels = ["Angebot A", "Angebot B", "Angebot C"]
        gesucht = [i for i, typ in enumerate(reihenfolge) if typ != 0]

        if verkauf:
            kopf = f"{sz.subjekt} verkauft {sz.verkauf_akk}. Drei Interessenten machen folgende Angebote:"
            entscheidung = f"Entscheide, welches Angebot {sz.subjekt_im_satz} aus finanzmathematischer Sicht annehmen sollte."
        else:
            kopf = f"{sz.subjekt} kauft {sz.kauf_akk}. Der Verkäufer bietet drei Zahlungsvarianten an:"
            entscheidung = f"Entscheide, welche Zahlungsvariante für {sz.subjekt_akk} aus finanzmathematischer Sicht am günstigsten ist."

        intro = (
            kopf
            + "<ul>"
            + "".join(f"<li>{labels[i]}: {texte[typ]}.</li>" for i, typ in enumerate(reihenfolge))
            + "</ul>"
            + f"Für den Vergleich wird ein Zinssatz von {prozent(p)} zugrunde gelegt."
        )

        task = Task(
            einleitung=intro,
            fragen=[
                *(f"Bestimme den Barwert von {labels[i]}." for i in gesucht),
                entscheidung,
            ],
            antworten=[
                *(numerical_finanz_geld(barwerte[reihenfolge[i]]) for i in gesucht),
                mc(labels, bestes),
            ],
        )
        return task, basis, letzte_rate
