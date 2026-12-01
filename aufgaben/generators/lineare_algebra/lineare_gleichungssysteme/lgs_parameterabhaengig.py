"""Check 5: Lösbarkeit eines LGS in Abhängigkeit von einem Parameter.

Erzeugt 3×3-LGS, in deren dritter Gleichung ein Parameter r im Koeffizienten von x₃
(und teils auf der rechten Seite) steht. Nach dem Gauß-Algorithmus lautet die letzte Zeile
c·(r − r₀)·x₃ = m·(r − r₀) + e₀:
  - e₀ ≠ 0: für r = r₀ keine Lösung,
  - e₀ = 0: für r = r₀ unendlich viele Lösungen,
  - für r ≠ r₀ jeweils genau eine Lösung.
Die Zeile mit dem Parameter steht immer unten, damit der Gauß-Algorithmus ohne Division
durch einen Term mit r auskommt.
"""

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc
from aufgaben.generators.base import TaskGenerator

_LOESUNGSARTEN = ["keine Lösung", "genau eine Lösung", "unendlich viele Lösungen"]


def _numerical_int(value: int) -> str:
    return f"{{1:NUMERICAL:={value}:0}}"


def _koeff_term(coeff: int, var: str, is_first: bool) -> str:
    if coeff == 0:
        return ""
    sign = "" if is_first and coeff > 0 else ("-" if coeff < 0 else "+")
    betrag = abs(coeff)
    return f"{sign}{'' if betrag == 1 else betrag}{var}"


def _linear_in_r(c: int, k: int) -> str:
    """c·r + k als LaTeX, z. B. 2r-3, -r, r+4, 5."""
    if c == 0:
        return str(k)
    if c < 0 < k:
        return f"{k}{_koeff_term(c, 'r', False)}"
    teil = _koeff_term(c, "r", True)
    if k > 0:
        teil += f"+{k}"
    elif k < 0:
        teil += f"-{-k}"
    return teil


def _gleichung(a: int, b: int, x3_term: str, rhs: str) -> str:
    """a·x₁ + b·x₂ + x3_term = rhs; x3_term trägt sein Vorzeichen selbst."""
    links = ""
    for coeff, var in ((a, "x_{1}"), (b, "x_{2}")):
        links += _koeff_term(coeff, var, links == "")
    if links == "" and x3_term.startswith("+"):
        x3_term = x3_term[1:]
    return links + x3_term + f"&={rhs}"


def _x3_term_konstant(coeff: int) -> str:
    return _koeff_term(coeff, "x_{3}", False)


def _x3_term_parameter(c: int, k: int) -> str:
    """(c·r + k)·x₃ mit Vorzeichen, Klammer nur bei zweigliedrigem Faktor."""
    if k == 0:
        return _koeff_term(c, "r\\,x_{3}", False)
    if c < 0 and k < 0:
        return f"-({_linear_in_r(-c, -k)})x_{{3}}"
    return f"+({_linear_in_r(c, k)})x_{{3}}"


class LgsParameterabhaengigGenerator(TaskGenerator):
    generator_key = "lineare_algebra.lineare_gleichungssysteme.lgs_parameterabhaengig"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        seen: set[tuple] = set()
        for i in range(count):
            fall = "keine" if i % 2 == 0 else "unendlich"
            for _ in range(2000):
                task = self._versuch(rng, seen, fall)
                if task is not None:
                    tasks.append(task)
                    break
            else:
                raise ValueError("Konnte keine weitere Aufgabe für parameterabhängige LGS erzeugen.")
        return tasks

    def _versuch(self, rng: random.Random, seen: set[tuple], fall: str) -> Task | None:
        # Zeilenstufenform
        p = rng.choice([1, 1, 2, -1])
        q = rng.randint(-3, 3)
        s = rng.choice([x for x in range(-3, 4) if x != 0])
        u = rng.choice([1, 1, 2, -1, -2])
        v = rng.choice([x for x in range(-3, 4) if x != 0])
        d1 = rng.randint(-6, 6)
        d2 = rng.randint(-6, 6)
        c = rng.choice([1, 1, -1, 2])
        r0 = rng.choice([x for x in range(-5, 6) if x != 0])
        m = rng.choice([0, 0, 1, -1, 2]) if fall == "unendlich" else rng.choice([0, 0, 1, -1])
        e0 = 0 if fall == "unendlich" else rng.choice([x for x in range(-6, 7) if x != 0])
        if fall == "unendlich" and m == 0:
            # rechte Seite ohne r: Lösung für r ≠ r0 hätte x3 = 0, erlaubt, aber selten wählen
            if rng.random() < 0.5:
                return None

        # Gauß rückgängig machen: II = R2 + α·R1, III = R3 + β·R1 + γ·R2
        alpha = rng.choice([-2, -1, 1, 2])
        beta = rng.choice([-1, 1, 2])
        gamma = rng.choice([-2, -1, 1, 2])

        row1 = (p, q, s, d1)
        row2 = (alpha * p, u + alpha * q, v + alpha * s, d2 + alpha * d1)
        a31 = beta * p
        a32 = beta * q + gamma * u
        # x3-Koeffizient: c·r + k3,  rechte Seite: m·r + k4
        k3 = -c * r0 + beta * s + gamma * v
        k4 = -m * r0 + e0 + beta * d1 + gamma * d2

        werte = list(row1) + list(row2) + [a31, a32, k3, k4]
        if any(abs(w) > 12 for w in werte):
            return None
        if row2[1] == 0 and row2[2] == 0:
            return None
        if a31 == 0 and a32 == 0:
            return None

        sig = (row1, row2, a31, a32, c, k3, m, k4)
        if sig in seen:
            return None
        seen.add(sig)

        r1 = rng.choice([x for x in range(-5, 6) if x != r0])

        zeilen = [
            _gleichung(p, q, _x3_term_konstant(s), str(d1)),
            _gleichung(row2[0], row2[1], _x3_term_konstant(row2[2]), str(row2[3])),
            _gleichung(a31, a32, _x3_term_parameter(c, k3), _linear_in_r(m, k4)),
        ]
        frage_lgs = "\\( \\begin{align}" + "\\\\".join(zeilen) + "\\\\ \\end{align} \\)"

        art_r0 = 0 if fall == "keine" else 2
        return Task(
            einleitung=(
                "Gegeben ist das folgende lineare Gleichungssystem mit dem Parameter $r \\in \\mathbb{R}$: "
                + frage_lgs
            ),
            fragen=[
                "Bestimmen Sie den Wert von $r$, für den das LGS nicht eindeutig lösbar ist.",
                "Geben Sie an, wie viele Lösungen das LGS für diesen Wert von $r$ besitzt.",
                f"Geben Sie an, wie viele Lösungen das LGS für $r={r1}$ besitzt.",
            ],
            antworten=[
                _numerical_int(r0),
                mc(_LOESUNGSARTEN, correct_index=art_r0),
                mc(_LOESUNGSARTEN, correct_index=1),
            ],
        )
