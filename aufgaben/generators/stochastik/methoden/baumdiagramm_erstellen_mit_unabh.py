"""Check 2 (bedingte-wahrscheinlichkeiten) - Baumdiagramm vervollständigen mit Unabhängigkeit.

Kernidee: A und B sind stochastisch unabhängig, d. h. P(B|A) = P(B|¬A) = P(B).
Der vollständige Baum ist daher aus P(A) und P(B) bestimmbar.

Als Hilfestellung wird nur der Hinweis zur stochastischen Unabhängigkeit gegeben
sowie genau 2 Wahrscheinlichkeiten aus folgenden Kombinationen:

  Fall 1: 1 oder 2  + beliebige aus {3,4,5,6,7,8,9,10}
  Fall 2: 3,4,5 oder 6 + beliebige aus {1,2,7,8,9,10}
  Fall 3: 7 -> {1..6, 8, 9};  8 -> {1..6, 7, 10}
  Fall 4: 9 -> {1..6, 7, 10}; 10 -> {1..6, 8, 9}

Insgesamt 36 eindeutige Kombinationen (ungeordnete Paare).
"""

import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.methoden.shared import ab_intro, baum_vervollstaendigen, sample_ab_case_independent
from aufgaben.generators.stochastik.methoden.textbausteine import SCENARIOS


# ---------------------------------------------------------------------------
# 36 eindeutige Kombinationen (ungeordnete Paare)
# ---------------------------------------------------------------------------
_seen: set[frozenset[int]] = set()
_PATTERNS: list[frozenset[int]] = []


def _add(a: int, b: int) -> None:
    p = frozenset({a, b})
    if p not in _seen:
        _seen.add(p)
        _PATTERNS.append(p)


# Fall 1: Anker 1 oder 2 + beliebig aus {3..10}
for _anchor in (1, 2):
    for _other in range(3, 11):
        _add(_anchor, _other)

# Fall 2: Anker 3,4,5,6 + beliebig aus {1,2,7,8,9,10}
for _anchor in (3, 4, 5, 6):
    for _other in (1, 2, 7, 8, 9, 10):
        _add(_anchor, _other)

# Fall 3: Anker 7 -> {1..6,8,9}; Anker 8 -> {1..6,7,10}
for _other in (1, 2, 3, 4, 5, 6, 8, 9):
    _add(7, _other)
for _other in (1, 2, 3, 4, 5, 6, 7, 10):
    _add(8, _other)

# Fall 4: Anker 9 -> {1..6,7,10}; Anker 10 -> {1..6,8,9}
for _other in (1, 2, 3, 4, 5, 6, 7, 10):
    _add(9, _other)
for _other in (1, 2, 3, 4, 5, 6, 8, 9):
    _add(10, _other)

del _seen, _anchor, _other


class MethodenBaumdiagrammErstellenMitUnabhGenerator(TaskGenerator):
    generator_key = "stochastik.methoden.baumdiagramm_erstellen_mit_unabh"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index in range(count):
            scenario = SCENARIOS[index % len(SCENARIOS)]
            case = sample_ab_case_independent(rng=rng, scenario=scenario)

            given_slots = rng.choice(_PATTERNS)

            independence_clause = (
                scenario.independence_claim
                if scenario.independence_claim
                else "$A$ und $B$ sind stochastisch unabhängig."
            )

            intro = (
                ab_intro(scenario)
                + independence_clause
            )

            fragen, antworten, visual = baum_vervollstaendigen(case, given_slots)

            tasks.append(
                Task(
                    einleitung=intro,
                    fragen=fragen,
                    antworten=antworten,
                    visual=visual,
                    auftrag="Vervollständige das Baumdiagramm (auf 4 NKS gerundet).",
                )
            )

        return tasks

