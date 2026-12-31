// Werkzeugleiste (_includes/tool-rail.html) und Werkzeug-Spalte (_includes/calculator.html).
// Abgrenzung: Notizen sind dauerhafter eigener Text zum Check (gespeichert); der Stift (pen-overlay.js) ist eine
// flüchtige Markierung auf dem Seiteninhalt und wirkt nie in Leiste oder Spalte.
// Oben die Werkzeuge zum sichtbaren Check (Tipps, Beispiel, KI, Notizen), darunter die allgemeinen (Rechner, Blatt;
// Stift und Vollbild steuern pen-overlay.js bzw. theme-script). Alle außer Stift und Vollbild öffnen die Spalte
// neben der Leiste; erneuter Klick schließt sie. Unter 1000 px steht die Leiste unten, unter 500 px im Menü „⋮“, dort ohne Blatt.
// Blatt: kariert, ohne Check-Bezug, nur zum Schreiben mit dem Stift; nichts wird gespeichert, die Striche
// bleiben bis zum Neuladen der Seite (das Blatt bleibt im DOM, pen-overlay.js zeichnet in der Spalte).
//
// Kein Werkzeug ist gesperrt, auch nicht in Test und Recall: Ob man hineinschaut, entscheidet man selbst. Was es auf
// einer Seite nicht gibt, fehlt in der Leiste (KI-Lernpartner nur in Training und Feynman, tool-rail.html). Seinen
// Auftrag meldet die sichtbare Karte (registerKiPrompt). Der sichtbare Check kommt aus der Bühne (ui/check-stage.js),
// im Skript aus dem gelesenen Abschnitt (skript-heading-nav.js), jeweils als Ereignis „check-stage:change“.
// Öffnen/Andocken der Spalte: assets/js/calculator/dock.js (window.toggleCalculatorOverlay).

import { fetchBeispielHtml } from "../beispiel-loader.js?v=20261127-venn";
import { initSkriptVisuals, refreshSkriptTables } from "../skript-visuals.js?v=20270102-kurven";
import { loadNote, NOTE_MAX_LENGTH, saveNote } from "./notes-store.js?v=20261221-blatt";

const CHECK_TOOLS = new Set(["tipps", "beispiel", "ki", "notizen"]);
const TOOL_LABELS = { tipps: "Tipps", beispiel: "Beispiel", ki: "KI-Lernpartner", notizen: "Meine Notizen", rechner: "Rechner", blatt: "Blatt" };
// Schmal fehlt der Platz für ein Blatt zum Schreiben
const SCHMAL = window.matchMedia("(max-width: 499.98px)");
const BEISPIEL_CACHE = new Map();
const kiPrompts = new Map();

const moduleKey = document.body?.dataset?.moduleKey || "";
let currentCheck = null;
let activeTool = null;
let pendingOpen = false;
let renderToken = 0;

const $ = (id) => document.getElementById(id);
const overlayNode = () => $("calculator-overlay");
const isOpen = () => Boolean(overlayNode()?.classList.contains("open"));

/* ───────────────────────── Tipps ───────────────────────── */

function normalizeTipp(raw) {
  if (raw && typeof raw === "object") {
    return {
      cue: typeof raw.cue === "string" ? raw.cue.trim() : "",
      response: typeof raw.response === "string" ? raw.response.trim() : "",
    };
  }
  return { cue: "", response: typeof raw === "string" ? raw.trim() : "" };
}

function getTipps(check) {
  return Array.isArray(check?.Tipps) ? check.Tipps.map(normalizeTipp).filter((tipp) => tipp.response) : [];
}

function buildTippsList(check) {
  const tipps = getTipps(check);
  if (!tipps.length) return null;
  const list = document.createElement("ul");
  list.className = "tool-tipps";
  tipps.forEach((tipp) => {
    const item = document.createElement("li");
    if (tipp.cue) {
      const cue = document.createElement("b");
      cue.textContent = tipp.cue;
      item.appendChild(cue);
    }
    const response = document.createElement("span");
    response.textContent = tipp.response;
    item.appendChild(response);
    list.appendChild(item);
  });
  return list;
}

/* ───────────────────────── Zustand der Leiste ───────────────────────── */

function checkId(check) {
  return String(check?.check_id || "");
}

const isAllowed = (tool) => tool !== "blatt" || !SCHMAL.matches;

function sync() {
  const open = isOpen();
  document.querySelectorAll("#toolRail [data-tool]").forEach((button) => {
    button.setAttribute("aria-pressed", open && activeTool === button.dataset.tool ? "true" : "false");
  });
}

/* ───────────────────────── Spalte ───────────────────────── */

async function typeset(node) {
  try {
    await window.MathJax?.typesetPromise?.([node]);
  } catch {
    // Formeln bleiben dann als Quelltext sichtbar.
  }
}

// Nur das Werkzeug: der Check steht schon im Modulkopf. Das Skript zeigt alle Checks, dort steht er dabei.
function setTitle(tool) {
  const title = $("toolRefTitle");
  const zusatz = moduleKey === "skript" && CHECK_TOOLS.has(tool) && currentCheck ? ` zu Check ${currentCheck.Nummer}` : "";
  if (title) title.textContent = `${TOOL_LABELS[tool] || ""}${zusatz}`;
}

function renderKi(body, token) {
  const entry = kiPrompts.get(checkId(currentCheck));
  const wrap = document.createElement("div");
  wrap.className = "tool-ki";
  const intro = document.createElement("p");
  intro.textContent = entry?.intro || "";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "knopf knopf--haupt";
  button.textContent = "Auftrag kopieren";
  const status = document.createElement("p");
  status.className = "tool-ki__status";
  status.setAttribute("role", "status");
  const hint = document.createElement("p");
  hint.className = "tool-ki__status";
  hint.textContent = "Dann in einen KI-Chat einfügen (z. B. Gemini oder ChatGPT).";
  button.addEventListener("click", async () => {
    if (!entry) return;
    button.disabled = true;
    status.textContent = "Wird erstellt …";
    try {
      const text = await entry.build();
      await navigator.clipboard.writeText(text);
      if (token === renderToken) status.textContent = "Kopiert.";
    } catch {
      if (token === renderToken) status.textContent = "Kopieren hat nicht geklappt.";
    } finally {
      button.disabled = false;
    }
  });
  wrap.append(intro, button, hint, status);
  body.appendChild(wrap);
}

// Notizen: Text je Check, gespeichert im Browser und mit Konto im Konto (notes-store.js).
// flushNote speichert einen noch offenen Stand sofort (vor Check- oder Werkzeugwechsel, beim Schließen).
let flushNote = () => {};

function renderNotes(body, token) {
  const id = checkId(currentCheck);
  const wrap = document.createElement("div");
  wrap.className = "tool-notes";
  const area = document.createElement("textarea");
  area.className = "tool-notes__input";
  area.maxLength = NOTE_MAX_LENGTH;
  area.placeholder = "Eigene Merksätze, typische Fehler, Fragen an die Lehrkraft …";
  area.setAttribute("aria-label", "Meine Notizen zum Check");
  area.disabled = true;
  const status = document.createElement("p");
  status.className = "tool-notes__status";
  status.setAttribute("role", "status");
  status.textContent = "Wird geladen …";
  wrap.append(area, status);
  body.appendChild(wrap);

  let account = false;
  let timer = 0;
  let dirty = false;
  const where = () => (account ? "in deinem Konto" : "nur in diesem Browser");
  const save = async () => {
    window.clearTimeout(timer);
    if (!dirty) return;
    dirty = false;
    const result = await saveNote(id, area.value);
    account = result.account;
    if (token === renderToken) {
      status.textContent = result.ok ? `Gespeichert ${where()}.` : "Speichern im Konto fehlgeschlagen, im Browser gesichert.";
    }
  };
  flushNote = () => void save();
  area.addEventListener("input", () => {
    dirty = true;
    status.textContent = "…";
    window.clearTimeout(timer);
    timer = window.setTimeout(save, 700);
  });
  area.addEventListener("blur", () => void save());

  void loadNote(id).then((note) => {
    if (token !== renderToken) return;
    account = note.account;
    area.value = note.body;
    area.disabled = false;
    status.textContent = account
      ? "Wird in deinem Konto gespeichert."
      : "Wird nur in diesem Browser gespeichert. Mit Konto auch geräteübergreifend.";
  });
}

async function renderReference(tool) {
  const body = $("toolRefBody");
  if (!body) return;
  flushNote();
  flushNote = () => {};
  const token = ++renderToken;
  setTitle(tool);
  body.replaceChildren();
  body.scrollTop = 0;
  if (!currentCheck) {
    body.innerHTML = '<p class="module-status">Kein Check ausgewählt.</p>';
    return;
  }
  if (tool === "ki") {
    renderKi(body, token);
    return;
  }
  if (tool === "notizen") {
    renderNotes(body, token);
    return;
  }
  if (tool === "tipps") {
    const list = buildTippsList(currentCheck);
    if (list) body.appendChild(list);
    else body.innerHTML = '<p class="module-status">Für diesen Check gibt es noch keine Tipps.</p>';
    await typeset(body);
    return;
  }
  body.innerHTML = '<p class="module-status">Das Beispiel wird geladen …</p>';
  let html = "";
  try {
    html = await fetchBeispielHtml(currentCheck, BEISPIEL_CACHE);
  } catch {
    html = "";
  }
  if (token !== renderToken) return;
  if (!String(html).trim()) {
    body.innerHTML = '<p class="module-status">Für diesen Check gibt es noch kein Beispiel.</p>';
    return;
  }
  body.innerHTML = html;
  initSkriptVisuals(body);
  await typeset(body);
  refreshSkriptTables(body);
}

function showTool(tool) {
  const overlay = overlayNode();
  const container = overlay?.querySelector(".calculator-container");
  const ref = $("toolRef");
  if (!overlay || !container || !ref) return;
  if (tool !== activeTool) flushNote();
  activeTool = tool;
  const blatt = tool === "blatt";
  container.hidden = tool !== "rechner";
  ref.hidden = tool === "rechner";
  if ($("toolRefBody")) $("toolRefBody").hidden = blatt;
  if ($("toolRefBlatt")) $("toolRefBlatt").hidden = !blatt;
  if ($("toolRefLeeren")) $("toolRefLeeren").hidden = !blatt;
  if (blatt) {
    setTitle(tool);
    window.dispatchEvent(new CustomEvent("pen:blatt"));
  } else if (tool !== "rechner") {
    void renderReference(tool);
  }
  sync();
}

function closeColumn() {
  flushNote();
  window.toggleCalculatorOverlay?.(false);
}

// Werkzeug wählen: öffnet die Spalte darauf, schließt sie beim erneuten Klick auf das offene Werkzeug.
export function selectTool(tool) {
  if (!isAllowed(tool) || typeof window.toggleCalculatorOverlay !== "function") return;
  if (isOpen() && activeTool === tool) {
    closeColumn();
    return;
  }
  showTool(tool);
  if (!isOpen()) pendingOpen = true;
  // Nur der Rechner bleibt über den Seitenwechsel offen
  window.toggleCalculatorOverlay(true, { merken: tool === "rechner" });
}

/* ───────────────────────── Schnittstelle für Module ───────────────────────── */

// Sichtbarer Check (über check-stage:change).
function setToolCheck(check) {
  const changed = checkId(check) !== checkId(currentCheck);
  currentCheck = check || null;
  if (isOpen() && activeTool && CHECK_TOOLS.has(activeTool)) {
    if (changed) void renderReference(activeTool);
  }
  sync();
}

// Karte meldet einen KI-Auftrag für ihren Check (build liefert den Prompt-Text, intro erklärt ihn).
export function registerKiPrompt(id, { build, intro = "" } = {}) {
  if (!id || typeof build !== "function") return;
  kiPrompts.set(String(id), { build, intro });
  // Neue Aufgabe bei offener Spalte: Der Knopf muss den neuen Auftrag kopieren
  if (isOpen() && activeTool === "ki" && String(id) === checkId(currentCheck)) void renderReference("ki");
}

/* ───────────────────────── Verdrahtung ───────────────────────── */

function bind() {
  document.querySelectorAll("#toolRail [data-tool]").forEach((button) => {
    button.addEventListener("click", () => selectTool(button.dataset.tool));
  });
  $("toolRefClose")?.addEventListener("click", closeColumn);
  $("toolRefLeeren")?.addEventListener("click", () => {
    window.dispatchEvent(new CustomEvent("pen:leeren", { detail: { root: $("toolRefBlatt") } }));
  });
  // Fenster wird schmal, während das Blatt offen ist: schließen
  SCHMAL.addEventListener("change", () => {
    if (SCHMAL.matches && isOpen() && activeTool === "blatt") closeColumn();
    sync();
  });

  window.addEventListener("calculator:visibility", (event) => {
    if (event.detail?.open) {
      // Ohne Auswahl über die Leiste geöffnet (z. B. gespeicherter Zustand): Rechner
      if (!pendingOpen) {
        showTool("rechner");
      }
    } else {
      flushNote();
      activeTool = null;
    }
    pendingOpen = false;
    sync();
  });

  window.addEventListener("check-stage:change", (event) => {
    if (event.detail?.check) setToolCheck(event.detail.check);
  });

  // Beim Laden schon offen (gespeicherter Zustand aus dock.js): als Rechner führen
  if (isOpen()) {
    showTool("rechner");
  }
  sync();
}

if ($("toolRail")) {
  bind();
  window.addEventListener("pagehide", () => flushNote());
}
