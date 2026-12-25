"""Generator für Check 13 – Globale Extremwerte auf Intervallen (Aufbau und Zahlenwahl: globale_extrema_shared)."""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.globale_extrema_shared import (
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
    polynomial_latex,
)


PLANS = (
    Plan("linear", -0.5, "endlich", "innen", "rand"),
    Plan("pq", 0.5, "endlich", "rand", "innen", outside=1),
    Plan("x", 0.25, "rechts_offen", "unendlich", "innen"),
    Plan("pq", -0.2, "endlich", "innen", "innen"),
    Plan("linear", 1.5, "links_offen", "unendlich", "rand", outside=1),
    Plan("ausklammern", 2.0, "endlich", "rand", "rand", outside=2),
    Plan("drei", -0.25, "endlich", "innen", "rand", outside=1),
    Plan("pq", 0.1, "links_offen", "innen", "unendlich"),
    Plan("linear", -0.4, "rechts_offen", "innen", "unendlich"),
    Plan("wurzel", -1.0, "endlich", "rand", "rand"),
    Plan("x2", 0.5, "endlich", "rand", "innen"),
    Plan("pq", 0.4, "alles", "unendlich", "unendlich"),
    Plan("linear", 0.2, "endlich", "rand", "rand", outside=1),
    Plan("pq", -1.5, "rechts_offen", "innen", "unendlich", outside=1),
    Plan("x", -0.1, "links_offen", "innen", "unendlich", outside=1),
    Plan("ausklammern", -0.25, "endlich", "innen", "rand", outside=1),
    Plan("pq", 1.0, "rechts_offen", "unendlich", "rand"),
    Plan("rest", 0.5, "links_offen", "unendlich", "innen"),
    Plan("x", -0.2, "alles", "innen", "unendlich"),
    Plan("doppelt", -0.5, "endlich", "innen", "rand"),
)
MAX_COEFFICIENT = 60.0
MAX_VALUE = 150.0

# Kommen im Training nicht noch einmal vor (Term ohne Konstante, durch den Leitkoeffizienten geteilt):
# Musterbeispiel, Leitfunktion des Skripts, Warm-Up, Arbeitsblatt
_VERGEBEN = {
    (1.0, -2.0),
    (1.0, -6.0, 9.0),
    (1.0, -4.5, 0.0),
    (1.0, -1.5, -6.0),
    (1.0, -6.0),
    (1.0, -10.5, 30.0),
    (1.0, -3.0, -24.0),
    (1.0, -4.5, -12.0),
    (1.0, 0.0, -8.0, 0.0),
}


class GlobaleExtremwerteIntervalleGenerator(TaskGenerator):
    generator_key = "analysis.differentialrechnung_ganzrationaler_funktionen.globale_extremwerte_intervalle"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, ...]] = set(_VERGEBEN)

        for number in range(count):
            plan = PLANS[number % len(PLANS)]
            for _ in range(20000):
                sample = _sample(rng, plan)
                if sample is None or monic(sample[0])[:-1] in used:
                    continue
                used.add(monic(sample[0])[:-1])
                tasks.append(_build_task(*sample))
                break
            else:
                raise ValueError(f"Konnte keine Aufgabe zu globalen Extremwerten erzeugen: {plan}")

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
    degree = sum(len(factor) - 1 for factor in factors) + 1
    scale = round(plan.a_value * degree, 6)
    case = build_polynomial(rng, scale, factors)
    if not is_handy(case, maximum=MAX_COEFFICIENT):
        return None
    extrema = analyze(case, solutions, domain, max_value=MAX_VALUE)
    if extrema is None or not matches(plan, extrema):
        return None
    return case, factored_text(plan.kind, scale, factors), domain, extrema


def _build_task(
    case: PolynomialCase, derivative_text: str | None, domain: Domain, extrema: tuple[Extremum, Extremum]
) -> Task:
    function_text = f"Gegeben ist die Funktion $$ {polynomial_latex(case)} $$ "
    if derivative_text:
        function_text += f"mit der Ableitung $$ f'(x)={derivative_text} $$ "
    return Task(
        einleitung=(
            f"{function_text}{'und' if derivative_text else 'mit'} dem Definitionsbereich $D={domain.latex()}$. "
            "Bestimme"
        ),
        fragen=[
            "die Stelle und den Wert des globalen Maximums.",
            "die Stelle und den Wert des globalen Minimums.",
        ],
        antworten=[
            extremum_answer(extrema[0], kind="max", value_name="y"),
            extremum_answer(extrema[1], kind="min", value_name="y"),
        ],
    )
