"""Parameterbereich bestimmen, in dem eine Kostenfunktion ertragsgesetzlich ist.

Grundidee jeder Aufgabe: Geprüft wird die Monotonie. Die Nullstellen von K_a'
lauten x = x_s ± sqrt(D(a)); K_a ist genau dann monoton wachsend, wenn der Term
unter der Wurzel nicht positiv ist, D(a) <= 0. Das führt auf eine lineare oder
quadratische Ungleichung in a. Fixkosten und Leitkoeffizient sind immer positiv;
die Wendestelle hängt nur in den Scharen Q-/Q+ vom Parameter ab.

Scharen (k3 > 0, k0 > 0, w = Wendestelle > 0):

- L : K_a(x) = k3·x³ − 3k3w·x² + m·a·x + k0     D <= 0  ⇔  a >= 3k3w²/m           (linear)
- L2: K_a(x) = k3·x³ − 3k3w·x² + m·a²·x + k0    D <= 0  ⇔  a <= −r oder a >= r     (quadratisch)
- Q-: K_a(x) = k3·x³ − a·x² + k1·x + k0         D <= 0  ⇔  −r <= a <= r, x_w > 0 ⇔ a > 0
- Q+: K_a(x) = k3·x³ + a·x² + k1·x + k0         D <= 0  ⇔  −r <= a <= r, x_w > 0 ⇔ a < 0
- N : K_a(x) = k3·x³ − 3k3w·x² − m·a²·x + k0    D > 0 für alle a: nie ertragsgesetzlich

Antwort: Single Choice mit vier Optionen; die Distraktoren entstehen aus
typischen Fehlern (Ungleichung falsch herum, Faktor oder Wurzel vergessen,
negative Lösung vergessen, Wendestelle nicht geprüft). Gerechnet wird exakt mit
Brüchen.
"""

from __future__ import annotations

import random
from fractions import Fraction as F

from aufgaben.core.latex import fmt
from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator

SYMBOLE = ("a", "a", "c", "t")
# Reihenfolge der Scharen in der Sammlung (20 Aufgaben)
FOLGE = ("L", "Q-", "L2", "L", "Q-", "N", "L", "Q+", "L2", "Q-",
         "L", "L2", "Q+", "L", "Q-", "N", "L2", "L", "Q+", "Q-")

K3_WERTE = (F(1), F(1), F(2), F(1, 2), F(1, 5), F(1, 10))
K0_WERTE = (40, 50, 60, 75, 80, 90, 100, 120, 150, 200)


def _sig_ok(value: F, max_sig: int = 2) -> bool:
    """Höchstens zwei zählende Stellen und höchstens eine Nachkommastelle."""
    if (value * 10).denominator != 1:
        return False
    digits = str(abs(value * 10).numerator).rstrip("0")
    return len(digits) <= max_sig


def _n(value: F) -> str:
    return fmt(float(value))


def _term(k3: F, x2: str, x1: str, k0: int) -> str:
    k3s = "" if k3 == 1 else _n(k3)
    return f"{k3s}x^3{x2}{x1}+{k0}"


def _coeff(value: F, var: str) -> str:
    sign = "+" if value > 0 else "-"
    mag = abs(value)
    return f"{sign}{'' if mag == 1 else _n(mag)}{var}"


def _mc(rng: random.Random, richtig: str, falsch: list[str]) -> str:
    assert len(set([richtig] + falsch)) == 4, (richtig, falsch)
    optionen = [f"={richtig}"] + falsch
    rng.shuffle(optionen)
    return "{1:MC:~" + "~".join(optionen) + "}"


def _ge(s: str, v: F) -> str:
    return f"\\( {s}\\geq {_n(v)} \\)"


def _le(s: str, v: F) -> str:
    return f"\\( {s}\\leq {_n(v)} \\)"


def _aussen(s: str, v: F) -> str:
    return f"\\( {s}\\leq -{_n(v)} \\) oder \\( {s}\\geq {_n(v)} \\)"


def _innen(s: str, v: F) -> str:
    return f"\\( -{_n(v)}\\leq {s}\\leq {_n(v)} \\)"


def _kein(s: str) -> str:
    return f"für kein \\( {s} \\)"


# ---------------------------------------------------------------------------
# Kandidaten je Schar
# ---------------------------------------------------------------------------

def _kandidaten_wendestelle_fest(quadratisch: bool) -> list[tuple]:
    """(k3, w, m, r) mit r = 3k3w²/m (L) bzw. r² = 3k3w²/m (L2, N)."""
    out = []
    for k3 in sorted(set(K3_WERTE)):
        for w in (2, 3, 4, 5, 6, 8, 10):
            k2 = 3 * k3 * w
            if not _sig_ok(k2) or k2 < 1:
                continue
            for m in (F(1), F(2), F(3)):
                s = 3 * k3 * w * w / m
                if quadratisch:
                    r = _wurzel(s)
                    if r is None or r < 2 or r > 20:
                        continue
                    out.append((k3, w, m, r))
                else:
                    if s.denominator != 1 and (s * 2).denominator != 1:
                        continue
                    if not _sig_ok(s) or s < 3:
                        continue
                    out.append((k3, w, m, s))
    return out


def _wurzel(s: F) -> F | None:
    for q in range(1, 41):
        r = F(q, 2)
        if r * r == s:
            return r
    return None


def _kandidaten_q() -> list[tuple]:
    """(k3, k1, r) mit r² = 3k3·k1."""
    out = []
    for k3 in sorted(set(K3_WERTE)):
        for r in range(3, 16):
            k1 = F(r * r) / (3 * k3)
            if k1.denominator == 1 and _sig_ok(k1) and 5 <= k1 <= 200:
                out.append((k3, k1, F(r)))
    return out


# ---------------------------------------------------------------------------
# Generator
# ---------------------------------------------------------------------------

class ErtragsgesetzlicheKostenNachweisParameterGenerator(TaskGenerator):
    """Parameterbereich für einen ertragsgesetzlichen Verlauf (Single Choice)."""

    generator_key = "analysis.ertragsgesetzliche_kostenfunktionen.nachweis_parameter"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        pools = {
            # L abwechselnd ohne Vorfaktor (Form wie im Abitur: c·x) und mit Vorfaktor
            "L": [k for k in _kandidaten_wendestelle_fest(False) if k[2] == 1],
            "Lm": [k for k in _kandidaten_wendestelle_fest(False) if k[2] != 1],
            "L2": _kandidaten_wendestelle_fest(True),
            "Q": _kandidaten_q(),
        }
        for pool in pools.values():
            rng.shuffle(pool)
        zaehler = {"L": 0, "Lm": 0, "L2": 0, "Q": 0}
        l_nr = 0

        def ziehe(name: str):
            pool = pools[name]
            wert = pool[zaehler[name] % len(pool)]
            zaehler[name] += 1
            return wert

        tasks = []
        for i in range(count):
            art = FOLGE[i % len(FOLGE)]
            s = SYMBOLE[i % len(SYMBOLE)]
            k0 = rng.choice(K0_WERTE)
            if art == "L":
                k3, w, m, r = ziehe("L" if l_nr % 2 == 0 else "Lm")
                l_nr += 1
                x2 = _coeff(-3 * k3 * w, "x^2")
                x1 = "+" + ("" if m == 1 else _n(m)) + f"{s}x"
                richtig = _ge(s, r)
                falsch_faktor = F(w * w) if F(w * w) != r else F(w)
                falsch = [_le(s, r), _ge(s, falsch_faktor), _kein(s)]
                self._pruefe(k3, lambda a: -3 * k3 * w, lambda a: m * a, lambda a: a >= r)
            elif art in ("L2", "N"):
                k3, w, m, r = ziehe("L2")
                x2 = _coeff(-3 * k3 * w, "x^2")
                faktor = "" if m == 1 else _n(m)
                if art == "L2":
                    x1 = f"+{faktor}{s}^2x"
                    richtig = _aussen(s, r)
                    falsch = [_ge(s, r), _innen(s, r), _aussen(s, r * r)]
                    self._pruefe(k3, lambda a: -3 * k3 * w, lambda a: m * a * a,
                                 lambda a: a <= -r or a >= r)
                else:
                    x1 = f"-{faktor}{s}^2x"
                    richtig = _kein(s)
                    falsch = [_innen(s, r), _aussen(s, r), f"für alle \\( {s} \\)"]
                    self._pruefe(k3, lambda a: -3 * k3 * w, lambda a: -m * a * a,
                                 lambda a: False)
            else:  # Q- / Q+
                k3, k1, r = ziehe("Q")
                x1 = _coeff(k1, "x")
                if art == "Q-":
                    x2 = f"-{s}x^2"
                    richtig = f"\\( 0<{s}\\leq {_n(r)} \\)"
                    falsch = [_innen(s, r), _aussen(s, r), f"\\( 0<{s}\\leq {_n(r * r)} \\)"]
                    self._pruefe(k3, lambda a: -a, lambda a: k1, lambda a: 0 < a <= r)
                else:
                    x2 = f"+{s}x^2"
                    richtig = f"\\( -{_n(r)}\\leq {s}<0 \\)"
                    falsch = [_innen(s, r), f"\\( 0<{s}\\leq {_n(r)} \\)", _aussen(s, r)]
                    self._pruefe(k3, lambda a: a, lambda a: k1, lambda a: -r <= a < 0)

            funktion = f"K_{s}(x)={_term(k3, x2, x1, k0)}"
            tasks.append(Task(
                einleitung=(
                    f"Gegeben ist die Funktionenschar $ K_{s} $ mit $$ {funktion} $$"
                    f"Dabei ist $ {s}\\in\\mathbb{{R}} $ und $ x\\geq 0 $."
                ),
                fragen=[
                    f"Bestimmen Sie die Werte von $ {s} $, für die $ K_{s} $ eine "
                    f"ertragsgesetzliche Kostenfunktion ist."
                ],
                antworten=[_mc(rng, richtig, falsch)],
            ))
        return tasks

    @staticmethod
    def _pruefe(k3: F, k2_von, k1_von, soll) -> None:
        """Kontrolle am Raster: ertragsgesetzlich ⇔ D <= 0 und x_w > 0 (k0 > 0, k3 > 0)."""
        for zehntel in range(-400, 401):
            a = F(zehntel, 10)
            k2, k1 = k2_von(a), k1_von(a)
            # K' = 3k3x² + 2k2x + k1 ist überall >= 0 ⇔ Diskriminante (2k2)² − 12k3k1 <= 0
            monoton = 4 * k2 * k2 - 12 * k3 * k1 <= 0
            wende = -k2 / (3 * k3) > 0
            assert (monoton and wende) == soll(a), (k3, a)
