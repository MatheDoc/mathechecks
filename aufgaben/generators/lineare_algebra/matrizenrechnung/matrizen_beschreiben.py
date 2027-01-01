"""Matrizen beschreiben (Check 1).

Aufgabentypen im Wechsel:
  - Ablesen: Dimension m × n, zwei Einträge a_ij, a_ji (Zeile/Spalte nicht verwechseln) und ein dritter
    Eintrag an anderer Stelle, bei nicht quadratischen Matrizen außerhalb des quadratischen Teils
  - Bildungsvorschrift: Matrix aus a_ij = f(i, j) aufstellen (zwei von drei Aufgaben)
"""

import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.lineare_algebra.matrizenrechnung.shared import (
    matrix_antwort, matrix_to_latex, numerical_int, random_matrix,
)

_DIMENSIONEN_BV = [(2, 2), (2, 3), (3, 2), (3, 3)]
_DIMENSIONEN_LESEN = [(2, 3), (3, 2), (3, 4), (4, 3), (2, 4), (4, 2), (3, 3)]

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
    rows, cols = rng.choice(_DIMENSIONEN_BV)
    vorschrift_latex, func = rng.choice(_VORSCHRIFTEN)
    # 2 × 3 mit 2i − j ist das Musterbeispiel des Checks.
    if (rows, cols) == (2, 3) and vorschrift_latex == r"a_{ij} = 2i - j":
        return None
    sig = ("bv", rows, cols, vorschrift_latex)
    if sig in seen:
        return None
    seen.add(sig)
    A = [[func(i + 1, j + 1) for j in range(cols)] for i in range(rows)]
    einleitung = (
        f"Die Matrix $ A = (a_{{ij}}) $ ist eine $ {rows} \\times {cols} $-Matrix mit "
        f"$$ {vorschrift_latex}. $$"
    )
    fragen = ["Bestimme die Matrix $ A $."]
    antworten = [matrix_antwort("A", A)]
    return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)


def _lesen_task(rng: random.Random, seen: set) -> Task | None:
    rows, cols = rng.choice(_DIMENSIONEN_LESEN)
    A = random_matrix(rng, rows, cols)
    # Position (i, j) mit i ≠ j, deren Spiegelposition (j, i) existiert und einen anderen Wert hat,
    # damit ein Vertauschen von Zeile und Spalte auffällt.
    kandidaten = [(i, j) for i in range(rows) for j in range(cols)
                  if i != j and j < rows and i < cols and A[i][j] != A[j][i]]
    if not kandidaten:
        return None
    i, j = rng.choice(kandidaten)
    sig = ("lesen",) + tuple(map(tuple, A))
    if sig in seen:
        return None
    seen.add(sig)

    # Dritter Eintrag: eigener Zufallsgenerator (aus der Matrix), damit der übrige Pool unverändert bleibt.
    rng3 = random.Random(repr(A))
    rest = [(r, c) for r in range(rows) for c in range(cols) if (r, c) not in ((i, j), (j, i))]
    aussen = [(r, c) for r, c in rest if r >= cols or c >= rows]
    r3, c3 = rng3.choice(aussen or rest)

    einleitung = f"Gegeben ist die Matrix $$ A = {matrix_to_latex(A)}. $$"
    fragen = [
        r"$ A $ ist eine $ m \times n $-Matrix. Gib $ m $ und $ n $ an.",
        f"Gib die Einträge $ a_{{{i + 1}{j + 1}}} $, $ a_{{{j + 1}{i + 1}}} $ und $ a_{{{r3 + 1}{c3 + 1}}} $ an.",
    ]
    antworten = [
        f"\\( m= \\){numerical_int(rows)}\\( n= \\){numerical_int(cols)}",
        f"\\( a_{{{i + 1}{j + 1}}}= \\){numerical_int(A[i][j])}"
        f"\\( a_{{{j + 1}{i + 1}}}= \\){numerical_int(A[j][i])}"
        f"\\( a_{{{r3 + 1}{c3 + 1}}}= \\){numerical_int(A[r3][c3])}",
    ]
    return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)


class MatrizenBeschreibenGenerator(TaskGenerator):
    generator_key = "lineare_algebra.matrizenrechnung.matrizen_beschreiben"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        seen: set[tuple] = set()

        for index in range(count):
            builder = _lesen_task if index % 3 == 0 else _bildungsvorschrift_task
            for _ in range(500):
                task = builder(rng, seen)
                if task is not None:
                    tasks.append(task)
                    break
            else:
                raise ValueError("Konnte keine weitere Aufgabe fuer Matrizen beschreiben erzeugen.")

        return tasks
