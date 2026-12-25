"""Generator für Check 08 – Einfache Monotonieintervalle bestimmen.

Alles ist ohne Raten und ohne Taschenrechner lösbar (docs/inhalte.md, „Zahlenwahl“):

- Grad 2: f'(x)=0 ist linear.
- Grad 3: f'(x)=0 per pq-Formel ("pq"), durch Ausklammern ("ausklammern") oder als x^2=k ("wurzel").
- Die Stellen sind ganzzahlig oder enden auf ,5; die Leitkoeffizienten variieren breit.
"""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import (
    eingabe_gruppe,
    interval_bound_analysis,
    interval_bound_neg_inf,
    interval_bound_pos_inf,
    numerical_opt_none,
)
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.extrem_monotonie_shared import (
    build_interval_input_note,
    interval_delimiters,
)
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import (
    PolynomialCase,
    polynomial_latex,
)


Interval = tuple[float | None, float | None]

QUADRATIC_LEADING_SEQUENCE = (-0.5, 2.0, -0.2, 0.1, -3.0, 0.4, 1.0, -1.5, -0.25, 1.5)
CUBIC_LEADING_SEQUENCE = (0.5, 2.0, -1.0, -0.2, 0.4, -0.5, 1.0, -0.1, 0.25, -2.0)
CUBIC_KIND_SEQUENCE = ("pq", "pq", "ausklammern", "pq", "pq", "wurzel", "pq", "ausklammern", "pq", "ausklammern")

INTEGER_XS = tuple(float(value) for value in range(-6, 7))
HALF_XS = (-4.5, -3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5, 4.5)
CUBIC_HALF_XS = (-2.5, -1.5, -0.5, 0.5, 1.5, 2.5)
CONSTANT_VALUES = tuple(float(value) for value in range(-9, 10))
MAX_COEFFICIENT = 24.0

# Kommen im Training nicht noch einmal vor: Musterbeispiel, Leitfunktion des Skripts, Warm-Up
_VERGEBEN = {(1.0, 0.0, -3.0), (1.0, -6.0, 9.0), (1.0, -3.0, 0.0), (-1.0, 3.0, 9.0)}


class MonotonieintervalleGenerator(TaskGenerator):
    generator_key = "analysis.differentialrechnung_ganzrationaler_funktionen.monotonieintervalle"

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
                case, roots = sample
                shape = case.signature()[:-1]
                if shape in used or not _is_handy(case):
                    continue
                used.add(shape)
                tasks.append(_build_task(case, roots))
                break
            else:
                raise ValueError("Konnte nicht genug einfache Monotonie-Aufgaben erzeugen.")

        return tasks


def _sample_quadratic(rng: random.Random, index: int) -> tuple[PolynomialCase, tuple[float, ...]] | None:
    a_value = QUADRATIC_LEADING_SEQUENCE[index % len(QUADRATIC_LEADING_SEQUENCE)]
    # Jede dritte Aufgabe hat eine Grenze auf ,5
    root = rng.choice(HALF_XS if index % 3 == 1 else [x for x in INTEGER_XS if x != 0])
    return PolynomialCase((a_value, -2 * a_value * root, rng.choice(CONSTANT_VALUES))), (root,)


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
        xs = CUBIC_HALF_XS if index % 4 == 1 else INTEGER_XS
        left, right = sorted(rng.sample([x for x in xs if x != 0], 2))
        if left == -right:
            return None
    case = PolynomialCase(
        (a_value, -1.5 * a_value * (left + right), 3 * a_value * left * right, rng.choice(CONSTANT_VALUES))
    )
    return case, (left, right)


def _is_handy(case: PolynomialCase) -> bool:
    """Kurze Koeffizienten, damit alles schriftlich rechenbar bleibt."""
    a_value, *rest = case.coeffs
    decimals = 2 if abs(a_value) == 0.25 else 1
    return all(abs(value) <= MAX_COEFFICIENT and abs(value - round(value, decimals)) < 1e-9 for value in rest)


def _monotonicity_intervals(
    case: PolynomialCase, roots: tuple[float, ...]
) -> tuple[tuple[Interval, ...], tuple[Interval, ...]]:
    """Fallende und wachsende Intervalle; roots sind die einfachen Nullstellen von f', aufsteigend."""
    bounds = (None, *roots, None)
    decreasing: list[Interval] = []
    increasing: list[Interval] = []
    # Rechts von allen Nullstellen hat f' das Vorzeichen des Leitkoeffizienten, danach wechselt es jeweils.
    positive = case.coeffs[0] > 0
    for left, right in reversed(list(zip(bounds, bounds[1:]))):
        (increasing if positive else decreasing).insert(0, (left, right))
        positive = not positive
    return tuple(decreasing), tuple(increasing)


def _build_task(case: PolynomialCase, roots: tuple[float, ...]) -> Task:
    decreasing, increasing = _monotonicity_intervals(case, roots)
    return Task(
        einleitung=(
            f"Gegeben ist die Funktion $$ {polynomial_latex(case)}. $$ "
            "Gib möglichst große Intervalle von links nach rechts an. "
            "Nicht immer werden alle Felder gebraucht. "
            f"{build_interval_input_note()} Bestimme"
        ),
        fragen=[
            "die Intervalle, in denen $f$ streng monoton fallend ist.",
            "die Intervalle, in denen $f$ streng monoton wachsend ist.",
        ],
        antworten=[
            _interval_slot_answer(decreasing),
            _interval_slot_answer(increasing),
        ],
    )


def _interval_slot_answer(
    intervals: tuple[tuple[float | None, float | None], ...],
) -> str:
    entries: list[str] = []
    sorted_intervals = tuple(intervals)
    for index in range(2):
        label = index + 1
        interval_bounds = sorted_intervals[index] if index < len(sorted_intervals) else None
        entries.append(eingabe_gruppe(_single_interval_answer(label, interval_bounds)))
    return " <br> ".join(entries)


def _single_interval_answer(
    label: int,
    interval_bounds: tuple[float | None, float | None] | None,
) -> str:
    if interval_bounds is None:
        # Klammern wie bei einem echten Intervall, damit sie das leere Feld nicht verraten
        return (
            f"$I_{label}=[$"
            f"{numerical_opt_none()}"
            f"$; $"
            f"{numerical_opt_none()}"
            f"$)$"
        )

    left, right = interval_bounds
    left_bracket, right_bracket = interval_delimiters(left, right)

    if left is None and right is None:
        return (
            f"$I_{label}=($"
            f"{interval_bound_neg_inf()}"
            f"$; $"
            f"{interval_bound_pos_inf()}"
            f"$)$"
        )

    if left is None:
        return (
            f"$I_{label}=($"
            f"{interval_bound_neg_inf()}"
            f"$; $"
            f"{interval_bound_analysis(right)}"
            f"${right_bracket}$"
        )

    if right is None:
        return (
            f"$I_{label}={left_bracket}$"
            f"{interval_bound_analysis(left)}"
            f"$; $"
            f"{interval_bound_pos_inf()}"
            f"$)$"
        )

    return (
        f"$I_{label}={left_bracket}$"
        f"{interval_bound_analysis(left)}"
        f"$; $"
        f"{interval_bound_analysis(right)}"
        f"${right_bracket}$"
    )
