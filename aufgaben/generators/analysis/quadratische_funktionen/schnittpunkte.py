"""Generator 08 – Schnittpunkte (Parabel–Gerade und Parabel–Parabel).

Differenzfunktion f − g = A(x² + px + q) mit den Fällen
zwei Schnittpunkte (glatt oder gerundet), ein Berührpunkt, kein Schnittpunkt.
Antwort: zwei Punkte S₁, S₂ (Gruppe mit „existiert nicht“).
"""

from __future__ import annotations

import math
import random

from aufgaben.core.latex import fmt
from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical_opt, numerical_opt_analysis, numerical_opt_none, punkt_eingabe
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.lineare_funktionen.shared import linear_latex
from aufgaben.generators.analysis.quadratische_funktionen.shared import (
    A_POOL,
    display_eq,
    ist_glatt,
    nf_latex,
    nullstellen,
    zyklus,
)

_FRAGE = (
    "Bestimme die Schnittpunkte der Graphen von $ f $ und $ g $. "
    "Gib sie nach aufsteigender $ x $-Koordinate an. "
    "Gibt es nur einen Schnittpunkt, gib ihn für beide Punkte an."
)


def _differenz(rng: random.Random, fall: str) -> tuple[float, float] | None:
    """(p, q) der normierten Differenz x² + px + q."""
    if fall == "glatt":
        s1, s2 = rng.randint(-5, 4), rng.randint(-5, 4)
        if s1 == s2:
            return None
        if rng.random() < 0.35:
            s1 += 0.5
        return float(-(s1 + s2)), float(s1 * s2)
    if fall == "wurzel":
        p, q = float(rng.randint(-6, 6)), float(rng.randint(-10, 4))
        D = (p / 2) ** 2 - q
        if D <= 0 or ist_glatt(math.sqrt(D)):
            return None
        return p, q
    if fall == "eine":
        s = float(rng.randint(-4, 4))
        return -2 * s, s * s
    p = float(rng.randint(-5, 5))
    return p, (p / 2) ** 2 + rng.choice([1, 2, 3])


def _y_feld(g, steigung: float, x: float) -> str:
    """y-Feld; ist x gerundet, darf y mit dem gerundeten x berechnet sein (Toleranz nach ``steigung``, dem größeren Betrag beider Steigungen an der Stelle)."""
    if ist_glatt(x, 2):
        return numerical_opt_analysis(g(x))
    tol = max(0.01, math.ceil(steigung * 0.005 * 100 + 1) / 100)
    return numerical_opt(g(x), tolerance=tol)


class SchnittpunkteQuadGenerator(TaskGenerator):
    generator_key = "analysis.quadratische_funktionen.schnittpunkte_quad"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        faelle = zyklus(rng, ["glatt"] * 4 + ["wurzel"] * 3 + ["eine", "keine"], count)
        varianten = zyklus(rng, ["pg", "pg", "pp"], count)

        for fall, variante in zip(faelle, varianten):
            task = None
            while task is None:
                task = self._task(rng, fall, variante)
            tasks.append(task)
        return tasks

    def _task(self, rng: random.Random, fall: str, variante: str) -> Task | None:
        pq = _differenz(rng, fall)
        if pq is None:
            return None
        p, q = pq
        if variante == "pg":
            A = rng.choice(A_POOL)
            a2, b2, c2 = 0.0, float(rng.randint(-4, 4)), float(rng.randint(-6, 6))
        else:
            a2 = rng.choice(A_POOL)
            A = rng.choice([v for v in A_POOL if v != -a2])
            b2, c2 = float(rng.randint(-4, 4)), float(rng.randint(-6, 6))
        a1, b1, c1 = a2 + A, b2 + A * p, c2 + A * q
        if a1 == 0 or not all(ist_glatt(v) for v in (a1, b1, c1)):
            return None
        if abs(b1) > 30 or abs(c1) > 40:
            return None

        eq_f = nf_latex(a1, b1, c1, name="f")
        if variante == "pp":
            eq_g = nf_latex(a2, b2, c2, name="g")
        elif b2 == 0:
            eq_g = f"g(x)={fmt(c2)}"  # Konstante ohne führendes Plus
        else:
            eq_g = linear_latex(b2, c2, name="g")

        xs = nullstellen(1, p, q)
        if not xs:
            antworten = [
                punkt_eingabe("S_1", numerical_opt_none(), numerical_opt_none()),
                punkt_eingabe("S_2", numerical_opt_none(), numerical_opt_none()),
            ]
        else:
            lo, hi = xs[0], xs[-1]
            g = lambda x: a2 * x * x + b2 * x + c2  # noqa: E731
            if abs(g(lo)) > 60 or abs(g(hi)) > 60:
                return None
            steigung = lambda x: max(abs(2 * a1 * x + b1), abs(2 * a2 * x + b2))  # noqa: E731
            antworten = [
                punkt_eingabe("S_1", numerical_opt_analysis(lo), _y_feld(g, steigung(lo), lo)),
                punkt_eingabe("S_2", numerical_opt_analysis(hi), _y_feld(g, steigung(hi), hi)),
            ]

        arten = (
            "die quadratische Funktion $ f $ und die lineare Funktion $ g $"
            if variante == "pg"
            else "die quadratischen Funktionen $ f $ und $ g $"
        )
        return Task(
            einleitung=(
                f"Gegeben sind {arten} mit"
                f"{display_eq(eq_f)}{display_eq(eq_g)}"
                + _FRAGE
            ),
            fragen=["Gib den ersten Schnittpunkt an.", "Gib den zweiten Schnittpunkt an."],
            antworten=antworten,
        )
