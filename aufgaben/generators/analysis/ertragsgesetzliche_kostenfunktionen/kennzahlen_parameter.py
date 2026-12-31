"""Kostenkennzahlen (Betriebsminimum, Betriebsoptimum, Preisuntergrenzen) mit Parameter.

Jede Aufgabe beschreibt eine ertragsgesetzliche Kostenfunktion, in der genau ein
Koeffizient durch einen Parameter ersetzt ist:

- Schar Q: Parameter vor x² (Abitur-Form),  K_a(x) = k3·x³ − a·x² + k1·x + k0
- Schar L: Parameter vor x,                 K_a(x) = k3·x³ + k2·x² + a·x + k0
- Schar F: Parameter als Fixkosten,         K_a(x) = k3·x³ + k2·x² + k1·x + a

Formeln (k_v = K_v/x, k = K/x):

- Betriebsminimum  x_BM = −k2/(2k3),  kurzfristige Preisuntergrenze KPU = k1 − k2²/(4k3)
- Betriebsoptimum: k'(x) = 0  ⇔  2k3·x³ + k2·x² − k0 = 0 (eine positive Lösung, rechts von x_BM)
- langfristige Preisuntergrenze LPU = k(x_BO) = K'(x_BO)

Schar Q: x_BM = a/(2k3), KPU = k1 − a²/(4k3), Parameter aus x_BO: a = 2k3·x0 − k0/x0².
Schar L: x_BM fest, KPU = a − k2²/(4k3), x_BO fest.
Schar F: x_BM und KPU fest, Parameter aus x_BO: a = x0²·(2k3·x0 + k2);
         LPU < P ⇔ x_BO < x1 mit K'(x1) = P.

Der Parameterbereich ist so gewählt, dass K_a für alle Werte ertragsgesetzlich ist.
Teilfragen sind unabhängig voneinander lösbar; Parameterwerte und Mengen werden je
Aufgabe nicht doppelt verwendet. Gerechnet wird exakt mit Brüchen, nur das
Betriebsoptimum (Gleichung dritten Grades) numerisch.
"""

from __future__ import annotations

from collections import Counter
import math
import random
from dataclasses import dataclass
from fractions import Fraction

from aufgaben.core.models import Task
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
from aufgaben.generators.analysis.shared_numbers import uniform_sig
from aufgaben.generators.base import TaskGenerator

SYMBOLE = ("a", "a", "c", "t")
ZUNAHME, ABNAHME, GLEICH = "Zunahme", "Abnahme", "keine Änderung"
X_TOL = 0.1

BM, KPU, BO, LPU, XW = "bm", "kpu", "bo", "lpu", "xw"
NAMEN = {
    BM: "das Betriebsminimum",
    KPU: "die kurzfristige Preisuntergrenze",
    BO: "das Betriebsoptimum",
    LPU: "die langfristige Preisuntergrenze",
    XW: "die Menge beim Übergang vom degressiven zum progressiven Kostenanstieg",
}
# Reaktion der Kennzahlen auf einen größeren Parameter
EINFLUSS = {
    "Q": {BM: ZUNAHME, KPU: ABNAHME, BO: ZUNAHME, LPU: ABNAHME, XW: ZUNAHME},
    "L": {BM: GLEICH, KPU: ZUNAHME, BO: GLEICH, LPU: ZUNAHME, XW: GLEICH},
    "F": {BM: GLEICH, KPU: GLEICH, BO: ZUNAHME, LPU: ZUNAHME, XW: GLEICH},
}
# Bedeutung des Parameters bewusst allgemein: Bei Q senkt ein größerer Wert die Kosten,
# ein konkreter Kostentreiber (z. B. Energiepreis) passte sachlich nicht.
BEDEUTUNG = {
    "Q": "Der Parameter ${sym}$ beschreibt die Produktionsbedingungen.",
    "L": "Der Parameter ${sym}$ beschreibt die Produktionsbedingungen.",
    "F": "Der Parameter ${sym}$ gibt die Fixkosten an.",
}
MAX_BO_WIEDERHOLUNG = 2  # gleiche vorgegebene Menge im Betriebsoptimum höchstens so oft je Batch


def _f(value) -> Fraction:
    return Fraction(str(round(float(value), 8)))


def _fmt(value) -> str:
    return _format_number(round(float(value), 4))


def _zwei_nks(value: Fraction) -> bool:
    return (value * 100).denominator == 1


def _runde2(value: float) -> float:
    """Kaufmännisch auf zwei Nachkommastellen, wie im Aufgabentext verlangt."""
    return math.floor(round(value * 100, 6) + 0.5) / 100


def _p_tol(value: float) -> float:
    return max(0.01, 0.003 * abs(value))


def _y_tol(value: float) -> float:
    return max(0.05, 0.003 * abs(value))


def _mc(rng: random.Random, richtig: str, falsch: list[str]) -> str:
    assert len(set([richtig] + falsch)) == len(falsch) + 1, (richtig, falsch)
    optionen = [f"={richtig}"] + list(falsch)
    rng.shuffle(optionen)
    return "{1:MC:~" + "~".join(optionen) + "}"


def _mc_einfluss(richtig: str) -> str:
    return "{1:MC:~" + "~".join(f"={o}" if o == richtig else o for o in (ZUNAHME, ABNAHME, GLEICH)) + "}"


def _vielfaches(faktor: Fraction, sym: str) -> str:
    n, d = faktor.numerator, faktor.denominator
    if d == 1:
        return sym if n == 1 else f"{n}{sym}"
    if n == 1:
        return f"\\frac{{{sym}}}{{{d}}}"
    return f"\\frac{{{n}}}{{{d}}}{sym}"


def _raster(lo: float, hi: float, schritt: Fraction = Fraction(1, 2)) -> list[Fraction]:
    """Vielfache von schritt im offenen Intervall (lo; hi)."""
    werte = []
    k = math.floor(lo / schritt) + 1
    while k * schritt < hi:
        werte.append(k * schritt)
        k += 1
    return werte


@dataclass
class _Schar:
    art: str
    sym: str
    k3: Fraction
    k2: Fraction
    k1: Fraction
    k0: Fraction
    lo: Fraction = Fraction(0)
    hi: Fraction = Fraction(0)

    def koeff(self, a: Fraction) -> tuple[Fraction, Fraction, Fraction, Fraction]:
        if self.art == "Q":
            return self.k3, -a, self.k1, self.k0
        if self.art == "L":
            return self.k3, self.k2, a, self.k0
        return self.k3, self.k2, self.k1, a

    def bm(self, a) -> Fraction:
        k3, k2, _, _ = self.koeff(a)
        return -k2 / (2 * k3)

    def kpu(self, a) -> Fraction:
        k3, k2, k1, _ = self.koeff(a)
        return k1 - k2 * k2 / (4 * k3)

    def xw(self, a) -> Fraction:
        k3, k2, _, _ = self.koeff(a)
        return -k2 / (3 * k3)

    def bo(self, a) -> float:
        k3, k2, _, k0 = (float(v) for v in self.koeff(a))
        f = lambda x: 2 * k3 * x ** 3 + k2 * x ** 2 - k0
        links = max(float(self.bm(a)), 1e-6)
        rechts = links + 1
        while f(rechts) < 0:
            rechts *= 2
        return _bisection_root(f, links, rechts)

    def k(self, x: float, a) -> float:
        k3, k2, k1, k0 = (float(v) for v in self.koeff(a))
        return k3 * x * x + k2 * x + k1 + k0 / x

    def lpu(self, a) -> float:
        return self.k(self.bo(a), a)

    def grenzkosten(self, x, a) -> Fraction:
        k3, k2, k1, _ = self.koeff(a)
        return 3 * k3 * x * x + 2 * k2 * x + k1

    def im_bereich(self, a: Fraction | None) -> bool:
        return a is not None and self.lo < a < self.hi and _zwei_nks(a)

    def ertragsgesetzlich(self, a) -> bool:
        k3, k2, k1, k0 = self.koeff(a)
        return k3 > 0 and k0 > 0 and k2 < 0 and k2 * k2 <= 3 * k3 * k1


# ── Basis ────────────────────────────────────────────────────────────────────

def _basis(rng: random.Random, art: str, sym: str) -> _Schar | None:
    k3 = _f(rng.choice([0.1, 0.2, 0.25, 0.5, 1.0, 2.0]))
    w = rng.choice([2, 3, 4, 5, 6, 8, 10])          # Wendestelle der Grundfunktion
    k2 = -3 * k3 * w
    if not _has_max_sig_digits(float(k2), 2):
        return None
    k1_min = 3 * k3 * w * w                           # Monotoniegrenze für k1
    try:
        k1 = _f(uniform_sig(rng, 1.2 * float(k1_min), 2.2 * float(k1_min)))
        k0 = _f(uniform_sig(rng, 20.0, 400.0))
        if art == "Q":
            grenze = math.sqrt(3 * float(k3) * float(k1))   # ertragsgesetzlich für 0 < a ≤ grenze
            lo = uniform_sig(rng, 0.45 * grenze, 0.65 * grenze)
            hi = uniform_sig(rng, 0.85 * grenze, 0.99 * grenze)
        elif art == "L":
            lo = uniform_sig(rng, float(k1_min), 1.2 * float(k1_min))
            hi = uniform_sig(rng, 1.8 * float(k1_min), 2.8 * float(k1_min))
        else:
            lo = uniform_sig(rng, 0.4 * float(k0), 0.7 * float(k0))
            hi = uniform_sig(rng, 1.4 * float(k0), 2.0 * float(k0))
    except ValueError:
        return None
    s = _Schar(art, sym, k3, k2, k1, k0, _f(lo), _f(hi))
    if not s.lo < s.hi:
        return None
    # Kontrolle am Raster: ertragsgesetzlich, Kennzahlen plausibel, Einfluss wie in EINFLUSS
    werte = [s.lo + (s.hi - s.lo) * Fraction(i, 8) for i in range(9)]
    for a in werte:
        if not s.ertragsgesetzlich(a) or s.kpu(a) <= 0 or not 1 <= s.bo(a) <= 60:
            return None
    reihen = {
        BM: [float(s.bm(a)) for a in werte], KPU: [float(s.kpu(a)) for a in werte],
        BO: [s.bo(a) for a in werte], LPU: [s.lpu(a) for a in werte],
        XW: [float(s.xw(a)) for a in werte],
    }
    for kennzahl, folge in reihen.items():
        soll = EINFLUSS[art][kennzahl]
        paare = list(zip(folge, folge[1:]))
        ok = {
            ZUNAHME: all(b > a + 1e-9 for a, b in paare),
            ABNAHME: all(b < a - 1e-9 for a, b in paare),
            GLEICH: all(abs(b - a) < 1e-9 for a, b in paare),
        }[soll]
        if not ok:
            return None
    # Betriebsoptimum soll sich bei Q und F spürbar verschieben
    if art in ("Q", "F") and reihen[BO][-1] - reihen[BO][0] < 1:
        return None
    return s


# ── Fragen: jede liefert (frage, antwort) oder None ───────────────────────────

def _neu_belegt(bo_genutzt: Counter) -> dict:
    return {"a": set(), "x": set(), "thema": set(), "bo_genutzt": bo_genutzt, "bo_x0": None}


def _f_bm_term(s: _Schar, rng, belegt):
    """Q: Betriebsminimum in Abhängigkeit vom Parameter, x_BM = a/(2k3)."""
    r = 1 / (2 * s.k3)
    falsch = [f for f in dict.fromkeys([1 / s.k3, 1 / (3 * s.k3), 1 / (4 * s.k3), 2 * s.k3]) if f != r][:3]
    zeile = lambda f: f"\\( x_{{BM}}={_vielfaches(f, s.sym)} \\)"
    belegt["thema"].add(BM)
    return (
        f"Bestimme das Betriebsminimum in Abhängigkeit von ${s.sym}$.",
        _mc(rng, zeile(r), [zeile(f) for f in falsch]),
    )


def _kpu_q_zeile(s: _Schar, konst: Fraction, faktor: Fraction, vz: str, potenz: str) -> str:
    return f"\\( KPU={_fmt(konst)}{vz}{_vielfaches(faktor, s.sym + potenz)} \\)"


def _f_kpu_term(s: _Schar, rng, belegt):
    """Q: KPU = k1 − a²/(4k3);  L: KPU = a − k2²/(4k3)."""
    belegt["thema"].add(KPU)
    if s.art == "Q":
        c = 1 / (4 * s.k3)
        richtig = _kpu_q_zeile(s, s.k1, c, "-", "^2")
        falsch = [
            _kpu_q_zeile(s, s.k1, c, "+", "^2"),          # Vorzeichenfehler
            _kpu_q_zeile(s, s.k1, 1 / (2 * s.k3), "-", "^2"),  # k_v(x_BM) falsch zusammengefasst
            _kpu_q_zeile(s, s.k1, 1 / (2 * s.k3), "-", ""),    # x_BM statt k_v(x_BM)
        ]
    else:
        c = s.k2 * s.k2 / (4 * s.k3)
        zeile = lambda t: f"\\( KPU={t} \\)"
        richtig = zeile(f"{s.sym}-{_fmt(c)}")
        falsch = [
            zeile(f"{s.sym}+{_fmt(c)}"),
            zeile(f"{s.sym}-{_fmt(2 * c)}"),
            zeile(f"{_fmt(c)}-{s.sym}"),
        ]
    return (
        f"Bestimme die kurzfristige Preisuntergrenze in Abhängigkeit von ${s.sym}$.",
        _mc(rng, richtig, falsch),
    )


def _f_param_bm(s: _Schar, rng, belegt):
    """Q: Parameter aus vorgegebenem Betriebsminimum, a = 2k3·x0."""
    kandidaten = _raster(float(s.lo / (2 * s.k3)), float(s.hi / (2 * s.k3)))
    rng.shuffle(kandidaten)
    for x0 in kandidaten:
        a = 2 * s.k3 * x0
        if not s.im_bereich(a) or a in belegt["a"] or x0 in belegt["x"]:
            continue
        belegt["a"].add(a)
        belegt["x"].add(x0)
        belegt["thema"].add(BM)
        return (
            f"Das Betriebsminimum soll bei {_fmt(x0)} ME liegen. Bestimme den zugehörigen Wert von ${s.sym}$.",
            _num_tol(float(a), _p_tol(float(a))),
        )
    return None


def _a_aus_kpu(s: _Schar, p: Fraction) -> Fraction | None:
    """Parameterwert mit KPU = p (Q: positive Lösung)."""
    if s.art == "L":
        return p + s.k2 * s.k2 / (4 * s.k3)
    quadrat = 4 * s.k3 * (s.k1 - p)
    if quadrat <= 0:
        return None
    for q in range(1, 4000):
        a = Fraction(q, 100)
        if a * a == quadrat:
            return a
        if a * a > quadrat:
            return None
    return None


def _kpu_kandidaten(s: _Schar, rng) -> list[tuple[Fraction, Fraction]]:
    """(p, a) mit KPU(a) = p, a im Bereich, p und a mit höchstens zwei Nachkommastellen."""
    paare = []
    if s.art == "Q":
        for a in _raster(float(s.lo), float(s.hi), Fraction(1, 10)):
            p = s.kpu(a)
            if _zwei_nks(p) and _has_max_sig_digits(float(p), 3):
                paare.append((p, a))
    else:
        for p in _raster(float(s.kpu(s.lo)), float(s.kpu(s.hi)), Fraction(1, 2)):
            a = _a_aus_kpu(s, p)
            if s.im_bereich(a):
                paare.append((p, a))
    rng.shuffle(paare)
    return paare


def _f_param_kpu(s: _Schar, rng, belegt):
    """Parameter aus vorgegebener kurzfristiger Preisuntergrenze."""
    for p, a in _kpu_kandidaten(s, rng):
        if a in belegt["a"] or not s.im_bereich(a):
            continue
        belegt["a"].add(a)
        belegt["thema"].add(KPU)
        return (
            f"Die kurzfristige Preisuntergrenze soll {_fmt(p)} GE/ME betragen. "
            f"Bestimme den zugehörigen Wert von ${s.sym}$.",
            _num_tol(float(a), _p_tol(float(a))),
        )
    return None


def _bereich_antwort(s: _Schar, richtig: str, grenze: Fraction) -> str:
    optionen = "~".join(f"={o}" if o == richtig else o for o in ("kleiner als", "größer als"))
    return f"$ {s.sym} $ {{1:MC:~{optionen}}} " + _num_tol(float(grenze), _p_tol(float(grenze)))


def _gegenteil(richtung: str) -> str:
    return "kleiner als" if richtung == "größer als" else "größer als"


def _f_bereich_kpu(s: _Schar, rng, belegt, lage: str = "unter"):
    """Parameterbereich, in dem die KPU unter bzw. über einem Konkurrenzpreis liegt (Abitur 2024: unter)."""
    for p, a in _kpu_kandidaten(s, rng):
        if a in belegt["a"] or not s.im_bereich(a):
            continue
        belegt["a"].add(a)
        belegt["thema"].add(KPU)
        # KPU fällt (Q) bzw. steigt (L) mit dem Parameter
        richtig = "größer als" if EINFLUSS[s.art][KPU] == ABNAHME else "kleiner als"
        if lage == "über":
            richtig = _gegenteil(richtig)
        return (
            f"Ein Konkurrent bietet das Produkt für {_fmt(p)} GE/ME an. Bestimme die Werte von "
            f"${s.sym}$, für die die kurzfristige Preisuntergrenze {lage} diesem Preis liegt.",
            _bereich_antwort(s, richtig, a),
        )
    return None


def _a_aus_bo(s: _Schar, x0: Fraction) -> Fraction:
    if s.art == "Q":
        return 2 * s.k3 * x0 - s.k0 / (x0 * x0)
    return x0 * x0 * (2 * s.k3 * x0 + s.k2)          # Schar F


def _f_param_bo(s: _Schar, rng, belegt):
    """Q, F: Parameter aus vorgegebenem Betriebsoptimum."""
    bo_lo, bo_hi = sorted((s.bo(s.lo), s.bo(s.hi)))
    kandidaten = _raster(bo_lo, bo_hi)
    rng.shuffle(kandidaten)
    for x0 in kandidaten:
        a = _a_aus_bo(s, x0)
        if not s.im_bereich(a) or a in belegt["a"] or x0 in belegt["x"]:
            continue
        if belegt["bo_genutzt"][x0] >= MAX_BO_WIEDERHOLUNG:
            continue
        assert abs(s.bo(a) - float(x0)) < 1e-6
        belegt["bo_x0"] = x0
        belegt["a"].add(a)
        belegt["x"].add(x0)
        belegt["thema"].add(BO)
        return (
            f"Das Betriebsoptimum soll bei {_fmt(x0)} ME liegen. Bestimme den zugehörigen Wert von ${s.sym}$.",
            _num_tol(float(a), _p_tol(float(a))),
        )
    return None


def _f_bereich_lpu(s: _Schar, rng, belegt, lage: str = "unter"):
    """F: LPU < P ⇔ x_BO < x1 mit K'(x1) = P ⇔ a < x1²·(2k3·x1 + k2)."""
    bo_lo, bo_hi = sorted((s.bo(s.lo), s.bo(s.hi)))
    kandidaten = _raster(bo_lo, bo_hi)
    rng.shuffle(kandidaten)
    for x1 in kandidaten:
        a = _a_aus_bo(s, x1)
        p = s.grenzkosten(x1, a)
        if not s.im_bereich(a) or a in belegt["a"] or x1 in belegt["x"] or not _zwei_nks(p):
            continue
        assert abs(s.lpu(a) - float(p)) < 1e-6
        belegt["a"].add(a)
        belegt["x"].add(x1)
        belegt["thema"].add(LPU)
        return (
            f"Der Marktpreis beträgt {_fmt(p)} GE/ME. Bestimme die Werte von ${s.sym}$, für die "
            f"die langfristige Preisuntergrenze {lage} dem Marktpreis liegt.",
            _bereich_antwort(s, "kleiner als" if lage == "unter" else "größer als", a),
        )
    return None


def _f_bm_wert(s: _Schar, rng, belegt):
    """L, F: Das Betriebsminimum hängt nicht vom Parameter ab."""
    belegt["thema"].add(BM)
    return ("Bestimme das Betriebsminimum.", _num_tol(float(s.bm(s.lo)), X_TOL))


def _f_kpu_wert(s: _Schar, rng, belegt):
    """F: Die kurzfristige Preisuntergrenze hängt nicht von den Fixkosten ab."""
    belegt["thema"].add(KPU)
    kpu = float(s.kpu(s.lo))
    return ("Bestimme die kurzfristige Preisuntergrenze.", _num_tol(_runde2(kpu), _y_tol(kpu)))


def _f_lpu_fest(s: _Schar, rng, belegt):
    """L: langfristige Preisuntergrenze für einen festen Parameterwert."""
    kandidaten = sorted({uniform_sig(rng, float(s.lo), float(s.hi)) for _ in range(40)})
    rng.shuffle(kandidaten)
    for wert in kandidaten:
        a = _f(wert)
        if a in belegt["a"] or not s.lo <= a <= s.hi:
            continue
        belegt["a"].add(a)
        belegt["thema"].add(LPU)
        lpu = s.lpu(a)
        return (
            f"Bestimme die langfristige Preisuntergrenze für ${s.sym}={_fmt(a)}$.",
            _num_tol(_runde2(lpu), _y_tol(lpu)),
        )
    return None


_WUNSCH = (ZUNAHME, GLEICH, ABNAHME)


def _einfluss_frage(nummer: int):
    """Einflussfrage, deren Lösung möglichst reihum wechselt; ohne schon gefragte Kennzahlen."""

    def frage(s: _Schar, rng, belegt):
        frei = [k for k in NAMEN if k not in belegt["thema"]]
        for versatz in range(len(_WUNSCH)):
            richtig = _WUNSCH[(nummer + versatz) % len(_WUNSCH)]
            passend = [k for k in frei if EINFLUSS[s.art][k] == richtig]
            if passend:
                kennzahl = rng.choice(passend)
                belegt["thema"].add(kennzahl)
                return (
                    f"Gib an, wie sich {NAMEN[kennzahl]} verändert, wenn ${s.sym}$ größer wird.",
                    _mc_einfluss(richtig),
                )
        return None

    return frage


def _bereich(frage, lage: str):
    return lambda s, rng, belegt: frage(s, rng, belegt, lage)


def _fragen_auswahl(art: str, n: int, index: int) -> list:
    # Bereichsfragen wechseln je Schar zwischen „unter“ und „über“ dem Preis. Sonst stünde die Richtung
    # („größer als“ bei Q, „kleiner als“ bei L und F) mit der Lage des Parameters schon fest.
    if art == "Q":
        if n % 2 == 0:
            return [_f_bm_term, _f_param_kpu, _f_param_bo, _einfluss_frage(index), _einfluss_frage(index + 1)]
        lage = "über" if n % 4 == 1 else "unter"
        return [_f_kpu_term, _f_param_bm, _bereich(_f_bereich_kpu, lage), _f_param_bo, _einfluss_frage(index)]
    if art == "L":
        dritte = _bereich(_f_bereich_kpu, "unter" if n % 4 == 0 else "über") if n % 2 == 0 else _f_param_kpu
        return [_f_bm_wert, _f_kpu_term, dritte, _f_lpu_fest, _einfluss_frage(index)]
    return [_f_kpu_wert, _f_param_bo, _bereich(_f_bereich_lpu, "unter" if n % 2 == 0 else "über"), _einfluss_frage(index), _einfluss_frage(index + 1)]


# ── Einleitung ───────────────────────────────────────────────────────────────

def _kopf(wert: Fraction) -> str:
    return "" if wert == 1 else _fmt(wert)


def _einleitung(s: _Schar, szenario) -> str:
    sym, k3 = s.sym, _kopf(s.k3)
    if s.art == "Q":
        term = f"{k3}x^3-{sym}x^2{_signed_term(float(s.k1), 'x')}{_signed_term(float(s.k0), '')}"
    elif s.art == "L":
        term = f"{k3}x^3{_signed_term(float(s.k2), 'x^2')}+{sym}x{_signed_term(float(s.k0), '')}"
    else:
        term = f"{k3}x^3{_signed_term(float(s.k2), 'x^2')}{_signed_term(float(s.k1), 'x')}+{sym}"
    bereich = f"{_fmt(s.lo)}\\le {sym}\\le {_fmt(s.hi)}"
    return (
        f"{szenario.satz('polypol')} Die Kosten werden durch die ertragsgesetzliche Kostenfunktion "
        f"$K_{sym}$ mit $K_{sym}(x)={term}$ und ${bereich}$ beschrieben. "
        f"{BEDEUTUNG[s.art].replace('{sym}', sym)} "
        "Dabei ist $x$ die Menge in ME, Preise sind in GE/ME und Kosten in GE angegeben. "
        "Runde auf zwei Nachkommastellen."
    )


# ── Generator ────────────────────────────────────────────────────────────────

VARIANTEN = ("Q", "L", "Q", "F")


class ErtragsgesetzlicheKostenKennzahlenParameterGenerator(TaskGenerator):
    """Kostenkennzahlen in Abhängigkeit von einem Parameter."""

    generator_key = "analysis.ertragsgesetzliche_kostenfunktionen.kennzahlen_parameter"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        szenarien = szenario_folge(rng, count)
        anzahl = {art: 0 for art in EINFLUSS}
        tasks: list[Task] = []
        used: set = set()
        bo_genutzt: Counter = Counter()

        while len(tasks) < count:
            index = len(tasks)
            art = VARIANTEN[index % len(VARIANTEN)]
            sym = SYMBOLE[index % len(SYMBOLE)]
            auswahl = _fragen_auswahl(art, anzahl[art], index)
            for _ in range(4000):
                schar = _basis(rng, art, sym)
                if schar is None:
                    continue
                key = (art, schar.k3, schar.k2, schar.k1, schar.k0)
                if key in used:
                    continue
                belegt = _neu_belegt(bo_genutzt)
                teile = []
                for frage in auswahl:
                    ergebnis = frage(schar, rng, belegt)
                    if ergebnis is None:
                        break
                    teile.append(ergebnis)
                if len(teile) == len(auswahl):
                    used.add(key)
                    if belegt["bo_x0"] is not None:
                        bo_genutzt[belegt["bo_x0"]] += 1
                    break
            else:
                raise ValueError(f"Keine passende Schar für Variante {art}.")
            anzahl[art] += 1
            tasks.append(Task(
                einleitung=_einleitung(schar, szenarien[index]),
                fragen=[f for f, _ in teile],
                antworten=[a for _, a in teile],
            ))
        return tasks
