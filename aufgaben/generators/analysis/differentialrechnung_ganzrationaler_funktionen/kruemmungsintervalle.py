"""Generator für Check 11 – Einfache Krümmungsintervalle bestimmen (Zahlenwahl: siehe kruemmung_shared)."""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.extrem_monotonie_shared import (
    build_interval_input_note,
    interval_field,
)
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.kruemmung_shared import (
    Interval,
    curvature_intervals,
    has_short_coefficients,
    sample_cubic,
    sample_quartic,
    shape,
)
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import (
    PolynomialCase,
    polynomial_latex,
)


CUBIC_LEADING_SEQUENCE = (-0.5, 2.0, -0.1, 0.4, 1.0, -1.5, 0.2, -3.0, -0.25, 0.5)
QUARTIC_LEADING_SEQUENCE = (0.5, -0.25, -1.0, 0.1, 1.5, -0.5, 0.25, -0.2, 1.0, -0.1)
QUARTIC_KIND_SEQUENCE = (
    "ausklammern", "pq", "pq", "pq", "wurzel", "pq", "ausklammern", "pq", "pq", "ausklammern",
)

# Kommen im Training nicht noch einmal vor: Musterbeispiel, Leitfunktion des Skripts, Warm-Up, Arbeitsblatt
_VERGEBEN = {
    (1.0, -3.0), (1.0, -6.0), (-1.0, 3.0), (1.0, -2.0, -12.0),
    (0.05, -0.8, 3.6), (0.1, 0.4, -1.8), (-0.25, 1.0, 4.5),
}


class KruemmungsintervalleGenerator(TaskGenerator):
    generator_key = "analysis.differentialrechnung_ganzrationaler_funktionen.kruemmungsintervalle"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, ...]] = set(_VERGEBEN)

        for number in range(count):
            index = number // 2
            for _ in range(5000):
                if number % 2 == 0:
                    # Jede dritte Aufgabe hat eine Grenze auf ,5
                    a_value = CUBIC_LEADING_SEQUENCE[index % len(CUBIC_LEADING_SEQUENCE)]
                    sample = sample_cubic(rng, a_value, half=index % 3 == 1)
                else:
                    a_value = QUARTIC_LEADING_SEQUENCE[index % len(QUARTIC_LEADING_SEQUENCE)]
                    kind = QUARTIC_KIND_SEQUENCE[index % len(QUARTIC_KIND_SEQUENCE)]
                    sample = sample_quartic(rng, a_value, kind, half=index % 5 == 2)
                if sample is None:
                    continue
                case, xs = sample
                if shape(case) in used or not has_short_coefficients(case):
                    continue
                used.add(shape(case))
                tasks.append(_build_task(case, xs))
                break
            else:
                raise ValueError("Konnte nicht genug einfache Krümmungs-Aufgaben erzeugen.")

        return tasks


def _build_task(case: PolynomialCase, xs: tuple[float, ...]) -> Task:
    left_curved, right_curved = curvature_intervals(case, xs)
    return Task(
        einleitung=(
            f"Gegeben ist die Funktion $$ {polynomial_latex(case)}. $$ "
            "Gib möglichst große Intervalle von links nach rechts an. "
            "Gibt es kein zweites Intervall, kreuzt du „existiert nicht“ an. "
            f"{build_interval_input_note()} Bestimme"
        ),
        fragen=[
            "die Intervalle, in denen $f$ linksgekrümmt bzw. konvex ist.",
            "die Intervalle, in denen $f$ rechtsgekrümmt bzw. konkav ist.",
        ],
        antworten=[_two_interval_fields(left_curved), _two_interval_fields(right_curved)],
    )


def _two_interval_fields(intervals: tuple[Interval, ...]) -> str:
    padded = (*intervals, None)[:2]
    return " <br> ".join(interval_field(interval, name=f"I_{label}") for label, interval in enumerate(padded, start=1))
