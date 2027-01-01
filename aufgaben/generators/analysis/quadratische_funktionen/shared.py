"""Gemeinsame Hilfsfunktionen für Quadratische-Funktionen-Generatoren."""

from __future__ import annotations

import math
import random

from aufgaben.core.latex import (
    coeff_latex,
    const_latex,
    fmt,
    display_eq,
    inline,
    signed_number,
)
from aufgaben.core.placeholders import numerical_analysis_calc as num
from aufgaben.core.tolerances import nice_axis_max

# Rückwärtskompatible Aliase (intern verwendet)
_coeff = coeff_latex
_const = const_latex
_signed = signed_number


def _visual_coeff(value: float) -> float:
    rounded = round(float(value), 6)
    return 0.0 if abs(rounded) < 1e-12 else rounded


def nf_latex(a: float, b: float, c: float, name: str = "f", var: str = "x") -> str:
    """Normalform f(x) = ax² + bx + c."""
    a_str = _coeff(a, f"{var}^2", leading=True)
    b_str = _coeff(b, var)
    c_str = _const(c)
    return f"{name}({var})={a_str}{b_str}{c_str}"


def spf_latex(a: float, d: float, e: float, name: str = "f") -> str:
    """Scheitelpunktform f(x) = a(x-d)² + e."""
    a_str = fmt(a) if a != 1 else ""
    if a == -1:
        a_str = "-"
    # (x - d)²
    if d == 0:
        core = "x^2"
    elif d > 0:
        core = f"(x-{fmt(d)})^2"
    else:
        core = f"(x+{fmt(abs(d))})^2"
    e_str = _const(e)
    return f"{name}(x)={a_str}{core}{e_str}"


def ff_latex(a: float, x1: float, x2: float, name: str = "f") -> str:
    """Faktorisierte Form f(x) = a(x-x1)(x-x2)."""
    a_str = fmt(a) if a != 1 else ""
    if a == -1:
        a_str = "-"

    def _factor(xn: float) -> str:
        if xn == 0:
            return "x"
        if xn > 0:
            return f"(x-{fmt(xn)})"
        return f"(x+{fmt(abs(xn))})"

    if x2 == 0:
        x1, x2 = x2, x1  # x(x-1) statt (x-1)x
    return f"{name}(x)={a_str}{_factor(x1)}{_factor(x2)}"


# ---------------------------------------------------------------------------
# Umrechnungen
# ---------------------------------------------------------------------------

def nf_to_spf(a: float, b: float, c: float) -> tuple[float, float, float]:
    """NF → SPF: (a, d, e)."""
    d = -b / (2 * a)
    e = c - b**2 / (4 * a)
    return a, d, e


def nf_to_ff(a: float, b: float, c: float) -> tuple[float, float, float] | None:
    """NF → FF: (a, x1, x2) oder None wenn D < 0."""
    D = b**2 - 4 * a * c
    if D < 0:
        return None
    sq = math.sqrt(D)
    x1 = (-b - sq) / (2 * a)
    x2 = (-b + sq) / (2 * a)
    return a, x1, x2


def spf_to_nf(a: float, d: float, e: float) -> tuple[float, float, float]:
    """SPF → NF: (a, b, c)."""
    b = -2 * a * d
    c = a * d**2 + e
    return a, b, c


def ff_to_nf(a: float, x1: float, x2: float) -> tuple[float, float, float]:
    """FF → NF: (a, b, c)."""
    b = -a * (x1 + x2)
    c = a * x1 * x2
    return a, b, c


# ---------------------------------------------------------------------------
# Zufallsparameter
# ---------------------------------------------------------------------------

A_VALUES = [-2, -1, -0.5, 0.5, 1, 2]
A_VALUES_INT = [-2, -1, 1, 2]

# Öffnungsfaktoren für Rechenaufgaben: breit gestreut, 1 und -1 selten.
A_POOL = [-5, -4, -3, -2.5, -2, -1.5, -1, -0.75, -0.5, -0.25, -0.2,
          0.2, 0.25, 0.5, 0.75, 1.5, 2, 2.5, 3, 4, 5]
# Öffnungsfaktoren für Graphen mit Gitter 1 (Scheitel und Nachbarpunkte ablesbar).
A_POOL_GRAPH = [-3, -2, -1.5, -1, -0.5, -0.25, 0.25, 0.5, 1, 1.5, 2, 3]


def sample_nf_nice(rng: random.Random) -> tuple[float, float, float, float, float]:
    """NF mit ganzzahligen Nullstellen. Gibt (a, b, c, x1, x2) zurück."""
    while True:
        a = rng.choice(A_VALUES_INT)
        x1 = rng.randint(-5, 5)
        x2 = rng.randint(-5, 5)
        if x1 == x2:
            continue
        b = -a * (x1 + x2)
        c = a * x1 * x2
        if abs(b) > 20 or abs(c) > 30:
            continue
        return float(a), float(b), float(c), float(min(x1, x2)), float(max(x1, x2))


def sample_spf(rng: random.Random) -> tuple[float, float, float]:
    """SPF mit einfachen Werten: (a, d, e)."""
    a = rng.choice(A_VALUES)
    d = rng.randint(-4, 4)
    e = rng.randint(-6, 6)
    return a, float(d), float(e)


def sample_spf_nice_ns(rng: random.Random) -> tuple[float, float, float] | None:
    """SPF mit ganzzahligen Nullstellen. Gibt (a, d, e) zurück oder None."""
    a = rng.choice(A_VALUES)
    d = rng.randint(-4, 4)
    # e muss so sein, dass -e/a >= 0 und sqrt(-e/a) ganzzahlig
    k = rng.randint(0, 5)
    e = -a * k**2
    if e == 0 and k == 0:
        # Doppelte Nullstelle – erlaubt
        pass
    if abs(e) > 30:
        return None
    return a, float(d), float(e)


def ist_glatt(value: float, stellen: int = 2) -> bool:
    """Wert hat höchstens ``stellen`` Nachkommastellen."""
    f = 10 ** stellen
    return abs(round(value * f) - value * f) < 1e-6


def nullstellen(a: float, b: float, c: float) -> list[float]:
    """Reelle Lösungen von ax²+bx+c=0, aufsteigend (doppelte Lösung einmal)."""
    D = b * b - 4 * a * c
    if D < -1e-12:
        return []
    if abs(D) < 1e-12:
        return [-b / (2 * a)]
    w = math.sqrt(D)
    return sorted([(-b - w) / (2 * a), (-b + w) / (2 * a)])


def nf_antwort(a: float, b: float, c: float, name: str = "f", var: str = "x") -> str:
    """Antwortfelder für die Normalform ``f(x)=▢x²+▢x+▢``."""
    return (
        f"$ {name}({var})= ${num(a)}$ {var}^2+ ${num(b)}$ {var}+ ${num(c)}"
    )


def spf_antwort(a: float, d: float, e: float, name: str = "f") -> str:
    """Antwortfelder für die Scheitelpunktform ``f(x)=▢(x-▢)²+▢``."""
    return f"$ {name}(x) = ${num(a)}$ (x - ${num(d)}$)^2 + ${num(e)}"


def ff_antwort(a: float, x1: float, x2: float, name: str = "f") -> str:
    """Antwortfelder für die faktorisierte Form ``f(x)=▢(x-▢)(x-▢)``."""
    return f"$ {name}(x) = ${num(a)}$ (x - ${num(x1)}$)(x - ${num(x2)}$)$"


def zyklus(rng: random.Random, pool: list, anzahl: int) -> list:
    """Pool reihum in zufälliger Reihenfolge, damit jede Variante gleich oft vorkommt."""
    folge: list = []
    while len(folge) < anzahl:
        block = list(pool)
        rng.shuffle(block)
        folge.extend(block)
    return folge[:anzahl]


# ---------------------------------------------------------------------------
# Visual-Builder
# ---------------------------------------------------------------------------

def build_quadratic_visual(
    a: float, b: float, c: float,
    *,
    name: str = "f",
    x_range: tuple[float, float] | None = None,
    color: str = "#1f77b4",
    title: str = "",
    extra_traces: list[dict] | None = None,
) -> dict:
    """Kompaktes Visual-Spec für eine quadratische Funktion."""
    n_pts = 201

    return {
        "type": "plot",
        "spec": {
            "type": "quadratic-function",
            "title": title,
            "curves": [
                {
                    "coefficients": [_visual_coeff(a), _visual_coeff(b), _visual_coeff(c)],
                    "mode": "lines",
                    "name": f"{name}(x)",
                    "line": {"color": color, "width": 2.5},
                }
            ],
            "points": n_pts,
            **({"extraTraces": extra_traces} if extra_traces else {}),
        },
    }
