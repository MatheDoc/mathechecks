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
    n_question,
    p_question,
    random_variable_sentence,
    sample_p,
)


class BinomialKennzahlenMuSigmaGegebenGenerator(TaskGenerator):
    generator_key = "stochastik.binomialverteilung.kennzahlen_mu_sigma_gegeben"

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
                        intro_without_p(scenario),
                        random_variable_sentence(scenario, n_unknown=True),
                        f"Der Erwartungswert beträgt $\\mu = {decimal_text(mu, 2)}$, "
                        f"die Standardabweichung $\\sigma = {decimal_text(sigma, 4)}$.",
                    ),
                    fragen=[
                        p_question(scenario),
                        n_question(scenario),
                    ],
                    antworten=[
                        percent_placeholder(p),
                        numerical(n, tolerance=0, decimals=0),
                    ],
                )
            )

        return tasks
