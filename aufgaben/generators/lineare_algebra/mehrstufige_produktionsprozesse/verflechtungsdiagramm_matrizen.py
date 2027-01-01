"""Check 1: Verflechtungsdiagramm ↔ Produktionsmatrizen, Einträge interpretieren.

Ein Verflechtungsdiagramm (mit Lücken) und die beiden Produktionsmatrizen
der Stufen (ebenfalls mit Lücken) sind gegeben. Jeder gesuchte Wert ist in
genau einer Darstellung sichtbar und in der anderen als Unbekannte
markiert. Die Schüler bestimmen die fehlenden Werte und beantworten
zwei Interpretationsfragen (je ein Eintrag je Stufe, auch 0 möglich).

Güter und Matrizen heißen nach dem Sachkontext (siehe szenarien.py).
"""

import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.lineare_algebra.mehrstufige_produktionsprozesse.szenarien import (
    Kontext,
    kontext_folge,
)

UNKNOWN_LABELS = {index: label for index, label in enumerate("abcdefgh", 1)}

NUM_SLOTS = 5


# ---------------------------------------------------------------------------
#  Szenario-Erzeugung
# ---------------------------------------------------------------------------

def _generate_scenario(rng: random.Random):
    """Erzeuge Rohstoff/Zwischen/Endprodukt-Matrizen mit genug Nicht-Null-Einträgen."""
    nR = rng.choice([2, 3])
    nZ = rng.choice([2, 3])
    nE = rng.choice([2, 3])

    # --- RZ (nR × nZ) ---
    rz = [[0] * nZ for _ in range(nR)]
    for i in range(nR):
        for j in range(nZ):
            rz[i][j] = 0 if rng.random() < 0.25 else rng.randint(1, 8)

    # Jede Spalte (Zwischenprodukt) braucht mindestens einen Rohstoff
    for j in range(nZ):
        if all(rz[i][j] == 0 for i in range(nR)):
            rz[rng.randint(0, nR - 1)][j] = rng.randint(1, 8)
    # Jede Zeile (Rohstoff) muss irgendwo eingehen
    for i in range(nR):
        if all(rz[i][j] == 0 for j in range(nZ)):
            rz[i][rng.randint(0, nZ - 1)] = rng.randint(1, 8)

    # --- ZE (nZ × nE) ---
    ze = [[0] * nE for _ in range(nZ)]
    for i in range(nZ):
        for j in range(nE):
            ze[i][j] = 0 if rng.random() < 0.15 else rng.randint(1, 6)
    for j in range(nE):
        if all(ze[i][j] == 0 for i in range(nZ)):
            ze[rng.randint(0, nZ - 1)][j] = rng.randint(1, 6)
    for i in range(nZ):
        if all(ze[i][j] == 0 for j in range(nE)):
            ze[i][rng.randint(0, nE - 1)] = rng.randint(1, 6)

    # Nicht-Null-Einträge sammeln
    nz_rz = [("rz", i, j, rz[i][j]) for i in range(nR) for j in range(nZ) if rz[i][j] > 0]
    nz_ze = [("ze", i, j, ze[i][j]) for i in range(nZ) for j in range(nE) if ze[i][j] > 0]

    if len(nz_rz) + len(nz_ze) < NUM_SLOTS:
        return None

    return nR, nZ, nE, rz, ze, nz_rz, nz_ze


# ---------------------------------------------------------------------------
#  Aufgabe zusammenbauen
# ---------------------------------------------------------------------------

def _latex_matrix(mat, matrix_name, slot_lookup):
    """Erzeuge den LaTeX-Inhalt einer pmatrix mit Slot-Markierungen."""
    rows_tex = []
    for i, row in enumerate(mat):
        cells = []
        for j, v in enumerate(row):
            key = (matrix_name, i, j)
            if key in slot_lookup:
                idx, _val, location = slot_lookup[key]
                if location == "matrix":
                    cells.append(UNKNOWN_LABELS[idx])
                else:
                    cells.append(str(v))
            else:
                cells.append(str(v))
        rows_tex.append(" & ".join(cells))
    return " \\\\ ".join(rows_tex)


def _build_edges(mat, matrix_name, n_rows, n_cols, slot_lookup):
    """Erzeuge die Kantenliste [fromIdx, toIdx, label] für das Diagramm."""
    edges = []
    for i in range(n_rows):
        for j in range(n_cols):
            if mat[i][j] == 0:
                continue
            key = (matrix_name, i, j)
            if key in slot_lookup:
                idx, val, location = slot_lookup[key]
                label = UNKNOWN_LABELS[idx] if location == "diagram" else str(val)
            else:
                label = str(mat[i][j])
            edges.append([i, j, label])
    return edges


def _create_task(rng, kontext: Kontext, nR, nZ, nE, rz, ze, nz_rz, nz_ze):
    all_nz = nz_rz + nz_ze
    slot_entries = rng.sample(all_nz, NUM_SLOTS)

    # Zuweisung: Slot in Diagramm oder in Matrix?
    slots = []
    for idx_1, (matrix, i, j, v) in enumerate(slot_entries, 1):
        location = rng.choice(["diagram", "matrix"])
        slots.append((idx_1, matrix, i, j, v, location))

    # Sicherstellen, dass mindestens ein Slot in jeder Darstellung liegt
    locs = {s[5] for s in slots}
    if "diagram" not in locs:
        s = slots[0]
        slots[0] = (s[0], s[1], s[2], s[3], s[4], "diagram")
    if "matrix" not in locs:
        s = slots[-1]
        slots[-1] = (s[0], s[1], s[2], s[3], s[4], "matrix")

    slot_lookup = {}
    for idx_1, matrix, i, j, v, location in slots:
        slot_lookup[(matrix, i, j)] = (idx_1, v, location)

    # --- Visual-Spec ---
    stufe1 = _build_edges(rz, "rz", nR, nZ, slot_lookup)
    stufe2 = _build_edges(ze, "ze", nZ, nE, slot_lookup)

    s1, s2, s3 = kontext.stufen
    r_labels = s1.namen(nR)
    z_labels = s2.namen(nZ)
    e_labels = s3.namen(nE)

    visual = {
        "type": "plot",
        "spec": {
            "type": "verflechtungsdiagramm",
            "rohstoffe": r_labels,
            "zwischenprodukte": z_labels,
            "endprodukte": e_labels,
            "stufe1": stufe1,
            "stufe2": stufe2,
        },
    }

    # --- Einleitung ---
    rz_tex = _latex_matrix(rz, "rz", slot_lookup)
    ze_tex = _latex_matrix(ze, "ze", slot_lookup)

    name_rz, name_ze = kontext.matrix("RZ"), kontext.matrix("ZE")
    einleitung = (
        f"{kontext.prozess_text(nR, nZ, nE)}\n\n"
        f"Das Verflechtungsdiagramm und die Produktionsmatrizen ${name_rz}$ und "
        f"${name_ze}$ enthalten die Unbekannten $a$, $b$, $c$, $d$ und $e$. "
        f"Bestimme die fehlenden Werte.\n\n"
        f"$$\n"
        f"{name_rz} = \\begin{{pmatrix}} {rz_tex} \\end{{pmatrix}}, \\quad "
        f"{name_ze} = \\begin{{pmatrix}} {ze_tex} \\end{{pmatrix}}\n"
        f"$$"
    )

    # --- Fragen / Antworten ---
    # Frage leer: Die Einleitung stellt sie, die Unbekannte steht vor dem Feld.
    fragen = ["" for _ in slots]
    antworten = [f"\\( {UNKNOWN_LABELS[idx]}= \\){{1:NUMERICAL:={v}:0}}"
                 for idx, _, _, _, v, _ in slots]

    # --- Interpretation: je ein Eintrag je Stufe, der keine Unbekannte ist ---
    for name, mat, inp, out in (("rz", rz, s1, s2), ("ze", ze, s2, s3)):
        frei = [(i, j) for i in range(len(mat)) for j in range(len(mat[0]))
                if (name, i, j) not in slot_lookup]
        if not frei:
            frei = [(i, j) for i in range(len(mat)) for j in range(len(mat[0]))]
        nullen = [(i, j) for i, j in frei if mat[i][j] == 0]
        # Ein fehlender Pfeil (Eintrag 0) ist eine typische Stolperstelle
        i, j = rng.choice(nullen) if nullen and rng.random() < 0.35 else rng.choice(frei)
        fragen.append(
            f"Bestimme, wie viele ME von {inp.name(i)} für die Herstellung "
            f"von 1 ME von {out.name(j)} benötigt werden."
        )
        antworten.append(f"{{1:NUMERICAL:={mat[i][j]}:0}}")

    return Task(
        einleitung=einleitung,
        fragen=fragen,
        antworten=antworten,
        visual=visual,
    )


# ---------------------------------------------------------------------------
#  Generator
# ---------------------------------------------------------------------------

class VerflechtungsdiagrammMatrizenGenerator(TaskGenerator):
    generator_key = (
        "lineare_algebra.mehrstufige_produktionsprozesse"
        ".verflechtungsdiagramm_matrizen"
    )

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        kontexte = kontext_folge(seed, count)
        tasks: list[Task] = []
        seen: set[tuple] = set()

        for kontext in kontexte:
            for _ in range(500):
                result = _generate_scenario(rng)
                if result is None:
                    continue
                nR, nZ, nE, rz, ze, nz_rz, nz_ze = result

                sig = (
                    tuple(tuple(r) for r in rz),
                    tuple(tuple(r) for r in ze),
                )
                if sig in seen:
                    continue
                seen.add(sig)

                tasks.append(
                    _create_task(rng, kontext, nR, nZ, nE, rz, ze, nz_rz, nz_ze)
                )
                break
            else:
                raise ValueError(
                    "Konnte keine weitere Aufgabe für "
                    "Verflechtungsdiagramm-Matrizen erzeugen."
                )

        return tasks
