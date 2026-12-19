"""Check 5: Zulässiger Bereich und Minimierung/Maximierung bei Lagerräumung.

Drei Teilfragen zum mehrdeutigen Produktionsvektor m(t):
  1. ökonomisch sinnvoller Bereich [t_min; t_max]
  2. Mengenfrage: minimale oder maximale Menge eines Endprodukts
  3. Kennzahl im Wechsel: minimale variable Kosten, maximaler Erlös
     oder maximaler Deckungsbeitrag

Die Varianten werden zyklisch über den Pool verteilt: Mengenfrage über
(min/max) × (unterer/oberer Rand), Kennzahl über (K_v/E/DB) × (unterer/oberer
Rand). Passende Szenarien werden per Verwerfen gezogen.
"""

import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.lineare_algebra.mehrstufige_produktionsprozesse.shared import (
    ProduktionsSzenario,
    einleitung_text,
    erzeuge_szenario,
    koeff_deckungsbeitrag,
    koeff_erloes,
    koeff_variable_kosten,
    komponente,
    numerical_int,
)
from aufgaben.generators.lineare_algebra.mehrstufige_produktionsprozesse.szenarien import (
    kontext_folge,
)

# (Fragetext, Koeffizientenfunktion, maximieren?)
_KENNZAHLEN = [
    ("Bestimme die minimalen variablen Kosten.", koeff_variable_kosten, False),
    ("Bestimme den maximalen Erlös.", koeff_erloes, True),
    ("Bestimme den maximalen Deckungsbeitrag.", koeff_deckungsbeitrag, True),
]

# Mengenfrage: (maximieren?, Optimum am oberen Rand?)
_MENGEN_VARIANTEN = [(True, True), (False, True), (True, False), (False, False)]


def _szenario_signatur(sz: ProduktionsSzenario) -> tuple:
    return (tuple(sz.a), tuple(sz.b), sz.t_min, sz.t_max,
            tuple(sz.kv), tuple(sz.p))


def _optimum_oben(steigung: int, maximieren: bool) -> bool:
    """Liegt das Optimum einer linearen Funktion mit dieser Steigung am oberen Rand?"""
    return (steigung > 0) == maximieren


def _mengen_kandidaten(sz: ProduktionsSzenario, maximieren: bool, oben: bool) -> list[int]:
    """Endprodukte 1–3, deren Optimum am gewünschten Rand liegt und nicht 0 ist.

    Die vierte Komponente ist t selbst und bleibt außen vor.
    """
    kandidaten = []
    for i in range(3):
        if _optimum_oben(sz.b[i], maximieren) != oben:
            continue
        t_opt = sz.t_max if oben else sz.t_min
        if komponente(sz, i, t_opt) > 0:
            kandidaten.append(i)
    return kandidaten


class LagerraeumungOptimierungGenerator(TaskGenerator):
    generator_key = "lineare_algebra.mehrstufige_produktionsprozesse.lagerraeumung_optimierung"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        seen: set[tuple] = set()

        mengen_folge = _MENGEN_VARIANTEN[:]
        rng.shuffle(mengen_folge)
        kennzahl_folge = [(k, oben) for oben in (True, False) for k in range(3)]
        rng.shuffle(kennzahl_folge)

        for n, kontext in enumerate(kontext_folge(seed, count)):
            gut = kontext.stufen[2]
            m_max, m_oben = mengen_folge[n % len(mengen_folge)]
            k_idx, k_oben = kennzahl_folge[n % len(kennzahl_folge)]
            k_text, k_koeff, k_max = _KENNZAHLEN[k_idx]

            for _ in range(2000):
                sz = erzeuge_szenario(rng)
                sig = _szenario_signatur(sz)
                if sig in seen:
                    continue

                # --- Frage 2: Mengenfrage ---
                kandidaten = _mengen_kandidaten(sz, m_max, m_oben)
                if not kandidaten:
                    continue
                idx = rng.choice(kandidaten)
                menge = komponente(sz, idx, sz.t_max if m_oben else sz.t_min)

                # --- Frage 3: Kennzahl ---
                c0, c1 = k_koeff(sz)
                if c1 == 0 or _optimum_oben(c1, k_max) != k_oben:
                    continue
                wert = c0 + c1 * (sz.t_max if k_oben else sz.t_min)

                seen.add(sig)
                if m_max:
                    mengen_text = (f"Bestimme die maximale Menge, die von "
                                   f"{gut.name(idx)} produziert werden könnte.")
                else:
                    mengen_text = (f"Bestimme die minimale Menge, die von "
                                   f"{gut.name(idx)} produziert werden müsste.")

                fragen = [
                    "Bestimme den ökonomisch sinnvollen Bereich "
                    "\\( [t_{min};\\,t_{max}] \\) für \\( t \\).",
                    mengen_text,
                    k_text,
                ]
                antworten = [
                    f"\\( t_{{min}}= \\){numerical_int(sz.t_min)} "
                    f"\\( t_{{max}}= \\){numerical_int(sz.t_max)}",
                    numerical_int(menge),
                    numerical_int(wert),
                ]

                tasks.append(Task(
                    einleitung=einleitung_text(sz, kontext, mit_bereich=False),
                    fragen=fragen,
                    antworten=antworten,
                ))
                break
            else:
                raise ValueError(
                    "Konnte keine weitere Aufgabe für Lagerräumung-Optimierung erzeugen."
                )

        return tasks
