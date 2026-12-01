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


# Bildungsvorschriften für a_ij (i = Zeile, j = Spalte, beide ab 1)
_VORSCHRIFTEN = [
    (r"a_{ij} = i + j", lambda i, j: i + j),
    (r"a_{ij} = 2i - j", lambda i, j: 2 * i - j),
    (r"a_{ij} = i \cdot j", lambda i, j: i * j),
    (r"a_{ij} = i - j", lambda i, j: i - j),
    (r"a_{ij} = j - 2i", lambda i, j: j - 2 * i),
    (r"a_{ij} = i^2 - j", lambda i, j: i * i - j),
    (r"a_{ij} = \begin{cases} 1 & \text{für } i = j \\ i \cdot j & \text{für } i \neq j \end{cases}",
     lambda i, j: 1 if i == j else i * j),
    (r"a_{ij} = \begin{cases} 0 & \text{für } i = j \\ i - j & \text{für } i > j \\ i + j & \text{für } i < j \end{cases}",
     lambda i, j: 0 if i == j else (i - j if i > j else i + j)),
    (r"a_{ij} = \begin{cases} i & \text{für } i \leq j \\ -j & \text{für } i > j \end{cases}",
     lambda i, j: i if i <= j else -j),
]


def _bildungsvorschrift_task(rng: random.Random, seen: set) -> Task | None:
    rows, cols = rng.choice(_DIMENSIONS)
    vorschrift_latex, func = rng.choice(_VORSCHRIFTEN)
    sig = ("bv", rows, cols, vorschrift_latex)
    if sig in seen:
        return None
    seen.add(sig)
    A = [[func(i + 1, j + 1) for j in range(cols)] for i in range(rows)]
    einleitung = (
        f"Die Matrix $ A = (a_{{ij}}) $ ist eine $ {rows} \\times {cols} $-Matrix mit "
        f"$$ {vorschrift_latex} $$"
    )
    fragen, antworten = entry_questions(
        A,
        question_template="Bestimmen Sie die Matrix $ A = {matrix} $.",
    )
    return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)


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

        for index in range(count):
            # Jede dritte Aufgabe: Matrix aus einer Bildungsvorschrift aufstellen
            for _ in range(300):
                if index % 3 == 0:
                    task = _bildungsvorschrift_task(rng, seen)
                else:
                    task = _rechen_task(rng, seen, operations)
                if task is not None:
                    tasks.append(task)
                    break
            else:
                raise ValueError(
                    "Konnte keine weitere Aufgabe fuer Addition/Subtraktion/Skalarmultiplikation erzeugen."
                )

        return tasks
