import math
import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical, numerical_stochastik_calc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.binomialverteilung.shared import decimal_text
from aufgaben.generators.stochastik.binomialverteilung.textbausteine import (
    SCENARIOS,
    intro_with_p,
    join_sentences,
    mean_question,
    n_question,
    random_variable_sentence,
    sample_p,
)


class BinomialKennzahlenPSigmaGegebenGenerator(TaskGenerator):
    generator_key = "stochastik.binomialverteilung.kennzahlen_p_sigma_gegeben"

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
                        f"Die Standardabweichung beträgt $\\sigma = {decimal_text(sigma, 4)}$.",
                    ),
                    fragen=[
                        n_question(scenario),
                        mean_question(scenario),
                    ],
                    antworten=[
                        numerical(n, tolerance=0, decimals=0),
                        numerical_stochastik_calc(mu),
                    ],
                )
            )

        return tasks
