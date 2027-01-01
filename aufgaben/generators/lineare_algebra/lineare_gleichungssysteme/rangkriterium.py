import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc
from aufgaben.generators.base import TaskGenerator


def _numerical_int(value: int) -> str:
    return f"{{1:NUMERICAL:={value}:0}}"


def _random_non_zero_int(rng: random.Random) -> int:
    value = 0
    while value == 0:
        value = rng.randint(-9, 9)
    return value


def _build_case_sequence(count: int, rng: random.Random) -> list[str]:
    cases = ["keine_loesung", "eine_loesung", "unendlich_viele_loesungen"]
    base = count // len(cases)
    rest = count % len(cases)

    sequence: list[str] = []
    for index, case in enumerate(cases):
        amount = base + (1 if index < rest else 0)
        sequence.extend([case] * amount)

    rng.shuffle(sequence)
    return sequence


def _shape_candidates(case: str) -> list[tuple[int, int, int]]:
    """Moegliche (Zeilen, Spalten, Rang A); hoechstens eine Nullzeile, Rang A >= 1."""
    candidates: list[tuple[int, int, int]] = []
    for rows in range(2, 5):
        for cols in range(2, 5):
            for rank_a in range(1, min(rows, cols) + 1):
                zero_rows = rows - rank_a - (1 if case == "keine_loesung" else 0)
                if zero_rows < 0 or zero_rows > 1 or (zero_rows == 1 and rows > 3):
                    continue
                if case == "eine_loesung":
                    valid = rank_a == cols
                elif case == "unendlich_viele_loesungen":
                    valid = rank_a < cols
                else:
                    valid = True
                if valid:
                    candidates.append((rows, cols, rank_a))
    return candidates


def _sample_shape(case: str, rng: random.Random) -> tuple[int, int, int]:
    candidates = _shape_candidates(case)
    # Erst Dimension gleichverteilt waehlen, damit nicht eine Dimension dominiert.
    dimensions = sorted({(rows, cols) for rows, cols, _ in candidates})
    rows, cols = rng.choice(dimensions)
    return rng.choice([shape for shape in candidates if shape[:2] == (rows, cols)])


def _sample_pivot_columns(cols: int, rank_a: int, rng: random.Random) -> list[int]:
    if rank_a == cols:
        return list(range(cols))
    # Erste Spalte ist immer Pivotspalte, damit keine Nullspalte am Anfang entsteht.
    return [0] + sorted(rng.sample(range(1, cols), k=rank_a - 1))


def _random_entry(rng: random.Random, zero_probability: float) -> int:
    if rng.random() < zero_probability:
        return 0
    return _random_non_zero_int(rng)


def _build_echelon_augmented_matrix(
    rows: int,
    cols: int,
    rank_a: int,
    case: str,
    rng: random.Random,
) -> list[list[int]]:
    matrix: list[list[int]] = []
    pivot_columns = _sample_pivot_columns(cols=cols, rank_a=rank_a, rng=rng)

    for pivot_col in pivot_columns:
        row = [0] * (cols + 1)
        row[pivot_col] = _random_non_zero_int(rng)
        for col in range(pivot_col + 1, cols + 1):
            row[col] = _random_entry(rng, zero_probability=0.08)
        matrix.append(row)

    remaining_rows = rows - len(matrix)

    if case == "keine_loesung":
        inconsistent_row = [0] * (cols + 1)
        inconsistent_row[-1] = _random_non_zero_int(rng)
        matrix.append(inconsistent_row)
        remaining_rows -= 1

    for _ in range(remaining_rows):
        matrix.append([0] * (cols + 1))

    return matrix


def _matrix_latex(matrix: list[list[int]], cols: int) -> str:
    col_spec = "c" * cols + "|c"
    row_texts = [" & ".join(str(value) for value in row) for row in matrix]
    rows_latex = r"\\".join(row_texts)
    return (
        r" \left(\begin{array}{"
        + col_spec
        + "}"
        + rows_latex
        + r"\end{array}\right) $$"
    )


def _solution_type_index(case: str) -> int:
    if case == "keine_loesung":
        return 0
    if case == "eine_loesung":
        return 1
    return 2


class LgsRangkriteriumGenerator(TaskGenerator):
    generator_key = "lineare_algebra.lineare_gleichungssysteme.rangkriterium"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        seen_signatures: set[tuple[tuple[int, ...], ...]] = set()

        case_sequence = _build_case_sequence(count=count, rng=rng)

        for case in case_sequence:
            for _ in range(300):
                rows, cols, rank_a = _sample_shape(case=case, rng=rng)
                matrix = _build_echelon_augmented_matrix(
                    rows=rows,
                    cols=cols,
                    rank_a=rank_a,
                    case=case,
                    rng=rng,
                )

                signature = tuple(tuple(row) for row in matrix)
                if signature in seen_signatures:
                    continue
                seen_signatures.add(signature)

                rank_augmented = rank_a + 1 if case == "keine_loesung" else rank_a
                solution_answer = mc(
                    ["keine Lösung", "genau eine Lösung", "unendlich viele Lösungen"],
                    correct_index=_solution_type_index(case),
                )

                tasks.append(
                    Task(
                        einleitung=(
                            "Gegeben ist ein LGS in Zeilenstufenform durch seine "
                            r"erweiterte Koeffizientenmatrix $$(A\mid y)="
                            + _matrix_latex(matrix=matrix, cols=cols)
                        ),
                        fragen=[
                            "Bestimme den Rang von $A$.",
                            r"Bestimme den Rang von $(A\mid y)$.",
                            "Bestimme $n$ (Anzahl der Unbekannten).",
                            "Gib an, wie viele Lösungen das LGS hat.",
                        ],
                        antworten=[
                            _numerical_int(rank_a),
                            _numerical_int(rank_augmented),
                            _numerical_int(cols),
                            solution_answer,
                        ],
                    )
                )
                break
            else:
                raise ValueError("Konnte keine weitere passende Matrix fuer das Rangkriterium erzeugen.")

        return tasks
