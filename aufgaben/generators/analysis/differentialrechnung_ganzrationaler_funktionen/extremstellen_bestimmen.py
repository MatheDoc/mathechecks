"""Generator für Check 07 – Einfache Extrempunkte bestimmen.

Alles ist ohne Raten und ohne Taschenrechner lösbar (docs/inhalte.md, „Zahlenwahl“):

- Grad 2: f'(x)=0 ist linear.
- Grad 3: f'(x)=0 per pq-Formel ("pq"), durch Ausklammern ("ausklammern") oder als x^2=k ("wurzel").
- Die Stellen sind ganzzahlig oder enden auf ,5; die Leitkoeffizienten variieren breit.
"""

from __future__ import annotations

import random

from aufgaben.core.placeholders import mc, numerical_opt_analysis, numerical_opt_none, punkt_eingabe
from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import (
    PolynomialCase,
    polynomial_latex,
)


QUADRATIC_LEADING_SEQUENCE = (0.5, -1.0, 0.25, -2.0, 0.2, -0.1, 3.0, -0.4, 1.5, -1.5)
CUBIC_LEADING_SEQUENCE = (1.0, -0.5, 0.2, -2.0, 0.25, -1.0, 0.1, -0.4, 2.0, -0.25)
CUBIC_KIND_SEQUENCE = ("pq", "ausklammern", "pq", "pq", "wurzel", "pq", "ausklammern", "pq", "pq", "ausklammern")

INTEGER_XS = tuple(float(value) for value in range(-6, 7))
HALF_XS = (-4.5, -3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5, 4.5)
CUBIC_HALF_XS = (-2.5, -1.5, -0.5, 0.5, 1.5, 2.5)
CONSTANT_VALUES = tuple(float(value) for value in range(-9, 10))
MAX_COEFFICIENT = 24.0
MAX_VALUE = 40.0

# Kommen im Training nicht noch einmal vor: Musterbeispiel x^3-3x und Leitfunktion x^3-6x^2+9x
_VERGEBEN = {(1.0, 0.0, -3.0), (1.0, -6.0, 9.0)}
_POINT_KIND_OPTIONS = ["Hochpunkt", "Tiefpunkt", "keine"]


class ExtremstellenBestimmenGenerator(TaskGenerator):
    generator_key = "analysis.differentialrechnung_ganzrationaler_funktionen.extremstellen_bestimmen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, ...]] = set(_VERGEBEN)

        for number in range(count):
            index = number // 2
            for _ in range(5000):
                sample = _sample_quadratic(rng, index) if number % 2 == 0 else _sample_cubic(rng, index)
                if sample is None:
                    continue
                case, extreme_xs = sample
                shape = case.signature()[:-1]
                if shape in used or not _is_handy(case, extreme_xs):
                    continue
                used.add(shape)
                tasks.append(_build_task(case, extreme_xs))
                break
            else:
                raise ValueError("Konnte nicht genug einfache Extrempunkt-Aufgaben erzeugen.")

        return tasks


def _sample_quadratic(rng: random.Random, index: int) -> tuple[PolynomialCase, tuple[float, ...]] | None:
    a_value = QUADRATIC_LEADING_SEQUENCE[index % len(QUADRATIC_LEADING_SEQUENCE)]
    # Jede dritte Aufgabe hat eine Extremstelle auf ,5
    x_value = rng.choice(HALF_XS if index % 3 == 1 else [x for x in INTEGER_XS if x != 0])
    case = PolynomialCase((a_value, -2 * a_value * x_value, rng.choice(CONSTANT_VALUES)))
    return case, (x_value,)


def _sample_cubic(rng: random.Random, index: int) -> tuple[PolynomialCase, tuple[float, ...]] | None:
    """f'(x) = 3a(x-left)(x-right), also f(x) = ax^3 - 1,5a(left+right)x^2 + 3a*left*right*x + d."""
    a_value = CUBIC_LEADING_SEQUENCE[index % len(CUBIC_LEADING_SEQUENCE)]
    kind = CUBIC_KIND_SEQUENCE[index % len(CUBIC_KIND_SEQUENCE)]
    if kind == "wurzel":
        right = rng.choice((2.0, 3.0, 4.0, 5.0))
        left = -right
    elif kind == "ausklammern":
        left, right = sorted((0.0, rng.choice([x for x in INTEGER_XS if abs(x) >= 2])))
    else:
        xs = CUBIC_HALF_XS if index % 4 == 3 else INTEGER_XS
        left, right = sorted(rng.sample([x for x in xs if x != 0], 2))
        if left == -right:
            return None
    case = PolynomialCase(
        (a_value, -1.5 * a_value * (left + right), 3 * a_value * left * right, rng.choice(CONSTANT_VALUES))
    )
    return case, (left, right)


def _is_handy(case: PolynomialCase, extreme_xs: tuple[float, ...]) -> bool:
    """Kurze Koeffizienten und Funktionswerte, damit alles schriftlich rechenbar bleibt."""
    a_value, *rest = case.coeffs
    values = [case.evaluate(x) for x in extreme_xs]
    decimals = 2 if abs(a_value) == 0.25 else 1
    return (
        all(abs(value) <= MAX_COEFFICIENT and _has_decimals(value, decimals) for value in rest)
        and all(abs(value) <= MAX_VALUE and _has_decimals(value, 2) for value in values)
    )


def _has_decimals(value: float, decimals: int) -> bool:
    return abs(value - round(value, decimals)) < 1e-9


def _build_task(case: PolynomialCase, extreme_xs: tuple[float, ...]) -> Task:
    second_derivative = case.derivative(2)
    high_x = next((x for x in extreme_xs if second_derivative.evaluate(x) < 0), None)
    low_x = next((x for x in extreme_xs if second_derivative.evaluate(x) > 0), None)
    return Task(
        einleitung=(
            f"Gegeben ist die Funktion $$ {polynomial_latex(case)}. $$ "
            "Gib die Stellen in aufsteigender Reihenfolge an. "
            "Gibt es eine Stelle oder einen Punkt nicht, kreuzt du „existiert nicht“ an, als Art wählst du „keine“. Bestimme"
        ),
        fragen=[
            "alle Stellen, die die notwendige Bedingung für Extremstellen erfüllen.",
            "an jeder dieser Stellen den Wert von $f''$ und die Art des Extrempunkts.",
            "den Hochpunkt des Graphen von $f$.",
            "den Tiefpunkt des Graphen von $f$.",
        ],
        antworten=[
            _x_answer(extreme_xs),
            _second_derivative_and_kind_answer(second_derivative, extreme_xs),
            _point_answer(case, high_x, prefix="H"),
            _point_answer(case, low_x, prefix="T"),
        ],
    )


def _x_answer(extreme_xs: tuple[float, ...]) -> str:
    second = numerical_opt_analysis(extreme_xs[1]) if len(extreme_xs) > 1 else numerical_opt_none()
    return f"$ x_1 = ${numerical_opt_analysis(extreme_xs[0])} $\\quad x_2 = ${second}"


def _second_derivative_and_kind_answer(second_derivative: PolynomialCase, extreme_xs: tuple[float, ...]) -> str:
    entries: list[str] = []
    for label, x_value in enumerate(extreme_xs, start=1):
        value = second_derivative.evaluate(x_value)
        kind = mc(_POINT_KIND_OPTIONS, 0 if value < 0 else 1)
        entries.append(f"$f''(x_{label})=${numerical_opt_analysis(value)} $\\quad$ Art:{kind}")
    if len(extreme_xs) == 1:
        entries.append(f"$f''(x_2)=${numerical_opt_none()} $\\quad$ Art:{mc(_POINT_KIND_OPTIONS, 2)}")
    return "<br>".join(entries)


def _point_answer(case: PolynomialCase, x_value: float | None, *, prefix: str) -> str:
    if x_value is None:
        return punkt_eingabe(prefix, numerical_opt_none(), numerical_opt_none())
    return punkt_eingabe(prefix, numerical_opt_analysis(x_value), numerical_opt_analysis(case.evaluate(x_value)))
