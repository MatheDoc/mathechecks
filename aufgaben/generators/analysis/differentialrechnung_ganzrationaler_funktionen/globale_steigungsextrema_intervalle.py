"""Generator für Check 14 – Globale Extremwerte der Steigung (Aufbau und Zahlenwahl: globale_extrema_shared)."""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.globale_extrema_shared import (
    SMALL_VALUES,
    Domain,
    Extremum,
    Plan,
    analyze,
    build_polynomial,
    derivative_factors,
    extremum_answer,
    factored_text,
    is_handy,
    matches,
    monic,
    sample_domain,
)
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import (
    PolynomialCase,
    integrate_polynomial,
    polynomial_latex,
)


# Die Art beschreibt die Gleichung f''(x)=0, max_at und min_at die Lage der größten und kleinsten Steigung.
PLANS = (
    Plan("linear", 0.5, "endlich", "rand", "innen"),
    Plan("pq", -0.25, "endlich", "innen", "rand", outside=1),
    Plan("linear", -2.0, "rechts_offen", "innen", "unendlich"),
    Plan("x", 0.1, "links_offen", "unendlich", "innen", outside=1),
    Plan("ausklammern", 0.5, "endlich", "innen", "innen"),
    Plan("linear", 0.1, "endlich", "rand", "rand", outside=1),
    Plan("pq", 1.0, "rechts_offen", "unendlich", "innen", outside=1),
    Plan("doppelt", -0.05, "endlich", "innen", "rand"),
    Plan("wurzel", -0.1, "alles", "unendlich", "unendlich"),
    Plan("linear", 1.5, "links_offen", "unendlich", "rand", outside=1),
    Plan("pq", 0.2, "endlich", "rand", "innen", outside=1),
    Plan("x2", -0.1, "rechts_offen", "innen", "unendlich"),
    Plan("linear", -0.2, "endlich", "innen", "rand"),
    Plan("ausklammern", -0.5, "links_offen", "unendlich", "innen"),
    Plan("drei", 0.1, "endlich", "rand", "innen", outside=1),
    Plan("pq", -0.1, "rechts_offen", "rand", "unendlich", outside=2),
    Plan("wurzel", 0.25, "endlich", "rand", "rand"),
    Plan("rest", 0.05, "links_offen", "unendlich", "innen"),
    Plan("linear", -0.4, "alles", "innen", "unendlich"),
    Plan("pq", 0.5, "links_offen", "innen", "unendlich"),
)
MAX_COEFFICIENT = 60.0
MAX_VALUE = 150.0

# Kommen im Training nicht noch einmal vor (f' ohne Konstante, durch den Leitkoeffizienten geteilt):
# Musterbeispiel, Leitfunktion des Skripts bzw. Warm-Up, Arbeitsblatt
_VERGEBEN = {
    (1.0, -2.0),
    (1.0, -4.0),
    (1.0, -6.0),
    (1.0, -8.0),
    (1.0, -3.0, -9.0),
}


class GlobaleSteigungsextremaIntervalleGenerator(TaskGenerator):
    generator_key = "analysis.differentialrechnung_ganzrationaler_funktionen.globale_steigungsextrema_intervalle"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, ...]] = set(_VERGEBEN)

        for number in range(count):
            plan = PLANS[number % len(PLANS)]
            for _ in range(20000):
                sample = _sample(rng, plan)
                if sample is None:
                    continue
                shape = monic(sample[0].derivative())[:-1]
                if shape in used:
                    continue
                used.add(shape)
                tasks.append(_build_task(*sample))
                break
            else:
                raise ValueError(f"Konnte keine Aufgabe zu globalen Steigungsextrema erzeugen: {plan}")

        return tasks


def _sample(
    rng: random.Random, plan: Plan
) -> tuple[PolynomialCase, str | None, Domain, tuple[Extremum, Extremum]] | None:
    drawn = derivative_factors(rng, plan.kind)
    if drawn is None:
        return None
    factors, solutions = drawn
    domain = sample_domain(rng, plan, solutions)
    if domain is None:
        return None
    degree = sum(len(factor) - 1 for factor in factors) + 2
    scale = round(plan.a_value * degree * (degree - 1), 6)
    slope = build_polynomial(rng, scale, factors)
    case = integrate_polynomial(slope, constant=rng.choice(SMALL_VALUES))
    if not is_handy(case, maximum=MAX_COEFFICIENT):
        return None
    extrema = analyze(slope, solutions, domain, max_value=MAX_VALUE)
    if extrema is None or not matches(plan, extrema):
        return None
    return case, factored_text(plan.kind, scale, factors), domain, extrema


def _build_task(
    case: PolynomialCase, second_derivative_text: str | None, domain: Domain, extrema: tuple[Extremum, Extremum]
) -> Task:
    function_text = f"Gegeben ist die Funktion $$ {polynomial_latex(case)} $$ "
    if second_derivative_text:
        function_text += f"mit der zweiten Ableitung $$ f''(x)={second_derivative_text} $$ "
    return Task(
        einleitung=(
            f"{function_text}{'und' if second_derivative_text else 'mit'} dem Definitionsbereich "
            f"$D={domain.latex()}$. "
            "Bestimme"
        ),
        fragen=[
            "die Stelle und den Wert der größten Steigung.",
            "die Stelle und den Wert der kleinsten Steigung.",
        ],
        antworten=[
            extremum_answer(extrema[0], kind="max", value_name="m"),
            extremum_answer(extrema[1], kind="min", value_name="m"),
        ],
    )
