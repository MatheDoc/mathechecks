"""Generator für Aufgaben mit absoluten Häufigkeiten im AB-Kontext (Sammlung "absolute-haeufigkeiten").

Gegeben sind die absoluten Häufigkeiten der vier Gruppen A∩B, A∩B̄, Ā∩B, Ā∩B̄, je Kontext mit eigenem Satz
(anzahlen). Zufällig ausgewählt wird eine Person, ein Paket, … (auswahl), gesucht sind relative Häufigkeiten.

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
from aufgaben.generators.stochastik.methoden.shared import _in_bereich
from aufgaben.generators.stochastik.methoden.textbausteine import SCENARIOS, ABScenarioTemplate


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


def _entweder_oder(erst: str, zweit: str) -> str:
    """Nennt ein gemeinsames Subjekt („eine Hantel“) nur einmal, vor „entweder“."""
    w1, w2 = erst.split(), zweit.split()
    n = next((i for i, w in enumerate(w1) if w[0].isupper()), len(w1)) + 1
    if w1[:n] == w2[:n]:
        return f"{' '.join(w1[:n])} entweder {' '.join(w1[n:])} oder {' '.join(w2[n:])}"
    return f"entweder {erst} oder {zweit}"


def _im_bereich(counts: dict[str, int], scenario: ABScenarioTemplate) -> dict[str, int]:
    """Verteilt die Gesamtanzahl nach den plausiblen Bereichen des Szenarios (ohne neue Zufallszahlen)."""
    b = scenario.bereiche
    if not b:
        return counts
    total = sum(counts.values())
    p_a, p_ba, p_bna = (
        _in_bereich(counts[atom], 8, 95, b[key]) / 100
        for atom, key in (("ab", "pa"), ("anb", "pba"), ("nab", "pbna"))
    )
    while True:
        n_a = round(total * p_a)
        n_ab = round(n_a * p_ba)
        n_nab = round((total - n_a) * p_bna)
        werte = {"ab": n_ab, "anb": n_a - n_ab, "nab": n_nab, "nanb": total - n_a - n_nab}
        if min(werte.values()) >= 2:
            return werte
        total *= 5  # bei seltenen Merkmalen bliebe eine Gruppe (fast) leer: dieselben Anteile, größere Erhebung


class AbsoluteHaeufigkeitenGenerator(TaskGenerator):
    generator_key = "stochastik.methoden.absolute_haeufigkeiten"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for index in range(count):
            scenario = SCENARIOS[index % len(SCENARIOS)]
            # „ein Paket“ wird zu „das Paket“: gemeint ist das zufällig ausgewählte
            unbestimmt, bestimmt = scenario.subjekt
            texte, weder_noch = (
                {k: t.replace(unbestimmt, bestimmt) if unbestimmt else t for k, t in quelle.items()}
                for quelle in (scenario.prob_texts, scenario.weder_noch)
            )

            counts = {atom: rng.randint(8, 95) for atom in ("ab", "anb", "nab", "nanb")}
            counts = _im_bereich(counts, scenario)
            total = sum(counts.values())

            fragen: list[str] = []
            antworten: list[str] = []

            def frage(text: str, atome: tuple[str, ...]) -> None:
                fragen.append(f"{text}.")
                antworten.append(_antwort(atome, counts, total))

            # weder-noch zuerst wählen, damit die UND-Frage nicht dieselbe Gruppe trifft
            wn_key = rng.choice(sorted(weder_noch))
            und_key = rng.choice([k for k in _UND if k != wn_key])

            k = rng.choice(_EINFACH)
            frage(texte[k], _ATOME[k])
            frage(texte[und_key], _ATOME[und_key])
            k = rng.choice(_ODER)
            frage(texte[k], _ATOME[k])
            erst, zweit, atome = rng.choice(_ENTWEDER)
            frage(_entweder_oder(texte[erst], texte[zweit]), atome)
            frage(weder_noch[wn_key], _ATOME[wn_key])

            einleitung = (
                f"{scenario.intro} "
                f"{scenario.anzahlen.format(n=total, **counts)} "
                f"{scenario.auswahl} wird zufällig ausgewählt. Berechne die Wahrscheinlichkeit, dass"
            )

            tasks.append(Task(einleitung=einleitung, fragen=fragen, antworten=antworten))

        return tasks
