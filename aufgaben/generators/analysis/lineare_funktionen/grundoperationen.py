"""Generator für Check 05 (Grundoperationen).

05  Funktionswert, Stelle zu gegebenem Funktionswert, Punktprobe  (funktionswerte-punktprobe)
"""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical_analysis_calc, mc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.lineare_funktionen.shared import (
    display_eq,
    fmt_number,
    linear_latex,
    sample_linear,
)

_LAGEN = ["auf dem Graphen", "oberhalb des Graphen", "unterhalb des Graphen"]
# Halbzahlige Stellen kommen gelegentlich vor, damit die Lösung nicht immer ganzzahlig ist.
_STELLEN = [v / 2 for v in range(-16, 17)]


class FunktionswertePunktprobeGenerator(TaskGenerator):
    """Funktionswert f(x₀), Stelle mit f(x)=y₀ und Lage eines Punktes zum Graphen."""

    generator_key = "analysis.lineare_funktionen.funktionswerte_punktprobe"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, float]] = set()

        while len(tasks) < count:
            m, b = sample_linear(rng)
            if (m, b) in used:
                continue

            # Funktionswert
            x0 = rng.choice([v for v in range(-6, 7) if v != 0])
            y0 = m * x0 + b

            # Stelle zu gegebenem Funktionswert: meist ganzzahlig, sonst halbzahlig
            ganz = rng.random() < 0.7
            x_inv = rng.choice([v for v in _STELLEN if (v == int(v)) == ganz and v not in (0, x0)])
            y_inv = m * x_inv + b
            if round(y_inv * 2) != y_inv * 2:
                continue

            # Punktprobe: Lagen gleich häufig, ganzzahlige Koordinaten
            px = rng.choice([v for v in range(-6, 7) if v not in (0, x0) and (m * v + b) == int(m * v + b)])
            lage_idx = len(tasks) % 3
            abstand = rng.randint(1, 4)
            py = m * px + b + (0, abstand, -abstand)[lage_idx]

            used.add((m, b))
            eq = linear_latex(m, b)
            punkt = f"P({fmt_number(px)} \\mid {fmt_number(py)})"

            tasks.append(Task(
                einleitung=f"Gegeben ist die lineare Funktion $ f $ mit{display_eq(eq)}",
                fragen=[
                    f"Berechne $ f({fmt_number(x0)}) $.",
                    f"Bestimme die Stelle $ x $ mit $ f(x) = {fmt_number(y_inv)} $.",
                    f"Gib an, wie der Punkt $ {punkt} $ zum Graphen von $ f $ liegt.",
                ],
                antworten=[
                    f"$ f({fmt_number(x0)}) = ${numerical_analysis_calc(y0)}",
                    f"$ x = ${numerical_analysis_calc(x_inv)}",
                    mc(_LAGEN, lage_idx),
                ],
            ))

        return tasks
