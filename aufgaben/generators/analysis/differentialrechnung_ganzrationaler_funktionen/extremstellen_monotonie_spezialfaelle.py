"""Generator für Check 09 – Spezialfälle bei Extremstellen und Monotonie.

Alles ist ohne Raten und ohne Taschenrechner lösbar (docs/inhalte.md, „Zahlenwahl“):

- "sattel": Grad 3, f'(x)=0 hat eine doppelte Lösung (pq-Formel).
- "x2" und "x": Grad 4, x^2 bzw. x lässt sich in f' ausklammern.
- "dreifach_null": f(x)=ax^4+d.
- "gemischt", "dreifach", "rest": f' ist teilweise faktorisiert angegeben. Die Form k(x-p)(x^2+bx+c) ist immer
  dieselbe und verrät nicht, ob eine Nullstelle doppelt oder dreifach ist oder die Klammer keine Nullstelle hat.
"""

from __future__ import annotations

import random

from aufgaben.core.latex import fmt
from aufgaben.core.models import Task
from aufgaben.core.placeholders import (
    eingabe_gruppe,
    interval_bound_analysis,
    interval_bound_neg_inf,
    interval_bound_pos_inf,
    numerical_opt_analysis,
    numerical_opt_none,
)
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.extrem_monotonie_shared import (
    build_interval_input_note,
    interval_delimiters,
)
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import (
    PolynomialCase,
    integrate_polynomial,
    multiply_polynomials,
    polynomial_latex,
    scale_polynomial,
)


Interval = tuple[float | None, float | None]

KIND_SEQUENCE = (
    "sattel", "x2", "dreifach", "gemischt", "sattel", "x", "rest", "x2", "sattel", "gemischt",
    "dreifach", "x", "sattel", "dreifach_null", "gemischt", "x2", "rest", "x", "dreifach", "gemischt",
)
# Leitkoeffizienten von f je Art, der Reihe nach
LEADING_SEQUENCES = {
    "sattel": (-0.5, 2.0, 0.1, -1.0),
    "x2": (0.5, -0.25, -1.5),
    "x": (-0.25, 0.75, 1.5),
    "dreifach_null": (-0.2,),
    "dreifach": (0.5, -0.25, 0.1),
    "gemischt": (-0.5, 0.25, 1.0, -0.75),
    "rest": (0.25, -0.5),
}

ROOTS = tuple(float(value) for value in range(-5, 6) if value != 0)
CONSTANT_VALUES = tuple(float(value) for value in range(-9, 10))
MAX_COEFFICIENT = 60.0

# Kommen im Training nicht noch einmal vor (Term ohne Konstante): Musterbeispiel, Warm-Up, Arbeitsblatt
_VERGEBEN = {
    (1.0, 0.0, -6.0, 8.0),
    (1.0, 3.0, 3.0),
    (1.0, -4.0, 0.0, 0.0),
    (-1.0, 12.0, -48.0, 80.0),
    (0.75, 4.0, 6.0, 0.0),
    (0.25, -2.0, 6.0, -8.0),
}


class ExtremstellenMonotonieSpezialfaelleGenerator(TaskGenerator):
    generator_key = (
        "analysis.differentialrechnung_ganzrationaler_funktionen."
        "extremstellen_monotonie_spezialfaelle"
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
                case, roots, derivative_text = sample
                shape = case.signature()[:-1]
                if shape in used or not _is_handy(case):
                    continue
                used.add(shape)
                tasks.append(_build_task(case, roots, derivative_text))
                break
            else:
                raise ValueError(f"Konnte nicht genug Spezialfall-Aufgaben erzeugen ({kind}).")

        return tasks


def _sample(
    rng: random.Random, kind: str, a_value: float
) -> tuple[PolynomialCase, dict[float, int], str | None] | None:
    """Liefert f, die Nullstellen von f' mit Vielfachheit und ggf. die angegebene Form von f'."""
    if kind == "sattel":
        root = rng.choice(ROOTS)
        return _function(3 * a_value, (1.0, -root), (1.0, -root), rng=rng), {root: 2}, None

    scale = 4 * a_value
    if kind == "dreifach_null":
        return _function(scale, (1.0, 0.0), (1.0, 0.0, 0.0), rng=rng), {0.0: 3}, None

    first = rng.choice(ROOTS)
    if kind == "x2":
        return _function(scale, (1.0, -first), (1.0, 0.0, 0.0), rng=rng), {0.0: 2, first: 1}, None
    if kind == "x":
        square = multiply_polynomials((1.0, -first), (1.0, -first))
        return _function(scale, (1.0, 0.0), square, rng=rng), {0.0: 1, first: 2}, None

    if kind == "dreifach":
        quadratic, roots = multiply_polynomials((1.0, -first), (1.0, -first)), {first: 3}
    elif kind == "gemischt":
        # Der Linearfaktor gehört zur doppelten oder zur einfachen Nullstelle.
        second = rng.choice([x for x in ROOTS if x != first])
        if rng.random() < 0.5:
            quadratic, roots = multiply_polynomials((1.0, -first), (1.0, -second)), {first: 2, second: 1}
        else:
            quadratic, roots = multiply_polynomials((1.0, -second), (1.0, -second)), {first: 1, second: 2}
    else:
        b_value, c_value = float(rng.choice((-4, -2, 2, 4))), float(rng.randint(2, 8))
        if b_value**2 - 4 * c_value >= 0:
            return None
        quadratic, roots = (1.0, b_value, c_value), {first: 1}

    linear = (1.0, -first)
    prefix = {1.0: "", -1.0: "-"}.get(scale, fmt(scale))
    factors = "".join(f"({polynomial_latex(factor).split('=', 1)[1]})" for factor in (linear, quadratic))
    return _function(scale, linear, quadratic, rng=rng), roots, f"f'(x)={prefix}{factors}"


def _function(scale: float, *factors: tuple[float, ...], rng: random.Random) -> PolynomialCase:
    derivative = PolynomialCase(scale_polynomial(multiply_polynomials(*factors), scale))
    return integrate_polynomial(derivative, constant=rng.choice(CONSTANT_VALUES))


def _is_handy(case: PolynomialCase) -> bool:
    """Kurze Koeffizienten, damit alles schriftlich rechenbar bleibt."""
    a_value, *rest = case.coeffs
    decimals = 2 if round(abs(a_value) * 10, 6) % 1 else 1
    return all(abs(value) <= MAX_COEFFICIENT and abs(value - round(value, decimals)) < 1e-9 for value in rest)


def _build_task(case: PolynomialCase, roots: dict[float, int], derivative_text: str | None) -> Task:
    high_x, low_x, saddle_x, increasing, decreasing = _classify(case, roots)
    function_text = f"Gegeben ist die Funktion $$ {polynomial_latex(case)}"
    function_text += f" $$ mit der Ableitung $$ {derivative_text}. $$ " if derivative_text else ". $$ "
    return Task(
        einleitung=(
            f"{function_text}Gib Intervalle möglichst groß an. Nicht immer werden alle Felder gebraucht. {build_interval_input_note()} Bestimme"
        ),
        fragen=[
            "die $x$-Werte aller Hochpunkte.",
            "die $x$-Werte aller Tiefpunkte.",
            "die $x$-Werte aller Sattelpunkte.",
            "das Intervall, in dem $f$ streng monoton wachsend ist.",
            "das Intervall, in dem $f$ streng monoton fallend ist.",
        ],
        antworten=[
            _x_value_answer(high_x, label="H"),
            _x_value_answer(low_x, label="T"),
            _x_value_answer(saddle_x, label="S"),
            eingabe_gruppe(_render_interval(increasing)),
            eingabe_gruppe(_render_interval(decreasing)),
        ],
    )


def _classify(
    case: PolynomialCase, roots: dict[float, int]
) -> tuple[float | None, float | None, float | None, Interval | None, Interval | None]:
    """Hoch-, Tief- und Sattelstelle sowie das wachsende und das fallende Intervall."""
    # In jedem Fall gibt es höchstens eine Nullstelle von f' mit Vorzeichenwechsel und höchstens eine ohne.
    change_x = next((x for x, multiplicity in roots.items() if multiplicity % 2 == 1), None)
    saddle_x = next((x for x, multiplicity in roots.items() if multiplicity % 2 == 0), None)
    rises_right = case.coeffs[0] > 0
    if change_x is None:
        whole: Interval = (None, None)
        return None, None, saddle_x, whole if rises_right else None, None if rises_right else whole
    left: Interval = (None, change_x)
    right: Interval = (change_x, None)
    if rises_right:
        return None, change_x, saddle_x, right, left
    return change_x, None, saddle_x, left, right


def _x_value_answer(value: float | None, *, label: str) -> str:
    placeholder = numerical_opt_none() if value is None else numerical_opt_analysis(value)
    return f"$x_{label}=${placeholder}"


def _render_interval(interval: Interval | None) -> str:
    if interval is None:
        # Klammern wie bei einem echten Intervall, damit sie das leere Feld nicht verraten
        return f"$I=[${numerical_opt_none()}$; ${numerical_opt_none()}$)$"
    left, right = interval
    left_bracket, right_bracket = interval_delimiters(left, right)
    left_field = interval_bound_neg_inf() if left is None else interval_bound_analysis(left)
    right_field = interval_bound_pos_inf() if right is None else interval_bound_analysis(right)
    return f"$I={left_bracket}${left_field}$; ${right_field}${right_bracket}$"
