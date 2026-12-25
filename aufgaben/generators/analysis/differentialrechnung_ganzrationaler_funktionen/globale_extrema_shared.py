"""Gemeinsames für Check 13 und 14: globale Extrema einer ganzrationalen Funktion g auf einem Definitionsbereich.

Check 13 untersucht g = f, Check 14 g = f'. Alles ist ohne Raten und ohne Taschenrechner lösbar
(docs/inhalte.md, „Zahlenwahl“). Die Gleichung g'(x)=0 hat je Art die Form

- "linear": g'(x) = k(x-p),
- "pq", "ausklammern", "wurzel": quadratisch mit zwei Lösungen,
- "x", "x2": Grad 3, x bzw. x^2 lässt sich ausklammern,
- "drei", "doppelt", "rest": Grad 3, teilweise faktorisiert angegeben. Die Form k(x-p)(x^2+bx+c) ist immer dieselbe
  und verrät nicht, ob die Klammer zwei, eine oder keine weitere Lösung liefert.

Jede Aufgabe gibt vor, wo Maximum und Minimum liegen: "innen", "rand" oder "unendlich" (existiert nicht).
Kein Extremwert wird an zwei Stellen angenommen, die Antwort ist also immer eindeutig.
"""

from __future__ import annotations

from dataclasses import dataclass
import random

from aufgaben.core.latex import fmt
from aufgaben.core.placeholders import eingabe_gruppe, numerical_opt_analysis, numerical_opt_none
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.extrem_monotonie_shared import (
    interval_delimiters,
)
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import (
    PolynomialCase,
    integrate_polynomial,
    multiply_polynomials,
    polynomial_latex,
    scale_polynomial,
)


INTEGER_XS = tuple(float(value) for value in range(-6, 7) if value != 0)
SMALL_VALUES = tuple(float(value) for value in range(-9, 10))
MIN_WIDTH, MAX_WIDTH = 3.0, 9.0
# So weit liegt der Sieger mindestens vor dem nächsten Kandidaten
MIN_LEAD = 0.5


@dataclass(frozen=True)
class Plan:
    """Vorgaben einer Aufgabe: Art, Leitkoeffizient von f, Definitionsbereich, Lage von Maximum und Minimum."""

    kind: str
    a_value: float
    domain: str  # "endlich", "links_offen", "rechts_offen", "alles"
    max_at: str
    min_at: str
    outside: int = 0  # so viele Lösungen von g'(x)=0 liegen außerhalb des Definitionsbereichs


@dataclass(frozen=True)
class Domain:
    left: float | None
    right: float | None

    def latex(self) -> str:
        left_text = r"-\infty" if self.left is None else fmt(self.left)
        right_text = r"\infty" if self.right is None else fmt(self.right)
        left_bracket, right_bracket = interval_delimiters(self.left, self.right)
        return f"{left_bracket}{left_text}; {right_text}{right_bracket}"

    def contains(self, x_value: float) -> bool:
        return (self.left is None or x_value > self.left) and (self.right is None or x_value < self.right)


@dataclass(frozen=True)
class Extremum:
    at: str  # "innen", "rand", "unendlich" (existiert nicht, x und value sind dann None)
    x: float | None
    value: float | None


def derivative_factors(rng: random.Random, kind: str) -> tuple[tuple[tuple[float, ...], ...], tuple[float, ...]] | None:
    """Faktoren von g' ohne Vorfaktor und alle Lösungen von g'(x)=0."""
    first, second, third = rng.sample(INTEGER_XS, 3)
    if kind == "linear":
        return ((1.0, -first),), (first,)
    if kind == "pq":
        if first == -second:
            return None
        return ((1.0, -first), (1.0, -second)), (first, second)
    if kind == "ausklammern":
        return ((1.0, 0.0), (1.0, -first)), (0.0, first)
    if kind == "wurzel":
        return ((1.0, 0.0, -first * first),), (first, -first)
    if kind == "x":
        return ((1.0, 0.0), multiply_polynomials((1.0, -first), (1.0, -second))), (0.0, first, second)
    if kind == "x2":
        return ((1.0, 0.0, 0.0), (1.0, -first)), (0.0, first)
    if kind == "drei":
        return ((1.0, -first), multiply_polynomials((1.0, -second), (1.0, -third))), (first, second, third)
    if kind == "doppelt":
        return ((1.0, -first), multiply_polynomials((1.0, -second), (1.0, -second))), (first, second)
    if kind == "rest":
        b_value, c_value = float(rng.choice((-4, -2, 2, 4))), float(rng.randint(2, 8))
        if b_value**2 - 4 * c_value >= 0:
            return None
        return ((1.0, -first), (1.0, b_value, c_value)), (first,)
    raise ValueError(f"Unbekannte Art: {kind}")


def factored_text(kind: str, scale: float, factors: tuple[tuple[float, ...], ...]) -> str | None:
    """Teilweise faktorisierte Form, wenn sich die Gleichung sonst nicht ohne Raten lösen ließe."""
    if kind not in ("drei", "doppelt", "rest"):
        return None
    prefix = {1.0: "", -1.0: "-"}.get(scale, fmt(scale))
    return prefix + "".join(f"({polynomial_latex(factor).split('=', 1)[1]})" for factor in factors)


def build_polynomial(rng: random.Random, scale: float, factors: tuple[tuple[float, ...], ...]) -> PolynomialCase:
    derivative = PolynomialCase(scale_polynomial(multiply_polynomials(*factors), scale))
    return integrate_polynomial(derivative, constant=rng.choice(SMALL_VALUES))


def sample_domain(rng: random.Random, plan: Plan, solutions: tuple[float, ...]) -> Domain | None:
    ends = [x for x in (*INTEGER_XS, 0.0) if x not in solutions]
    left, right = sorted(rng.sample(ends, 2))
    if plan.domain == "endlich" and not MIN_WIDTH <= right - left <= MAX_WIDTH:
        return None
    domain = Domain(
        None if plan.domain in ("links_offen", "alles") else left,
        None if plan.domain in ("rechts_offen", "alles") else right,
    )
    if sum(not domain.contains(x) for x in solutions) != plan.outside:
        return None
    return domain


def analyze(
    case: PolynomialCase, solutions: tuple[float, ...], domain: Domain, *, max_value: float
) -> tuple[Extremum, Extremum] | None:
    """Globales Maximum und Minimum von case; None bei unhandlichen Werten oder knappem Vergleich."""
    finite = [Extremum("innen", x, case.evaluate(x)) for x in sorted(solutions) if domain.contains(x)]
    finite += [Extremum("rand", x, case.evaluate(x)) for x in (domain.left, domain.right) if x is not None]
    if any(abs(entry.value) > max_value or not has_decimals(entry.value, 2) for entry in finite):
        return None

    leading_positive = case.coeffs[0] > 0
    # Je unbeschränkter Seite: Gehen die Werte gegen +unendlich (True) oder -unendlich (False)?
    rising: list[bool] = []
    if domain.right is None:
        rising.append(leading_positive)
    if domain.left is None:
        rising.append(leading_positive == (case.degree % 2 == 0))

    result = []
    for upwards in (True, False):
        if upwards in rising:
            result.append(Extremum("unendlich", None, None))
            continue
        ranked = sorted(finite, key=lambda entry: entry.value, reverse=upwards)
        if len(ranked) > 1 and abs(ranked[0].value - ranked[1].value) < MIN_LEAD:
            return None
        result.append(ranked[0])
    return result[0], result[1]


def matches(plan: Plan, extrema: tuple[Extremum, Extremum]) -> bool:
    return (extrema[0].at, extrema[1].at) == (plan.max_at, plan.min_at)


def has_decimals(value: float, decimals: int) -> bool:
    return abs(value - round(value, decimals)) < 1e-9


def is_handy(case: PolynomialCase, *, maximum: float) -> bool:
    """Kurze Koeffizienten, damit alles schriftlich rechenbar bleibt."""
    return all(abs(value) <= maximum and has_decimals(value, 2) for value in case.coeffs)


def monic(case: PolynomialCase) -> tuple[float, ...]:
    return tuple(round(value / case.coeffs[0], 6) + 0.0 for value in case.coeffs)


def extremum_answer(extremum: Extremum, *, kind: str, value_name: str) -> str:
    """Stelle und Wert mit einem gemeinsamen Häkchen „existiert nicht“."""
    return eingabe_gruppe(
        f"$x_{{\\{kind}}}=${_field(extremum.x)} $\\quad {value_name}_{{\\{kind}}}=${_field(extremum.value)}"
    )


def _field(value: float | None) -> str:
    return numerical_opt_none() if value is None else numerical_opt_analysis(value)
