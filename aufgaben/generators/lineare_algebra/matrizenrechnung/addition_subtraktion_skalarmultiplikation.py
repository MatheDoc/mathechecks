import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.lineare_algebra.matrizenrechnung.shared import (
    entry_questions, mat_add, mat_sub, matrix_to_latex, random_matrix,
    scalar_mul,
)

_DIMENSIONS = [(2, 2), (2, 3), (3, 2), (3, 3)]


def _build_operations():
    return [
        (
            r"A + \lambda \cdot B",
            lambda A, B, s: mat_add(A, scalar_mul(s, B)),
        ),
        (
            r"-A + \lambda \cdot B",
            lambda A, B, s: mat_add(scalar_mul(-1, A), scalar_mul(s, B)),
        ),
        (
            r"\lambda \cdot A + B",
            lambda A, B, s: mat_add(scalar_mul(s, A), B),
        ),
        (
            r"\lambda \cdot A - B",
            lambda A, B, s: mat_sub(scalar_mul(s, A), B),
        ),
        (
            r"\lambda \cdot (A + B)",
            lambda A, B, s: scalar_mul(s, mat_add(A, B)),
        ),
        (
            r"\lambda \cdot (A - B)",
            lambda A, B, s: scalar_mul(s, mat_sub(A, B)),
        ),
    ]


def _rechen_task(rng: random.Random, seen: set, operations) -> Task | None:
    rows, cols = rng.choice(_DIMENSIONS)
    A = random_matrix(rng, rows, cols)
    B = random_matrix(rng, rows, cols)
    scalars = [v for v in range(-5, 6) if v not in (0, 1)]
    lam = rng.choice(scalars)

    op_label, op_func = rng.choice(operations)
    result = op_func(A, B, lam)

    sig = (op_label, tuple(tuple(r) for r in A), tuple(tuple(r) for r in B), lam)
    if sig in seen:
        return None
    seen.add(sig)

    einleitung = (
        f"Gegeben sind die Matrizen "
        f"$$ A = {matrix_to_latex(A)}, \\quad B = {matrix_to_latex(B)} $$ "
        f"und die Zahl $ \\lambda = {lam} $."
    )
    fragen, antworten = entry_questions(
        result,
        question_template=f"Berechnen Sie $ {op_label} = {{matrix}} $.",
    )
    return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)


class AddSubSkalarGenerator(TaskGenerator):
    generator_key = "lineare_algebra.matrizenrechnung.addition_subtraktion_skalarmultiplikation"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        seen: set[tuple] = set()
        operations = _build_operations()

        for _ in range(count):
            for _ in range(300):
                task = _rechen_task(rng, seen, operations)
                if task is not None:
                    tasks.append(task)
                    break
            else:
                raise ValueError(
                    "Konnte keine weitere Aufgabe fuer Addition/Subtraktion/Skalarmultiplikation erzeugen."
                )

        return tasks
