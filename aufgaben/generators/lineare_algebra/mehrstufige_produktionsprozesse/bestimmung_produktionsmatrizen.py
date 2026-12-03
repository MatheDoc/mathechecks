"""Check 2: Bestimmung von Produktionsmatrizen.

Jede Aufgabe enthält drei Teilfragen mit jeweils zwei gegebenen Matrizen
und eigenem Sachkontext. Mit jeweils neuen Matrizen ist einmal die
Gesamtmatrix und je einmal eine der beiden Stufenmatrizen gesucht.

Fälle (interne Namen RZ, ZE, RE; angezeigt werden die Namen des Kontexts):
  RE gesucht  → RE = RZ · ZE                   (immer möglich)
  RZ gesucht  → RZ = RE · ZE⁻¹                 (ZE invertierbar)
  ZE gesucht  → ZE = RZ⁻¹ · RE                 (RZ invertierbar)
"""

import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.lineare_algebra.mehrstufige_produktionsprozesse.mpp_shared import (
    antwort_matrix,
    erzeuge_mpp_triple,
    matrix_latex,
    var_matrix_latex,
)
from aufgaben.generators.lineare_algebra.mehrstufige_produktionsprozesse.szenarien import (
    kontext_folge,
)

_GESUCHT = ("RE", "RZ", "ZE")
_BRAUCHE_INV = {"RE": None, "RZ": "ZE", "ZE": "RZ"}


class BestimmungProduktionsmatrizenGenerator(TaskGenerator):
    generator_key = (
        "lineare_algebra.mehrstufige_produktionsprozesse"
        ".bestimmung_produktionsmatrizen"
    )

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        kontexte = iter(kontext_folge(seed, 3 * count, abstand=3))
        tasks: list[Task] = []
        seen: set[tuple] = set()

        for _ in range(count):
            fragen: list[str] = []
            antworten: list[str] = []
            for gesucht in _GESUCHT:
                kontext = next(kontexte)
                for _ in range(300):
                    result = erzeuge_mpp_triple(rng, brauche_inv=_BRAUCHE_INV[gesucht])
                    if result is None:
                        continue
                    nR, nZ, nE, rz, ze, re = result

                    sig = (
                        tuple(tuple(row) for row in rz),
                        tuple(tuple(row) for row in ze),
                    )
                    if sig in seen:
                        continue
                    seen.add(sig)

                    alle = {"RZ": rz, "ZE": ze, "RE": re}
                    gegeben = r"\(;\quad\)".join(
                        matrix_latex(kontext.matrix(name), alle[name])
                        for name in ("RZ", "ZE", "RE")
                        if name != gesucht
                    )
                    gesuchte_matrix = alle[gesucht]
                    fragen.append(
                        f"{kontext.prozess_text(nR, nZ, nE)}\n"
                        f"Gegeben: {gegeben}.\n"
                        f"Gesucht: {var_matrix_latex(kontext.matrix(gesucht), len(gesuchte_matrix), len(gesuchte_matrix[0]))}."
                    )
                    antworten.append(antwort_matrix(gesuchte_matrix))
                    break
                else:
                    raise ValueError(
                        "Konnte keine weitere Aufgabe für Bestimmung Produktionsmatrizen erzeugen."
                    )

            tasks.append(Task(
                einleitung="Berechnen Sie jeweils die fehlende Produktionsmatrix.",
                fragen=fragen,
                antworten=antworten,
            ))

        return tasks
