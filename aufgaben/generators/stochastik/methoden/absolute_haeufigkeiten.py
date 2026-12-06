"""Generator für Aufgaben mit absoluten Häufigkeiten im AB-Kontext (Sammlung "absolute-haeufigkeiten").

Gegeben sind die absoluten Häufigkeiten der vier Gruppen A∩B, A∩B̄, Ā∩B, Ā∩B̄. Ein Fall wird
zufällig ausgewählt (Laplace-Experiment über die Fälle), gesucht sind relative Häufigkeiten.

Jede Aufgabe enthält genau fünf Teilfragen, je eine aus:
  1. EINFACH:        A, Ā, B, B̄
  2. UND:            A∩B, A∩B̄, Ā∩B, Ā∩B̄ (ohne die Gruppe, die schon die weder-noch-Frage trifft)
  3. ODER:           A∪B, A∪B̄, Ā∪B, Ā∪B̄
  4. ENTWEDER-ODER:  entweder A oder B (bzw. Ā/B̄, A/B̄, Ā/B)
  5. WEDER-NOCH:     weder A noch B (in einigen Kontexten auch weder Ā noch B̄)

Die Kontexte stammen aus textbausteine.py.
"""

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.methoden.textbausteine import SCENARIOS


_EINFACH = ["pa", "pna", "pb", "pnb"]
_UND = ["pab", "panb", "pnab", "pnanb"]
_ODER = ["paub", "paunb", "pnaub", "pnaunb"]
# (erster Teil, zweiter Teil, Atome des Ereignisses)
_ENTWEDER = [
    ("pa", "pb", ("anb", "nab")),
    ("pna", "pnb", ("anb", "nab")),
    ("pa", "pnb", ("ab", "nanb")),
    ("pna", "pb", ("ab", "nanb")),
]

# Ereignisse als Vereinigung der vier Atome ab, anb, nab, nanb
_ATOME = {
    "pa": ("ab", "anb"),
    "pna": ("nab", "nanb"),
    "pb": ("ab", "nab"),
    "pnb": ("anb", "nanb"),
    "pab": ("ab",),
    "panb": ("anb",),
    "pnab": ("nab",),
    "pnanb": ("nanb",),
    "paub": ("ab", "anb", "nab"),
    "paunb": ("ab", "anb", "nanb"),
    "pnaub": ("ab", "nab", "nanb"),
    "pnaunb": ("anb", "nab", "nanb"),
}


def _antwort(atome: tuple[str, ...], counts: dict[str, int], total: int) -> str:
    return numerical(sum(counts[a] for a in atome) / total, tolerance=0.001, decimals=4)


class AbsoluteHaeufigkeitenGenerator(TaskGenerator):
    generator_key = "stochastik.methoden.absolute_haeufigkeiten"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index in range(count):
            scenario = SCENARIOS[index % len(SCENARIOS)]
            texte = scenario.prob_texts

            counts = {atom: rng.randint(8, 95) for atom in ("ab", "anb", "nab", "nanb")}
            total = sum(counts.values())

            fragen: list[str] = []
            antworten: list[str] = []

            def frage(text: str, atome: tuple[str, ...]) -> None:
                fragen.append(f"{text}.")
                antworten.append(_antwort(atome, counts, total))

            # weder-noch zuerst wählen, damit die UND-Frage nicht dieselbe Gruppe trifft
            wn_key = rng.choice(sorted(scenario.weder_noch))
            und_key = rng.choice([k for k in _UND if k != wn_key])

            k = rng.choice(_EINFACH)
            frage(texte[k], _ATOME[k])
            frage(texte[und_key], _ATOME[und_key])
            k = rng.choice(_ODER)
            frage(texte[k], _ATOME[k])
            erst, zweit, atome = rng.choice(_ENTWEDER)
            frage(f"entweder {texte[erst]} oder {texte[zweit]}", atome)
            frage(scenario.weder_noch[wn_key], _ATOME[wn_key])

            einleitung = (
                f"{scenario.intro} "
                f"In einer Erhebung wurden insgesamt {total} Fälle beobachtet: "
                f"{counts['ab']} Fälle, in denen {texte['pab']}; "
                f"{counts['anb']} Fälle, in denen {texte['panb']}; "
                f"{counts['nab']} Fälle, in denen {texte['pnab']}; "
                f"{counts['nanb']} Fälle, in denen {texte['pnanb']}. "
                "Ein Fall wird zufällig ausgewählt. Berechnen Sie die Wahrscheinlichkeit, dass"
            )

            tasks.append(Task(einleitung=einleitung, fragen=fragen, antworten=antworten))

        return tasks
