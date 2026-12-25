"""Generator für Check 04 – Tangenten- und Normalengleichungen aufstellen.

Jede Aufgabe gibt nur $f$ an (Normalform oder Produktform, Grad 2 oder 3); die Ableitung bildet
man selbst. Teilaufgaben:

1. Tangente an der Stelle $x_0$ (Steigung $\\neq 0$).
2. Normale an der Stelle $x_1$; die Tangentensteigung $m$ dort stammt aus ``_NORMAL_SLOPES``,
   damit $-\\frac{1}{m}$ höchstens zwei Nachkommastellen hat.
3. Entscheidung, ob eine gegebene Gerade $g$ an der Stelle $x_2$ Tangente ist: ja / falsche Steigung
   (geht durch den Berührpunkt) / falscher Punkt (gleiche Steigung, verschoben). Jede Variante
   kommt gleich oft vor.

Die Leitkoeffizienten variieren breit (docs/inhalte.md, „Zahlenwahl“).
"""

from __future__ import annotations

import random

from aufgaben.core.latex import fmt
from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import (
    PolynomialCase,
    multiply_polynomials,
    polynomial_input_answer,
    polynomial_latex,
    scale_polynomial,
)


_X_VALUES = (-3, -2, -1, 0, 1, 2, 3)
_NORMAL_SLOPES = tuple(
    sign * value for value in (0.1, 0.2, 0.25, 0.4, 0.5, 1.0, 2.0, 2.5, 4.0, 5.0, 10.0) for sign in (-1.0, 1.0)
)
# Produktform: Grad 2 an den Positionen 1, 4, 7, Grad 3 an den Positionen 2, 5, 8 (ab 0)
_QUADRATIC_LEADING_SEQUENCE = (-1.0, 0.5, 0.25, -2.0, -0.4, 1.5, -0.1, 0.2, -0.25, 3.0)
_CUBIC_LEADING_SEQUENCE = (0.4, -1.5, -0.5, 1.0, -0.2, 0.25, -3.0, 0.1, 2.0, -1.0)
_KIND_OPTIONS = [
    "ja",
    "nein, die Steigung passt nicht",
    "nein, der Berührpunkt passt nicht",
]
_KINDS = ("tangente", "steigung", "punkt")
_MAX_ABS = 40.0
# Funktion des Musterbeispiels, x(x^2-1): kommt im Training nicht noch einmal vor.
_BEISPIEL = (1.0, 0.0, -1.0, 0.0)


class TangentengleichungGenerator(TaskGenerator):
    generator_key = "analysis.differentialrechnung_ganzrationaler_funktionen.tangentengleichung"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple] = set()
        kinds = [_KINDS[index % len(_KINDS)] for index in range(count)]
        rng.shuffle(kinds)

        for index, kind in enumerate(kinds):
            degree = 2 if index % 2 == 0 else 3
            product = index % 3 == 2
            sequence = _QUADRATIC_LEADING_SEQUENCE if degree == 2 else _CUBIC_LEADING_SEQUENCE
            a_value = sequence[(index // 2) % len(sequence)]
            for _ in range(3000):
                built = _build_task(rng, a_value=a_value, degree=degree, product=product, kind=kind)
                if built is None:
                    continue
                task, key = built
                if key in used:
                    continue
                used.add(key)
                tasks.append(task)
                break
            else:
                raise ValueError("Konnte nicht genug Tangentenaufgaben erzeugen.")

        return tasks


def _sample_function(
    rng: random.Random, *, a_value: float, degree: int, product: bool
) -> tuple[str, PolynomialCase]:
    if not product:
        case = _sample_normal_form(rng, a_value, degree)
        return polynomial_latex(case), case

    prefix = "" if a_value == 1.0 else "-" if a_value == -1.0 else fmt(a_value)
    if degree == 2:
        root = float(rng.choice((-4, -3, -2, -1, 1, 2, 3, 4)))
        factors = ((1.0, 0.0), (1.0, -root))
        sign = "-" if root > 0 else "+"
        term = f"x(x{sign}{fmt(abs(root))})"
    elif rng.random() < 0.5:
        c_value = float(rng.choice((1, 4, 9)))
        factors = ((1.0, 0.0), (1.0, 0.0, -c_value))
        term = f"x(x^2-{fmt(c_value)})"
    else:
        root = float(rng.choice((-3, -2, -1, 1, 2, 3)))
        factors = ((1.0, 0.0, 0.0), (1.0, -root))
        sign = "-" if root > 0 else "+"
        term = f"x^2(x{sign}{fmt(abs(root))})"
    case = PolynomialCase(scale_polynomial(multiply_polynomials(*factors), a_value))
    return f"f(x)={prefix}{term}", case


def _sample_normal_form(rng: random.Random, a_value: float, degree: int) -> PolynomialCase:
    """Normalform; bei kleinem Leitkoeffizienten haben auch die mittleren Koeffizienten eine Nachkommastelle."""
    step = 0.2 if abs(a_value) in (0.1, 0.2, 0.4) else 0.5 if abs(a_value) == 0.25 else 1.0
    limit = round(4.0 / step) if step == 1.0 else round(3.0 / step)
    # Bei großem Leitkoeffizienten zählen nur die Stellen nahe 0; _MAX_ABS begrenzt die verwendeten Werte
    x_limit = 2 if abs(a_value) > 1.0 else 3
    for _ in range(700):
        coefficients = [a_value]
        coefficients += [round(step * rng.randint(-limit, limit), 1) for _ in range(degree - 1)]
        coefficients.append(float(rng.randint(-5, 5)))
        if sum(1 for value in coefficients[1:-1] if value != 0.0) == 0:
            continue
        case = PolynomialCase(tuple(coefficients))
        if max(abs(case.evaluate(x_value)) for x_value in range(-x_limit, x_limit + 1)) <= 30.0:
            return case
    raise ValueError(f"Konnte kein Polynom vom Grad {degree} erzeugen.")


def _line(m_value: float, b_value: float) -> PolynomialCase:
    return PolynomialCase((float(m_value), float(b_value)))


def _decimals_ok(value: float) -> bool:
    return abs(round(value, 2) - value) < 1e-9


def _build_task(rng: random.Random, *, a_value: float, degree: int, product: bool, kind: str):
    expression, case = _sample_function(rng, a_value=a_value, degree=degree, product=product)
    if case.coeffs == _BEISPIEL:
        return None
    derivative = case.derivative(1)
    xs = rng.sample(_X_VALUES, 3)

    # 1. Tangente an x0
    x0 = xs[0]
    m0 = derivative.evaluate(x0)
    y0 = case.evaluate(x0)
    b0 = y0 - m0 * x0
    if abs(m0) < 1e-12 or max(abs(m0), abs(y0), abs(b0)) > _MAX_ABS:
        return None

    # 2. Normale an x1
    normal_xs = [x for x in _X_VALUES if x != x0 and any(abs(derivative.evaluate(x) - s) < 1e-9 for s in _NORMAL_SLOPES)]
    if not normal_xs:
        return None
    x1 = rng.choice(normal_xs)
    m1 = derivative.evaluate(x1)
    y1 = case.evaluate(x1)
    mn = -1.0 / m1
    bn = y1 - mn * x1
    if max(abs(y1), abs(bn)) > _MAX_ABS or not _decimals_ok(bn):
        return None

    # 3. Ist g Tangente an x2?
    x2 = next(x for x in xs[1:] if x != x1)
    m2 = derivative.evaluate(x2)
    y2 = case.evaluate(x2)
    if kind == "tangente":
        gm, gb = m2, y2 - m2 * x2
    elif kind == "steigung":
        gm = m2 + rng.choice((-2.0, -1.0, 1.0, 2.0))
        gb = y2 - gm * x2
    else:
        gm = m2
        gb = y2 - m2 * x2 + rng.choice((-3.0, -2.0, -1.0, 1.0, 2.0, 3.0))
    if abs(gm) < 1e-12 or max(abs(y2), abs(gm), abs(gb)) > _MAX_ABS:
        return None

    task = Task(
        einleitung=f"Gegeben ist die Funktion $ f $ mit $$ {expression} $$",
        fragen=[
            f"Bestimme die Gleichung der Tangente an den Graphen von $ f $ an der Stelle $ x={fmt(x0)} $.",
            f"Bestimme die Gleichung der Normale an den Graphen von $ f $ an der Stelle $ x={fmt(x1)} $.",
            (
                f"Gegeben ist die Gerade $ g $ mit $ {polynomial_latex(_line(gm, gb), name='g')} $. "
                f"Entscheide, ob $ g $ die Tangente an den Graphen von $ f $ an der Stelle $ x={fmt(x2)} $ ist."
            ),
        ],
        antworten=[
            polynomial_input_answer(_line(m0, b0), name="t"),
            polynomial_input_answer(_line(mn, bn), name="n"),
            mc(_KIND_OPTIONS, _KINDS.index(kind)),
        ],
    )
    key = (case.signature(), x0, x1, x2)
    return task, key
