"""Check 05 – Kapitalauf- und -abbau im Sachkontext (vier Teilfragen, zufällige Reihenfolge).

Aufbau (Startkapital und Sparrate) folgt dem Sparziel des Szenarios und bleibt unter dessen Höchstbetrag, Abbau (Kapital und Entnahme)
dem Entnahmezweck (``RENTEN_RAHMEN``). Beim Abbau sinkt das Kapital tatsächlich (Entnahme > Zinsen),
gesuchte Laufzeiten liegen im plausiblen Rahmen des Szenarios.
"""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical_finanz_geld, numerical_finanz_laufzeit
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.finanzmathematik.shared import (
    geld,
    kapital_en,
    kapital_n,
    mische_teilfragen,
    prozent,
    q_of,
    rentenbarwert,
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
    ziehe_startkapital,
)

_T_EN_AUF = (
    "{S} hat {zweck} bereits {k0} angespart und zahlt weitere {n} Jahre lang {zp} {r} auf dasselbe Konto ein. Das Guthaben wird mit {p} verzinst. Berechne das Guthaben am Ende der Laufzeit.",
)
_T_EN_AB = (
    "{S} verfügt über {k0}, die zu {p} angelegt sind, und entnimmt daraus {n} Jahre lang {zp} {r} {ze}. Berechne den Betrag, der am Ende der Laufzeit noch vorhanden ist.",
)
_T_K0_AUF = (
    "{S} möchte in {n} Jahren {zweck} über {en} verfügen und wird dafür {zp} {r} zu {p} einzahlen. Berechne den Betrag, der zusätzlich heute einmalig zum selben Zinssatz angelegt werden muss.",
)
_T_K0_AB = (
    "{S} möchte {n} Jahre lang {zp} {r} {ze} entnehmen und am Ende noch über {en} verfügen. Berechne den Betrag, der dafür heute zu {p} angelegt werden muss.",
)
_T_R_AUF = (
    "{S} legt heute {zweck} {k0} zu {p} an und möchte in {n} Jahren über {en} verfügen. Berechne den Betrag, der dafür zusätzlich {zp} eingezahlt werden muss.",
)
_T_R_AB = (
    "{S} hat {k0} zu {p} angelegt. Nach {n} Jahren soll noch ein Restbetrag von {en} vorhanden sein. Berechne den Betrag, den {pron} {zp} {ze} entnehmen kann.",
)
_T_N_AB = (
    "{S} hat {k0} zu {p} angelegt und entnimmt daraus {zp} {r} {ze}. Berechne, für wie viele Jahre das Kapital reicht.",
    "{S} hat {k0} zu {p} angelegt und entnimmt daraus {zp} {r} {ze}. Berechne, nach wie vielen Jahren noch ein Guthaben von {en} vorhanden ist.",
)
_T_N_AUF = (
    "{S} hat {zweck} {k0} zu {p} angelegt und zahlt zusätzlich {zp} {r} ein. Berechne, nach wie vielen Jahren ein Guthaben von {en} erreicht ist.",
)


def _fill(template: str, sz: Szenario, **werte) -> str:
    return template.format(
        S=sz.pron.capitalize(), pron=sz.pron, zweck=sz.zweck_anlage, ze=renten_rahmen(sz).zweck_entnahme, **werte,
    )


def _aufbau(rng: random.Random, sz: Szenario) -> tuple[float, float, float, int, bool]:
    """Startkapital, Sparrate, Zinssatz, Laufzeit, Zahlungsweise eines Kapitalaufbaus.

    Das Endkapital bleibt im plausiblen Rahmen des Sparziels (``sparziel_max``).
    """
    while True:
        r, n = ziehe_sparen(rng, sz)
        k0, p, vor = ziehe_startkapital(rng, sz), sample_zinssatz(rng), rng.random() < 0.5
        if kapital_en(k0, r, q_of(p), n, vor, True) <= renten_rahmen(sz).sparziel_max:
            return k0, r, p, n, vor


def _abbau(rng: random.Random, sz: Szenario) -> tuple[float, float, float, int, bool] | None:
    """Kapital, Entnahme, Zinssatz, Laufzeit, Zahlungsweise eines Kapitalabbaus mit Restbetrag.

    Das Kapital reicht für die ``n`` Entnahmen und lässt einen Rest (das 1,15- bis 1,6-Fache des
    Rentenbarwerts), sinkt aber jedes Jahr, weil die Entnahme die Zinsen übersteigt.
    """
    r, n = ziehe_entnahme(rng, sz)
    p, vor = sample_zinssatz(rng), rng.random() < 0.5
    q = q_of(p)
    k0 = schoen(rentenbarwert(r, q, n, vor) * rng.uniform(1.15, 1.6), sz.stufe)
    if r * (q if vor else 1.0) <= k0 * (q - 1.0):
        return None
    return k0, r, p, n, vor


def _ziehe_abbau(rng: random.Random, sz: Szenario) -> tuple[float, float, float, int, bool]:
    while (werte := _abbau(rng, sz)) is None:
        pass
    return werte


class KapitalaufbauAbbauSachaufgabenGenerator(TaskGenerator):
    generator_key = "finanzmathematik.rentenrechnung.kapitalaufbau_abbau_sachaufgaben"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []

        for sz in szenario_folge(rng, count):
            stufe = sz.stufe
            rahmen = renten_rahmen(sz)
            paare: list[tuple[str, str]] = []

            # E_n gesucht
            aufbau = rng.random() < 0.5
            k0, r, p, n, vor = _aufbau(rng, sz) if aufbau else _ziehe_abbau(rng, sz)
            en = kapital_en(k0, r, q_of(p), n, vor, aufbau)
            paare.append((
                _fill(rng.choice(_T_EN_AUF if aufbau else _T_EN_AB), sz, k0=geld(k0), n=n, zp=zeitpunkt_phrase(rng, vor), r=geld(r), p=prozent(p)),
                numerical_finanz_geld(en),
            ))

            # K_0 gesucht
            while True:
                aufbau = rng.random() < 0.5
                k0, r, p, n, vor = _aufbau(rng, sz) if aufbau else _ziehe_abbau(rng, sz)
                q = q_of(p)
                en = schoen(kapital_en(k0, r, q, n, vor, aufbau), stufe)
                rn = r * renten_faktor(q, n, vor)
                k0_antwort = (en - rn) / q**n if aufbau else (en + rn) / q**n
                if en > 0 and k0_antwort > 0:
                    break
            paare.append((
                _fill(rng.choice(_T_K0_AUF if aufbau else _T_K0_AB), sz, n=n, en=geld(en), zp=zeitpunkt_phrase(rng, vor), r=geld(r), p=prozent(p)),
                numerical_finanz_geld(k0_antwort),
            ))

            # r gesucht
            while True:
                aufbau = rng.random() < 0.5
                k0, r, p, n, vor = _aufbau(rng, sz) if aufbau else _ziehe_abbau(rng, sz)
                q = q_of(p)
                en = schoen(kapital_en(k0, r, q, n, vor, aufbau), stufe)
                faktor = renten_faktor(q, n, vor)
                r_antwort = (en - k0 * q**n) / faktor if aufbau else (k0 * q**n - en) / faktor
                if en > 0 and r_antwort > 0:
                    break
            paare.append((
                _fill(rng.choice(_T_R_AUF if aufbau else _T_R_AB), sz, k0=geld(k0), p=prozent(p), n=n, en=geld(en), zp=zeitpunkt_phrase(rng, vor)),
                numerical_finanz_geld(r_antwort),
            ))

            # n gesucht
            while True:
                aufbau = rng.random() < 0.3
                if aufbau:
                    k0, r, p, n, vor = _aufbau(rng, sz)
                    q = q_of(p)
                    en = schoen(kapital_en(k0, r, q, n, vor, True), stufe)
                    template = _T_N_AUF[0]
                    lo, hi = sz.anlage_jahre
                else:
                    k0, r, p, n, vor = _ziehe_abbau(rng, sz)
                    q = q_of(p)
                    if rng.random() < 0.5:
                        # vollständig aufgebraucht: Kapital ≈ Rentenbarwert der n Entnahmen
                        k0 = schoen(rentenbarwert(r, q, n, vor), stufe)
                        en = 0.0
                        template = _T_N_AB[0]
                    else:
                        en = schoen(kapital_en(k0, r, q, n, vor, False), stufe)
                        template = _T_N_AB[1]
                    lo, hi = rahmen.entnahme_jahre
                n_antwort = kapital_n(k0, r, q, en, vor, aufbau)
                if n_antwort is not None and max(1.0, lo - 1) < n_antwort <= hi + 1:
                    break
            paare.append((
                _fill(template, sz, k0=geld(k0), p=prozent(p), zp=zeitpunkt_phrase(rng, vor), r=geld(r), en=geld(en)),
                numerical_finanz_laufzeit(n_antwort),
            ))

            fragen, antworten = mische_teilfragen(rng, paare)
            tasks.append(Task(einleitung=renten_einleitung(sz), fragen=fragen, antworten=antworten))

        return tasks
