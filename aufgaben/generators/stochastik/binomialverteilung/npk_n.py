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
    p: float,
    k: int,
    comparator: str,
    alpha: float,
    n_min: int,
    n_max: int,
    objective: str,
) -> int | None:
    candidates: list[int] = []
    for n in range(n_min, n_max + 1):
        value = _prob_event(kind=kind, n=n, p=p, k=k)
        if comparator == "ge" and value >= alpha:
            candidates.append(n)
        elif comparator == "le" and value <= alpha:
            candidates.append(n)
    if not candidates:
        return None
    return min(candidates) if objective == "min" else max(candidates)


class BinomialNpkNGenerator(TaskGenerator):
    generator_key = "stochastik.binomialverteilung.npk_n"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index in range(count):
            scenario = SCENARIOS[index % len(SCENARIOS)]

            for _ in range(300):
                target_n = rng.randint(95, 290)
                p = sample_p(rng, scenario)
                kind = rng.choice(["at_least", "at_most"])

                center = int(round(target_n * p))
                if kind == "at_least":
                    k = max(8, min(target_n - 4, center + rng.randint(-12, 10)))
                    comparator = rng.choice(["ge", "le"])
                else:
                    k = max(6, min(target_n - 6, center + rng.randint(-10, 12)))
                    comparator = rng.choice(["ge", "le"])

                if kind == "at_least" and comparator == "ge":
                    objective = "min"
                elif kind == "at_least" and comparator == "le":
                    objective = "max"
                elif kind == "at_most" and comparator == "le":
                    objective = "min"
                else:
                    objective = "max"

                value_here = _prob_event(kind=kind, n=target_n, p=p, k=k)
                alpha_percent = int(round(value_here * 100))
                alpha_percent = max(12, min(88, alpha_percent))
                alpha = alpha_percent / 100

                solved = _search_solution(
                    kind=kind,
                    p=p,
                    k=k,
                    comparator=comparator,
                    alpha=alpha,
                    n_min=max(k + 2, 30),
                    n_max=320,
                    objective=objective,
                )
                if solved != target_n:
                    continue

                event_word = "mindestens" if kind == "at_least" else "höchstens"
                comp_text = "mindestens" if comparator == "ge" else "höchstens"
                threshold_text = "kleinste" if objective == "min" else "größte"
                intro = intro_with_p(scenario, p)
                question = join_sentences(
                    condition_sentence(scenario, f"{event_word} {k}", f"{comp_text} {alpha_percent}%"),
                    f"Bestimme die {threshold_text} passende Anzahl $n$ der {scenario.objects}.",
                )

                tasks.append(
                    Task(
                        einleitung=intro,
                        fragen=[question],
                        antworten=[numerical(target_n, tolerance=0, decimals=0)],
                    )
                )
                break
            else:
                raise ValueError("Konnte keine eindeutige npk-n Aufgabe erzeugen.")

        return tasks

