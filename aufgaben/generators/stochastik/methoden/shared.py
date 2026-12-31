import random
from dataclasses import dataclass
from decimal import Decimal, ROUND_HALF_UP

from aufgaben.core.placeholders import numerical_stochastik_calc
from aufgaben.generators.stochastik.methoden.textbausteine import ABScenarioTemplate


_Q2 = Decimal("0.01")
_Q4 = Decimal("0.0001")


def _round4(value: Decimal) -> Decimal:
    return value.quantize(_Q4, rounding=ROUND_HALF_UP)


def _to_float(value: Decimal) -> float:
    return float(value)


@dataclass(frozen=True)
class ABCase:
    scenario: ABScenarioTemplate
    p_a: float
    p_not_a: float
    p_b_given_a: float
    p_not_b_given_a: float
    p_b_given_not_a: float
    p_not_b_given_not_a: float
    p_a_and_b: float
    p_a_and_not_b: float
    p_not_a_and_b: float
    p_not_a_and_not_b: float


def _in_bereich(wert: int, lo: int, hi: int, bereich: tuple[int, int] | None) -> int:
    """Rechnet einen in [lo, hi] gezogenen Prozentwert linear in den Szenario-Bereich um."""
    if bereich is None:
        return wert
    b_lo, b_hi = bereich
    return b_lo + round((wert - lo) * (b_hi - b_lo) / (hi - lo))


def sample_ab_case(rng: random.Random, scenario: ABScenarioTemplate) -> ABCase:
    bereiche = scenario.bereiche
    p_a = Decimal(_in_bereich(rng.randint(20, 80), 20, 80, bereiche.get("pa"))) * _Q2
    p_b_given_a = Decimal(_in_bereich(rng.randint(15, 85), 15, 85, bereiche.get("pba"))) * _Q2
    p_b_given_not_a = Decimal(_in_bereich(rng.randint(15, 85), 15, 85, bereiche.get("pbna"))) * _Q2
    # In engen Bereichen können beide Werte zusammenfallen; dann wären A und B unabhängig
    if p_b_given_not_a == p_b_given_a:
        p_b_given_not_a += Decimal("0.05") if p_b_given_a < Decimal("0.9") else Decimal("-0.05")

    p_not_a = _round4(Decimal("1") - p_a)
    p_not_b_given_a = _round4(Decimal("1") - p_b_given_a)
    p_not_b_given_not_a = _round4(Decimal("1") - p_b_given_not_a)

    p_a_and_b = _round4(p_a * p_b_given_a)
    p_a_and_not_b = _round4(p_a * p_not_b_given_a)
    p_not_a_and_b = _round4(p_not_a * p_b_given_not_a)
    p_not_a_and_not_b = _round4(p_not_a * p_not_b_given_not_a)

    return ABCase(
        scenario=scenario,
        p_a=_to_float(p_a),
        p_not_a=_to_float(p_not_a),
        p_b_given_a=_to_float(p_b_given_a),
        p_not_b_given_a=_to_float(p_not_b_given_a),
        p_b_given_not_a=_to_float(p_b_given_not_a),
        p_not_b_given_not_a=_to_float(p_not_b_given_not_a),
        p_a_and_b=_to_float(p_a_and_b),
        p_a_and_not_b=_to_float(p_a_and_not_b),
        p_not_a_and_b=_to_float(p_not_a_and_b),
        p_not_a_and_not_b=_to_float(p_not_a_and_not_b),
    )


def sample_ab_case_independent(rng: random.Random, scenario: ABScenarioTemplate) -> ABCase:
    """Wie sample_ab_case, aber mit P(B|A) = P(B|¬A) (stochastische Unabhängigkeit)."""
    bereiche = scenario.bereiche
    p_a = Decimal(_in_bereich(rng.randint(20, 80), 20, 80, bereiche.get("pa"))) * _Q2
    p_b = Decimal(_in_bereich(rng.randint(15, 85), 15, 85, bereiche.get("pba"))) * _Q2

    # Unabhängigkeit: bedingte Wahrscheinlichkeiten gleich der Randwahrscheinlichkeit
    p_b_given_a = p_b
    p_b_given_not_a = p_b

    p_not_a = _round4(Decimal("1") - p_a)
    p_not_b_given_a = _round4(Decimal("1") - p_b_given_a)
    p_not_b_given_not_a = _round4(Decimal("1") - p_b_given_not_a)

    p_a_and_b = _round4(p_a * p_b_given_a)
    p_a_and_not_b = _round4(p_a * p_not_b_given_a)
    p_not_a_and_b = _round4(p_not_a * p_b_given_not_a)
    p_not_a_and_not_b = _round4(p_not_a * p_not_b_given_not_a)

    return ABCase(
        scenario=scenario,
        p_a=_to_float(p_a),
        p_not_a=_to_float(p_not_a),
        p_b_given_a=_to_float(p_b_given_a),
        p_not_b_given_a=_to_float(p_not_b_given_a),
        p_b_given_not_a=_to_float(p_b_given_not_a),
        p_not_b_given_not_a=_to_float(p_not_b_given_not_a),
        p_a_and_b=_to_float(p_a_and_b),
        p_a_and_not_b=_to_float(p_a_and_not_b),
        p_not_a_and_b=_to_float(p_not_a_and_b),
        p_not_a_and_not_b=_to_float(p_not_a_and_not_b),
    )


def vft_slots(case: ABCase) -> dict[int, float]:
    """Liefert alle 8 Felder der Vier-Felder-Tafel als {Slot-Nr: Wert}.

    Nummerierung (Projektstandard):
      1 = P(A∩B)    2 = P(A∩B̄)
      3 = P(Ā∩B)   4 = P(Ā∩B̄)
      5 = P(A)      6 = P(Ā)
      7 = P(B)      8 = P(B̄)
    """
    p_b = _to_float(_round4(Decimal(str(case.p_a_and_b)) + Decimal(str(case.p_not_a_and_b))))
    p_nb = _to_float(_round4(Decimal(str(case.p_a_and_not_b)) + Decimal(str(case.p_not_a_and_not_b))))
    return {
        1: case.p_a_and_b,
        2: case.p_a_and_not_b,
        3: case.p_not_a_and_b,
        4: case.p_not_a_and_not_b,
        5: case.p_a,
        6: case.p_not_a,
        7: p_b,
        8: p_nb,
    }


def extended_probs(case: ABCase) -> dict[str, float]:
    """Alle Wahrscheinlichkeiten für folgern-Generatoren (Einzel, Schnitt, Vereinigung, Spezial, Bedingt A/B)."""
    def _r(v: float) -> float:
        return _to_float(_round4(Decimal(str(v))))

    p_b = _r(case.p_a_and_b + case.p_not_a_and_b)
    p_nb = _r(case.p_a_and_not_b + case.p_not_a_and_not_b)
    return {
        "pa": case.p_a,
        "pna": case.p_not_a,
        "pb": p_b,
        "pnb": p_nb,
        "pab": case.p_a_and_b,
        "panb": case.p_a_and_not_b,
        "pnab": case.p_not_a_and_b,
        "pnanb": case.p_not_a_and_not_b,
        "paub": _r(1 - case.p_not_a_and_not_b),
        "paunb": _r(1 - case.p_not_a_and_b),
        "pnaub": _r(1 - case.p_a_and_not_b),
        "pnaunb": _r(1 - case.p_a_and_b),
        "symdiff": _r(case.p_a_and_not_b + case.p_not_a_and_b),
        "diag_sum": _r(case.p_a_and_b + case.p_not_a_and_not_b),
        "trivial_0": 0.0,
        "trivial_1": 1.0,
        "pba": case.p_b_given_a,
        "pnba": case.p_not_b_given_a,
        "pbna": case.p_b_given_not_a,
        "pnbna": case.p_not_b_given_not_a,
        "pab_c": _r(case.p_a_and_b / p_b) if p_b > 0 else 0.0,
        "pnab_c": _r(case.p_not_a_and_b / p_b) if p_b > 0 else 0.0,
        "panb_c": _r(case.p_a_and_not_b / p_nb) if p_nb > 0 else 0.0,
        "pnanb_c": _r(case.p_not_a_and_not_b / p_nb) if p_nb > 0 else 0.0,
    }


def ab_intro(scenario: ABScenarioTemplate) -> str:
    """Gemeinsamer Einleitungsblock: Szenariotext + Ereignisse A und B als Liste."""
    return (
        f"{scenario.intro} Wir betrachten die Ereignisse:"
        f"<ul><li>$A$: {scenario.event_a}</li>"
        f"<li>$B$: {scenario.event_b}</li></ul>"
    )


def entweder_oder(pa: str, pb: str) -> str:
    """„ein Glas entweder einen Riss hat oder einen Blaseneinschluss hat“: Das gemeinsame Subjekt steht
    vorn, damit nicht zwei verschiedene Gläser gemeint scheinen; ohne gemeinsames Subjekt „entweder pa oder pb“."""
    a, b = pa.split(), pb.split()
    n = 0
    while n < min(len(a), len(b)) and a[n] == b[n]:
        n += 1
    while n and not a[n - 1][0].isupper():
        n -= 1
    vorn = " ".join(a[:n]) + " " if n else ""
    return f"{vorn}entweder {' '.join(a[n:])} oder {' '.join(b[n:])}"


def baum_slots(case: ABCase) -> dict[int, float]:
    """Die 10 Werte des Baumdiagramms mit A und B als {Slot-Nr: Wert}.

    1 = P(A), 2 = P(Ā); 3 = P_A(B), 4 = P_A(B̄); 5 = P_Ā(B), 6 = P_Ā(B̄);
    7 = P(A∩B), 8 = P(A∩B̄), 9 = P(Ā∩B), 10 = P(Ā∩B̄).
    """
    return {
        1: case.p_a,
        2: case.p_not_a,
        3: case.p_b_given_a,
        4: case.p_not_b_given_a,
        5: case.p_b_given_not_a,
        6: case.p_not_b_given_not_a,
        7: case.p_a_and_b,
        8: case.p_a_and_not_b,
        9: case.p_not_a_and_b,
        10: case.p_not_a_and_not_b,
    }


def baum_vervollstaendigen(case: ABCase, given_slots) -> tuple[list[str], list[str], dict]:
    """Baumdiagramm vervollständigen: Eingaben direkt im Baum (visual.spec.felder).

    Liefert (fragen, antworten, visual); antworten enthält nur die gesuchten Slots,
    der Arbeitsauftrag steht in der Einleitung.
    """
    werte = baum_slots(case)
    gegeben = sorted(given_slots)
    offen = [idx for idx in range(1, 11) if idx not in gegeben]
    antworten = [numerical_stochastik_calc(werte[idx]) for idx in offen]
    visual = {
        "type": "plot",
        "spec": {
            "type": "ab-tree",
            "pa": case.p_a,
            "pba": case.p_b_given_a,
            "pbna": case.p_b_given_not_a,
            "givenSlots": gegeben,
            "felder": {str(idx): pos for pos, idx in enumerate(offen)},
        },
    }
    return [""] * len(offen), antworten, visual
