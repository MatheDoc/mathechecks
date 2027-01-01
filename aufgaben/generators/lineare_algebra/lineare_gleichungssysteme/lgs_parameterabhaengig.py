"""Check 5: Lösbarkeit eines LGS in Abhängigkeit von einem Parameter.

Erzeugt 3×3-LGS mit einem Parameter r in einer Gleichung (Koeffizient von x₃ und/oder
rechte Seite). Nach dem Gauß-Algorithmus lautet die letzte Zeile a(r)·x₃ = b(r).
Varianten (`fall`):
  - keine:       a = c·(r − r₀), b(r₀) ≠ 0  → für r = r₀ keine Lösung
  - unendlich:   a = c·(r − r₀), b(r₀) = 0  → für r = r₀ unendlich viele Lösungen
  - rechts:      a = 0, b = m·(r − r₀)      → nur für r = r₀ lösbar (unendlich viele)
  - quadratisch: a = (r − r₀)(r − r₁), b = m·(r − r₀)
                 → r₀ unendlich viele, r₁ keine Lösung
Sonst jeweils genau eine Lösung. Die Gleichung mit r steht meist unten, teils weiter oben;
da r nur in der x₃-Spalte und rechts vorkommt, braucht der Gauß-Algorithmus nie eine
Division durch einen Term mit r.
"""

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc
from aufgaben.generators.base import TaskGenerator

_LOESUNGSARTEN = ["keine Lösung", "genau eine Lösung", "unendlich viele Lösungen"]
_FAELLE = ["keine", "unendlich", "keine", "unendlich", "rechts", "quadratisch"]


def _numerical_int(value: int) -> str:
    return f"{{1:NUMERICAL:={value}:0}}"


def _r_feld(value: int) -> str:
    return f"$r=$ {_numerical_int(value)}"


def _koeff_term(coeff: int, var: str, is_first: bool) -> str:
    if coeff == 0:
        return ""
    sign = "" if is_first and coeff > 0 else ("-" if coeff < 0 else "+")
    betrag = abs(coeff)
    return f"{sign}{'' if betrag == 1 else betrag}{var}"


def _poly_r(koeffs: list[int]) -> str:
    """Polynom in r als LaTeX, Koeffizienten absteigend, z. B. [1, -3, 2] → r^{2}-3r+2."""
    grad = len(koeffs) - 1
    teile = ""
    for i, k in enumerate(koeffs):
        e = grad - i
        if k == 0:
            continue
        var = "" if e == 0 else ("r" if e == 1 else f"r^{{{e}}}")
        if var == "":
            teile += (f"{k}" if teile == "" else (f"+{k}" if k > 0 else f"-{-k}"))
        else:
            teile += _koeff_term(k, var, teile == "")
    return teile or "0"


def _linear_in_r(c: int, k: int) -> str:
    """c·r + k als LaTeX, z. B. 2r-3, -r, r+4, 5; positive Konstante vor negativem r-Term."""
    if c < 0 < k:
        return f"{k}{_koeff_term(c, 'r', False)}"
    return _poly_r([c, k])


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


def _x3_term_parameter(koeffs: list[int]) -> str:
    """(Polynom in r)·x₃ mit Vorzeichen; Klammer nur bei mehrgliedrigem Faktor."""
    nicht_null = [k for k in koeffs if k != 0]
    if len(nicht_null) == 1 and koeffs[-1] == 0 and len(koeffs) == 2:
        return _koeff_term(koeffs[0], "r\\,x_{3}", False)
    if koeffs[0] < 0 and all(k <= 0 for k in koeffs):
        return f"-({_poly_r([-k for k in koeffs])})\\,x_{{3}}"
    faktor = _linear_in_r(*koeffs) if len(koeffs) == 2 else _poly_r(koeffs)
    return f"+({faktor})\\,x_{{3}}"


class LgsParameterabhaengigGenerator(TaskGenerator):
    generator_key = "lineare_algebra.lineare_gleichungssysteme.lgs_parameterabhaengig"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        seen: set[tuple] = set()
        for i in range(count):
            fall = _FAELLE[i % len(_FAELLE)]
            for _ in range(5000):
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
        r0 = rng.choice([x for x in range(-5, 6) if x != 0])

        # letzte Zeile der Stufenform: a(r)·x3 = b(r), a als Polynom (absteigend), b = m·r + e
        if fall == "quadratisch":
            r1 = rng.choice([x for x in range(-4, 5) if x not in (0, r0)])
            a = [1, -(r0 + r1), r0 * r1]
            m = rng.choice([1, -1, 2])
            e = -m * r0
        elif fall == "rechts":
            a = [0, 0]
            m = rng.choice([1, -1, 2, -2])
            e = -m * r0
        else:
            c = rng.choice([1, 1, -1, 2])
            a = [c, -c * r0]
            if fall == "unendlich":
                m = rng.choice([0, 1, -1, 2])
                if m == 0 and rng.random() < 0.5:
                    return None  # rechte Seite ohne r (x3 = 0 für r ≠ r0) seltener
                e = -m * r0
            else:
                m = rng.choice([0, 0, 1, -1])
                e = -m * r0 + rng.choice([x for x in range(-6, 7) if x != 0])

        # Gauß rückgängig machen: II = R2 + α·R1, III = R3 + β·R1 + γ·R2
        alpha = rng.choice([-2, -1, 1, 2])
        beta = rng.choice([-1, 1, 2])
        gamma = rng.choice([-2, -1, 1, 2])

        row1 = (p, q, s, d1)
        row2 = (alpha * p, u + alpha * q, v + alpha * s, d2 + alpha * d1)
        a31 = beta * p
        a32 = beta * q + gamma * u
        k3 = a[-1] + beta * s + gamma * v
        x3_koeffs = a[:-1] + [k3]
        k4 = e + beta * d1 + gamma * d2

        werte = list(row1) + list(row2) + [a31, a32, k3, k4]
        if any(abs(w) > 12 for w in werte):
            return None
        if row2[1] == 0 and row2[2] == 0:
            return None
        if a31 == 0 and a32 == 0:
            return None
        if fall == "rechts" and k3 == 0:
            return None
        if fall == "quadratisch" and abs(k3) > 9:
            return None

        sig = (row1, row2, a31, a32, tuple(x3_koeffs), m, k4)
        if sig in seen:
            return None
        seen.add(sig)

        if fall == "rechts":
            x3_param = _x3_term_konstant(k3)
        else:
            x3_param = _x3_term_parameter(x3_koeffs)
        zeilen = [
            _gleichung(p, q, _x3_term_konstant(s), str(d1)),
            _gleichung(row2[0], row2[1], _x3_term_konstant(row2[2]), str(row2[3])),
            _gleichung(a31, a32, x3_param, _linear_in_r(m, k4)),
        ]
        # Gleichung mit r meist unten, sonst oben oder in der Mitte
        pos = rng.choice([2, 2, 2, 1, 0])
        zeilen.insert(pos, zeilen.pop())
        frage_lgs = "$$ \\begin{aligned}" + "\\\\".join(zeilen) + "\\end{aligned} $$"
        einleitung = "Gegeben ist das LGS mit dem Parameter $r \\in \\mathbb{R}$: " + frage_lgs

        if fall == "quadratisch":
            r_test = rng.choice([x for x in range(-5, 6) if x not in (r0, r1)])
            fragen = [
                "Bestimme den Wert von $r$, für den das LGS keine Lösung hat.",
                "Bestimme den Wert von $r$, für den das LGS unendlich viele Lösungen hat.",
                f"Gib an, wie viele Lösungen das LGS für $r={r_test}$ hat.",
            ]
            antworten = [_r_feld(r1), _r_feld(r0), mc(_LOESUNGSARTEN, correct_index=1)]
        elif fall == "rechts":
            r_test = rng.choice([x for x in range(-5, 6) if x != r0])
            fragen = [
                "Bestimme den Wert von $r$, für den das LGS lösbar ist.",
                "Gib an, wie viele Lösungen das LGS für diesen Wert von $r$ hat.",
                f"Gib an, wie viele Lösungen das LGS für $r={r_test}$ hat.",
            ]
            antworten = [_r_feld(r0), mc(_LOESUNGSARTEN, correct_index=2), mc(_LOESUNGSARTEN, correct_index=0)]
        else:
            r_test = rng.choice([x for x in range(-5, 6) if x != r0])
            fragen = [
                "Bestimme den Wert von $r$, für den das LGS nicht eindeutig lösbar ist.",
                "Gib an, wie viele Lösungen das LGS für diesen Wert von $r$ hat.",
                f"Gib an, wie viele Lösungen das LGS für $r={r_test}$ hat.",
            ]
            art_r0 = 0 if fall == "keine" else 2
            antworten = [_r_feld(r0), mc(_LOESUNGSARTEN, correct_index=art_r0), mc(_LOESUNGSARTEN, correct_index=1)]

        return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)
