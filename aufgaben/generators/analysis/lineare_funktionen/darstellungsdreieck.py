"""Generatoren für Checks 01–04 (Darstellungswechsel).

01  Zuordnung Graphen ↔ Gleichungen    (zuordnung-graphen)
02  Graph → Gleichung                  (graph-zu-gleichung)
03  Gleichung → Wertetabelle           (gleichung-zu-tabelle)
04  Punkte → Gleichung                 (gleichung-aus-punkten)
"""

from __future__ import annotations

import math
import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical_analysis_calc, mc
from aufgaben.core.tolerances import graph_read_tolerance_from_span
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.lineare_funktionen.shared import (
    build_linear_visual,
    display_eq,
    fmt_number,
    inline,
    linear_latex,
    sample_linear,
    sample_linear_nice_null,
    SLOPES_GRAPH,
)


# Eingekreiste Zahlen (Unicode)

# Graph-Label-Farben
_GRAPH_COLORS = ["#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd"]
_GRAPH_LABELS = ["a", "b", "c", "d", "e"]


# ===================================================================
# Check 02 – Graph → Gleichung
# ===================================================================

class GraphZuGleichungGenerator(TaskGenerator):
    """Aus einem Graph die Funktionsgleichung ablesen."""

    generator_key = "analysis.lineare_funktionen.graph_zu_gleichung"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, float]] = set()

        while len(tasks) < count:
            m, b = sample_linear(rng, SLOPES_GRAPH)
            if (m, b) in used:
                continue
            used.add((m, b))

            visual = build_linear_visual(m, b, title="Graph von f")

            tasks.append(Task(
                einleitung=(
                    "Bestimme die Gleichung der linearen Funktion $ f $, deren Graph abgebildet ist."
                ),
                fragen=[
                    "Gib die Funktionsgleichung an.",
                ],
                antworten=[
                    f"$ f(x) = ${numerical_analysis_calc(m)}$ \\cdot x + ${numerical_analysis_calc(b)}",
                ],
                visual=visual,
            ))

        return tasks


# ===================================================================
# Check 03 – Gleichung → Wertetabelle
# ===================================================================

def _zahl(value: float) -> str:
    """Zahl als Text für die Tabellenzelle (Dezimalkomma, Minuszeichen U+2212)."""
    return fmt_number(value).replace("{,}", ",").replace("-", "\u2212")


def _wertetabelle(x_vals: list[int], y_vals: list[float], hidden_indices: list[int]) -> dict:
    """Wertetabelle als ``visual`` (``tabelle``); die gesuchten f(x) sind Eingaben in der Zelle."""
    zeile: list = ["$ f(x) $"] + [None if i in hidden_indices else _zahl(y) for i, y in enumerate(y_vals)]
    spec = {
        "type": "tabelle",
        "kopf": ["$ x $"] + [_zahl(x) for x in x_vals],
        "zeilen": [zeile],
        "felder": {f"z0s{i + 1}": k for k, i in enumerate(hidden_indices)},
    }
    return {"type": "plot", "spec": spec}


class GleichungZuTabelleGenerator(TaskGenerator):
    """Wertetabelle vervollständigen (Eingaben in den Zellen)."""

    generator_key = "analysis.lineare_funktionen.gleichung_zu_tabelle"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, float]] = set()

        while len(tasks) < count:
            m, b = sample_linear(rng)
            if (m, b) in used:
                continue
            used.add((m, b))

            x_vals = list(range(-2, 3))  # 5 x-Werte
            y_vals = [m * x + b for x in x_vals]

            # 3 Werte verbergen
            hidden_indices = sorted(rng.sample(range(len(x_vals)), 3))

            eq = linear_latex(m, b)
            antworten = [numerical_analysis_calc(y_vals[idx]) for idx in hidden_indices]

            tasks.append(Task(
                einleitung=f"Gegeben:{display_eq(eq)}",
                auftrag="Vervollständige die Wertetabelle.",
                fragen=[""] * len(antworten),
                antworten=antworten,
                visual=_wertetabelle(x_vals, y_vals, hidden_indices),
            ))

        return tasks


# ===================================================================
# Check 01 – Zuordnung Graphen ↔ Gleichungen
# ===================================================================

class ZuordnungGraphenGenerator(TaskGenerator):
    """Mehrere Graphen gezeigt, Gleichungen per MC zuordnen."""

    generator_key = "analysis.lineare_funktionen.zuordnung_graphen"

    @staticmethod
    def _visual_coeff(value: float) -> float:
        rounded = round(float(value), 6)
        return 0.0 if abs(rounded) < 1e-12 else rounded

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        while len(tasks) < count:
            n_graphs = 5  # 5 Funktionen im Diagramm
            n_questions = 3  # 3 per MC zuordnen

            # 5 verschiedene Funktionen erzeugen
            funcs: list[tuple[float, float]] = []
            attempts = 0
            while len(funcs) < n_graphs and attempts < 200:
                attempts += 1
                m, b = sample_linear(rng, SLOPES_GRAPH)
                # y-Achsenabschnitt und Nullstelle im sichtbaren Bereich
                if abs(b) > 7:
                    continue
                if m != 0 and abs(-b / m) > 8:
                    continue
                # Keine zu ähnlichen Steigungen/Achsenabschnitte
                if any(abs(m - fm) < 0.3 and abs(b - fb) < 1.5 for fm, fb in funcs):
                    continue
                funcs.append((m, b))

            if len(funcs) < n_graphs:
                continue

            # Plotly-Traces bauen – sichtbarer Bereich [-8, 8] × [-8, 8]
            x_min, x_max = -8, 8
            step = (x_max - x_min) / 200
            xs_set = {round(x_min + i * step, 10) for i in range(201)}
            for ix in range(math.ceil(x_min), math.floor(x_max) + 1):
                xs_set.add(float(ix))
            xs = sorted(xs_set)
            curves = []
            for gi, (fm, fb) in enumerate(funcs):
                curves.append({
                    "coefficients": [self._visual_coeff(fm), self._visual_coeff(fb)],
                    "mode": "lines",
                    "name": _GRAPH_LABELS[gi],
                    "line": {"color": _GRAPH_COLORS[gi], "width": 2.5},
                })

            visual = {
                "type": "plot",
                "spec": {
                    "type": "polynomial-curves",
                    "curves": curves,
                    "points": len(xs),
                    "layout": {
                        "title": "",
                        "xaxis": {"title": "x", "range": [-8, 8], "dtick": 1, "zeroline": True},
                        "yaxis": {"title": "y", "range": [-8, 8], "dtick": 1, "zeroline": True},
                        "showlegend": True,
                    },
                    "width": 700,
                    "height": 500,
                    "scale": 1,
                },
            }

            # 3 zufällige Funktionen abfragen
            ask_indices = sorted(rng.sample(range(n_graphs), n_questions))

            fragen = []
            antworten = []
            options = [lbl for lbl in _GRAPH_LABELS[:n_graphs]]

            for qi in ask_indices:
                fm, fb = funcs[qi]
                eq_str = f"$ {linear_latex(fm, fb)} $"
                fragen.append(f"Welcher Graph gehört zu {eq_str}?")
                antworten.append(mc(options, qi))

            tasks.append(Task(
                einleitung="Ordne die Gleichungen den Graphen zu.",
                fragen=fragen,
                antworten=antworten,
                visual=visual,
            ))

        return tasks


# ===================================================================
# Check 04 – Punkte → Gleichung
# ===================================================================

class GleichungAusPunktenGenerator(TaskGenerator):
    """Funktionsgleichung aus zwei Punkten oder aus Punkt und Steigung bestimmen."""

    generator_key = "analysis.lineare_funktionen.gleichung_aus_punkten"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[int, int, int, int]] = set()

        while len(tasks) < count:
            x1 = rng.randint(-8, 8)
            x2 = rng.randint(-8, 8)
            if x1 == x2 or 0 in (x1, x2):
                continue
            y1 = rng.randint(-8, 8)
            y2 = rng.randint(-8, 8)

            key = (x1, y1, x2, y2)
            if key in used:
                continue

            m = (y2 - y1) / (x2 - x1)
            b = y1 - m * x1

            if m == 0:
                continue
            if m * 4 != int(m * 4):
                continue
            if b * 2 != int(b * 2):
                continue
            if abs(m) > 6 or abs(b) > 12:
                continue

            used.add(key)

            # Jede vierte Aufgabe: Punkt und Steigung statt zweier Punkte
            if len(tasks) % 4 == 3:
                einleitung = (
                    f"Der Graph einer linearen Funktion $ f $ hat die Steigung "
                    f"$ m = {fmt_number(m)} $ und verläuft durch den Punkt $ P({x1} \\mid {y1}) $."
                )
            else:
                einleitung = (
                    f"Die Punkte $ P_1({x1} \\mid {y1}) $ und $ P_2({x2} \\mid {y2}) $ "
                    "liegen auf dem Graphen einer linearen Funktion $ f $."
                )

            tasks.append(Task(
                einleitung=einleitung,
                fragen=[
                    "Bestimme die Funktionsgleichung.",
                ],
                antworten=[
                    f"$ f(x) = ${numerical_analysis_calc(m)}$ \\cdot x + ${numerical_analysis_calc(b)}",
                ],
            ))

        return tasks
