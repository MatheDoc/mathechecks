"""Inverse einer 2×2-Matrix (Check 3).

Aufgabentypen im Wechsel:
  - Inverse berechnen, ganzzahlige Inverse (det = ±1)
  - Inverse berechnen, Inverse mit abbrechenden Dezimalzahlen (det ∈ {±2, ±4, ±5, ±10})
  - Parameter t so bestimmen, dass B die Inverse von A ist (Nachweis über A·B = E)
"""

import random
from fractions import Fraction

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.lineare_algebra.matrizenrechnung.shared import (
    entry_questions, inverse_nxn, mat_mul, matrix_to_latex, numerical_exact,
    random_invertible,
)

_DEZIMAL_DETS = {2, -2, 4, -4, 5, -5, 10, -10}


def _inverse_fraction_2x2(a: list[list[int]]) -> list[list[Fraction]]:
    det = a[0][0] * a[1][1] - a[0][1] * a[1][0]
    return [[Fraction(a[1][1], det), Fraction(-a[0][1], det)],
            [Fraction(-a[1][0], det), Fraction(a[0][0], det)]]


def _var_matrix_latex(n: int) -> str:
    names = [chr(ord("a") + i) for i in range(n * n)]
    rows = []
    for i in range(n):
        rows.append(" & ".join(names[i * n:(i + 1) * n]))
    return r"\begin{pmatrix} " + r" \\ ".join(rows) + r" \end{pmatrix}"


def _inverse_task(A, inv) -> Task:
    fragen = [
        "Bestimmen Sie die inverse Matrix "
        f"$ A^{{-1}} = {_var_matrix_latex(2)} $."
    ]
    _, antworten = entry_questions(inv)
    return Task(
        einleitung=f"Gegeben ist die Matrix $$ A = {matrix_to_latex(A)}. $$",
        fragen=fragen,
        antworten=antworten,
    )


def _ganzzahlig(rng: random.Random, seen: set) -> Task | None:
    A = random_invertible(rng, 2, max_entry=9, steps_range=(4, 7), max_zeros=0)
    sig = ("int",) + tuple(tuple(r) for r in A)
    if sig in seen:
        return None
    seen.add(sig)
    return _inverse_task(A, inverse_nxn(A))


def _dezimal(rng: random.Random, seen: set) -> Task | None:
    A = [[rng.randint(-9, 9) for _ in range(2)] for _ in range(2)]
    if any(v == 0 for r in A for v in r):
        return None
    det = A[0][0] * A[1][1] - A[0][1] * A[1][0]
    if det not in _DEZIMAL_DETS:
        return None
    inv = _inverse_fraction_2x2(A)
    if any(abs(v) > 5 for r in inv for v in r):
        return None
    sig = ("dez",) + tuple(tuple(r) for r in A)
    if sig in seen:
        return None
    seen.add(sig)
    return _inverse_task(A, inv)


def _parameter(rng: random.Random, seen: set) -> Task | None:
    A = random_invertible(rng, 2, max_entry=9, steps_range=(4, 7), max_zeros=0)
    inv = inverse_nxn(A)
    i, j = rng.randrange(2), rng.randrange(2)
    wert = inv[i][j]
    form = rng.choice(["t", "2t", "t+c", "-t"])
    if form == "t":
        t, term = wert, "t"
    elif form == "-t":
        t, term = -wert, "-t"
    elif form == "2t":
        if wert % 2 != 0:
            return None
        t, term = wert // 2, "2t"
    else:
        c = rng.choice([1, 2, 3, -1, -2])
        t = wert - c
        term = f"t + {c}" if c > 0 else f"t - {-c}"
    sig = ("par", term, i, j) + tuple(tuple(r) for r in A)
    if sig in seen:
        return None
    seen.add(sig)

    B_latex_rows = []
    for r in range(2):
        cells = [term if (r, s) == (i, j) else str(inv[r][s]) for s in range(2)]
        B_latex_rows.append(" & ".join(cells))
    B_latex = r"\begin{pmatrix} " + r" \\ ".join(B_latex_rows) + r" \end{pmatrix}"

    # Kontrolle: Mit dem berechneten t ist A·B = E
    B_num = [row[:] for row in inv]
    assert mat_mul(A, B_num) == [[1, 0], [0, 1]]

    einleitung = (
        f"Gegeben sind die Matrizen "
        f"$$ A = {matrix_to_latex(A)}, \\quad B = {B_latex}. $$"
    )
    fragen = [r"Bestimmen Sie $ t $ so, dass $ B $ die Inverse von $ A $ ist."]
    antworten = [numerical_exact(t)]
    return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)


_TYPES = [_ganzzahlig, _dezimal, _parameter, _ganzzahlig, _dezimal]


class Inverse2x2Generator(TaskGenerator):
    generator_key = "lineare_algebra.matrizenrechnung.inverse_2x2"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        seen: set[tuple] = set()

        for index in range(count):
            builder = _TYPES[index % len(_TYPES)]
            for _ in range(2000):
                task = builder(rng, seen)
                if task is not None:
                    tasks.append(task)
                    break
            else:
                raise ValueError("Konnte keine weitere Aufgabe fuer Inverse 2x2 erzeugen.")

        return tasks
