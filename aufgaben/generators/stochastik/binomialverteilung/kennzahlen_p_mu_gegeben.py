import math
import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.binomialverteilung.shared import decimal_text
from aufgaben.generators.stochastik.binomialverteilung.textbausteine import (
    SCENARIOS,
    intro_with_p,
    join_sentences,
    n_question,
    random_variable_sentence,
    sample_p,
)


class BinomialKennzahlenPMuGegebenGenerator(TaskGenerator):
    generator_key = "stochastik.binomialverteilung.kennzahlen_p_mu_gegeben"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index in range(count):
            scenario = SCENARIOS[index % len(SCENARIOS)]
            n = rng.randint(110, 290)
            p = sample_p(rng, scenario)
            mu = n * p
            sigma = math.sqrt(n * p * (1 - p))

            tasks.append(
                Task(
                    einleitung=join_sentences(
                        intro_with_p(scenario, p),
                        random_variable_sentence(scenario, n_unknown=True),
                        f"Der Erwartungswert beträgt $\\mu = {decimal_text(mu, 2)}$.",
                    ),
                    fragen=[
                        n_question(scenario),
                        "Bestimme die Standardabweichung $\\sigma$.",
                    ],
                    antworten=[
                        numerical(n, tolerance=0, decimals=0),
                        numerical(sigma, tolerance=0.01, decimals=4),
                    ],
                )
            )

        return tasks
