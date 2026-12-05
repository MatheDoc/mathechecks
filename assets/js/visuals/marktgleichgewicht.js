/**
 * Figure builder for the "Marktgleichgewicht" widget (Marktgleichgewicht –
 * Grundlagen): linear demand and supply functions
 *   pN(x) = pH − (pH / xS) · x      (Höchstpreis pH, Sättigungsmenge xS)
 *   pA(x) = pM + m · x              (Mindestangebotspreis pM, Steigung m)
 *  - berechneLinearenMarkt: equilibrium, Umsatz and, for a fixed price P,
 *    the quantities xN, xA and the excess
 *  - buildMarktgleichgewichtFigure: quantity-price diagram with pN, pA,
 *    equilibrium point, optional Umsatz rectangle, optional price line P
 *    with xN, xA and the excess as a bracket on the price line
 *
 * No DOM access apart from theme colors, no Plotly call.
 */

import { themeTextColor, themeBorderColor } from "./plotly-defaults.js?v=20261127-theme-live-switch";

const FARBE_NACHFRAGE = "#1f77b4";
const FARBE_ANGEBOT = "#d62728";
const FARBE_UMSATZ = "rgba(120,120,120,0.3)";
const FARBE_UMSATZ_SCHLEIER = "rgba(120,120,120,0.08)";
const FARBE_PREIS = "#6b7280";
const FARBE_UEBERSCHUSS = "#ff7f0e";

/**
 * Key figures of the linear market.
 * @returns {{ steigungN:number, xG:number|null, pG:number|null, umsatz:number|null,
 *   preis:null|{ P:number, xN:number, xA:number, art:string, menge:number } }}
 */
export function berechneLinearenMarkt({ pH, xS, pM, m, P = null }) {
    const steigungN = pH / xS;
    // pH − steigungN·x = pM + m·x  →  x = (pH − pM) / (steigungN + m)
    const xRoh = (pH - pM) / (steigungN + m);
    const gleichgewicht = pH > pM && xRoh > 0;
    const xG = gleichgewicht ? xRoh : null;
    const pG = gleichgewicht ? pM + m * xRoh : null;

    let preis = null;
    if (Number.isFinite(P) && P !== null) {
        // Mengen nur im ökonomischen Bereich: unter pM wird nichts angeboten,
        // über pH nichts nachgefragt.
        const xN = P >= pH ? 0 : (pH - P) / steigungN;
        const xA = P <= pM ? 0 : (P - pM) / m;
        const diff = xN - xA;
        let art = "Gleichgewicht";
        if (diff > 1e-9) art = "Nachfrageüberschuss";
        else if (diff < -1e-9) art = "Angebotsüberschuss";
        // Gehandelt wird nur die kleinere der beiden Mengen
        const xHandel = Math.min(xN, xA);
        preis = { P, xN, xA, art, menge: Math.abs(diff), xHandel, umsatz: xHandel * P };
    }

    return {
        steigungN,
        xG,
        pG,
        umsatz: gleichgewicht ? xG * pG : null,
        preis,
    };
}

function hilfslinie(x, y, linie) {
    return [
        { type: "line", x0: x, x1: x, y0: 0, y1: y, line: linie },
        { type: "line", x0: 0, x1: x, y0: y, y1: y, line: linie },
    ];
}

export function buildMarktgleichgewichtFigure({
    pH,
    xS,
    pM,
    m,
    P = null,
    zeigeUmsatz = true,
    xMax = 50,
    yMax = 50,
    einheitX = "ME",
    einheitP = "GE/ME",
    titel = "",
    xAchse = "",
    yAchse = "",
}) {
    const markt = berechneLinearenMarkt({ pH, xS, pM, m, P });
    const textFarbe = themeTextColor();
    const schrift = { color: textFarbe, size: 13 };
    const linie = { color: themeBorderColor(), dash: "dot", width: 1.5 };

    // pN nur bis zur Sättigungsmenge, pA bis zum Rand des Diagramms
    const xEndeA = Math.min(xMax, m > 0 ? (yMax - pM) / m : xMax);
    const data = [];
    const shapes = [];
    const annotations = [];

    const rechteck = (breite, hoehe, name, fillcolor) => ({
        x: [0, breite, breite, 0, 0],
        y: [0, 0, hoehe, hoehe, 0],
        type: "scatter",
        mode: "lines",
        fill: "toself",
        fillcolor,
        line: { width: 0, color: "rgba(0,0,0,0)" },
        name,
        hoverinfo: "skip",
    });
    if (zeigeUmsatz && markt.preis) {
        // Bei festgelegtem Preis: tatsächlich erzielter Umsatz P · min(xN, xA);
        // der Gleichgewichtsumsatz bleibt nur als blasser Schleier zum Vergleich.
        if (markt.xG !== null) {
            data.push(rechteck(markt.xG, markt.pG, "Umsatz im Gleichgewicht", FARBE_UMSATZ_SCHLEIER));
        }
        if (markt.preis.xHandel > 0) {
            data.push(rechteck(markt.preis.xHandel, markt.preis.P, "Umsatz beim Preis P", FARBE_UMSATZ));
        }
    } else if (zeigeUmsatz && markt.xG !== null) {
        data.push(rechteck(markt.xG, markt.pG, "Umsatz im Marktgleichgewicht", FARBE_UMSATZ));
    }

    data.push(
        {
            x: [0, xS],
            y: [pH, 0],
            type: "scatter",
            mode: "lines",
            name: "p<sub>N</sub>(x)",
            line: { width: 2.5, color: FARBE_NACHFRAGE },
            hovertemplate: `x = %{x:.2f} ${einheitX}<br>p<sub>N</sub>(x) = %{y:.2f} ${einheitP}<extra></extra>`,
        },
        {
            x: [0, xEndeA],
            y: [pM, pM + m * xEndeA],
            type: "scatter",
            mode: "lines",
            name: "p<sub>A</sub>(x)",
            line: { width: 2.5, color: FARBE_ANGEBOT },
            hovertemplate: `x = %{x:.2f} ${einheitX}<br>p<sub>A</sub>(x) = %{y:.2f} ${einheitP}<extra></extra>`,
        }
    );

    if (markt.xG !== null) {
        data.push({
            x: [markt.xG],
            y: [markt.pG],
            type: "scatter",
            mode: "markers",
            name: "Marktgleichgewicht",
            marker: { color: textFarbe, size: 9, line: { color: "white", width: 1 } },
            hovertemplate: `x<sub>G</sub> = %{x:.2f} ${einheitX}<br>p<sub>G</sub> = %{y:.2f} ${einheitP}<extra></extra>`,
            cliponaxis: false,
        });
        shapes.push(...hilfslinie(markt.xG, markt.pG, linie));
        annotations.push(
            {
                x: markt.xG, y: 0, xref: "x", yref: "y", yanchor: "bottom", yshift: 2,
                xanchor: "left", xshift: 3, text: "x<sub>G</sub>", showarrow: false, font: schrift,
            },
            {
                x: 0, y: markt.pG, xref: "x", yref: "y", xanchor: "left", xshift: 4,
                yanchor: "bottom", yshift: 1, text: "p<sub>G</sub>", showarrow: false, font: schrift,
            }
        );
    }

    if (markt.preis) {
        const { P: preisP, xN, xA } = markt.preis;
        data.push({
            x: [0, xMax],
            y: [preisP, preisP],
            type: "scatter",
            mode: "lines",
            name: "festgelegter Preis P",
            line: { width: 2, color: FARBE_PREIS, dash: "dash" },
            hovertemplate: `P = %{y:.2f} ${einheitP}<extra></extra>`,
        });
        const links = Math.min(xN, xA);
        const rechts = Math.max(xN, xA);
        if (rechts - links > 1e-9) {
            data.push({
                x: [links, rechts],
                y: [preisP, preisP],
                type: "scatter",
                mode: "lines+markers",
                name: markt.preis.art,
                line: { width: 6, color: FARBE_UEBERSCHUSS },
                marker: { size: 8, color: FARBE_UEBERSCHUSS },
                hoverinfo: "skip",
            });
        }
        const lotLinie = { color: FARBE_PREIS, dash: "dot", width: 1.5 };
        // Lote zu xN und xA; Beschriftung links bzw. rechts, damit sie sich nicht überdecken
        [
            { x: xN, label: "x<sub>N</sub>" },
            { x: xA, label: "x<sub>A</sub>" },
        ].forEach((lot) => {
            if (lot.x <= 0) return;
            shapes.push({ type: "line", x0: lot.x, x1: lot.x, y0: 0, y1: preisP, line: lotLinie });
            const rechtsVomAnderen = lot.x >= rechts;
            annotations.push({
                x: lot.x, y: 0, xref: "x", yref: "y", yanchor: "bottom", yshift: 18,
                xanchor: rechtsVomAnderen ? "left" : "right", xshift: rechtsVomAnderen ? 3 : -3,
                text: lot.label, showarrow: false, font: schrift,
            });
        });
    }

    const layout = {
        ...(titel
            ? { title: { text: titel, x: 0.5, xanchor: "center", font: { color: textFarbe, size: 16 } } }
            : {}),
        separators: ",.",
        xaxis: {
            ...(xAchse ? { title: { text: xAchse } } : {}),
            range: [0, xMax],
            layer: "below traces",
        },
        yaxis: {
            ...(yAchse ? { title: { text: yAchse } } : {}),
            range: [0, yMax],
            layer: "below traces",
        },
        hovermode: "closest",
        showlegend: true,
        legend: { orientation: "h", x: 0.5, xanchor: "center", y: -0.28 },
        margin: { t: titel ? 50 : 20, r: 20, b: 60, l: 70 },
        shapes,
        annotations,
    };

    return { data, layout, markt };
}
