import random

from aufgaben.generators.analysis.marktgleichgewicht_szenarien import szenario_folge
from aufgaben.core.tolerances import graph_read_tolerance_from_span, nice_axis_max
from aufgaben.core.models import Task
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.marktgleichgewicht_grundlagen.shared import (
    _build_market_visual,
    _kennzahlen_items,
    _sample_linear_market_parameters,
)


# Mindestangebotspreis mindestens so hoch über der x-Achse (Anteil der Achsenhöhe), sonst ist er nicht ablesbar.
MIN_ANTEIL_MINDESTPREIS = 0.08
# Preise: Toleranz höchstens 10 % des Werts.
PREIS_TOL_ANTEIL = 0.1


class MarketEquilibriumKennzahlenGraphischLinearGenerator(TaskGenerator):
    generator_key = "analysis.marktgleichgewicht_grundlagen.kennzahlen_graphisch_linear"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        # Eigener Generator für den Ersatz, damit die übrigen Aufgaben ihre Zahlen behalten.
        ersatz_rng = random.Random(f"mindestpreis-ablesbar-{seed}")
        szenarien = szenario_folge(seed, count)
        tasks: list[Task] = []
        used_params: set[tuple[float, float, float, float]] = set()

        for index in range(count):
            quelle = rng
            while True:
                (
                    supply_slope,
                    demand_slope,
                    min_price,
                    max_price,
                    sat_quantity,
                    eq_quantity,
                    eq_price,
                ) = _sample_linear_market_parameters(quelle)

                if min_price < MIN_ANTEIL_MINDESTPREIS * nice_axis_max(max_price * 1.1):
                    quelle = ersatz_rng
                    continue

                key = (supply_slope, demand_slope, min_price, max_price)
                if key in used_params:
                    continue
                used_params.add(key)
                break

            visual = _build_market_visual(
                supply_slope=supply_slope,
                demand_slope=demand_slope,
                min_price=min_price,
                max_price=max_price,
                sat_quantity=sat_quantity,
                eq_quantity=eq_quantity,
                eq_price=eq_price,
            )

            axis_max_x = visual["spec"]["layout"]["xaxis"]["range"][1]
            axis_max_y = visual["spec"]["layout"]["yaxis"]["range"][1]
            tolerance_x = graph_read_tolerance_from_span(axis_max_x)
            tolerance_y = graph_read_tolerance_from_span(axis_max_y)

            items = _kennzahlen_items(
                min_price=min_price,
                max_price=max_price,
                sat_quantity=sat_quantity,
                eq_quantity=eq_quantity,
                eq_price=eq_price,
                x_tolerance=tolerance_x,
                y_tolerance=tolerance_y,
                price_tolerance_share=PREIS_TOL_ANTEIL,
            )

            tasks.append(
                Task(
                    einleitung=(
                        f"{szenarien[index].markt} "
                        "Das Diagramm zeigt die Graphen der Angebots- und Nachfragefunktion "
                        "($ x $ in ME, $ p $ in GE/ME). "
                        "Bestimme näherungsweise"
                    ),
                    fragen=[question for question, _ in items],
                    antworten=[answer for _, answer in items],
                    visual=visual,
                )
            )

        return tasks
