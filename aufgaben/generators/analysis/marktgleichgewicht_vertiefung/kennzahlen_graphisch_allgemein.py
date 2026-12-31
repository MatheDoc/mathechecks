import random

from aufgaben.generators.analysis.marktgleichgewicht_szenarien import szenario_folge
from aufgaben.core.tolerances import graph_read_tolerance_from_span, nice_axis_max
from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.marktgleichgewicht_grundlagen.shared import (
    MIN_ANTEIL_MINDESTPREIS,
    PREIS_TOL_ANTEIL,
)
from aufgaben.generators.analysis.marktgleichgewicht_vertiefung.shared import (
    _kennzahlen_items_allgemein,
    _sample_market_params,
)

# Nachfragekurve darf an der Sättigungsmenge nicht zu flach auslaufen (Steigung im Bild), sonst ist diese nicht ablesbar.
MIN_STEIGUNG_SAETTIGUNG = 0.15


class MarketEquilibriumKennzahlenGraphischAllgemeinGenerator(TaskGenerator):
    generator_key = "analysis.marktgleichgewicht_vertiefung.kennzahlen_graphisch_allgemein"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        # Eigener Generator für den Ersatz, damit die übrigen Aufgaben ihre Zahlen behalten.
        ersatz_rng = random.Random(f"mindestpreis-ablesbar-{seed}")
        szenarien = szenario_folge(seed, count)
        tasks: list[Task] = []
        used_params: set[tuple] = set()

        for index in range(count):
            quelle = rng
            while True:
                (
                    _supply_fn,
                    _demand_fn,
                    demand_derivative_fn,
                    _supply_latex,
                    _demand_latex,
                    market_key,
                    min_price,
                    max_price,
                    sat_quantity,
                    eq_x,
                    eq_p,
                    _x2,
                    _p2,
                    supply_params,
                    demand_params,
                ) = _sample_market_params(quelle)
                key = market_key
                if key in used_params:
                    continue
                # Gleichgewichtspreis soll bei mind. 20% der Y-Achse liegen
                if eq_p < max_price * 0.2:
                    continue
                achse_x, achse_y = nice_axis_max(sat_quantity * 1.08), nice_axis_max(max_price * 1.08)
                steigung_im_bild = abs(demand_derivative_fn(sat_quantity)) * achse_x / achse_y
                if (
                    min_price < MIN_ANTEIL_MINDESTPREIS * achse_y
                    or steigung_im_bild < MIN_STEIGUNG_SAETTIGUNG
                ):
                    quelle = ersatz_rng
                    continue
                used_params.add(key)
                break

            max_x = nice_axis_max(sat_quantity * 1.08)
            max_y = nice_axis_max(max_price * 1.08)
            tolerance_x = graph_read_tolerance_from_span(max_x)
            tolerance_y = graph_read_tolerance_from_span(max_y)

            items = _kennzahlen_items_allgemein(
                min_price=min_price,
                max_price=max_price,
                sat_quantity=sat_quantity,
                eq_quantity=eq_x,
                eq_price=eq_p,
                x_tolerance=tolerance_x,
                y_tolerance=tolerance_y,
                price_tolerance_share=PREIS_TOL_ANTEIL,
            )

            tasks.append(
                Task(
                    einleitung=(
                        f"{szenarien[index].markt} "
                        "Das Diagramm zeigt die Graphen der Angebots- und Nachfragefunktion "
                        "($ x $ in ME, $ p $ in GE/ME). Bestimme näherungsweise"
                    ),
                    fragen=[question for question, _ in items],
                    antworten=[answer for _, answer in items],
                    visual={
                        "type": "plot",
                        "spec": {
                            "type": "market-equilibrium",
                            "params": {
                                "supply": supply_params,
                                "demand": demand_params,
                                "eqX": round(eq_x, 4),
                                "eqP": round(eq_p, 4),
                                "satX": round(sat_quantity, 4),
                                "maxX": round(max_x, 3),
                                "maxY": max_y,
                            },
                            "layout": {
                                "title": "Angebots- und Nachfragefunktion",
                                "xaxis": {
                                    "title": "Menge x in ME",
                                    "range": [0, round(max_x, 3)],
                                    "automargin": True,
                                },
                                "yaxis": {
                                    "title": "Preis p in GE/ME",
                                    "range": [0, max_y],
                                    "automargin": True,
                                },
                            },
                            "width": 900,
                            "height": 520,
                            "scale": 1,
                        },
                    },
                )
            )

        return tasks
