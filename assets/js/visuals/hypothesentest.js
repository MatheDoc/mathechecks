/**
 * Hypothesentest-Widget: Fehler 1. und 2. Art an zwei Binomial-Histogrammen.
 *
 * berechneHypothesentest  – Ablehnungsbereich, α (mit p0) und β (mit p1)
 * buildHypothesentestFigure – Histogramm P(X = k) mit markiertem Bereich
 *
 * seite "rechts": Ablehnungsbereich {k, …, n}; seite "links": {0, …, k}.
 */

import { themeTextColor } from "./plotly-defaults.js?v=20261127-theme-live-switch";

const FARBE_NEUTRAL = "rgba(54, 162, 235, 0.35)";
const FARBE_ALPHA = "rgba(214, 39, 40, 0.65)";
const FARBE_BETA = "rgba(255, 140, 0, 0.7)";

/** Binomialverteilung über Logarithmen, stabil auch für n = 1000. */
export function binomialPmf(n, p) {
    if (p <= 0) return Array.from({ length: n + 1 }, (_, k) => (k === 0 ? 1 : 0));
    if (p >= 1) return Array.from({ length: n + 1 }, (_, k) => (k === n ? 1 : 0));
    const logFak = [0];
    for (let i = 1; i <= n; i++) logFak.push(logFak[i - 1] + Math.log(i));
    const lp = Math.log(p);
    const lq = Math.log(1 - p);
    return Array.from({ length: n + 1 }, (_, k) =>
        Math.exp(logFak[n] - logFak[k] - logFak[n - k] + k * lp + (n - k) * lq));
}

function imAblehnungsbereich(x, k, seite) {
    return seite === "links" ? x <= k : x >= k;
}

export function berechneHypothesentest({ n, p0, p1, k, seite }) {
    const pmf0 = binomialPmf(n, p0);
    const pmf1 = binomialPmf(n, p1);
    let alpha = 0;
    let beta = 0;
    for (let x = 0; x <= n; x++) {
        if (imAblehnungsbereich(x, k, seite)) alpha += pmf0[x];
        else beta += pmf1[x];
    }
    return { pmf0, pmf1, alpha, beta };
}

/** Gemeinsamer sichtbarer Bereich beider Verteilungen (Balken mit nennenswerter Höhe). */
export function sichtbarerBereich(pmfs, n, k) {
    let lo = n;
    let hi = 0;
    for (const pmf of pmfs) {
        pmf.forEach((v, x) => {
            if (v > 1e-4) { lo = Math.min(lo, x); hi = Math.max(hi, x); }
        });
    }
    lo = Math.max(0, Math.min(lo, k) - 1);
    hi = Math.min(n, Math.max(hi, k) + 1);
    return [lo, hi];
}

/**
 * @param {object} o
 * @param {number[]} o.pmf  Einzelwahrscheinlichkeiten
 * @param {number} o.k  Grenze des Ablehnungsbereichs
 * @param {"rechts"|"links"} o.seite
 * @param {"ablehnung"|"annahme"} o.markiere  welcher Bereich farbig ist
 * @param {[number, number]} o.bereich  sichtbarer x-Bereich
 * @param {number} o.ymax
 */
export function buildHypothesentestFigure({ pmf, k, seite, markiere, bereich, ymax, titel = "" }) {
    const x = pmf.map((_, i) => i);
    const farben = x.map((xi) => {
        const ablehnung = imAblehnungsbereich(xi, k, seite);
        if (markiere === "ablehnung" && ablehnung) return FARBE_ALPHA;
        if (markiere === "annahme" && !ablehnung) return FARBE_BETA;
        return FARBE_NEUTRAL;
    });
    const grenze = seite === "links" ? k + 0.5 : k - 0.5;

    return {
        data: [{
            x,
            y: pmf,
            type: "bar",
            width: 1,
            marker: { color: farben, line: { color: themeTextColor() + "60", width: 1 } },
            hovertemplate: "X = %{x}<br>P(X = %{x}) = %{y:.4f}<extra></extra>",
        }],
        layout: {
            title: titel ? { text: titel, y: 0.9, font: { size: 14 } } : undefined,
            height: 280,
            margin: { l: 55, r: 15, t: titel ? 45 : 15, b: 45 },
            xaxis: { title: "Anzahl X", range: [bereich[0] - 0.5, bereich[1] + 0.5], showgrid: false },
            yaxis: { title: "P(X = k)", range: [0, ymax * 1.1], tickformat: ".2f" },
            bargap: 0,
            showlegend: false,
            shapes: [{
                type: "line",
                x0: grenze, x1: grenze, y0: 0, y1: ymax * 1.1,
                line: { color: themeTextColor(), width: 1.5, dash: "dash" },
            }],
        },
    };
}
