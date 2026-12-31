"""Relative Häufigkeiten als Schätzwerte beurteilen – empirisches Gesetz der großen Zahlen
(Sammlung "gesetz-der-grossen-zahlen").

Ein Zufallsexperiment mit unbekannter Wahrscheinlichkeit wird in zwei Versuchsreihen
unterschiedlicher Länge durchgeführt. Jede Aufgabe enthält fünf Teilfragen:

  1. relative Häufigkeit der kurzen Reihe (numerisch)
  2. relative Häufigkeit der langen Reihe (numerisch)
  3. verlässlicherer Schätzwert mit Begründung (MC)
  4. erwartete Trefferzahl bei weiteren Durchführungen mit dem besseren Schätzwert (numerisch)
  5. zutreffende Aussage zum Gesetz der großen Zahlen (MC, eine richtige und drei falsche Aussagen)

Die Trefferzahlen werden mit einer verdeckten Wahrscheinlichkeit simuliert.
"""

import random
from dataclasses import dataclass

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc, numerical
from aufgaben.core.typografie import zahl_de
from aufgaben.generators.base import TaskGenerator


@dataclass(frozen=True)
class _Kontext:
    intro: str
    treffer: str        # Name des Trefferereignisses in Anführungszeichen
    gegen: str          # Name des Gegenereignisses
    versuche: str       # Plural im Nominativ/Akkusativ ("Würfe")
    versuchen: str      # Dativ Plural ("Würfen")
    naechster: str      # "beim nächsten Wurf"
    p_bereich: tuple[float, float]
    reihe: str = ""     # eigener Satz zum Ergebnis einer Reihe, sonst "gab es bei … Würfen …-mal"
    weitere: str = ""   # eigene Frage nach der erwarteten Anzahl


_KONTEXTE = [
    _Kontext("Eine Reißzwecke wird immer wieder auf einen Tisch geworfen. Sie landet entweder mit der Spitze nach oben oder schräg auf der Seite.",
             "Spitze oben", "Seitenlage", "Würfe", "Würfen", "beim nächsten Wurf", (0.55, 0.70)),
    _Kontext("Ein Kronkorken wird immer wieder geworfen. Er landet entweder mit der offenen Seite nach oben oder nach unten.",
             "offene Seite oben", "offene Seite unten", "Würfe", "Würfen", "beim nächsten Wurf", (0.30, 0.45)),
    _Kontext("Ein Legostein mit acht Noppen wird immer wieder geworfen. Er kann auf den Noppen, auf der Unterseite oder auf einer Seitenfläche landen.",
             "Noppen oben", "Noppen nicht oben", "Würfe", "Würfen", "beim nächsten Wurf", (0.30, 0.50)),
    _Kontext("Eine Gärtnerei testet eine neue Samensorte. Jeder ausgesäte Samen keimt oder keimt nicht.",
             "Samen keimt", "Samen keimt nicht", "Samen", "Samen", "beim nächsten Samen", (0.72, 0.90),
             reihe="In Reihe {name} keimten {h} von {n} Samen.",
             weitere="wie viele von {m} weiteren Samen ungefähr keimen"),
    _Kontext("In einem Handyspiel steckt in manchen Schatzkisten ein seltener Gegenstand. Es werden immer wieder Schatzkisten geöffnet.",
             "seltener Gegenstand", "kein seltener Gegenstand", "geöffnete Kisten", "geöffneten Kisten", "bei der nächsten Kiste", (0.04, 0.10)),
    _Kontext("Ein Würfel steht im Verdacht, gezinkt zu sein. Er wird immer wieder geworfen.",
             "Sechs", "keine Sechs", "Würfe", "Würfen", "beim nächsten Wurf", (0.20, 0.30)),
    _Kontext("Eine Basketballspielerin wirft im Training immer wieder Freiwürfe.",
             "Treffer", "kein Treffer", "Freiwürfe", "Freiwürfen", "beim nächsten Freiwurf", (0.62, 0.82)),
    _Kontext("Eine Streichholzschachtel wird immer wieder hochgeworfen. Sie kann auf einer großen Fläche, einer langen Seite oder einer kurzen Seite landen.",
             "große Fläche", "keine große Fläche", "Würfe", "Würfen", "beim nächsten Wurf", (0.60, 0.80)),
    _Kontext("Ein Glücksrad hat Felder unterschiedlicher Größe. Ein Teil der Felder ist rot. Das Glücksrad wird immer wieder gedreht.",
             "Rot", "nicht Rot", "Drehungen", "Drehungen", "bei der nächsten Drehung", (0.25, 0.40)),
    _Kontext("In einem Versuch wird ein Toastbrot mit Butter immer wieder vom Tisch geschoben. Es landet entweder auf der Butterseite oder auf der anderen Seite.",
             "Butterseite unten", "Butterseite oben", "Stürze", "Stürzen", "beim nächsten Sturz", (0.55, 0.68)),
]

_N_KURZ = [20, 25, 40, 50]
_N_LANG = [800, 1000, 1500, 2000, 4000, 5000]
_N_WEITERE = [200, 300, 400, 500, 600]


def _de(wert: float, stellen: int = 4) -> str:
    return f"{wert:.{stellen}f}".replace(".", ",")


def _simuliere(rng: random.Random, n: int, p: float) -> int:
    return sum(rng.random() < p for _ in range(n))


class GesetzGrosseZahlenGenerator(TaskGenerator):
    generator_key = "stochastik.zufallsexperimente.gesetz_grosse_zahlen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index in range(count):
            k = _KONTEXTE[index % len(_KONTEXTE)]
            p = round(rng.uniform(*k.p_bereich), 2)
            n_kurz = rng.choice(_N_KURZ)
            n_lang = rng.choice(_N_LANG)
            m = rng.choice(_N_WEITERE)

            # Kurze Reihe sichtbar abweichend, lange Reihe nahe an p, keine relative Häufigkeit 0 oder 1
            while True:
                h_kurz = _simuliere(rng, n_kurz, p)
                h_lang = _simuliere(rng, n_lang, p)
                rel_kurz, rel_lang = h_kurz / n_kurz, h_lang / n_lang
                if 0 < h_kurz < n_kurz and abs(rel_kurz - p) >= 0.04 and abs(rel_kurz - rel_lang) >= 0.04:
                    break

            reihe_kurz, reihe_lang = ("1", "2") if rng.random() < 0.5 else ("2", "1")
            reihen = sorted([(reihe_kurz, n_kurz, h_kurz), (reihe_lang, n_lang, h_lang)])
            beschreibung = " ".join(
                (k.reihe or f"In Reihe {{name}} gab es bei {{n}} {k.versuchen} {{h}}-mal „{k.treffer}“.").format(name=name, n=n, h=h)
                for name, n, h in reihen
            )

            einleitung = (
                f"{k.intro} Die Wahrscheinlichkeit für „{k.treffer}“ ist unbekannt und soll geschätzt werden. "
                f"Dazu werden zwei Versuchsreihen durchgeführt. {beschreibung}"
            )

            fragen = [
                f"Berechne die relative Häufigkeit von „{k.treffer}“ in Reihe 1.",
                f"Berechne die relative Häufigkeit von „{k.treffer}“ in Reihe 2.",
                "Gib an, welche Reihe den verlässlicheren Schätzwert für die Wahrscheinlichkeit liefert.",
                "Bestimme mithilfe des verlässlicheren Schätzwerts, "
                + (k.weitere.format(m=m)
                   or f"wie oft bei {m} weiteren {k.versuchen} ungefähr mit „{k.treffer}“ zu rechnen ist")
                + ".",
                "Wähle die zutreffende Aussage aus.",
            ]

            rel = {name: h / n for name, n, h in reihen}
            # Wer mit dem auf 4 NKS gerundeten Schätzwert rechnet, liegt innerhalb der Toleranz.
            erwartet = m * rel_lang
            antworten = [
                numerical(rel["1"], tolerance=0.001, decimals=4),
                numerical(rel["2"], tolerance=0.001, decimals=4),
                self._verlaesslich_mc(rng, reihe_lang, reihe_kurz),
                numerical(erwartet, tolerance=max(1.0, 0.005 * m), decimals=0),
                self._aussagen_mc(rng, k, n_kurz, n_lang, m, erwartet),
            ]

            tasks.append(Task(einleitung=einleitung, fragen=fragen, antworten=antworten))

        return tasks

    @staticmethod
    def _verlaesslich_mc(rng: random.Random, lang: str, kurz: str) -> str:
        optionen = [
            (f"Reihe {lang}, weil sie deutlich mehr Durchführungen umfasst.", True),
            (f"Reihe {kurz}, weil sie weniger Durchführungen umfasst und deshalb weniger Fehler enthält.", False),
            ("Beide gleich, weil in beiden Reihen dasselbe Experiment durchgeführt wurde.", False),
            ("Keine, weil man eine Wahrscheinlichkeit grundsätzlich nicht aus Daten schätzen kann.", False),
        ]
        rng.shuffle(optionen)
        return mc([t for t, _ in optionen], correct_index=next(i for i, (_, ok) in enumerate(optionen) if ok))

    @staticmethod
    def _aussagen_mc(rng: random.Random, k: _Kontext, n_kurz: int, n_lang: int, m: int, erwartet: float) -> str:
        e = int(erwartet + 0.5)  # wie die angezeigte Lösung, bei ,5 aufgerundet
        richtig = [
            "Je mehr Durchführungen, desto weniger schwankt die relative Häufigkeit.",
            f"Bei {m} weiteren {k.versuchen} ist ungefähr {e}-mal mit „{k.treffer}“ zu rechnen, die tatsächliche Anzahl kann aber davon abweichen.",
            f"Die Wahrscheinlichkeit für „{k.treffer}“ ist {k.naechster} dieselbe, auch wenn zuvor mehrmals hintereinander „{k.gegen}“ eingetreten ist.",
            f"Die relative Häufigkeit nach {zahl_de(n_lang)} {k.versuchen} liegt mit großer Wahrscheinlichkeit näher an der Wahrscheinlichkeit als die nach {n_kurz} {k.versuchen}.",
        ]
        falsch = [
            f"Nach fünfmal „{k.gegen}“ hintereinander ist „{k.treffer}“ {k.naechster} wahrscheinlicher, damit es sich ausgleicht.",
            f"Bei {m} weiteren {k.versuchen} tritt „{k.treffer}“ genau {e}-mal ein.",
            "Je mehr Durchführungen, desto kleiner wird die Abweichung der Trefferzahl vom erwarteten Wert.",
            f"Nach {n_kurz} {k.versuchen} kennt man die Wahrscheinlichkeit bereits genau.",
            "Nach sehr vielen Durchführungen stimmt die relative Häufigkeit genau mit der Wahrscheinlichkeit überein.",
        ]
        optionen = [rng.choice(richtig)] + rng.sample(falsch, 3)
        rng.shuffle(optionen)
        return mc(optionen, correct_index=next(i for i, t in enumerate(optionen) if t in richtig))
