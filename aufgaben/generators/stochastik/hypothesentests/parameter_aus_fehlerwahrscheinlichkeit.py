import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.stochastik.hypothesentests.shared import (
    alpha_of,
    alpha_ok,
    balanced_sides,
    beta_of,
    beta_ok,
    sample_critical,
    sample_p0,
    sample_p1,
)
from aufgaben.generators.stochastik.hypothesentests.textbausteine import (
    TestSzenario,
    bedingung,
    bisher_satz,
    bisher_satz_ohne_wert,
    stichprobe_satz,
    szenarien_folge,
    tatsaechlich_satz,
    vermutung_satz,
)

# (gegebener Fehler, gesuchte Größe), gleich häufig
_FAELLE = [(1, "p"), (1, "n"), (2, "p"), (2, "n")]

_FRAGE = {
    (1, "p"): "Bestimme den bisherigen Wert $p_0$ auf zwei Nachkommastellen.",
    (2, "p"): "Bestimme die tatsächliche Wahrscheinlichkeit $p_1$ auf zwei Nachkommastellen.",
    (1, "n"): "Bestimme den Stichprobenumfang $n$.",
    (2, "n"): "Bestimme den Stichprobenumfang $n$.",
}


def _ist_eindeutig(fehler: int, gesucht: str, side: str, n: int, p: float, k: int) -> bool:
    """Nur ein Wert (n ganzzahlig bzw. p auf zwei Stellen) führt auf dieselben vier Nachkommastellen."""
    wert = alpha_of if fehler == 1 else beta_of
    ziel = round(wert(side, n, p, k), 4)
    if gesucht == "n":
        nachbarn = [(m, p) for m in (n - 1, n + 1)]
    else:
        nachbarn = [(n, round(p + d, 2)) for d in (-0.01, 0.01)]
    # Die Wahrscheinlichkeit ist in n und in p monoton, daher genügen die Nachbarn.
    return all(abs(wert(side, m, q, k) - ziel) > 0.0005 for m, q in nachbarn)


class ParameterAusFehlerwahrscheinlichkeitGenerator(TaskGenerator):
    generator_key = "stochastik.hypothesentests.parameter_aus_fehlerwahrscheinlichkeit"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        faelle = [_FAELLE[i % len(_FAELLE)] for i in range(count)]
        rng.shuffle(faelle)
        return [
            self._aufgabe(rng, side, sz, fehler, gesucht)
            for side, sz, (fehler, gesucht) in zip(
                balanced_sides(rng, count), szenarien_folge(rng, count), faelle
            )
        ]

    def _aufgabe(self, rng: random.Random, side: str, sz: TestSzenario, fehler: int, gesucht: str) -> Task:
        for _ in range(1000):
            n = rng.randint(50, 200)
            p0 = sample_p0(rng, sz)
            p1 = sample_p1(rng, side, p0)
            k = sample_critical(rng, side, n, p0)
            alpha, beta = alpha_of(side, n, p0, k), beta_of(side, n, p1, k)
            if not (0.05 <= p1 <= 0.95 and alpha_ok(alpha) and beta_ok(beta)):
                continue
            if _ist_eindeutig(fehler, gesucht, side, n, p0 if fehler == 1 else p1, k):
                break
        else:
            raise ValueError("Konnte keine gültige Aufgabe erzeugen.")

        saetze = [
            bisher_satz_ohne_wert(sz) if (fehler, gesucht) == (1, "p") else bisher_satz(sz, p0),
            vermutung_satz(sz, side),
            stichprobe_satz(sz, None if gesucht == "n" else n),
            f"{bedingung(sz, side, k)}, wird $H_0$ verworfen.",
        ]
        if (fehler, gesucht) == (2, "n"):
            saetze.append(tatsaechlich_satz(sz, p1))
        wert = f"{alpha if fehler == 1 else beta:.4f}".replace(".", ",")
        saetze.append(f"Die Wahrscheinlichkeit für den Fehler {fehler}. Art beträgt {wert}.")

        if gesucht == "n":
            antwort = numerical(n, tolerance=0, decimals=0)
        else:
            antwort = numerical(p0 if fehler == 1 else p1, tolerance=0, decimals=2)
        return Task(einleitung=" ".join(saetze), fragen=[_FRAGE[(fehler, gesucht)]], antworten=[antwort])
