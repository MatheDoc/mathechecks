import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical, numerical_analysis_calc, numerical_stochastik_calc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.binomialverteilung.shared import binom_cdf, prob_at_least
from aufgaben.generators.stochastik.binomialverteilung.textbausteine import (
    SCENARIOS,
    condition_sentence,
    intro_with_p,
    join_sentences,
    sample_p,
)


def _prob_event(kind: str, n: int, p: float, k: int) -> float:
    if kind == "at_least":
        return prob_at_least(n=n, p=p, k=k)
    return binom_cdf(n=n, p=p, k=k)


def _search_solution(
    kind: str,
    n: int,
    p: float,
    comparator: str,
    alpha: float,
    objective: str,
) -> int | None:
    candidates: list[int] = []
    for k in range(0, n + 1):
        value = _prob_event(kind=kind, n=n, p=p, k=k)
        if comparator == "ge" and value >= alpha:
            candidates.append(k)
        elif comparator == "le" and value <= alpha:
            candidates.append(k)
    if not candidates:
        return None
    return min(candidates) if objective == "min" else max(candidates)


class BinomialNpkKGenerator(TaskGenerator):
    generator_key = "stochastik.binomialverteilung.npk_k"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index in range(count):
            scenario = SCENARIOS[index % len(SCENARIOS)]

            for _ in range(300):
                n = rng.randint(110, 290)
                p = sample_p(rng, scenario)
                kind = rng.choice(["at_least", "at_most"])
                target_k = max(6, min(n - 6, int(round(n * p)) + rng.randint(-15, 15)))

                comparator = rng.choice(["ge", "le"])

                if kind == "at_least" and comparator == "ge":
                    objective = "max"
                elif kind == "at_least" and comparator == "le":
                    objective = "min"
                elif kind == "at_most" and comparator == "ge":
                    objective = "min"
                else:
                    objective = "max"

                value_here = _prob_event(kind=kind, n=n, p=p, k=target_k)
                alpha_percent = int(round(value_here * 100))
                alpha_percent = max(12, min(88, alpha_percent))
                alpha = alpha_percent / 100

                solved = _search_solution(
                    kind=kind,
                    n=n,
                    p=p,
                    comparator=comparator,
                    alpha=alpha,
                    objective=objective,
                )
                if solved != target_k:
                    continue

                event_word = "mindestens" if kind == "at_least" else "höchstens"
                comp_text = "mindestens" if comparator == "ge" else "höchstens"
                threshold_text = "kleinste" if objective == "min" else "größte"
                intro = intro_with_p(scenario, p, n)
                question = join_sentences(
                    condition_sentence(scenario, f"{event_word} $k$", f"{comp_text} {alpha_percent}%"),
                    f"Bestimme das {threshold_text} passende $k$.",
                )

                tasks.append(
                    Task(
                        einleitung=intro,
                        fragen=[question],
                        antworten=[numerical(target_k, tolerance=0, decimals=0)],
                    )
                )
                break
            else:
                raise ValueError("Konnte keine eindeutige npk-k Aufgabe erzeugen.")

        return tasks

