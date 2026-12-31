"""Regression mit dem Taschenrechner: Funktion, Bestimmtheitsmaß, Beurteilung.

Je Regressionsart streuen die Daten unterschiedlich stark: R² liegt im guten,
akzeptablen oder schwachen Bereich, mit Abstand zu den Grenzen 0,9 und 0,7.
Alle Lösungen werden aus den gerundeten Werten der Tabelle berechnet.
"""

import math
import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc, numerical
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.regression.shared import (
    linear_stats,
    make_table,
    poly_eval,
    poly_function_answer,
    polyfit,
    r_squared,
)

_ARTEN = ["linear", "quadratisch", "kubisch", "exponentiell"]
_GRAD = {"linear": 1, "quadratisch": 2, "kubisch": 3}

_STUFEN = ["gut", "akzeptabel", "schwach"]
# Verteilung der Anpassungsgüte innerhalb einer Regressionsart.
_STUFEN_FOLGE = ["gut", "akzeptabel", "gut", "schwach", "akzeptabel"]
_R2_BEREICH = {
    "gut": (0.92, 0.995),
    "akzeptabel": (0.72, 0.88),
    "schwach": (0.40, 0.68),
}


def _wahre_werte(rng: random.Random, art: str, x_values: list[int]) -> list[float]:
    """Funktionswerte ohne Streuung; quadratisch mit Scheitel, kubisch mit Wendestelle im Datenbereich."""
    if art == "linear":
        m = rng.choice([-3, -2, -1.5, 1.5, 2, 3])
        b = rng.randint(35, 45) if m < 0 else rng.randint(2, 15)
        return [m * x + b for x in x_values]
    if art == "quadratisch":
        a = rng.choice([-1.5, -1, -0.5, 0.5, 1, 1.5])
        u, v = rng.choice([4, 5, 6]), rng.randint(40, 60) if a < 0 else rng.randint(3, 15)
        return [a * (x - u) ** 2 + v for x in x_values]
    if art == "kubisch":
        a = rng.choice([-0.5, -0.3, 0.3, 0.5])
        u, v = rng.choice([4, 5, 6]), rng.randint(50, 70)
        return [a * (x - u) ** 3 + v for x in x_values]
    a, b = rng.choice([2, 3, 4, 5]), rng.choice([0.2, 0.25, 0.3, 0.35])
    return [a * math.exp(b * x) for x in x_values]


def _regression(art: str, x_values: list[int], y_values: list[float]) -> tuple[list[float], float]:
    """Koeffizienten (a_0 zuerst; exponentiell: b, a) und R² wie im GTR.

    Exponentiell rechnet der GTR linear mit ln(y), auch R² bezieht sich darauf.
    """
    xs = [float(x) for x in x_values]
    if art == "exponentiell":
        log_y = [math.log(y) for y in y_values]
        *_, b, log_a = linear_stats(xs, log_y)
        return [b, math.exp(log_a)], r_squared(xs, log_y, [log_a, b])
    coeffs = polyfit(xs, y_values, _GRAD[art])
    return coeffs, r_squared(xs, y_values, coeffs)


def _daten(rng: random.Random, art: str, stufe: str) -> tuple[list[int], list[float], list[float], float]:
    unten, oben = _R2_BEREICH[stufe]
    while True:
        x_values = sorted(rng.sample(range(0, 11), 6))
        wahr = _wahre_werte(rng, art, x_values)
        if art == "exponentiell":
            streuung = rng.uniform(0.05, 1.2)
            y_values = [round(y * math.exp(rng.uniform(-streuung, streuung)), 1) for y in wahr]
        else:
            streuung = rng.uniform(0.05, 0.8) * (max(wahr) - min(wahr))
            y_values = [round(y + rng.uniform(-streuung, streuung), 1) for y in wahr]
        if min(y_values) < 0.5 or max(y_values) > 200:
            continue
        coeffs, r2 = _regression(art, x_values, y_values)
        if not unten <= r2 <= oben:
            continue
        if any(abs(c) < 0.1 for c in coeffs):
            continue
        if art == "quadratisch":
            # Hoch- oder Tiefpunkt im Datenbereich, sonst wirkt die Punktwolke wie eine Gerade.
            scheitel = -coeffs[1] / (2 * coeffs[2])
            if not x_values[1] <= scheitel <= x_values[-2]:
                continue
        return x_values, y_values, coeffs, r2


def _antwort_regression(coeffs: list[float], art: str) -> str:
    if art == "exponentiell":
        b, a = coeffs
        return f"$ f(x) = ${numerical(a)}$ \\cdot \\exp( ${numerical(b)}$ \\,x) $"
    return poly_function_answer(coeffs)


class LinearRegressionGenerator(TaskGenerator):
    """Erzeugt Regressionsaufgaben (linear, quadratisch, kubisch, exponentiell)."""
    generator_key = "analysis.regression"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        basis, rest = divmod(count, len(_ARTEN))

        for art_index, art in enumerate(_ARTEN):
            anzahl = basis + (1 if art_index < rest else 0)
            for nummer in range(anzahl):
                stufe = _STUFEN_FOLGE[nummer % len(_STUFEN_FOLGE)]
                x_values, y_values, coeffs, r2 = _daten(rng, art, stufe)
                tasks.append(
                    Task(
                        einleitung=f"Gegeben sind die folgenden Wertepaare:{make_table(x_values, y_values)}",
                        fragen=[
                            f"Bestimme mit einem GTR die {art}e Regressionsfunktion.",
                            "Bestimme das Bestimmtheitsmaß $ R^2 $ (auf drei Nachkommastellen gerundet).",
                            "Beurteile die Anpassung. Ab $ R^2 = 0{,}9 $ gilt sie als gut, "
                            "ab $ R^2 = 0{,}7 $ als akzeptabel, darunter als schwach.",
                        ],
                        antworten=[
                            _antwort_regression(coeffs, art),
                            f"$ R^2 = ${numerical(r2, tolerance=0.001, decimals=3)}",
                            f"Die Anpassung ist {mc(_STUFEN, _STUFEN.index(stufe))}.",
                        ],
                    )
                )

        return tasks
