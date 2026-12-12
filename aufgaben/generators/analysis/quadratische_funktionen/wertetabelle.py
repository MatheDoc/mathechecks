"""Generator 03 – Gleichung → Wertetabelle (quadratisch).

NF gegeben, 5 x-Werte, y berechnen.
"""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical_analysis_calc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.quadratische_funktionen.shared import (
    display_eq,
    fmt,
    nf_latex,
    sample_nf_nice,
)



def _zahl(value: float) -> str:
    """Zahl als Text für die Tabellenzelle (Dezimalkomma, Minuszeichen U+2212)."""
    return fmt(value).replace("{,}", ",").replace("-", "\u2212")


def _wertetabelle(x_vals: list[int], y_vals: list[float], hidden_indices: list[int]) -> dict:
    """Wertetabelle als ``visual`` (``tabelle``); die gesuchten f(x) sind Eingaben in der Zelle."""
    zeile: list = ["$ f(x) $"] + [None if i in hidden_indices else _zahl(y) for i, y in enumerate(y_vals)]
    spec = {
        "type": "tabelle",
        "kopf": ["$ x $"] + [_zahl(x) for x in x_vals],
        "zeilen": [zeile],
        "felder": {f"z0s{i + 1}": k for k, i in enumerate(hidden_indices)},
    }
    return {"type": "plot", "spec": spec}


class GleichungZuTabelleQuadGenerator(TaskGenerator):
    generator_key = "analysis.quadratische_funktionen.gleichung_zu_tabelle_quad"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, float, float]] = set()

        while len(tasks) < count:
            a, b, c, _, _ = sample_nf_nice(rng)
            key = (a, b, c)
            if key in used:
                continue
            used.add(key)

            x_vals = list(range(-2, 3))
            y_vals = [a * x**2 + b * x + c for x in x_vals]

            hidden = sorted(rng.sample(range(5), 3))
            eq = nf_latex(a, b, c)
            antworten = [numerical_analysis_calc(y_vals[idx]) for idx in hidden]

            tasks.append(Task(
                einleitung=f"Gegeben:{display_eq(eq)}",
                auftrag="Vervollständige die Wertetabelle.",
                fragen=[""] * len(antworten),
                antworten=antworten,
                visual=_wertetabelle(x_vals, y_vals, hidden),
            ))

        return tasks
