"""Marktgleichgewicht mit Parameter (Vertiefung, Check 6).

Der Parameter steht entweder in der Angebotsfunktion (Mindestangebotspreis als
Summand oder Faktor) oder in der Nachfragefunktion (Höchstpreis als Summand
oder Faktor). Teilaufgaben wie im Abitur (CAS):

1. Einfluss steigender Parameterwerte auf die Gleichgewichtsmenge (MC)
2. Parameter aus einem Punkt der Funktion bestimmen (Preis P bei Menge x0)
3. Parameter bestimmen, für den die Gleichgewichtsmenge x0 beträgt
4. Konsumentenrente für einen festen Parameterwert berechnen
5. Konsumentenrente in Abhängigkeit vom Parameter (MC, hilfsmittelfreier Typ
   wie Abitur 2023 1.2) an einem eigenen kleinen Modell
   p_N(x) = -m·a·x + n·a²,  p_A(x) = x² + b·a·x + d·a²  mit Schnittpunkt S(a | k·a²)

Alle Bedingungen sind linear im Parameter und werden exakt aufgelöst.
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
from aufgaben.generators.analysis.shared_numbers import uniform_sig
from aufgaben.generators.base import TaskGenerator

Fn = Callable[[float], float]


def _n(value: float) -> str:
    return _fmt_number(value, max_decimals=5)


@dataclass
class _Teil:
    """Funktion der Form  g(x) + w  (additiv) oder  w * g(x) + c  (Faktor)."""

    art: str  # "add" | "mul"
    g: Fn
    c: float  # nur bei "mul"
    latex_rest: str  # LaTeX ohne Parameter, siehe _latex

    def wert(self, x: float, w: float) -> float:
        if self.art == "add":
            return self.g(x) + w
        return w * self.g(x) + self.c

    def param_fuer(self, x: float, preis: float) -> float:
        """w mit wert(x, w) = preis."""
        if self.art == "add":
            return preis - self.g(x)
        return (preis - self.c) / self.g(x)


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


def _feste_nachfrage(rng: random.Random) -> tuple[Fn, str]:
    kind = rng.choice(["linear", "quadratisch", "exp"])
    if kind == "linear":
        m = uniform_sig(rng, 0.4, 3.0)
        h = float(rng.randint(30, 90))
        return (lambda x: -m * x + h), f"-{_n(m)}x+{_n(h)}"
    if kind == "quadratisch":
        q = uniform_sig(rng, 0.01, 0.08)
        r = uniform_sig(rng, 0.1, 1.0)
        h = float(rng.randint(30, 90))
        return (lambda x: -q * x * x - r * x + h), f"-{_n(q)}x^2-{_n(r)}x+{_n(h)}"
    a = float(rng.randint(40, 100))
    k = uniform_sig(rng, 0.03, 0.08)
    d = float(rng.randint(2, 12))
    return (lambda x: a * math.exp(-k * x) - d), f"{_n(a)}e^{{-{_n(k)}x}}-{_n(d)}"


def _festes_angebot(rng: random.Random) -> tuple[Fn, str]:
    kind = rng.choice(["linear", "quadratisch"])
    if kind == "linear":
        m = uniform_sig(rng, 0.3, 2.0)
        b = float(rng.randint(2, 15))
        return (lambda x: m * x + b), f"{_n(m)}x+{_n(b)}"
    a2 = uniform_sig(rng, 0.005, 0.05)
    a1 = uniform_sig(rng, 0.1, 0.8)
    b = float(rng.randint(2, 15))
    return (lambda x: a2 * x * x + a1 * x + b), f"{_n(a2)}x^2+{_n(a1)}x+{_n(b)}"


def _parameter_angebot(rng: random.Random) -> tuple[_Teil, float]:
    kind = rng.choice(["add_quad", "add_lin", "mul_exp"])
    if kind == "add_quad":
        a2 = uniform_sig(rng, 0.005, 0.05)
        a1 = uniform_sig(rng, 0.1, 0.8)
        teil = _Teil("add", lambda x: a2 * x * x + a1 * x, 0.0, f"{_n(a2)}x^2+{_n(a1)}x+{{P}}")
    elif kind == "add_lin":
        m = uniform_sig(rng, 0.3, 2.0)
        teil = _Teil("add", lambda x: m * x, 0.0, f"{_n(m)}x+{{P}}")
    else:
        k = uniform_sig(rng, 0.03, 0.09)
        teil = _Teil("mul", lambda x: math.exp(k * x), 0.0, f"{{P}}\\cdot e^{{{_n(k)}x}}")
    w0 = float(rng.randint(3, 15))
    return teil, w0


def _parameter_nachfrage(rng: random.Random) -> tuple[_Teil, float]:
    kind = rng.choice(["add_quad", "add_lin", "mul_exp"])
    if kind == "add_quad":
        q = uniform_sig(rng, 0.01, 0.08)
        r = uniform_sig(rng, 0.1, 1.0)
        teil = _Teil("add", lambda x: -q * x * x - r * x, 0.0, f"-{_n(q)}x^2-{_n(r)}x+{{P}}")
        w0 = float(rng.randint(30, 90))
    elif kind == "add_lin":
        m = uniform_sig(rng, 0.4, 3.0)
        teil = _Teil("add", lambda x: -m * x, 0.0, f"-{_n(m)}x+{{P}}")
        w0 = float(rng.randint(30, 90))
    else:
        k = uniform_sig(rng, 0.03, 0.08)
        d = float(rng.randint(2, 12))
        teil = _Teil("mul", lambda x: math.exp(-k * x), -d, f"{{P}}\\cdot e^{{-{_n(k)}x}}-{_n(d)}")
        w0 = float(rng.randint(40, 100))
    return teil, w0


def _koeff(c: int, var: str) -> str:
    """Ganzzahliger Koeffizient vor var, 1 weggelassen (ohne Vorzeichenbehandlung)."""
    return var if c == 1 else f"{c}{var}"


def _bruch_term(q: Fraction, var: str) -> str:
    """q·var als LaTeX, Koeffizient 1 weggelassen, Brüche als \\frac."""
    vorz = "-" if q < 0 else ""
    q = abs(q)
    if q == 1:
        return f"{vorz}{var}"
    if q.denominator == 1:
        return f"{vorz}{q.numerator}{var}"
    return f"{vorz}\\frac{{{q.numerator}}}{{{q.denominator}}}{var}"


def _kr_term_aufgabe(rng: random.Random, p: str) -> tuple[str, str]:
    """Teilfrage 5: Modell mit Schnittpunkt bei x = p, KR als Term in p (MC).

    p_N(x) = -m p x + n p²,  p_A(x) = x² + b p x + d p²,  k = 1 + b + d,  n = k + m.
    Zweite Schnittstelle (d - n)·p < 0, Sättigungsmenge n p / m > p.
    KR = ∫_0^p p_N dx - p·k p² = (m/2) p³,  PR = (2/3 + b/2) p³.
    """
    m = rng.randint(1, 4)
    b = rng.randint(0, 3)
    d = rng.randint(1, 4)
    k = 1 + b + d
    n = k + m
    p3 = f"{p}^3"
    kr = Fraction(m, 2)
    optionen = [
        (True, _bruch_term(kr, p3)),  # richtig
        (False, _bruch_term(Fraction(n) - kr, p3)),  # Umsatz nicht abgezogen
        (False, _bruch_term(Fraction(2, 3) + Fraction(b, 2), p3)),  # Produzentenrente
        (False, _bruch_term(-kr, p3)),  # Umsatz minus Zahlungsbereitschaft
    ]
    p_n = f"-{_koeff(m, p)}x+{_koeff(n, p)}^2"
    p_a = "x^2" + (f"+{_koeff(b, p)}x" if b else "") + f"+{_koeff(d, p)}^2"
    frage = (
        f"Auf einem anderen Markt gilt $ p_N(x)={p_n} $ und $ p_A(x)={p_a} $ mit $ {p}>0 $. "
        f"Die Graphen schneiden sich in $ S({p}\\mid {_koeff(k, p)}^2) $. "
        f"Geben Sie die Konsumentenrente in Abhängigkeit von $ {p} $ an."
    )
    mc = "{1:MC:" + "".join(("~=" if ok else "~") + f"${t}$" for ok, t in optionen) + "}"
    return frage, mc


class MarketEquilibriumParameterGenerator(TaskGenerator):
    generator_key = "analysis.marktgleichgewicht_vertiefung.parameter"

    def _sample(self, rng: random.Random, used: set[tuple]) -> dict:
        while True:
            seite = rng.choice(["angebot", "nachfrage"])
            name = rng.choice(["a", "w"])
            if seite == "angebot":
                teil, w0 = _parameter_angebot(rng)
                p_n, latex_fest = _feste_nachfrage(rng)
                p_a = lambda x, w, t=teil: t.wert(x, w)
                n_fn = lambda x, w: p_n(x)
                a_fn = p_a
            else:
                teil, w0 = _parameter_nachfrage(rng)
                p_a_fest, latex_fest = _festes_angebot(rng)
                n_fn = lambda x, w, t=teil: t.wert(x, w)
                a_fn = lambda x, w: p_a_fest(x)

            def diff(x: float, w: float) -> float:
                return n_fn(x, w) - a_fn(x, w)

            # Gleichgewicht für w0: Nachfrage muss über dem Angebot starten
            if diff(0.0, w0) <= 2:
                continue
            x_g = _bisektion(lambda x: diff(x, w0), 0.0, 200.0)
            if x_g is None or not 6.0 <= x_g <= 90.0:
                continue
            p_g = n_fn(x_g, w0)
            if p_g < 2:
                continue
            # Nachfrage monoton fallend und positiv auf [0; x_g]
            if any(n_fn(x_g * i / 20, w0) <= 0 for i in range(21)):
                continue

            kr = _simpson(lambda x: n_fn(x, w0) - p_g, 0.0, x_g)
            if kr <= 1:
                continue

            # Teilaufgabe 2: Punkt auf der Parameterfunktion
            x1 = float(max(2, round(x_g * uniform_sig(rng, 0.4, 1.3))))
            w1 = w0 * uniform_sig(rng, 0.7, 1.4)
            preis1 = float(round(teil.wert(x1, w1)))
            if preis1 < 1:
                continue
            w_punkt = teil.param_fuer(x1, preis1)
            if w_punkt <= 0 or abs(w_punkt - w0) < 0.3:
                continue

            # Teilaufgabe 3: Gleichgewichtsmenge vorgegeben
            faktor = rng.choice([uniform_sig(rng, 0.7, 0.9), uniform_sig(rng, 1.1, 1.3)])
            x2 = float(round(x_g * faktor))
            if x2 < 2 or abs(x2 - x_g) < 1 or x2 == x1:
                continue
            if seite == "angebot":
                w_gg = teil.param_fuer(x2, n_fn(x2, w0))
            else:
                w_gg = teil.param_fuer(x2, a_fn(x2, w0))
            if w_gg <= 0 or abs(w_gg - w0) < 0.3:
                continue
            p_gg = a_fn(x2, w_gg)
            if p_gg <= 0.5:
                continue

            key = (seite, teil.latex_rest, latex_fest, w0, x1, preis1, x2)
            if key in used:
                continue
            used.add(key)
            return {
                "seite": seite,
                "name": name,
                "teil": teil,
                "latex_fest": latex_fest,
                "w0": w0,
                "x_g": x_g,
                "p_g": p_g,
                "kr": kr,
                "x1": x1,
                "preis1": preis1,
                "w_punkt": w_punkt,
                "x2": x2,
                "w_gg": w_gg,
            }

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        szenarien = szenario_folge(seed, count)
        used: set[tuple] = set()
        tasks: list[Task] = []

        for index in range(count):
            s = self._sample(rng, used)
            name = s["name"]
            teil: _Teil = s["teil"]
            param_latex = teil.latex_rest.replace("{P}", name)
            if s["seite"] == "angebot":
                gleichungen = [f"p_{{A,{name}}}(x)={param_latex}", f"p_N(x)={s['latex_fest']}"]
                verb = "angeboten"
                richtung = "sinkt"
            else:
                gleichungen = [f"p_A(x)={s['latex_fest']}", f"p_{{N,{name}}}(x)={param_latex}"]
                verb = "nachgefragt"
                richtung = "steigt"

            mc_optionen = ["steigt", "sinkt", "bleibt gleich"]
            mc = "{1:MC:" + "".join(("~=" if o == richtung else "~") + o for o in mc_optionen) + "}"

            def w_tol(value: float) -> float:
                return max(0.01, round(0.005 * abs(value), 2))

            kr_tol = math.ceil(max(0.1, 0.005 * (s["x_g"] + s["p_g"]) * 2) * 100 - 1e-9) / 100
            frage_kr_term, mc_kr_term = _kr_term_aufgabe(rng, "a" if name == "w" else "t")

            tasks.append(
                Task(
                    einleitung=(
                        f"{szenarien[index].markt} "
                        f"Angebot und Nachfrage werden durch folgende Funktionen mit dem Parameter $ {name}>0 $ "
                        "beschrieben ($ x $ in ME, $ p $ in GE/ME):"
                        f"{_align_equations(gleichungen)}"
                        "Runden Sie Ergebnisse auf 2 NKS."
                    ),
                    fragen=[
                        f"Geben Sie an, wie sich die Gleichgewichtsmenge verändert, wenn $ {name} $ größer wird.",
                        f"Bestimmen Sie den Wert von $ {name} $, für den bei einem Preis von "
                        f"{_fmt_number(s['preis1'], 0)} GE/ME genau {_fmt_number(s['x1'], 0)} ME {verb} werden.",
                        f"Bestimmen Sie den Wert von $ {name} $, für den die Gleichgewichtsmenge "
                        f"{_fmt_number(s['x2'], 0)} ME beträgt.",
                        f"Berechnen Sie für $ {name}={_fmt_number(s['w0'], 0)} $ die Konsumentenrente.",
                        frage_kr_term,
                    ],
                    antworten=[
                        mc,
                        _num_tol(s["w_punkt"], tolerance=w_tol(s["w_punkt"])),
                        _num_tol(s["w_gg"], tolerance=w_tol(s["w_gg"])),
                        _num_tol(s["kr"], tolerance=kr_tol),
                        mc_kr_term,
                    ],
                )
            )
        return tasks
