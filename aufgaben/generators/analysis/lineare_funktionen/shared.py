"""Gemeinsame Hilfsfunktionen für Lineare-Funktionen-Generatoren."""

from __future__ import annotations

import random

from aufgaben.core.latex import coeff_latex, const_latex, fmt, display_eq, inline

# Rückwärtskompatibel: einige Module importieren ``fmt_number``
fmt_number = fmt


def _visual_coeff(value: float) -> float:
    rounded = round(float(value), 6)
    return 0.0 if abs(rounded) < 1e-12 else rounded


# ---------------------------------------------------------------------------
# LaTeX-Formatierung
# ---------------------------------------------------------------------------

def linear_latex(m: float, b: float, var: str = "x", name: str = "f") -> str:
    """Erzeugt z. B. ``f(x)=2x+3`` oder ``g(x)=-0,5x-1``."""
    m_str = coeff_latex(m, var, leading=True)
    b_str = const_latex(b)
    return f"{name}({var})={m_str}{b_str}"


def fmt_int_or_frac(value: float) -> str:
    """Gibt eine Zahl als Ganzzahl oder als Bruch zurück (wenn halbe/drittel etc.)."""
    if value == int(value):
        return str(int(value))
    return fmt(value, 2)


# ---------------------------------------------------------------------------
# Zufallsparameter
# ---------------------------------------------------------------------------

# Steigungen: ganzzahlig oder halbe Werte, kein 0, gemäßigt für [-8,8]-Bereich
SLOPES = [v / 2 for v in range(-8, 9) if v != 0]
# y-Achsenabschnitte: ganzzahlig
INTERCEPTS = list(range(-6, 7))
# Ableseaufgaben: zusätzlich Viertel-Steigungen, die ein Steigungsdreieck mit Δx = 4 verlangen
SLOPES_GRAPH = SLOPES + [-1.25, -0.75, -0.25, 0.25, 0.75, 1.25]


def sample_linear(rng: random.Random, slopes: list[float] | None = None) -> tuple[float, float]:
    """Zufällige Steigung und y-Achsenabschnitt.

    Stellt sicher, dass Nullstelle und y-Abschnitt im Bereich [-8, 8] liegen.
    """
    while True:
        m = rng.choice(slopes or SLOPES)
        b = rng.choice(INTERCEPTS)
        # Nullstelle x0 = -b/m muss im Sichtbereich liegen
        x0 = -b / m
        if abs(x0) > 8:
            continue
        return m, b


def sample_linear_nice_null(rng: random.Random) -> tuple[float, float]:
    """Lineare Funktion mit ganz- oder halbzahliger Nullstelle (≠ 0) und ganzzahligem b."""
    while True:
        m = rng.choice(SLOPES)
        x0 = rng.choice([v / 2 for v in range(-20, 21) if v != 0])
        b = -m * x0
        if b == int(b) and abs(b) <= 15:
            return m, float(int(b))


def sample_two_linear_intersecting(
    rng: random.Random,
) -> tuple[float, float, float, float]:
    """Zwei lineare Funktionen, Schnittpunkt mit ganz- oder halbzahligen Koordinaten."""
    while True:
        m1 = rng.choice(SLOPES)
        m2 = rng.choice(SLOPES)
        if m1 == m2:
            continue
        x_s = rng.randint(-16, 16) / 2
        y_s = rng.randint(-16, 16) / 2
        b1 = y_s - m1 * x_s
        b2 = y_s - m2 * x_s
        if b1 != int(b1) or b2 != int(b2):
            continue
        if abs(b1) > 12 or abs(b2) > 12:
            continue
        return m1, float(int(b1)), m2, float(int(b2))


# ---------------------------------------------------------------------------
# Visual-Builder
# ---------------------------------------------------------------------------

def build_linear_visual(
    m: float,
    b: float,
    *,
    name: str = "f",
    x_range: tuple[float, float] = (-8, 8),
    color: str = "#1f77b4",
    extra_traces: list[dict] | None = None,
    extra_points: list[tuple[float, float, str]] | None = None,
    title: str = "",
) -> dict:
    """Kompaktes Visual-Spec für eine lineare Funktion."""
    x_min, x_max = x_range
    extra_plotly_traces = list(extra_traces) if extra_traces else []

    if extra_points:
        px = [p[0] for p in extra_points]
        py = [p[1] for p in extra_points]
        labels = [p[2] for p in extra_points]
        extra_plotly_traces.append({
            "x": px,
            "y": py,
            "mode": "markers+text",
            "name": "Punkte",
            "text": labels,
            "textposition": "top center",
            "marker": {"size": 8, "color": "#333"},
            "showlegend": False,
        })

    return {
        "type": "plot",
        "spec": {
            "type": "linear-function",
            "title": title,
            "curves": [
                {
                    "coefficients": [_visual_coeff(m), _visual_coeff(b)],
                    "mode": "lines",
                    "name": f"{name}(x)",
                    "line": {"color": color, "width": 2.5},
                }
            ],
            "points": 201,
            **({"extraTraces": extra_plotly_traces} if extra_plotly_traces else {}),
        },
    }


def build_two_linear_visual(
    m1: float, b1: float, m2: float, b2: float,
    *,
    name1: str = "f",
    name2: str = "g",
    x_range: tuple[float, float] = (-8, 8),
) -> dict:
    """Visual mit zwei linearen Funktionen."""
    x_min, x_max = x_range

    return {
        "type": "plot",
        "spec": {
            "type": "linear-function",
            "title": "",
            "curves": [
                {
                    "coefficients": [_visual_coeff(m1), _visual_coeff(b1)],
                    "mode": "lines",
                    "name": f"{name1}(x)",
                    "line": {"color": "#1f77b4", "width": 2.5},
                },
                {
                    "coefficients": [_visual_coeff(m2), _visual_coeff(b2)],
                    "mode": "lines",
                    "name": f"{name2}(x)",
                    "line": {"color": "#d62728", "width": 2.5},
                },
            ],
            "points": 201,
        },
    }
