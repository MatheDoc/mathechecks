import random

from aufgaben.core.latex import coeff_text
from aufgaben.core.tolerances import nice_axis_max
from aufgaben.generators.analysis.shared_numbers import uniform_sig


def _fmt_number(value: float, max_decimals: int = 4) -> str:
    rounded = round(float(value), max_decimals)
    text = f"{rounded:.{max_decimals}f}"
    if "." in text:
        text = text.rstrip("0").rstrip(".")
    if text in {"-0", ""}:
        text = "0"
    return text.replace(".", ",")


def _signed(value: float, max_decimals: int = 4) -> str:
    sign = "+" if value >= 0 else "-"
    return f"{sign}{_fmt_number(abs(value), max_decimals=max_decimals)}"


def _num_tol(value: float, tolerance: float, decimals: int = 4) -> str:
    value_text = _fmt_number(round(value, decimals), max_decimals=decimals)
    tol_text = _fmt_number(round(tolerance, 2), max_decimals=2)
    return f"{{1:NUMERICAL:={value_text}:{tol_text}}}"


def _align_equations(expressions: list[str]) -> str:
    lines: list[str] = []
    for expression in expressions:
        cleaned = expression.strip().rstrip(".")
        if "=" in cleaned:
            left, right = cleaned.split("=", 1)
            lines.append(f"{left}&={right}")
        else:
            lines.append(cleaned)
    joined = r" \\ ".join(lines)
    return f"$$ \\begin{{align*}} {joined} \\end{{align*}} $$"


def _latex_supply(slope: float, intercept: float) -> str:
    slope_x = coeff_text(_fmt_number(slope, max_decimals=2), "x")
    return f"p_A(x)={slope_x}{_signed(intercept, max_decimals=1)}"


def _latex_demand(slope_abs: float, intercept: float) -> str:
    slope_x = coeff_text("-" + _fmt_number(slope_abs, max_decimals=2), "x")
    return f"p_N(x)={slope_x}{_signed(intercept, max_decimals=1)}"


def _sample_linear_market_parameters(
    rng: random.Random,
) -> tuple[float, float, float, float, float, float, float]:
    while True:
        supply_slope = uniform_sig(rng, 0.1, 4.0)
        demand_slope = uniform_sig(rng, 0.1, 4.0)
        min_price = uniform_sig(rng, 1.0, 80.0)
        max_price = uniform_sig(rng, min_price + 5.0, min_price + 300.0)

        sat_quantity = max_price / demand_slope
        eq_quantity = (max_price - min_price) / (supply_slope + demand_slope)
        eq_price = supply_slope * eq_quantity + min_price

        if eq_quantity <= 1.5 or sat_quantity <= 3.0:
            continue
        if eq_price <= 0 or max_price > 950.0:
            continue
        if sat_quantity > 950.0:
            continue
        # Gleichgewicht im sichtbaren Bereich (20-80 % der Achsen)
        if eq_quantity > sat_quantity * 0.8:
            continue
        if eq_price > max_price * 0.85:
            continue

        return (
            supply_slope,
            demand_slope,
            min_price,
            max_price,
            sat_quantity,
            eq_quantity,
            eq_price,
        )


# Kennzahlen aus dem Diagramm ablesen (Grundlagen und Vertiefung):
# Mindestangebotspreis mindestens so hoch über der x-Achse (Anteil der Achsenhöhe), sonst ist er nicht ablesbar.
MIN_ANTEIL_MINDESTPREIS = 0.08
# Preise: Toleranz höchstens 10 % des Werts.
PREIS_TOL_ANTEIL = 0.1


def _kennzahlen_items(
    *,
    min_price: float,
    max_price: float,
    sat_quantity: float,
    eq_quantity: float,
    eq_price: float,
    tolerance: float | None = None,
    x_tolerance: float | None = None,
    y_tolerance: float | None = None,
    price_tolerance_share: float = 1.0,
) -> list[tuple[str, str]]:
    # Backward compatibility for older callers that pass a single tolerance value.
    if tolerance is not None:
        if x_tolerance is None:
            x_tolerance = tolerance
        if y_tolerance is None:
            y_tolerance = tolerance

    x_tol = 0.5 if x_tolerance is None else x_tolerance
    y_tol = 0.5 if y_tolerance is None else y_tolerance

    def preis(value: float) -> str:
        return _num_tol(value, min(y_tol, price_tolerance_share * value))

    return [
        ("den Mindestangebotspreis.", preis(min_price)),
        ("den Höchstpreis.", preis(max_price)),
        ("die Sättigungsmenge.", _num_tol(sat_quantity, x_tol)),
        ("die Gleichgewichtsmenge.", _num_tol(eq_quantity, x_tol)),
        ("den Gleichgewichtspreis.", preis(eq_price)),
    ]


def _build_market_visual(
    *,
    supply_slope: float,
    demand_slope: float,
    min_price: float,
    max_price: float,
    sat_quantity: float,
    eq_quantity: float,
    eq_price: float,
) -> dict:
    max_x = nice_axis_max(sat_quantity * 1.08)
    max_y = nice_axis_max(max_price * 1.1)

    return {
        "type": "plot",
        "spec": {
            "type": "market-curves",
            "params": {
                "supplySlope": supply_slope,
                "demandSlope": demand_slope,
                "minPrice": min_price,
                "maxPrice": max_price,
                "maxX": max_x,
            },
            "points": 220,
            "layout": {
                "title": "Angebots- und Nachfragefunktion",
                "xaxis": {"title": "Menge x", "range": [0, max_x]},
                "yaxis": {"title": "Preis p", "range": [0, max_y]},
            },
            "width": 900,
            "height": 520,
            "scale": 1,
        },
    }
