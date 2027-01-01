"""Check 04 – Darlehen im Sachkontext.

Die Einleitung nennt Zweck und ein Angebot der Bank (Darlehenssumme, Zinssatz, Laufzeit). Fünf Teilfragen
greifen je einen anderen Aspekt dieses Angebots auf, in zufälliger Reihenfolge:

- Annuität des Angebots,
- Zinsen über die gesamte Laufzeit (mit der auf Cent gerundeten Annuität),
- Restschuld nach k Jahren (ebenso),
- Laufzeit, wenn statt der angebotenen Rate eine höhere gezahlt wird,
- mögliche Darlehenssumme bei gleichem Zinssatz und gleicher Laufzeit, wenn nur eine kleinere Rate tragbar ist.
"""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical_finanz_geld, numerical_finanz_laufzeit
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.finanzmathematik.shared import (
    annuitaet,
    annuitaet_k0,
    annuitaet_n,
    geld,
    jahren,
    mische_teilfragen,
    prozent,
    q_of,
    restschuld,
    rund2,
    sample_zinssatz,
    schoen,
)
from aufgaben.generators.finanzmathematik.szenarien import szenario_folge

_ANGEBOT = (
    "Ein Angebot der Bank sieht ein Annuitätendarlehen über {k0} zu {p} mit einer Laufzeit von {n} vor.",
    "Die Bank bietet ein Annuitätendarlehen über {k0} zu {p} an, das in {n} vollständig getilgt sein soll.",
)
_T_A = (
    "Berechne die jährliche Rate für Zins und Tilgung.",
    "Berechne den Betrag, der jedes Jahr an die Bank zu überweisen ist.",
)
_T_ZG = (
    "Berechne, wie viel Zinsen über die gesamte Laufzeit anfallen.",
    "Berechne, was das Darlehen insgesamt an Zinsen kostet.",
)
_T_RK = (
    "Berechne die Restschuld nach {k}.",
    "Berechne den Betrag, der nach der {k_ord}. Rate noch zu tilgen ist.",
)
_T_N = (
    "Berechne, nach wie vielen Jahren das Darlehen bei einer jährlichen Rate von {a} getilgt wäre.",
    "Berechne, wie lange die Rückzahlung bei einer höheren Rate von {a} pro Jahr dauern würde.",
)
_T_K0 = (
    "Berechne die Darlehenssumme, die bei gleichem Zinssatz, gleicher Laufzeit und einer jährlichen Rate von {a} möglich wäre.",
    "Berechne, wie hoch die Darlehenssumme bei gleichem Zinssatz und gleicher Laufzeit höchstens sein dürfte, wenn die jährliche Rate {a} nicht übersteigen soll.",
)


def _nicht_ganzzahlig(n: float) -> bool:
    """Laufzeiten wie 4,00 Jahre wirken konstruiert; mindestens 0,05 Abstand zur nächsten ganzen Zahl."""
    return abs(n - round(n)) >= 0.05


class DarlehenSachaufgabenGenerator(TaskGenerator):
    generator_key = "finanzmathematik.tilgungsrechnung.darlehen_sachaufgaben"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for sz in szenario_folge(rng, count, darlehen_jahre=(5, 30)):
            stufe = sz.stufe

            while True:
                k0, p, n = sz.darlehen(rng), sample_zinssatz(rng), sz.laufzeit(rng, 5, 30)
                q = q_of(p)
                a = rund2(annuitaet(k0, q, n))

                # höhere Rate → kürzere Laufzeit
                a_hoch = schoen(a * rng.uniform(1.15, 1.5), stufe)
                n_hoch = annuitaet_n(k0, a_hoch, q) if a_hoch > a else None

                # kleinere tragbare Rate → kleinere Darlehenssumme
                a_tief = schoen(a * rng.uniform(0.6, 0.9), stufe)

                if (
                    n_hoch is not None
                    and 2.0 < n_hoch < n - 0.5
                    and _nicht_ganzzahlig(n_hoch)
                    and 0 < a_tief < a
                ):
                    break

            k = rng.randint(2, n - 2)
            rk = restschuld(k0, a, q, k)

            paare = [
                (rng.choice(_T_A), numerical_finanz_geld(a)),
                (rng.choice(_T_ZG), numerical_finanz_geld(n * a - k0)),
                (rng.choice(_T_RK).format(k=jahren(k), k_ord=k), numerical_finanz_geld(rk)),
                (rng.choice(_T_N).format(a=geld(a_hoch)), numerical_finanz_laufzeit(n_hoch)),
                (rng.choice(_T_K0).format(a=geld(a_tief)), numerical_finanz_geld(annuitaet_k0(a_tief, q, n))),
            ]
            fragen, antworten = mische_teilfragen(rng, paare)

            angebot = rng.choice(_ANGEBOT).format(k0=geld(k0), p=prozent(p), n=jahren(n))
            tasks.append(Task(einleitung=f"{sz.intro_darlehen} {angebot}", fragen=fragen, antworten=antworten))

        return tasks
