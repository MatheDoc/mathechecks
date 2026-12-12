"""Check 05 – Lückenhaften Tilgungsplan vervollständigen (vorwärts mit unbekanntem Zinssatz oder rückwärts)."""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import (
    numerical,
    numerical_finanz_tilgungsplan,
)
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.finanzmathematik.shared import (
    annuitaet,
    prozent,
    q_of,
    rund2,
    sample_darlehen,
    sample_zinssatz,
    tilgungsplan,
    tilgungsplan_visual,
)
from aufgaben.generators.finanzmathematik.szenarien import szenario_folge

_ALLE = {"rk_anfang", "zinsen", "tilgung", "annuitaet", "rk_ende"}


def _rueckwaerts(value: float) -> str:
    # Rückwärtsrechnung (RK_{k-1} = (RK_k + A)/q) trifft den zeilenweise gerundeten Plan nur bis auf wenige Cent.
    return numerical(value, tolerance=0.05, decimals=2)


class TilgungsplanVervollstaendigenGenerator(TaskGenerator):
    generator_key = "finanzmathematik.tilgungsrechnung.tilgungsplan_vervollstaendigen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index, sz in enumerate(szenario_folge(rng, count)):
            k0 = sample_darlehen(rng, sz.stufe)
            p = sample_zinssatz(rng)
            n = rng.randint(6, 20)
            a = rund2(annuitaet(k0, q_of(p), n))
            plan = tilgungsplan(k0, p, a, n)
            k = rng.randint(2, n - 2)
            z1, z2 = plan[k - 1], plan[k]
            vorwaerts = index % 2 == 0

            if vorwaerts:
                # Gegeben: Restschuld, Zinsen und Annuität im Jahr k; der Zinssatz ergibt sich beim Ausfüllen.
                visual, antworten = tilgungsplan_visual(
                    [(z1, _ALLE - {"rk_anfang", "zinsen", "annuitaet"}), (z2, _ALLE)],
                    lambda zeile, spalte: numerical_finanz_tilgungsplan(getattr(zeile, spalte)),
                )
                intro = (
                    f"{sz.subjekt} zahlt {sz.zweck_darlehen} ein Annuitätendarlehen zurück. "
                    f"Vom Tilgungsplan ist nur der folgende Auszug bekannt (Beträge in €, auf Cent gerundet)."
                )
                auftrag = "Vervollständige die fehlenden Werte des Tilgungsplans."
            else:
                # Gegeben: Restschuld zu Beginn und Annuität im Jahr k+1; Jahr k rückwärts, Jahr k+1 vorwärts.
                def antwort(zeile, spalte):
                    if zeile is z1 and spalte in {"rk_anfang", "zinsen", "tilgung"}:
                        return _rueckwaerts(getattr(zeile, spalte))
                    return numerical_finanz_tilgungsplan(getattr(zeile, spalte))

                visual, antworten = tilgungsplan_visual(
                    [(z1, _ALLE), (z2, _ALLE - {"rk_anfang", "annuitaet"})],
                    antwort,
                )
                intro = (
                    f"{sz.subjekt} zahlt {sz.zweck_darlehen} ein Annuitätendarlehen mit einem Zinssatz von {prozent(p)} zurück. "
                    f"Vom Tilgungsplan ist nur der folgende Auszug bekannt (Beträge in €, auf Cent gerundet)."
                )
                auftrag = "Vervollständige die fehlenden Werte des Tilgungsplans, auch rückwärts."

            tasks.append(Task(einleitung=intro, fragen=[""] * len(antworten), antworten=antworten, visual=visual,
                              auftrag=auftrag))

        return tasks
