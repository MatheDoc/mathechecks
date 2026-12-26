/**
 * Gesetz der großen Zahlen: relative Häufigkeit h_n über der Anzahl n der Durchführungen.
 *
 * GGZ_EXPERIMENTE        – wählbare Experimente (Trefferereignis, Wahrscheinlichkeit, verdeckt?)
 * buildGgzFigure          – Verlaufslinien mehrerer Versuchsreihen + Wahrscheinlichkeit als Linie
 */

import { themeTextColor } from "./plotly-defaults.js?v=20261226-legende2";

export const GGZ_MAX_N = 10000;
export const GGZ_MAX_REIHEN = 5;

export const GGZ_EXPERIMENTE = {
    muenze: { name: "Münze", treffer: "Kopf", p: 0.5, pText: "0,5" },
    wuerfel: { name: "Würfel", treffer: "Sechs", p: 1 / 6, pText: "1/6 ≈ 0,1667" },
    // Reißzwecke: Wahrscheinlichkeit wird je Seitenaufruf zufällig gewählt und erst auf Wunsch gezeigt.
    reisszwecke: { name: "Reißzwecke", treffer: "Spitze oben", p: null, pText: null, verdeckt: true },
};

/** Log-verteilte Stützstellen 1..n (alle Werte bis 100), damit lange Reihen schlank bleiben. */
function stuetzstellen(n) {
    const punkte = new Set();
    for (let i = 1; i <= Math.min(n, 100); i++) punkte.add(i);
    if (n > 100) {
        const schritte = 300;
        const lo = Math.log10(100);
        const hi = Math.log10(n);
        for (let s = 0; s <= schritte; s++) punkte.add(Math.round(10 ** (lo + (hi - lo) * s / schritte)));
        punkte.add(n);
    }
    return [...punkte].sort((a, b) => a - b);
}

/**
 * @param {object} o
 * @param {number[][]} o.reihen  je Reihe die kumulierten Trefferzahlen, Index i = nach i+1 Durchführungen
 * @param {number|null} o.p      Wahrscheinlichkeit; null blendet die Linie aus
 * @param {string} o.treffer     Name des Trefferereignisses (Achsentitel)
 */
export function buildGgzFigure({ reihen, p, treffer }) {
    const text = themeTextColor();
    const aktiv = reihen.length - 1;
    const nMax = Math.max(10, ...reihen.map((r) => r.length));

    const data = reihen.map((kum, index) => {
        const xs = stuetzstellen(kum.length);
        const istAktiv = index === aktiv;
        return {
            x: xs,
            y: xs.map((n) => kum[n - 1] / n),
            type: "scatter",
            mode: "lines",
            line: {
                width: istAktiv ? 2.5 : 1.5,
                color: istAktiv ? "rgb(31, 119, 180)" : "rgba(127, 127, 127, 0.55)",
            },
            name: `Reihe ${index + 1}`,
            hovertemplate: `Reihe ${index + 1}<br>n = %{x}<br>h<sub>n</sub> = %{y:.4f}<extra></extra>`,
        };
    });

    const shapes = [];
    if (p !== null && p !== undefined) {
        shapes.push({
            type: "line", xref: "paper", x0: 0, x1: 1, y0: p, y1: p,
            line: { color: "rgb(214, 39, 40)", width: 2, dash: "dash" },
        });
    }

    return {
        data,
        layout: {
            height: 320,
            margin: { l: 55, r: 15, t: 15, b: 50 },
            showlegend: false,
            xaxis: {
                title: "Anzahl n der Durchführungen (logarithmische Skala)",
                type: "log",
                range: [0, Math.log10(nMax)],
                tickvals: [1, 10, 100, 1000, 10000],
                ticktext: ["1", "10", "100", "1\u00a0000", "10\u00a0000"],
            },
            yaxis: {
                title: `relative Häufigkeit „${treffer}“`,
                range: [0, 1],
                dtick: 0.1,
                tickformat: ".1f",
                zerolinecolor: text + "40",
            },
            shapes,
        },
    };
}
