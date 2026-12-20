"""Check 6: Bestimmung konkreter Produktionsvektoren bei Lagerräumung.

Drei Teilfragen zum mehrdeutigen Produktionsvektor m(t):
  1. Mengenvorgabe:    von E_i genau w ME, insgesamt w ME oder von E_i und E_j
                       zusammen w ME (Varianten zyklisch)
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
    summe_komponenten,
    numerical_int,
)
from aufgaben.generators.lineare_algebra.mehrstufige_produktionsprozesse.szenarien import (
    kontext_folge,
)

_VIELFACHES = {2: "doppelt so viele", 3: "dreimal so viele"}
_MENGEN_VARIANTEN = ("einzeln", "gesamt", "paar")


def _verb_menge(wert: int) -> str:
    return "wird" if wert == 1 else "werden"


def _mengenfrage(sz: ProduktionsSzenario, gut, variante: str, t: int,
                 rng: random.Random) -> str | None:
    """Teilfrage zur Mengenvorgabe für den Zielwert t, None wenn nicht möglich."""
    if variante == "einzeln":
        idx = rng.choice([i for i in range(4) if sz.b[i] != 0])
        wert = komponente(sz, idx, t)
        return (f"Bestimme \\( t \\) so, dass von {gut.name(idx)} genau {wert} ME "
                f"produziert {_verb_menge(wert)}.")
    if variante == "gesamt":
        if sum(sz.b) == 0:
            return None
        wert = summe_komponenten(sz, t)
        return (f"Bestimme \\( t \\) so, dass insgesamt genau {wert} ME "
                f"produziert {_verb_menge(wert)}.")
    paare = [(i, j) for i in range(4) for j in range(i + 1, 4) if sz.b[i] + sz.b[j] != 0]
    if not paare:
        return None
    i, j = rng.choice(paare)
    wert = komponente(sz, i, t) + komponente(sz, j, t)
    return (f"Bestimme \\( t \\) so, dass von {gut.name(i)} und {gut.name(j)} zusammen "
            f"genau {wert} ME produziert {_verb_menge(wert)}.")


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

        for nr, kontext in enumerate(kontext_folge(seed, count)):
            variante = _MENGEN_VARIANTEN[nr % len(_MENGEN_VARIANTEN)]
            gut = kontext.stufen[2]
            for _ in range(300):
                sz = erzeuge_szenario(rng)
                sig = _szenario_signatur(sz)
                if sig in seen:
                    continue

                inner_min = sz.t_min + 1 if sz.t_max - sz.t_min > 2 else sz.t_min
                inner_max = sz.t_max - 1 if sz.t_max - sz.t_min > 2 else sz.t_max

                # --- Frage 1: Mengenvorgabe ---
                t1 = rng.randint(inner_min, inner_max)
                frage1 = _mengenfrage(sz, gut, variante, t1, rng)
                if frage1 is None:
                    continue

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
                    frage1,
                    f"Bestimme \\( t \\) so, dass von {gut.name(i2)} {_VIELFACHES[k2]} ME "
                    f"produziert werden wie von {gut.name(j2)}.",
                    f"Bestimme \\( t \\) so, dass {groesse} {wert3} GE {verb}.",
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
