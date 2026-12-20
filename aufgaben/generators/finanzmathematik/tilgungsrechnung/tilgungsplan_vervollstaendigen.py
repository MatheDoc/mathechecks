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
    sample_zinssatz,
    tilgungsplan,
    tilgungsplan_visual,
)
from aufgaben.generators.finanzmathematik.szenarien import szenario_folge

_ALLE = {"rk_anfang", "zinsen", "tilgung", "annuitaet", "rk_ende"}

# Vorwärts: gegebene Werte im Jahr k (je zwei Größen bestimmen die Zeile, der Zinssatz folgt aus Z_k / RK_{k-1}).
_VORWAERTS_GEGEBEN = (
    {"rk_anfang", "zinsen", "annuitaet"},  # Tilgung und Restschuld (Ende) vorwärts
    {"zinsen", "tilgung", "rk_ende"},  # Annuität = Z + T, Restschuld (Anfang) = RK_k + T
    {"rk_anfang", "annuitaet", "rk_ende"},  # Tilgung = Differenz der Restschulden, Zinsen = A - T
)


def _rueckwaerts(value: float) -> str:
    # Rückwärtsrechnung (RK_{k-1} = (RK_k + A)/q) trifft den zeilenweise gerundeten Plan nur bis auf wenige Cent.
    return numerical(value, tolerance=0.05, decimals=2)


class TilgungsplanVervollstaendigenGenerator(TaskGenerator):
    generator_key = "finanzmathematik.tilgungsrechnung.tilgungsplan_vervollstaendigen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index, sz in enumerate(szenario_folge(rng, count, darlehen_jahre=(5, 20))):
            k0 = sz.darlehen(rng)
            p = sample_zinssatz(rng)
            n = sz.laufzeit(rng, 5, 20)
            a = rund2(annuitaet(k0, q_of(p), n))
            plan = tilgungsplan(k0, p, a, n)
            k = rng.randint(2, n - 2)
            z1, z2 = plan[k - 1], plan[k]
            vorwaerts = index % 2 == 0

            if vorwaerts:
                # Gegeben: drei Werte im Jahr k (Form wechselt); der Zinssatz ergibt sich beim Ausfüllen.
                gegeben = _VORWAERTS_GEGEBEN[(index // 2) % len(_VORWAERTS_GEGEBEN)]
                visual, antworten = tilgungsplan_visual(
                    [(z1, _ALLE - gegeben), (z2, _ALLE)],
                    lambda zeile, spalte: numerical_finanz_tilgungsplan(getattr(zeile, spalte)),
                    euro=False,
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
                    euro=False,
                )
                intro = (
                    f"{sz.subjekt} zahlt {sz.zweck_darlehen} ein Annuitätendarlehen mit einem Zinssatz von {prozent(p)} zurück. "
                    f"Vom Tilgungsplan ist nur der folgende Auszug bekannt (Beträge in €, auf Cent gerundet)."
                )
                auftrag = "Vervollständige die fehlenden Werte des Tilgungsplans, auch rückwärts."

            tasks.append(Task(einleitung=intro, fragen=[""] * len(antworten), antworten=antworten, visual=visual,
                              auftrag=auftrag))

        return tasks
