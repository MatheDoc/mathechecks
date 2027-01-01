"""Check 4: Erlös, Kosten, Gewinn – Kennzahlen.

Gegeben sind alle drei Produktionsmatrizen, die produzierten Mengen, die
Verkaufspreise und die Fixkosten (im Text) sowie die Kosten je ME aller
Güter (als Tabelle, visual „tabelle“). Güter und Matrizen heißen nach dem
Sachkontext (siehe szenarien.py). Alle drei Matrizen werden genannt, obwohl
zwei genügen: Die passenden herauszusuchen gehört zur Aufgabe.

Plausibilität: Preise zwischen 80 % und 180 % der variablen Stückkosten
(negative Stückdeckungsbeiträge sind erlaubt), Deckungsbeitrag insgesamt
positiv, Fixkosten in der Größenordnung des Deckungsbeitrags (meist Gewinn,
gelegentlich Verlust).

10 Fragen:
  1. variable Stückkosten der Güter der letzten Stufe
  2. Stückdeckungsbeiträge
  3. Kosten der Güter der ersten Stufe (Rohstoffkosten)
  4. Fertigungskosten der ersten Produktionsstufe
  5. Fertigungskosten der zweiten Produktionsstufe
  6. Gesamtkosten
  7. Erlös
  8. Deckungsbeitrag
  9. Gewinn
 10. Rückwärts: Preis eines Guts für vorgegebenen Gewinn bzw. Deckungsbeitrag
"""

import random

from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.lineare_algebra.mehrstufige_produktionsprozesse.mpp_shared import (
    antwort_gueter,
    dot,
    einleitung_matrizen,
    erzeuge_mpp_triple,
    mat_vec,
    numerical_int,
)
from aufgaben.generators.lineare_algebra.mehrstufige_produktionsprozesse.szenarien import (
    aufzaehlung,
    kontext_folge,
    mengen_text,
)


def _random_vec(rng: random.Random, n: int, low: int = 1, high: int = 9) -> list[int]:
    return [rng.randint(low, high) for _ in range(n)]


def _col(mat: list[list[int]], j: int) -> list[int]:
    """j-te Spalte einer Matrix als Liste."""
    return [mat[i][j] for i in range(len(mat))]


class EkgKennzahlenGenerator(TaskGenerator):
    generator_key = (
        "lineare_algebra.mehrstufige_produktionsprozesse"
        ".ekg_kennzahlen"
    )

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        seen: set[tuple] = set()

        for kontext in kontext_folge(seed, count):
            for _ in range(300):
                result = erzeuge_mpp_triple(rng)
                if result is None:
                    continue
                nR, nZ, nE, rz, ze, re = result

                m = _random_vec(rng, nE, low=2, high=15)
                k_R = _random_vec(rng, nR, low=1, high=9)
                k_Z = _random_vec(rng, nZ, low=1, high=9)
                k_E = _random_vec(rng, nE, low=1, high=9)

                # Variable Stückkosten: k_v_j = k_R^T · RE_col_j + k_Z^T · ZE_col_j + k_E_j
                k_v = []
                for j in range(nE):
                    kv_j = dot(k_R, _col(re, j)) + dot(k_Z, _col(ze, j)) + k_E[j]
                    k_v.append(kv_j)

                # Preis je ME: 80 % bis 180 % der variablen Stückkosten, auf 5 GE
                # gerundet. Ein negativer Stückdeckungsbeitrag ist ausdrücklich
                # möglich (kommt in der Praxis vor).
                p = [max(5, round(kv * rng.uniform(0.8, 1.8) / 5) * 5) for kv in k_v]

                # Stückdeckungsbeiträge
                db = [p[j] - k_v[j] for j in range(nE)]

                # Mengen-basierte Kennzahlen
                z = mat_vec(ze, m)   # Zwischenprodukte
                r = mat_vec(re, m)   # Rohstoffe

                rohstoffkosten = dot(k_R, r)
                fk1 = dot(k_Z, z)    # Fertigungskosten 1. Stufe
                fk2 = dot(k_E, m)    # Fertigungskosten 2. Stufe
                K_var_total = rohstoffkosten + fk1 + fk2
                db_gesamt = dot(p, m) - K_var_total
                # Insgesamt soll das Programm die variablen Kosten decken.
                if db_gesamt < 300:
                    continue
                # Fixkosten passend zur Größenordnung: meist Gewinn, in etwa
                # einem Viertel der Fälle Verlust (höchstens 40 % des DB).
                K_fix = max(500, round(db_gesamt * rng.uniform(0.35, 1.4) / 100) * 100)
                K_total = K_var_total + K_fix
                erloesval = dot(p, m)
                deckungsbeitrag = erloesval - K_var_total
                gewinn = erloesval - K_total

                # Plausibilität: keine absurd großen Zahlen
                if any(abs(v) > 100000 for v in [rohstoffkosten, K_total, erloesval]):
                    continue

                # Rückwärtsfrage: Preis eines Endprodukts für vorgegebenen Gewinn/DB
                j_rw = rng.randrange(nE)
                # Das Ziel liegt immer über dem bisherigen Wert, der Preis steigt also
                # (abs statt geänderter Ziehung: alle übrigen Zahlen bleiben gleich).
                p_neu = p[j_rw] + abs(rng.choice([-1, 1]) * rng.randint(2, 20) * 5)
                if p_neu <= 0:
                    continue
                aenderung = (p_neu - p[j_rw]) * m[j_rw]
                if rng.random() < 0.5:
                    groesse, ziel = "der Gewinn", gewinn + aenderung
                else:
                    groesse, ziel = "der Deckungsbeitrag", deckungsbeitrag + aenderung
                # kein negativer oder winziger Zielwert („Gewinn soll 3 GE betragen“)
                if ziel < 100:
                    continue

                sig = (
                    tuple(tuple(row) for row in rz),
                    tuple(tuple(row) for row in ze),
                    tuple(m),
                )
                if sig in seen:
                    continue
                seen.add(sig)

                # Einleitung: Mengen, Preise und Fixkosten im Text, Kosten je ME als Tabelle
                s1, s2, s3 = kontext.stufen
                namen1, namen2, namen3 = s1.namen(nR), s2.namen(nZ), s3.namen(nE)
                preise = aufzaehlung(
                    [f"{pj} GE/ME für {name}" for name, pj in zip(namen3, p)]
                )
                einleitung = (
                    f"{kontext.prozess_text(nR, nZ, nE)}</p> <p>"
                    + einleitung_matrizen(
                        {kontext.matrix(name): mat
                         for name, mat in (("RZ", rz), ("ZE", ze), ("RE", re))}
                    )
                    + f"</p> <p>Es werden {mengen_text(namen3, m)} hergestellt und "
                    f"verkauft. Die Verkaufspreise betragen {preise}, die Fixkosten "
                    f"{K_fix} GE. Die Tabelle enthält die Kosten der {s1.plural} "
                    f"sowie die Fertigungskosten der {s2.plural} und der "
                    f"{s3.plural}, jeweils in GE/ME."
                )
                visual = {
                    "type": "plot",
                    "spec": {
                        "type": "tabelle",
                        "bloecke": [
                            {"kopf": namen1, "zeilen": [k_R]},
                            {"kopf": namen2, "zeilen": [k_Z]},
                            {"kopf": namen3, "zeilen": [k_E]},
                        ],
                    },
                }

                # Fragen & Antworten
                fragen = [
                    f"Berechne die variablen Stückkosten der {s3.plural}.",
                    f"Berechne die Stückdeckungsbeiträge der {s3.plural}.",
                    f"Berechne die Kosten, die für die {s1.plural} insgesamt anfallen.",
                    f"Berechne die Fertigungskosten, die für die {s2.plural} "
                    f"insgesamt anfallen.",
                    f"Berechne die Fertigungskosten, die für die {s3.plural} "
                    f"insgesamt anfallen.",
                    "Berechne die Gesamtkosten.",
                    "Berechne den Erlös.",
                    "Berechne den Deckungsbeitrag.",
                    "Berechne den Gewinn.",
                    f"Bei sonst unveränderten Preisen soll {groesse} {ziel} GE "
                    f"betragen. Bestimme den dafür nötigen Preis von {namen3[j_rw]}.",
                ]
                antworten = [
                    antwort_gueter(namen3, k_v),
                    antwort_gueter(namen3, db),
                    numerical_int(rohstoffkosten),
                    numerical_int(fk1),
                    numerical_int(fk2),
                    numerical_int(K_total),
                    numerical_int(erloesval),
                    numerical_int(deckungsbeitrag),
                    numerical_int(gewinn),
                    numerical_int(p_neu),
                ]

                tasks.append(Task(
                    einleitung=einleitung,
                    fragen=fragen,
                    antworten=antworten,
                    visual=visual,
                ))
                break
            else:
                raise ValueError(
                    "Konnte keine weitere Aufgabe für EKG-Kennzahlen erzeugen."
                )

        return tasks
