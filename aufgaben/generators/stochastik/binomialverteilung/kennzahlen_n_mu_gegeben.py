import math
import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.binomialverteilung.shared import decimal_text, percent_placeholder
from aufgaben.generators.stochastik.binomialverteilung.textbausteine import (
    SCENARIOS,
    intro_without_p,
    join_sentences,
    mean_sentence,
    p_question,
    random_variable_sentence,
    sample_p,
)


class BinomialKennzahlenNMuGegebenGenerator(TaskGenerator):
    generator_key = "stochastik.binomialverteilung.kennzahlen_n_mu_gegeben"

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
                        intro_without_p(scenario, n),
                        random_variable_sentence(scenario),
                        mean_sentence(scenario, decimal_text(mu, 2)),
                    ),
                    fragen=[
                        p_question(scenario),
                        "Bestimme die Standardabweichung $\\sigma$.",
                    ],
                    antworten=[
                        percent_placeholder(p),
                        numerical(sigma, tolerance=0.01, decimals=4),
                    ],
                )
            )

        return tasks
