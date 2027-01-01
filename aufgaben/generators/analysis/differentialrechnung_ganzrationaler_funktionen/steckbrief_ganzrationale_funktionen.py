"""Generator für Check 15 – Steckbriefaufgaben für ganzrationale Funktionen (Grad 2 bis 5).

Jede Vorlage konstruiert eine Zielfunktion mit kurzen Koeffizienten und übersetzt sie in so viele
Bedingungen, wie der Ansatz Koeffizienten hat. Bei symmetrischen Graphen hat der Ansatz nur gerade
bzw. nur ungerade Exponenten; die erste Teilaufgabe fragt deshalb immer nach dem passenden Ansatz.
Ein Gleichungssystem aus den Bedingungen muss genau die Zielfunktion als Lösung haben.
"""

from __future__ import annotations

from dataclasses import dataclass
import random

import numpy as np

from aufgaben.core.latex import coeff_latex, const_latex, fmt
from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc, numerical_analysis_calc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.differentialrechnung_ganzrationaler_funktionen.shared import (
    PolynomialCase,
)


_LABELS = "abcdek"  # k statt f: f ist der Funktionsname
_GRAD_WORT = {2: "zweiten", 3: "dritten", 4: "vierten", 5: "fünften"}
_MAX_VALUE = 40.0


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
    if f.evaluate(0) == 0:
        return [Bedingung("Der Graph verläuft durch den Ursprung.", 0.0, 0, 0.0)]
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
    return [Bedingung(f"$f$ hat bei $x={fmt(x)}$ eine Extremstelle.", x, 1, 0.0)]


def _wendepunkt(f: PolynomialCase, x: float) -> list[Bedingung]:
    y = f.evaluate(x)
    return [
        Bedingung(f"Der Graph hat im Punkt ${_p(x, y, 'W')}$ einen Wendepunkt.", x, 0, y),
        Bedingung("", x, 2, 0.0),
    ]


def _wendestelle(x: float) -> list[Bedingung]:
    return [Bedingung(f"$f$ hat bei $x={fmt(x)}$ eine Wendestelle.", x, 2, 0.0)]


def _tangente(f: PolynomialCase, x: float) -> list[Bedingung]:
    m = f.derivative_value(x)
    term = f"{coeff_latex(m, 'x', leading=True)}{const_latex(round(f.evaluate(x) - m * x, 6))}"
    return [
        Bedingung(f"Die Tangente an der Stelle $x={fmt(x)}$ hat die Gleichung $t(x)={term}$.", x, 0, f.evaluate(x)),
        Bedingung("", x, 1, m),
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


def _from_poly(f: PolynomialCase, exponenten: tuple[int, ...]) -> tuple[float, ...]:
    grad = f.degree
    return tuple(f.coeffs[grad - e] for e in exponenten)


# ---------------------------------------------------------------------------
# Vorlagen: liefern zum Leitkoeffizienten a (grad, symmetrie, exponenten, f, bedingungen)
#
# Von Hand lösbar: Fast jede Aufgabe enthält eine Angabe an der Stelle 0, die einen oder zwei Koeffizienten
# direkt liefert. Es bleiben zwei, höchstens drei Unbekannte.
# ---------------------------------------------------------------------------

_E_ALL = {2: (2, 1, 0), 3: (3, 2, 1, 0), 4: (4, 3, 2, 1, 0), 5: (5, 4, 3, 2, 1, 0)}
_E_EVEN = {4: (4, 2, 0)}
_E_ODD = {3: (3, 1), 5: (5, 3, 1)}

_KLEIN = tuple(float(value) for value in range(-6, 7))
_KLEIN_OHNE_NULL = tuple(value for value in _KLEIN if value != 0)


def _stelle(rng, maximum: int) -> float:
    return float(rng.choice([x for x in range(-maximum, maximum + 1) if x != 0]))


def _v2_scheitel(rng, a):
    h, k = _stelle(rng, 4), rng.choice(_KLEIN)
    f = PolynomialCase((a, -2 * a * h, a * h * h + k))
    return 2, "keine", _E_ALL[2], f, _extrempunkt(f, h) + _punkt(f, h + _stelle(rng, 4))


def _v2_steigung(rng, a):
    f = PolynomialCase((a, rng.choice(_KLEIN_OHNE_NULL), rng.choice(_KLEIN)))
    x1, x2 = rng.sample((-4.0, -3.0, -2.0, -1.0, 1.0, 2.0, 3.0, 4.0), 2)
    return 2, "keine", _E_ALL[2], f, _y_achse(f) + _punkt(f, x1) + _steigung(f, x2)


def _v2_tangente(rng, a):
    f = PolynomialCase((a, rng.choice(_KLEIN_OHNE_NULL), rng.choice(_KLEIN)))
    return 2, "keine", _E_ALL[2], f, _y_achse(f) + _tangente(f, _stelle(rng, 5))


def _v3_extrem_wende(rng, a, wende_auf_y_achse=True):
    # Extremstellen w ± d, eine der beiden Angaben liegt an der Stelle 0
    d = _stelle(rng, 3)
    w = 0.0 if wende_auf_y_achse else -d
    f = _shift_cubic(a, 0.0, -3 * a * d * d, rng.choice(_KLEIN), w)
    return 3, "keine", _E_ALL[3], f, _extrempunkt(f, w + d) + _wendepunkt(f, w)


def _v3_wende_extrem(rng, a):
    return _v3_extrem_wende(rng, a, wende_auf_y_achse=False)


def _v3_zwei_extrempunkte(rng, a):
    e = _stelle(rng, 5)
    f = PolynomialCase((a, -1.5 * a * e, 0.0, rng.choice(_KLEIN)))
    return 3, "keine", _E_ALL[3], f, _extrempunkt(f, 0.0) + _extrempunkt(f, e)


def _v3_wendetangente(rng, a):
    f = _shift_cubic(a, 0.0, rng.choice(_KLEIN_OHNE_NULL), rng.choice(_KLEIN), _stelle(rng, 3))
    w = -f.coeffs[1] / (3 * a)
    return 3, "keine", _E_ALL[3], f, _wendepunkt(f, w) + _wendetangente(f, w) + _y_achse(f)


def _v3_tangente_wendestelle(rng, a):
    f = _shift_cubic(a, 0.0, rng.choice(_KLEIN_OHNE_NULL), rng.choice(_KLEIN), _stelle(rng, 3))
    w = -f.coeffs[1] / (3 * a)
    return 3, "keine", _E_ALL[3], f, _wendestelle(w) + _tangente(f, w) + _y_achse(f)


def _v3_sattel(rng, a):
    s = _stelle(rng, 3)
    f = _shift_cubic(a, 0.0, 0.0, rng.choice(_KLEIN), s)
    return 3, "keine", _E_ALL[3], f, _sattelpunkt(f, s) + _y_achse(f)


def _v3_extrem_nullstelle(rng, a):
    # f(x) = a(x-r)^2(x-n): Der Extrempunkt liegt auf der x-Achse, n ist eine weitere Nullstelle.
    r, n = rng.sample((-4.0, -3.0, -2.0, -1.0, 1.0, 2.0, 3.0, 4.0), 2)
    f = PolynomialCase((a, -a * (2 * r + n), a * (r * r + 2 * r * n), -a * r * r * n))
    return 3, "keine", _E_ALL[3], f, _extrempunkt(f, r) + _nullstelle(f, n) + _y_achse(f)


def _v3_punktsym(rng, a):
    e = _stelle(rng, 4)
    f = PolynomialCase((a, 0.0, -3 * a * e * e, 0.0))
    return 3, "punkt", _E_ODD[3], f, _extrempunkt(f, e)


def _v4_sattel(rng, a):
    # f(x) = ax^4 + bx^3 + e mit Sattelpunkt auf der y-Achse und Extremstelle t
    t = _stelle(rng, 3)
    f = PolynomialCase((a, -4 * a * t / 3, 0.0, 0.0, rng.choice(_KLEIN)))
    return 4, "keine", _E_ALL[4], f, _sattelpunkt(f, 0.0) + _extrempunkt(f, t)


def _v4_achsensym_extrem(rng, a):
    e = _stelle(rng, 3)
    f = PolynomialCase((a, 0.0, -2 * a * e * e, 0.0, rng.choice(_KLEIN)))
    return 4, "achse", _E_EVEN[4], f, _extrempunkt(f, e) + _y_achse(f)


def _v4_achsensym_punkt(rng, a):
    e = _stelle(rng, 2)
    f = PolynomialCase((a, 0.0, -2 * a * e * e, 0.0, rng.choice(_KLEIN)))
    xp = rng.choice([x for x in (1.0, 2.0, 3.0) if x != abs(e)])
    return 4, "achse", _E_EVEN[4], f, _extrempunkt(f, e) + _punkt(f, xp)


def _v4_achsensym_wende(rng, a):
    w = _stelle(rng, 3)
    f = PolynomialCase((a, 0.0, -6 * a * w * w, 0.0, rng.choice(_KLEIN)))
    return 4, "achse", _E_EVEN[4], f, _wendepunkt(f, w) + _y_achse(f)


def _v4_achsensym_steigung(rng, a):
    x1, x2 = rng.sample((-2.0, -1.0, 1.0, 2.0), 2)
    b, c = rng.choice(_KLEIN_OHNE_NULL), rng.choice(_KLEIN)
    f = PolynomialCase((a, 0.0, b, 0.0, c))
    return 4, "achse", _E_EVEN[4], f, _punkt(f, x1) + _steigung(f, x2) + _y_achse(f)


def _v5_punktsym(rng, a):
    b, e = _stelle(rng, 3), _stelle(rng, 2)
    f = PolynomialCase((a, 0.0, b, 0.0, -(5 * a * e**4 + 3 * b * e * e), 0.0))
    xp = rng.choice([x for x in (1.0, 2.0) if x != abs(e)])
    return 5, "punkt", _E_ODD[5], f, _extrempunkt(f, e) + _punkt(f, xp)


def _v5_punktsym_stellen(rng, a):
    # Extremstelle e, Steigung m im Ursprung, Punkt
    e, m = _stelle(rng, 2), rng.choice(_KLEIN_OHNE_NULL)
    f = PolynomialCase((a, 0.0, -(5 * a * e**4 + m) / (3 * e * e), 0.0, m, 0.0))
    xp = rng.choice([x for x in (1.0, 2.0) if x != abs(e)])
    return 5, "punkt", _E_ODD[5], f, _extremstelle(e) + _steigung(f, 0.0) + _punkt(f, xp)


def _v5_punktsym_wende(rng, a):
    w, m = _stelle(rng, 2), rng.choice(_KLEIN_OHNE_NULL)
    f = PolynomialCase((a, 0.0, -10 * a * w * w / 3, 0.0, m, 0.0))
    return 5, "punkt", _E_ODD[5], f, _wendepunkt(f, w) + _steigung(f, 0.0)


# Vorlage und Leitkoeffizient je Aufgabe
_PLAENE = (
    (_v2_scheitel, 0.25),
    (_v3_extrem_wende, -0.5),
    (_v4_achsensym_extrem, 0.5),
    (_v3_wendetangente, 2.0),
    (_v5_punktsym, 0.1),
    (_v3_zwei_extrempunkte, 0.2),
    (_v2_steigung, -1.5),
    (_v3_punktsym, 0.25),
    (_v4_sattel, 0.75),
    (_v3_sattel, -1.0),
    (_v4_achsensym_wende, -0.1),
    (_v2_tangente, 0.4),
    (_v3_extrem_nullstelle, 0.5),
    (_v5_punktsym_stellen, -0.2),
    (_v3_wende_extrem, 1.5),
    (_v4_achsensym_steigung, -0.25),
    (_v3_zwei_extrempunkte, -3.0),
    (_v3_tangente_wendestelle, -0.4),
    (_v5_punktsym_wende, 0.3),
    (_v4_achsensym_punkt, -1.0),
)

# Kommen im Training nicht noch einmal vor: Musterbeispiel, Leitfunktion des Skripts, Warm-Up, Arbeitsblatt
_VERGEBEN = {
    (1.0, -3.0, 0.0, 3.0),
    (1.0, -2.0, 2.0),
    (1.0, -6.0, 9.0, 0.0),
    (-1.0, 4.0, 1.0),
    (1.0, -3.0),
    (0.5, -3.0, 2.0, 6.0),
    (-0.5, 3.0, -3.0),
    (0.5, -6.0),
}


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
    # Bei einer Tangente mit m = 0 bliebe vom Term nur eine Zahl
    if any("Gleichung" in b.text and abs(f.derivative_value(b.x)) < 1e-9 for b in bedingungen):
        return None
    # Wendepunkt- und Sattelbedingungen müssen echte Wende-/Sattelpunkte sein
    for b in bedingungen:
        if any(wort in b.text for wort in ("Wendepunkt", "Wendestelle", "Sattelpunkt")):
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
            "Gib den Ansatz an, der sich aus Grad und Symmetrie ergibt.",
            "Bestimme die Funktionsgleichung. Fehlt eine Potenz, trägst du $0$ ein.",
        ],
        antworten=[
            mc(labels, richtig),
            _funktionsterm_antwort(steckbrief.funktion()),
        ],
    )


def _funktionsterm_antwort(f: PolynomialCase) -> str:
    """Alle Potenzen bis zum Grad, damit die Zahl der Felder den Ansatz nicht verrät."""
    potenzen = [{0: "", 1: "x"}.get(e, f"x^{e}") for e in range(f.degree, -1, -1)]
    felder = "".join(
        f"{numerical_analysis_calc(wert)}${potenz}{'+' if potenz else ''}$"
        for wert, potenz in zip(f.coeffs, potenzen)
        if potenz
    )
    return f"$f(x)=${felder}{numerical_analysis_calc(f.coeffs[-1])}"


class SteckbriefGanzrationaleFunktionenGenerator(TaskGenerator):
    generator_key = "analysis.differentialrechnung_ganzrationaler_funktionen.steckbrief_ganzrationale_funktionen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        used: set[tuple[float, ...]] = set(_VERGEBEN)

        for index in range(count):
            vorlage, leitkoeffizient = _PLAENE[index % len(_PLAENE)]
            for _ in range(4000):
                steckbrief = _gueltig(*vorlage(rng, leitkoeffizient))
                if steckbrief is None:
                    continue
                if steckbrief.koeffizienten in used:
                    continue
                used.add(steckbrief.koeffizienten)
                tasks.append(_build_task(steckbrief))
                break
            else:
                raise ValueError(f"Konnte keine Steckbriefaufgabe aus {vorlage.__name__} erzeugen.")

        return tasks
