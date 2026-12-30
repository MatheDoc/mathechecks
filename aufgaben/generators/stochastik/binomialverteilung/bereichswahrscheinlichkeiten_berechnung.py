import math
import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical, numerical_analysis_calc, numerical_stochastik_calc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.binomialverteilung.shared import (
    percent_to_threshold_ceil,
    percent_to_threshold_floor,
    prob_at_least,
    prob_at_most_or_at_least,
    prob_between_open_closed,
    prob_exactly,
    prob_less_than,
    violates_probability_rounding_policy,
)
from aufgaben.generators.stochastik.binomialverteilung.textbausteine import (
    SCENARIOS,
    count_sentence,
    edge_sentence,
    intro_with_p,
    join_sentences,
    sample_p,
)

def _bounded_int(rng: random.Random, lower: int, upper: int) -> int:
    if upper <= lower:
        return lower
    return rng.randint(lower, upper)


class BinomialBereichswahrscheinlichkeitenBerechnungGenerator(TaskGenerator):
    generator_key = "stochastik.binomialverteilung.bereichswahrscheinlichkeiten_berechnung"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index in range(count):
            scenario = SCENARIOS[index % len(SCENARIOS)]
            question_successes = [rng.choice([True, False]) for _ in range(7)]
            if all(question_successes) or not any(question_successes):
                question_successes[rng.randrange(7)] = not question_successes[0]

            for _ in range(200):
                n = rng.randint(22, 95)
                p = sample_p(rng, scenario)
                q = 1.0 - p

                rates = [p if is_success else q for is_success in question_successes]
                exact_k = _bounded_int(rng, int(n * rates[0] * 0.75), int(n * rates[0] * 1.25))
                at_least_k = _bounded_int(rng, int(n * rates[1] * 0.8), int(n * rates[1] * 1.05))
                less_than_k = _bounded_int(rng, int(n * rates[2] * 0.95), int(n * rates[2] * 1.25))

                lower_open = _bounded_int(rng, int(n * rates[3] * 0.6), int(n * rates[3] * 0.95))
                upper_closed = _bounded_int(
                    rng,
                    max(lower_open + 2, int(n * rates[3] * 1.05)),
                    int(n * rates[3] * 1.35),
                )
                upper_closed = min(upper_closed, n - 1)

                percent_direction_at_most = rng.choice([True, False])
                # Anteil in der Nähe des erwarteten, damit die Frage nicht ohne Rechnung klar ist
                percent_center = int(round(rates[4] * 100))
                percent_value = _bounded_int(rng, percent_center - 12, percent_center + 12)

                if percent_direction_at_most:
                    percent_question = count_sentence(
                        scenario, f"höchstens {percent_value}%", question_successes[4]
                    )
                    percent_threshold = percent_to_threshold_floor(n=n, percent_value=percent_value)
                    percent_probability = prob_less_than(n=n, p=rates[4], k=percent_threshold + 1)
                else:
                    percent_question = count_sentence(
                        scenario, f"mindestens {percent_value}%", question_successes[4]
                    )
                    percent_threshold = percent_to_threshold_ceil(n=n, percent_value=percent_value)
                    percent_probability = prob_at_least(n=n, p=rates[4], k=percent_threshold)

                union_left = _bounded_int(rng, int(n * rates[5] * 0.45), int(n * rates[5] * 0.85))
                union_right = _bounded_int(
                    rng,
                    max(union_left + 4, int(n * rates[5] * 1.1)),
                    int(n * rates[5] * 1.45),
                )
                union_right = min(union_right, n)

                edge_count = _bounded_int(rng, 2, 5)
                edge_is_first = rng.choice([True, False])
                edge_word = "ersten" if edge_is_first else "letzten"

                exact_probability = prob_exactly(n=n, p=rates[0], k=exact_k)
                # Kein Ereignis doppelt abfragen, auch nicht über das Gegenteil („höchstens 39%“ = „weniger als 36“)
                at_least_probability = prob_at_least(n=n, p=rates[1], k=at_least_k)
                if math.isclose(at_least_probability, percent_probability, rel_tol=1e-9):
                    at_least_k -= 1
                    at_least_probability = prob_at_least(n=n, p=rates[1], k=at_least_k)
                less_than_probability = prob_less_than(n=n, p=rates[2], k=less_than_k)
                while any(
                    math.isclose(less_than_probability, other, rel_tol=1e-9)
                    for other in (at_least_probability, percent_probability)
                ):
                    less_than_k -= 1
                    less_than_probability = prob_less_than(n=n, p=rates[2], k=less_than_k)
                interval_probability = prob_between_open_closed(
                    n=n,
                    p=rates[3],
                    lower_open=lower_open,
                    upper_closed=upper_closed,
                )
                union_probability = prob_at_most_or_at_least(
                    n=n,
                    p=rates[5],
                    at_most=union_left,
                    at_least=union_right,
                )
                edge_probability = rates[6] ** edge_count

                probabilities = [
                    exact_probability,
                    at_least_probability,
                    less_than_probability,
                    interval_probability,
                    percent_probability,
                    union_probability,
                    edge_probability,
                ]
                if not violates_probability_rounding_policy(probabilities=probabilities, decimals=4):
                    break
            else:
                raise ValueError("Konnte keine plausiblen Wahrscheinlichkeiten erzeugen (0/1-Rundungsregel).")

            intro = join_sentences(
                intro_with_p(scenario, p, n),
                "Bestimme die Wahrscheinlichkeiten der folgenden Ereignisse.",
            )

            questions = [
                count_sentence(scenario, f"genau {exact_k}", question_successes[0]),
                count_sentence(scenario, f"mindestens {at_least_k}", question_successes[1]),
                count_sentence(scenario, f"weniger als {less_than_k}", question_successes[2]),
                count_sentence(
                    scenario, f"mehr als {lower_open} und höchstens {upper_closed}", question_successes[3]
                ),
                percent_question,
                count_sentence(
                    scenario, f"höchstens {union_left} oder mindestens {union_right}", question_successes[5]
                ),
                edge_sentence(scenario, edge_word, edge_count, question_successes[6]),
            ]

            answers = [
                numerical_stochastik_calc(exact_probability),
                numerical_stochastik_calc(at_least_probability),
                numerical_stochastik_calc(less_than_probability),
                numerical_stochastik_calc(interval_probability),
                numerical_stochastik_calc(percent_probability),
                numerical_stochastik_calc(union_probability),
                numerical_stochastik_calc(edge_probability),
            ]

            tasks.append(Task(einleitung=intro, fragen=questions, antworten=answers))

        return tasks


