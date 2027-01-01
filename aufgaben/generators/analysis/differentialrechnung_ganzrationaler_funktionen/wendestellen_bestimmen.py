"""Generator für Check 10 – Einfache Wendestellen bestimmen (Zahlenwahl: siehe kruemmung_shared)."""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc, numerical_opt_analysis, numerical_opt_none, punkt_eingabe
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.kruemmung_shared import (
    has_decimals,
    has_short_coefficients,
    sample_cubic,
    sample_quartic,
    shape,
)
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import (
    PolynomialCase,
    polynomial_latex,
)


CUBIC_LEADING_SEQUENCE = (0.5, -2.0, 0.1, -1.0, -0.4, 1.5, -0.2, 3.0, 0.25, -0.5)
QUARTIC_LEADING_SEQUENCE = (1.0, -0.5, 0.25, -0.1, -1.0, 0.5, -0.25, 0.2, 1.5, -0.5)
QUARTIC_KIND_SEQUENCE = (
    "pq", "ausklammern", "pq", "wurzel", "pq", "pq", "ausklammern", "pq", "ausklammern", "pq",
)
MAX_VALUE = 60.0

# Kommen im Training nicht noch einmal vor: Musterbeispiel, Leitfunktion des Skripts, Warm-Up, Arbeitsblatt
_VERGEBEN = {
    (1.0, -3.0), (1.0, -6.0), (-1.0, 3.0), (-1.0, 6.0), (1.0, -4.0, 0.0),
    (-0.2, 3.6), (0.5, -3.0), (0.5, -1.0, -6.0),
}
_KIND_OPTIONS = ["maximale Steigung", "minimale Steigung", "keine"]


class WendestellenBestimmenGenerator(TaskGenerator):
    generator_key = "analysis.differentialrechnung_ganzrationaler_funktionen.wendestellen_bestimmen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, ...]] = set(_VERGEBEN)

        for number in range(count):
            index = number // 2
            for _ in range(5000):
                if number % 2 == 0:
                    # Jede dritte Aufgabe hat eine Wendestelle auf ,5
                    a_value = CUBIC_LEADING_SEQUENCE[index % len(CUBIC_LEADING_SEQUENCE)]
                    sample = sample_cubic(rng, a_value, half=index % 3 == 1)
                else:
                    a_value = QUARTIC_LEADING_SEQUENCE[index % len(QUARTIC_LEADING_SEQUENCE)]
                    sample = sample_quartic(rng, a_value, QUARTIC_KIND_SEQUENCE[index % len(QUARTIC_KIND_SEQUENCE)])
                if sample is None:
                    continue
                case, xs = sample
                if shape(case) in used or not has_short_coefficients(case) or not _has_short_values(case, xs):
                    continue
                used.add(shape(case))
                tasks.append(_build_task(case, xs))
                break
            else:
                raise ValueError("Konnte nicht genug einfache Wendestellen-Aufgaben erzeugen.")

        return tasks


def _has_short_values(case: PolynomialCase, xs: tuple[float, ...]) -> bool:
    values = [case.evaluate(x) for x in xs]
    return all(abs(value) <= MAX_VALUE and has_decimals(value, 2) for value in values)


def _build_task(case: PolynomialCase, xs: tuple[float, ...]) -> Task:
    third_derivative = case.derivative(3)
    maximal_x = next((x for x in xs if third_derivative.evaluate(x) < 0), None)
    minimal_x = next((x for x in xs if third_derivative.evaluate(x) > 0), None)
    return Task(
        einleitung=(
            f"Gegeben ist die Funktion $$ {polynomial_latex(case)}. $$ "
            "Gib die Stellen in aufsteigender Reihenfolge an. "
            "Gibt es eine Stelle oder einen Punkt nicht, kreuzt du „existiert nicht“ an, als Art wählst du „keine“. Bestimme"
        ),
        fragen=[
            "alle Stellen, die die notwendige Bedingung für Wendestellen erfüllen.",
            "an jeder dieser Stellen den Wert von $f'''$ und die Art der Wendestelle.",
            "den Wendepunkt mit maximaler Steigung.",
            "den Wendepunkt mit minimaler Steigung.",
        ],
        antworten=[
            _x_answer(xs),
            _third_derivative_and_kind_answer(third_derivative, xs),
            _point_answer(case, maximal_x, prefix=r"W_{\max}"),
            _point_answer(case, minimal_x, prefix=r"W_{\min}"),
        ],
    )


def _x_answer(xs: tuple[float, ...]) -> str:
    second = numerical_opt_analysis(xs[1]) if len(xs) > 1 else numerical_opt_none()
    return f"$ x_1 = ${numerical_opt_analysis(xs[0])} $\\quad x_2 = ${second}"


def _third_derivative_and_kind_answer(third_derivative: PolynomialCase, xs: tuple[float, ...]) -> str:
    entries: list[str] = []
    for label, x_value in enumerate(xs, start=1):
        value = third_derivative.evaluate(x_value)
        kind = mc(_KIND_OPTIONS, 0 if value < 0 else 1)
        entries.append(f"$f'''(x_{label})=${numerical_opt_analysis(value)} $\\quad$ Art:{kind}")
    if len(xs) == 1:
        entries.append(f"$f'''(x_2)=${numerical_opt_none()} $\\quad$ Art:{mc(_KIND_OPTIONS, 2)}")
    return "<br>".join(entries)


def _point_answer(case: PolynomialCase, x_value: float | None, *, prefix: str) -> str:
    if x_value is None:
        return punkt_eingabe(prefix, numerical_opt_none(), numerical_opt_none())
    return punkt_eingabe(prefix, numerical_opt_analysis(x_value), numerical_opt_analysis(case.evaluate(x_value)))
