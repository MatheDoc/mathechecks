import math
import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical, numerical_stochastik_calc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.binomialverteilung.textbausteine import (
    SCENARIOS,
    intro_with_p,
    join_sentences,
    mean_question,
    random_variable_sentence,
    sample_p,
)


class BinomialKennzahlenNPGegebenGenerator(TaskGenerator):
    generator_key = "stochastik.binomialverteilung.kennzahlen_n_p_gegeben"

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
                    einleitung=join_sentences(intro_with_p(scenario, p, n), random_variable_sentence(scenario)),
                    fragen=[
                        mean_question(scenario),
                        "Bestimme die Standardabweichung $\\sigma$.",
                    ],
                    antworten=[
                        numerical_stochastik_calc(mu),
                        numerical(sigma, tolerance=0.01, decimals=4),
                    ],
                )
            )

        return tasks
