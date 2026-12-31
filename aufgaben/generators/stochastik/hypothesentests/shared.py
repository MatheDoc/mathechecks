import math
import random
from dataclasses import dataclass

from aufgaben.generators.stochastik.binomialverteilung.shared import (
    binom_cdf,
    binom_sf,
    rounds_to_extreme_without_boundary,
)
from aufgaben.generators.stochastik.hypothesentests.textbausteine import TestSzenario

# Abstand des tatsächlichen Anteils vom bisherigen
_DELTAS = [0.05, 0.07, 0.08, 0.10, 0.12, 0.15]
_ALPHA_LEVELS = [0.05, 0.10]


@dataclass(frozen=True)
class OneSidedTestCase:
    n: int
    p0: float
    critical_value: int
    alpha: float
    observed_x: int
    reject_h0: bool
    p1: float
    beta: float


@dataclass(frozen=True)
class AblehnungsbereichCase:
    n: int
    p0: float
    alpha_requested: float  # vorgegebenes Signifikanzniveau (z. B. 0.05)
    critical_value: int


def balanced_sides(rng: random.Random, count: int) -> list[str]:
    """Je zur Hälfte links- und rechtsseitig (bei ungerader Anzahl eine Seite zufällig), gemischt."""
    sides = ["links", "rechts"] * (count // 2)
    if count % 2:
        sides.append(rng.choice(["links", "rechts"]))
    rng.shuffle(sides)
    return sides


def sample_p0(rng: random.Random, szenario: TestSzenario) -> float:
    return rng.randint(*szenario.p_bereich) / 100


def sample_critical(rng: random.Random, side: str, n: int, p0: float) -> int:
    """Grenze der Entscheidungsregel, 0,7 bis 1,9 Standardabweichungen vom Erwartungswert entfernt."""
    mu = n * p0
    abstand = rng.uniform(0.7, 1.9) * math.sqrt(mu * (1 - p0))
    if side == "links":
        return max(1, math.floor(mu - abstand))
    return min(n - 1, math.ceil(mu + abstand))


def alpha_of(side: str, n: int, p0: float, k: int) -> float:
    """Fehler 1. Art: P(X ≤ k) bzw. P(X ≥ k) mit p0."""
    return binom_cdf(n=n, p=p0, k=k) if side == "links" else binom_sf(n=n, p=p0, k=k)


def beta_of(side: str, n: int, p1: float, k: int) -> float:
    """Fehler 2. Art: P(X > k) bzw. P(X < k) mit p1."""
    return binom_sf(n=n, p=p1, k=k + 1) if side == "links" else binom_cdf(n=n, p=p1, k=k - 1)


def alpha_ok(alpha: float) -> bool:
    return 0.005 <= alpha <= 0.2 and not rounds_to_extreme_without_boundary(alpha, decimals=4)


def beta_ok(beta: float) -> bool:
    return 0.05 <= beta <= 0.95 and not rounds_to_extreme_without_boundary(beta, decimals=4)


def sample_p1(rng: random.Random, side: str, p0: float) -> float:
    delta = rng.choice(_DELTAS)
    return round(p0 - delta if side == "links" else p0 + delta, 2)


def _sample_observed(rng: random.Random, side: str, n: int, p0: float, k: int, reject: bool) -> int:
    """Ergebnis in der Nähe der Grenze: höchstens gut eine Standardabweichung entfernt."""
    weite = max(3, round(math.sqrt(n * p0 * (1 - p0)) * 1.2))
    nach_unten = reject == (side == "links")
    if nach_unten:
        oben = k if side == "links" else k - 1
        return rng.randint(max(0, oben - weite), oben)
    unten = k + 1 if side == "links" else k
    return rng.randint(unten, min(n, unten + weite))


def sample_test(rng: random.Random, side: str, szenario: TestSzenario) -> OneSidedTestCase:
    for _ in range(1000):
        n = rng.randint(45, 130)
        p0 = sample_p0(rng, szenario)
        k = sample_critical(rng, side, n, p0)
        p1 = sample_p1(rng, side, p0)
        if not 0.05 <= p1 <= 0.95:
            continue
        alpha, beta = alpha_of(side, n, p0, k), beta_of(side, n, p1, k)
        if not (alpha_ok(alpha) and beta_ok(beta)):
            continue
        reject = rng.choice([True, False])
        return OneSidedTestCase(
            n=n, p0=p0, critical_value=k, alpha=alpha,
            observed_x=_sample_observed(rng, side, n, p0, k, reject), reject_h0=reject,
            p1=p1, beta=beta,
        )
    raise ValueError("Konnte keinen passenden Test erzeugen.")


def sample_ablehnungsbereich(rng: random.Random, side: str, szenario: TestSzenario) -> AblehnungsbereichCase:
    for _ in range(1000):
        n = rng.randint(45, 130)
        p0 = sample_p0(rng, szenario)
        niveau = rng.choice(_ALPHA_LEVELS)
        werte = range(n, -1, -1) if side == "links" else range(n + 1)
        # Größtes k (linksseitig) bzw. kleinstes k (rechtsseitig), das das Niveau einhält
        k = next((k for k in werte if alpha_of(side, n, p0, k) <= niveau), None)
        if k is None or not 1 <= k <= n - 1:
            continue
        return AblehnungsbereichCase(n=n, p0=p0, alpha_requested=niveau, critical_value=k)
    raise ValueError("Konnte keinen passenden Ablehnungsbereich erzeugen.")
