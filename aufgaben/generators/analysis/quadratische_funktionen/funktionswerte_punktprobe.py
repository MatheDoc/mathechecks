"""Generator 07 – Funktionswerte, Stellen und Punktprobe (quadratisch).

- Funktionswert f(x₀) (x₀ auch negativ oder halbzahlig)
- alle Stellen mit f(x) = y₀: meist zwei (oft nicht ganzzahlig), selten keine
- Lage eines Punktes zum Graphen (auf, oberhalb, unterhalb; reihum gleich häufig)
"""

from __future__ import annotations

import math
import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc, numerical_analysis_calc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.quadratische_funktionen.nullstellen import ns_antwort
from aufgaben.generators.analysis.quadratische_funktionen.shared import (
    A_POOL,
    display_eq,
    fmt,
    ist_glatt,
    nf_latex,
    spf_latex,
    spf_to_nf,
)

_LAGEN = ["auf dem Graphen", "oberhalb des Graphen", "unterhalb des Graphen"]


class FunktionswertePunktprobeQuadGenerator(TaskGenerator):
    """Funktionswert, Stellen zu einem Funktionswert, Punktprobe."""

    generator_key = "analysis.quadratische_funktionen.funktionswerte_punktprobe_quad"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set = set()

        while len(tasks) < count:
            a = rng.choice(A_POOL)
            d = float(rng.randint(-4, 4))
            e = float(rng.randint(-8, 8))
            _, b, c = spf_to_nf(a, d, e)
            if not (ist_glatt(b) and ist_glatt(c)) or (a, d, e) in used:
                continue
            spf = rng.random() < 0.35
            eq = spf_latex(a, d, e) if spf else nf_latex(a, b, c)

            def f(x: float) -> float:
                return a * (x - d) ** 2 + e

            # Funktionswert
            x0 = float(rng.choice([v for v in range(-5, 6) if v != 0]))
            if rng.random() < 0.25:
                x0 += 0.5
            y0 = f(x0)

            # Stellen zu y₁: (x-d)² = k2 → x = d ± √k2; in jeder 6. Aufgabe keine Lösung
            if len(tasks) % 6 == 5:
                y1 = e - a * rng.choice([1, 2, 4])
                stellen: list[float] = []
            else:
                k2 = rng.choice([1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 16])
                y1 = e + a * k2
                r = math.sqrt(k2)
                stellen = [d - r, d + r]
            # y1 == y0: Die erste Teilfrage würde eine Lösung der zweiten verraten.
            if not ist_glatt(y1) or y1 in (0, y0) or abs(y1) > 80 or abs(y0) > 120:
                continue

            # Punktprobe
            lage = len(tasks) % 3
            px = float(rng.choice([v for v in range(-4, 5) if v != x0 and v != d]))
            abstand = rng.choice([0.5, 1, 2, 3])
            py = f(px) + (0, abstand, -abstand)[lage]
            if not ist_glatt(py):
                continue

            used.add((a, d, e))
            punkt = f"P({fmt(px)} \\mid {fmt(py)})"
            tasks.append(Task(
                einleitung=f"Gegeben ist die quadratische Funktion $ f $ mit{display_eq(eq)}",
                fragen=[
                    f"Berechne $ f({fmt(x0)}) $.",
                    (
                        f"Bestimme alle Stellen $ x $ mit $ f(x) = {fmt(y1)} $. "
                        "Gib sie in aufsteigender Reihenfolge an."
                    ),
                    f"Gib an, wie der Punkt $ {punkt} $ zum Graphen von $ f $ liegt.",
                ],
                antworten=[
                    f"$ f({fmt(x0)}) = ${numerical_analysis_calc(y0)}",
                    ns_antwort(stellen),
                    mc(_LAGEN, lage),
                ],
            ))

        return tasks
