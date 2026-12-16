"""Generator für Check 15 – Steckbriefaufgaben für ganzrationale Funktionen (Grad 2 bis 5).

Jede Vorlage konstruiert eine Zielfunktion mit glatten Koeffizienten und übersetzt sie in so viele
Bedingungen, wie der Ansatz Koeffizienten hat. Bei symmetrischen Graphen hat der Ansatz nur gerade
bzw. nur ungerade Exponenten; die erste Teilaufgabe fragt deshalb immer nach dem passenden Ansatz.
Ein Gleichungssystem aus den Bedingungen muss genau die Zielfunktion als Lösung haben.
"""

from __future__ import annotations

from dataclasses import dataclass
import random

import numpy as np

from aufgaben.core.latex import fmt
from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import (
    PolynomialCase,
    coefficient_answer,
)


_LABELS = "abcdek"  # k statt f: f ist der Funktionsname
_GRAD_WORT = {2: "zweiten", 3: "dritten", 4: "vierten", 5: "fünften"}
_MAX_VALUE = 60.0


@dataclass(frozen=True)
class Bedingung:
    text: str
    x: float
    ordnung: int  # 0: Funktionswert, 1: Steigung, 2: zweite Ableitung
    wert: float


@dataclass(frozen=True)
class Steckbrief:
    grad: int
    symmetrie: str  # "keine", "achse", "punkt"
    exponenten: tuple[int, ...]
    koeffizienten: tuple[float, ...]  # passend zu exponenten
    bedingungen: tuple[Bedingung, ...]

    def funktion(self) -> PolynomialCase:
        coeffs = [0.0] * (self.grad + 1)
        for exponent, value in zip(self.exponenten, self.koeffizienten):
            coeffs[self.grad - exponent] = value
        return PolynomialCase(tuple(coeffs))


# ---------------------------------------------------------------------------
# Bausteine
# ---------------------------------------------------------------------------

def _p(x: float, y: float, name: str = "P") -> str:
    return f"{name}({fmt(x)}\\mid {fmt(y)})"


def _punkt(f: PolynomialCase, x: float, name: str = "P") -> list[Bedingung]:
    return [Bedingung(f"Der Graph verläuft durch den Punkt ${_p(x, f.evaluate(x), name)}$.", x, 0, f.evaluate(x))]


def _y_achse(f: PolynomialCase) -> list[Bedingung]:
    return [Bedingung(f"Der Graph schneidet die $y$-Achse bei $y={fmt(f.evaluate(0))}$.", 0.0, 0, f.evaluate(0))]


def _nullstelle(f: PolynomialCase, x: float) -> list[Bedingung]:
    return [Bedingung(f"$f$ hat bei $x={fmt(x)}$ eine Nullstelle.", x, 0, 0.0)]


def _steigung(f: PolynomialCase, x: float) -> list[Bedingung]:
    m = f.derivative_value(x)
    return [Bedingung(f"An der Stelle $x={fmt(x)}$ hat der Graph die Steigung ${fmt(m)}$.", x, 1, m)]


def _extrempunkt(f: PolynomialCase, x: float) -> list[Bedingung]:
    art, name = ("Hochpunkt", "H") if f.derivative_value(x, 2) < 0 else ("Tiefpunkt", "T")
    y = f.evaluate(x)
    return [
        Bedingung(f"Der Graph hat im Punkt ${_p(x, y, name)}$ einen {art}.", x, 0, y),
        Bedingung("", x, 1, 0.0),
    ]


def _extremstelle(x: float) -> list[Bedingung]:
    return [Bedingung(f"$f$ hat an der Stelle $x={fmt(x)}$ eine Extremstelle.", x, 1, 0.0)]


def _wendepunkt(f: PolynomialCase, x: float) -> list[Bedingung]:
    y = f.evaluate(x)
    return [
        Bedingung(f"Der Graph hat im Punkt ${_p(x, y, 'W')}$ einen Wendepunkt.", x, 0, y),
        Bedingung("", x, 2, 0.0),
    ]


def _wendetangente(f: PolynomialCase, x: float) -> list[Bedingung]:
    m = f.derivative_value(x)
    return [Bedingung(f"Die Tangente im Wendepunkt hat die Steigung ${fmt(m)}$.", x, 1, m)]


def _sattelpunkt(f: PolynomialCase, x: float) -> list[Bedingung]:
    y = f.evaluate(x)
    return [
        Bedingung(f"Der Graph hat im Punkt ${_p(x, y, 'S')}$ einen Sattelpunkt.", x, 0, y),
        Bedingung("", x, 1, 0.0),
        Bedingung("", x, 2, 0.0),
    ]


def _expand(grad: int, exponenten: tuple[int, ...], werte: tuple[float, ...]) -> PolynomialCase:
    coeffs = [0.0] * (grad + 1)
    for exponent, value in zip(exponenten, werte):
        coeffs[grad - exponent] = value
    return PolynomialCase(tuple(coeffs))


def _from_poly(f: PolynomialCase, exponenten: tuple[int, ...]) -> tuple[float, ...]:
    grad = f.degree
    return tuple(f.coeffs[grad - e] for e in exponenten)


# ---------------------------------------------------------------------------
# Vorlagen: liefern (grad, symmetrie, exponenten, f, bedingungen)
# ---------------------------------------------------------------------------

_E_ALL = {2: (2, 1, 0), 3: (3, 2, 1, 0), 4: (4, 3, 2, 1, 0), 5: (5, 4, 3, 2, 1, 0)}
_E_EVEN = {4: (4, 2, 0)}
_E_ODD = {3: (3, 1), 5: (5, 3, 1)}


def _v2_scheitel(rng):
    a = rng.choice((-2.0, -1.0, -0.5, 0.5, 1.0, 2.0))
    h = float(rng.choice((-4, -3, -2, -1, 1, 2, 3, 4)))
    k = float(rng.randint(-6, 6))
    f = PolynomialCase((a, -2 * a * h, a * h * h + k))
    xp = h + rng.choice((-3.0, -2.0, 2.0, 3.0))
    return 2, "keine", _E_ALL[2], f, _extrempunkt(f, h) + _punkt(f, xp)


def _v2_steigung(rng):
    f = PolynomialCase((rng.choice((-2.0, -1.0, -0.5, 0.5, 1.0, 2.0)), float(rng.randint(-4, 4)), float(rng.randint(-6, 6))))
    x1, x2 = rng.sample((-3.0, -2.0, -1.0, 1.0, 2.0, 3.0), 2)
    bed = _y_achse(f) + _punkt(f, x1) + _steigung(f, x2)
    return 2, "keine", _E_ALL[2], f, bed


def _v3_extrem_wende(rng):
    a = rng.choice((-1.0, -0.5, 0.5, 1.0))
    w = float(rng.randint(-3, 3))
    d = rng.choice((-2.0, -1.0, 1.0, 2.0))  # Extremstellen bei w ± d
    yw = float(rng.randint(-5, 5))
    # f(x) = a(x-w)^3 - 3a d^2 (x-w) + yw
    f = _shift_cubic(a, 0.0, -3 * a * d * d, yw, w)
    return 3, "keine", _E_ALL[3], f, _extrempunkt(f, w + d) + _wendepunkt(f, w)


def _v3_wendetangente(rng):
    a = rng.choice((-1.0, -0.5, 0.5, 1.0))
    w = float(rng.choice((-2, -1, 1, 2)))
    m = float(rng.choice((-3, -2, -1, 1, 2, 3)))
    yw = float(rng.randint(-4, 4))
    f = _shift_cubic(a, 0.0, m, yw, w)
    return 3, "keine", _E_ALL[3], f, _wendepunkt(f, w) + _wendetangente(f, w) + _y_achse(f)


def _v3_sattel(rng):
    a = rng.choice((-1.0, -0.5, 0.5, 1.0))
    s = float(rng.choice((-2, -1, 1, 2)))
    ys = float(rng.randint(-4, 4))
    f = _shift_cubic(a, 0.0, 0.0, ys, s)
    xp = s + rng.choice((-2.0, -1.0, 1.0, 2.0))
    return 3, "keine", _E_ALL[3], f, _sattelpunkt(f, s) + _punkt(f, xp)


def _v3_extrem_nullstelle(rng):
    # f(x) = a (x - n) (x - r)^2 ... Tiefpunkt/Hochpunkt bei r (doppelte Nullstelle), weitere Nullstelle n
    a = rng.choice((-1.0, -0.5, 0.5, 1.0))
    r, n = rng.sample((-3.0, -2.0, -1.0, 1.0, 2.0, 3.0), 2)
    f = PolynomialCase(tuple(a * c for c in np.polymul(np.polymul((1.0, -r), (1.0, -r)), (1.0, -n))))
    xp = rng.choice([x for x in (-2.0, -1.0, 0.0, 1.0, 2.0) if x not in (r, n)])
    return 3, "keine", _E_ALL[3], f, _extrempunkt(f, r) + _nullstelle(f, n) + _punkt(f, xp)


def _v3_punktsym(rng):
    a = rng.choice((-1.0, -0.5, 0.5, 1.0))
    e = float(rng.choice((1, 2, 3)))
    f = PolynomialCase((a, 0.0, -3 * a * e * e, 0.0))
    return 3, "punkt", _E_ODD[3], f, _extrempunkt(f, e)


def _v4_achsensym_extrem(rng):
    a = rng.choice((-1.0, -0.5, -0.25, 0.25, 0.5, 1.0))
    e = float(rng.choice((1, 2)))
    c = float(rng.randint(-6, 6))
    f = PolynomialCase((a, 0.0, -2 * a * e * e, 0.0, c))
    extra = _y_achse(f) if rng.random() < 0.5 else _punkt(f, e + 1)
    return 4, "achse", _E_EVEN[4], f, _extrempunkt(f, e) + extra


def _v4_achsensym_wende(rng):
    a = rng.choice((-1.0, -0.5, -0.25, 0.25, 0.5, 1.0))
    w = float(rng.choice((1, 2)))
    c = float(rng.randint(-6, 6))
    f = PolynomialCase((a, 0.0, -6 * a * w * w, 0.0, c))
    return 4, "achse", _E_EVEN[4], f, _wendepunkt(f, w) + _y_achse(f)


def _v4_achsensym_steigung(rng):
    a = rng.choice((-1.0, -0.5, 0.5, 1.0))
    b = float(rng.choice((-4, -3, -2, -1, 1, 2, 3, 4)))
    c = float(rng.randint(-5, 5))
    f = PolynomialCase((a, 0.0, b, 0.0, c))
    x1, x2 = rng.sample((1.0, 2.0, 3.0), 2)
    erste = _nullstelle(f, x1) if abs(f.evaluate(x1)) < 1e-9 else _punkt(f, x1)
    return 4, "achse", _E_EVEN[4], f, erste + _steigung(f, x2) + _y_achse(f)


def _v5_punktsym(rng):
    a = rng.choice((-0.2, -0.1, 0.1, 0.2))
    b = float(rng.choice((-2, -1, 1, 2)))
    e = float(rng.choice((1, 2)))
    c = -(5 * a * e ** 4 + 3 * b * e * e)
    f = PolynomialCase((a, 0.0, b, 0.0, c, 0.0))
    xp = rng.choice([x for x in (1.0, 2.0, 3.0) if x != e])
    return 5, "punkt", _E_ODD[5], f, _extrempunkt(f, e) + _punkt(f, xp)


def _v5_punktsym_stellen(rng):
    # Extremstelle e, Steigung im Ursprung m, Punkt
    a = rng.choice((-0.2, -0.1, 0.1, 0.2))
    e = float(rng.choice((1, 2)))
    m = float(rng.choice((-4, -3, -2, -1, 1, 2, 3, 4)))
    b = -(5 * a * e ** 4 + m) / (3 * e * e)
    f = PolynomialCase((a, 0.0, b, 0.0, m, 0.0))
    xp = rng.choice([x for x in (1.0, 2.0, 3.0) if x != e])
    return 5, "punkt", _E_ODD[5], f, _extremstelle(e) + _steigung(f, 0.0) + _punkt(f, xp)


_VORLAGEN = (
    _v2_scheitel,
    _v2_steigung,
    _v3_extrem_wende,
    _v3_wendetangente,
    _v3_sattel,
    _v3_extrem_nullstelle,
    _v3_punktsym,
    _v4_achsensym_extrem,
    _v4_achsensym_wende,
    _v4_achsensym_steigung,
    _v5_punktsym,
    _v5_punktsym_stellen,
)


def _shift_cubic(a: float, b: float, c: float, d: float, w: float) -> PolynomialCase:
    """a(x-w)^3 + b(x-w)^2 + c(x-w) + d ausmultipliziert."""
    return PolynomialCase((
        a,
        -3 * a * w + b,
        3 * a * w * w - 2 * b * w + c,
        -a * w ** 3 + b * w * w - c * w + d,
    ))


# ---------------------------------------------------------------------------
# Prüfen
# ---------------------------------------------------------------------------

def _decimals_ok(value: float, max_decimals: int = 2) -> bool:
    return abs(value - round(value, max_decimals)) < 1e-9


def _zeile(exponenten: tuple[int, ...], b: Bedingung) -> list[float]:
    zeile = []
    for e in exponenten:
        faktor = 1.0
        for k in range(b.ordnung):
            faktor *= e - k
        potenz = e - b.ordnung
        zeile.append(0.0 if potenz < 0 or faktor == 0 else faktor * b.x ** potenz)
    return zeile


def _gueltig(grad, symmetrie, exponenten, f: PolynomialCase, bedingungen) -> Steckbrief | None:
    if f.degree != grad:
        return None
    koeff = _from_poly(f, exponenten)
    if len(bedingungen) != len(exponenten):
        return None
    werte = [*koeff, *(b.wert for b in bedingungen), *(b.x for b in bedingungen)]
    if not all(_decimals_ok(v) for v in werte):
        return None
    if any(abs(b.wert) > _MAX_VALUE for b in bedingungen) or any(abs(k) > _MAX_VALUE for k in koeff):
        return None
    for b in bedingungen:
        # Extrempunkte und -stellen müssen echte Extrema sein (f'' != 0, Art eindeutig)
        if any(wort in b.text for wort in ("Hochpunkt", "Tiefpunkt", "Extremstelle")):
            if abs(f.derivative_value(b.x, 2)) < 1e-9:
                return None
    matrix = np.array([_zeile(exponenten, b) for b in bedingungen])
    rhs = np.array([b.wert for b in bedingungen])
    if abs(np.linalg.det(matrix)) < 1e-9:
        return None
    loesung = np.linalg.solve(matrix, rhs)
    if not np.allclose(loesung, koeff, atol=1e-9):
        return None
    # Wendepunkt- und Sattelbedingungen müssen echte Wende-/Sattelpunkte sein
    for b in bedingungen:
        if "Wendepunkt" in b.text or "Sattelpunkt" in b.text:
            if abs(f.derivative_value(b.x, 3)) < 1e-9:
                return None
    return Steckbrief(grad, symmetrie, exponenten, tuple(float(k) for k in koeff), tuple(bedingungen))


# ---------------------------------------------------------------------------
# Aufgabe
# ---------------------------------------------------------------------------

def _ansatz_latex(grad: int, exponenten: tuple[int, ...]) -> str:
    teile = []
    for label, e in zip(_LABELS, exponenten):
        if e == 0:
            teile.append(label)
        elif e == 1:
            teile.append(f"{label}x")
        else:
            teile.append(f"{label}x^{e}")
    return "f(x)=" + "+".join(teile)


def _ansatz_optionen(grad: int) -> list[tuple[int, ...]]:
    """Allgemeiner Ansatz, nur Exponenten mit der Parität des Grades, Leitterm plus Gegenparität."""
    allgemein = _E_ALL[grad]
    gleich = tuple(e for e in allgemein if e % 2 == grad % 2)
    gegen = (grad, *(e for e in allgemein if e % 2 != grad % 2))
    return [allgemein, gleich, gegen]


def _symmetrie_text(steckbrief: Steckbrief) -> str:
    if steckbrief.symmetrie == "achse":
        return ", deren Graph achsensymmetrisch zur $y$-Achse ist"
    if steckbrief.symmetrie == "punkt":
        return ", deren Graph punktsymmetrisch zum Ursprung ist"
    return ""


def _build_task(steckbrief: Steckbrief) -> Task:
    punkte = "".join(f"<li>{b.text}</li>" for b in steckbrief.bedingungen if b.text)
    intro = (
        f"Gesucht ist eine ganzrationale Funktion $f$ {_GRAD_WORT[steckbrief.grad]} Grades"
        f"{_symmetrie_text(steckbrief)}. Es gilt:<ul>{punkte}</ul>"
    )
    optionen = _ansatz_optionen(steckbrief.grad)
    richtig = optionen.index(steckbrief.exponenten)
    labels = [f"\\( {_ansatz_latex(steckbrief.grad, o)} \\)" for o in optionen]
    return Task(
        einleitung=intro,
        fragen=[
            "Gib einen passenden Ansatz für $f$ an.",
            "Bestimme die Koeffizienten des Ansatzes.",
        ],
        antworten=[
            mc(labels, richtig),
            coefficient_answer(list(_LABELS[: len(steckbrief.exponenten)]), list(steckbrief.koeffizienten)),
        ],
    )


class SteckbriefGanzrationaleFunktionenGenerator(TaskGenerator):
    generator_key = "analysis.differentialrechnung_ganzrationaler_funktionen.steckbrief_ganzrationale_funktionen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple] = set()

        for index in range(count):
            vorlage = _VORLAGEN[index % len(_VORLAGEN)]
            for _ in range(4000):
                steckbrief = _gueltig(*vorlage(rng))
                if steckbrief is None:
                    continue
                key = (steckbrief.koeffizienten, tuple(b.text for b in steckbrief.bedingungen))
                if key in used:
                    continue
                used.add(key)
                tasks.append(_build_task(steckbrief))
                break
            else:
                raise ValueError(f"Konnte keine Steckbriefaufgabe aus {vorlage.__name__} erzeugen.")

        return tasks
