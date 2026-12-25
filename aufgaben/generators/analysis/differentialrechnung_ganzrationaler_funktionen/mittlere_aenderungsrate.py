"""Generator für Check 01 – Mittlere Änderungsrate."""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical_analysis_calc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import (
    PolynomialCase,
    display_eq,
    fmt,
    polynomial_latex,
)


# Breit gestreut (docs/inhalte.md, „Zahlenwahl“); die Reihenfolge mischt leichte und krummere Werte
LEADING_SEQUENCE = (
    1.0, -0.5, 0.2, -2.0, 0.25, -1.0, 1.5, -0.1, 0.4, -3.0,
    0.5, -0.25, 3.0, -0.4, 0.1, -1.5, 2.0, -0.2, -1.0, 0.5,
)
MAX_COEFFICIENT = 48.0
MAX_VALUE = 50.0
# Kommt im Training nicht noch einmal vor: Musterbeispiel 0,5x^2-x+1
_VERGEBEN = (0.5, -1.0)


class MittlereAenderungsrateGenerator(TaskGenerator):
    generator_key = "analysis.differentialrechnung_ganzrationaler_funktionen.mittlere_aenderungsrate"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[tuple[float, ...], int, int]] = set()

        while len(tasks) < count:
            a_value = LEADING_SEQUENCE[len(tasks) % len(LEADING_SEQUENCE)]
            case, center = _sample_quadratic(rng, a_value)
            if case.signature()[:-1] == _VERGEBEN:
                continue
            interval = _sample_interval(rng, case, center)
            if interval is None:
                continue

            left, right, avg_rate = interval
            key = (case.signature(), left, right)
            if key in used:
                continue
            used.add(key)

            trend_options = ["steigt im Mittel", "fällt im Mittel"]
            trend_index = 0 if avg_rate > 0 else 1

            tasks.append(
                Task(
                    einleitung=(
                        f"Gegeben:\n\n{display_eq(polynomial_latex(case))}\n\n"
                        "Berechne"
                    ),
                    fragen=[
                        f"die mittlere Änderungsrate von $ f $ im Intervall $ [{fmt(left)};{fmt(right)}] $.",
                    ],
                    antworten=[
                        f"$ m_{{[{fmt(left)};{fmt(right)}]}} = ${numerical_analysis_calc(avg_rate)}",
                    ],
                )
            )

        return tasks


def _sample_quadratic(rng: random.Random, a_value: float) -> tuple[PolynomialCase, int]:
    """f(x) = a((x-center)^2-distance^2) in Normalform mit handlichen Koeffizienten."""
    while True:
        center = rng.randint(-6, 6)
        distance = rng.choice((1, 2, 3, 4))
        case = PolynomialCase((a_value, -2.0 * a_value * center, a_value * (center * center - distance * distance)))
        if max(abs(value) for value in case.coeffs) <= MAX_COEFFICIENT:
            return case, center


def _sample_interval(rng: random.Random, case, center: int) -> tuple[int, int, float] | None:
    domain = list(range(max(-9, center - 4), min(9, center + 4) + 1))
    if len(domain) < 2:
        return None

    for _ in range(60):
        left, right = sorted(rng.sample(domain, 2))
        avg_rate = (case.evaluate(right) - case.evaluate(left)) / (right - left)
        if abs(avg_rate) < 0.15 or abs(avg_rate) > 15.0:
            continue
        if max(abs(case.evaluate(left)), abs(case.evaluate(right))) > MAX_VALUE:
            continue
        return left, right, avg_rate
    return None