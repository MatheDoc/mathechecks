"""Marktgleichgewicht mit Parameter (Vertiefung, Check 6).

Jede Aufgabe arbeitet nur mit ihren beiden gegebenen Funktionen. Damit sich
Kennzahlen als Term im Parameter angeben lassen, gibt es drei Modellarten
(etwa gleich oft):

- ``poly``: Parameter in beiden Funktionen wie Abitur 2023 1.2,
  p_N(x) = -m·a·x + n·a²,  p_A(x) = c·x² + b·a·x + d·a²,  Schnittpunkt S(a | k·a²)
  mit k = c + b + d, n = k + m. Dann KR = (m/2)·a³, PR = (2c/3 + b/2)·a³.
- ``lin``: zwei Geraden, Parameter als Mindestangebots- oder Höchstpreis.
- ``exp``: zwei Exponentialfunktionen mit gleichem k wie Abitur 2025 2.2,
  Parameter als Faktor; x_G = ln(A/w)/(2k), p_G = √(A·w).

Vier Teilaufgaben, je eine pro Fragetyp; welche Kennzahl bzw. Bedingung gefragt
ist, wechselt ausgewogen:

1. Einfluss des Parameters auf eine Kennzahl (MC). ``lin``/``exp``: steigt / sinkt /
   bleibt gleich (Gleichgewichtsmenge, -preis, monotone Rente, Höchst- bzw.
   Mindestangebotspreis der festen Funktion). ``poly``: Faktor bei Verdopplung von a.
2. Kennzahl in Abhängigkeit vom Parameter (MC, Distraktoren aus typischen Fehlern).
3. Parameter aus einer Bedingung (numerisch, CAS).
4. ``lin``/``exp``: Grenze des Parameters für ein Marktgleichgewicht
   (Höchstpreis = Mindestangebotspreis). ``poly``: KR und PR vergleichen (MC).
"""

from __future__ import annotations

import math
import random
from collections.abc import Callable
from dataclasses import dataclass
from fractions import Fraction

from aufgaben.core.models import Task
from aufgaben.generators.analysis.marktgleichgewicht_grundlagen.shared import _fmt_number, _num_tol
from aufgaben.generators.analysis.marktgleichgewicht_szenarien import szenario_folge
from aufgaben.generators.analysis.marktgleichgewicht_vertiefung.shared import _align_equations
from aufgaben.generators.base import TaskGenerator

Fn = Callable[[float], float]


# ---------------------------------------------------------------------------
# Hilfsfunktionen
# ---------------------------------------------------------------------------

def _bisektion(f: Fn, a: float, b: float) -> float | None:
    fa, fb = f(a), f(b)
    if fa * fb > 0:
        return None
    for _ in range(200):
        m = (a + b) / 2
        fm = f(m)
        if fa * fm <= 0:
            b = m
        else:
            a, fa = m, fm
        if b - a < 1e-12:
            break
    return (a + b) / 2


def _simpson(f: Fn, a: float, b: float, n: int = 2000) -> float:
    h = (b - a) / n
    s = f(a) + f(b)
    for i in range(1, n):
        s += (4 if i % 2 else 2) * f(a + i * h)
    return s * h / 3


def _zahl(q: Fraction) -> str:
    """Positive rationale Zahl als LaTeX: ganz, Dezimalzahl (≤ 3 NKS) oder Bruch."""
    if q.denominator == 1:
        return str(q.numerator)
    for nks in (1, 2, 3):
        if (q * 10**nks).denominator == 1:
            return _fmt_number(float(q), max_decimals=nks).replace(",", "{,}")
    return f"\\frac{{{q.numerator}}}{{{q.denominator}}}"


def _koeff(q: Fraction, term: str) -> str:
    """q·term mit Vorzeichen, Koeffizient 1 weggelassen."""
    q = Fraction(q)
    vorz = "-" if q < 0 else ""
    q = abs(q)
    return f"{vorz}{term}" if q == 1 else f"{vorz}{_zahl(q)}{term}"


def _mc(optionen: list[tuple[bool, str]], rng: random.Random) -> str:
    """MC-Platzhalter mit LaTeX-Optionen in zufälliger Reihenfolge."""
    gemischt = list(optionen)
    rng.shuffle(gemischt)
    return "{1:MC:" + "".join(("~=" if ok else "~") + f"${t}$" for ok, t in gemischt) + "}"


def _verschieden(optionen: list[tuple[bool, str]]) -> bool:
    texte = [t for _, t in optionen]
    return len(set(texte)) == len(texte)


def _mc_text(optionen: list[str], richtig: str) -> str:
    """MC-Platzhalter mit Textoptionen in fester Reihenfolge."""
    return "{1:MC:" + "".join(("~=" if o == richtig else "~") + o for o in optionen) + "}"


def _ausgewogen(rng: random.Random, varianten: list[str], count: int) -> list[str]:
    folge: list[str] = []
    while len(folge) < count:
        runde = list(varianten)
        rng.shuffle(runde)
        folge.extend(runde)
    return folge[:count]


def _richtung(vorher: float, nachher: float) -> str:
    if abs(nachher - vorher) < 1e-9 * max(1.0, abs(vorher)):
        return "bleibt gleich"
    return "steigt" if nachher > vorher else "sinkt"


def _w_tol(value: float) -> float:
    return max(0.01, round(0.005 * abs(value), 2))


# ---------------------------------------------------------------------------
# Modelle mit Parameter in einer Funktion (lin, exp)
# ---------------------------------------------------------------------------

@dataclass
class _Teil:
    """Parameterfunktion  g(x) + w  (additiv) oder  w·g(x)  (Faktor)."""

    art: str  # "add" | "mul"
    g: Fn

    def wert(self, x: float, w: float) -> float:
        return self.g(x) + w if self.art == "add" else w * self.g(x)

    def param_fuer(self, x: float, preis: float) -> float:
        return preis - self.g(x) if self.art == "add" else preis / self.g(x)


STEIGUNGEN = [Fraction(1, 2), Fraction(1), Fraction(3, 2), Fraction(2), Fraction(5, 2), Fraction(3), Fraction(4)]
EXP_K = [Fraction(1, 20), Fraction(1, 10), Fraction(1, 8), Fraction(1, 5), Fraction(1, 4)]


def _modell_lin(rng: random.Random, seite: str, p: str) -> dict:
    """p_N(x) = -m_n x + h, p_A(x) = m_a x + b; Parameter ersetzt b oder h.

    x_G = D/s mit s = m_n + m_a und D = h - b,  p_G = (m_a h + m_n b)/s,
    KR = m_n/(2 s²)·D²,  PR = m_a/(2 s²)·D².
    """
    m_n, m_a = rng.choice(STEIGUNGEN), rng.choice(STEIGUNGEN)
    while m_a == m_n:
        m_a = rng.choice(STEIGUNGEN)
    s = m_n + m_a
    if seite == "angebot":
        h = rng.randint(30, 90)
        w0 = float(rng.randint(3, 15))
        teil = _Teil("add", lambda x: float(m_a) * x)
        fest = lambda x: -float(m_n) * x + h
        latex_par = f"{_koeff(m_a, 'x')}+{p}"
        latex_fest = f"-{_koeff(m_n, 'x')}+{h}"
        d_t, d_falsch = f"({h}-{p})", f"({h}+{p})"
        # p_G = m_a h/s + (m_n/s) p;  vertauscht: m_n h/s + (m_a/s) p
        pg = (m_a * h / s, m_n / s)
        pg_vert = (m_n * h / s, m_a / s)
    else:
        b = rng.randint(2, 15)
        w0 = float(rng.randint(30, 90))
        teil = _Teil("add", lambda x: -float(m_n) * x)
        fest = lambda x: float(m_a) * x + b
        latex_par = f"-{_koeff(m_n, 'x')}+{p}"
        latex_fest = f"{_koeff(m_a, 'x')}+{b}"
        d_t, d_falsch = f"({p}-{b})", f"({p}+{b})"
        # p_G = m_n b/s + (m_a/s) p;  vertauscht: m_a b/s + (m_n/s) p
        pg = (m_n * b / s, m_a / s)
        pg_vert = (m_a * b / s, m_n / s)

    c_kr, c_pr = m_n / (2 * s * s), m_a / (2 * s * s)
    d2 = f"{d_t}^2"
    lin = lambda konst, koef: f"{_zahl(konst)}+{_koeff(koef, p)}"
    terme = {
        "xg": [
            (True, _koeff(1 / s, d_t)),
            (False, _koeff(1 / m_n, d_t)),  # nur eine Steigung
            (False, _koeff(s, d_t)),  # mit der Summe multipliziert statt geteilt
            (False, _koeff(1 / s, d_falsch)),  # Vorzeichenfehler
        ],
        "pg": [
            (True, lin(*pg)),
            (False, lin(*pg_vert)),  # Steigungen vertauscht
            (False, f"{_zahl(pg[0])}-{_koeff(pg[1], p)}"),  # Vorzeichenfehler
            (False, _koeff(1 / s, d_t)),  # Gleichgewichtsmenge statt -preis
        ],
        "kr": [
            (True, _koeff(c_kr, d2)),
            (False, _koeff(c_pr, d2)),  # Produzentenrente
            (False, _koeff(2 * c_kr, d2)),  # Faktor 1/2 vergessen
            (False, _koeff(c_kr * s, d2)),  # durch s statt s² geteilt
        ],
        "pr": [
            (True, _koeff(c_pr, d2)),
            (False, _koeff(c_kr, d2)),  # Konsumentenrente
            (False, _koeff(2 * c_pr, d2)),  # Faktor 1/2 vergessen
            (False, _koeff(c_pr * s, d2)),  # durch s statt s² geteilt
        ],
    }
    return {"teil": teil, "fest": fest, "w0": w0, "latex_par": latex_par, "latex_fest": latex_fest, "terme": terme}


def _modell_exp(rng: random.Random, seite: str, p: str) -> dict:
    """p_N(x) = A e^{-kx}, p_A(x) = B e^{kx}; Parameter ersetzt B oder A.

    x_G = ln(A/B)/(2k),  p_G = √(A·B).
    """
    k = rng.choice(EXP_K)
    kf = float(k)
    faktor = 1 / (2 * k)
    ek = f"{_zahl(k)}x"
    ln = lambda arg: f"\\ln\\left({arg}\\right)"
    if seite == "angebot":
        a = rng.randint(20, 80)
        w0 = float(rng.randint(1, 15))
        teil = _Teil("mul", lambda x: math.exp(kf * x))
        fest = lambda x: a * math.exp(-kf * x)
        latex_par = f"{p}\\cdot e^{{{ek}}}"
        latex_fest = f"{a}e^{{-{ek}}}"
        bruch, kehr, diff = f"\\frac{{{a}}}{{{p}}}", f"\\frac{{{p}}}{{{a}}}", f"{a}-{p}"
        konst = a
    else:
        b = rng.randint(2, 10)
        w0 = float(rng.randint(20, 80))
        teil = _Teil("mul", lambda x: math.exp(-kf * x))
        fest = lambda x: b * math.exp(kf * x)
        latex_par = f"{p}\\cdot e^{{-{ek}}}"
        latex_fest = f"{b}e^{{{ek}}}"
        bruch, kehr, diff = f"\\frac{{{p}}}{{{b}}}", f"\\frac{{{b}}}{{{p}}}", f"{p}-{b}"
        konst = b
    terme = {
        "xg": [
            (True, _koeff(faktor, ln(bruch))),
            (False, _koeff(faktor, ln(kehr))),  # Bruch gestürzt
            (False, _koeff(2 * faktor, ln(bruch))),  # nur ein k berücksichtigt
            (False, _koeff(faktor, ln(diff))),  # Logarithmus einer Differenz
        ],
        "pg": [
            (True, f"\\sqrt{{{konst}{p}}}"),
            (False, f"\\sqrt{{{konst}+{p}}}"),
            (False, f"\\frac{{{konst}+{p}}}{{2}}"),
            (False, f"{konst}{p}"),
        ],
    }
    return {"teil": teil, "fest": fest, "w0": w0, "latex_par": latex_par, "latex_fest": latex_fest, "terme": terme}


# ---------------------------------------------------------------------------
# Generator
# ---------------------------------------------------------------------------

ART = ["poly", "lin", "exp"]
EINFLUSS = ["menge", "preis", "rente", "fest"]
EINFLUSS_POLY = ["menge", "preis", "kr", "pr", "hoechst"]
TERM_LIN = ["xg", "pg", "kr", "pr"]
TERM_EXP = ["xg", "pg"]
TERM_POLY = ["kr", "pr"]
BEDINGUNG = ["punkt", "menge", "preis", "rente"]
BEDINGUNG_POLY = ["kr", "pr", "preis", "hoechst"]

TERM_FRAGE = {
    "xg": "die Gleichgewichtsmenge",
    "pg": "den Gleichgewichtspreis",
    "kr": "die Konsumentenrente",
    "pr": "die Produzentenrente",
}


class MarketEquilibriumParameterGenerator(TaskGenerator):
    generator_key = "analysis.marktgleichgewicht_vertiefung.parameter"

    # ---- Parameter in einer Funktion -------------------------------------

    def _einseitig(self, rng: random.Random, art: str, used: set, v_einfluss: str, v_term: str,
                   v_bed: str, seite: str) -> dict:
        while True:
            name = rng.choice(["a", "w"])
            mod = (_modell_lin if art == "lin" else _modell_exp)(rng, seite, name)
            if not _verschieden(mod["terme"][v_term]):
                continue
            teil: _Teil = mod["teil"]
            fest: Fn = mod["fest"]
            w0 = mod["w0"]
            if seite == "angebot":
                n_fn = lambda x, w, f=fest: f(x)
                a_fn = lambda x, w, t=teil: t.wert(x, w)
            else:
                n_fn = lambda x, w, t=teil: t.wert(x, w)
                a_fn = lambda x, w, f=fest: f(x)

            def diff(x: float, w: float) -> float:
                return n_fn(x, w) - a_fn(x, w)

            def renten(w: float) -> tuple[float, float, float, float] | None:
                if diff(0.0, w) <= 0:
                    return None
                x = _bisektion(lambda t: diff(t, w), 0.0, 400.0)
                if x is None:
                    return None
                pg = n_fn(x, w)
                kr = _simpson(lambda t: n_fn(t, w) - pg, 0.0, x)
                pr = _simpson(lambda t: pg - a_fn(t, w), 0.0, x)
                return x, pg, kr, pr

            if diff(0.0, w0) <= 2:
                continue
            r0 = renten(w0)
            if r0 is None:
                continue
            x_g, p_g, kr, pr = r0
            if not 6.0 <= x_g <= 90.0 or p_g < 2 or kr <= 1 or pr <= 1:
                continue
            if any(n_fn(x_g * i / 20, w0) <= 0 for i in range(21)):
                continue

            if seite == "angebot":
                w_grenze = teil.param_fuer(0.0, n_fn(0.0, w0))
                im_bereich = lambda w, g=w_grenze: 0 < w < g
            else:
                w_grenze = teil.param_fuer(0.0, a_fn(0.0, w0))
                im_bereich = lambda w, g=w_grenze: w > g
            if w_grenze <= 0 or abs(w_grenze - w0) < 2:
                continue

            # 1. Richtung numerisch bestätigen
            w_plus = w0 * 1.02
            r_plus = renten(w_plus)
            if r_plus is None:
                continue
            rente_idx = 2 if seite == "angebot" else 3
            if v_einfluss == "menge":
                richtung = _richtung(x_g, r_plus[0])
            elif v_einfluss == "preis":
                richtung = _richtung(p_g, r_plus[1])
            elif v_einfluss == "rente":
                richtung = _richtung(r0[rente_idx], r_plus[rente_idx])
            else:
                f0 = n_fn if seite == "angebot" else a_fn
                richtung = _richtung(f0(0.0, w0), f0(0.0, w_plus))
            erwartet = {
                ("angebot", "menge"): "sinkt", ("angebot", "preis"): "steigt",
                ("angebot", "rente"): "sinkt", ("angebot", "fest"): "bleibt gleich",
                ("nachfrage", "menge"): "steigt", ("nachfrage", "preis"): "steigt",
                ("nachfrage", "rente"): "steigt", ("nachfrage", "fest"): "bleibt gleich",
            }[(seite, v_einfluss)]
            if richtung != erwartet:
                continue

            # 3. Parameter aus einer Bedingung
            bed: dict = {}
            if v_bed == "punkt":
                x1 = float(max(2, round(x_g * rng.uniform(0.4, 1.3))))
                preis1 = float(round(teil.wert(x1, w0 * rng.uniform(0.7, 1.4))))
                if preis1 < 1:
                    continue
                w_bed = teil.param_fuer(x1, preis1)
                bed = {"x": x1, "preis": preis1}
            elif v_bed == "menge":
                x2 = float(round(x_g * rng.choice([rng.uniform(0.7, 0.9), rng.uniform(1.1, 1.3)])))
                if x2 < 2 or abs(x2 - x_g) < 1:
                    continue
                w_bed = teil.param_fuer(x2, fest(x2))
                bed = {"x": x2}
            elif v_bed == "preis":
                preis3 = float(round(p_g * rng.choice([rng.uniform(0.75, 0.9), rng.uniform(1.1, 1.25)])))
                if abs(preis3 - p_g) < 1:
                    continue
                x3 = _bisektion(lambda x: fest(x) - preis3, 0.0, 400.0)
                if x3 is None or x3 < 2:
                    continue
                w_bed = teil.param_fuer(x3, preis3)
                bed = {"preis": preis3}
            else:
                w3 = w0 * rng.choice([rng.uniform(0.75, 0.9), rng.uniform(1.1, 1.3)])
                if not im_bereich(w3):
                    continue
                r3 = renten(w3)
                if r3 is None or r3[rente_idx] < 20:
                    continue
                ziel = float(round(r3[rente_idx]))
                lo, hi = min(w0, w3) * 0.8, max(w0, w3) * 1.2
                if seite == "angebot":
                    hi = min(hi, w_grenze - 1e-6)
                else:
                    lo = max(lo, w_grenze + 1e-6)

                def abw(w: float) -> float:
                    r = renten(w)
                    return float("nan") if r is None else r[rente_idx] - ziel

                if not abw(lo) * abw(hi) < 0:
                    continue
                w_bed = _bisektion(abw, lo, hi)
                if w_bed is None:
                    continue
                bed = {"rente": ziel}
            if w_bed <= 0 or abs(w_bed - w0) < 0.3 or not im_bereich(w_bed):
                continue
            r_bed = renten(w_bed)
            if r_bed is None:
                continue
            if v_bed == "menge" and abs(r_bed[0] - bed["x"]) > 1e-6:
                continue
            if v_bed == "preis" and abs(r_bed[1] - bed["preis"]) > 1e-6:
                continue
            if v_bed == "rente" and abs(r_bed[rente_idx] - bed["rente"]) > 1e-3:
                continue

            key = (art, seite, mod["latex_par"], mod["latex_fest"])
            if key in used:
                continue
            used.add(key)

            angebot = seite == "angebot"
            if angebot:
                gleichungen = [f"p_{{A,{name}}}(x)={mod['latex_par']}", f"p_N(x)={mod['latex_fest']}"]
            else:
                gleichungen = [f"p_A(x)={mod['latex_fest']}", f"p_{{N,{name}}}(x)={mod['latex_par']}"]
            rente_name = "Konsumentenrente" if angebot else "Produzentenrente"

            groesse = {
                "menge": "die Gleichgewichtsmenge",
                "preis": "der Gleichgewichtspreis",
                "rente": f"die {rente_name}",
                "fest": "der Höchstpreis" if angebot else "der Mindestangebotspreis",
            }[v_einfluss]
            frage1 = f"Geben Sie an, wie sich {groesse} verändert, wenn $ {name} $ größer wird."
            antwort1 = _mc_text(["steigt", "sinkt", "bleibt gleich"], richtung)

            frage2 = f"Ermitteln Sie {TERM_FRAGE[v_term]} in Abhängigkeit von $ {name} $."
            antwort2 = _mc(mod["terme"][v_term], rng)

            if v_bed == "punkt":
                vorgabe = (
                    f"bei einem Preis von {_fmt_number(bed['preis'], 0)} GE/ME genau "
                    f"{_fmt_number(bed['x'], 0)} ME {'angeboten' if angebot else 'nachgefragt'} werden"
                )
            elif v_bed == "menge":
                vorgabe = f"die Gleichgewichtsmenge {_fmt_number(bed['x'], 0)} ME beträgt"
            elif v_bed == "preis":
                vorgabe = f"der Gleichgewichtspreis {_fmt_number(bed['preis'], 0)} GE/ME beträgt"
            else:
                vorgabe = f"die {rente_name} {_fmt_number(bed['rente'], 0)} GE beträgt"
            frage3 = f"Bestimmen Sie den Wert von $ {name} $, für den {vorgabe}."

            if angebot:
                frage4 = f"Bestimmen Sie den Wert von $ {name} $, ab dem es kein Marktgleichgewicht mehr gibt."
            else:
                frage4 = f"Bestimmen Sie den Wert von $ {name} $, unterhalb dessen es kein Marktgleichgewicht gibt."

            return {
                "name": name,
                "gleichungen": gleichungen,
                "zusatz": "",
                "fragen": [frage1, frage2, frage3, frage4],
                "antworten": [
                    antwort1,
                    antwort2,
                    _num_tol(w_bed, tolerance=_w_tol(w_bed)),
                    _num_tol(w_grenze, tolerance=0.01),
                ],
            }

    # ---- Parameter in beiden Funktionen (Abitur 2023 1.2) ----------------

    def _poly(self, rng: random.Random, used: set, v_einfluss: str, v_term: str, v_bed: str,
              kr_groesser: bool) -> dict:
        while True:
            name = rng.choice(["a", "t"])
            m, c, b, d = rng.randint(1, 4), rng.randint(1, 2), rng.randint(0, 3), rng.randint(1, 4)
            k = c + b + d
            n = k + m
            f_kr = Fraction(m, 2)
            f_pr = Fraction(2 * c, 3) + Fraction(b, 2)
            f_int_n = Fraction(n) - Fraction(m, 2)  # ∫_0^a p_N dx / a³
            f_int_a = Fraction(c, 3) + Fraction(b, 2) + d  # ∫_0^a p_A dx / a³
            if f_kr == f_pr or (f_kr > f_pr) != kr_groesser:
                continue
            key = ("poly", m, c, b, d)
            if key in used:
                continue

            a3 = f"{name}^3"
            terme = {
                "kr": [
                    (True, _koeff(f_kr, a3)),
                    (False, _koeff(f_int_n, a3)),  # Umsatz nicht abgezogen
                    (False, _koeff(f_pr, a3)),  # Produzentenrente
                    (False, _koeff(-f_kr, a3)),  # Umsatz minus Zahlungsbereitschaft
                ],
                "pr": [
                    (True, _koeff(f_pr, a3)),
                    (False, _koeff(f_int_a, a3)),  # nur Integral, Umsatz vergessen
                    (False, _koeff(f_kr, a3)),  # Konsumentenrente
                    (False, _koeff(-f_pr, a3)),  # Integral minus Umsatz
                ],
            }
            if not _verschieden(terme[v_term]):
                continue

            # 3. Bedingung: Kennzahl = Zielwert
            a_wahl = rng.uniform(2.0, 6.0)
            if v_bed == "kr":
                ziel = round(float(f_kr) * a_wahl**3)
                a_bed = (ziel / float(f_kr)) ** (1 / 3)
                vorgabe = f"die Konsumentenrente {ziel} GE beträgt"
            elif v_bed == "pr":
                ziel = round(float(f_pr) * a_wahl**3)
                a_bed = (ziel / float(f_pr)) ** (1 / 3)
                vorgabe = f"die Produzentenrente {ziel} GE beträgt"
            elif v_bed == "preis":
                ziel = round(k * a_wahl**2)
                a_bed = math.sqrt(ziel / k)
                vorgabe = f"der Gleichgewichtspreis {ziel} GE/ME beträgt"
            else:
                ziel = round(n * a_wahl**2)
                a_bed = math.sqrt(ziel / n)
                vorgabe = f"der Höchstpreis {ziel} GE/ME beträgt"
            if ziel < 5:
                continue
            used.add(key)

            # Probe: Schnittpunkt, zweite Schnittstelle negativ, Renten
            p_n = lambda x, a: -m * a * x + n * a * a
            p_a = lambda x, a: c * x * x + b * a * x + d * a * a
            for a_test in (1.0, a_bed):
                assert abs(p_n(a_test, a_test) - p_a(a_test, a_test)) < 1e-9
                assert abs(p_n(a_test, a_test) - k * a_test**2) < 1e-9
                assert (d - n) * a_test / c < 0  # Produkt der Schnittstellen < 0
                kr = _simpson(lambda x: p_n(x, a_test) - k * a_test**2, 0.0, a_test)
                pr = _simpson(lambda x: k * a_test**2 - p_a(x, a_test), 0.0, a_test)
                assert abs(kr - float(f_kr) * a_test**3) < 1e-6
                assert abs(pr - float(f_pr) * a_test**3) < 1e-6

            latex_n = f"-{_koeff(m, name)}x+{_koeff(n, name)}^2"
            latex_a = ("" if c == 1 else str(c)) + "x^2"
            latex_a += (f"+{_koeff(b, name)}x" if b else "") + f"+{_koeff(d, name)}^2"
            gleichungen = [f"p_N(x)={latex_n}", f"p_A(x)={latex_a}"]
            zusatz = f"Die Graphen schneiden sich im Punkt $ S({name}\\mid {_koeff(k, name)}^2) $. "

            groesse, faktor = {
                "menge": ("die Gleichgewichtsmenge", "verdoppelt sich"),
                "preis": ("der Gleichgewichtspreis", "vervierfacht sich"),
                "kr": ("die Konsumentenrente", "verachtfacht sich"),
                "pr": ("die Produzentenrente", "verachtfacht sich"),
                "hoechst": ("der Höchstpreis", "vervierfacht sich"),
            }[v_einfluss]
            frage1 = f"Geben Sie an, wie sich {groesse} verändert, wenn $ {name} $ verdoppelt wird."
            antwort1 = _mc_text(["bleibt gleich", "verdoppelt sich", "vervierfacht sich", "verachtfacht sich"], faktor)

            frage2 = f"Ermitteln Sie {TERM_FRAGE[v_term]} in Abhängigkeit von $ {name} $."
            antwort2 = _mc(terme[v_term], rng)

            frage3 = f"Bestimmen Sie den Wert von $ {name} $, für den {vorgabe}."

            vergleich = [
                "Die Konsumentenrente ist immer größer.",
                "Die Produzentenrente ist immer größer.",
                "Es hängt vom Wert des Parameters ab.",
                "Beide sind immer gleich groß.",
            ]
            frage4 = f"Geben Sie an, welche Rente für $ {name}>0 $ größer ist."
            antwort4 = _mc_text(vergleich, vergleich[0] if f_kr > f_pr else vergleich[1])

            return {
                "name": name,
                "gleichungen": gleichungen,
                "zusatz": zusatz,
                "fragen": [frage1, frage2, frage3, frage4],
                "antworten": [antwort1, antwort2, _num_tol(a_bed, tolerance=_w_tol(a_bed)), antwort4],
            }

    # ---- Sammlung --------------------------------------------------------

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        szenarien = szenario_folge(seed, count)
        arten = _ausgewogen(rng, ART, count)
        n_art = {a: arten.count(a) for a in ART}
        varianten = {
            "poly": (EINFLUSS_POLY, TERM_POLY, BEDINGUNG_POLY),
            "lin": (EINFLUSS, TERM_LIN, BEDINGUNG),
            "exp": (EINFLUSS, TERM_EXP, BEDINGUNG),
        }
        folgen = {a: [_ausgewogen(rng, v, n_art[a]) for v in varianten[a]] for a in ART}
        kr_groesser = _ausgewogen(rng, ["ja", "nein"], n_art["poly"])
        seiten = {a: _ausgewogen(rng, ["angebot", "nachfrage"], n_art[a]) for a in ("lin", "exp")}
        zaehler = {a: 0 for a in ART}
        used: set = set()
        tasks: list[Task] = []

        for index, art in enumerate(arten):
            i = zaehler[art]
            zaehler[art] += 1
            v_einfluss, v_term, v_bed = (folge[i] for folge in folgen[art])
            if art == "poly":
                s = self._poly(rng, used, v_einfluss, v_term, v_bed, kr_groesser[i] == "ja")
                einleitung_param = (
                    f"Angebot und Nachfrage werden in Abhängigkeit vom Parameter $ {s['name']}>0 $ "
                    "durch folgende Funktionen beschrieben"
                )
            else:
                s = self._einseitig(rng, art, used, v_einfluss, v_term, v_bed, seiten[art][i])
                einleitung_param = (
                    "Angebot und Nachfrage werden durch folgende Funktionen mit dem Parameter "
                    f"$ {s['name']}>0 $ beschrieben"
                )
            tasks.append(
                Task(
                    einleitung=(
                        f"{szenarien[index].markt} {einleitung_param} ($ x $ in ME, $ p $ in GE/ME):"
                        f"{_align_equations(s['gleichungen'])}"
                        f"{s['zusatz']}"
                        "Runden Sie Ergebnisse auf 2 NKS."
                    ),
                    fragen=s["fragen"],
                    antworten=s["antworten"],
                )
            )
        return tasks
