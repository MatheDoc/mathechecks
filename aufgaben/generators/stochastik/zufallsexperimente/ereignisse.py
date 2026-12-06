"""Ereignisse textuell, symbolisch und in aufzählender Mengenschreibweise beschreiben (Sammlung "mengenoperationen").

Einstufige Zufallsexperimente mit Ergebnismenge {1, …, N} und zwei Ereignissen A, B, die über
Eigenschaften der Zahl definiert sind (gerade, Primzahl, größer als k, …). Jede Aufgabe enthält
sechs MC-Teilfragen, je eine Übersetzungsrichtung:

  Text → Menge, Text → Symbol, Symbol → Menge, Symbol → Text, Menge → Symbol, Menge → Text

Alle Ereignisse sind Vereinigungen der vier Atome ab (A∩B), a (A∩B̄), b (Ā∩B), n (Ā∩B̄). Weil
alle Atome nichtleer sind, haben verschiedene Ausdrücke verschiedene Mengen; Distraktoren sind
damit eindeutig falsch.
"""

import random
from dataclasses import dataclass
from typing import Callable

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc
from aufgaben.generators.base import TaskGenerator


@dataclass(frozen=True)
class _Kontext:
    intro: str
    subjekt: str
    n: int


_KONTEXTE = [
    _Kontext("Ein Würfel wird einmal geworfen.", "Die Augenzahl", 6),
    _Kontext("Ein Oktaeder mit den Zahlen 1 bis 8 wird einmal geworfen.", "Die geworfene Zahl", 8),
    _Kontext("Ein Glücksrad mit zehn gleich großen Feldern, nummeriert von 1 bis 10, wird einmal gedreht.", "Die angezeigte Zahl", 10),
    _Kontext("Aus einer Lostrommel mit zwölf Losen, nummeriert von 1 bis 12, wird ein Los gezogen.", "Die Losnummer", 12),
    _Kontext("Aus neun Karten mit den Zahlen 1 bis 9 wird zufällig eine Karte gezogen.", "Die Zahl auf der Karte", 9),
    _Kontext("Ein Dodekaeder mit den Zahlen 1 bis 12 wird einmal geworfen.", "Die geworfene Zahl", 12),
    _Kontext("Ein Glücksrad mit sieben gleich großen Feldern, nummeriert von 1 bis 7, wird einmal gedreht.", "Die angezeigte Zahl", 7),
    _Kontext("Ein Würfel wird einmal geworfen.", "Die Augenzahl", 6),
    _Kontext("Aus einer Urne mit elf Kugeln, nummeriert von 1 bis 11, wird eine Kugel gezogen.", "Die Nummer der Kugel", 11),
    _Kontext("Ein Oktaeder mit den Zahlen 1 bis 8 wird einmal geworfen.", "Die geworfene Zahl", 8),
]


@dataclass(frozen=True)
class _Eigenschaft:
    typ: str
    text: str
    gegenteil: str
    pruefe: Callable[[int], bool]


def _ist_primzahl(z: int) -> bool:
    return z >= 2 and all(z % t for t in range(2, int(z ** 0.5) + 1))


def _eigenschaften(n: int, rng: random.Random) -> list[_Eigenschaft]:
    k_gross = rng.randint(2, n - 3)
    k_klein = rng.randint(3, n - 2)
    liste = [
        _Eigenschaft("parität", "gerade", "ungerade", lambda z: z % 2 == 0),
        _Eigenschaft("prim", "eine Primzahl", "keine Primzahl", _ist_primzahl),
        _Eigenschaft("schwelle", f"größer als {k_gross}", f"höchstens {k_gross}", lambda z, k=k_gross: z > k),
        _Eigenschaft("schwelle", f"kleiner als {k_klein}", f"mindestens {k_klein}", lambda z, k=k_klein: z < k),
        _Eigenschaft("drei", "durch 3 teilbar", "nicht durch 3 teilbar", lambda z: z % 3 == 0),
    ]
    if n >= 9:
        liste.append(_Eigenschaft("quadrat", "eine Quadratzahl", "keine Quadratzahl", lambda z: int(z ** 0.5) ** 2 == z))
    return liste


# Ausdrücke: Schlüssel -> (Atome, Symbol-Varianten, Textschablone)
# Textschablonen: {a}/{b} Eigenschaft, {na}/{nb} Gegenteil
_AUSDRUECKE: dict[str, tuple[frozenset, list[str], str]] = {
    "na":         (frozenset({"b", "n"}),       [r"\overline{A}"], "{na}"),
    "nb":         (frozenset({"a", "n"}),       [r"\overline{B}"], "{nb}"),
    "ab":         (frozenset({"ab"}),           [r"A\cap B"], "{a} und {b}"),
    "aub":        (frozenset({"ab", "a", "b"}), [r"A\cup B"], "{a} oder {b}"),
    "anb":        (frozenset({"a"}),            [r"A\cap\overline{B}"], "{a} und {nb}"),
    "nab":        (frozenset({"b"}),            [r"\overline{A}\cap B"], "{na} und {b}"),
    "aunb":       (frozenset({"ab", "a", "n"}), [r"A\cup\overline{B}"], "{a} oder {nb}"),
    "naub":       (frozenset({"ab", "b", "n"}), [r"\overline{A}\cup B"], "{na} oder {b}"),
    "weder":      (frozenset({"n"}),            [r"\overline{A}\cap\overline{B}", r"\overline{A\cup B}"], "weder {a} noch {b}"),
    "nichtbeide": (frozenset({"a", "b", "n"}),  [r"\overline{A}\cup\overline{B}", r"\overline{A\cap B}"], "{na} oder {nb}"),
    "entweder":   (frozenset({"a", "b"}),       [r"(A\cap\overline{B})\cup(\overline{A}\cap B)"], "entweder {a} oder {b}, aber nicht beides"),
}

_GEFRAGT = list(_AUSDRUECKE)

_RICHTUNGEN = [
    "text_menge",
    "text_symbol",
    "symbol_menge",
    "symbol_text",
    "menge_symbol",
    "menge_text",
]


def _menge_latex(elemente: list[int]) -> str:
    return r"\lbrace " + ", ".join(str(z) for z in elemente) + r" \rbrace"


class EreignisseBeschreibenGenerator(TaskGenerator):
    generator_key = "stochastik.zufallsexperimente.ereignisse"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index in range(count):
            kontext = _KONTEXTE[index % len(_KONTEXTE)]
            omega = list(range(1, kontext.n + 1))

            # Zwei Eigenschaften verschiedenen Typs, alle vier Atome nichtleer
            while True:
                ea, eb = rng.sample(_eigenschaften(kontext.n, rng), 2)
                if ea.typ == eb.typ:
                    continue
                atome = {
                    "ab": [z for z in omega if ea.pruefe(z) and eb.pruefe(z)],
                    "a": [z for z in omega if ea.pruefe(z) and not eb.pruefe(z)],
                    "b": [z for z in omega if not ea.pruefe(z) and eb.pruefe(z)],
                    "n": [z for z in omega if not ea.pruefe(z) and not eb.pruefe(z)],
                }
                if all(atome.values()):
                    break

            def menge(key: str) -> str:
                return _menge_latex(sorted(z for atom in _AUSDRUECKE[key][0] for z in atome[atom]))

            def text(key: str) -> str:
                rumpf = _AUSDRUECKE[key][2].format(a=ea.text, b=eb.text, na=ea.gegenteil, nb=eb.gegenteil)
                return f"{kontext.subjekt} ist {rumpf}."

            def symbol(key: str, variante: bool = False) -> str:
                varianten = _AUSDRUECKE[key][1]
                return rng.choice(varianten) if variante else varianten[0]

            def optionen(key: str, darstellung: Callable[[str], str]) -> str:
                liste = [key] + rng.sample([k for k in _GEFRAGT if k != key], 3)
                rng.shuffle(liste)
                return mc([darstellung(k) for k in liste], correct_index=liste.index(key))

            fragen: list[str] = []
            antworten: list[str] = []
            for richtung, key in zip(_RICHTUNGEN, rng.sample(_GEFRAGT, len(_RICHTUNGEN))):
                if richtung == "text_menge":
                    fragen.append(f"Geben Sie das Ereignis „{text(key)[:-1]}“ in aufzählender Mengenschreibweise an.")
                    antworten.append(optionen(key, lambda k: f"${menge(k)}$"))
                elif richtung == "text_symbol":
                    fragen.append(f"Geben Sie das Ereignis „{text(key)[:-1]}“ in symbolischer Schreibweise an.")
                    antworten.append(optionen(key, lambda k: f"${symbol(k)}$"))
                elif richtung == "symbol_menge":
                    fragen.append(f"Geben Sie das Ereignis ${symbol(key, True)}$ in aufzählender Mengenschreibweise an.")
                    antworten.append(optionen(key, lambda k: f"${menge(k)}$"))
                elif richtung == "symbol_text":
                    fragen.append(f"Beschreiben Sie das Ereignis ${symbol(key, True)}$ textuell.")
                    antworten.append(optionen(key, text))
                elif richtung == "menge_symbol":
                    fragen.append(f"Geben Sie das Ereignis ${menge(key)}$ in symbolischer Schreibweise an.")
                    antworten.append(optionen(key, lambda k: f"${symbol(k)}$"))
                else:
                    fragen.append(f"Beschreiben Sie das Ereignis ${menge(key)}$ textuell.")
                    antworten.append(optionen(key, text))

            einleitung = (
                f"{kontext.intro} Die Ergebnismenge lautet $\\Omega={_menge_latex(omega)}$. "
                "Wir betrachten die Ereignisse:"
                f"<ul><li>$A$: {kontext.subjekt} ist {ea.text}.</li>"
                f"<li>$B$: {kontext.subjekt} ist {eb.text}.</li></ul>"
            )

            tasks.append(Task(einleitung=einleitung, fragen=fragen, antworten=antworten))

        return tasks
