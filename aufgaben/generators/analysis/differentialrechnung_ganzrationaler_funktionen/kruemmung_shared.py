"""Gemeinsames für Check 10–12 (Wendestellen und Krümmung): einfache Funktionen 3. und 4. Grades, Intervallfelder.

Alles ist ohne Raten und ohne Taschenrechner lösbar (docs/inhalte.md, „Zahlenwahl“):

- Grad 3: f''(x)=0 ist linear.
- Grad 4: f''(x)=0 per pq-Formel ("pq"), durch Ausklammern ("ausklammern") oder als x^2=k ("wurzel").
- Die Stellen sind ganzzahlig oder enden auf ,5; die Leitkoeffizienten geben die Checks vor.
"""

from __future__ import annotations

import random

from aufgaben.core.placeholders import (
    eingabe_gruppe,
    interval_bound_analysis,
    interval_bound_neg_inf,
    interval_bound_pos_inf,
    numerical_opt_none,
)
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.extrem_monotonie_shared import (
    interval_delimiters,
)
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import PolynomialCase


Interval = tuple[float | None, float | None]
Sample = tuple[PolynomialCase, tuple[float, ...]]

INTEGER_XS = tuple(float(value) for value in range(-5, 6))
HALF_XS = (-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5)
SMALL_VALUES = tuple(float(value) for value in range(-9, 10))
MAX_COEFFICIENT = 40.0


def sample_cubic(rng: random.Random, a_value: float, *, half: bool) -> Sample:
    """f''(x) = 6a(x-w), also f(x) = ax^3 - 3aw*x^2 + cx + d."""
    root = rng.choice(HALF_XS if half else [x for x in INTEGER_XS if x != 0])
    case = PolynomialCase((a_value, -3 * a_value * root, rng.choice(SMALL_VALUES), rng.choice(SMALL_VALUES)))
    return case, (root,)


def sample_quartic(rng: random.Random, a_value: float, kind: str, *, half: bool = False) -> Sample | None:
    """f''(x) = 12a(x-left)(x-right), also f(x) = ax^4 - 2a(left+right)x^3 + 6a*left*right*x^2 + cx + d."""
    if kind == "wurzel":
        right = rng.choice((1.0, 2.0, 3.0, 4.0))
        left = -right
    elif kind == "ausklammern":
        left, right = sorted((0.0, rng.choice([x for x in INTEGER_XS if x != 0])))
    else:
        left, right = sorted(rng.sample([x for x in (HALF_XS if half else INTEGER_XS) if x != 0], 2))
        if left == -right:
            return None
    case = PolynomialCase(
        (
            a_value,
            -2 * a_value * (left + right),
            6 * a_value * left * right,
            rng.choice(SMALL_VALUES),
            rng.choice(SMALL_VALUES),
        )
    )
    return case, (left, right)


def shape(case: PolynomialCase) -> tuple[float, ...]:
    """Der Teil des Terms, der f'' bestimmt; zwei Aufgaben sollen sich nicht nur in cx+d unterscheiden."""
    return case.signature()[:-2]


def has_decimals(value: float, decimals: int) -> bool:
    return abs(value - round(value, decimals)) < 1e-9


def has_short_coefficients(case: PolynomialCase, *, maximum: float = MAX_COEFFICIENT) -> bool:
    """Kurze Koeffizienten, damit alles schriftlich rechenbar bleibt."""
    a_value, *rest = case.coeffs
    decimals = 1 if has_decimals(a_value, 1) else 2
    return all(abs(value) <= maximum and has_decimals(value, decimals) for value in rest)


def curvature_intervals(
    case: PolynomialCase, change_xs: tuple[float, ...]
) -> tuple[tuple[Interval, ...], tuple[Interval, ...]]:
    """Links- und rechtsgekrümmte Intervalle; change_xs sind die Vorzeichenwechsel von f'', aufsteigend."""
    bounds = (None, *change_xs, None)
    left_curved: list[Interval] = []
    right_curved: list[Interval] = []
    # Rechts von allen Nullstellen hat f'' das Vorzeichen des Leitkoeffizienten, danach wechselt es jeweils.
    positive = case.coeffs[0] > 0
    for bounds_pair in reversed(list(zip(bounds, bounds[1:]))):
        (left_curved if positive else right_curved).insert(0, bounds_pair)
        positive = not positive
    return tuple(left_curved), tuple(right_curved)


def interval_field(interval: Interval | None, *, name: str = "I") -> str:
    if interval is None:
        # Klammern wie bei einem echten Intervall, damit sie das leere Feld nicht verraten
        return eingabe_gruppe(f"${name}=[${numerical_opt_none()}$; ${numerical_opt_none()}$)$")
    left, right = interval
    left_bracket, right_bracket = interval_delimiters(left, right)
    left_field = interval_bound_neg_inf() if left is None else interval_bound_analysis(left)
    right_field = interval_bound_pos_inf() if right is None else interval_bound_analysis(right)
    return eingabe_gruppe(f"${name}={left_bracket}${left_field}$; ${right_field}${right_bracket}$")
