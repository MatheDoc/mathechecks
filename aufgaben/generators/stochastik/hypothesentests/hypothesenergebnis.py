import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc, numerical_stochastik_calc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.hypothesentests.shared import balanced_sides, sample_test
from aufgaben.generators.stochastik.hypothesentests.textbausteine import (
    bedingung,
    beobachtung_satz,
    bisher_satz,
    stichprobe_satz,
    szenarien_folge,
    tatsaechlich_satz,
    vermutung_satz,
)

_FOLGERUNG = {
    "links": "geht man von einem gesunkenen Anteil aus, andernfalls bleibt man beim bisherigen Wert.",
    "rechts": "geht man von einem gestiegenen Anteil aus, andernfalls bleibt man beim bisherigen Wert.",
}

_ENTSCHEIDUNGEN = [
    "Von der Gegenhypothese $H_1$ ausgehen ($H_0$ verwerfen)",
    "Von der Nullhypothese $H_0$ ausgehen",
]


class HypothesenergebnisGenerator(TaskGenerator):
    generator_key = "stochastik.hypothesentests.hypothesenergebnis"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for side, sz in zip(balanced_sides(rng, count), szenarien_folge(rng, count)):
            case = sample_test(rng, side, sz)
            intro = " ".join([
                bisher_satz(sz, case.p0),
                vermutung_satz(sz, side),
                stichprobe_satz(sz, case.n),
                f"{bedingung(sz, side, case.critical_value)}, {_FOLGERUNG[side]}",
            ])
            questions = [
                "Berechne die Wahrscheinlichkeit für den Fehler 1. Art.",
                f"{beobachtung_satz(sz, case.observed_x)} Entscheide, ob von der Null- oder der Gegenhypothese auszugehen ist.",
                f"{tatsaechlich_satz(sz, case.p1)} Berechne die Wahrscheinlichkeit für den Fehler 2. Art.",
            ]
            answers = [
                numerical_stochastik_calc(case.alpha),
                mc(_ENTSCHEIDUNGEN, correct_index=0 if case.reject_h0 else 1),
                numerical_stochastik_calc(case.beta),
            ]
            tasks.append(Task(einleitung=intro, fragen=questions, antworten=answers))

        return tasks
