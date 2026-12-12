"""Check 01 – Tilgungsplan aufstellen: die ersten beiden Zeilen eines Tilgungsplans (Annuität gegeben)."""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical_finanz_tilgungsplan
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.finanzmathematik.shared import (
    annuitaet,
    geld,
    prozent,
    q_of,
    rund2,
    sample_darlehen,
    sample_zinssatz,
    tilgungsplan,
    tilgungsplan_visual,
)
from aufgaben.generators.finanzmathematik.szenarien import szenario_folge


class TilgungsplanAufstellenGenerator(TaskGenerator):
    generator_key = "finanzmathematik.tilgungsrechnung.tilgungsplan_aufstellen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for sz in szenario_folge(rng, count):
            k0 = sample_darlehen(rng, sz.stufe)
            p = sample_zinssatz(rng)
            n = rng.randint(5, 10)
            a = rund2(annuitaet(k0, q_of(p), n))
            plan = tilgungsplan(k0, p, a, n)
            # Gegeben sind Darlehenssumme (Restschuld zu Beginn von Jahr 1) und Annuität; alles andere wird
            # direkt in den Plan eingetragen.
            visual, antworten = tilgungsplan_visual(
                [
                    (plan[0], {"zinsen", "tilgung", "rk_ende"}),
                    (plan[1], {"rk_anfang", "zinsen", "tilgung", "rk_ende"}),
                ],
                lambda zeile, spalte: numerical_finanz_tilgungsplan(getattr(zeile, spalte)),
                auslassung=True,
            )

            intro = (
                f"{sz.subjekt} nimmt {sz.zweck_darlehen} ein Darlehen über {geld(k0)} auf. "
                f"Der Zinssatz beträgt {prozent(p)}, die Rückzahlung erfolgt durch Annuitätentilgung in {n} Jahren "
                f"mit einer Annuität von {geld(a, cents=True)}."
            )
            tasks.append(Task(
                einleitung=intro, fragen=[""] * len(antworten), antworten=antworten, visual=visual,
                auftrag="Stelle die ersten beiden Zeilen des Tilgungsplans auf (Rundung auf Cent, gerundete Werte weiterverwenden).",
            ))

        return tasks
