"""Rechnungen mit der Bernoulli-Formel im Sachzusammenhang interpretieren.

Alle Aufgaben haben denselben Aufbau und dieselbe Schwierigkeit; der Zufall steckt in den Teilfragen:

1. eine Anzahl der Bernoulli-Formel deuten (n, k oder n-k)
2. eine Wahrscheinlichkeit deuten (p, 1-p oder das Ergebnis)
3. Summe von Einzelwahrscheinlichkeiten → Ereignis („höchstens“, „mindestens“)
4. Gegenereignis oder Pfad ohne Binomialkoeffizient → Ereignis (im Wechsel)
5. fehlende Zahlen in der Formel ergänzen
"""

import math
import random
from dataclasses import dataclass

from aufgaben.core.models import Task
from aufgaben.core.placeholders import binom_eingabe, mc, potenz_eingabe
from aufgaben.generators.base import TaskGenerator


@dataclass(frozen=True)
class Merkmal:
    """Eigenschaft eines Objekts, z. B. „defekt“ mit „ist/sind“ oder „storniert“ mit „wird/werden“."""

    wort: str
    singular: str = "ist"
    plural: str = "sind"

    def verb(self, anzahl: int) -> str:
        return self.singular if anzahl == 1 else self.plural


WIRD = ("wird", "werden")


@dataclass(frozen=True)
class InterpretationContext:
    intro: str
    plural: str
    artikel: str  # „eine Vase“
    letzte: str  # „die letzte“
    selten: Merkmal
    haeufig: Merkmal
    p_min: int  # Wahrscheinlichkeit des seltenen Merkmals in Prozent
    p_max: int

    @property
    def plural_dativ(self) -> str:
        return self.plural if self.plural[-1] in "ns" else f"{self.plural}n"


CONTEXTS: list[InterpretationContext] = [
    InterpretationContext(
        "Eine Porzellanmanufaktur stellt Vasen her. Der Großteil der Vasen ist verkaufsfähig, ein kleiner Teil ist defekt.",
        "Vasen", "eine Vase", "die letzte", Merkmal("defekt"), Merkmal("verkaufsfähig"), 3, 10,
    ),
    InterpretationContext(
        "Ein Fahrradhersteller prüft Bremshebel aus der laufenden Produktion. Die meisten Bremshebel sind einwandfrei, "
        "nur wenige sind fehlerhaft.",
        "Bremshebel", "ein Bremshebel", "der letzte", Merkmal("fehlerhaft"), Merkmal("einwandfrei"), 3, 10,
    ),
    InterpretationContext(
        "Ein Labor untersucht Blutproben auf einen bestimmten Marker. Die meisten Blutproben sind negativ, "
        "nur ein kleiner Teil ist positiv.",
        "Blutproben", "eine Blutprobe", "die letzte", Merkmal("positiv"), Merkmal("negativ"), 3, 10,
    ),
    InterpretationContext(
        "Ein Versandzentrum kontrolliert die Verpackungen von Paketen. Die meisten Pakete sind unbeschädigt, "
        "einige sind beschädigt.",
        "Pakete", "ein Paket", "das letzte", Merkmal("beschädigt"), Merkmal("unbeschädigt"), 3, 10,
    ),
    InterpretationContext(
        "Ein Prüfungsinstitut wertet Sprachtests aus. Die meisten Tests sind bestanden, einige sind nicht bestanden.",
        "Tests", "ein Test", "der letzte", Merkmal("nicht bestanden"), Merkmal("bestanden"), 15, 35,
    ),
    InterpretationContext(
        "Ein Obstbetrieb kontrolliert Äpfel auf Druckstellen. Die meisten Äpfel werden verkauft, "
        "nur wenige werden aussortiert.",
        "Äpfel", "ein Apfel", "der letzte", Merkmal("aussortiert", *WIRD), Merkmal("verkauft", *WIRD), 3, 12,
    ),
    InterpretationContext(
        "Eine Hotelkette wertet Buchungen aus. Die meisten Buchungen werden angetreten, ein kleiner Teil wird storniert.",
        "Buchungen", "eine Buchung", "die letzte", Merkmal("storniert", *WIRD), Merkmal("angetreten", *WIRD), 5, 15,
    ),
    InterpretationContext(
        "Ein Onlinehändler wertet Rechnungen aus. Die meisten Rechnungen werden pünktlich bezahlt, "
        "einige werden verspätet bezahlt.",
        "Rechnungen", "eine Rechnung", "die letzte",
        Merkmal("verspätet bezahlt", *WIRD), Merkmal("pünktlich bezahlt", *WIRD), 10, 25,
    ),
    InterpretationContext(
        "Eine Werkstatt prüft gebrauchte Akkus. Die meisten Akkus sind funktionsfähig, einige sind defekt.",
        "Akkus", "ein Akku", "der letzte", Merkmal("defekt"), Merkmal("funktionsfähig"), 8, 20,
    ),
    InterpretationContext(
        "Ein Geflügelhof kontrolliert Eier vor dem Verpacken. Die meisten Eier sind unversehrt, "
        "nur wenige sind angeknackst.",
        "Eier", "ein Ei", "das letzte", Merkmal("angeknackst"), Merkmal("unversehrt"), 3, 8,
    ),
]


@dataclass(frozen=True)
class Ereignis:
    """Ereignis in Worten mit seiner Wahrscheinlichkeit (zum Prüfen der Antwortoptionen)."""

    text: str
    wkt: float


def _zahl(prozent: int) -> str:
    """Wahrscheinlichkeit ohne Endnullen, z. B. 0,05 oder 0,9."""
    return f"{prozent / 100:.2f}".rstrip("0")


def _latex(prozent: int) -> str:
    return _zahl(prozent).replace(".", "{,}")


def _bernoulli(n: int, k: int, prozent: int) -> float:
    p = prozent / 100
    return math.comb(n, k) * p**k * (1 - p) ** (n - k)


def _formel(n: int, k: int, prozent: int) -> str:
    return f"\\binom{{{n}}}{{{k}}}\\cdot {_latex(prozent)}^{{{k}}}\\cdot {_latex(100 - prozent)}^{{{n - k}}}"


class _Stichprobe:
    """Stichprobe vom Umfang n: formuliert Ereignisse und berechnet ihre Wahrscheinlichkeiten."""

    def __init__(self, context: InterpretationContext, n: int, p_selten: int):
        self.c = context
        self.n = n
        self.p_selten = p_selten

    def prozent(self, merkmal: Merkmal) -> int:
        return self.p_selten if merkmal is self.c.selten else 100 - self.p_selten

    def anzahl(self, relation: str, k: int, merkmal: Merkmal) -> Ereignis:
        passt = {
            "genau": lambda i: i == k,
            "höchstens": lambda i: i <= k,
            "mindestens": lambda i: i >= k,
            "mehr als": lambda i: i > k,
            "weniger als": lambda i: i < k,
        }[relation]
        wkt = sum(_bernoulli(self.n, i, self.prozent(merkmal)) for i in range(self.n + 1) if passt(i))
        return Ereignis(f"Von {self.n} {self.c.plural_dativ} {merkmal.verb(k)} {relation} {k} {merkmal.wort}.", wkt)

    def alle(self, merkmal: Merkmal) -> Ereignis:
        return Ereignis(
            f"Alle {self.n} {self.c.plural} {merkmal.plural} {merkmal.wort}.", (self.prozent(merkmal) / 100) ** self.n
        )

    def erste_letzte(self, erste: Merkmal, letzte: Merkmal) -> Ereignis:
        wkt = (self.prozent(erste) / 100) ** (self.n - 1) * self.prozent(letzte) / 100
        return Ereignis(
            f"Die ersten {self.n - 1} {self.c.plural} {erste.plural} {erste.wort}, "
            f"{self.c.letzte} {letzte.singular} {letzte.wort}.",
            wkt,
        )


def _auswahl(rng: random.Random, term_wkt: float, richtig: Ereignis, falsch: list[Ereignis]) -> str:
    """Auswahlfeld; prüft, dass genau die richtige Option die Wahrscheinlichkeit des Terms hat."""
    if not math.isclose(richtig.wkt, term_wkt, rel_tol=1e-9):
        raise ValueError(f"Term und Ereignis passen nicht zusammen: {richtig.text}")
    if any(math.isclose(f.wkt, term_wkt, rel_tol=1e-9) for f in falsch):
        raise ValueError(f"Eine falsche Option ist gleichwertig zu: {richtig.text}")
    optionen = [richtig, *falsch]
    rng.shuffle(optionen)
    return mc([o.text for o in optionen], correct_index=optionen.index(richtig))


def _frage_ereignis(term: str, stichprobe: str) -> str:
    return (
        f"Für eine {stichprobe} Stichprobe wird die Wahrscheinlichkeit eines Ereignisses so berechnet: "
        f"$$ {term} $$ Gib das Ereignis an."
    )


def _summe(rng: random.Random, c: InterpretationContext, p: int, variante: int) -> tuple[str, str]:
    """Summe von zwei oder drei Einzelwahrscheinlichkeiten: „höchstens m“ (selten) oder „mindestens n-m“ (häufig)."""
    n = rng.randint(8, 20)
    m = rng.choice([1, 2])
    s = _Stichprobe(c, n, p)
    if variante % 3 < 2:
        merkmal, anderes, werte = c.selten, c.haeufig, range(m + 1)
        richtig = s.anzahl("höchstens", m, merkmal)
        falsch = [s.anzahl("genau", m, merkmal), s.anzahl("mindestens", m, merkmal), s.anzahl("mehr als", m, merkmal),
                  s.anzahl("höchstens", m, anderes)]
    else:
        merkmal, anderes, werte = c.haeufig, c.selten, range(n - m, n + 1)
        richtig = s.anzahl("mindestens", n - m, merkmal)
        falsch = [s.anzahl("genau", n - m, merkmal), s.anzahl("höchstens", n - m, merkmal),
                  s.anzahl("weniger als", n - m, merkmal), s.anzahl("mindestens", n - m, anderes)]
    prozent = s.prozent(merkmal)
    zeilen = " \\\\ &+ ".join(_formel(n, k, prozent) for k in werte)
    term = f"\\begin{{aligned}} &{zeilen} \\end{{aligned}}"
    return _frage_ereignis(term, "andere"), _auswahl(rng, sum(_bernoulli(n, k, prozent) for k in werte), richtig, falsch)


def _gegenereignis(rng: random.Random, c: InterpretationContext, p: int) -> tuple[str, str]:
    """1 - P(kein Treffer): „mindestens 1“; der abgezogene Term zählt die seltene oder die häufige Gruppe."""
    n = rng.randint(8, 20)
    s = _Stichprobe(c, n, p)
    term = _formel(n, 0, p) if rng.random() < 0.5 else _formel(n, n, 100 - p)
    richtig = s.anzahl("mindestens", 1, c.selten)
    falsch = [s.anzahl("genau", 1, c.selten), s.anzahl("höchstens", 1, c.selten), s.alle(c.haeufig),
              s.anzahl("mindestens", 1, c.haeufig)]
    return _frage_ereignis(f"1-{term}", "dritte"), _auswahl(rng, 1 - _bernoulli(n, 0, p), richtig, falsch)


def _pfad(rng: random.Random, c: InterpretationContext, p: int) -> tuple[str, str]:
    """Ein einzelner Pfad ohne Binomialkoeffizient: „alle“ oder „die ersten n-1 …, die letzte …“."""
    n = rng.randint(6, 12)
    s = _Stichprobe(c, n, p)
    q = 100 - p
    alle, letzte_anders = s.alle(c.haeufig), s.erste_letzte(c.haeufig, c.selten)
    falsch = [s.anzahl("genau", n - 1, c.haeufig), s.anzahl("mindestens", n - 1, c.haeufig),
              s.erste_letzte(c.selten, c.haeufig)]
    if rng.random() < 0.5:
        term, wkt, richtig, falsch = f"{_latex(q)}^{{{n}}}", (q / 100) ** n, alle, [letzte_anders, *falsch]
    else:
        term = f"{_latex(q)}^{{{n - 1}}}\\cdot {_latex(p)}"
        wkt, richtig, falsch = (q / 100) ** (n - 1) * p / 100, letzte_anders, [alle, *falsch]
    return _frage_ereignis(term, "dritte"), _auswahl(rng, wkt, richtig, falsch)


def _luecken(rng: random.Random, c: InterpretationContext, p: int) -> tuple[str, str]:
    """Formel mit Lücken für n, k und die Trefferwahrscheinlichkeit; gegeben sind beide Exponenten und 1-p."""
    n = rng.randint(20, 60)
    selten = max(2, round(n * p / 100) + rng.choice([-1, 0, 1]))
    merkmal, k, prozent = rng.choice([(c.selten, selten, p), (c.haeufig, n - selten, 100 - p)])
    frage = (
        "Mit der folgenden Formel wird die Wahrscheinlichkeit berechnet, dass in einer weiteren Stichprobe "
        f"eine bestimmte Anzahl von {c.plural_dativ} {merkmal.wort} {merkmal.singular}. Ergänze die fehlenden Zahlen."
    )
    antwort = (
        binom_eingabe(f"{{1:NUMERICAL:={n}:0}}", f"{{1:NUMERICAL:={k}:0}}")
        + "$ \\cdot $"
        + potenz_eingabe(f"{{1:NUMERICAL:={_zahl(prozent).replace('.', ',')}:0,0001}}", k)
        + f"$ {{}}\\cdot {_latex(100 - prozent)}^{{{n - k}}} $"
    )
    return frage, antwort


def _parameter(rng: random.Random, p: int) -> tuple[int, int]:
    """n und Anzahl der seltenen Gruppe nahe am Erwartungswert, sodass alle Zahlen der Formel verschieden sind."""
    for _ in range(400):
        n = rng.randint(35, 85)
        mu, sigma = n * p / 100, math.sqrt(n * p / 100 * (1 - p / 100))
        k = rng.randint(max(2, round(mu - sigma)), max(2, round(mu + sigma)))
        if 2 * k != n and 0.02 <= _bernoulli(n, k, p) <= 0.35:
            return n, k
    raise ValueError("Konnte keine plausiblen Parameter für die Interpretation erzeugen.")


class BinomialInterpretationParameterGenerator(TaskGenerator):
    generator_key = "stochastik.binomialverteilung.interpretation_parameter"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        return [self._aufgabe(rng, index) for index in range(count)]

    def _aufgabe(self, rng: random.Random, index: int) -> Task:
        c = CONTEXTS[index % len(CONTEXTS)]
        p = rng.randint(c.p_min, c.p_max)
        n, selten = _parameter(rng, p)

        # Gezählt wird mal die seltene, mal die häufige Gruppe.
        if rng.random() < 0.5:
            treffer, niete, k, prozent = c.selten, c.haeufig, selten, p
        else:
            treffer, niete, k, prozent = c.haeufig, c.selten, n - selten, 100 - p
        ergebnis = f"{_bernoulli(n, k, prozent):.4f}".replace(".", "{,}")

        optionen = [
            f"Die Anzahl der untersuchten {c.plural}.",
            f"Die Anzahl der {c.plural}, die {treffer.wort} {treffer.plural}.",
            f"Die Anzahl der {c.plural}, die {niete.wort} {niete.plural}.",
            f"Die Wahrscheinlichkeit, dass {c.artikel} {treffer.wort} {treffer.singular}.",
            f"Die Wahrscheinlichkeit, dass {c.artikel} {niete.wort} {niete.singular}.",
            f"Die Wahrscheinlichkeit, dass unter {n} {c.plural_dativ} genau {k} {treffer.wort} {treffer.plural}.",
        ]
        zahlen = [str(n), str(k), str(n - k), _latex(prozent), _latex(100 - prozent), ergebnis]

        paare = [
            (f"Gib an, was die Zahl ${zahlen[i]}$ im Sachzusammenhang bedeutet.", mc(optionen, correct_index=i))
            for i in (rng.choice([0, 1, 2]), rng.choice([3, 4, 5]))
        ]
        paare.append(_summe(rng, c, p, index))
        # Je Kontext (zwei Durchläufe) einmal Gegenereignis und einmal Pfad
        art = (index + index // len(CONTEXTS)) % 2
        paare.append(_gegenereignis(rng, c, p) if art == 0 else _pfad(rng, c, p))
        paare.append(_luecken(rng, c, p))

        return Task(
            einleitung=(
                f"{c.intro} Für eine Stichprobe wird die folgende Rechnung aufgestellt: "
                f"$$ {_formel(n, k, prozent)}\\approx {ergebnis} $$"
            ),
            fragen=[f for f, _ in paare],
            antworten=[a for _, a in paare],
        )
