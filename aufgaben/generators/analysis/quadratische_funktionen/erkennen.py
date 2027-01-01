"""Generator 01 – Quadratische Zusammenhänge erkennen.

Je Aufgabe: zwei Wertetabellen, zwei Funktionsterme, zwei Sachsituationen.
Antwort jeweils: linear, quadratisch oder weder linear noch quadratisch.

Tabellen: gleiche x-Schritte (1 oder 2); quadratisch ⇔ zweite Differenzen konstant und ≠ 0.
Terme: Klammerterme, bei denen sich x² weghebt, sind linear (Falle).
"""

from __future__ import annotations

import random

from aufgaben.core.latex import fmt
from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.quadratische_funktionen.shared import (
    coeff_latex,
    const_latex,
    zyklus,
)

_OPT = ["linear", "quadratisch", "weder linear noch quadratisch"]
LIN, QUAD, WEDER = 0, 1, 2

# Sachsituationen: (Text, Art). Handgeprüft.
_SITUATIONEN: list[tuple[str, int]] = [
    ("Der Flächeninhalt eines Quadrats in Abhängigkeit von der Seitenlänge.", QUAD),
    ("Der Flächeninhalt eines Kreises in Abhängigkeit vom Radius.", QUAD),
    ("Der Flächeninhalt einer runden Pizza in Abhängigkeit von ihrem Durchmesser.", QUAD),
    ("Die Oberfläche eines Würfels in Abhängigkeit von der Kantenlänge.", QUAD),
    ("Ein Stein fällt aus der Ruhe nach unten. Die Fallstrecke beträgt nach $t$ Sekunden etwa $5t^2$ Meter: Fallstrecke in Abhängigkeit von der Zeit.", QUAD),
    ("Ein Rechteck hat den Umfang 20 cm: Flächeninhalt in Abhängigkeit von der Länge einer Seite.", QUAD),
    ("In einem Turnier spielt jede Mannschaft genau einmal gegen jede andere: Anzahl der Spiele in Abhängigkeit von der Anzahl der Mannschaften.", QUAD),
    ("Bei einem Treffen gibt jede Person jeder anderen genau einmal die Hand: Anzahl der Handschläge in Abhängigkeit von der Anzahl der Personen.", QUAD),
    ("Ein Kino verkauft bei 8 € Eintritt 200 Karten. Mit jedem Euro mehr werden 20 Karten weniger verkauft: Einnahmen in Abhängigkeit vom Eintrittspreis.", QUAD),
    ("Ein Ball wird senkrecht nach oben geworfen. Nach $t$ Sekunden ist er etwa $20t-5t^2$ Meter über dem Abwurfpunkt: Höhe in Abhängigkeit von der Zeit.", QUAD),
    ("Ein gleichschenklig-rechtwinkliges Dreieck: Flächeninhalt in Abhängigkeit von der Länge der Schenkel.", QUAD),
    ("Ein quadratisches Beet wird von einem 1 m breiten Weg umgeben: Fläche des Wegs und des Beets zusammen in Abhängigkeit von der Seitenlänge des Beets.", QUAD),
    ("Der Umfang eines Quadrats in Abhängigkeit von der Seitenlänge.", LIN),
    ("Der Umfang eines Kreises in Abhängigkeit vom Radius.", LIN),
    ("Ein Taxi kostet 4 € Grundgebühr und 2,50 € je Kilometer: Fahrpreis in Abhängigkeit von der Strecke.", LIN),
    ("Eine Kerze ist 20 cm hoch und brennt jede Stunde um 2 cm ab: Höhe der Kerze in Abhängigkeit von der Brenndauer.", LIN),
    ("In ein Becken fließen gleichmäßig 40 Liter Wasser je Minute: Wassermenge in Abhängigkeit von der Zeit.", LIN),
    ("Ein Zug fährt mit konstant 80 km/h: zurückgelegte Strecke in Abhängigkeit von der Fahrzeit.", LIN),
    ("Ein Rechteck ist 5 cm breit: Flächeninhalt in Abhängigkeit von der Länge.", LIN),
    ("Ein Tank enthält 600 Liter Heizöl, täglich werden 12 Liter verbraucht: Tankinhalt in Abhängigkeit von der Zeit.", LIN),
    ("Das Volumen eines Würfels in Abhängigkeit von der Kantenlänge.", WEDER),
    ("Eine Bakterienkultur verdoppelt sich jede Stunde: Anzahl der Bakterien in Abhängigkeit von der Zeit.", WEDER),
    ("Ein Kapital wird jährlich mit 3 % verzinst, die Zinsen werden mitverzinst: Kapital in Abhängigkeit von der Zeit.", WEDER),
    ("Eine Strecke von 120 km wird mit konstanter Geschwindigkeit gefahren: Fahrzeit in Abhängigkeit von der Geschwindigkeit.", WEDER),
    ("Ein Gewinn von 600 € wird gleichmäßig aufgeteilt: Anteil je Person in Abhängigkeit von der Anzahl der Personen.", WEDER),
    ("Von einem Medikament wird jede Stunde die Hälfte der noch vorhandenen Menge abgebaut: Menge im Blut in Abhängigkeit von der Zeit.", WEDER),
    ("Ein Rechteck hat den Flächeninhalt 24 cm²: Länge in Abhängigkeit von der Breite.", WEDER),
]


# ---------------------------------------------------------------------------
# Wertetabellen
# ---------------------------------------------------------------------------

def zweite_differenzen(ys: list[float]) -> list[float]:
    d1 = [ys[i + 1] - ys[i] for i in range(len(ys) - 1)]
    return [d1[i + 1] - d1[i] for i in range(len(d1) - 1)]


def art_der_tabelle(ys: list[float]) -> int:
    """Art bei gleichen x-Schritten."""
    d1 = [ys[i + 1] - ys[i] for i in range(len(ys) - 1)]
    if all(abs(v - d1[0]) < 1e-9 for v in d1):
        return LIN
    d2 = zweite_differenzen(ys)
    if all(abs(v - d2[0]) < 1e-9 for v in d2):
        return QUAD
    return WEDER


_TAB_ARTEN = ["quad", "quad", "quad_schritt", "linear", "kubisch", "verdoppeln", "ausreisser"]


def _tabelle(rng: random.Random, art: str) -> tuple[list[float], list[float], int]:
    if art in ("quad", "ausreisser"):
        start = rng.choice([-2, -1, 0])
        xs = [start + i for i in range(5)]
        a = rng.choice([-3, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 3])
        b = rng.randint(-4, 4)
        c = rng.randint(-6, 8)
        ys = [a * x * x + b * x + c for x in xs]
        if art == "ausreisser":
            i = rng.randint(1, 3)
            ys[i] += rng.choice([-2, -1, 1, 2])
            return xs, ys, WEDER
        return xs, ys, QUAD
    if art == "quad_schritt":
        s = 2
        xs = [s * i for i in range(5)]
        a = rng.choice([-1, -0.5, -0.25, 0.25, 0.5, 1])
        b = rng.randint(-3, 3)
        c = rng.randint(0, 10)
        return xs, [a * x * x + b * x + c for x in xs], QUAD
    if art == "linear":
        start = rng.choice([-2, -1, 0])
        xs = [start + i for i in range(5)]
        m = rng.choice([-4, -3, -2, -1.5, 1.5, 2, 3, 5])
        b = rng.randint(-5, 9)
        return xs, [m * x + b for x in xs], LIN
    if art == "kubisch":
        xs = [-2, -1, 0, 1, 2]
        k = rng.choice([-1, 1, 2])
        c = rng.randint(-3, 5)
        return xs, [k * x ** 3 + c for x in xs], WEDER
    if art == "verdoppeln":
        xs = [0, 1, 2, 3, 4]
        c = rng.choice([1, 2, 3, 5])
        q = rng.choice([2, 3])
        return xs, [c * q ** x for x in xs], WEDER
    raise ValueError(art)


def _zahl(value: float) -> str:
    return fmt(value).replace("-", "\u2212")


# ---------------------------------------------------------------------------
# Funktionsterme
# ---------------------------------------------------------------------------

def _lin(m: float, b: float) -> str:
    return (coeff_latex(m, "x", leading=True) + const_latex(b)) or "0"


def _klammer(k: float) -> str:
    """(x-k) bzw. (x+k)."""
    return f"(x{const_latex(-k)})"


def _term(rng: random.Random, art: str) -> tuple[str, int]:
    k = rng.choice([1, 2, 3, 4, 5])
    j = rng.choice([1, 2, 3, 4])
    if art == "nf":
        a = rng.choice([-3, -2, -0.5, 0.5, 2, 4])
        c = rng.randint(1, 9)
        if rng.random() < 0.5:
            return f"{c}{coeff_latex(a, 'x^2')}", QUAD
        return f"{coeff_latex(a, 'x^2', leading=True)}{coeff_latex(float(rng.choice([-3, -1, 2, 5])), 'x')}", QUAD
    if art == "produkt":
        m = rng.choice([2, 3])
        return f"({m}x{const_latex(-j)})(x{const_latex(k)})", QUAD
    if art == "x_mal_klammer":
        return f"x({k + 2}-x)", QUAD
    if art == "bruch":
        return f"\\frac{{x^2}}{{{rng.choice([2, 4, 5])}}}{const_latex(-k)}", QUAD
    if art == "spf":
        a = rng.choice([-2, -0.5, 0.5, 3])
        return f"{fmt(a)}{_klammer(j)}^2{const_latex(k)}", QUAD
    if art == "binom_weg":  # (x+k)² - x² = 2kx + k²
        return f"(x{const_latex(k)})^2-x^2", LIN
    if art == "ausmult_weg":  # m·x(x-k) - m·x² = -mkx
        m = rng.choice([2, 3, 4])
        return f"{m}x(x{const_latex(-k)})-{m}x^2", LIN
    if art == "linear":
        return _lin(float(rng.choice([-3, -2, 0.5, 4])), float(k)), LIN
    if art == "kubisch":
        return f"x(x{const_latex(-j)})(x{const_latex(k)})", WEDER
    if art == "x_hoch_3":
        return f"x^3{coeff_latex(float(-rng.choice([2, 3])), 'x^2')}", WEDER
    if art == "exp":
        return f"{rng.choice([2, 3, 5])}\\cdot {rng.choice([2, 3])}^x", WEDER
    if art == "kehrwert":
        return f"\\frac{{{rng.choice([4, 6, 12])}}}{{x^2}}", WEDER
    raise ValueError(art)


_TERM_QUAD = ["nf", "produkt", "x_mal_klammer", "bruch", "spf"]
_TERM_LIN = ["binom_weg", "ausmult_weg", "linear"]
_TERM_WEDER = ["kubisch", "x_hoch_3", "exp", "kehrwert"]
_TERM_ARTEN = _TERM_QUAD + _TERM_LIN + _TERM_LIN[:2] + _TERM_WEDER


class QuadratischErkennenGenerator(TaskGenerator):
    """Wertetabellen, Terme und Sachsituationen: linear, quadratisch oder weder noch."""

    generator_key = "analysis.quadratische_funktionen.quadratisch_erkennen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        tab_arten = zyklus(rng, _TAB_ARTEN, 2 * count)
        term_arten = zyklus(rng, _TERM_ARTEN, 2 * count)
        situationen = zyklus(rng, _SITUATIONEN, 2 * count)

        for i in range(count):
            bloecke = []
            antworten = []
            for name, art in zip(("f", "g"), tab_arten[2 * i:2 * i + 2]):
                xs, ys, soll = _tabelle(rng, art)
                assert art_der_tabelle(ys) == soll, (art, ys)
                bloecke.append({
                    # x-Zeile als Datenzeile, nicht als (fette) Kopfzeile: wie die Wertetabellen in Skript und Beispiel
                    "zeilen": [
                        ["$ x $"] + [_zahl(x) for x in xs],
                        [f"$ {name}(x) $"] + [_zahl(y) for y in ys],
                    ],
                })
                antworten.append(mc(_OPT, soll))

            terme = []
            for name, art in zip(("h", "k"), term_arten[2 * i:2 * i + 2]):
                term, soll = _term(rng, art)
                terme.append(f"$ {name}(x)={term} $")
                antworten.append(mc(_OPT, soll))

            s1, s2 = situationen[2 * i], situationen[2 * i + 1]
            antworten += [mc(_OPT, s1[1]), mc(_OPT, s2[1])]

            tasks.append(Task(
                einleitung=(
                    "Entscheide jeweils, ob der Zusammenhang linear, quadratisch "
                    "oder weder linear noch quadratisch ist."
                ),
                fragen=[
                    "Gib an, welche Art von Zusammenhang die Wertetabelle von $ f $ zeigt.",
                    "Gib an, welche Art von Zusammenhang die Wertetabelle von $ g $ zeigt.",
                    f"Gib an, welche Art von Funktion {terme[0]} ist.",
                    f"Gib an, welche Art von Funktion {terme[1]} ist.",
                    f"Gib an, welche Art von Zusammenhang vorliegt. {s1[0]}",
                    f"Gib an, welche Art von Zusammenhang vorliegt. {s2[0]}",
                ],
                antworten=antworten,
                visual={"type": "plot", "spec": {"type": "tabelle", "bloecke": bloecke}},
            ))

        return tasks
