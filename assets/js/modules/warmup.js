// Warm-Up: geführter Einstieg in einen Check mit Fading (Modul-Reiter).
// Bei Abschluss wird ein Ereignis 'warmup' mit den Versuchen je bewertetem Schritt gespeichert (Quote, XP).
// Daten: lernbereiche/<gebiet>/<lb>/warmup-data.json mit allen Warm-Ups des Lernbereichs
// (aus _data/warmup/<gebiet>/<lernbereich>/*.yml), einziger Ladeweg
// (loadWarmupData). Titel, Kompetenz und Nummer kommen aus checks.json. Auswahl des Checks über
// die Reiter, #check-<Nummer> oder ?check_id=.
// Format und Leitlinien: _data/warmup/README.md

import { buildGraphFigure } from "../visuals/graph.js?v=20270102-strich";
import { buildAbBaum, buildBaum, parseBaumKurzform } from "../visuals/baumdiagramm.js?v=20261214-baum9";
import { buildHistogrammEinzelnFigure, buildHistogrammKumuliertFigure } from "../visuals/histogramm.js?v=20270102-strich";
import { buildVennFigure, parseVennRegionen } from "../visuals/venn.js?v=20270102-strich";
import { buildVerflechtungsdiagrammFigure } from "../visuals/verflechtungsdiagramm.js?v=20260917-edge-labels";
import { plotlyRender, themeTextColor } from "../visuals/plotly-defaults.js?v=20270102-strich";
import { createKopfVerlauf, renderKopfPhasen } from "./ui/kopf-verlauf.js?v=20261212-feinschliff";
import { initCheckStage } from "./ui/check-stage.js?v=20270101-verlauf";
import { getChecksByLernbereich } from "../data/checks-repo.js?v=20261221-blatt";
import { awardXp, extractWarmupProficiencyRate, getUserWarmupProficiency, recordUserActivity } from "../platform/progress-client.js?v=20261227-umbau";
import { abschlussKnopf, lokalerScore, zeigeModulAbschluss } from "./ui/modul-abschluss.js?v=20261231-recall";
import { attachSpeechInput } from "./ui/speech-input.js?v=20261227-umbau";
import { gruppiereZahltext, zahlDe } from "../utils/zahlformat.js";
import { haltDieLinkeSpalte } from "../../../../aufgaben/runtime/task-render.js?v=20270102-eingabetaste";
import { parseBruch } from "../../../../aufgaben/runtime/answers.js?v=20270102-kurven";


const PHASES = [
  { key: "orientierung", label: "Idee" },
  { key: "vormachen", label: "Zuschauen" },
  { key: "mitmachen", label: "Mitmachen" },
];

/* ───────────────────────── Hilfsfunktionen ───────────────────────── */

function el(tag, className = "", html = null) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== null && html !== undefined) node.innerHTML = html;
  return node;
}

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function parseNumber(raw) {
  const bruch = parseBruch(raw);
  if (bruch !== null) return bruch;
  const cleaned = String(raw ?? "")
    .trim()
    .replace(/\s+/g, "")
    .replace(/−/g, "-")
    .replace(",", ".");
  const zahl = cleaned.replace(/%$/, "");
  if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(zahl)) return null;
  return Number(zahl);
}

// Wahrscheinlichkeiten und Anteile auch in Prozent: „12,34 %“ zählt wie 0,1234 (wie im Training).
function trifftLoesung(raw, value, loesung, toleranz) {
  const passt = (wert) => Math.abs(wert - loesung) <= toleranz + 1e-12;
  const alsAnteil = loesung >= 0 && loesung <= 1 && /%\s*$/.test(raw);
  return passt(value) || (alsAnteil && passt(value / 100));
}

function formatNumber(value) {
  return zahlDe(Number(value), { maximumFractionDigits: 4 });
}

async function typeset(node, retries = 20) {
  if (!node || !node.isConnected) return;
  const mathJax = window.MathJax;
  if (mathJax?.startup?.promise) {
    try { await mathJax.startup.promise; } catch { /* ignore */ }
  }
  if (mathJax && typeof mathJax.typesetPromise === "function") {
    try { await mathJax.typesetPromise([node]); } catch { /* ignore */ }
    return;
  }
  if (retries > 0) {
    await new Promise((resolve) => setTimeout(resolve, 150));
    await typeset(node, retries - 1);
  }
}

// Kein automatisches Scrollen, wenn Inhalt erscheint (man liest gerade, was aufgedeckt wurde).
// Stattdessen zeigt ein Pfeil im Kartenfuß zwischen „Zurück“ und „Weiter“, dass es weiter unten weitergeht (dort
// verdeckt er nichts); er verschwindet, sobald das Ende sichtbar ist. Antippen scrollt ein Stück weiter. Breit scrollt der Kartenkörper, mit Leiste oben
// (Handy, halber Bildschirm) die Seite (.mitte) unter dem stehenden Kartenfuß.
function attachScrollHint(body, fuss) {
  const hint = fuss.querySelector(".cw-scroll-hint");
  const button = el("button", "cw-scroll-hint__knopf", '<span aria-hidden="true">↓</span>');
  button.type = "button";
  button.setAttribute("aria-label", "Weiter nach unten scrollen");
  hint.appendChild(button);

  const seite = body.closest(".mitte");
  const seiteScrollt = () => Boolean(seite) && document.documentElement.classList.contains("leiste-oben");
  let frame = 0;
  const update = () => {
    frame = 0;
    const imKoerper = body.scrollHeight - body.scrollTop - body.clientHeight;
    const hinterFuss = body.getBoundingClientRect().bottom - fuss.getBoundingClientRect().top;
    hint.classList.toggle("is-sichtbar", Math.max(imKoerper, hinterFuss) > 40);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  body.addEventListener("scroll", schedule, { passive: true });
  seite?.addEventListener("scroll", schedule, { passive: true });
  new ResizeObserver(schedule).observe(body);
  new MutationObserver(schedule).observe(body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "class"] });
  button.addEventListener("click", () => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const scroller = seiteScrollt() ? seite : body;
    scroller.scrollBy({ top: Math.round(scroller.clientHeight * 0.6), behavior: reduce ? "auto" : "smooth" });
  });
  schedule();
}

/* ───────────────────────── Visualisierungen ───────────────────────── */

const PLOTLY_COLORS = ["#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd", "#8c564b", "#e377c2", "#7f7f7f", "#bcbd22", "#17becf"];

function createGraphVisual(spec) {
  const node = el("div", "cw-plot");
  const shown = new Set((spec.punkte || []).filter((p) => p.sichtbar).map((p) => p.id));
  let shownAreas = new Set((spec.flaechen || []).filter((f) => f.sichtbar).map((f) => f.id));
  const textColor = () => themeTextColor();

  function render() {
    if (!node.isConnected || !window.Plotly || !window.math) return;
    const punkte = (spec.punkte || []).filter((p) => shown.has(p.id));
    const flaechen = (spec.flaechen || []).filter((f) => shownAreas.has(f.id));
    const figure = buildGraphFigure({
      // Feste Farben je Funktion, damit eingeblendete Flächen die Plotly-Farbreihenfolge nicht verschieben.
      funktionen: (spec.funktionen || []).map((f, i) => ({
        ...f,
        color: f.color || PLOTLY_COLORS[i % PLOTLY_COLORS.length],
      })),
      punkte: punkte.map((p) => ({ x: p.x, y: p.y, text: p.label || "" })),
      flaechen: flaechen.map((f) => ({
        term: f.term,
        von: f.von,
        bis: f.bis,
        farbe: f.farbe,
        basis: f.basis,
        schraffur: f.schraffur,
        name: f.name,
      })),
      hilfslinien: punkte.filter((p) => p.hilfslinie).map((p) => ({ x: p.x, y: p.y })),
      xAchse: spec.xAchse || "",
      yAchse: spec.yAchse || "",
      xMin: spec.xMin ?? -1,
      xMax: spec.xMax ?? 10,
      yMin: spec.yMin ?? null,
      yMax: spec.yMax ?? null,
    });
    const labelAnnotations = punkte
      .filter((p) => p.label)
      .map((p) => ({
        x: p.x,
        y: p.y,
        text: p.label,
        showarrow: true,
        arrowhead: 0,
        arrowcolor: textColor(),
        ax: p.ax ?? 34,
        ay: p.ay ?? -28,
        font: { color: textColor(), size: 12 },
      }));
    figure.layout.annotations = [...(figure.layout.annotations || []), ...labelAnnotations];
    if (spec.xSchritt) figure.layout.xaxis = { ...figure.layout.xaxis, dtick: spec.xSchritt };
    if (spec.ySchritt) figure.layout.yaxis = { ...figure.layout.yaxis, dtick: spec.ySchritt };
    figure.layout.margin = { t: 20, r: 20, b: 50, l: 50 };
    figure.layout.legend = { orientation: "h", x: 0.5, xanchor: "center", y: -0.2 };
    plotlyRender(node, figure.data, figure.layout);
  }

  return {
    node,
    render,
    apply(zeige) {
      (zeige?.punkte || []).forEach((id) => shown.add(id));
      if (zeige && "flaechen" in zeige) shownAreas = new Set(zeige.flaechen || []);
      render();
    },
  };
}

function createTreeVisual(spec) {
  const node = el("div", "baum-rahmen");
  const given = new Set((spec.gegeben || []).map(Number));

  function render() {
    if (!node.isConnected) return;
    node.replaceChildren(buildAbBaum({
      pa: spec.pa,
      pba: spec.pba,
      pbna: spec.pbna,
      mode: spec.modus || "slots",
      givenSlots: Array.from(given),
    }));
    typeset(node);
  }

  return {
    node,
    render,
    apply(zeige) {
      (zeige?.slots || []).forEach((slot) => given.add(Number(slot)));
      render();
    },
  };
}

// Allgemeiner Baum (beliebige Verzweigung, endende Pfade) in Kurzschreibweise wie im Include
// baumdiagramm-allgemein.html, z. B. "B[0,4](R V[0,2|0,08]) Z[0,25|0,25]".
// zeige.baum ersetzt den ganzen Baum (neue Werte, Platzhalter wie ① durch Zahlen ersetzen).
function createGeneralTreeVisual(spec) {
  const node = el("div", "baum-rahmen");
  let kurzform = String(spec.baum || "");

  function render() {
    if (!node.isConnected) return;
    node.replaceChildren(buildBaum(parseBaumKurzform(kurzform)));
    typeset(node);
  }

  return {
    node,
    render,
    apply(zeige) {
      if (typeof zeige?.baum === "string") kurzform = zeige.baum;
      render();
    },
  };
}

const HISTOGRAM_COLORS = {
  neutral: "rgba(54, 162, 235, 0.45)",
  dimmed: "rgba(54, 162, 235, 0.18)",
  marked: "rgba(5, 56, 166, 0.75)",
  gegen: "rgba(226, 112, 58, 0.8)",
};

const HISTOGRAM_COLORS_KUMULIERT = {
  neutral: "rgba(235, 100, 120, 0.45)",
  dimmed: "rgba(235, 100, 120, 0.18)",
  marked: "rgba(166, 5, 40, 0.75)",
  gegen: "rgba(226, 112, 58, 0.8)",
};

function normalizeRanges(list) {
  return (list || [])
    .filter((range) => Array.isArray(range) && range.length === 2)
    .map(([a, b]) => [Number(a), Number(b)]);
}

const inRanges = (ranges, k) => ranges.some(([a, b]) => k >= a && k <= b);

function formatDecimalComma(value, digits) {
  return Number(value).toFixed(digits).replace(".", ",");
}

// Binomialverteilung als Histogramm (Einzelwahrscheinlichkeiten oder kumuliert mit kumuliert: true).
// zeige.bereiche / zeige.gegen ersetzen die Markierungen, zeige.werte blendet abgelesene Balkenwerte ein,
// zeige.p wechselt die Verteilung (z. B. von p0 zu p1). p_anzeigen: true beschriftet das aktuelle p.
function createHistogramVisual(spec) {
  const node = el("div", "cw-plot cw-plot--histogramm");
  const kumuliert = Boolean(spec.kumuliert);
  const colors = kumuliert ? HISTOGRAM_COLORS_KUMULIERT : HISTOGRAM_COLORS;
  let ranges = normalizeRanges(spec.bereiche);
  let gegen = normalizeRanges(spec.gegen);
  let p = Number(spec.p);
  const werte = new Set((spec.werte || []).map(Number));

  function render() {
    if (!node.isConnected || !window.Plotly) return;
    const n = Number(spec.n);
    const buildFigure = kumuliert ? buildHistogrammKumuliertFigure : buildHistogrammEinzelnFigure;
    const figure = buildFigure({ n, p });
    const kMin = Math.max(0, Number(spec.kMin ?? 0));
    const kMax = Math.min(n, Number(spec.kMax ?? n));
    const trace = figure.data[0];
    const visible = trace.x.map((k, i) => [k, trace.y[i]]).filter(([k]) => k >= kMin && k <= kMax);
    trace.x = visible.map(([k]) => k);
    trace.y = visible.map(([, y]) => y);
    const anyMark = ranges.length > 0 || gegen.length > 0;
    trace.marker.color = trace.x.map((k) => {
      if (inRanges(gegen, k)) return colors.gegen;
      if (inRanges(ranges, k)) return colors.marked;
      return anyMark ? colors.dimmed : colors.neutral;
    });
    // Wie im Training: Antippen zeigt den Wert auf 2 Nachkommastellen.
    trace.hovertemplate = kumuliert
      ? "P(X ≤ %{x}) ≈ %{y:.2f}<extra></extra>"
      : "P(X = %{x}) ≈ %{y:.2f}<extra></extra>";
    const ticks = trace.x;
    const margin = { t: 16, r: 12, b: 48, l: 48 };
    const plotWidth = (node.clientWidth || 600) - margin.l - margin.r;
    const perBarPx = plotWidth / Math.max(ticks.length, 1);
    if (werte.size) {
      trace.text = trace.x.map((k, i) => (werte.has(k) ? formatDecimalComma(trace.y[i], 2) : ""));
      trace.textposition = "outside";
      trace.textangle = perBarPx < 30 ? -90 : 0;
      trace.constraintext = "none";
      trace.cliponaxis = false;
      trace.textfont = { color: themeTextColor(), size: 11 };
    }
    const yMax = Math.max(...trace.y);
    // Bei schmaler Darstellung kleinere Schrift und ggf. nur jede zweite Beschriftung, sonst überlappen zweistellige k.
    const tickStep = perBarPx < 13 ? 2 : 1;
    const labelled = ticks.filter((k) => (k - ticks[0]) % tickStep === 0);
    figure.layout.xaxis = {
      ...figure.layout.xaxis,
      range: [kMin, kMax + 1],
      tickvals: labelled.map((k) => k + 0.5),
      ticktext: labelled.map(String),
      tickangle: 0,
      tickfont: { color: themeTextColor(), size: perBarPx < 18 ? 10 : 12 },
    };
    figure.layout.yaxis = {
      ...figure.layout.yaxis,
      range: [0, yMax * (werte.size ? 1.25 : 1.05)],
      ...(kumuliert ? { tickvals: [0, 0.2, 0.4, 0.6, 0.8, 1] } : {}),
    };
    if (spec.p_anzeigen) {
      margin.t = 30;
      figure.layout.annotations = [{
        xref: "paper", yref: "paper", x: 1, y: 1, xanchor: "right", yanchor: "bottom",
        text: `n = ${n}, p = ${formatNumber(p)}`, showarrow: false,
        font: { color: themeTextColor(), size: 13 },
      }];
    }
    figure.layout.margin = margin;
    plotlyRender(node, figure.data, figure.layout);
  }

  return {
    node,
    render,
    apply(zeige) {
      if (!zeige) return;
      if ("p" in zeige) p = Number(zeige.p);
      if ("bereiche" in zeige) ranges = normalizeRanges(zeige.bereiche);
      if ("gegen" in zeige) gegen = normalizeRanges(zeige.gegen);
      (zeige.werte || []).forEach((k) => werte.add(Number(k)));
      render();
    },
  };
}

// Zahlenstrahl der Trefferanzahlen 0 … n. zeige.bereiche ersetzt die markierten Bereiche,
// zeige.marke setzt eine nicht ganzzahlige Grenze (null entfernt sie), zeige.p ändert p in der Bcd-Zeile.
function createNumberLineVisual(spec) {
  const node = el("div", "cw-zs");
  const n = Number(spec.n);
  const state = {
    ranges: normalizeRanges(spec.bereiche),
    marke: spec.marke ?? null,
    p: spec.p ?? null,
  };
  const track = el("div", "cw-zs__track");
  const caption = el("div", "cw-zs__caption");
  caption.setAttribute("aria-live", "polite");
  node.append(track, caption);

  const pos = (value) => `${(Number(value) / n) * 100}%`;

  function chooseLabels() {
    const width = track.clientWidth || 300;
    const unitPx = width / n;
    const minGap = 24 / unitPx;
    const ends = new Set();
    state.ranges.forEach(([a, b]) => { ends.add(a); ends.add(b); });
    const chosen = [...ends];
    const candidates = [0, n];
    for (let k = 5; k < n; k += 5) candidates.push(k);
    if (unitPx >= 24) for (let k = 0; k <= n; k += 1) candidates.push(k);
    candidates.forEach((k) => {
      if (!chosen.some((c) => Math.abs(c - k) < minGap)) chosen.push(k);
    });
    return { labels: new Set(chosen), ends };
  }

  function render() {
    if (!node.isConnected) return;
    track.innerHTML = "";
    track.appendChild(el("span", "cw-zs__line"));
    state.ranges.forEach(([a, b]) => {
      const bar = el("span", "cw-zs__range");
      bar.style.left = pos(a);
      bar.style.width = `${((b - a) / n) * 100}%`;
      track.appendChild(bar);
    });
    const { labels, ends } = chooseLabels();
    for (let k = 0; k <= n; k += 1) {
      const isIn = inRanges(state.ranges, k);
      const tick = el("span", `cw-zs__tick${isIn ? " is-in" : ""}`);
      tick.style.left = pos(k);
      track.appendChild(tick);
      if (labels.has(k)) {
        const label = el("span", `cw-zs__label${ends.has(k) ? " is-end" : ""}`, String(k));
        label.style.left = pos(k);
        track.appendChild(label);
      }
    }
    if (state.marke !== null && state.marke !== undefined) {
      const marke = el("span", "cw-zs__marke");
      marke.style.left = pos(state.marke);
      marke.appendChild(el("span", "cw-zs__marke-text", formatNumber(state.marke)));
      track.appendChild(marke);
    }
    const summary = state.ranges.length
      ? state.ranges.map(([a, b]) => `${a} bis ${b}`).join(" und ")
      : "keine";
    node.setAttribute("role", "img");
    node.setAttribute("aria-label", `Zahlenstrahl der Anzahlen 0 bis ${n}, markiert: ${summary}`);

    if (state.p !== null && state.ranges.length) {
      const pTex = String(state.p).replace(".", "{,}");
      // Jeder Summand als eigene Formel, damit die Zeile auf schmalen Bildschirmen umbrechen kann.
      const terms = state.ranges
        .map(([a, b], index) => `$${index ? "+" : ""}\\operatorname{Bcd}(${a};${b};${n};${pTex})$`)
        .join(" ");
      caption.innerHTML = `<span class="cw-zs__caption-label">Eingabe</span> ${terms}`;
      typeset(caption);
    } else {
      caption.innerHTML = "";
    }
  }

  return {
    node,
    render,
    apply(zeige) {
      if (!zeige) return;
      if ("bereiche" in zeige) state.ranges = normalizeRanges(zeige.bereiche);
      if ("marke" in zeige) state.marke = zeige.marke;
      if ("p" in zeige) state.p = zeige.p;
      render();
    },
  };
}

// Matrixeintrag als Text: Dezimalkomma, echtes Minuszeichen.
function formatMatrixValue(value) {
  return gruppiereZahltext(String(value).replace(".", ",").replace("-", "−"));
}

// Klammermatrix als Tabelle (gemeinsam für matrix und produkt).
function buildMatrixTable(rows, split = Infinity) {
  const table = el("table", "cw-matrix__table");
  const tbody = el("tbody");
  const cells = rows.map((row, rowIndex) => {
    const tr = el("tr", "cw-matrix__row");
    tr.dataset.row = String(rowIndex);
    const rowCells = row.map((value, colIndex) => {
      const td = el("td", colIndex < split ? "cw-matrix__cell cw-matrix__cell--a" : "cw-matrix__cell cw-matrix__cell--y");
      if (colIndex === split) td.classList.add("cw-matrix__cell--bar");
      td.dataset.col = String(colIndex);
      td.textContent = formatMatrixValue(value);
      tr.appendChild(td);
      return td;
    });
    tbody.appendChild(tr);
    return rowCells;
  });
  table.appendChild(tbody);
  return { table, tbody, cells };
}

function createMatrixVisual(spec) {
  const node = el("div", "cw-matrix");
  const rows = spec.zeilen || [];
  // trenn: false = reine Matrix ohne Trennstrich
  const split = spec.trenn === false ? Infinity : Number(spec.trenn ?? (rows[0]?.length ?? 1) - 1);
  const state = { zeilen: new Set(), spalten: new Set(), bereich: null };
  let selection = null;

  const wrap = el("div", "cw-matrix__wrap");
  if (spec.name) wrap.appendChild(el("span", "cw-matrix__name", spec.name));
  const { table, tbody, cells } = buildMatrixTable(rows, split);
  const rowNodes = cells.map((rowCells, rowIndex) => tbody.children[rowIndex]);
  wrap.appendChild(table);

  // ops: Spalte mit Zeilenumformungen rechts neben der Matrix (nur wenn die Karte sie vorsieht)
  let opCells = null;
  if ("ops" in spec) {
    const opsTable = el("table", "cw-matrix__ops");
    const opsBody = el("tbody");
    opCells = rows.map(() => {
      const tr = el("tr");
      const td = el("td", "cw-matrix__op");
      tr.appendChild(td);
      opsBody.appendChild(tr);
      return td;
    });
    opsTable.appendChild(opsBody);
    wrap.appendChild(opsTable);
  }
  node.appendChild(wrap);

  function setOps(ops) {
    if (!opCells) return;
    opCells.forEach((td, rowIndex) => {
      td.innerHTML = (ops || [])[rowIndex] || "";
    });
    typeset(node);
  }
  setOps(spec.ops);

  function sync() {
    node.dataset.bereich = state.bereich || "";
    node.classList.toggle("is-selectable", Boolean(selection));
    rowNodes.forEach((tr, rowIndex) => {
      tr.classList.toggle("is-marked", state.zeilen.has(rowIndex));
      tr.classList.toggle("is-picked", Boolean(selection?.picked.has(rowIndex)));
      tr.querySelectorAll("td").forEach((td) => {
        td.classList.toggle("is-col-marked", state.spalten.has(Number(td.dataset.col)));
      });
    });
  }

  tbody.addEventListener("click", (event) => {
    if (!selection) return;
    const tr = event.target.closest(".cw-matrix__row");
    if (!tr) return;
    const rowIndex = Number(tr.dataset.row);
    if (selection.picked.has(rowIndex)) selection.picked.delete(rowIndex);
    else selection.picked.add(rowIndex);
    selection.onChange?.(selection.picked);
    sync();
  });

  return {
    node,
    render: sync,
    apply(zeige) {
      if (!zeige) return;
      // werte: neuer Stand aller Einträge (bleibt); ops, zeilen, spalten, bereich gelten bis zum nächsten zeige
      if (Array.isArray(zeige.werte)) {
        zeige.werte.forEach((row, rowIndex) => row.forEach((value, colIndex) => {
          const td = cells[rowIndex]?.[colIndex];
          if (td) td.textContent = formatMatrixValue(value);
        }));
      }
      setOps(zeige.ops);
      state.zeilen = new Set(zeige.zeilen || []);
      state.spalten = new Set(zeige.spalten || []);
      state.bereich = zeige.bereich || null;
      sync();
    },
    startSelection({ bereich, onChange }) {
      state.zeilen = new Set();
      state.spalten = new Set();
      state.bereich = bereich || null;
      selection = { picked: new Set(), onChange };
      sync();
      return selection.picked;
    },
    stopSelection() {
      selection = null;
      sync();
    },
  };
}

// Produkt A · B = C nebeneinander. zeige.markiere [i, j] hebt Zeile i von A, Spalte j von B und c_ij hervor,
// zeige.eintraege [[i, j] …] deckt Einträge von C auf (bleiben sichtbar), zeige.alle deckt alle auf,
// zeige.rechnung blendet die Rechnung zum markierten Eintrag ein. Fehlende Schlüssel lassen den Stand unverändert.
function createProductVisual(spec) {
  const a = spec.a || [];
  const b = spec.b || [];
  const inner = b.length;
  const c = a.map((row) => (b[0] || []).map((_, j) => row.reduce((sum, value, k) => sum + value * b[k][j], 0)));
  const names = spec.namen || ["$A$", "$B$", "$A\\cdot B$"];
  const state = { markiere: null, sichtbar: new Set(), rechnung: false };
  const key = (i, j) => `${i},${j}`;

  const node = el("div", "cw-produkt");
  const row = el("div", "cw-produkt__row");
  const block = (parent, rows, name, fill) => {
    const item = el("div", "cw-produkt__item");
    item.appendChild(el("div", "cw-produkt__name", name));
    const built = buildMatrixTable(fill ? rows.map((r) => r.map(() => "?")) : rows);
    item.appendChild(built.table);
    if (spec.dimensionen) item.appendChild(el("div", "cw-produkt__dim", `${rows.length} × ${rows[0]?.length ?? 0}`));
    parent.appendChild(item);
    return built.cells;
  };
  const cellsA = block(row, a, names[0], false);
  row.appendChild(el("span", "cw-produkt__op", "·"));
  const cellsB = block(row, b, names[1], false);
  // "= C" als Einheit, damit beim Umbruch das Gleichheitszeichen mitwandert
  const result = el("div", "cw-produkt__group");
  result.appendChild(el("span", "cw-produkt__op", "="));
  row.appendChild(result);
  const cellsC = block(result, c, names[2], true);
  node.appendChild(row);
  const caption = el("div", "cw-produkt__rechnung");
  node.appendChild(caption);

  const tex = (value) => String(value).replace(".", "{,}");
  const factor = (value) => (value < 0 ? `(${tex(value)})` : tex(value));

  function sync() {
    const [mi, mj] = state.markiere || [-1, -1];
    cellsA.forEach((cells, i) => cells.forEach((td) => td.classList.toggle("is-hit", i === mi)));
    cellsB.forEach((cells) => cells.forEach((td, j) => td.classList.toggle("is-hit", j === mj)));
    cellsC.forEach((cells, i) => cells.forEach((td, j) => {
      const shown = state.sichtbar.has(key(i, j));
      td.textContent = shown ? formatMatrixValue(c[i][j]) : "?";
      td.classList.toggle("is-open", !shown);
      td.classList.toggle("is-target", i === mi && j === mj);
    }));
    if (state.rechnung && state.markiere) {
      const terms = Array.from({ length: inner }, (_, k) => `${factor(a[mi][k])}\\cdot ${factor(b[k][mj])}`).join("+");
      const result = state.sichtbar.has(key(mi, mj)) ? tex(c[mi][mj]) : "\\;?";
      // Bei eigenen Namen (RE, r) wäre c_ij ein unerklärtes Zeichen.
      const entry = spec.namen ? "" : `c_{${mi + 1}${mj + 1}}=`;
      caption.innerHTML = `$$${entry}${terms}=${result}$$`;
      caption.hidden = false;
      typeset(caption);
    } else {
      caption.innerHTML = "";
      caption.hidden = true;
    }
  }

  (spec.sichtbar || []).forEach(([i, j]) => state.sichtbar.add(key(i, j)));
  if (spec.markiere) state.markiere = spec.markiere;
  if (spec.rechnung) state.rechnung = true;

  return {
    node,
    render: sync,
    apply(zeige) {
      if (!zeige) return;
      if ("markiere" in zeige) state.markiere = zeige.markiere || null;
      if ("rechnung" in zeige) state.rechnung = Boolean(zeige.rechnung);
      (zeige.eintraege || []).forEach(([i, j]) => state.sichtbar.add(key(i, j)));
      if (zeige.alle) c.forEach((cells, i) => cells.forEach((_, j) => state.sichtbar.add(key(i, j))));
      sync();
    },
  };
}

// Verflechtungsdiagramm eines zweistufigen Prozesses, optional mit den beiden Produktionsmatrizen darunter.
// stufe1/stufe2: Pfeile [von, nach, wert] (Indizes ab 0); ohne Pfeil ist der Matrixeintrag 0.
// luecken ersetzen einen Wert im Diagramm oder in der Matrix durch einen Namen, bis zeige.loese ihn einsetzt.
// zeige.markiere [[stufe, von, nach] …] hebt Pfeil, Knoten und Matrixeintrag hervor ([] hebt auf),
// zeige.nur ("diagramm" oder "matrix") beschränkt das auf eine Darstellung, zeige.matrizen blendet die Matrizen ein.
function createFlowVisual(spec) {
  const stufen = spec.stufen || [[], [], []];
  const kanten = [spec.stufe1 || [], spec.stufe2 || []];
  const key = (stufe, von, nach) => `${stufe}:${von}:${nach}`;
  const luecken = new Map((spec.luecken || []).map((luecke) => [key(luecke.stufe, luecke.von, luecke.nach), luecke]));
  const geloest = new Set();
  const state = {
    markiere: [],
    nur: null,
    matrizen: Array.isArray(spec.matrizen) && spec.matrizen_zeigen !== false,
  };

  const node = el("div", "cw-verflechtung");
  const plot = el("div", "cw-plot cw-plot--verflechtung");
  const matrixBox = el("div", "cw-verflechtung__matrizen");
  matrixBox.hidden = true;
  node.append(plot, matrixBox);
  let matrixCells = null;

  const offeneLuecke = (stufe, von, nach, ort) => {
    const luecke = luecken.get(key(stufe, von, nach));
    return luecke && luecke.ort === ort && !geloest.has(luecke.name) ? luecke : null;
  };
  const wert = (stufe, von, nach) => kanten[stufe - 1].find(([i, j]) => i === von && j === nach)?.[2] ?? 0;

  function buildMatrices() {
    matrixCells = [1, 2].map((stufe) => {
      const rows = stufen[stufe - 1].map((_, i) => stufen[stufe].map((__, j) => wert(stufe, i, j)));
      const wrap = el("div", "cw-matrix__wrap");
      wrap.appendChild(el("span", "cw-matrix__name", spec.matrizen[stufe - 1]));
      const { table, cells } = buildMatrixTable(rows);
      wrap.appendChild(table);
      matrixBox.appendChild(wrap);
      return cells;
    });
    typeset(matrixBox);
  }

  function syncMatrices() {
    matrixBox.hidden = !state.matrizen;
    if (!state.matrizen) return;
    if (!matrixCells) buildMatrices();
    const hit = new Set(state.nur === "diagramm" ? [] : state.markiere.map(([s, i, j]) => key(s, i, j)));
    matrixCells.forEach((cells, index) => cells.forEach((row, i) => row.forEach((td, j) => {
      const luecke = offeneLuecke(index + 1, i, j, "matrix");
      td.textContent = luecke ? luecke.name : formatMatrixValue(wert(index + 1, i, j));
      td.classList.toggle("is-unknown", Boolean(luecke));
      td.classList.toggle("is-target", hit.has(key(index + 1, i, j)));
    })));
  }

  function render() {
    syncMatrices();
    if (!node.isConnected || !window.Plotly) return;
    const beschriftet = (stufe) => ([von, nach, value]) => [
      von,
      nach,
      offeneLuecke(stufe, von, nach, "diagramm")?.name ?? formatMatrixValue(value),
    ];
    const figure = buildVerflechtungsdiagrammFigure({
      rohstoffe: stufen[0],
      zwischenprodukte: stufen[1],
      endprodukte: stufen[2],
      stufe1: kanten[0].map(beschriftet(1)),
      stufe2: kanten[1].map(beschriftet(2)),
    });
    const marks = state.nur === "matrix" ? [] : state.markiere;
    if (marks.length) {
      const accent = getComputedStyle(node).getPropertyValue("--accent").trim();
      const hit = new Set(marks.map(([s, i, j]) => key(s, i, j)));
      // Der Builder legt Linien und Beschriftungen in der Reihenfolge der Pfeile an: erst Stufe 1, dann Stufe 2.
      const order = [...kanten[0].map(([i, j]) => key(1, i, j)), ...kanten[1].map(([i, j]) => key(2, i, j))];
      order.forEach((edgeKey, index) => {
        const on = hit.has(edgeKey);
        const shape = figure.layout.shapes[index];
        const annotation = figure.layout.annotations[index];
        if (!shape || !annotation) return;
        shape.opacity = on ? 1 : 0.4;
        annotation.opacity = on ? 1 : 0.6;
        if (on) {
          shape.line = { width: 4, color: accent };
          annotation.bordercolor = accent;
          annotation.borderwidth = 2;
        }
      });
      const offset = [0, stufen[0].length, stufen[0].length + stufen[1].length];
      const nodeHit = new Set(marks.flatMap(([s, i, j]) => [offset[s - 1] + i, offset[s] + j]));
      const marker = figure.data[0].marker;
      const perNode = (on, off) => figure.data[0].x.map((_, index) => (nodeHit.has(index) ? on : off));
      marker.opacity = perNode(1, 0.6);
      marker.line = { width: perNode(4, 2), color: perNode(accent, "gray") };
    }
    figure.layout.height = 300;
    plotlyRender(plot, figure.data, figure.layout);
  }

  if (state.matrizen) syncMatrices();

  return {
    node,
    render,
    apply(zeige) {
      if (!zeige) return;
      if ("markiere" in zeige) {
        state.markiere = zeige.markiere || [];
        state.nur = zeige.nur || null;
      }
      (zeige.loese || []).forEach((name) => geloest.add(name));
      if ("matrizen" in zeige) state.matrizen = Boolean(zeige.matrizen) && Array.isArray(spec.matrizen);
      render();
    },
  };
}

function createListVisual(spec) {
  // ohne_haken: Probierlisten, in denen ein Häkchen als „stimmt“ gelesen würde
  const ohneHaken = Boolean(spec.ohne_haken);
  const node = el("div", ohneHaken ? "cw-brief cw-brief--ohne-haken" : "cw-brief");
  if (spec.titel) node.appendChild(el("div", "cw-brief__title", spec.titel));
  const list = el("ol", "cw-brief__list");
  const items = new Map();
  (spec.eintraege || []).forEach((entry) => {
    const li = el("li", "cw-brief__item");
    if (!ohneHaken) li.appendChild(el("span", "cw-brief__check"));
    const content = el("div", "cw-brief__content");
    content.appendChild(el("div", "cw-brief__text", entry.text || ""));
    const equation = el("div", "cw-brief__eq", entry.gleichung || "");
    equation.hidden = true;
    content.appendChild(equation);
    li.appendChild(content);
    list.appendChild(li);
    items.set(entry.id, { li, equation, entry });
  });
  node.appendChild(list);

  // Gibt den Eintrag zurück, wenn er durch diesen Aufruf neu abgehakt wurde.
  function markDone(id, { renderMath = true } = {}) {
    const item = items.get(id);
    if (!item || item.li.classList.contains("is-done")) return null;
    item.li.classList.add("is-done");
    if (item.equation.innerHTML) {
      item.equation.hidden = false;
      if (renderMath) typeset(item.equation);
    }
    return ohneHaken ? { ...item.entry, ohneHaken } : item.entry;
  }

  // Vorab erledigte Einträge setzt MathJax erst mit der angezeigten Seite.
  (spec.eintraege || []).filter((entry) => entry.erledigt).forEach((entry) => markDone(entry.id, { renderMath: false }));

  return {
    kind: "liste",
    node,
    render() {},
    apply(zeige) {
      return (zeige?.eintraege || []).map((id) => markDone(id)).filter(Boolean);
    },
  };
}

// Vier-Felder-Tafel wie im Training (Spalten A/Ā, Zeilen B/B̄, Felder ①–⑧):
// ① A∩B, ② A∩B̄, ③ Ā∩B, ④ Ā∩B̄, ⑤ P(A), ⑥ P(Ā), ⑦ P(B), ⑧ P(B̄); die Ränder rechnet der Abspieler.
// zeige.slots trägt Felder ein (bleiben), zeige.markiere (Teil) und zeige.bezug (Ganzes) heben Felder
// hervor und gelten, bis ein späteres zeige sie ersetzt ([] hebt auf).
const VFT_CIRCLED = ["", "①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧"];

function formatVftValue(value, digits) {
  return String(Number(Number(value).toFixed(digits))).replace(".", ",");
}

function createFourFieldVisual(spec) {
  const node = el("div", "cw-vft");
  const [p1, p2, p3, p4] = (spec.innen || [0, 0, 0, 0]).map(Number);
  const values = [null, p1, p2, p3, p4, p1 + p2, p3 + p4, p1 + p3, p2 + p4];
  const digits = spec.dezimal ?? 4;
  const given = new Set(Array.isArray(spec.gegeben) ? spec.gegeben.map(Number) : [1, 2, 3, 4, 5, 6, 7, 8]);
  const marked = { markiere: new Set(), bezug: new Set() };
  const [colA, colNA] = spec.spalten || ["$A$", "$\\overline{A}$"];
  const [rowB, rowNB] = spec.zeilen || ["$B$", "$\\overline{B}$"];

  const table = el("table", "vft-table cw-vft__table");
  const cells = {};
  const cell = (slot) => {
    const td = el("td", "cw-vft__cell");
    cells[slot] = td;
    return td;
  };
  const head = el("thead");
  const headRow = el("tr");
  [["", ""], [colA, ""], [colNA, ""], ["$\\Sigma$", ""]].forEach(([label]) => headRow.appendChild(el("th", "", label)));
  head.appendChild(headRow);
  const body = el("tbody");
  [[rowB, 1, 3, 7], [rowNB, 2, 4, 8], ["$\\Sigma$", 5, 6, null]].forEach(([label, a, b, sum]) => {
    const tr = el("tr");
    tr.appendChild(el("td", "", label));
    tr.appendChild(cell(a));
    tr.appendChild(cell(b));
    if (sum) tr.appendChild(cell(sum));
    else tr.appendChild(el("td", "cw-vft__cell", "1"));
    body.appendChild(tr);
  });
  table.append(head, body);
  node.appendChild(table);

  function sync() {
    for (let slot = 1; slot <= 8; slot += 1) {
      const td = cells[slot];
      const shown = given.has(slot);
      td.textContent = shown ? formatVftValue(values[slot], digits) : VFT_CIRCLED[slot];
      td.classList.toggle("is-slot", !shown);
      td.classList.toggle("kreisziffer", !shown);
      td.classList.toggle("is-teil", marked.markiere.has(slot));
      td.classList.toggle("is-ganzes", marked.bezug.has(slot));
    }
  }
  sync();

  return {
    node,
    render: sync,
    apply(zeige) {
      if (!zeige) return;
      (zeige.slots || []).forEach((slot) => given.add(Number(slot)));
      ["markiere", "bezug"].forEach((key) => {
        if (Array.isArray(zeige[key])) marked[key] = new Set(zeige[key].map(Number));
      });
      sync();
    },
  };
}

// Venn-Diagramm wie im Training (Teilflächen a = A∩B̄, ab = A∩B, b = Ā∩B, n = Ā∩B̄).
// zeige.markiert ersetzt die markierten Teilflächen ([] = keine).
function createVennVisual(spec) {
  const node = el("div", "cw-plot cw-plot--venn");
  let markiert = parseVennRegionen(spec.markiert || []);

  function render() {
    if (!node.isConnected || !window.Plotly) return;
    const figure = buildVennFigure({
      markiert,
      labelA: spec.label_a || "A",
      labelB: spec.label_b || "B",
      labelX: spec.label_x || "Ω",
      hoehe: 240,
    });
    plotlyRender(node, figure.data, figure.layout);
  }

  return {
    node,
    render,
    apply(zeige) {
      if (Array.isArray(zeige?.markiert)) markiert = parseVennRegionen(zeige.markiert);
      render();
    },
  };
}

function createVisual(spec) {
  if (!spec) return null;
  if (spec.typ === "venn") return createVennVisual(spec);
  if (spec.typ === "vierfelder") return createFourFieldVisual(spec);
  if (spec.typ === "graph") return createGraphVisual(spec);
  if (spec.typ === "baum") return createTreeVisual(spec);
  if (spec.typ === "baum_allgemein") return createGeneralTreeVisual(spec);
  if (spec.typ === "histogramm") return createHistogramVisual(spec);
  if (spec.typ === "zahlenstrahl") return createNumberLineVisual(spec);
  if (spec.typ === "matrix") return createMatrixVisual(spec);
  if (spec.typ === "produkt") return createProductVisual(spec);
  if (spec.typ === "verflechtung") return createFlowVisual(spec);
  if (spec.typ === "liste") return createListVisual(spec);
  return null;
}

/* ───────────────────────── Schritttypen ───────────────────────── */

// Kopfzeile eines Schritts: Kontext normal, nur die eigentliche Frage fett.
// Fett wird der letzte Satz, der auf „?“ endet; ohne Frage der letzte Satz, der mit einer
// Aufforderung beginnt („Bestimme …“, „Gesucht: …“); ein einzelner Satz ganz.
// Satzgrenze: . ? ! vor einem Leerzeichen, : nur vor Großbuchstaben; außerhalb von Formeln
// und Inline-Tags, nicht nach Ziffern oder Einzelbuchstaben („1.“, „z. B.“).
// Unverändert bleiben Zeilen mit abgesetzter Formel und solche, die schon auf </strong> enden.
const AUFFORDERUNG = /^(Addiere|Berechne|Bestimme|Bilde|Entscheide|Ergänze|Finde|Gesucht|Gib|Leite|Lies|Löse|Markiere|Notiere|Ordne|Prüfe|Rechne|Runde|Schätze|Setze|Stelle|Trag|Trage|Vergleiche|Wähle|Zeichne)\b/;

function emphasizeQuestion(html) {
  const src = String(html).trim();
  if (!src || src.includes("$$") || /<\/strong>$/.test(src)) return src;
  const cuts = [0];
  let inMath = false;
  let depth = 0;
  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    if (ch === "<") {
      const end = src.indexOf(">", i);
      if (end < 0) break;
      const tag = src.slice(i, end + 1);
      if (/^<(strong|em|span|b|i)\b/i.test(tag)) depth += 1;
      else if (/^<\/(strong|em|span|b|i)>/i.test(tag)) depth -= 1;
      i = end;
      continue;
    }
    if (ch === "$") {
      inMath = !inMath;
      continue;
    }
    if (inMath || depth > 0 || !".?!:".includes(ch)) continue;
    const rest = src.slice(i + 1);
    if (!/^ +\S/.test(rest)) continue;
    if (ch === ":" && !/^ +[A-ZÄÖÜ]/.test(rest)) continue;
    if (ch === "." && /(^|[\s(])(\d+|[A-Za-zÄÖÜäöüß])$/.test(src.slice(0, i))) continue;
    cuts.push(i + 1);
  }
  cuts.push(src.length);
  const plain = (s) => s.replace(/<[^>]+>/g, "").replace(/\$[^$]*\$/g, "x").trim();
  const segs = [];
  for (let k = 0; k < cuts.length - 1; k += 1) {
    if (src.slice(cuts[k], cuts[k + 1]).trim()) segs.push([cuts[k], cuts[k + 1]]);
  }
  const rev = segs.slice().reverse();
  let pick = rev.find(([a, b]) => /\?[“"«»)]*$/.test(plain(src.slice(a, b))));
  if (!pick) pick = rev.find(([a, b]) => AUFFORDERUNG.test(plain(src.slice(a, b))));
  if (!pick && segs.length === 1) pick = segs[0];
  if (!pick) return src;
  const [a, b] = pick;
  const head = src.slice(0, a).trim();
  const tail = src.slice(b).trim();
  return `${head ? `${head} ` : ""}<strong>${src.slice(a, b).trim()}</strong>${tail ? ` ${tail}` : ""}`;
}

function stepShell(step) {
  const node = el("li", `cw-step cw-step--${step.typ}`);
  const body = el("div", "cw-step__body");
  node.appendChild(body);
  if (step.frage) body.appendChild(el("div", "cw-step__lead", emphasizeQuestion(step.frage)));
  return { node, body };
}

function feedbackNode() {
  const node = el("div", "cw-feedback");
  node.setAttribute("aria-live", "polite");
  node.hidden = true;
  return node;
}

function showFeedback(node, html, tone = "neutral") {
  node.className = `cw-text cw-feedback cw-feedback--${tone}`;
  node.innerHTML = html;
  node.hidden = false;
  typeset(node);
}

// Nach „Prüfen“: Auf schmalen Bildschirmen liegt die Rückmeldung sonst oft unter dem Kartenfuß.
function zeigeRueckmeldung(node) {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  requestAnimationFrame(() => node.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" }));
}

function buildTextStep(step, ctx) {
  const { node, body } = stepShell(step);
  body.appendChild(el("div", "cw-text", step.text || ""));
  queueMicrotask(() => ctx.complete());
  return node;
}

// Aufdecken an Ort und Stelle: Der Inhalt steht von Anfang an im Fluss, verdeckt von einem gestrichelten
// Platzhalter in seiner Größe. Antippen füllt genau diese Stelle, nichts verschiebt sich.
function buildRevealStep(step, ctx) {
  const { node, body } = stepShell(step);
  const box = el("div", "cw-verdeckt");
  box.tabIndex = 0;
  box.setAttribute("role", "button");
  const hinweis = step.knopf || "antippen zum Aufdecken";
  box.setAttribute("aria-label", hinweis);
  const content = el("div", "cw-text cw-step__reveal", step.text || "");
  content.setAttribute("aria-hidden", "true");
  const deckel = el("div", "cw-verdeckt__hinweis");
  deckel.append(el("span", "", hinweis)); // eigener Kasten: sonst wird jede Formel im Text zu einer eigenen Rasterzeile
  box.append(content, deckel);
  let open = false;
  const reveal = () => {
    if (open) return;
    open = true;
    box.classList.add("is-offen");
    box.removeAttribute("role");
    box.removeAttribute("aria-label");
    box.tabIndex = -1;
    content.removeAttribute("aria-hidden");
    ctx.complete();
  };
  box.addEventListener("click", reveal);
  box.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      reveal();
    }
  });
  body.append(box);
  return node;
}

function buildChoiceStep(step, ctx) {
  const { node, body } = stepShell(step);
  const list = el("div", "antworten");
  const feedback = feedbackNode();
  const correctIndex = Number(step.korrekt);
  const options = step.optionen || [];
  const order = step.mischen === false
    ? options.map((_, index) => index)
    : shuffle(options.map((_, index) => index));
  let wrongCount = 0;
  const buttons = order.map((index) => {
    const button = el("button", "antwort");
    button.appendChild(el("span", "antwort__text", options[index]));
    button.type = "button";
    button.addEventListener("click", () => {
      if (index === correctIndex) {
        button.classList.add("antwort--richtig");
        buttons.forEach((b) => {
          if (!b.disabled && b !== button) b.classList.add("antwort--blass");
          b.disabled = true;
        });
        feedback.hidden = true;
        ctx.complete({ attempts: wrongCount + 1, revealed: false });
        return;
      }
      wrongCount += 1;
      button.classList.add("antwort--falsch");
      button.disabled = true;
      showFeedback(feedback, step.hinweis || "Noch nicht – probier eine andere Antwort.", "wrong");
    });
    list.appendChild(button);
    return button;
  });
  body.append(list, feedback);
  return node;
}

// Eingaben wie im Training (Feldbaustein .answer-field-group in feld.css, Bereich .feld-bereich):
// Tinte, Kasten grün/rot, Symbol im Feld je Zustand (offen = Mikrofon, falsch = Auge, fertig = nichts),
// Lösung als Schild am Feld, die eigene Eingabe bleibt stehen. „Prüfen“ (und Enter) prüft alle
// ausgefüllten offenen Felder; ein Versuch zählt nur bei neuem Wert.
const AUGE_SVG = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 8s2.6-5 7-5 7 5 7 5-2.6 5-7 5-7-5-7-5Z"/><circle cx="8" cy="8" r="2"/></svg>';

function buildInputStep(step, ctx) {
  const { node, body } = stepShell(step);
  const fieldsWrap = el("div", step.layout === "zeile" ? "cw-fields cw-fields--zeile feld-bereich" : "cw-fields feld-bereich");
  const feedback = feedbackNode();
  const eingabe = el("div", "cw-eingabe");
  const checkButton = el("button", "knopf", "Prüfen");
  checkButton.type = "button";
  eingabe.append(fieldsWrap, checkButton);

  let attempts = 0;
  let revealedAny = false;
  let finished = false;
  // Lange Lösungen (Geldbeträge) sollen ganz ins Feld passen; alle Felder eines Schritts sind gleich breit.
  const laenge = Math.max(0, ...(step.felder || []).map((field) => String(field.loesung).length));
  if (laenge > 5) fieldsWrap.style.setProperty("--feld-breite", `${54 + laenge * 11}px`);
  const hasNegative = (step.felder || []).some((field) => Number(field.loesung) < 0);

  const fields = (step.felder || []).map((field) => {
    const label = el("label", "cw-field");
    if (field.label) label.appendChild(el("span", "cw-field__label", field.label));
    const group = el("span", "answer-field-group answer-field-group--input");
    group.dataset.feldZustand = "offen";
    const input = el("input", "answer-input");
    input.type = "text";
    input.dataset.answerPart = "";
    // iOS-Ziffernblöcke haben kein Minuszeichen.
    input.inputMode = hasNegative ? "text" : "decimal";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("aria-label", field.aria || field.label || "Antwort");
    const eye = el("button", "feld-auge", AUGE_SVG);
    eye.type = "button";
    eye.title = "Lösung zu diesem Feld zeigen";
    eye.setAttribute("aria-label", "Lösung zu diesem Feld zeigen");
    group.append(input, eye);
    attachSpeechInput(input);
    label.appendChild(group);
    if (field.einheit) label.appendChild(el("span", "cw-field__unit", field.einheit));
    fieldsWrap.appendChild(label);

    const entry = { spec: field, group, input, done: false, lastChecked: "" };
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        checkButton.click();
      }
    });
    input.addEventListener("input", () => {
      if (entry.done) return;
      input.classList.remove("is-incorrect");
      group.dataset.feldZustand = "offen";
    });
    eye.addEventListener("click", (event) => {
      event.preventDefault();
      revealField(entry);
      finishIfDone();
    });
    return entry;
  });

  function lock(field) {
    field.done = true;
    field.input.readOnly = true;
    field.group.dataset.feldZustand = "fertig";
    if (field.spec.zeige) ctx.applyVisual(field.spec.zeige);
  }

  function revealField(field) {
    if (field.done) return;
    revealedAny = true;
    const badge = el("span", "feld-loesung", formatNumber(field.spec.loesung));
    badge.setAttribute("aria-label", `Lösung: ${formatNumber(field.spec.loesung)}`);
    field.group.appendChild(badge);
    lock(field);
  }

  function finishIfDone() {
    if (finished || !fields.every((field) => field.done)) return;
    finished = true;
    feedback.hidden = true;
    // „Prüfen“ hat ausgedient; an seine Stelle rückt der nächste Schritt
    checkButton.remove();
    ctx.complete({ attempts: Math.max(attempts, 1), revealed: revealedAny });
  }

  function check() {
    if (finished) return;
    let anyNew = false;
    let anyWrong = false;
    let keineZahl = false;
    fields.forEach((field) => {
      if (field.done) return;
      const raw = field.input.value.trim();
      const value = parseNumber(raw);
      if (value === null) {
        // „6 ME“ oder Text: rot wie im Training, zählt aber nicht als Versuch
        if (raw) {
          keineZahl = true;
          field.input.classList.add("is-incorrect");
          field.group.dataset.feldZustand = "falsch";
        }
        return;
      }
      if (raw !== field.lastChecked) anyNew = true;
      field.lastChecked = raw;
      const tolerance = Number(field.spec.toleranz ?? 0.0001);
      if (trifftLoesung(raw, value, Number(field.spec.loesung), tolerance)) {
        field.input.classList.add("is-correct");
        lock(field);
      } else {
        anyWrong = true;
        field.input.classList.add("is-incorrect");
        field.group.dataset.feldZustand = "falsch";
      }
    });
    if (anyNew) attempts += 1;
    if (fields.every((field) => field.done)) {
      finishIfDone();
      return;
    }
    if (keineZahl) {
      showFeedback(feedback, "Trag nur die Zahl ein, ohne Einheit oder Text.", "wrong");
    } else if (anyWrong) {
      showFeedback(feedback, step.hinweis || "Noch nicht ganz – schau dir den Ansatz noch einmal an.", "wrong");
    } else if (!anyNew) {
      showFeedback(feedback, "Trag zuerst eine Zahl ein.", "neutral");
    } else {
      feedback.hidden = true;
    }
  }

  checkButton.addEventListener("click", () => {
    check();
    if (!feedback.hidden) zeigeRueckmeldung(feedback);
  });
  body.append(eingabe, feedback);
  if (window.matchMedia?.("(pointer: fine)").matches) {
    queueMicrotask(() => fields[0]?.input.focus({ preventScroll: true }));
  }
  return node;
}

function buildMatchStep(step, ctx) {
  const { node, body } = stepShell(step);
  const pairs = step.paare || [];
  const grid = el("div", "cw-match");
  const leftCol = el("div", "cw-match__col");
  const rightCol = el("div", "cw-match__col");
  grid.append(leftCol, rightCol);
  body.appendChild(el("p", "cw-step__help", step.hilfe || "Tippe eine Karte an und dann das passende Gegenstück."));
  body.appendChild(grid);

  let rightOrder = shuffle(pairs.map((_, index) => index));
  if (pairs.length > 1 && rightOrder.every((value, index) => value === index)) {
    rightOrder = rightOrder.slice(1).concat(rightOrder[0]);
  }

  const selected = { left: null, right: null };
  let matchedCount = 0;
  let wrongCount = 0;

  const makeItem = (html, side, pairIndex) => {
    const button = el("button", "cw-match__item", html);
    button.type = "button";
    button.dataset.side = side;
    button.dataset.pair = String(pairIndex);
    button.addEventListener("click", () => pick(button));
    return button;
  };

  const leftItems = pairs.map((pair, index) => makeItem(pair.links, "left", index));
  const rightItems = rightOrder.map((index) => makeItem(pairs[index].rechts, "right", index));
  if (step.titel_links) leftCol.appendChild(el("span", "cw-match__head", step.titel_links));
  if (step.titel_rechts) rightCol.appendChild(el("span", "cw-match__head", step.titel_rechts));
  leftItems.forEach((item) => leftCol.appendChild(item));
  rightItems.forEach((item) => rightCol.appendChild(item));

  function pick(button) {
    if (button.classList.contains("is-matched")) return;
    const side = button.dataset.side;
    if (selected[side] === button) {
      button.classList.remove("is-selected");
      selected[side] = null;
      return;
    }
    selected[side]?.classList.remove("is-selected");
    selected[side] = button;
    button.classList.add("is-selected");
    if (!selected.left || !selected.right) return;

    const left = selected.left;
    const right = selected.right;
    selected.left = null;
    selected.right = null;
    if (left.dataset.pair === right.dataset.pair) {
      matchedCount += 1;
      [left, right].forEach((item) => {
        item.classList.remove("is-selected");
        item.classList.add("is-matched");
        item.disabled = true;
        item.dataset.badge = String(matchedCount);
      });
      if (matchedCount === pairs.length) ctx.complete({ attempts: wrongCount + 1, revealed: false });
      return;
    }
    wrongCount += 1;
    [left, right].forEach((item) => item.classList.add("is-wrong"));
    setTimeout(() => {
      [left, right].forEach((item) => item.classList.remove("is-wrong", "is-selected"));
    }, 650);
  }

  stapleBeiEnge(grid);
  return node;
}

// Beide Spalten nebeneinander, damit man Paare ohne Scrollen sieht. Passt eine Formel nicht oder wird eine Karte
// sehr hoch, stehen die Spalten untereinander.
function stapleBeiEnge(grid) {
  let breite = 0;
  const messen = () => {
    if (!grid.isConnected || !grid.clientWidth) return;
    grid.classList.remove("cw-match--gestapelt");
    const items = Array.from(grid.querySelectorAll(".cw-match__item"));
    const eng = items.some((item) => item.scrollWidth > item.clientWidth + 1 || item.offsetHeight > 112);
    grid.classList.toggle("cw-match--gestapelt", eng);
  };
  new ResizeObserver(() => {
    if (grid.clientWidth === breite) return;
    breite = grid.clientWidth;
    messen();
  }).observe(grid);
  grid.addEventListener("formeln-gesetzt", messen);
}

function buildMarkStep(step, ctx) {
  const { node, body } = stepShell(step);
  const visual = ctx.visual;
  const feedback = feedbackNode();
  const actions = el("div", "cw-step__actions");
  const checkButton = el("button", "knopf", "Prüfen");
  checkButton.type = "button";
  const counter = el("span", "cw-step__counter", "0 Zeilen markiert");
  actions.append(checkButton, counter);
  body.appendChild(el("p", "cw-step__help", step.hilfe || "Tippe die passenden Zeilen in der Matrix an."));
  body.append(actions, feedback);

  if (!visual || typeof visual.startSelection !== "function") {
    body.appendChild(el("p", "cw-step__help", "Für diesen Schritt fehlt die Matrix."));
    queueMicrotask(() => ctx.complete());
    return node;
  }

  const correct = new Set(step.korrekt || []);
  let attempts = 0;
  const picked = visual.startSelection({
    bereich: step.bereich,
    onChange: (set) => {
      counter.textContent = `${set.size} ${set.size === 1 ? "Zeile" : "Zeilen"} markiert`;
    },
  });

  checkButton.addEventListener("click", () => {
    const isCorrect = picked.size === correct.size && Array.from(picked).every((row) => correct.has(row));
    if (isCorrect) {
      visual.stopSelection();
      visual.apply({ zeilen: Array.from(correct), bereich: step.bereich });
      actions.remove();
      feedback.hidden = true;
      ctx.complete({ attempts: attempts + 1, revealed: false });
      return;
    }
    attempts += 1;
    showFeedback(feedback, step.hinweis || "Noch nicht ganz.", "wrong");
    zeigeRueckmeldung(feedback);
    if (attempts >= 2) {
      visual.stopSelection();
      visual.apply({ zeilen: Array.from(correct), bereich: step.bereich });
      showFeedback(feedback, `${step.hinweis || ""} Die richtigen Zeilen sind jetzt markiert.`, "neutral");
      actions.remove();
      ctx.complete({ attempts, revealed: true });
    }
  });

  return node;
}

const STEP_BUILDERS = {
  text: buildTextStep,
  aufdecken: buildRevealStep,
  auswahl: buildChoiceStep,
  eingabe: buildInputStep,
  zuordnen: buildMatchStep,
  markieren: buildMarkStep,
};

/* ───────────────────────── Seiten & Ablauf ───────────────────────── */

// Auf schmalen Bildschirmen steht eine Liste nicht neben den Schritten. Abgehakte
// Einträge erscheinen deshalb zusätzlich im Schritt (per CSS nur schmal sichtbar).
function buildListEcho(entries) {
  const echo = el("div", "cw-echo");
  entries.forEach((entry) => {
    const row = el("span", entry.ohneHaken ? "cw-echo__row cw-echo__row--ohne-haken" : "cw-echo__row");
    if (!entry.ohneHaken) row.appendChild(el("span", "cw-echo__check"));
    const content = el("span", "cw-echo__content");
    content.appendChild(el("span", "cw-echo__text", entry.text || ""));
    if (entry.gleichung) content.appendChild(el("span", "cw-echo__eq", entry.gleichung));
    row.appendChild(content);
    echo.appendChild(row);
  });
  return echo;
}

function buildPage(card, pageIndex, { onComplete, onStepResult }) {
  const phase = PHASES.find((entry) => entry.key === card.phase) || PHASES[0];
  const page = el("section", `cw-page cw-page--${phase.key}`);
  page.dataset.index = String(pageIndex);

  // Der Titel steht im Kartenkopf (renderPlayer hängt ihn ein) und wechselt mit der Seite
  const titel = el("h2", "check-card__stand cw-titel", card.titel || "");
  titel.hidden = true;

  // Links Einleitung und Bild (bleiben stehen), rechts die Schritte; schmal alles untereinander
  const visual = createVisual(card.visual);
  const isList = visual?.kind === "liste";
  const links = el("div", "cw-page__links");
  if (card.text) links.appendChild(el("div", "cw-text cw-page__intro", card.text));
  if (visual) {
    const visualCol = el("div", "cw-page__visual");
    visualCol.appendChild(visual.node);
    links.appendChild(visualCol);
  }
  const rechts = el("div", "cw-page__rechts");
  const steps = el("ol", "cw-steps");
  rechts.appendChild(steps);
  if (links.childElementCount) page.appendChild(links);
  page.appendChild(rechts);
  if (links.childElementCount) haltDieLinkeSpalte(page, links);

  const stepSpecs = card.schritte || [];
  let current = 0;
  let complete = false;

  const applyVisual = (zeige) => visual?.apply(zeige);

  function renderNextStep() {
    if (current >= stepSpecs.length) {
      complete = true;
      onComplete();
      return;
    }
    const spec = stepSpecs[current];
    const builder = STEP_BUILDERS[spec.typ] || buildTextStep;
    let done = false;
    const ctx = {
      visual,
      applyVisual,
      // Bewertete Schritte übergeben { attempts, revealed }; Text- und Aufdeck-Schritte nichts.
      complete: (result = null) => {
        if (done) return;
        done = true;
        if (result) {
          onStepResult?.({
            key: `p${pageIndex}:s${current}`,
            typ: spec.typ,
            attempts: result.attempts,
            revealed: Boolean(result.revealed),
          });
        }
        stepNode.classList.add("is-done");
        const marked = spec.zeige ? applyVisual(spec.zeige) : null;
        if (isList && Array.isArray(marked) && marked.length) {
          const echo = buildListEcho(marked);
          stepNode.querySelector(".cw-step__body").appendChild(echo);
          typeset(echo);
        }
        const finishStep = () => {
          current += 1;
          renderNextStep();
        };
        if (spec.danach) {
          const after = el("div", "cw-text cw-after", spec.danach);
          stepNode.querySelector(".cw-step__body").appendChild(after);
          typeset(after).then(() => {
            finishStep();
            // Nur nach „Prüfen“, nicht nach Aufdecken oder Auswählen
            if (spec.typ === "eingabe" || spec.typ === "markieren") zeigeRueckmeldung(after);
          });
          return;
        }
        finishStep();
      },
    };
    const stepNode = builder(spec, ctx);
    steps.querySelectorAll(".cw-step.is-active").forEach((node) => node.classList.remove("is-active"));
    stepNode.classList.add("is-active");
    steps.appendChild(stepNode);
    // vorher: Bildänderung, sobald der Schritt erscheint (zeige: sobald er erledigt ist)
    if (spec.vorher) applyVisual(spec.vorher);
    typeset(stepNode).then(() => stepNode.querySelector(".cw-match")?.dispatchEvent(new Event("formeln-gesetzt")));
  }

  let started = false;
  return {
    node: page,
    titel,
    ende: rechts,
    phase: phase.key,
    isComplete: () => complete,
    show() {
      page.hidden = false;
      titel.hidden = false;
      if (!started) {
        started = true;
        // Bis die Formeln gesetzt sind, bleibt der Text unsichtbar: kein Aufblitzen von LaTeX
        [page, titel].forEach((node) => node.classList.add("cw-setzt-formeln"));
        Promise.all([typeset(page), typeset(titel)]).then(() => {
          [page, titel].forEach((node) => node.classList.remove("cw-setzt-formeln"));
          visual?.render();
          renderNextStep();
        });
      } else {
        visual?.render();
      }
    },
    hide() {
      page.hidden = true;
      titel.hidden = true;
    },
  };
}

// Phasen im Kartenkopf: erledigt, aktiv, offen; die Unterstreichung der aktiven Phase zeigt den Anteil ihrer Karten.
function renderPhaseBar(verlaufNode, pages, activeIndex) {
  const activePhaseIndex = PHASES.findIndex((p) => p.key === pages[activeIndex]?.phase);
  const phasen = [];
  PHASES.forEach((phase, phaseIndex) => {
    const pageIndexes = pages.map((page, index) => (page.phase === phase.key ? index : -1)).filter((i) => i >= 0);
    if (!pageIndexes.length) return;
    const status = phaseIndex < activePhaseIndex ? "erledigt" : phaseIndex === activePhaseIndex ? "aktiv" : "offen";
    const anteil = status === "aktiv" ? (pageIndexes.indexOf(activeIndex) + 1) / pageIndexes.length : 1;
    phasen.push({ label: phase.label, status, anteil });
  });
  renderKopfPhasen(verlaufNode, phasen);
}

function buildFinish(data) {
  const finish = el("div", "cw-finish");
  finish.appendChild(el("strong", "cw-finish__titel", "Das Wichtigste"));
  finish.appendChild(el("div", "cw-text", data.abschluss || "<p>Weiter geht es mit echten Trainingsaufgaben.</p>"));
  return finish;
}

// Abschluss: Nach der letzten Karte wird der Hauptknopf zu „Zum Abschluss“ (ui/modul-abschluss.js).
function renderPlayer(root, data, { lernbereich = "", check = null, contextKey = "free" } = {}) {
  root.innerHTML = "";
  root.classList.add("cw-player");

  const card = el("article", "check-card check-card--warmup");
  const phases = createKopfVerlauf("Ablauf");
  const body = el("div", "check-card__body");

  // Navigation als Fußzeile der Karte (nicht darunter): mehr Höhe, gleiches Kartenmaß wie die anderen Module
  const nav = el("nav", "check-card__fuss");
  nav.setAttribute("aria-label", "Warm-Up-Navigation");
  const backButton = el("button", "knopf knopf--still", "<span aria-hidden=\"true\">←</span> Zurück");
  backButton.type = "button";
  const nextButton = el("button", "knopf knopf--haupt", "Weiter <span aria-hidden=\"true\">→</span>");
  nextButton.type = "button";
  nav.append(backButton, el("span", "cw-scroll-hint"), nextButton);
  const header = el("div", "check-card__header");
  // Rechts im Kopf wie in den anderen Modulen: Phasen und Warm-Up-Quote (nur mit Konto)
  const rateBadge = el("span", "check-card__rate-badge", "–");
  rateBadge.setAttribute("aria-label", "Warm-Up-Quote");
  const headerActions = el("div", "check-card__header-actions");
  headerActions.append(phases, rateBadge);
  header.appendChild(headerActions);
  const setRate = (rate) => {
    if (rate === null || rate === undefined || !Number.isFinite(Number(rate))) return;
    rateBadge.textContent = `${Math.round(Number(rate))}\u00a0%`;
    rateBadge.dataset.hasRate = "true";
  };
  getUserWarmupProficiency().then((res) => {
    if (res.ok) setRate(extractWarmupProficiencyRate(res.data, data.check_id));
  });
  card.append(header, body, nav);
  root.append(card);

  let active = 0;
  const cards = data.karten || [];
  const stepResults = [];
  let recorded = null;

  // Speichert den Durchgang einmal und liefert das Ergebnis für den Abschluss: Quote dieses Durchgangs
  // (lokal nach der Server-Formel, auch ohne Konto) und mit Konto die Warm-Up-Quote vorher/nachher.
  function recordCompletion() {
    if (recorded) return recorded;
    const summary = {
      gradedCount: stepResults.length,
      firstTryCount: stepResults.filter((step) => !step.revealed && step.attempts === 1).length,
      revealedCount: stepResults.filter((step) => step.revealed).length,
    };
    const lauf = lokalerScore([stepResults.map((step) => ({ attempts: step.attempts, correct: !step.revealed, revealed: step.revealed }))]);
    recorded = (async () => {
      const before = await getUserWarmupProficiency();
      await recordUserActivity({
        activityType: "warmup",
        lernbereichSlug: lernbereich,
        checkId: data.check_id,
        contextKey,
        details: { steps: stepResults, ...summary },
      });
      const after = before.ok ? await getUserWarmupProficiency() : before;
      if (after.ok) setRate(extractWarmupProficiencyRate(after.data, data.check_id));
      const text = summary.gradedCount ? "" : "Alle Karten durchgearbeitet.";
      return {
        lauf,
        text,
        vorher: before.ok ? extractWarmupProficiencyRate(before.data, data.check_id) : null,
        nachher: after.ok ? extractWarmupProficiencyRate(after.data, data.check_id) : null,
      };
    })();
    return recorded;
  }

  async function zeigeAbschluss() {
    const ergebnis = await recordCompletion();
    zeigeModulAbschluss(card, {
      modul: "warmup",
      check: check || { check_id: data.check_id, Nummer: data.nummer },
      ergebnis,
      onWiederholen: () => renderPlayer(root, data, { lernbereich, check, contextKey }),
    });
  }

  const pages = cards.map((entry, index) =>
    buildPage(entry, index, {
      onStepResult: ({ key, ...result }) => {
        stepResults.push(result);
        if (!result.revealed && data.check_id) {
          void awardXp({
            activityType: "warmup",
            lernbereichSlug: lernbereich,
            checkId: data.check_id,
            units: [{ key, attempts: result.attempts }],
          });
        }
      },
      onComplete: () => {
        if (index === cards.length - 1) {
          recordCompletion();
          const finish = buildFinish(data);
          pages[index].ende.appendChild(finish);
          typeset(finish);
        }
        if (index === active) syncNav();
      },
    })
  );
  pages.forEach((page) => {
    page.hide();
    header.insertBefore(page.titel, headerActions);
    body.appendChild(page.node);
  });
  attachScrollHint(body, nav);

  function syncNav() {
    const isLast = active === pages.length - 1;
    backButton.disabled = active === 0;
    const complete = Boolean(pages[active]?.isComplete());
    // Letzte Karte: Der Knopf heißt von Anfang an „Zum Abschluss“ (inaktiv, damit der Fuß seine Höhe behält);
    // ist die Karte fertig, tritt der aktive Abschlussknopf an seine Stelle.
    nextButton.innerHTML = `${isLast ? "Zum Abschluss" : "Weiter"} <span aria-hidden="true">→</span>`;
    abschlussKnopf(card, { bereit: isLast && complete, haupt: nextButton, onClick: () => void zeigeAbschluss() });
    nextButton.disabled = !complete;
    renderPhaseBar(phases, pages, active);
  }

  function goTo(index) {
    if (index < 0 || index >= pages.length) return;
    pages[active]?.hide();
    active = index;
    body.scrollTop = 0;
    pages[active].show();
    syncNav();
  }

  backButton.addEventListener("click", () => goTo(active - 1));
  nextButton.addEventListener("click", () => goTo(active + 1));

  pages[0]?.show();
  syncNav();
}

/* ───────────────────────── Modul: Auswahl pro Lernbereich ───────────────────────── */

function anchorIdFor(entry) {
  return `check-${entry.nummer}`;
}

// Ergänzt die Warm-Up-Daten um die Felder aus checks.json (nicht doppelt gepflegt).
function mergeWithChecks(rawData, checks) {
  const byId = new Map(checks.map((check) => [String(check?.check_id || ""), check]));
  const entries = Object.values(rawData && typeof rawData === "object" ? rawData : {});
  return entries
    .map((entry) => {
      const check = byId.get(String(entry?.check_id || ""));
      if (!check) return null;
      const nummer = Number(check.Nummer);
      return {
        ...entry,
        nummer,
        titel: String(check.Schlagwort || "").trim(),
        kompetenz: String(check["Ich kann"] || "").trim(),
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.nummer - b.nummer);
}

// Warm-Up-Daten eines Lernbereichs (Stub lernbereiche/<gebiet>/<lb>/warmup-data.json, Layout warmup-data).
const warmupDataCache = new Map();

export function loadWarmupData(gebiet, lernbereich) {
  const url = `/lernbereiche/${gebiet}/${lernbereich}/warmup-data.json`;
  if (!warmupDataCache.has(url)) {
    warmupDataCache.set(url, fetch(url).then((response) => (response.ok ? response.json() : {})).catch(() => ({})));
  }
  return warmupDataCache.get(url);
}

export async function initWarmupModule({ root, lernbereich, preferredCheckId = "" } = {}) {
  if (!root) return;

  let checks = [];
  try {
    checks = await getChecksByLernbereich(lernbereich);
  } catch (error) {
    root.innerHTML = `<p class="module-status">${error.message}</p>`;
    return;
  }
  const rawData = checks.length ? await loadWarmupData(checks[0].Gebiet, lernbereich) : {};

  const entries = mergeWithChecks(rawData, checks);
  if (!entries.length) {
    root.innerHTML = "<p class=\"module-status\">Für diesen Lernbereich gibt es noch kein Warm-Up.</p>";
    return;
  }

  // Ein Check zur Zeit (ui/check-stage.js); jedes Warm-Up wird beim ersten Aufruf aufgebaut und behält
  // beim Wechseln seinen Stand.
  const entryById = new Map(entries.map((entry) => [entry.check_id, entry]));
  const sections = entries.map((entry) => {
    const section = el("section", "check-viewport-item check-viewport-item--scroll-card");
    section.id = anchorIdFor(entry);
    section.dataset.checkId = entry.check_id;
    return section;
  });
  root.replaceChildren(...sections);
  initCheckStage({
    root,
    sections,
    checks,
    preferredCheckId: String(preferredCheckId || "").trim(),
    onChange: (checkId) => {
      const section = sections.find((node) => node.dataset.checkId === checkId);
      if (!section || section.firstChild) return;
      const host = el("div", "cw-root");
      section.appendChild(host);
      const check = checks.find((entry) => String(entry.check_id) === checkId) || null;
      renderPlayer(host, entryById.get(checkId), { lernbereich, check });
    },
  });
}
