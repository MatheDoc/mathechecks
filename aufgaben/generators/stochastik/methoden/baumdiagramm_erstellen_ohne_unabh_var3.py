"""Check 3 - Baumdiagramm vervollständigen (Pfadadditionsregel).

Gegeben sind immer genau 3 Wahrscheinlichkeiten:
  1. Beide Endwkt eines Astes: {7,8} oder {9,10}
  2. Eine weitere Wkt aus dem anderen Ast:
    wenn {7,8} -> {5, 6, 9, 10};  wenn {9,10} -> {3, 4, 7, 8}

Lösungsweg: Pfadaddition -> P(A) = P(A∩B) + P(A∩¬B) bzw. P(¬A) analog,
danach Komplementregel + ggf. umgestellte Pfadmultiplikation.
"""

import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.methoden.shared import ab_intro, baum_vervollstaendigen, sample_ab_case
from aufgaben.generators.stochastik.methoden.textbausteine import SCENARIOS


# ---------------------------------------------------------------------------
# 8 Kombinationen: beide Endwkt eines Astes + 1 Wkt anderer Ast
# ---------------------------------------------------------------------------
_PATTERNS: list[set[int]] = []

# A-Ast komplett (7,8) + eine Wkt vom ¬A-Ast
for _other in (5, 6, 9, 10):
    _PATTERNS.append({7, 8, _other})

# ¬A-Ast komplett (9,10) + eine Wkt vom A-Ast
for _other in (3, 4, 7, 8):
    _PATTERNS.append({9, 10, _other})


class MethodenBaumdiagrammErstellenOhneUnabhVar3Generator(TaskGenerator):
    generator_key = "stochastik.methoden.baumdiagramm_erstellen_ohne_unabh_var3"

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


