import random
from fractions import Fraction

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.lineare_algebra.matrizenrechnung.shared import (
    entry_questions, mat_add, mat_sub, mat_mul, matrix_to_latex, random_matrix,
)


def _random_invertible_2x2(rng: random.Random) -> list[list[int]]:
    for _ in range(200):
        a = [[1, 0], [0, 1]]
        for _ in range(rng.randint(3, 6)):
            k = rng.choice([-2, -1, 1, 2])
            if rng.random() < 0.5:
                a[1][0] += k * a[0][0]
                a[1][1] += k * a[0][1]
            else:
                a[0][0] += k * a[1][0]
                a[0][1] += k * a[1][1]
        if rng.random() < 0.5:
            a[0] = [-x for x in a[0]]
        if all(abs(a[i][j]) <= 9 for i in range(2) for j in range(2)):
            if not (a[0][0] == a[1][1] and a[0][1] == 0 and a[1][0] == 0):
                return a
    return [[1, 1], [0, 1]]


def _inverse_2x2_det1(a: list[list[int]]) -> list[list[int]]:
    det = a[0][0] * a[1][1] - a[0][1] * a[1][0]
    return [[det * a[1][1], -det * a[0][1]],
            [-det * a[1][0], det * a[0][0]]]


# ---------------------------------------------------------------------------
#  Gleichungstypen
#  Jeder Typ liefert: (eq_latex, solution_latex, given_matrices_dict, X)
#  given_matrices_dict: {"A": matrix, "B": matrix, ...}
# ---------------------------------------------------------------------------

def _type_ax_eq_b(rng, A, A_inv, X):
    """A · X = B  =>  X = A⁻¹ · B"""
    B = mat_mul(A, X)
    return (r"A \cdot X = B",
            r"A^{-1} \cdot B",
            {"A": A, "B": B})


def _type_xa_eq_b(rng, A, A_inv, X):
    """X · A = B  =>  X = B · A⁻¹"""
    B = mat_mul(X, A)
    return (r"X \cdot A = B",
            r"B \cdot A^{-1}",
            {"A": A, "B": B})


def _type_ax_plus_b_eq_c(rng, A, A_inv, X):
    """A · X + B = C  =>  X = A⁻¹ · (C − B)"""
    B = random_matrix(rng, 2, 2, low=-5, high=5)
    AX = mat_mul(A, X)
    C = mat_add(AX, B)
    return (r"A \cdot X + B = C",
            r"A^{-1} \cdot (C - B)",
            {"A": A, "B": B, "C": C})


def _type_xa_plus_b_eq_c(rng, A, A_inv, X):
    """X · A + B = C  =>  X = (C − B) · A⁻¹"""
    B = random_matrix(rng, 2, 2, low=-5, high=5)
    XA = mat_mul(X, A)
    C = mat_add(XA, B)
    return (r"X \cdot A + B = C",
            r"(C - B) \cdot A^{-1}",
            {"A": A, "B": B, "C": C})


def _type_a_eq_b_minus_cx(rng, A, A_inv, X):
    """A = B − C · X  =>  X = C⁻¹ · (B − A)"""
    # Here C is the invertible matrix
    C = A
    B = mat_add(random_matrix(rng, 2, 2, low=-5, high=5),
                mat_mul(C, X))
    # verify: B - C·X should give our "A" matrix
    A_given = mat_sub(B, mat_mul(C, X))
    return (r"A = B - C \cdot X",
            r"C^{-1} \cdot (B - A)",
            {"A": A_given, "B": B, "C": C})


def _type_a_eq_b_minus_xc(rng, A, A_inv, X):
    """A = B − X · C  =>  X = (B − A) · C⁻¹"""
    C = A
    B = mat_add(random_matrix(rng, 2, 2, low=-5, high=5),
                mat_mul(X, C))
    A_given = mat_sub(B, mat_mul(X, C))
    return (r"A = B - X \cdot C",
            r"(B - A) \cdot C^{-1}",
            {"A": A_given, "B": B, "C": C})


def _type_a_bplusx_eq_c(rng, A, A_inv, X):
    """A · (B + X) = C  =>  X = A⁻¹ · C − B"""
    B = random_matrix(rng, 2, 2, low=-4, high=4)
    BplusX = mat_add(B, X)
    C = mat_mul(A, BplusX)
    return (r"A \cdot (B + X) = C",
            r"A^{-1} \cdot C - B",
            {"A": A, "B": B, "C": C})


def _type_xplusb_a_eq_c(rng, A, A_inv, X):
    """(X + B) · A = C  =>  X = C · A⁻¹ − B"""
    B = random_matrix(rng, 2, 2, low=-4, high=4)
    XplusB = mat_add(X, B)
    C = mat_mul(XplusB, A)
    return (r"(X + B) \cdot A = C",
            r"C \cdot A^{-1} - B",
            {"A": A, "B": B, "C": C})


def _type_ax_plus_x_eq_b(rng, A, A_inv, X):
    """A · X + X = B  =>  (A + E) · X = B  =>  X = (A + E)⁻¹ · B

    Die invertierbare Matrix wird als A + E vorgegeben, A selbst ist dann M − E.
    """
    M = A
    A_given = [[M[i][j] - (1 if i == j else 0) for j in range(2)] for i in range(2)]
    B = mat_mul(M, X)
    return (r"A \cdot X + X = B",
            r"(A + E)^{-1} \cdot B",
            {"A": A_given, "B": B})


_EQUATION_TYPES = [
    _type_ax_eq_b,
    _type_xa_eq_b,
    _type_ax_plus_b_eq_c,
    _type_xa_plus_b_eq_c,
    _type_a_eq_b_minus_cx,
    _type_a_eq_b_minus_xc,
    _type_a_bplusx_eq_c,
    _type_xplusb_a_eq_c,
    _type_ax_plus_x_eq_b,
]


# Typische Fehler je Gleichungstyp; nur Matrizen, die in der Gleichung vorkommen.
_DISTRAKTOREN = {
    r"A \cdot X = B": [
        r"B \cdot A^{-1}", r"B^{-1} \cdot A", r"A \cdot B"],
    r"X \cdot A = B": [
        r"A^{-1} \cdot B", r"A \cdot B^{-1}", r"B \cdot A"],
    r"A \cdot X + B = C": [
        r"(C - B) \cdot A^{-1}", r"A^{-1} \cdot (C + B)", r"A^{-1} \cdot C - B"],
    r"X \cdot A + B = C": [
        r"A^{-1} \cdot (C - B)", r"(C + B) \cdot A^{-1}", r"C \cdot A^{-1} - B"],
    r"A = B - C \cdot X": [
        r"(B - A) \cdot C^{-1}", r"C^{-1} \cdot (A - B)", r"C^{-1} \cdot B - A"],
    r"A = B - X \cdot C": [
        r"C^{-1} \cdot (B - A)", r"(A - B) \cdot C^{-1}", r"B \cdot C^{-1} - A"],
    r"A \cdot (B + X) = C": [
        r"A^{-1} \cdot (C - B)", r"C \cdot A^{-1} - B", r"A^{-1} \cdot C + B"],
    r"(X + B) \cdot A = C": [
        r"(C - B) \cdot A^{-1}", r"A^{-1} \cdot C - B", r"C \cdot A^{-1} + B"],
    r"A \cdot X + X = B": [
        r"B \cdot (A + E)^{-1}", r"(A - E)^{-1} \cdot B", r"A^{-1} \cdot B - E"],
}


class _M:
    """Minimale 2×2-Matrix mit exakten Brüchen, um Lösungsterme auszuwerten."""

    def __init__(self, rows):
        self.r = [[Fraction(v) for v in row] for row in rows]

    def __add__(self, o):
        return _M([[self.r[i][j] + o.r[i][j] for j in range(2)] for i in range(2)])

    def __sub__(self, o):
        return _M([[self.r[i][j] - o.r[i][j] for j in range(2)] for i in range(2)])

    def __mul__(self, o):
        return _M([[sum(self.r[i][k] * o.r[k][j] for k in range(2)) for j in range(2)] for i in range(2)])

    def inv(self):
        (a, b), (c, d) = self.r
        det = a * d - b * c
        if det == 0:
            raise ZeroDivisionError
        return _M([[d / det, -b / det], [-c / det, a / det]])

    def __eq__(self, o):
        return isinstance(o, _M) and self.r == o.r


def _evaluate(term_latex: str, given: dict) -> "_M | None":
    expr = term_latex.replace(r"\cdot", "*").replace("^{-1}", ".inv()")
    env = {name: _M(m) for name, m in given.items()}
    env["E"] = _M([[1, 0], [0, 1]])
    try:
        return eval(expr, {"__builtins__": {}}, env)
    except ZeroDivisionError:
        return None


def _build_distractors(eq_latex: str, correct: str) -> list[str]:
    """Drei typische Fehllösungen zur Gleichung."""
    distractors = _DISTRAKTOREN[eq_latex]
    assert correct not in distractors and len(distractors) == 3
    return list(distractors)


class MatrizengleichungenGenerator(TaskGenerator):
    generator_key = "lineare_algebra.matrizenrechnung.matrizengleichungen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        seen: set[tuple] = set()

        for index in range(count):
            for _ in range(300):
                A = _random_invertible_2x2(rng)
                A_inv = _inverse_2x2_det1(A)
                X = random_matrix(rng, 2, 2, low=-5, high=5)

                eq_func = _EQUATION_TYPES[index % len(_EQUATION_TYPES)]
                eq_latex, solution_latex, given = eq_func(rng, A, A_inv, X)

                # Check that all matrix entries stay reasonable
                all_entries = [v for mat in given.values()
                               for row in mat for v in row]
                if any(abs(v) > 30 for v in all_entries):
                    continue

                sig = (eq_latex,
                       tuple(tuple(r) for r in given.get("A", [[]])),
                       tuple(tuple(r) for r in given.get("B", [[]])),
                       tuple(tuple(r) for r in given.get("C", [[]])))
                if sig in seen:
                    continue
                seen.add(sig)

                # Build einleitung
                given_parts = ", \\quad ".join(
                    f"{name} = {matrix_to_latex(mat)}"
                    for name, mat in sorted(given.items())
                )
                einleitung = (
                    f"Gegeben sind die Matrizen $$ {given_parts} $$ "
                    f"und die Matrizengleichung $ {eq_latex} $."
                )

                # Frage 1: MC for solution form
                distractors = _build_distractors(eq_latex, solution_latex)
                # Lösungsterm muss X liefern, kein Distraktor darf zufällig X liefern
                if _evaluate(solution_latex, given) != _M(X):
                    raise AssertionError(f"Lösungsterm passt nicht: {eq_latex}")
                if any(_evaluate(d, given) == _M(X) for d in distractors):
                    continue
                options = distractors + [solution_latex]
                rng.shuffle(options)
                correct_idx = options.index(solution_latex)
                mc_options_formatted = [f"$ X = {o} $" for o in options]
                mc_answer = mc(mc_options_formatted, correct_idx)

                # Frage 2: Matrix entries
                entry_fragen, entry_antworten = entry_questions(
                    X,
                    question_template="Bestimmen Sie $ X = {matrix} $.",
                )

                fragen = [
                    "Lösen Sie die Gleichung nach $ X $ auf.",
                    entry_fragen[0],
                ]
                antworten = [
                    mc_answer,
                    entry_antworten[0],
                ]

                tasks.append(Task(
                    einleitung=einleitung,
                    fragen=fragen,
                    antworten=antworten,
                ))
                break
            else:
                raise ValueError(
                    "Konnte keine weitere Aufgabe fuer Matrizengleichungen erzeugen."
                )

        return tasks
