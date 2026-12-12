import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.methoden.shared import ab_intro, baum_vervollstaendigen, sample_ab_case
from aufgaben.generators.stochastik.methoden.textbausteine import SCENARIOS


class MethodenBaumdiagrammErstellenOhneUnabhVar1Generator(TaskGenerator):
    generator_key = "stochastik.methoden.baumdiagramm_erstellen_ohne_unabh_var1"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index in range(count):
            scenario = SCENARIOS[index % len(SCENARIOS)]
            case = sample_ab_case(rng=rng, scenario=scenario)

            given_slots = {
                rng.choice([1, 2]),
                rng.choice([3, 4]),
                rng.choice([5, 6]),
            }

            intro = (
                ab_intro(scenario)
                + "Vervollständige das Baumdiagramm (auf 4 NKS gerundet)."
            )

            fragen, antworten, visual = baum_vervollstaendigen(case, given_slots)

            tasks.append(
                Task(
                    einleitung=intro,
                    fragen=fragen,
                    antworten=antworten,
                    visual=visual,
                )
            )

        return tasks

