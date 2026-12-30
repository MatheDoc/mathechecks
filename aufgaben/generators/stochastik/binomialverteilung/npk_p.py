import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.binomialverteilung.shared import binom_cdf, prob_at_least
from aufgaben.generators.stochastik.binomialverteilung.textbausteine import (
    SCENARIOS,
    condition_sentence,
    intro_without_p,
    join_sentences,
    sample_p,
    single_clause,
)


def _p_placeholder(value: float) -> str:
    p_text = f"{value:.2f}".replace(".", ",")
    return "{1:NUMERICAL:=" + p_text + ":0}"


def _prob_event(kind: str, n: int, p: float, k: int) -> float:
    if kind == "at_least":
        return prob_at_least(n=n, p=p, k=k)
    return binom_cdf(n=n, p=p, k=k)


def _search_solution(
    kind: str,
    n: int,
    k: int,
    comparator: str,
    alpha: float,
    objective: str,
) -> float | None:
    grid = [x / 100 for x in range(5, 96)]
    candidates: list[float] = []
    for p in grid:
        value = _prob_event(kind=kind, n=n, p=p, k=k)
        if comparator == "ge" and value >= alpha:
            candidates.append(p)
        elif comparator == "le" and value <= alpha:
            candidates.append(p)
    if not candidates:
        return None
    return min(candidates) if objective == "min" else max(candidates)


class BinomialNpkPGenerator(TaskGenerator):
    generator_key = "stochastik.binomialverteilung.npk_p"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index in range(count):
            scenario = SCENARIOS[index % len(SCENARIOS)]

            for _ in range(300):
                n = rng.randint(100, 295)
                target_p = sample_p(rng, scenario)
                kind = rng.choice(["at_least", "at_most"])

                center = int(round(n * target_p))
                k = max(6, min(n - 6, center + rng.randint(-20, 20)))

                if kind == "at_least":
                    comparator = rng.choice(["ge", "le"])
                else:
                    comparator = rng.choice(["ge", "le"])

                if kind == "at_least" and comparator == "ge":
                    objective = "min"
                elif kind == "at_least" and comparator == "le":
                    objective = "max"
                elif kind == "at_most" and comparator == "le":
                    objective = "min"
                else:
                    objective = "max"

                value_here = _prob_event(kind=kind, n=n, p=target_p, k=k)
                alpha_percent = int(round(value_here * 100))
                alpha_percent = max(12, min(88, alpha_percent))
                alpha = alpha_percent / 100

                solved = _search_solution(
                    kind=kind,
                    n=n,
                    k=k,
                    comparator=comparator,
                    alpha=alpha,
                    objective=objective,
                )
                if solved is None or abs(solved - target_p) > 1e-12:
                    continue

                event_word = "mindestens" if kind == "at_least" else "höchstens"
                comp_text = "mindestens" if comparator == "ge" else "höchstens"
                threshold_text = "kleinste" if objective == "min" else "größte"
                intro = join_sentences(
                    intro_without_p(scenario, n),
                    f"$p$ ist die Wahrscheinlichkeit, {single_clause(scenario)}.",
                )
                # „mit zwei Nachkommastellen“ gehört zur Frage: Nur auf diesem Raster gibt es ein kleinstes p.
                question = join_sentences(
                    condition_sentence(scenario, f"{event_word} {k}", f"{comp_text} {alpha_percent}%"),
                    f"Bestimme das {threshold_text} passende $p$ mit zwei Nachkommastellen.",
                )

                tasks.append(
                    Task(
                        einleitung=intro,
                        fragen=[question],
                        antworten=[_p_placeholder(target_p)],
                    )
                )
                break
            else:
                raise ValueError("Konnte keine eindeutige npk-p Aufgabe erzeugen.")

        return tasks
