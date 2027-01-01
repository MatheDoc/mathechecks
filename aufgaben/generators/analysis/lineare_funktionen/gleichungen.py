"""Generatoren für Checks 07–08 (Gleichungen / Ungleichungen).

07  Achsenschnittpunkte + Vorzeichenbereiche                  (nullstellen-vorzeichen)
08  Schnittpunkte + Vergleichsbereiche, parallele Geraden     (schnittpunkte-vergleich)
"""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import (
    mc,
    numerical_analysis_calc,
    numerical_opt_analysis,
    numerical_opt_none,
    punkt_eingabe,
)
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.lineare_funktionen.shared import (
    INTERCEPTS,
    SLOPES,
    display_eq,
    linear_latex,
    sample_linear_nice_null,
    sample_two_linear_intersecting,
)


# ===================================================================
# Check 07 – Achsenschnittpunkte + Vorzeichenbereiche
# ===================================================================

class NullstellenVorzeichenGenerator(TaskGenerator):
    """Nullstelle, Schnittpunkt mit der y-Achse, Vorzeichen links/rechts der Nullstelle."""

    generator_key = "analysis.lineare_funktionen.nullstellen_vorzeichen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, float]] = set()

        while len(tasks) < count:
            m, b = sample_linear_nice_null(rng)
            if (m, b) in used:
                continue
            used.add((m, b))

            x0 = -b / m
            eq = linear_latex(m, b)

            # Eine Auswahl genügt: Die Seite mit f(x) > 0 legt die andere fest.
            # Symbolisch x_0, damit die Auswahl die Nullstelle nicht verrät.
            options_bereich = ["für $ x < x_0 $", "für $ x > x_0 $"]
            idx_positiv = 1 if m > 0 else 0

            tasks.append(Task(
                einleitung=f"Gegeben ist die lineare Funktion $ f $ mit{display_eq(eq)}",
                fragen=[
                    "Berechne die Nullstelle.",
                    "Gib den Schnittpunkt des Graphen mit der $ y $-Achse an.",
                    "Gib an, für welche $ x $ der Graph oberhalb der $ x $-Achse verläuft.",
                ],
                antworten=[
                    f"$ x_0 = ${numerical_analysis_calc(x0)}",
                    punkt_eingabe("S_y", numerical_analysis_calc(0), numerical_analysis_calc(b)),
                    mc(options_bereich, idx_positiv),
                ],
            ))

        return tasks


# ===================================================================
# Check 08 – Schnittpunkte + Vergleichsbereiche, parallele Geraden
# ===================================================================

class SchnittpunkteVergleichGenerator(TaskGenerator):
    """Schnittpunkt zweier Geraden und Vergleich links/rechts; jede fünfte Aufgabe mit Parallelen."""

    generator_key = "analysis.lineare_funktionen.schnittpunkte_vergleich"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, float, float, float]] = set()

        while len(tasks) < count:
            parallel = len(tasks) % 5 == 4
            if parallel:
                m1 = m2 = rng.choice(SLOPES)
                b1, b2 = rng.sample(INTERCEPTS, 2)
            else:
                m1, b1, m2, b2 = sample_two_linear_intersecting(rng)
            key = (m1, b1, m2, b2)
            if key in used:
                continue
            used.add(key)

            einleitung = (
                "Gegeben sind die linearen Funktionen $ f $ und $ g $ mit"
                f"{display_eq(linear_latex(m1, b1, name='f'))}"
                f"{display_eq(linear_latex(m2, b2, name='g'))}"
            )
            frage_s = (
                "Bestimme den Schnittpunkt der beiden Graphen. "
                "Gibt es keinen, kreuze „existiert nicht“ an."
            )

            # Frage und Auswahl sind immer gleich, sonst verriete die zweite Frage die Parallelen.
            # Symbolisch x_S, damit die Auswahl die Schnittstelle nicht verrät.
            frage_bereich = (
                "Gib an, für welche $ x $ der Graph von $ f $ oberhalb des Graphen von $ g $ verläuft."
            )
            options_bereich = ["für $ x < x_S $", "für $ x > x_S $", "für alle $ x $", "für kein $ x $"]

            if parallel:
                # gleiche Steigung: der Graph mit dem größeren b liegt überall oben
                tasks.append(Task(
                    einleitung=einleitung,
                    fragen=[
                        frage_s,
                        frage_bereich,
                    ],
                    antworten=[
                        punkt_eingabe("S", numerical_opt_none(), numerical_opt_none()),
                        mc(options_bereich, 2 if b1 > b2 else 3),
                    ],
                ))
                continue

            x_s = (b2 - b1) / (m1 - m2)
            y_s = m1 * x_s + b1

            # f(x) - g(x) = (m1 - m2)(x - x_s): bei m1 > m2 liegt f rechts der Schnittstelle oben.
            # Eine Auswahl genügt, die andere Seite folgt daraus.
            idx_f_oben = 1 if m1 > m2 else 0

            tasks.append(Task(
                einleitung=einleitung,
                fragen=[
                    frage_s,
                    frage_bereich,
                ],
                antworten=[
                    punkt_eingabe("S", numerical_opt_analysis(x_s), numerical_opt_analysis(y_s)),
                    mc(options_bereich, idx_f_oben),
                ],
            ))

        return tasks
