"""Check 6: Bestimmung konkreter Produktionsvektoren bei Lagerräumung.

Drei Teilfragen zum mehrdeutigen Produktionsvektor m(t):
  1. Mengenvorgabe:    von E_i genau w ME
  2. Mengenverhältnis: von E_i k-mal so viele ME wie von E_j
  3. Geldvorgabe:      variable Kosten, Erlös oder Deckungsbeitrag betragen w GE
"""

import random
from fractions import Fraction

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

_VIELFACHES = {2: "doppelt so viele", 3: "dreimal so viele"}


def _szenario_signatur(sz: ProduktionsSzenario) -> tuple:
    return (tuple(sz.a), tuple(sz.b), sz.t_min, sz.t_max,
            tuple(sz.kv), tuple(sz.p))


def _verhaeltnis_kandidaten(sz: ProduktionsSzenario) -> list[tuple[int, int, int, int]]:
    """(i, j, k, t) mit m_i(t) = k · m_j(t), t ganzzahlig im Inneren, beide Mengen > 0."""
    kandidaten = []
    for i in range(4):
        for j in range(4):
            if i == j:
                continue
            for k in _VIELFACHES:
                nenner = sz.b[i] - k * sz.b[j]
                if nenner == 0:
                    continue
                t = Fraction(k * sz.a[j] - sz.a[i], nenner)
                if t.denominator != 1 or not (sz.t_min < t < sz.t_max):
                    continue
                t = int(t)
                if komponente(sz, j, t) > 0:
                    kandidaten.append((i, j, k, t))
    return kandidaten


class LagerraeumungParameterGenerator(TaskGenerator):
    generator_key = "lineare_algebra.mehrstufige_produktionsprozesse.lagerraeumung_parameter"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        seen: set[tuple] = set()

        for kontext in kontext_folge(seed, count):
            gut = kontext.stufen[2]
            for _ in range(300):
                sz = erzeuge_szenario(rng)
                sig = _szenario_signatur(sz)
                if sig in seen:
                    continue

                inner_min = sz.t_min + 1 if sz.t_max - sz.t_min > 2 else sz.t_min
                inner_max = sz.t_max - 1 if sz.t_max - sz.t_min > 2 else sz.t_max

                # --- Frage 1: Mengenvorgabe ---
                idx1 = rng.choice([i for i in range(4) if sz.b[i] != 0])
                t1 = rng.randint(inner_min, inner_max)
                wert1 = komponente(sz, idx1, t1)

                # --- Frage 2: Mengenverhältnis ---
                kandidaten = _verhaeltnis_kandidaten(sz)
                if not kandidaten:
                    continue
                i2, j2, k2, t2 = rng.choice(kandidaten)

                # --- Frage 3: Geldvorgabe ---
                groesse, koeff = rng.choice([
                    ("die variablen Kosten", koeff_variable_kosten),
                    ("der Erlös", koeff_erloes),
                    ("der Deckungsbeitrag", koeff_deckungsbeitrag),
                ])
                c0, c1 = koeff(sz)
                if c1 == 0:
                    continue
                t3 = rng.randint(inner_min, inner_max)
                wert3 = c0 + c1 * t3
                verb = "betragen" if groesse.startswith("die") else "beträgt"

                seen.add(sig)
                fragen = [
                    f"Bestimmen Sie \\( t \\) so, dass von {gut.name(idx1)} genau {wert1} ME produziert werden.",
                    f"Bestimmen Sie \\( t \\) so, dass von {gut.name(i2)} {_VIELFACHES[k2]} ME "
                    f"produziert werden wie von {gut.name(j2)}.",
                    f"Bestimmen Sie \\( t \\) so, dass {groesse} {wert3} GE {verb}.",
                ]
                antworten = [numerical_int(t1), numerical_int(t2), numerical_int(t3)]

                tasks.append(Task(
                    einleitung=einleitung_text(sz, kontext),
                    fragen=fragen,
                    antworten=antworten,
                ))
                break
            else:
                raise ValueError(
                    "Konnte keine weitere Aufgabe für Lagerräumung-Parameter erzeugen."
                )

        return tasks
