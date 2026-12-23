"""Generatoren 05–06 – Nullstellen.

05  Normalform ax²+bx+c mit a ≠ 1: pq-Formel (zwei, eine, keine Nullstelle; oft nicht ganzzahlig)
06  ohne pq-Formel: faktorisierte Form, Scheitelpunktform, ax²+bx, ax²+c; dazu Wahl des schnellsten Wegs

Antwort: zwei Felder x₁, x₂ als Gruppe mit einem „existiert nicht“-Häkchen.
"""

from __future__ import annotations

import math
import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import (
    eingabe_gruppe,
    mc,
    numerical_opt_analysis,
    numerical_opt_none,
)
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.quadratische_funktionen.shared import (
    A_POOL,
    coeff_latex,
    const_latex,
    display_eq,
    ff_latex,
    fmt,
    ist_glatt,
    nf_latex,
    nullstellen,
    spf_latex,
    zyklus,
)

HINWEIS = (
    "Gib die Nullstellen in aufsteigender Reihenfolge an. "
    "Bei nur einer Nullstelle: beide Felder füllen."
)


def ns_antwort(loesungen: list[float]) -> str:
    """Zwei Felder x₁, x₂ (doppelte Lösung zweimal, keine Lösung: „existiert nicht“)."""
    if not loesungen:
        f1 = f2 = numerical_opt_none()
    else:
        lo, hi = loesungen[0], loesungen[-1]
        f1, f2 = numerical_opt_analysis(lo), numerical_opt_analysis(hi)
    return eingabe_gruppe(f"$ x_1 = ${f1}$ \\quad x_2 = ${f2}")


def _halb(rng: random.Random, lo: int, hi: int, anteil_halb: float = 0.4) -> float:
    v = rng.randint(lo, hi)
    if rng.random() < anteil_halb:
        v += 0.5
    return float(v)


# ===================================================================
# Check 05 – pq-Formel
# ===================================================================

_A_PQ = [a for a in A_POOL if a != 1]  # -1 bleibt (Teilen durch -1 üben)


class NullstellenPqFormelGenerator(TaskGenerator):
    """Normalform mit a ≠ 1; Nullstellen häufig nicht ganzzahlig."""

    generator_key = "analysis.quadratische_funktionen.nullstellen_pq_formel"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set = set()
        faelle = zyklus(rng, ["glatt"] * 6 + ["wurzel"] * 8 + ["eine"] * 3 + ["keine"] * 3, count)

        for fall in faelle:
            while True:
                a = rng.choice(_A_PQ)
                if fall == "glatt":
                    x1 = _halb(rng, -6, 5)
                    x2 = _halb(rng, -6, 5)
                    if x1 == x2 or (x1 == int(x1) and x2 == int(x2) and rng.random() < 0.5):
                        continue
                    p, q = -(x1 + x2), x1 * x2
                elif fall == "wurzel":
                    p = float(rng.randint(-8, 8))
                    q = float(rng.randint(-12, 6))
                    D = (p / 2) ** 2 - q
                    if D <= 0 or ist_glatt(math.sqrt(D), 2):
                        continue
                elif fall == "eine":
                    x0 = _halb(rng, -5, 4)
                    p, q = -2 * x0, x0 * x0
                else:
                    p = float(rng.randint(-6, 6))
                    q = (p / 2) ** 2 + rng.choice([0.5, 1, 2, 3, 5])
                b, c = a * p, a * q
                if not (ist_glatt(b) and ist_glatt(c)) or abs(b) > 40 or abs(c) > 60 or b == 0 or c == 0:
                    continue
                key = (a, b, c)
                if key in used:
                    continue
                used.add(key)
                break

            eq = nf_latex(a, b, c)
            tasks.append(Task(
                einleitung=f"Gegeben ist die quadratische Funktion $ f $ mit{display_eq(eq)}",
                fragen=[f"Berechne die Nullstellen von $ f $ mit der pq-Formel. Runde, wenn nötig, auf zwei Nachkommastellen. {HINWEIS}"],
                antworten=[ns_antwort(nullstellen(a, b, c))],
            ))

        return tasks


# ===================================================================
# Check 06 – Nullstellen ohne pq-Formel
# ===================================================================

def _ohne_pq_funktion(rng: random.Random, art: str) -> tuple[str, list[float]] | None:
    """Liefert (Gleichung, Nullstellen) für eine Art."""
    a = rng.choice(A_POOL)
    if art == "ff":
        x1 = _halb(rng, -6, 6, 0.25)
        x2 = _halb(rng, -6, 6, 0.25)
        if x1 == x2:
            return None
        return ff_latex(a, x1, x2), sorted([x1, x2])
    if art == "ff_linear":  # (m x − n)(x + k): eine Nullstelle n/m
        m = rng.choice([2, 3, 4, 5])
        n = rng.choice([v for v in range(-9, 10) if v != 0 and v % m != 0])
        k = rng.choice([v for v in range(-5, 6) if v != 0])
        vor = rng.choice(["", "", "-", "2", "-3"])
        eq = f"f(x)={vor}({m}x{const_latex(-n)})(x{const_latex(k)})"
        return eq, sorted([n / m, float(-k)])
    if art == "spf_zwei":
        d = _halb(rng, -4, 4, 0.2)
        k2 = rng.choice([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 16, 20])  # (x-d)² = k2
        e = -a * k2
        if not ist_glatt(e):
            return None
        r = math.sqrt(k2)
        return spf_latex(a, d, e), [d - r, d + r]
    if art == "spf_eine":
        d = _halb(rng, -5, 5, 0.3)
        if d == 0:
            return None
        return spf_latex(a, d, 0), [d]
    if art == "spf_keine":
        d = float(rng.randint(-4, 4))
        e = a * rng.choice([1, 2, 3, 4])  # gleiches Vorzeichen wie a
        return spf_latex(a, d, e), []
    if art == "ohne_c":
        b = float(rng.choice([v for v in range(-12, 13) if v != 0]))
        x2 = -b / a
        if not ist_glatt(x2):
            return None
        return nf_latex(a, b, 0), sorted([0.0, x2])
    if art == "ohne_b":
        k2 = rng.choice([1, 2, 3, 4, 5, 6, 8, 9, 10, 16, 25])
        c = -a * k2
        if not ist_glatt(c):
            return None
        r = math.sqrt(k2)
        return nf_latex(a, 0, c), [-r, r]
    if art == "ohne_b_keine":
        c = a * rng.choice([2, 3, 4, 8])
        if not ist_glatt(c):
            return None
        return nf_latex(a, 0, c), []
    raise ValueError(art)


_ARTEN_RECHNEN = ["ff", "ff_linear", "spf_zwei", "spf_zwei", "ohne_c", "ohne_b",
                  "ff", "spf_eine", "ohne_c", "ohne_b", "spf_keine", "ohne_b_keine"]

_WEGE = [
    "Nullstellen ablesen (Satz vom Nullprodukt)",
    "Ausklammern",
    "nach dem Quadrat auflösen und Wurzel ziehen",
    "pq-Formel",
]


def _weg_funktion(rng: random.Random, weg: int) -> str:
    """Funktion h, deren Nullstellen es gibt und für die ``weg`` der schnellste Weg ist."""
    a = rng.choice(A_POOL)
    vz = -1 if a > 0 else 1  # Vorzeichen, damit Nullstellen existieren
    if weg == 0:
        return ff_latex(a, float(rng.randint(-6, -1)), float(rng.randint(1, 6)), name="h")
    if weg == 1:
        return nf_latex(a, float(rng.choice([-9, -6, -4, 3, 5, 8])), 0, name="h")
    if weg == 2:
        if rng.random() < 0.5:
            return nf_latex(a, 0, vz * float(rng.choice([2, 8, 12, 18])), name="h")
        return spf_latex(a, float(rng.choice([-3, -1, 2, 4])), vz * float(rng.choice([2, 4, 6])), name="h")
    while True:
        b = float(rng.choice([-7, -3, 2, 5]))
        c = float(rng.choice([-10, -4, 1, 6]))
        if nullstellen(a, b, c):
            return nf_latex(a, b, c, name="h")


class NullstellenOhnePqGenerator(TaskGenerator):
    """Zwei Funktionen ohne pq-Formel lösen, für eine dritte den schnellsten Weg wählen."""

    generator_key = "analysis.quadratische_funktionen.nullstellen_ohne_pq"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        arten = zyklus(rng, _ARTEN_RECHNEN, 2 * count)
        wege = zyklus(rng, [0, 1, 2, 2, 3], count)

        for i in range(count):
            funktionen = []
            for name, art in zip(("f", "g"), arten[2 * i:2 * i + 2]):
                res = None
                while res is None:
                    res = _ohne_pq_funktion(rng, art)
                eq, ns = res
                funktionen.append((eq.replace("f(x)", f"{name}(x)", 1), ns))

            weg = wege[i]
            h_eq = _weg_funktion(rng, weg)

            tasks.append(Task(
                einleitung=(
                    "Bestimme die Nullstellen von $ f $ und $ g $ ohne pq-Formel. "
                    "Runde, wenn nötig, auf zwei Nachkommastellen. " + HINWEIS
                ),
                fragen=[
                    f"Bestimme die Nullstellen von $ {funktionen[0][0]} $.",
                    f"Bestimme die Nullstellen von $ {funktionen[1][0]} $.",
                    f"Gib an, welcher Weg bei $ {h_eq} $ am schnellsten zu den Nullstellen führt.",
                ],
                antworten=[
                    ns_antwort(funktionen[0][1]),
                    ns_antwort(funktionen[1][1]),
                    mc(_WEGE, weg),
                ],
            ))

        return tasks
