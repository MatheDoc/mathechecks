"""Generator 04 – Wertetabelle und Gleichung (quadratisch).

Drei Varianten (reihum):
- vervollständigen: Gleichung (Normal- oder Scheitelpunktform) gegeben, fehlende f(x) berechnen.
- scheitel: Tabelle symmetrisch um den Scheitel; fehlenden Wert über die Symmetrie ergänzen,
  Scheitelpunkt angeben, Scheitelpunktform aufstellen (a = f(d+1) − e). Kein Gleichungssystem.
- nullstellen: Tabelle mit zwei Nullstellen; Nullstellen ablesen, faktorisierte Form aufstellen
  (a über ein weiteres Wertepaar).
"""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical_analysis_calc, punkt_eingabe
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.quadratische_funktionen.shared import (
    display_eq,
    ff_antwort,
    fmt,
    nf_latex,
    spf_antwort,
    spf_latex,
    zyklus,
)

_A_TAB = [-3, -2, -1.5, -1, -0.5, -0.25, 0.25, 0.5, 1.5, 2, 3]


def _zahl(value: float) -> str:
    """Zahl als Text für die Tabellenzelle (Dezimalkomma, Minuszeichen U+2212)."""
    return fmt(value).replace("-", "\u2212")


def _tabelle(xs: list[float], ys: list[float], versteckt: list[int]) -> dict:
    zeile: list = ["$ f(x) $"] + [None if i in versteckt else _zahl(y) for i, y in enumerate(ys)]
    spec: dict = {
        "type": "tabelle",
        "kopf": ["$ x $"] + [_zahl(x) for x in xs],
        "zeilen": [zeile],
    }
    if versteckt:
        spec["felder"] = {f"z0s{i + 1}": k for k, i in enumerate(versteckt)}
    return {"type": "plot", "spec": spec}


class WertetabelleGleichungQuadGenerator(TaskGenerator):
    generator_key = "analysis.quadratische_funktionen.wertetabelle_gleichung_quad"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set = set()
        for variante in zyklus(rng, ["vervollstaendigen", "scheitel", "nullstellen", "scheitel", "vervollstaendigen"], count):
            while True:
                task, key = getattr(self, "_" + variante)(rng)
                if task is not None and key not in used:
                    used.add(key)
                    tasks.append(task)
                    break
        return tasks

    # -----------------------------------------------------------------
    def _vervollstaendigen(self, rng: random.Random):
        a = rng.choice(_A_TAB)
        if rng.random() < 0.6:
            b = rng.randint(-5, 5)
            c = rng.randint(-6, 6)
            eq = nf_latex(a, b, c)
            f = lambda x: a * x * x + b * x + c  # noqa: E731
            key = ("nf", a, b, c)
        else:
            d = rng.randint(-2, 2)
            e = rng.randint(-5, 5)
            if d == 0:
                return None, None
            eq = spf_latex(a, d, e)
            f = lambda x: a * (x - d) ** 2 + e  # noqa: E731
            key = ("spf", a, d, e)
        start = rng.choice([-3, -2, -1])
        xs = [start + i for i in range(6)]
        ys = [f(x) for x in xs]
        if any(abs(y) > 60 for y in ys):
            return None, None
        versteckt = sorted(rng.sample(range(6), 4))
        return Task(
            einleitung=f"Gegeben ist die quadratische Funktion $ f $ mit{display_eq(eq)}",
            auftrag="Vervollständige die Wertetabelle.",
            fragen=[""] * len(versteckt),
            antworten=[numerical_analysis_calc(ys[i]) for i in versteckt],
            visual=_tabelle(xs, ys, versteckt),
        ), key

    # -----------------------------------------------------------------
    def _scheitel(self, rng: random.Random):
        a = rng.choice(_A_TAB)
        d = rng.randint(-3, 3)
        e = rng.randint(-6, 8)
        xs = [d - 3 + i for i in range(7)]
        ys = [a * (x - d) ** 2 + e for x in xs]
        if any(abs(y) > 40 for y in ys):
            return None, None
        # Ein Wert fehlt; sein Spiegelwert steht in der Tabelle (nicht der Scheitel).
        fehl = rng.choice([0, 1, 2, 4, 5, 6])
        return Task(
            einleitung=(
                "Die Wertetabelle gehört zu einer quadratischen Funktion $ f $. "
                "Ein Funktionswert fehlt."
            ),
            auftrag="Ergänze den fehlenden Funktionswert mithilfe der Symmetrie.",
            fragen=[
                "",
                "Gib den Scheitelpunkt des Graphen von $ f $ an.",
                "Bestimme die Gleichung von $ f $ in Scheitelpunktform.",
            ],
            antworten=[
                numerical_analysis_calc(ys[fehl]),
                punkt_eingabe("S", numerical_analysis_calc(d), numerical_analysis_calc(e)),
                spf_antwort(a, d, e),
            ],
            visual=_tabelle(xs, ys, [fehl]),
        ), ("s", a, d, e)

    # -----------------------------------------------------------------
    def _nullstellen(self, rng: random.Random):
        a = rng.choice(_A_TAB)
        x1 = rng.randint(-4, 2)
        x2 = x1 + rng.choice([2, 3, 4])
        start = x1 - rng.choice([1, 2])
        xs = [start + i for i in range(7)]
        if xs[-1] < x2:
            return None, None
        ys = [a * (x - x1) * (x - x2) for x in xs]
        if any(abs(y) > 40 for y in ys):
            return None, None
        return Task(
            einleitung="Die Wertetabelle gehört zu einer quadratischen Funktion $ f $.",
            fragen=[
                "Gib die Nullstellen von $ f $ in aufsteigender Reihenfolge an.",
                "Bestimme die Gleichung von $ f $ in faktorisierter Form mit $ x_1 < x_2 $.",
            ],
            antworten=[
                f"$ x_1 = ${numerical_analysis_calc(x1)}$ \\quad x_2 = ${numerical_analysis_calc(x2)}",
                ff_antwort(a, x1, x2),
            ],
            visual=_tabelle(xs, ys, []),
        ), ("n", a, x1, x2)
