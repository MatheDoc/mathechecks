import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.hypothesentests.shared import balanced_sides, sample_ablehnungsbereich
from aufgaben.generators.stochastik.hypothesentests.textbausteine import (
    bisher_satz,
    prozent,
    stichprobe_satz,
    szenarien_folge,
    vermutung_satz,
)


class AblehnungsbereichGenerator(TaskGenerator):
    generator_key = "stochastik.hypothesentests.ablehnungsbereich"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for side, sz in zip(balanced_sides(rng, count), szenarien_folge(rng, count)):
            case = sample_ablehnungsbereich(rng, side, sz)
            intro = " ".join([
                bisher_satz(sz, case.p0),
                vermutung_satz(sz, side),
                stichprobe_satz(sz, case.n),
                f"Das Signifikanzniveau soll {prozent(case.alpha_requested)} betragen.",
            ])
            k = case.critical_value
            lower, upper = (0, k) if side == "links" else (k, case.n)
            answer = (
                f"Der Ablehnungsbereich lautet: $ \\overline{{A}}=\\lbrace $ "
                f"{numerical(lower, tolerance=0, decimals=0)}$ ,\\ldots, $ "
                f"{numerical(upper, tolerance=0, decimals=0)}$ \\rbrace $."
            )
            tasks.append(Task(
                einleitung=intro,
                fragen=["Bestimme den Ablehnungsbereich der Nullhypothese."],
                antworten=[answer],
            ))

        return tasks
