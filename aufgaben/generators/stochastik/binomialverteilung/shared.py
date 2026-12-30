import math


def binom_pmf(n: int, p: float, k: int) -> float:
    if k < 0 or k > n:
        return 0.0
    return math.comb(n, k) * (p**k) * ((1 - p) ** (n - k))


def binom_cdf(n: int, p: float, k: int) -> float:
    if k < 0:
        return 0.0
    if k >= n:
        return 1.0
    return min(1.0, math.fsum(binom_pmf(n=n, p=p, k=i) for i in range(k + 1)))


def binom_sf(n: int, p: float, k: int) -> float:
    """P(X >= k), direkt als Summe – kein 1 - cdf, damit winzige Werte nicht zu 0 oder -0 kollabieren."""
    if k <= 0:
        return 1.0
    if k > n:
        return 0.0
    return min(1.0, math.fsum(binom_pmf(n=n, p=p, k=i) for i in range(k, n + 1)))


def prob_exactly(n: int, p: float, k: int) -> float:
    return binom_pmf(n=n, p=p, k=k)


def prob_at_least(n: int, p: float, k: int) -> float:
    return binom_sf(n=n, p=p, k=k)


def prob_less_than(n: int, p: float, k: int) -> float:
    return binom_cdf(n=n, p=p, k=k - 1)


def prob_between_open_closed(n: int, p: float, lower_open: int, upper_closed: int) -> float:
    if upper_closed <= lower_open:
        return 0.0
    start = lower_open + 1
    end = upper_closed
    start = max(start, 0)
    end = min(end, n)
    if start > end:
        return 0.0
    return min(1.0, math.fsum(binom_pmf(n=n, p=p, k=i) for i in range(start, end + 1)))


def prob_at_most_or_at_least(n: int, p: float, at_most: int, at_least: int) -> float:
    left = binom_cdf(n=n, p=p, k=at_most)
    right = binom_sf(n=n, p=p, k=at_least)
    return min(1.0, left + right)


def percent_to_threshold_floor(n: int, percent_value: int) -> int:
    return math.floor(n * percent_value / 100)


def percent_to_threshold_ceil(n: int, percent_value: int) -> int:
    return math.ceil(n * percent_value / 100)


def max_successes_for_less_than(bound: float) -> int:
    return math.ceil(bound) - 1


def max_successes_for_at_most(bound: float) -> int:
    return math.floor(bound)


def min_successes_for_at_least(bound: float) -> int:
    return math.ceil(bound)


def min_successes_for_more_than(bound: float) -> int:
    return math.floor(bound) + 1


def max_successes_for_min_failure_percent(n: int, percent_value: int) -> int:
    min_failures = math.ceil(n * percent_value / 100)
    return n - min_failures


def min_successes_for_max_failure_percent(n: int, percent_value: int) -> int:
    max_failures = math.floor(n * percent_value / 100)
    return n - max_failures


def rounds_to_extreme_without_boundary(value: float, decimals: int = 4) -> bool:
    """True, wenn der Wert gerundet wie 0 oder 1 aussieht (z. B. 0,0000 oder 1,0000).

    Exakte Randwerte sind nicht ausgenommen: Im Float sind 0 bzw. 1 nicht von
    winzigen Abweichungen (1e-20) zu unterscheiden, und kein Generator braucht sie.
    """
    rounded = round(value, decimals)
    return rounded <= 0.0 or rounded >= 1.0


def violates_probability_rounding_policy(probabilities: list[float], decimals: int = 4) -> bool:
    return any(rounds_to_extreme_without_boundary(value=value, decimals=decimals) for value in probabilities)


def decimal_text(value: float, decimals: int) -> str:
    """Dezimalzahl mit Komma, Endnullen entfallen („67,5“, „54“)."""
    text = f"{value:.{decimals}f}"
    return text.rstrip("0").rstrip(".").replace(".", ",")


def percent_placeholder(p: float) -> str:
    """Eingabefeld für eine Wahrscheinlichkeit in ganzen Prozent (±1)."""
    return f"{{1:NUMERICAL:={int(round(p * 100))}:1}} %"


def mix_generator_tasks(generator_classes: list, count: int, seed: int | None) -> list:
    """Aufgaben mehrerer Generatoren im Wechsel mischen (Typ i % m, Aufgabe i).

    Jeder Teilgenerator bekommt einen eigenen, aus `seed` abgeleiteten Seed. Da Aufgabe i
    jeweils Szenario i nutzt, wechseln Typ und Szenario gemeinsam.
    """
    base_seed = 0 if seed is None else seed
    pools = [
        generator_class().generate(count=count, seed=base_seed * 10 + offset)
        for offset, generator_class in enumerate(generator_classes)
    ]
    return [pools[index % len(pools)][index] for index in range(count)]
