/**
 * Shared Plotly defaults for all chart types across MatheChecks.
 *
 * Import {@link plotlyRender} (or the individual constants) wherever
 * Plotly.newPlot() is called so that transparent backgrounds, hidden
 * mode-bar, scroll pass-through and 2-decimal hover formatting are
 * applied consistently in one place.
 */

/** Layout properties merged into every Plotly figure. */
export const PLOTLY_LAYOUT_DEFAULTS = {
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    dragmode: false,
    // Dezimalkomma, Tausendergruppen mit geschütztem Leerzeichen (wie utils/zahlformat.js)
    separators: ",\u00a0",
};

/** Returns the current CSS --text color (adapts to dark/light theme). Optional: color of another element (e.g. paper). */
export function themeTextColor(node = document.documentElement) {
    return getComputedStyle(node)
        .getPropertyValue("--text").trim() || "#1a1a2e";
}

/** Returns the current CSS --surface color for themed overlays and tooltips. */
export function themeSurfaceColor(node = document.documentElement) {
    return getComputedStyle(node)
        .getPropertyValue("--surface").trim() || "#ffffff";
}

/** Returns a solid hover background; transparent surfaces render incorrectly in Plotly SVG hovers. */
export function themeHoverSurfaceColor(node = document.documentElement) {
    const styles = getComputedStyle(node);
    return styles.getPropertyValue("--bg-subtle").trim()
        || styles.getPropertyValue("--panel-solid").trim()
        || "#1a1a24";
}

/** Returns the current CSS --border color for themed overlays and tooltips. */
export function themeBorderColor(node = document.documentElement) {
    return getComputedStyle(node)
        .getPropertyValue("--border").trim() || "rgba(26, 26, 46, 0.18)";
}

/** Config object passed as the fourth argument to Plotly.newPlot(). */
export const PLOTLY_CONFIG = {
    responsive: true,
    displaylogo: false,
    scrollZoom: false,
    staticPlot: false,
    doubleClick: false,
    displayModeBar: false,
};

/**
 * Wrapper around Plotly.newPlot that merges shared defaults
 * and ensures touch scroll pass-through.
 *
 * @param {HTMLElement|string} container – DOM element or element id
 * @param {object[]} data – Plotly trace array
 * @param {object}   [layout={}] – caller layout (takes precedence over defaults)
 * @param {object}   [config={}] – caller config overrides
 * @returns {Promise} – the Plotly.newPlot promise
 */
/**
 * Prevent Plotly from blocking page scroll on touch devices.
 *
 * Plotly registers touchstart handlers on its internal drag-overlay
 * rects and calls preventDefault(), which kills browser scrolling.
 * CSS touch-action alone cannot fix this because the JS handler fires
 * first.  We intercept touchstart in the *capture* phase on the
 * container – before it reaches Plotly's deeper handlers – and call
 * stopPropagation() so Plotly never sees it.  Because the listener is
 * passive, the browser's default scroll action proceeds normally.
 *
 * Mouse/pointer events are unaffected → desktop hover keeps working.
 */
function enableTouchScroll(plotEl) {
    if (!plotEl) return;
    plotEl.addEventListener("touchstart", (e) => {
        e.stopPropagation();
    }, { capture: true, passive: true });

    plotEl.addEventListener("touchmove", (e) => {
        e.stopPropagation();
    }, { capture: true, passive: true });
}

/* ── Diagrammtitel umbrechen ─────────────────────────────────────
 * Plotly setzt den Titel einzeilig ins SVG; auf schmalen Bildschirmen
 * wird er abgeschnitten. Wir brechen ihn an Wortgrenzen mit <br> um
 * (geschätzte Zeichenbreite), vergrößern den oberen Rand je Zusatzzeile
 * und brechen bei Größenänderung neu um. */

const TITLE_CHAR_WIDTH = 0.55; // mittlere Zeichenbreite relativ zur Schriftgröße
const TITLE_LINE_HEIGHT = 1.25;

function wrapTitleText(text, width, fontSize) {
    const maxChars = Math.max(10, Math.floor((width - 20) / (fontSize * TITLE_CHAR_WIDTH)));
    const visibleLength = (s) => s.replace(/<[^>]*>/g, "").length;
    const lines = [];
    let line = "";
    for (const word of text.split(/\s+/).filter(Boolean)) {
        const candidate = line ? `${line} ${word}` : word;
        if (line && visibleLength(candidate) > maxChars) {
            lines.push(line);
            line = word;
        } else {
            line = candidate;
        }
    }
    if (line) lines.push(line);
    return lines;
}

function wrappedTitleLayout(el, title, marginTop) {
    const raw = typeof title === "string" ? title : title?.text;
    if (!raw || raw.includes("<br")) return null;
    const width = el?.clientWidth || 0;
    if (!width) return null;
    const fontSize = (typeof title === "object" && title.font?.size) || 17;
    const lines = wrapTitleText(raw, width, fontSize);
    const extra = Math.round((lines.length - 1) * fontSize * TITLE_LINE_HEIGHT);
    return {
        text: lines.join("<br>"),
        marginTop: marginTop + extra,
    };
}

function applyTitleWrap(el, layout) {
    // Als Objekt, auch wenn der Graph noch verborgen ist: Plotly kann „title.text“ sonst später nicht setzen
    if (typeof layout.title === "string") layout.title = { text: layout.title };
    const title = layout.title;
    if (!title) return;
    const marginTop = layout.margin?.t ?? 100; // Plotly-Standard
    el._mcTitle = { title, marginTop, text: null };
    const wrapped = wrappedTitleLayout(el, title, marginTop);
    if (!wrapped) return;
    el._mcTitle.text = wrapped.text;
    layout.title = { ...title, text: wrapped.text };
    layout.margin = { ...(layout.margin || {}), t: wrapped.marginTop };
}

function observeTitleWrap(plotEl) {
    if (!plotEl?._mcTitle || plotEl._mcTitleObserver || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
        const state = plotEl._mcTitle;
        const wrapped = wrappedTitleLayout(plotEl, state.title, state.marginTop);
        if (!wrapped || wrapped.text === state.text) return;
        state.text = wrapped.text;
        window.Plotly.relayout(plotEl, { "title.text": wrapped.text, "margin.t": wrapped.marginTop });
    });
    observer.observe(plotEl);
    plotEl._mcTitleObserver = observer;
}

/* ── Gitter ──────────────────────────────────────────────────────
 * Eine Regel für alle Funktionsgraphen (Skript, Beispiele, Training, Warm-Up, Arbeitsblatt): Die Schrittweite
 * 1, 2 oder 5 (mal Zehnerpotenz) folgt nur aus dem Wertebereich, nicht aus der Pixelhöhe wie bei Plotly.
 * Ergebnis: etwa 5 bis 11 Schritte je Achse. Wer eine andere Teilung fachlich braucht (Kästchen, 1er-Gitter,
 * eigene Marken), setzt dtick, tickvals oder nticks; das hat Vorrang. Regel: docs/inhalte.md, „Gitter“. */

const GITTER_SCHRITTE = 7;
const GITTER_SCHRITTE_SCHMAL = 5; // x-Achse schmaler Diagramme (Handy, zwei nebeneinander): Zahlen brauchen Platz
const GITTER_SCHMAL_PX = 420;

/** Schrittweite, deren Schrittzahl (im Verhältnis) am nächsten an ziel liegt. */
export function gitterSchritt(spanne, ziel = GITTER_SCHRITTE) {
    if (!Number.isFinite(spanne) || spanne <= 0) return null;
    const exponent = Math.floor(Math.log10(spanne / ziel));
    let bester = null;
    let abstand = Infinity;
    for (const e of [exponent, exponent + 1]) {
        for (const f of [1, 2, 5]) {
            const schritt = e < 0 ? f / 10 ** -e : f * 10 ** e;
            const d = Math.abs(Math.log(spanne / schritt / ziel));
            if (d < abstand - 1e-9) { abstand = d; bester = schritt; }
        }
    }
    return bester;
}

function gitterOffen(achse) {
    return achse.visible !== false && achse.showgrid !== false && achse.showticklabels !== false
        && (!achse.type || achse.type === "linear" || achse.type === "-")
        && !achse.tickmode && achse.dtick === undefined && achse.nticks === undefined && !achse.tickvals;
}

function istFunktionsgraph(data) {
    return Array.isArray(data) && !data.some((t) => t.type && !/^scatter/.test(t.type))
        && data.some((t) => String(t.mode || "").includes("lines") || !t.mode);
}

function gitterAchse(name, range, breite) {
    if (!Array.isArray(range) || !range.every((v) => typeof v === "number" && Number.isFinite(v))) return null;
    const schmal = name === "xaxis" && breite > 0 && breite < GITTER_SCHMAL_PX;
    const dtick = gitterSchritt(Math.abs(range[1] - range[0]), schmal ? GITTER_SCHRITTE_SCHMAL : GITTER_SCHRITTE);
    return dtick ? { tickmode: "linear", tick0: 0, dtick } : null;
}

/** Gitter nachziehen: Achsen ohne festen Bereich und Diagramme, die vor dem Einhängen gezeichnet wurden
 * (Training) oder ihre Breite ändern (Handy drehen). */
function gitterBeobachten(plotEl, namen) {
    plotEl._mcGitterObserver?.disconnect(); // neu gezeichnet: alte Achsenliste gilt nicht mehr
    if (!namen.length) return;
    const nachziehen = () => {
        const aenderung = {};
        namen.forEach((name) => {
            const achse = plotEl._fullLayout?.[name];
            const gitter = achse?.type === "linear" ? gitterAchse(name, achse.range, plotEl.clientWidth) : null;
            if (!gitter || (achse.tickmode === "linear" && achse.dtick === gitter.dtick)) return;
            Object.entries(gitter).forEach(([k, v]) => { aenderung[`${name}.${k}`] = v; });
        });
        if (Object.keys(aenderung).length) window.Plotly.relayout(plotEl, aenderung);
    };
    nachziehen();
    if (typeof ResizeObserver === "undefined") return;
    plotEl._mcGitterObserver = new ResizeObserver(() => { if (plotEl.clientWidth) nachziehen(); });
    plotEl._mcGitterObserver.observe(plotEl);
}

/* ── Legende unter dem Diagramm ──────────────────────────────────
 * Ihr Abstand (legend.y) ist ein Anteil der Diagrammhöhe: In niedrigen Diagrammen rutscht sie damit in den
 * Achsennamen, in hohen oder ohne Achsennamen bleibt darüber eine Lücke. Hier bekommt sie überall denselben Abstand
 * zu dem, was über ihr steht (Achsenname, sonst Achsenzahlen). */
const LEGENDE_LUFT = 10;

function legendeSetzen(plotEl) {
    const { legend, showlegend, _size } = plotEl._fullLayout || {};
    if (!showlegend || legend?.orientation !== "h" || !(legend.y < 0) || legend.yref === "container") return;
    const kasten = plotEl.querySelector(".legend")?.getBoundingClientRect();
    if (!kasten?.height || !_size?.h) return;
    const darueber = [...plotEl.querySelectorAll(".xtitle, .xtick text")].map((n) => n.getBoundingClientRect().bottom);
    const luft = kasten.top - Math.max(plotEl.getBoundingClientRect().top + _size.t + _size.h, ...darueber);
    const breite = plotEl.clientWidth;
    if (plotEl._mcLegende?.breite !== breite) plotEl._mcLegende = { breite, versuche: 0 };
    plotEl._mcLegende.y = legend.y;
    if (Math.abs(luft - LEGENDE_LUFT) <= 2 || plotEl._mcLegende.versuche >= 6) return;
    plotEl._mcLegende.versuche += 1;
    window.Plotly.relayout(plotEl, { "legend.y": legend.y - (LEGENDE_LUFT - luft) / _size.h });
}

/** Plotly 3 zeigt Achsennamen nur noch als { text }, eine Zeichenkette übergeht es stillschweigend. Mit automargin
 * wächst der Rand, wenn Zahlen und Name sonst nicht hineinpassen. */
function mitAchsenname(achse) {
    const title = typeof achse.title === "string" ? { text: achse.title } : achse.title;
    return title?.text ? { automargin: true, ...achse, title: { standoff: 8, ...title } } : { ...achse, title };
}

/** Hinweis beim Antippen einer Kurve oder eines Punkts als (x | y). Plotlys eigenes „(14,93, 45,24)“ trennt mit
 * Komma und liest sich neben dem Dezimalkomma schlecht. Eigene hovertemplate und abgeschaltete Hinweise bleiben. */
function hinweisSetzen(trace) {
    if (!trace || trace.hovertemplate || (trace.type && trace.type !== "scatter")) return;
    const info = trace.hoverinfo || "all";
    if (!["all", "name+x+y", "text+x+y", "x+y"].includes(info)) return;
    const text = trace.text && (info === "all" || info === "text+x+y") ? "<br>%{text}" : "";
    const name = trace.name && (info === "all" || info === "name+x+y") ? "" : "<extra></extra>";
    trace.hovertemplate = `(%{x} | %{y})${text}${name}`;
}

export function plotlyRender(container, data, layout = {}, config = {}) {
    const textColor = themeTextColor();
    const surfaceColor = themeSurfaceColor();
    const hoverSurfaceColor = themeHoverSurfaceColor();
    const borderColor = themeBorderColor();
    const gridColor = textColor + "33";
    const zeroLineColor = textColor + "aa";

    const axisDefaults = {
        tickfont: { color: textColor },
        gridcolor: gridColor,
        zeroline: true,
        zerolinecolor: zeroLineColor,
        zerolinewidth: 3,
        separatethousands: true,
        exponentformat: "none", // 50 000 statt 50k
    };

    const hoverLabelDefaults = {
        bgcolor: hoverSurfaceColor,
        bordercolor: borderColor,
        font: { color: textColor },
    };

    const legendDefaults = {
        font: { color: textColor },
    };

    const mergedLayout = {
        ...PLOTLY_LAYOUT_DEFAULTS,
        ...layout,
        font: { color: textColor, ...(layout.font || {}) },
        hoverlabel: {
            ...hoverLabelDefaults,
            ...(layout.hoverlabel || {}),
            font: {
                ...hoverLabelDefaults.font,
                ...((layout.hoverlabel && layout.hoverlabel.font) || {}),
            },
        },
        legend: {
            ...legendDefaults,
            ...(layout.legend || {}),
            font: {
                ...legendDefaults.font,
                ...((layout.legend && layout.legend.font) || {}),
            },
        },
        xaxis: mitAchsenname({ ...axisDefaults, hoverformat: ",.2f", ...layout.xaxis }),
        yaxis: mitAchsenname({ ...axisDefaults, hoverformat: ",.2f", ...layout.yaxis }),
    };

    // Ensure title font inherits theme color
    if (mergedLayout.title && typeof mergedLayout.title === "object") {
        mergedLayout.title.font = { color: textColor, ...(mergedLayout.title.font || {}) };
    }

    // Ensure annotation fonts inherit theme color
    if (Array.isArray(mergedLayout.annotations)) {
        mergedLayout.annotations = mergedLayout.annotations.map((a) => ({
            ...a,
            font: { color: textColor, ...(a.font || {}) },
        }));
    }

    const mergedConfig = { ...PLOTLY_CONFIG, ...config };

    const el = typeof container === "string"
        ? document.getElementById(container)
        : container;

    if (el) applyTitleWrap(el, mergedLayout);

    // Neu gezeichnet (Regler bewegt): mit der zuletzt passenden Lage beginnen, sonst zuckt die Legende
    const lage = el?._mcLegende;
    if (lage) {
        lage.versuche = 0;
        if (mergedLayout.legend.y < 0 && lage.breite === el.clientWidth) mergedLayout.legend.y = lage.y;
    }

    // Gitter: Achsen mit festem Bereich sofort, der Rest (kein Bereich, Breite noch unbekannt) nach dem Zeichnen
    const gitterAchsen = istFunktionsgraph(data)
        ? ["xaxis", "yaxis"].filter((name) => gitterOffen(mergedLayout[name])) : [];
    gitterAchsen.forEach((name) => {
        Object.assign(mergedLayout[name], gitterAchse(name, mergedLayout[name].range, el?.clientWidth || 0));
    });

    if (Array.isArray(data)) data.forEach(hinweisSetzen);

    return window.Plotly.newPlot(el || container, data, mergedLayout, mergedConfig)
        .then((plotEl) => {
            enableTouchScroll(plotEl);
            legendeSetzen(plotEl);
            plotEl.on("plotly_afterplot", () => legendeSetzen(plotEl));
            observeTitleWrap(plotEl);
            plotEl._mcThemePalette = themePalette();
            plotEl._mcConfig = mergedConfig;
            // Zuletzt: Palette und Konfiguration müssen ohne Verzögerung stehen (plotsAufPapier färbt danach um)
            gitterBeobachten(plotEl, gitterAchsen);
            return plotEl;
        });
}

/* ── Theme-Wechsel ohne Reload ───────────────────────────────────
 * Figure-Builder backen Theme-Farben (teils mit Alpha-Suffix, z. B.
 * themeTextColor() + "40") direkt in data/layout ein. Beim Theme-Wechsel
 * werden diese Farbstrings in allen gerenderten Plots durch die neuen
 * ersetzt und per Plotly.react neu gezeichnet. */

function themePalette(node = document.documentElement) {
    return [themeTextColor(node), themeBorderColor(node), themeSurfaceColor(node), themeHoverSurfaceColor(node)];
}

// Farben in allen Plots unter root von ihrer bisherigen Palette auf next umstellen.
function recolorPlots(root, next, { papier = false } = {}) {
    if (!window.Plotly) return Promise.resolve();
    return Promise.all([...root.querySelectorAll(".js-plotly-plot")].map((plotEl) => {
        if (papier) plotEl._mcPapier = true;
        else if (plotEl._mcPapier) return null;
        const prev = plotEl._mcThemePalette;
        if (!prev) return null;
        const pairs = prev
            .map((from, i) => [from, next[i]])
            .filter(([from, to]) => from && from !== to);
        plotEl._mcThemePalette = next;
        if (!pairs.length) return null;
        const layout = replaceColors(plotEl.layout, pairs);
        // Vor dem Einhängen gezeichnete Diagramme (z. B. task-visuals) haben ihre Höhe nur aus der ersten Zeichnung;
        // react würde sie mit responsive auf 100 % des Containers (Höhe 0) setzen. Auf Papier die Höhe festhalten.
        if (papier && layout.height === undefined && plotEl._fullLayout?.height) layout.height = plotEl._fullLayout.height;
        return window.Plotly.react(
            plotEl,
            replaceColors(plotEl.data, pairs),
            layout,
            plotEl._mcConfig,
        );
    }));
}

/** Diagramme auf weißem Papier (Arbeitsblatt): Farben aus den Variablen des Papiers (--text, --border …)
 *  statt aus dem Theme der Seite; beim Theme-Wechsel bleiben sie so. */
export function plotsAufPapier(root, papier = root) {
    return recolorPlots(root, themePalette(papier), { papier: true });
}

function replaceColors(value, pairs) {
    if (typeof value === "string") {
        let result = value;
        for (const [from, to] of pairs) {
            if (result.includes(from)) result = result.split(from).join(to);
        }
        return result;
    }
    if (Array.isArray(value)) return value.map((v) => replaceColors(v, pairs));
    if (value && Object.getPrototypeOf(value) === Object.prototype) {
        const out = {};
        for (const key of Object.keys(value)) out[key] = replaceColors(value[key], pairs);
        return out;
    }
    return value;
}

function rethemePlots() {
    return recolorPlots(document, themePalette());
}

if (typeof document !== "undefined" && !window.__mcPlotlyThemeListener) {
    window.__mcPlotlyThemeListener = true;
    document.addEventListener("mathechecks:themechange", rethemePlots);
}
