"""Generator 10 – Gleichung aufstellen (quadratisch).

Varianten (reihum): Scheitelpunkt + Punkt, zwei Nullstellen + Punkt, drei Punkte (doppelt gewichtet,
meist mit einem Punkt auf der y-Achse wie im Abitur). Ergebnis jeweils in Normalform.
"""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.quadratische_funktionen.shared import (
    A_POOL,
    ff_to_nf,
    fmt,
    ist_glatt,
    nf_antwort,
    spf_to_nf,
    zyklus,
)

_FRAGE = "Bestimme die Gleichung von $ f $ in Normalform $ f(x)=ax^2+bx+c $."


def _p(name: str, x: float, y: float) -> str:
    return f"{name}({fmt(x)} \\mid {fmt(y)})"


class GleichungAufstellenQuadGenerator(TaskGenerator):
    generator_key = "analysis.quadratische_funktionen.gleichung_aufstellen_quad"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set = set()
        for variante in zyklus(rng, ["scheitel", "nullstellen", "drei", "drei"], count):
            while True:
                res = getattr(self, "_" + variante)(rng)
                if res is None:
                    continue
                text, (a, b, c) = res
                if not all(ist_glatt(v) for v in (a, b, c)) or (a, b, c) in used:
                    continue
                used.add((a, b, c))
                tasks.append(Task(
                    einleitung=text,
                    fragen=[_FRAGE],
                    antworten=[nf_antwort(a, b, c)],
                ))
                break
        return tasks

    def _scheitel(self, rng: random.Random):
        a = rng.choice(A_POOL)
        d = float(rng.randint(-5, 5))
        e = float(rng.randint(-8, 8))
        px = d + rng.choice([-4, -3, -2, -1, 1, 2, 3, 4])
        py = a * (px - d) ** 2 + e
        if not ist_glatt(py) or abs(py) > 80:
            return None
        text = (
            f"Der Graph der quadratischen Funktion $ f $ hat den Scheitelpunkt "
            f"$ {_p('S', d, e)} $ und verläuft durch den Punkt $ {_p('P', px, py)} $."
        )
        return text, spf_to_nf(a, d, e)

    def _nullstellen(self, rng: random.Random):
        a = rng.choice(A_POOL)
        x1 = float(rng.randint(-6, 4))
        x2 = x1 + rng.randint(1, 7)
        if rng.random() < 0.25:
            x2 += 0.5
        px = float(rng.choice([v for v in range(-7, 8) if v not in (x1, x2)]))
        py = a * (px - x1) * (px - x2)
        if not ist_glatt(py) or abs(py) > 80:
            return None
        text = (
            f"Die quadratische Funktion $ f $ hat die Nullstellen $ x_1 = {fmt(x1)} $ "
            f"und $ x_2 = {fmt(x2)} $. Ihr Graph verläuft durch den Punkt $ {_p('P', px, py)} $."
        )
        return text, ff_to_nf(a, x1, x2)

    def _drei(self, rng: random.Random):
        a = rng.choice([-3, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 3])
        b = float(rng.randint(-6, 6))
        c = float(rng.randint(-8, 10))
        if rng.random() < 0.7:
            xs = sorted([0.0] + [float(v) for v in rng.sample([-4, -3, -2, -1, 1, 2, 3, 4, 5], 2)])
        else:
            xs = sorted(float(v) for v in rng.sample([-4, -3, -2, -1, 1, 2, 3, 4, 5], 3))
        pts = [(x, a * x * x + b * x + c) for x in xs]
        if any(abs(y) > 80 for _, y in pts):
            return None
        text = (
            "Der Graph der quadratischen Funktion $ f $ verläuft durch die Punkte "
            f"$ {_p('A', *pts[0])} $, $ {_p('B', *pts[1])} $ und $ {_p('C', *pts[2])} $."
        )
        return text, (a, b, c)
