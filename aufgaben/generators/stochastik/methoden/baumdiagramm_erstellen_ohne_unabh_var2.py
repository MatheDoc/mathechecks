"""Check 2 - Baumdiagramm vervollständigen (Pfadmultiplikation umgestellt).

Kernidee: Die Pfadmultiplikationsregel a·b = c kann *nicht* direkt
angewendet werden, sondern muss mindestens einmal nach b umgestellt
werden: b = c / a.

Gegeben sind immer genau 3 Wahrscheinlichkeiten:
  1. Eine Endwahrscheinlichkeit (Blatt): 7, 8, 9 oder 10
  2. Eine Wkt aus demselben Ast:
       wenn 7|8 -> {1, 3, 4};  wenn 9|10 -> {2, 5, 6}
  3. Eine Wkt aus dem anderen Ast:
       wenn 7|8 -> {5, 6, 9, 10};  wenn 9|10 -> {3, 4, 7, 8}

Damit ist der gesamte Baum bestimmbar (7 Werte zu berechnen).
"""

import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.methoden.shared import ab_intro, baum_vervollstaendigen, sample_ab_case
from aufgaben.generators.stochastik.methoden.textbausteine import SCENARIOS


# ---------------------------------------------------------------------------
# 48 Kombinationen: 1 Endwkt + 1 gleicher Ast + 1 anderer Ast
# ---------------------------------------------------------------------------
_PATTERNS: list[set[int]] = []

# Endwkt aus A-Ast (7 oder 8)
for _end in (7, 8):
    for _same in (1, 3, 4):
        for _other in (5, 6, 9, 10):
            _PATTERNS.append({_end, _same, _other})

# Endwkt aus ¬A-Ast (9 oder 10)
for _end in (9, 10):
    for _same in (2, 5, 6):
        for _other in (3, 4, 7, 8):
            _PATTERNS.append({_end, _same, _other})


class MethodenBaumdiagrammErstellenOhneUnabhVar2Generator(TaskGenerator):
    generator_key = "stochastik.methoden.baumdiagramm_erstellen_ohne_unabh_var2"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index in range(count):
            scenario = SCENARIOS[index % len(SCENARIOS)]
            case = sample_ab_case(rng=rng, scenario=scenario)

            given_slots = rng.choice(_PATTERNS)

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

