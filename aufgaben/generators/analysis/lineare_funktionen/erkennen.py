"""Generator für Check 01 (lineare Zusammenhänge erkennen).

01  Linear oder nicht linear: Wertetabelle, Sachsituation  (linear-erkennen)
"""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.lineare_funktionen.shared import fmt_number

_OPTIONEN = ["linear", "nicht linear"]

# Sachsituationen in einem Satz: (Text, linear?). Handgeprüft, eindeutig formuliert.
_SITUATIONEN: list[tuple[str, bool]] = [
    ("Eine Kerze ist 20 cm hoch und brennt jede Stunde um 2 cm ab: Höhe der Kerze in Abhängigkeit von der Brenndauer.", True),
    ("Ein Handwerker berechnet 30 € Anfahrt und 50 € je Arbeitsstunde: Rechnungsbetrag in Abhängigkeit von der Arbeitszeit.", True),
    ("In ein Becken fließen gleichmäßig 40 Liter Wasser je Minute: Wassermenge in Abhängigkeit von der Zeit.", True),
    ("Ein Zug fährt mit einer konstanten Geschwindigkeit von 80 km/h: zurückgelegte Strecke in Abhängigkeit von der Fahrzeit.", True),
    ("In einer Spardose liegen 15 €, jede Woche kommen 5 € dazu: Betrag in Abhängigkeit von der Anzahl der Wochen.", True),
    ("Ein Kilogramm Äpfel kostet 3 €: Preis in Abhängigkeit von der gekauften Menge.", True),
    ("Ein Tank enthält 600 Liter Heizöl, täglich werden 12 Liter verbraucht: Tankinhalt in Abhängigkeit von der Zeit.", True),
    ("Ein Streamingdienst kostet 8 € im Monat: Gesamtkosten in Abhängigkeit von der Anzahl der Monate.", True),
    ("Ein Ballon sinkt gleichmäßig, in jeder Sekunde um 5 m: Höhe des Ballons in Abhängigkeit von der Zeit.", True),
    ("Der Umfang eines Quadrats in Abhängigkeit von der Seitenlänge.", True),
    ("Eine 30 cm hohe Schneedecke taut jeden Tag um 4 cm ab: Schneehöhe in Abhängigkeit von der Zeit.", True),
    ("Ein Drucker schafft 20 Seiten je Minute: Anzahl der gedruckten Seiten in Abhängigkeit von der Druckzeit.", True),
    ("Ein Mobilfunktarif kostet 10 € Grundgebühr und 2 € je Gigabyte: Monatskosten in Abhängigkeit vom Datenvolumen.", True),
    ("Eine Aushilfe erhält 12 € Stundenlohn: Lohn in Abhängigkeit von der Arbeitszeit.", True),
    ("In einem Kühlraum herrschen zu Beginn 20 °C, danach sinkt die Temperatur jede Stunde um 1,5 °C: Temperatur in Abhängigkeit von der Zeit.", True),
    ("Ein Kapital von 1 000 € wird jährlich mit 3 % verzinst, die Zinsen werden mitverzinst: Kapital in Abhängigkeit von der Zeit.", False),
    ("Eine Bakterienkultur verdoppelt sich jede Stunde: Anzahl der Bakterien in Abhängigkeit von der Zeit.", False),
    ("Der Flächeninhalt eines Quadrats in Abhängigkeit von der Seitenlänge.", False),
    ("Das Volumen eines Würfels in Abhängigkeit von der Kantenlänge.", False),
    ("Ein Auto verliert jedes Jahr 15 % seines jeweiligen Werts: Wert des Autos in Abhängigkeit vom Alter.", False),
    ("Eine Strecke von 120 km wird mit konstanter Geschwindigkeit gefahren: Fahrzeit in Abhängigkeit von der Geschwindigkeit.", False),
    ("Ein Gewinn von 600 € wird gleichmäßig aufgeteilt: Anteil je Person in Abhängigkeit von der Anzahl der Personen.", False),
    ("Ein Stein fällt von einem Turm und wird dabei immer schneller: Fallstrecke in Abhängigkeit von der Zeit.", False),
    ("Die Zahl der Abonnenten eines Kanals wächst jeden Monat um 10 %: Anzahl der Abonnenten in Abhängigkeit von der Zeit.", False),
    ("Ein Blatt Papier wird immer wieder in der Mitte gefaltet: Anzahl der Papierlagen in Abhängigkeit von der Anzahl der Faltungen.", False),
    ("Ein heißer Tee kühlt zuerst schnell und dann immer langsamer ab: Temperatur in Abhängigkeit von der Zeit.", False),
    ("Der Flächeninhalt eines Kreises in Abhängigkeit vom Radius.", False),
    ("Eine Pflanze wächst in der ersten Woche 1 cm, in der zweiten 2 cm, in der dritten 3 cm und so weiter: Höhe in Abhängigkeit von der Zeit.", False),
    ("Von einem Medikament wird jede Stunde die Hälfte der noch vorhandenen Menge abgebaut: Menge im Blut in Abhängigkeit von der Zeit.", False),
    ("Die Tageslänge an einem Ort in Abhängigkeit vom Tag im Jahr.", False),
]

def ist_linear(xs: list[float], ys: list[float]) -> bool:
    """Alle Wertepaare liegen auf einer Geraden (gleicher Differenzenquotient)."""
    m = (ys[1] - ys[0]) / (xs[1] - xs[0])
    return all(abs((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]) - m) < 1e-9 for i in range(len(xs) - 1))


def _tabelle(rng: random.Random, art: str) -> tuple[list[float], list[float]]:
    m = rng.choice([v for v in range(-4, 6) if v != 0])
    b = rng.randint(-5, 9)
    if art == "linear_1":  # Schrittweite 1
        start = rng.randint(-2, 1)
        xs = [start + i for i in range(5)]
        m = rng.choice([-2.5, -1.5, -0.5, 0.5, 1.5, 2.5, m, m])
        return xs, [m * x + b for x in xs]
    if art == "linear_schritt":  # Schrittweite 2, 5 oder 10
        s = rng.choice([2, 5, 10])
        xs = [s * i for i in range(5)]
        m = rng.choice([-2, -1, 0.5, 1, 2, 3])
        return xs, [m * x + b for x in xs]
    if art == "linear_ungleich":  # ungleiche Schritte, trotzdem linear
        xs = rng.choice([[0, 1, 2, 4, 6], [1, 2, 4, 5, 8], [0, 2, 3, 5, 10]])
        return xs, [m * x + b for x in xs]
    if art == "quadratisch":
        xs = list(range(5))
        a = rng.choice([1, 1, 2])
        return xs, [a * x * x + b for x in xs]
    if art == "verdoppeln":
        xs = list(range(5))
        c = rng.choice([1, 2, 3, 5])
        return xs, [c * 2 ** x for x in xs]
    if art == "ungleich_falle":  # y gleichmäßig, x-Schritte ungleich: nicht linear
        xs = rng.choice([[0, 1, 2, 4, 8], [1, 2, 4, 7, 11], [0, 1, 3, 4, 8]])
        return xs, [b + m * i for i in range(5)]
    if art == "ausreisser":  # ein Schritt weicht ab
        start = rng.randint(-1, 1)
        xs = [start + i for i in range(5)]
        schritte = [m] * 4
        schritte[rng.randint(1, 3)] += rng.choice([-1, 1])
        ys = [b]
        for d in schritte:
            ys.append(ys[-1] + d)
        return xs, ys
    raise ValueError(art)


_LINEAR = ["linear_1", "linear_schritt", "linear_ungleich"]
_NICHT = ["quadratisch", "verdoppeln", "ungleich_falle", "ausreisser"]


def _zahl(value: float) -> str:
    return fmt_number(value).replace("{,}", ",").replace("-", "−")


def _zyklus(rng: random.Random, pool: list, anzahl: int) -> list:
    folge: list = []
    while len(folge) < anzahl:
        block = list(pool)
        rng.shuffle(block)
        folge.extend(block)
    return folge[:anzahl]


class LinearErkennenGenerator(TaskGenerator):
    """Zwei Tabellen, zwei Sachsituationen: jeweils linear oder nicht linear."""

    generator_key = "analysis.lineare_funktionen.linear_erkennen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        arten = _zyklus(rng, _LINEAR * 4 + _NICHT * 3, 2 * count)
        situationen = _zyklus(rng, _SITUATIONEN, 2 * count)

        for i in range(count):
            bloecke = []
            tab_antworten = []
            for name, art in zip(("f", "g"), arten[2 * i:2 * i + 2]):
                xs, ys = _tabelle(rng, art)
                assert ist_linear(xs, ys) == (art in _LINEAR)
                bloecke.append({
                    # x-Zeile als Datenzeile, nicht als (fette) Kopfzeile: wie die Wertetabellen in Skript und Beispiel
                    "zeilen": [
                        ["$ x $"] + [_zahl(x) for x in xs],
                        [f"$ {name}(x) $"] + [_zahl(y) for y in ys],
                    ],
                })
                tab_antworten.append(mc(_OPTIONEN, 0 if art in _LINEAR else 1))

            s1, s2 = situationen[2 * i], situationen[2 * i + 1]

            tasks.append(Task(
                einleitung="Entscheide jeweils, ob der Zusammenhang linear ist.",
                fragen=[
                    "Gib an, ob die Wertetabelle von $ f $ zu einer linearen Funktion gehört.",
                    "Gib an, ob die Wertetabelle von $ g $ zu einer linearen Funktion gehört.",
                    f"Gib an, ob der Zusammenhang linear ist. {s1[0]}",
                    f"Gib an, ob der Zusammenhang linear ist. {s2[0]}",
                ],
                antworten=[
                    *tab_antworten,
                    mc(_OPTIONEN, 0 if s1[1] else 1),
                    mc(_OPTIONEN, 0 if s2[1] else 1),
                ],
                visual={"type": "plot", "spec": {"type": "tabelle", "bloecke": bloecke}},
            ))

        return tasks
