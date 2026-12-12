"""Vier-Felder-Tafel vervollständigen, mit und ohne stochastische Unabhängigkeit.

Je etwa die Hälfte der Aufgaben:

- abhängig (kein Hinweis): 3 Felder gegeben. Muster
    1. eine Innenzelle + eine Spalten-Randwkt + eine Zeilen-Randwkt
    2. drei der vier Innenzellen
    3. Diagonalpaar + eine Randwkt
    4. vollständige Zeile + Zeilen-Randwkt
    5. vollständige Spalte + Spalten-Randwkt
- unabhängig (mit Hinweis): nur 2 Felder gegeben, die Tafel ist multiplikativ. Muster
    1. vollständige Zeile oder Spalte der Innenzellen
    2. je eine Randwahrscheinlichkeit für A und B
    3. eine Innenzelle + eine Randwahrscheinlichkeit

Slot-Nummerierung:
  1 = P(A∩B)   2 = P(A∩¬B)   3 = P(¬A∩B)   4 = P(¬A∩¬B)
  5 = P(A)     6 = P(¬A)      7 = P(B)     8 = P(¬B)
"""

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical_stochastik_calc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.methoden.shared import (
    ab_intro,
    sample_ab_case,
    sample_ab_case_independent,
    vft_slots,
)
from aufgaben.generators.stochastik.methoden.textbausteine import SCENARIOS


def _given_abhaengig(rng: random.Random) -> list[int]:
    pattern = rng.randint(1, 5)
    if pattern == 1:
        return [rng.choice([1, 2, 3, 4]), rng.choice([5, 6]), rng.choice([7, 8])]
    if pattern == 2:
        inner = [1, 2, 3, 4]
        rng.shuffle(inner)
        return inner[:3]
    if pattern == 3:
        return rng.choice([[1, 4], [2, 3]]) + [rng.choice([5, 6, 7, 8])]
    if pattern == 4:
        return rng.choice([[1, 2], [3, 4]]) + [rng.choice([7, 8])]
    return rng.choice([[1, 3], [2, 4]]) + [rng.choice([5, 6])]


def _given_unabhaengig(rng: random.Random) -> list[int]:
    pattern = rng.randint(1, 3)
    if pattern == 1:
        return list(rng.choice([[1, 2], [3, 4], [1, 3], [2, 4]]))
    if pattern == 2:
        return [rng.choice([5, 6]), rng.choice([7, 8])]
    return [rng.choice([1, 2, 3, 4]), rng.choice([5, 6, 7, 8])]


class MethodenVierfelderErstellenGenerator(TaskGenerator):
    generator_key = "stochastik.methoden.vierfelder_erstellen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index in range(count):
            scenario = SCENARIOS[index % len(SCENARIOS)]
            unabhaengig = index % 2 == 1
            if unabhaengig:
                case = sample_ab_case_independent(rng=rng, scenario=scenario)
                given = _given_unabhaengig(rng)
                hinweis = "Die Ereignisse $A$ und $B$ sind stochastisch unabhängig. "
            else:
                case = sample_ab_case(rng=rng, scenario=scenario)
                given = _given_abhaengig(rng)
                hinweis = ""
            slots = vft_slots(case)
            given_set = set(given)

            intro = (
                ab_intro(scenario)
                + hinweis
            )
            offen = [idx for idx in range(1, 9) if idx not in given_set]
            antworten = [numerical_stochastik_calc(slots[idx]) for idx in offen]

            tasks.append(
                Task(
                    einleitung=intro,
                    auftrag="Vervollständige die Vier-Felder-Tafel (auf 4 NKS gerundet).",
                    fragen=["" for _ in offen],
                    antworten=antworten,
                    visual={
                        "type": "plot",
                        "spec": {
                            "type": "vft",
                            "slots": {str(k): v for k, v in slots.items()},
                            "givenSlots": sorted(given),
                            # Eingaben direkt in den Zellen: Feld → Index in antworten
                            "felder": {str(idx): pos for pos, idx in enumerate(offen)},
                        },
                    },
                )
            )

        return tasks
