"""Check 03 – Rente im Sachkontext (vier Teilfragen mit eigenen Zahlen, zufällige Reihenfolge)."""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical_finanz_geld, numerical_finanz_laufzeit
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.finanzmathematik.shared import (
    geld,
    mische_teilfragen,
    prozent,
    q_of,
    rente_n_aus_barwert,
    rente_n_aus_endwert,
    rentenbarwert,
    rentenendwert,
    renten_faktor,
    sample_zinssatz,
    schoen,
    zeitpunkt_phrase,
)
from aufgaben.generators.finanzmathematik.szenarien import (
    Szenario,
    renten_einleitung,
    renten_rahmen,
    szenario_folge,
    ziehe_entnahme,
    ziehe_sparen,
)

_T_RN = (
    "{S} zahlt {n} Jahre lang {zp} {r} auf ein Konto ein, das mit {p} verzinst wird. Berechne den Betrag, über den {pron} am Ende der Laufzeit verfügt.",
    "{S} spart {zweck} und legt dafür {n} Jahre lang {zp} {r} zu {p} an. Berechne das Guthaben am Ende des letzten Jahres.",
)
_T_R0 = (
    "{S} möchte {n} Jahre lang {zp} {r} {ze} entnehmen können. Berechne den Betrag, der dafür heute zu {p} angelegt werden muss.",
    "Um {n} Jahre lang {zp} {r} {ze} entnehmen zu können, legt {s} heute einen Betrag zu {p} an. Berechne, wie hoch dieser Betrag sein muss.",
)
_T_R_END = (
    "{S} möchte nach {n} Jahren {zweck} über {rn} verfügen und zahlt dafür {zp} einen festen Betrag auf ein mit {p} verzinstes Konto ein. Berechne, wie hoch dieser Betrag sein muss.",
)
_T_R_BAR = (
    "{S} legt heute {r0} zu {p} an und möchte daraus {n} Jahre lang {zp} einen gleich hohen Betrag {ze} entnehmen, sodass das Kapital am Ende aufgebraucht ist. Berechne diesen Betrag.",
)
_T_N_END = (
    "{S} zahlt {zweck} {zp} {r} auf ein mit {p} verzinstes Konto ein. Berechne, nach wie vielen Jahren ein Guthaben von {rn} erreicht ist.",
)
_T_N_BAR = (
    "{S} legt {r0} zu {p} an und entnimmt daraus {zp} {r} {ze}. Berechne, wie viele Jahre lang {pron} diesen Betrag in voller Höhe entnehmen kann.",
)


def _fill(template: str, sz: Szenario, **werte) -> str:
    return template.format(
        S=sz.subjekt, s=sz.subjekt_im_satz, pron=sz.pron, zweck=sz.zweck_anlage,
        ze=renten_rahmen(sz).zweck_entnahme, **werte,
    )


class RenteSachaufgabenGenerator(TaskGenerator):
    generator_key = "finanzmathematik.rentenrechnung.rente_sachaufgaben"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for sz in szenario_folge(rng, count):
            stufe = sz.stufe
            paare: list[tuple[str, str]] = []

            # R_n gesucht (Sparen)
            vor = rng.random() < 0.5
            r, n = ziehe_sparen(rng, sz)
            p = sample_zinssatz(rng)
            paare.append((
                _fill(rng.choice(_T_RN), sz, n=n, zp=zeitpunkt_phrase(rng, vor), r=geld(r), p=prozent(p)),
                numerical_finanz_geld(rentenendwert(r, q_of(p), n, vor)),
            ))

            # R_0 gesucht (Entnehmen)
            vor = rng.random() < 0.5
            r, n = ziehe_entnahme(rng, sz)
            p = sample_zinssatz(rng)
            paare.append((
                _fill(rng.choice(_T_R0), sz, n=n, zp=zeitpunkt_phrase(rng, vor), r=geld(r), p=prozent(p)),
                numerical_finanz_geld(rentenbarwert(r, q_of(p), n, vor)),
            ))

            # r gesucht (aus Endwert oder Barwert)
            vor = rng.random() < 0.5
            p = sample_zinssatz(rng)
            q = q_of(p)
            if rng.random() < 0.5:
                r, n = ziehe_sparen(rng, sz)
                rn = schoen(rentenendwert(r, q, n, vor), stufe)
                paare.append((
                    _fill(rng.choice(_T_R_END), sz, n=n, rn=geld(rn), zp=zeitpunkt_phrase(rng, vor), p=prozent(p)),
                    numerical_finanz_geld(rn / renten_faktor(q, n, vor)),
                ))
            else:
                r, n = ziehe_entnahme(rng, sz)
                r0 = schoen(rentenbarwert(r, q, n, vor), stufe)
                paare.append((
                    _fill(rng.choice(_T_R_BAR), sz, r0=geld(r0), p=prozent(p), n=n, zp=zeitpunkt_phrase(rng, vor)),
                    numerical_finanz_geld(r0 * q**n / renten_faktor(q, n, vor)),
                ))

            # n gesucht (aus Endwert oder Barwert)
            while True:
                vor = rng.random() < 0.5
                p = sample_zinssatz(rng)
                q = q_of(p)
                if rng.random() < 0.5:
                    r, n = ziehe_sparen(rng, sz)
                    rn = schoen(rentenendwert(r, q, n, vor), stufe)
                    n_antwort = rente_n_aus_endwert(r, rn, q, vor)
                    frage = _fill(rng.choice(_T_N_END), sz, zp=zeitpunkt_phrase(rng, vor), r=geld(r), p=prozent(p), rn=geld(rn))
                else:
                    r, n = ziehe_entnahme(rng, sz)
                    r0 = schoen(rentenbarwert(r, q, n, vor), stufe)
                    n_antwort = rente_n_aus_barwert(r, r0, q, vor)
                    frage = _fill(rng.choice(_T_N_BAR), sz, r0=geld(r0), p=prozent(p), zp=zeitpunkt_phrase(rng, vor), r=geld(r))
                if n_antwort is not None and n_antwort > 1.0:
                    break
            paare.append((frage, numerical_finanz_laufzeit(n_antwort)))

            fragen, antworten = mische_teilfragen(rng, paare)
            tasks.append(Task(einleitung=renten_einleitung(sz), fragen=fragen, antworten=antworten))

        return tasks
