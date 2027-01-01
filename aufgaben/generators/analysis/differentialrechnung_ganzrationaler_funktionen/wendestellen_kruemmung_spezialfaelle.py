"""Generator für Check 12 – Spezialfälle bei Wendestellen und Krümmung.

Alles ist ohne Raten und ohne Taschenrechner lösbar (docs/inhalte.md, „Zahlenwahl“):

- "doppelt": Grad 4, f''(x)=0 hat eine doppelte Lösung (pq-Formel).
- "x2" und "x": Grad 5, x^2 bzw. x lässt sich in f'' ausklammern.
- "dreifach_null": f(x)=ax^5+cx+d.
- "gemischt", "dreifach", "rest": Grad 5, f'' ist teilweise faktorisiert angegeben. Die Form k(x-p)(x^2+bx+c) ist
  immer dieselbe und verrät nicht, ob eine Nullstelle doppelt oder dreifach ist oder die Klammer keine Nullstelle hat.
"""

from __future__ import annotations

import random

from aufgaben.core.latex import fmt
from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical_opt_analysis, numerical_opt_none
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.extrem_monotonie_shared import (
    build_interval_input_note,
    interval_field,
)
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.kruemmung_shared import (
    SMALL_VALUES,
    curvature_intervals,
    has_decimals,
)
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import (
    PolynomialCase,
    integrate_polynomial,
    multiply_polynomials,
    polynomial_latex,
    scale_polynomial,
)


KIND_SEQUENCE = (
    "doppelt", "x2", "gemischt", "dreifach", "x", "doppelt", "rest", "x2", "dreifach", "gemischt",
    "doppelt", "x", "gemischt", "dreifach_null", "doppelt", "rest", "x2", "dreifach", "x", "gemischt",
)
# Leitkoeffizienten von f je Art, der Reihe nach
LEADING_SEQUENCES = {
    "doppelt": (0.5, -1.0, 0.25, -1.5),
    "x2": (-0.3, 0.1, 0.75),
    "x": (0.2, -0.15, 0.3),
    "dreifach_null": (-0.4,),
    "dreifach": (0.1, -0.05, 0.3),
    "gemischt": (-0.1, 0.3, 0.15, -0.2),
    "rest": (0.1, -0.3),
}

ROOTS = tuple(float(value) for value in range(-5, 6) if value != 0)
MAX_COEFFICIENT = 60.0

# Kommen im Training nicht noch einmal vor (f'' ohne Vorfaktor): Musterbeispiel, Warm-Up, Arbeitsblatt
_VERGEBEN = {
    (1.0, 0.0, -3.0, -2.0),
    (1.0, 2.0, 1.0),
    (1.0, -3.0, 0.0, 0.0),
    (1.0, -12.0, 36.0, -32.0),
    (1.0, 6.0, 9.0, 0.0),
    (1.0, -4.0, 0.0, 0.0),
}


class WendestellenKruemmungSpezialfaelleGenerator(TaskGenerator):
    generator_key = (
        "analysis.differentialrechnung_ganzrationaler_funktionen."
        "wendestellen_kruemmung_spezialfaelle"
    )

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, ...]] = set(_VERGEBEN)
        seen: dict[str, int] = {}

        for number in range(count):
            kind = KIND_SEQUENCE[number % len(KIND_SEQUENCE)]
            leading = LEADING_SEQUENCES[kind]
            a_value = leading[seen.get(kind, 0) % len(leading)]
            seen[kind] = seen.get(kind, 0) + 1
            for _ in range(5000):
                sample = _sample(rng, kind, a_value)
                if sample is None:
                    continue
                case, change_xs, second_derivative_text = sample
                # Jedes f'' kommt nur einmal vor, auch nicht mit anderem Vorfaktor
                second_derivative = case.derivative(2).coeffs
                monic = tuple(round(value / second_derivative[0], 6) + 0.0 for value in second_derivative)
                if monic in used or not _is_handy(case):
                    continue
                used.add(monic)
                tasks.append(_build_task(case, change_xs, second_derivative_text))
                break
            else:
                raise ValueError(f"Konnte nicht genug Spezialfall-Aufgaben erzeugen ({kind}).")

        return tasks


def _sample(
    rng: random.Random, kind: str, a_value: float
) -> tuple[PolynomialCase, tuple[float, ...], str | None] | None:
    """Liefert f, die Stellen mit Vorzeichenwechsel von f'' und ggf. die angegebene Form von f''."""
    first = rng.choice(ROOTS)
    square = multiply_polynomials((1.0, -first), (1.0, -first))
    if kind == "doppelt":
        return _function(rng, 12 * a_value, square), (), None

    scale = 20 * a_value
    if kind == "dreifach_null":
        return _function(rng, scale, (1.0, 0.0, 0.0, 0.0)), (0.0,), None
    if kind == "x2":
        return _function(rng, scale, (1.0, -first), (1.0, 0.0, 0.0)), (first,), None
    if kind == "x":
        return _function(rng, scale, (1.0, 0.0), square), (0.0,), None

    linear, change_x = (1.0, -first), first
    if kind == "dreifach":
        quadratic = square
    elif kind == "gemischt":
        # Der Linearfaktor gehört zur doppelten oder zur einfachen Nullstelle.
        second = rng.choice([x for x in ROOTS if x != first])
        if rng.random() < 0.5:
            quadratic, change_x = multiply_polynomials(linear, (1.0, -second)), second
        else:
            quadratic = multiply_polynomials((1.0, -second), (1.0, -second))
    else:
        b_value, c_value = float(rng.choice((-4, -2, 2, 4))), float(rng.randint(2, 8))
        if b_value**2 - 4 * c_value >= 0:
            return None
        quadratic = (1.0, b_value, c_value)

    prefix = {1.0: "", -1.0: "-"}.get(scale, fmt(scale))
    factors = "".join(f"({polynomial_latex(factor).split('=', 1)[1]})" for factor in (linear, quadratic))
    return _function(rng, scale, linear, quadratic), (change_x,), f"f''(x)={prefix}{factors}"


def _function(rng: random.Random, scale: float, *factors: tuple[float, ...]) -> PolynomialCase:
    second_derivative = PolynomialCase(scale_polynomial(multiply_polynomials(*factors), scale))
    first_derivative = integrate_polynomial(second_derivative, constant=rng.choice(SMALL_VALUES))
    return integrate_polynomial(first_derivative, constant=rng.choice(SMALL_VALUES))


def _is_handy(case: PolynomialCase) -> bool:
    """Kurze Koeffizienten, damit alles schriftlich rechenbar bleibt."""
    return all(abs(value) <= MAX_COEFFICIENT and has_decimals(value, 2) for value in case.coeffs)


def _build_task(case: PolynomialCase, change_xs: tuple[float, ...], second_derivative_text: str | None) -> Task:
    left_curved, right_curved = curvature_intervals(case, change_xs)
    function_text = f"Gegeben ist die Funktion $$ {polynomial_latex(case)}"
    function_text += (
        f" $$ mit der zweiten Ableitung $$ {second_derivative_text}. $$ " if second_derivative_text else ". $$ "
    )
    return Task(
        einleitung=(
            f"{function_text}Gib Intervalle möglichst groß an. Gibt es eine Stelle oder ein Intervall nicht, kreuzt du „existiert nicht“ an. "
            f"{build_interval_input_note()} Bestimme"
        ),
        fragen=[
            "alle Wendestellen in aufsteigender Reihenfolge.",
            "das Intervall, in dem $f$ linksgekrümmt bzw. konvex ist.",
            "das Intervall, in dem $f$ rechtsgekrümmt bzw. konkav ist.",
        ],
        antworten=[
            _x_answer(change_xs),
            interval_field(left_curved[0] if left_curved else None),
            interval_field(right_curved[0] if right_curved else None),
        ],
    )


def _x_answer(xs: tuple[float, ...]) -> str:
    # Zwei Felder, damit ihre Anzahl nicht verrät, dass höchstens ein Kandidat eine Wendestelle ist
    fields = [numerical_opt_analysis(x) for x in xs] + [numerical_opt_none()] * 2
    return f"$ x_1 = ${fields[0]} $\\quad x_2 = ${fields[1]}"
