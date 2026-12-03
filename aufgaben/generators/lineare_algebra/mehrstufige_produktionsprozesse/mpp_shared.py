"""Gemeinsame Hilfsfunktionen für die MPP-Generatoren (Checks 2–6).

Stellt Matrizenerzeugung, LaTeX-Formatierung und numerische Helfer bereit.
"""

from __future__ import annotations

import random

# ---------------------------------------------------------------------------
# Re-Exporte aus matrizenrechnung.shared
# ---------------------------------------------------------------------------
from aufgaben.generators.lineare_algebra.matrizenrechnung.shared import (
    det_nxn,
    inverse_nxn,
    mat_mul,
    matrix_to_latex,
    numerical_int,
    random_invertible,
    random_matrix,
)


# ---------------------------------------------------------------------------
# Matrixerzeugung
# ---------------------------------------------------------------------------

def random_nonneg_matrix(rng: random.Random, rows: int, cols: int,
                         low: int = 1, high: int = 9) -> list[list[int]]:
    """Erzeuge eine Matrix mit nicht-negativen Einträgen (Standard: 1–9)."""
    return [[rng.randint(low, high) for _ in range(cols)] for _ in range(rows)]


def mat_vec(mat: list[list[int]], vec: list[int]) -> list[int]:
    """Matrix-Vektor-Multiplikation."""
    return [sum(mat[i][j] * vec[j] for j in range(len(vec))) for i in range(len(mat))]


def dot(a: list[int], b: list[int]) -> int:
    """Skalarprodukt zweier Vektoren."""
    return sum(x * y for x, y in zip(a, b))


# ---------------------------------------------------------------------------
# LaTeX-Formatierung (MPP-Konventionen)
# ---------------------------------------------------------------------------

def matrix_latex(name: str, mat: list[list[int]]) -> str:
    r"""``\( KL = \left(\begin{matrix}...\end{matrix}\right) \)``."""
    rows = len(mat)
    cols = len(mat[0])
    row_strs = [
        "&".join(str(mat[i][j]) for j in range(cols))
        for i in range(rows)
    ]
    inner = "\\\\".join(row_strs)
    return rf"\( {name} = \left(\begin{{matrix}}{inner}\end{{matrix}}\right) \)"


def var_matrix_latex(name: str, rows: int, cols: int) -> str:
    r"""Matrix mit Variablennamen a, b, c, …."""
    idx = 0
    row_strs = []
    for i in range(rows):
        cells = []
        for j in range(cols):
            cells.append(chr(ord("a") + idx))
            idx += 1
        row_strs.append("&".join(cells))
    inner = "\\\\".join(row_strs)
    return rf"\( {name} = \left(\begin{{matrix}}{inner}\end{{matrix}}\right) \)"


def antwort_matrix(mat: list[list[int]]) -> str:
    """Erzeuge kompakte Moodle-Antwort: ``\\( a= \\){…}\\( b= \\){…}<br>…``."""
    rows = len(mat)
    cols = len(mat[0])
    idx = 0
    row_parts = []
    for i in range(rows):
        cells = []
        for j in range(cols):
            var = chr(ord("a") + idx)
            cells.append(f"\\( {var}= \\){numerical_int(mat[i][j])}")
            idx += 1
        row_parts.append("".join(cells))
    return "<br>".join(row_parts) + "<br>"


def antwort_gueter(namen: list[str], werte: list[int]) -> str:
    """Antwortfelder, nach den Gütern benannt: ``K1: {…}  K2: {…}``."""
    return r" \(\quad\) ".join(
        f"{name}: {numerical_int(wert)}" for name, wert in zip(namen, werte)
    )


# ---------------------------------------------------------------------------
# Szenario-Erzeugung: MPP-Matrizen
# ---------------------------------------------------------------------------

def erzeuge_mpp_triple(
    rng: random.Random,
    *,
    brauche_inv: str | tuple[str, ...] | set[str] | None = None,
    max_entry: int = 9,
    max_re_entry: int = 200,
) -> tuple[int, int, int, list[list[int]], list[list[int]], list[list[int]]] | None:
    """Erzeuge konsistente (nR, nZ, nE, RZ, ZE, RE) mit RE = RZ · ZE.

    brauche_inv:
        None  – keine Matrix muss invertierbar sein
        "RZ"  – RZ soll quadratisch und Z-invertierbar sein (det = ±1)
        "ZE"  – ZE soll quadratisch und Z-invertierbar sein (det = ±1)
        "RE"  – RE soll quadratisch und Z-invertierbar sein (det = ±1)
        Mehrere Namen (Tupel/Menge) fordern die Bedingungen gleichzeitig.

    Gibt None zurück, wenn die Erzeugung in diesem Versuch scheitert.
    """
    sizes = [2, 3, 4]
    if brauche_inv is None:
        inv: set[str] = set()
    elif isinstance(brauche_inv, str):
        inv = {brauche_inv}
    else:
        inv = set(brauche_inv)

    # Reihenfolge der Zufallszüge wie bisher, damit bestehende Seeds stabil bleiben
    if not inv:
        nR = rng.choice(sizes)
        nZ = rng.choice(sizes)
        nE = rng.choice(sizes)
    else:
        n = rng.choice(sizes)
        fest = set()
        if "RZ" in inv:
            fest |= {"R", "Z"}
        if "ZE" in inv:
            fest |= {"Z", "E"}
        if "RE" in inv:
            fest |= {"R", "E"}
        dims = {k: (n if k in fest else rng.choice(sizes)) for k in ("R", "Z", "E")}
        nR, nZ, nE = dims["R"], dims["Z"], dims["E"]

    # RZ erzeugen
    if "RZ" in inv:
        rz = random_invertible(rng, nR, max_entry=max_entry, steps_range=(3, 6))
        # Einträge auf nicht-negativ prüfen
        if any(rz[i][j] < 0 for i in range(nR) for j in range(nZ)):
            return None
    else:
        rz = random_nonneg_matrix(rng, nR, nZ, low=1, high=max_entry)

    # ZE erzeugen
    if "ZE" in inv:
        ze = random_invertible(rng, nZ, max_entry=max_entry, steps_range=(3, 6))
        if any(ze[i][j] < 0 for i in range(nZ) for j in range(nE)):
            return None
    else:
        ze = random_nonneg_matrix(rng, nZ, nE, low=1, high=max_entry)

    # RE = RZ · ZE
    re = mat_mul(rz, ze)

    # Prüfe RE-Einträge
    if any(abs(re[i][j]) > max_re_entry for i in range(nR) for j in range(nE)):
        return None
    if any(re[i][j] < 0 for i in range(nR) for j in range(nE)):
        return None

    # Falls RE invertierbar sein soll: prüfe det = ±1
    if "RE" in inv:
        if abs(det_nxn(re)) != 1:
            return None

    return nR, nZ, nE, rz, ze, re


def einleitung_matrizen(teile: dict[str, list[list[int]]]) -> str:
    """Baue den 'Gegeben:'-Einleitungstext aus den gegebenen Matrizen.

    teile: Mapping Anzeigename → Matrix, z. B. {"KL": [[...]], "LS": [[...]]}
    """
    joined = r"\(;\quad\)".join(
        matrix_latex(name, mat) for name, mat in teile.items()
    )
    return f"Gegeben:</p> <p>{joined}"
