"""Matrizenmultiplikation (Check 2).

Jede Aufgabe hat zwei Faktoren A und B (Matrizen, Zeilen- oder Spaltenvektoren):
  Frage 1  Welche der Produkte A·B und B·A sind definiert? (nur A·B / nur B·A / beide)
  Frage 2  Das definierte Produkt berechnen; sind beide definiert, eines davon.
           Bei zwei quadratischen Matrizen (jede fünfte Aufgabe) ist Frage 2 im Wechsel
           ein Produkt oder eine Potenz (A² bzw. B²).

Formen im Wechsel (X·Y ist immer definiert; die Namen A, B werden abwechselnd vertauscht):
  Matrix · Matrix, Matrix · Spaltenvektor, Zeilenvektor · Matrix,
  Zeilenvektor · Spaltenvektor, quadratisch · quadratisch (mit Potenz)
"""

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.lineare_algebra.matrizenrechnung.shared import (
    entry_questions, mat_mul, matrix_to_latex, numerical_int, random_matrix,
)

_DEF_OPTIONS = [
    r"nur $ A \cdot B $",
    r"nur $ B \cdot A $",
    r"beide",
]


def _shapes(kind: str, rng: random.Random) -> tuple[tuple[int, int], tuple[int, int]]:
    """Formen (Zeilen, Spalten) von X und Y mit definiertem Produkt X·Y."""
    n = rng.choice([2, 3])
    if kind == "mat-mat":
        # m ≠ p: nur eines der beiden Produkte ist definiert
        m = rng.choice([2, 3])
        p = 5 - m
        return (m, n), (n, p)
    if kind == "mat-vec":
        return (rng.choice([2, 3]), n), (n, 1)
    if kind == "row-mat":
        return (1, n), (n, rng.choice([2, 3]))
    if kind == "row-col":
        return (1, n), (n, 1)
    if kind == "square":
        return (n, n), (n, n)
    raise ValueError(kind)


_KINDS = ["mat-mat", "mat-vec", "row-mat", "row-col", "square"]


def _product_question(label: str, product: list[list[int]]) -> tuple[str, str]:
    if len(product) == 1 and len(product[0]) == 1:
        return f"Berechnen Sie $ {label} $.", numerical_int(product[0][0])
    fragen, antworten = entry_questions(
        product,
        question_template=f"Berechnen Sie $ {label} = {{matrix}} $.",
    )
    return fragen[0], antworten[0]


def _task(kind: str, rng: random.Random, seen: set, potenz: bool = False, tauschen: bool = False) -> Task | None:
    (xr, xc), (yr, yc) = _shapes(kind, rng)
    low, high = (-3, 4) if kind == "square" else (-5, 5)
    X = random_matrix(rng, xr, xc, low, high)
    Y = random_matrix(rng, yr, yc, low, high)
    if kind == "square" and sum(1 for r in X for v in r if v == 0) > xr - 1:
        return None

    A, B = (Y, X) if tauschen else (X, Y)
    ab = len(A[0]) == len(B)
    ba = len(B[0]) == len(A)
    assert ab or ba
    korrekt = 2 if (ab and ba) else (0 if ab else 1)

    sig = (tuple(map(tuple, A)), tuple(map(tuple, B)))
    if sig in seen:
        return None
    seen.add(sig)

    if potenz:
        name, M = rng.choice([("A", A), ("B", B)])
        label, product = f"{name}^2", mat_mul(M, M)
        frage_ab = None
    elif korrekt == 2:
        frage_ab = rng.random() < 0.5
    else:
        frage_ab = korrekt == 0
    if frage_ab is True:
        label, product = r"A \cdot B", mat_mul(A, B)
    elif frage_ab is False:
        label, product = r"B \cdot A", mat_mul(B, A)

    einleitung = (
        f"Gegeben sind $$ A = {matrix_to_latex(A)} \\quad \\text{{und}} \\quad "
        f"B = {matrix_to_latex(B)}. $$"
    )
    frage2, antwort2 = _product_question(label, product)
    fragen = [
        r"Geben Sie an, welche der Produkte $ A \cdot B $ und $ B \cdot A $ definiert sind.",
        frage2,
    ]
    antworten = [mc(_DEF_OPTIONS, korrekt), antwort2]
    return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)


class MatrizenmultiplikationGenerator(TaskGenerator):
    generator_key = "lineare_algebra.matrizenrechnung.matrizenmultiplikation"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        seen: set[tuple] = set()

        for index in range(count):
            kind = _KINDS[index % len(_KINDS)]
            # bei quadratischen Matrizen jede zweite Aufgabe mit Potenz statt Produkt
            runde = index // len(_KINDS)
            potenz = kind == "square" and runde % 2 == 0
            # Namen A, B abwechselnd vertauschen: mal ist A·B, mal B·A das definierte Produkt
            tauschen = runde % 2 == 1
            for _ in range(500):
                task = _task(kind, rng, seen, potenz, tauschen)
                if task is not None:
                    tasks.append(task)
                    break
            else:
                raise ValueError(
                    "Konnte keine weitere Aufgabe fuer Matrizenmultiplikation erzeugen."
                )

        return tasks
