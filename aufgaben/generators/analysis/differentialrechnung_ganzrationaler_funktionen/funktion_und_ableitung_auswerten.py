"""Generator für Check 03 – Funktion und Ableitung auswerten.

Vier Teilfragen: Funktionswert, Steigung, Stellen zum Funktionswert, Stellen zur Steigung.
Alles ist ohne Raten und ohne Taschenrechner lösbar:

- Grad 2: f(x)=y per Ausklammern oder pq-Formel, f'(x)=m ist linear.
- Grad 3: y ist das konstante Glied, also x bzw. x^2 ausklammern; der Rest ist linear,
  hat ganzzahlige Lösungen oder keine (x^2+k). f'(x)=m hat zwei ganzzahlige Lösungen.
- Die Leitkoeffizienten variieren breit; Funktionswerte und Steigungen haben höchstens zwei
  Nachkommastellen (docs/inhalte.md, „Zahlenwahl“).
"""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical_analysis_calc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import (
    PolynomialCase,
    align_equations,
    fmt,
    polynomial_latex,
)


QUADRATIC_LEADING_SEQUENCE = (0.5, -1.0, 0.25, -2.0, 0.2, -0.1, 3.0, -0.4, 1.5, -1.5)
# Gesuchte Stelle zu f'(x)=m bei Grad 2
QUADRATIC_SLOPE_X_SEQUENCE = (3, -1, 5, -3, 2, -4, -2, 1, 4, -5)
CUBIC_LEADING_SEQUENCE = (1.0, -0.5, 1.5, -0.2, 0.4, -1.0, 0.1, -0.25, 2.0, -3.0)
CONSTANT_VALUES = tuple(value for value in range(-8, 9) if value != 0)

# f(x)-d = a*x*(x^2+p*x+q); p ist gerade und durch 3 teilbar, damit beide pq-Formeln glatt bleiben
CUBIC_REST_SEQUENCE = ("linear", "pq", "wurzel", "linear", "pq", "ohne", "linear", "pq", "doppelt", "wurzel")
CUBIC_RESTS = {
    # x^2 ausklammern: x^2*(x+p)
    "linear": ((3, 0), (-3, 0), (6, 0), (-6, 0)),
    "pq": ((-6, 5), (6, 5), (-6, 8), (6, 8)),
    "wurzel": ((0, -1), (0, -4), (0, -9)),
    "doppelt": ((-6, 9), (6, 9)),
    "ohne": ((0, 1), (0, 2), (0, 3), (0, 4)),
}
MAX_VALUE = 40.0


class FunktionUndAbleitungAuswertenGenerator(TaskGenerator):
    generator_key = "analysis.differentialrechnung_ganzrationaler_funktionen.funktion_und_ableitung_auswerten"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, ...]] = set()

        while len(tasks) < count:
            index = len(tasks) // 2
            if len(tasks) % 2 == 0:
                sample = _sample_quadratic(
                    rng,
                    a_value=QUADRATIC_LEADING_SEQUENCE[index % len(QUADRATIC_LEADING_SEQUENCE)],
                    slope_x=QUADRATIC_SLOPE_X_SEQUENCE[index % len(QUADRATIC_SLOPE_X_SEQUENCE)],
                    factor_out=(index // 2) % 2 == 0,
                )
            else:
                sample = _sample_cubic(
                    rng,
                    a_value=CUBIC_LEADING_SEQUENCE[index % len(CUBIC_LEADING_SEQUENCE)],
                    rest=CUBIC_REST_SEQUENCE[index % len(CUBIC_REST_SEQUENCE)],
                )
            if sample is None:
                continue

            case, value_xs, slope_xs = sample
            shape = case.signature()[:-1]
            points = _sample_points(rng, case, value_xs, slope_xs)
            if shape in used or points is None:
                continue
            used.add(shape)
            tasks.append(_build_task(case, value_xs, slope_xs, *points, tangent_first=index % 2 == 0))

        return tasks


def _sample_quadratic(
    rng: random.Random, *, a_value: float, slope_x: int, factor_out: bool
) -> tuple[PolynomialCase, tuple[int, ...], tuple[int, ...]] | None:
    center = rng.choice((-3, -2, -1, 1, 2, 3))
    distance = abs(center) if factor_out else rng.choice([d for d in (1, 2, 3, 4) if d != abs(center)])
    case = PolynomialCase((a_value, -2.0 * a_value * center, float(rng.choice(CONSTANT_VALUES))))
    return case, (center - distance, center + distance), (slope_x,)


def _sample_cubic(
    rng: random.Random, *, a_value: float, rest: str
) -> tuple[PolynomialCase, tuple[int, ...], tuple[int, ...]] | None:
    p_value, q_value = rng.choice(CUBIC_RESTS[rest])
    case = PolynomialCase((a_value, a_value * p_value, a_value * q_value, float(rng.choice(CONSTANT_VALUES))))

    value_xs = tuple(x for x in range(-6, 7) if x == 0 or x * x + p_value * x + q_value == 0)
    center = -p_value // 3
    offset = rng.choice((1, 2, 3))
    return case, value_xs, (center - offset, center + offset)


def _sample_points(
    rng: random.Random, case: PolynomialCase, value_xs: tuple[int, ...], slope_xs: tuple[int, ...]
) -> tuple[int, int] | None:
    """Stellen für Funktionswert und Steigung; sie verraten keine Lösung der beiden Gleichungen."""
    derivative = case.derivative(1)
    limit = 5 if case.degree == 2 else 4
    candidates = [x for x in range(-limit, limit + 1) if x != 0]
    value_points = [x for x in candidates if x not in value_xs and _is_handy(case.evaluate(x))]
    slope_points = [x for x in candidates if x not in slope_xs and _is_handy(derivative.evaluate(x))]
    if (
        not value_points
        or not slope_points
        or set(value_xs) == set(slope_xs)
        or not _is_handy(case.evaluate(value_xs[0]))
        or not _is_handy(derivative.evaluate(slope_xs[0]))
    ):
        return None
    x_value, x_slope = rng.choice(value_points), rng.choice(slope_points)
    return None if x_value == x_slope else (x_value, x_slope)


def _is_handy(value: float) -> bool:
    return abs(value - round(value, 2)) < 1e-9 and abs(value) <= MAX_VALUE


def _build_task(
    case: PolynomialCase,
    value_xs: tuple[int, ...],
    slope_xs: tuple[int, ...],
    x_value: int,
    x_slope: int,
    *,
    tangent_first: bool,
) -> Task:
    derivative = case.derivative(1)
    y_target = fmt(case.evaluate(value_xs[0]))
    m_target = fmt(derivative.evaluate(slope_xs[0]))
    slope = numerical_analysis_calc(derivative.evaluate(x_slope))
    where = "die Stelle $ x $, an der" if len(slope_xs) == 1 else "alle Stellen $ x $, an denen"

    # Jede Aufgabe spricht einmal von der Tangente und einmal von f'
    if tangent_first:
        slope_question = f"die Steigung der Tangente an den Graphen von $ f $ an der Stelle $ x={fmt(x_slope)} $."
        slope_answer = f"$ m = ${slope}"
        slope_xs_question = f"{where} $ f'(x)={m_target} $ gilt."
    else:
        slope_question = f"den Wert der Ableitung an der Stelle $ x={fmt(x_slope)} $."
        slope_answer = f"$ f'({fmt(x_slope)}) = ${slope}"
        slope_xs_question = f"{where} die Tangente an den Graphen von $ f $ die Steigung $ m={m_target} $ hat."

    return Task(
        einleitung=(
            "Gegeben ist die Funktion $ f $ mit\n\n"
            f"{align_equations([polynomial_latex(case), polynomial_latex(derivative, name="f'")])}\n\n"
            "Berechne"
        ),
        fragen=[
            f"den Funktionswert von $ f $ an der Stelle $ x={fmt(x_value)} $.",
            slope_question,
            f"alle Stellen $ x $, an denen $ f $ den Wert $ y={y_target} $ hat.{_order_hint(value_xs)}",
            f"{slope_xs_question}{_order_hint(slope_xs)}",
        ],
        antworten=[
            f"$ f({fmt(x_value)}) = ${numerical_analysis_calc(case.evaluate(x_value))}",
            slope_answer,
            _x_solution_answer(value_xs),
            _x_solution_answer(slope_xs),
        ],
    )


def _order_hint(x_values: tuple[int, ...]) -> str:
    return " Gib die Lösungen in aufsteigender Reihenfolge an." if len(x_values) > 1 else ""


def _x_solution_answer(x_values: tuple[int, ...]) -> str:
    if len(x_values) == 1:
        return f"$ x = ${numerical_analysis_calc(x_values[0])}"
    return "\n".join(
        f"$ x_{index} = ${numerical_analysis_calc(x_value)}"
        for index, x_value in enumerate(x_values, start=1)
    )
