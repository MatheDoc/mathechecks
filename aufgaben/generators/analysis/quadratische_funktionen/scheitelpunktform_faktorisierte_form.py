"""Generator 09 – Scheitelpunktform und faktorisierte Form.

Varianten (reihum): Normalform → Scheitelpunkt und Scheitelpunktform (doppelt gewichtet),
Normalform → Nullstellen und faktorisierte Form, Scheitelpunktform → Normalform, faktorisierte Form → Normalform.
Öffnungsfaktoren breit gestreut, Scheitel und Nullstellen auch halbzahlig.
"""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import eingabe_gruppe, numerical_analysis_calc, punkt_eingabe
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.quadratische_funktionen.shared import (
    A_POOL,
    display_eq,
    ff_antwort,
    ff_latex,
    ff_to_nf,
    ist_glatt,
    nf_antwort,
    nf_latex,
    spf_antwort,
    spf_latex,
    spf_to_nf,
    zyklus,
)


def _wert(rng: random.Random, lo: int, hi: int, anteil_halb: float) -> float:
    v = float(rng.randint(lo, hi))
    return v + 0.5 if rng.random() < anteil_halb else v


class ScheitelpunktformFaktorisierteFormGenerator(TaskGenerator):
    generator_key = "analysis.quadratische_funktionen.scheitelpunktform_faktorisierte_form"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set = set()
        for variante in zyklus(rng, ["nf_spf", "nf_spf", "nf_ff", "spf_nf", "ff_nf"], count):
            while True:
                task, key = getattr(self, "_" + variante)(rng)
                if task is not None and key not in used:
                    used.add(key)
                    tasks.append(task)
                    break
        return tasks

    def _nf_spf(self, rng: random.Random):
        a = rng.choice(A_POOL)
        d = _wert(rng, -5, 4, 0.3)
        e = _wert(rng, -8, 8, 0.2)
        _, b, c = spf_to_nf(a, d, e)
        if d == 0 or not (ist_glatt(b) and ist_glatt(c)) or abs(b) > 30 or abs(c) > 60:
            return None, None
        return Task(
            einleitung=f"Gegeben ist die quadratische Funktion $ f $ in Normalform:{display_eq(nf_latex(a, b, c))}",
            fragen=[
                "Bestimme den Scheitelpunkt des Graphen von $ f $.",
                "Gib die Gleichung von $ f $ in Scheitelpunktform an.",
            ],
            antworten=[
                punkt_eingabe("S", numerical_analysis_calc(d), numerical_analysis_calc(e)),
                spf_antwort(a, d, e),
            ],
        ), ("nf_spf", a, d, e)

    def _nf_ff(self, rng: random.Random):
        a = rng.choice(A_POOL)
        x1 = _wert(rng, -6, 5, 0.3)
        x2 = _wert(rng, -6, 5, 0.3)
        if x1 >= x2:
            return None, None
        _, b, c = ff_to_nf(a, x1, x2)
        if not (ist_glatt(b) and ist_glatt(c)) or abs(b) > 30 or abs(c) > 60 or c == 0:
            return None, None
        return Task(
            einleitung=f"Gegeben ist die quadratische Funktion $ f $ in Normalform:{display_eq(nf_latex(a, b, c))}",
            fragen=[
                "Bestimme die Nullstellen von $ f $ in aufsteigender Reihenfolge.",
                "Gib die Gleichung von $ f $ in faktorisierter Form mit $ x_1 < x_2 $ an.",
            ],
            antworten=[
                eingabe_gruppe(
                    f"$ x_1 = ${numerical_analysis_calc(x1)}$ \\quad x_2 = ${numerical_analysis_calc(x2)}"
                ),
                ff_antwort(a, x1, x2),
            ],
        ), ("nf_ff", a, x1, x2)

    def _spf_nf(self, rng: random.Random):
        a = rng.choice(A_POOL)
        d = _wert(rng, -5, 5, 0.2)
        e = _wert(rng, -8, 8, 0.2)
        _, b, c = spf_to_nf(a, d, e)
        if d == 0 or not (ist_glatt(b) and ist_glatt(c)):
            return None, None
        return Task(
            einleitung=f"Gegeben ist die quadratische Funktion $ f $ in Scheitelpunktform:{display_eq(spf_latex(a, d, e))}",
            fragen=["Gib die Gleichung von $ f $ in Normalform an."],
            antworten=[nf_antwort(a, b, c)],
        ), ("spf_nf", a, d, e)

    def _ff_nf(self, rng: random.Random):
        a = rng.choice(A_POOL)
        x1 = _wert(rng, -6, 6, 0.2)
        x2 = _wert(rng, -6, 6, 0.2)
        if x1 == x2:
            return None, None
        _, b, c = ff_to_nf(a, x1, x2)
        if not (ist_glatt(b) and ist_glatt(c)):
            return None, None
        return Task(
            einleitung=f"Gegeben ist die quadratische Funktion $ f $ in faktorisierter Form:{display_eq(ff_latex(a, x1, x2))}",
            fragen=["Gib die Gleichung von $ f $ in Normalform an."],
            antworten=[nf_antwort(a, b, c)],
        ), ("ff_nf", a, x1, x2)
