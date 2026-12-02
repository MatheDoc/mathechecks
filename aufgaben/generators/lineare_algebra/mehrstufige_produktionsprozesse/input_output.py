"""Check 3: Input und Output bestimmen, mit dem Lagerbestand abgleichen.

Zwei der drei Matrizen RZ, ZE, RE sind gegeben (die dritte ggf. berechnen).
Vier Teilfragen zum selben Prozess (Reihenfolge per questionOrder: shuffle):

1. Input aus Output:   r = RZ·z,  z = ZE·m  oder  r = RE·m
2. Output aus Input:   m = ZE⁻¹·z, z = RZ⁻¹·r oder  m = RE⁻¹·r  (Lager vollständig räumen)
3. Lagerprüfung:       Bedarf für einen Auftrag mit dem Lager vergleichen, Nachbestellmengen
4. Verhältnis:         Endprodukte im Verhältnis v, entweder
                       - Höchstmenge: A·(x·v) ≤ Lager, Engpass bestimmt x, oder
                       - Teil-Räumung: ein Input-Bestand wird vollständig verbraucht,
                         die übrigen Inputs werden passend beschafft.
"""

import math
import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.lineare_algebra.mehrstufige_produktionsprozesse.mpp_shared import (
    antwort_spaltenvektor,
    einleitung_matrizen,
    erzeuge_mpp_triple,
    mat_vec,
    spaltenvektor_latex,
    var_spaltenvektor_latex,
)

# (Output-Ebene, Input-Ebene, Matrix)
_STUFEN = {
    "z_r": ("z", "r", "RZ"),
    "m_z": ("m", "z", "ZE"),
    "m_r": ("m", "r", "RE"),
}

_PRODUKT = {"r": "R", "z": "Z", "m": "E"}
_WORT = {"r": "Rohstoffe", "z": "Zwischenprodukte", "m": "Endprodukte"}


def _random_vec(rng: random.Random, n: int, low: int = 1, high: int = 9) -> list[int]:
    return [rng.randint(low, high) for _ in range(n)]


def _verhaeltnis_text(v: list[int]) -> str:
    return ":".join(str(x) for x in v)


def _aufzaehlung(namen: list[str]) -> str:
    return ", ".join(namen[:-1]) + " und " + namen[-1] if len(namen) > 1 else namen[0]


def _frage_input(rng, alle, dims):
    stufe = rng.choice(list(_STUFEN))
    out, inp, mat = _STUFEN[stufe]
    x = _random_vec(rng, dims[out])
    y = mat_vec(alle[mat], x)
    if any(v > 500 for v in y):
        return None
    text = (
        f"Es sollen die {_WORT[out]} {spaltenvektor_latex(out, x)} hergestellt werden. "
        f"Bestimmen Sie die dafür benötigten {_WORT[inp]} "
        f"{var_spaltenvektor_latex(inp, dims[inp])}."
    )
    return text, antwort_spaltenvektor(y)


def _frage_output(stufe, rng, alle, dims):
    out, inp, mat = _STUFEN[stufe]
    x = _random_vec(rng, dims[out])
    y = mat_vec(alle[mat], x)
    if any(v > 500 for v in y):
        return None
    text = (
        f"Im Lager befinden sich die {_WORT[inp]} {spaltenvektor_latex(inp, y)}. "
        f"Sie sollen vollständig zu {_WORT[out]}n verarbeitet werden. "
        f"Bestimmen Sie die herstellbaren {_WORT[out]} "
        f"{var_spaltenvektor_latex(out, dims[out])}."
    )
    return text, antwort_spaltenvektor(x)


def _frage_lager(rng, alle, dims):
    stufe = rng.choice(list(_STUFEN))
    out, inp, mat = _STUFEN[stufe]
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

    text = (
        f"Ein Auftrag umfasst die {_WORT[out]} {spaltenvektor_latex(out, x)}. "
        f"Im Lager befinden sich die {_WORT[inp]} {spaltenvektor_latex(inp, lager)}. "
        f"Bestimmen Sie für jedes Input-Produkt die Menge, die für den Auftrag "
        f"nachbestellt werden muss (0, falls der Bestand ausreicht): "
        f"{var_spaltenvektor_latex('n', n_inp)}."
    )
    return text, antwort_spaltenvektor(nachbestellen)


def _frage_verhaeltnis(rng, alle, dims):
    nE = dims["m"]
    stufe = rng.choice(["m_r", "m_z"])
    _, inp, mat = _STUFEN[stufe]
    n_inp = dims[inp]
    v = [rng.randint(1, 4) for _ in range(nE)]
    if len(set(v)) == 1 or math.gcd(*v) != 1:
        return None
    b = mat_vec(alle[mat], v)  # Bedarf für eine "Verhältnis-Einheit"
    namen_e = [f"E{j + 1}" for j in range(nE)]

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
            f"Im Lager befinden sich die {_WORT[inp]} {spaltenvektor_latex(inp, lager)}. "
            f"Die Endprodukte {_aufzaehlung(namen_e)} sollen im Verhältnis "
            f"{_verhaeltnis_text(v)} hergestellt werden. Bestimmen Sie die "
            f"Endproduktmengen {var_spaltenvektor_latex('m', nE)}, die damit "
            f"höchstens hergestellt werden können."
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
        name_i = f"{_PRODUKT[inp]}{i + 1}"
        text = (
            f"Von {name_i} sind noch {bestand} ME vorrätig, die vollständig "
            f"verbraucht werden sollen; alle übrigen {_WORT[inp]} werden passend "
            f"beschafft. Die Endprodukte {_aufzaehlung(namen_e)} sollen im Verhältnis "
            f"{_verhaeltnis_text(v)} hergestellt werden. Bestimmen Sie die "
            f"Endproduktmengen {var_spaltenvektor_latex('m', nE)}."
        )
    return text, antwort_spaltenvektor([x_max * vj for vj in v])


class InputOutputGenerator(TaskGenerator):
    generator_key = (
        "lineare_algebra.mehrstufige_produktionsprozesse"
        ".input_output"
    )

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        seen: set[tuple] = set()

        for _ in range(count):
            # Output-Variante und Matrizenpaar vorab wählen (Gleichverteilung)
            output_stufe = rng.choice(list(_STUFEN))
            brauche_inv = {"z_r": {"RZ"}, "m_z": {"ZE"}, "m_r": {"RZ", "ZE"}}[output_stufe]
            paar = rng.choice(["RZ_ZE", "RZ_RE", "ZE_RE"])
            if paar == "ZE_RE":
                brauche_inv = brauche_inv | {"ZE"}
            elif paar == "RZ_RE":
                brauche_inv = brauche_inv | {"RZ"}

            for _ in range(5000):
                result = erzeuge_mpp_triple(rng, brauche_inv=brauche_inv)
                if result is None:
                    continue
                nR, nZ, nE, rz, ze, re = result
                sig = (tuple(map(tuple, rz)), tuple(map(tuple, ze)), paar)
                if sig in seen:
                    continue
                alle = {"RZ": rz, "ZE": ze, "RE": re}
                dims = {"r": nR, "z": nZ, "m": nE}

                teile = [
                    _frage_input(rng, alle, dims),
                    _frage_output(output_stufe, rng, alle, dims),
                    _frage_lager(rng, alle, dims),
                    _frage_verhaeltnis(rng, alle, dims),
                ]
                if any(t is None for t in teile):
                    continue
                seen.add(sig)

                tasks.append(Task(
                    einleitung=einleitung_matrizen(
                        {name: alle[name] for name in paar.split("_")}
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
