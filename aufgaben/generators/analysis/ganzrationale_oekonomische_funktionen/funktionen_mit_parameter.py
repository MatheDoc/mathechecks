"""Ökonomische Funktionen mit Parameter (Abschluss-Check des Lernbereichs).

Jede Aufgabe beschreibt eine Funktionenschar, in der genau ein Koeffizient
durch einen Parameter ersetzt ist:

- Schar Q: Kostenfunktion mit Parameter im quadratischen Glied, K_a(x) = k3·x³ − a·x² + k1·x + k0
- Schar L: Kostenfunktion mit Parameter im linearen Glied,      K_a(x) = k3·x³ + k2·x² + a·x + k0
- Schar H: Preis-Absatz-Funktion mit Parameter als Höchstpreis,  p_a(x) = −b·x + a   (nur Monopol)

Jede Aufgabe hat fünf Teilfragen, die unabhängig voneinander lösbar sind:
eine Kennzahl der Schar (Term in Abhängigkeit vom Parameter, Parameter aus
vorgegebener Kennzahl oder Wert), eine Frage zum Gewinnmaximum, eine zur
Gewinnzone (Parameter aus G_a(x0) = 0 oder Parameterbereich), einen Gewinnterm
oder eine zweite Einflussfrage und den Einfluss des Parameters auf eine
Kennzahl. Keine Teilfrage verweist auf eine andere, je Kennzahl gibt es
höchstens eine Frage, und Mengen und Parameterwerte werden je Aufgabe nicht
doppelt verwendet, damit keine Teilfrage die Lösung einer anderen verrät.

Der angegebene Parameterbereich ist so gewählt, dass für alle Werte die
Kostenfunktion monoton wächst und ein Gewinnmaximum mit positivem Gewinn
existiert. Inhalte der ertragsgesetzlichen Kostenfunktionen (Stückkosten,
Betriebsminimum, Betriebsoptimum, Preisuntergrenzen) kommen nicht vor.
Gerechnet wird exakt mit Brüchen: Gesuchte Parameterwerte haben höchstens zwei
Nachkommastellen.
"""

from __future__ import annotations

import math
import random
from dataclasses import dataclass
from fractions import Fraction

from aufgaben.core.models import Task
from aufgaben.generators.analysis.shared_numbers import uniform_sig
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.ganzrationale_oekonomische_funktionen.shared import (
    _bisection_root,
    _format_number,
    _has_max_sig_digits,
    _num_tol,
    _signed_term,
)
from aufgaben.generators.analysis.ganzrationale_oekonomische_funktionen.szenarien import (
    szenario_folge,
)

X_TOL = 0.1
SYMBOLE = ("a", "a", "c", "t")
RASTER = 9

ZUNAHME, ABNAHME, GLEICH = "Zunahme", "Abnahme", "keine Änderung"


def _f(value: float) -> Fraction:
    return Fraction(str(round(value, 8)))


def _fmt(value) -> str:
    return _format_number(round(float(value), 4))


def _y_tol(value: float) -> float:
    return max(0.1, 0.003 * abs(value))


def _p_tol(value: float) -> float:
    return max(0.01, 0.003 * abs(value))


def _zwei_nachkommastellen(value: Fraction) -> bool:
    return (value * 100).denominator == 1


def _mc(rng: random.Random, richtig: str, falsch: list[str]) -> str:
    optionen = [f"={richtig}"] + list(falsch)
    rng.shuffle(optionen)
    return "{1:MC:~" + "~".join(optionen) + "}"


def _mc_einfluss(richtig: str) -> str:
    optionen = [f"={o}" if o == richtig else o for o in (ZUNAHME, ABNAHME, GLEICH)]
    return "{1:MC:~" + "~".join(optionen) + "}"


def _vielfaches(faktor: Fraction, sym: str) -> str:
    """LaTeX für faktor·sym, z. B. \\frac{2}{3}a, \\frac{a}{4} oder 2a."""
    n, d = faktor.numerator, faktor.denominator
    if d == 1:
        return sym if n == 1 else f"{n}{sym}"
    if n == 1:
        return f"\\frac{{{sym}}}{{{d}}}"
    return f"\\frac{{{n}}}{{{d}}}{sym}"


def _raster(lo: float, hi: float, start: float = 1.0) -> list[Fraction]:
    """Ganze und halbe Zahlen im offenen Intervall (lo; hi)."""
    werte = []
    k = math.ceil(max(lo, start) * 2)
    while k / 2 < hi:
        if k / 2 > lo:
            werte.append(Fraction(k, 2))
        k += 1
    return werte


@dataclass
class _Schar:
    art: str            # "Q", "L" oder "H"
    markt: str          # "polypol" oder "monopol"
    sym: str
    k3: Fraction
    k2: Fraction        # negativ
    k1: Fraction
    k0: Fraction
    b: Fraction         # Betrag der Steigung von p (Polypol: 0)
    h: Fraction         # Höchstpreis (Monopol) bzw. Marktpreis (Polypol)
    lo: Fraction = Fraction(0)
    hi: Fraction = Fraction(0)
    kap: int = 0

    # Koeffizienten für einen Parameterwert
    def _k2(self, a):
        return -a if self.art == "Q" else self.k2

    def _k1(self, a):
        return a if self.art == "L" else self.k1

    def _h(self, a):
        return a if self.art == "H" else self.h

    def G(self, x, a):
        erloes = (self._h(a) - self.b * x) * x
        kosten = ((self.k3 * x + self._k2(a)) * x + self._k1(a)) * x + self.k0
        return erloes - kosten

    def Gs(self, x, a):
        return -3 * self.k3 * x * x - 2 * (self.b + self._k2(a)) * x + self._h(a) - self._k1(a)

    def Gss(self, x, a):
        return -6 * self.k3 * x - 2 * (self.b + self._k2(a))

    def x_gmax(self, a) -> float | None:
        k3 = float(self.k3)
        g2 = -float(self.b + self._k2(a))
        g1 = float(self._h(a) - self._k1(a))
        disk = g2 * g2 + 3 * k3 * g1
        if disk <= 0:
            return None
        x = (g2 + math.sqrt(disk)) / (3 * k3)
        return x if x > 0 else None

    def gewinnzone(self, a) -> tuple[float, float] | None:
        x_max = self.x_gmax(a)
        if x_max is None or self.G(x_max, float(a)) <= 0:
            return None
        g = lambda x: float(self.G(x, float(a)))
        rechts = x_max + 1.0
        while g(rechts) > 0 and rechts < 1000:
            rechts *= 1.3
        if g(rechts) > 0:
            return None
        return _bisection_root(g, 0.0, x_max), _bisection_root(g, x_max, rechts)

    def loese(self, ausdruck) -> Fraction | None:
        """Löst ausdruck(a) = 0; der Ausdruck ist linear in a."""
        f0, f1 = ausdruck(Fraction(0)), ausdruck(Fraction(1))
        if f1 == f0:
            return None
        return -f0 / (f1 - f0)

    def im_bereich(self, a: Fraction | None) -> bool:
        return a is not None and self.lo < a < self.hi and _zwei_nachkommastellen(a)

    @property
    def basiswert(self) -> Fraction:
        return {"Q": -self.k2, "L": self.k1, "H": self.h}[self.art]

    def richtung_gewinn(self) -> str:
        """Wie ändert sich G_a(x) für x > 0, wenn der Parameter wächst?"""
        return ABNAHME if self.art == "L" else ZUNAHME


# ── Basis und Parameterbereich ───────────────────────────────────────────────

def _basis(rng: random.Random, art: str, markt: str, sym: str) -> _Schar | None:
    k3 = rng.choice([0.1, 0.2, 0.25, 0.5, 1.0])
    x_w = rng.choice([2, 3, 4, 5, 6, 8, 10])
    k2 = -3 * k3 * x_w
    if not _has_max_sig_digits(k2, 2):
        return None
    k1_min = 3 * k3 * x_w * x_w
    k1 = uniform_sig(rng, 1.15 * k1_min, 2.0 * k1_min)
    k0 = uniform_sig(rng, 20.0, 400.0)

    if markt == "polypol":
        b = 0.0
        stueck_min = min(
            ((k3 * x + k2) * x + k1) + k0 / x
            for x in (0.1 * i for i in range(5, 600))
        )
        h = uniform_sig(rng, 1.15 * stueck_min, 1.9 * stueck_min)
    else:
        b = rng.choice([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8])
        # Das x²-Glied von G (−b − k2) darf sich nicht zufällig aufheben.
        if art != "Q" and abs(b + k2) < 1e-9:
            return None
        h = uniform_sig(rng, 2.5 * x_w * b, 6.0 * x_w * b)
        if h <= k1:
            return None

    schar = _Schar(art, markt, sym, _f(k3), _f(k2), _f(k1), _f(k0), _f(b), _f(h))
    a0 = float(schar.basiswert)

    try:
        if art == "Q":
            grenze = math.sqrt(3 * k3 * k1)  # K_a monoton wachsend f?r a ? grenze
            lo = uniform_sig(rng, 0.5 * a0, 0.8 * a0)
            hi = uniform_sig(rng, 1.08 * a0, 0.99 * grenze)
        elif art == "L":
            lo = uniform_sig(rng, k1_min, 0.92 * a0)
            hi = uniform_sig(rng, 1.15 * a0, 1.7 * a0)
        else:
            lo = uniform_sig(rng, 0.65 * a0, 0.9 * a0)
            hi = uniform_sig(rng, 1.15 * a0, 1.5 * a0)
    except ValueError:  # kein Wert mit zwei z?hlenden Stellen im Intervall
        return None
    schar.lo, schar.hi = _f(lo), _f(hi)
    # Schar Q: Für a = b verschwindet das x²-Glied von G_a; dieser Wert soll nicht im Bereich liegen.
    if art == "Q" and markt == "monopol" and schar.lo <= schar.b <= schar.hi:
        return None

    if not _bereich_gueltig(schar):
        return None
    return schar


def _bereich_gueltig(s: _Schar) -> bool:
    """Prüft auf einem Raster, dass alle Aussagen über den ganzen Bereich gelten."""
    werte = [s.lo + (s.hi - s.lo) * Fraction(i, RASTER - 1) for i in range(RASTER)]
    x_max, g_max, x_gs, x_gg = [], [], [], []
    for a in werte:
        x = s.x_gmax(a)
        zone = s.gewinnzone(a)
        if x is None or zone is None or not 1.5 <= x <= 60:
            return False
        if s.markt == "monopol":
            saettigung = float(s._h(a) / s.b)
            if zone[1] >= 0.97 * saettigung:
                return False
        x_max.append(x)
        g_max.append(float(s.G(x, float(a))))
        x_gs.append(zone[0])
        x_gg.append(zone[1])

    def steigt(folge):
        return all(v2 > v1 + 1e-9 for v1, v2 in zip(folge, folge[1:]))

    def faellt(folge):
        return all(v2 < v1 - 1e-9 for v1, v2 in zip(folge, folge[1:]))

    if s.richtung_gewinn() == ZUNAHME:
        ok = steigt(x_max) and steigt(g_max) and faellt(x_gs) and steigt(x_gg)
    else:
        ok = faellt(x_max) and faellt(g_max) and steigt(x_gs) and faellt(x_gg)
    if not ok:
        return False
    # Die gewinnmaximale Menge soll sich im Bereich spürbar ändern.
    if abs(x_max[-1] - x_max[0]) < 1.0:
        return False
    if s.markt == "polypol":
        kap = math.ceil(1.05 * max(x_gg))
        while not _has_max_sig_digits(kap, 2):
            kap += 1
        s.kap = kap
    return True


def _x_obergrenze(s: _Schar) -> float:
    if s.markt == "polypol":
        return float(s.kap)
    return float(min(s._h(s.lo), s._h(s.hi)) / s.b)


# ── Fragen: jede liefert (frage, antwort) oder None und ist für sich allein lösbar ──
# `belegt` sammelt Mengen, Parameterwerte und Kennzahlen, die in der Aufgabe schon
# vorkommen, damit keine Teilfrage die Lösung einer anderen verrät.

_UEBERGANG = "die Menge beim Übergang vom degressiven zum progressiven Kostenwachstum"


def _neu_belegt() -> dict:
    return {"x": set(), "a": set(), "thema": set(), "einfluss": set()}


def _f_parameter_gewinnmaximum(s: _Schar, rng, belegt):
    """Parameter aus vorgegebener gewinnmaximaler Menge."""
    grenzen = sorted((s.x_gmax(s.lo), s.x_gmax(s.hi)))
    kandidaten = _raster(grenzen[0], grenzen[1])
    rng.shuffle(kandidaten)
    for x0 in kandidaten:
        a = s.loese(lambda p: s.Gs(x0, p))
        if not s.im_bereich(a) or a in belegt["a"] or x0 in belegt["x"]:
            continue
        if s.Gss(x0, a) >= 0 or s.G(x0, a) <= 0:
            continue
        belegt["x"].add(x0)
        belegt["a"].add(a)
        return (
            f"Die gewinnmaximale Menge soll {_fmt(x0)} ME betragen. "
            f"Bestimmen Sie den zugehörigen Wert von ${s.sym}$.",
            _num_tol(float(a), _p_tol(float(a))),
        )
    return None


def _f_kennzahl_fester_parameter(s: _Schar, rng, belegt):
    """Gewinnmaximale Menge oder maximaler Gewinn für einen festen Parameterwert."""
    kandidaten = sorted({uniform_sig(rng, float(s.lo), float(s.hi)) for _ in range(40)})
    rng.shuffle(kandidaten)
    for wert in kandidaten:
        a = _f(wert)
        if a in belegt["a"] or not s.lo <= a <= s.hi:
            continue
        x = s.x_gmax(a)
        belegt["a"].add(a)
        if rng.random() < 0.5:
            return (
                f"Bestimmen Sie die gewinnmaximale Menge für ${s.sym}={_fmt(a)}$.",
                _num_tol(x, X_TOL),
            )
        g_max = float(s.G(x, float(a)))
        return (
            f"Bestimmen Sie den maximalen Gewinn für ${s.sym}={_fmt(a)}$.",
            _num_tol(g_max, _y_tol(g_max)),
        )
    return None


def _nullstelle(s: _Schar, rng, belegt) -> tuple[Fraction, Fraction] | None:
    """Menge x0 und Parameterwert a mit G_a(x0) = 0 (einfache Nullstelle)."""
    kandidaten = _raster(0.5, _x_obergrenze(s))
    rng.shuffle(kandidaten)
    for x0 in kandidaten:
        if x0 in belegt["x"]:
            continue
        a = s.loese(lambda p: s.G(x0, p))
        if not s.im_bereich(a) or a in belegt["a"] or abs(float(s.Gs(x0, a))) < 0.5:
            continue
        belegt["x"].add(x0)
        belegt["a"].add(a)
        return x0, a
    return None


def _f_parameter_gewinn_null(s: _Schar, rng, belegt):
    """Parameter, für den bei x0 weder Gewinn noch Verlust entsteht."""
    treffer = _nullstelle(s, rng, belegt)
    if treffer is None:
        return None
    x0, a = treffer
    return (
        f"Bestimmen Sie den Wert von ${s.sym}$, für den bei {_fmt(x0)} ME weder Gewinn noch Verlust entsteht.",
        _num_tol(float(a), _p_tol(float(a))),
    )


def _f_parameterbereich(s: _Schar, rng, belegt):
    """Parameterbereich, in dem bei x0 Gewinn erzielt wird: Richtung und Grenze."""
    treffer = _nullstelle(s, rng, belegt)
    if treffer is None:
        return None
    x0, a = treffer
    richtig = "größer als" if s.richtung_gewinn() == ZUNAHME else "kleiner als"
    optionen = "~".join(f"={o}" if o == richtig else o for o in ("kleiner als", "größer als"))
    return (
        f"Bestimmen Sie die Werte von ${s.sym}$, für die bei {_fmt(x0)} ME Gewinn erzielt wird.",
        f"$ {s.sym} $ {{1:MC:~{optionen}}} " + _num_tol(float(a), _p_tol(float(a))),
    )


def _linear(konstante: Fraction, faktor: Fraction, sym: str) -> str:
    """LaTeX für konstante + faktor·sym mit ganzzahligen Werten, z. B. 348-6a oder 100a-150."""
    betrag = "" if abs(faktor) == 1 else str(abs(faktor))
    if faktor > 0 and konstante < 0:
        return f"{betrag}{sym}{konstante}"
    glied = f"{'+' if faktor > 0 else '-'}{betrag}{sym}"
    if konstante == 0:
        return glied.lstrip("+")
    return f"{konstante}{glied}"


def _f_gewinn_term(s: _Schar, rng, belegt):
    """Gewinn bei x0 in Abhängigkeit vom Parameter: G_a(x0) = c0 + c1·a."""
    kandidaten = [x for x in _raster(1.5, min(_x_obergrenze(s), 12.5)) if x.denominator == 1]
    rng.shuffle(kandidaten)
    for x0 in kandidaten:
        if x0 in belegt["x"]:
            continue
        c0 = s.G(x0, Fraction(0))
        c1 = s.G(x0, Fraction(1)) - c0
        if c0.denominator != 1 or c1.denominator != 1 or s.k0.denominator != 1:
            continue
        # Typische Fehler: Vorzeichen des Parameterglieds, falsche Potenz der Menge,
        # Fixkosten addiert statt abgezogen.
        falsche_potenz = c1 / x0 if s.art == "Q" else c1 * x0
        zeile = lambda c, m: f"\\( G_{s.sym}({x0})={_linear(c, m, s.sym)} \\)"
        belegt["x"].add(x0)
        return (
            f"Bestimmen Sie den Gewinn bei {_fmt(x0)} ME in Abhängigkeit von ${s.sym}$.",
            _mc(rng, zeile(c0, c1), [zeile(c0, -c1), zeile(c0, falsche_potenz), zeile(c0 + 2 * s.k0, c1)]),
        )
    return None


def _term_optionen(rng, name: str, richtig: Fraction, falsch: list[Fraction], sym: str) -> str | None:
    distraktoren = []
    for faktor in falsch:
        if faktor != richtig and faktor not in distraktoren:
            distraktoren.append(faktor)
    if len(distraktoren) < 3:
        return None
    zeile = lambda faktor: f"\\( {name}={_vielfaches(faktor, sym)} \\)"
    return _mc(rng, zeile(richtig), [zeile(faktor) for faktor in distraktoren[:3]])


def _f_uebergang_term(s: _Schar, rng, belegt):
    """Schar Q: Wendestelle in Abhängigkeit vom Parameter."""
    faktor = 1 / (3 * s.k3)  # K_a''(x) = 6·k3·x − 2a = 0
    optionen = _term_optionen(rng, "x_w", faktor, [faktor / 2, 2 * faktor, 1 / faktor, 3 * faktor], s.sym)
    if optionen is None:
        return None
    belegt["thema"].add("uebergang")
    return (f"Bestimmen Sie {_UEBERGANG} in Abhängigkeit von ${s.sym}$.", optionen)


def _f_uebergang_parameter(s: _Schar, rng, belegt):
    """Schar Q: Parameter aus vorgegebener Wendestelle."""
    faktor = 1 / (3 * s.k3)
    kandidaten = _raster(float(s.lo * faktor), float(s.hi * faktor))
    rng.shuffle(kandidaten)
    for x0 in kandidaten:
        a = x0 / faktor
        if not s.im_bereich(a) or a in belegt["a"] or x0 in belegt["x"]:
            continue
        belegt["x"].add(x0)
        belegt["a"].add(a)
        belegt["thema"].add("uebergang")
        return (
            f"Bestimmen Sie den Wert von ${s.sym}$, für den der Übergang vom degressiven zum "
            f"progressiven Kostenwachstum bei {_fmt(x0)} ME liegt.",
            _num_tol(float(a), _p_tol(float(a))),
        )
    return None


def _f_uebergang_wert(s: _Schar, rng, belegt):
    """Schar L: Die Wendestelle hängt nicht vom Parameter ab."""
    x_w = -s.k2 / (3 * s.k3)
    belegt["thema"].add("uebergang")
    return (f"Bestimmen Sie {_UEBERGANG}.", _num_tol(float(x_w), X_TOL))


def _f_preis_term(s: _Schar, rng, belegt):
    """Schar H: Sättigungsmenge oder erlösmaximale Menge in Abhängigkeit vom Parameter."""
    if rng.random() < 0.5:
        auftrag, name, thema = "die Sättigungsmenge", "s_m", "saettigung"
        faktor = 1 / s.b
        falsch = [faktor / 2, s.b, 2 * faktor, faktor / 4]
    else:
        auftrag, name, thema = "die erlösmaximale Menge", "x_{Emax}", "erloes"
        faktor = 1 / (2 * s.b)
        falsch = [2 * faktor, faktor / 2, 2 * s.b, s.b]
    optionen = _term_optionen(rng, name, faktor, falsch, s.sym)
    if optionen is None:
        return None
    belegt["thema"].add(thema)
    return (f"Bestimmen Sie {auftrag} in Abhängigkeit von ${s.sym}$.", optionen)


def _f_erloes_parameter(s: _Schar, rng, belegt):
    """Schar H: Parameter aus vorgegebenem maximalen Erlös, E_max = a²/(4b)."""
    kandidaten = sorted({uniform_sig(rng, float(s.lo), float(s.hi)) for _ in range(60)})
    rng.shuffle(kandidaten)
    for wert in kandidaten:
        a = _f(wert)
        e_max = a * a / (4 * s.b)
        if not s.im_bereich(a) or a in belegt["a"] or a == s.basiswert or not _zwei_nachkommastellen(e_max):
            continue
        belegt["a"].add(a)
        belegt["thema"].add("erloes")
        return (
            f"Bestimmen Sie den Wert von ${s.sym}$, für den der maximale Erlös {_fmt(e_max)} GE beträgt.",
            _num_tol(float(a), _p_tol(float(a))),
        )
    return None


KENNZAHL_FRAGEN = {
    "Q": (_f_uebergang_term, _f_uebergang_parameter),
    "L": (_f_uebergang_wert,),
    "H": (_f_preis_term, _f_erloes_parameter),
}
MAXIMUM_FRAGEN = (_f_parameter_gewinnmaximum, _f_kennzahl_fester_parameter)
GEWINNZONE_FRAGEN = (_f_parameter_gewinn_null, _f_parameterbereich)


def _fragen_auswahl(art: str, n: int, index: int) -> list:
    """Fünf Fragen für die n-te Aufgabe einer Schar; die Varianten wechseln gleichmäßig.

    Je Kennzahl gibt es höchstens eine Frage. Die vierte Frage ist entweder ein
    Gewinnterm oder eine zweite Einflussfrage mit anderer Lösung als die letzte.
    """
    kennzahl = KENNZAHL_FRAGEN[art]
    vierte = _f_gewinn_term if n % 4 in (0, 3) else _einfluss_frage(index + 1)
    return [
        kennzahl[n % len(kennzahl)],
        MAXIMUM_FRAGEN[(n // 2) % 2],
        GEWINNZONE_FRAGEN[((n + 1) // 2) % 2],
        vierte,
        _einfluss_frage(index),
    ]


# ── Einfluss des Parameters auf eine Kennzahl ────────────────────────────────

_WUNSCH = (ZUNAHME, GLEICH, ABNAHME)


def _einfluss_kennzahlen(s: _Schar, belegt) -> dict[str, list[tuple[str, str]]]:
    """Kennzahlen nach ihrer Reaktion auf einen größeren Parameter, ohne schon gefragte."""
    gewinn = s.richtung_gewinn()
    gegenteil = ABNAHME if gewinn == ZUNAHME else ZUNAHME
    thema = belegt["thema"]
    pool = {ZUNAHME: [], ABNAHME: [], GLEICH: [("die Fixkosten", "verändern")]}
    # Wächst der Gewinn bei jeder Menge, wird die Gewinnzone größer (und umgekehrt).
    pool[gewinn] += [
        ("die gewinnmaximale Menge", "verändert"),
        ("der maximale Gewinn", "verändert"),
        ("die Gewinngrenze", "verändert"),
    ]
    pool[gegenteil].append(("die Gewinnschwelle", "verändert"))

    if "uebergang" not in thema:
        pool[ZUNAHME if s.art == "Q" else GLEICH].append((_UEBERGANG, "verändert"))
    erloes = [("der maximale Erlös", "verändert")]
    if s.markt == "monopol":
        erloes += [("die Sättigungsmenge", "verändert"), ("die erlösmaximale Menge", "verändert")]
    if s.art != "H":
        pool[GLEICH] += erloes + ([("der Höchstpreis", "verändert")] if s.markt == "monopol" else [])
    else:
        if "saettigung" not in thema:
            pool[ZUNAHME].append(("die Sättigungsmenge", "verändert"))
        if "erloes" not in thema:
            pool[ZUNAHME].append(("der maximale Erlös", "verändert"))
    return {
        richtig: [k for k in kennzahlen if k[0] not in belegt["einfluss"]]
        for richtig, kennzahlen in pool.items()
    }


def _einfluss_frage(nummer: int):
    """Einflussfrage, deren Lösung reihum Zunahme, keine Änderung und Abnahme ist."""

    def frage(s: _Schar, rng, belegt):
        pool = _einfluss_kennzahlen(s, belegt)
        for versatz in range(len(_WUNSCH)):
            richtig = _WUNSCH[(nummer + versatz) % len(_WUNSCH)]
            if pool[richtig]:
                kennzahl, verb = rng.choice(pool[richtig])
                belegt["einfluss"].add(kennzahl)
                return (
                    f"Geben Sie an, wie sich {kennzahl} {verb}, wenn ${s.sym}$ größer wird.",
                    _mc_einfluss(richtig),
                )
        return None

    return frage


# ── Einleitung ───────────────────────────────────────────────────────────────

def _kopf(wert: Fraction) -> str:
    return "" if wert == 1 else _fmt(wert)


def _einleitung(s: _Schar, szenario) -> str:
    sym = s.sym
    bereich = f"{_fmt(s.lo)}\\le {sym}\\le {_fmt(s.hi)}"
    k3 = _kopf(s.k3)
    k0 = _signed_term(float(s.k0), "")
    if s.art == "Q":
        kosten = f"K_{sym}(x)={k3}x^3-{sym}x^2{_signed_term(float(s.k1), 'x')}{k0}"
        grund = "vom eingesetzten Fertigungsverfahren"
    elif s.art == "L":
        kosten = f"K_{sym}(x)={k3}x^3{_signed_term(float(s.k2), 'x^2')}+{sym}x{k0}"
        grund = "von den Rohstoffpreisen"
    else:
        kosten = (
            f"K(x)={k3}x^3{_signed_term(float(s.k2), 'x^2')}{_signed_term(float(s.k1), 'x')}{k0}"
        )

    if s.art == "H":
        mitte = (
            f"Die Preis-Absatz-Funktion $p_{sym}$ mit $p_{sym}(x)=-{_kopf(s.b)}x+{sym}$ und ${bereich}$ "
            f"hängt über den Parameter ${sym}$ von der Konjunktur ab. "
            f"Für die Herstellung gilt die Kostenfunktion ${kosten}$."
        )
    else:
        if s.markt == "polypol":
            preis = f"Der Marktpreis beträgt {_fmt(s.h)} GE/ME, die Kapazitätsgrenze {s.kap} ME."
        else:
            preis = f"Die Preis-Absatz-Funktion lautet $p(x)=-{_kopf(s.b)}x+{_fmt(s.h)}$."
        mitte = (
            f"Die Kosten werden durch die Funktion $K_{sym}$ mit ${kosten}$ und ${bereich}$ beschrieben. "
            f"Der Wert des Parameters ${sym}$ hängt {grund} ab. {preis}"
        )

    return (
        f"{szenario.satz(s.markt)} {mitte} "
        "Dabei ist $x$ die Menge in ME, Preise sind in GE/ME und Kosten in GE angegeben. "
        "Runden Sie auf zwei Nachkommastellen."
    )


# ── Generator ────────────────────────────────────────────────────────────────

# Reihenfolge der Varianten: Schar und Marktform wechseln ab.
VARIANTEN = (
    ("Q", "polypol"),
    ("L", "monopol"),
    ("H", "monopol"),
    ("Q", "monopol"),
    ("L", "polypol"),
)


class EconomicPolynomialParameterGenerator(TaskGenerator):
    """Funktionenscharen: Parameter bestimmen und seinen Einfluss auf Kennzahlen beurteilen."""

    generator_key = "analysis.ganzrationale_oekonomische_funktionen.funktionen_mit_parameter"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        szenarien = szenario_folge(rng, count)
        anzahl = {art: 0 for art in KENNZAHL_FRAGEN}
        tasks: list[Task] = []
        used: set = set()

        while len(tasks) < count:
            index = len(tasks)
            art, markt = VARIANTEN[index % len(VARIANTEN)]
            sym = SYMBOLE[index % len(SYMBOLE)]
            auswahl = _fragen_auswahl(art, anzahl[art], index)

            for _ in range(4000):
                schar = _basis(rng, art, markt, sym)
                if schar is None:
                    continue
                key = (art, markt, schar.k3, schar.k2, schar.k1, schar.k0, schar.b, schar.h)
                if key in used:
                    continue
                belegt = _neu_belegt()
                teile = []
                for frage in auswahl:
                    ergebnis = frage(schar, rng, belegt)
                    if ergebnis is None:
                        break
                    teile.append(ergebnis)
                if len(teile) == len(auswahl):
                    used.add(key)
                    break
            else:
                raise ValueError("Konnte keine passende Funktionenschar erzeugen.")

            anzahl[art] += 1
            tasks.append(
                Task(
                    einleitung=_einleitung(schar, szenarien[index]),
                    fragen=[f for f, _ in teile],
                    antworten=[a for _, a in teile],
                )
            )

        return tasks
