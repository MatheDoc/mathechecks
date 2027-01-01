"""Check 3: Input und Output bestimmen, mit dem Lagerbestand abgleichen.

Alle drei Produktionsmatrizen sind gegeben (wie im Musterbeispiel); zu jeder
Teilfrage ist die passende Matrix zu wählen. Fehlende Matrizen zu bestimmen ist
Gegenstand von Check 2.
Güter und Matrizen heißen nach dem Sachkontext (siehe szenarien.py); intern
stehen r, z, m für die drei Stufen und RZ, ZE, RE für die Matrizen.
Mengen stehen im Fließtext („5 ME S1 und 10 ME S2“).

Vier Teilfragen zum selben Prozess (Reihenfolge per questionOrder: shuffle):

1. Input aus Output:   r = RZ·z,  z = ZE·m  oder  r = RE·m
2. Output aus Input:   m = ZE⁻¹·z, z = RZ⁻¹·r oder  m = RE⁻¹·r  (Lager vollständig räumen)
3. Lagerprüfung:       Bedarf für einen Auftrag mit dem Lager vergleichen, Nachbestellmengen
4. Verhältnis:         Güter der letzten Stufe im Verhältnis v, entweder
                       - Höchstmenge: A·(x·v) ≤ Lager, Engpass bestimmt x, oder
                       - Teil-Räumung: ein Input-Bestand wird vollständig verbraucht,
                         die übrigen Inputs werden passend bereitgestellt.
"""

import math
import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.lineare_algebra.mehrstufige_produktionsprozesse.mpp_shared import (
    antwort_gueter,
    einleitung_matrizen,
    erzeuge_mpp_triple,
    mat_vec,
)
from aufgaben.generators.lineare_algebra.mehrstufige_produktionsprozesse.szenarien import (
    Kontext,
    aufzaehlung,
    kontext_folge,
    mengen_text,
)

# (Output-Ebene, Input-Ebene, Matrix)
_STUFEN = {
    "z_r": ("z", "r", "RZ"),
    "m_z": ("m", "z", "ZE"),
    "m_r": ("m", "r", "RE"),
}

_INDEX = {"r": 0, "z": 1, "m": 2}


def _random_vec(rng: random.Random, n: int, low: int = 1, high: int = 9) -> list[int]:
    return [rng.randint(low, high) for _ in range(n)]


def _hat_doppelte(mat: list[list[int]]) -> bool:
    zeilen = [tuple(z) for z in mat]
    spalten = list(zip(*mat))
    return len(set(zeilen)) < len(zeilen) or len(set(spalten)) < len(spalten)


def _verhaeltnis_text(v: list[int]) -> str:
    return ":".join(str(x) for x in v)


def _frage_input(rng, alle, dims, k: Kontext):
    stufe = rng.choice(list(_STUFEN))
    out, inp, mat = _STUFEN[stufe]
    s_out, s_inp = k.stufen[_INDEX[out]], k.stufen[_INDEX[inp]]
    x = _random_vec(rng, dims[out])
    y = mat_vec(alle[mat], x)
    if any(v > 500 for v in y):
        return None
    text = (
        f"Es sollen {mengen_text(s_out.namen(dims[out]), x)} hergestellt werden. "
        f"Bestimme die dafür benötigten Mengen der {s_inp.plural}."
    )
    return text, antwort_gueter(s_inp.namen(dims[inp]), y)


def _frage_output(stufe, rng, alle, dims, k: Kontext):
    out, inp, mat = _STUFEN[stufe]
    s_out, s_inp = k.stufen[_INDEX[out]], k.stufen[_INDEX[inp]]
    x = _random_vec(rng, dims[out])
    y = mat_vec(alle[mat], x)
    if any(v > 500 for v in y):
        return None
    text = (
        f"Im Lager befinden sich {mengen_text(s_inp.namen(dims[inp]), y)}. "
        f"Sie sollen vollständig zu {s_out.dativ} verarbeitet werden. "
        f"Bestimme die Mengen der {s_out.plural}, die damit hergestellt "
        f"werden können."
    )
    return text, antwort_gueter(s_out.namen(dims[out]), x)


def _frage_lager(rng, alle, dims, k: Kontext):
    stufe = rng.choice(list(_STUFEN))
    out, inp, mat = _STUFEN[stufe]
    s_out, s_inp = k.stufen[_INDEX[out]], k.stufen[_INDEX[inp]]
    n_inp = dims[inp]
    if n_inp < 2:
        return None
    x = [rng.randint(1, 6) * 5 for _ in range(dims[out])]
    bedarf = mat_vec(alle[mat], x)
    if any(v > 2000 for v in bedarf):
        return None

    # mindestens ein Engpass und mindestens ein ausreichender Bestand
    knapp = set(rng.sample(range(n_inp), rng.randint(1, n_inp - 1)))
    lager, nachbestellen = [], []
    for i, b in enumerate(bedarf):
        if i in knapp:
            fehl = rng.randint(1, max(1, b // 2 // 10)) * 10
            if fehl >= b:
                return None
            lager.append(b - fehl)
            nachbestellen.append(fehl)
        else:
            lager.append(b + rng.randint(0, max(1, b // 2 // 10)) * 10)
            nachbestellen.append(0)

    # Zwischenprodukte stellt der Betrieb selbst her, nur Rohstoffe bestellt er nach
    fehlt = "nachbestellt" if inp == "r" else "zusätzlich hergestellt"
    text = (
        f"Ein Auftrag umfasst {mengen_text(s_out.namen(dims[out]), x)}. "
        f"Im Lager befinden sich {mengen_text(s_inp.namen(n_inp), lager)}. "
        f"Bestimme die Mengen der {s_inp.plural}, die für den Auftrag "
        f"{fehlt} werden müssen (jeweils 0, falls der Bestand ausreicht)."
    )
    return text, antwort_gueter(s_inp.namen(n_inp), nachbestellen)


def _frage_verhaeltnis(rng, alle, dims, k: Kontext):
    nE = dims["m"]
    stufe = rng.choice(["m_r", "m_z"])
    _, inp, mat = _STUFEN[stufe]
    s_out, s_inp = k.stufen[2], k.stufen[_INDEX[inp]]
    n_inp = dims[inp]
    v = [rng.randint(1, 4) for _ in range(nE)]
    if len(set(v)) == 1 or math.gcd(*v) != 1:
        return None
    b = mat_vec(alle[mat], v)  # Bedarf für eine "Verhältnis-Einheit"
    namen_out = s_out.namen(nE)
    verhaeltnis = (
        f"Die {s_out.plural} {aufzaehlung(namen_out)} sollen im Verhältnis "
        f"{_verhaeltnis_text(v)} hergestellt werden."
    )

    if rng.random() < 0.5:
        # Höchstmenge: Engpass bestimmt x
        if n_inp < 2:
            return None
        x_max = rng.randint(4, 30)
        engpass = rng.choice([i for i, bi in enumerate(b) if bi > 0])
        lager = []
        for i, bi in enumerate(b):
            if i == engpass:
                lager.append(bi * x_max)
            else:
                lager.append(bi * x_max + rng.randint(bi + 1, 3 * bi + 10))
        if any(w > 6000 for w in lager):
            return None
        text = (
            f"Im Lager befinden sich {mengen_text(s_inp.namen(n_inp), lager)}. "
            f"{verhaeltnis} Bestimme die Mengen der {s_out.plural}, die "
            f"damit höchstens hergestellt werden können."
        )
    else:
        # Teil-Räumung: genau ein Input-Bestand wird vollständig verbraucht
        x_max = rng.randint(5, 40)
        i = rng.randrange(n_inp)
        if b[i] == 0:
            return None
        bestand = b[i] * x_max
        if bestand > 6000:
            return None
        text = (
            f"Von {s_inp.name(i)} sind noch {bestand} ME vorrätig, die vollständig "
            f"verbraucht werden sollen; alles Übrige wird passend "
            f"bereitgestellt. {verhaeltnis} Bestimme die Mengen der "
            f"{s_out.plural}, die dann hergestellt werden."
        )
    return text, antwort_gueter(namen_out, [x_max * vj for vj in v])


class InputOutputGenerator(TaskGenerator):
    generator_key = (
        "lineare_algebra.mehrstufige_produktionsprozesse"
        ".input_output"
    )

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        seen: set[tuple] = set()

        for kontext in kontext_folge(seed, count):
            # Output-Variante vorab wählen (Gleichverteilung); nur die dafür
            # nötige Matrix muss invertierbar sein
            output_stufe = rng.choice(list(_STUFEN))
            brauche_inv = {"z_r": {"RZ"}, "m_z": {"ZE"}, "m_r": {"RZ", "ZE"}}[output_stufe]

            for _ in range(5000):
                result = erzeuge_mpp_triple(rng, brauche_inv=brauche_inv)
                if result is None:
                    continue
                nR, nZ, nE, rz, ze, re = result
                sig = (tuple(map(tuple, rz)), tuple(map(tuple, ze)))
                if sig in seen:
                    continue
                alle = {"RZ": rz, "ZE": ze, "RE": re}
                dims = {"r": nR, "z": nZ, "m": nE}

                teile = [
                    _frage_input(rng, alle, dims, kontext),
                    _frage_output(output_stufe, rng, alle, dims, kontext),
                    _frage_lager(rng, alle, dims, kontext),
                    _frage_verhaeltnis(rng, alle, dims, kontext),
                ]
                if any(t is None for t in teile):
                    continue
                # keine Matrix mit zwei gleichen Zeilen oder Spalten (zwei Güter mit
                # identischem Bedarf bzw. identischer Zusammensetzung wirken konstruiert)
                if any(_hat_doppelte(mat) for mat in (rz, ze, re)):
                    continue
                seen.add(sig)

                tasks.append(Task(
                    einleitung=(
                        f"{kontext.prozess_text(nR, nZ, nE)}</p> <p>"
                        + einleitung_matrizen(
                            {kontext.matrix(name): alle[name] for name in ("RZ", "ZE", "RE")}
                        )
                    ),
                    fragen=[t[0] for t in teile],
                    antworten=[t[1] for t in teile],
                ))
                break
            else:
                raise ValueError(
                    "Konnte keine weitere Aufgabe für Input/Output erzeugen."
                )

        return tasks
