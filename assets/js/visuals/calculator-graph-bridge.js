import { buildGraphFigure } from "./graph.js?v=20261226-legende2";
import { plotlyRender } from "./plotly-defaults.js?v=20261226-legende2";

export function renderCalculatorGraph(container, funktionen, optionen = {}) {
    const figure = buildGraphFigure({
        funktionen,
        punkte: Array.isArray(optionen.punkte) ? optionen.punkte : null,
        flaechen: Array.isArray(optionen.flaechen) ? optionen.flaechen : null,
        titel: optionen.titel || "",
        xAchse: optionen.xAchse || "",
        yAchse: optionen.yAchse || "",
        xMin: typeof optionen.xMin === "number" ? optionen.xMin : -5,
        xMax: typeof optionen.xMax === "number" ? optionen.xMax : 20,
        yMin: typeof optionen.yMin === "number" ? optionen.yMin : null,
        yMax: typeof optionen.yMax === "number" ? optionen.yMax : null,
    });

    // Ohne Titel und Achsennamen: Platz im schmalen Rechner für den Graphen nutzen
    figure.layout.margin = { l: 34, r: 10, t: 8, b: 26 };
    return plotlyRender(container, figure.data, figure.layout);
}

window.renderCalculatorGraph = renderCalculatorGraph;