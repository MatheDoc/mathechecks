// Feynman: Erklären statt rechnen. Zwei Aktivitäten je Check in derselben Karte (docs/plattform/quoten.md, „Feynman-Quote“):
//   behauptung (Einstieg): zwei falsche Behauptungen, je ein Erklärfeld; Daten aus _data/behauptungen/ (behauptungen-data.json).
//   weg (anspruchsvoller): den Lösungsweg einer Trainingsaufgabe erklären; die Sammlung wird erst beim Wechsel geladen.
// Beide nutzen dieselben Felder, dieselbe KI-Auswertung und dieselbe Quote; jede behält ihren Zustand beim Wechsel.
import { getChecksByLernbereich } from "../data/checks-repo.js?v=20261221-blatt";
import { getAufgabenSammlung } from "../data/sammlungen-repo.js?v=20260614-expression-curves-b";
import { recordUserActivity, getUserFeynmanProficiency, extractFeynmanProficiencyRate, extractCheckLastTaskScore } from "../platform/progress-client.js?v=20261221-blatt";
import { createRunXpTracker } from "../platform/xp-awards.js?v=20261221-blatt";
import { getSupabaseClient, getSupabaseRuntimeConfig } from "../platform/supabase-client.js?v=20261221-blatt";
import { answerToSolution, matrixHinweis, replaceAnswerPlaceholders } from "../../../../aufgaben/runtime/answers.js?v=20261226-feynman";
import { alsFormelreihe, haltDieLinkeSpalte } from "../../../../aufgaben/runtime/task-render.js?v=20261226-feynman";
import { renderVisual } from "../../../../aufgaben/runtime/task-visuals.js?v=20261223-tabellen";
import { fetchBeispielHtml as fetchSharedBeispielHtml } from "./beispiel-loader.js?v=20261127-venn";
import { updateRateBadge, renderRateBadgeMarkup } from "./ui/check-meta.js?v=20261213-quote";
import { createAufgabenwahl } from "./ui/aufgabenwahl.js?v=20261226-aufgabe";
import { isAiEvaluationBlocked, renderAiEvaluationGateMarkup, resolveAiEvaluationAccess } from "./ui/ai-eval-gate.js?v=20261226-recall";
import { initCheckStage } from "./ui/check-stage.js?v=20261226-rahmen";
import { enhanceSpeechInputs, stopActiveSpeechInput } from "./ui/speech-input.js?v=20261212-spalten";
import { abschlussKnopf, zeigeModulAbschluss } from "./ui/modul-abschluss.js?v=20261225-behauptung";
import { registerKiPrompt } from "./ui/tool-panel.js?v=20261226-feynman";
import { vennKontext } from "../visuals/venn.js?v=20261223-tabellen";
import { baumKontext, treeChoiceKontext } from "../visuals/baumdiagramm.js?v=20261214-baum9";

const FY_BEISPIEL_CACHE = new Map();
const FY_STATE_PREFIX = "feynman-state-v1";
const TAB_SCOPE_SESSION_KEY = "mathechecks.tabScope.v1";
const FEYNMAN_EVALUATION_TIMEOUT_MS = 75000;
const FEYNMAN_SCORE_THRESHOLDS = { good: 0.8, partial: 0.5 };
const FEYNMAN_IMPROVEMENT_WEIGHT = 0.5;

function getTabScopeId() {
  try {
    let scope = window.sessionStorage.getItem(TAB_SCOPE_SESSION_KEY);
    if (!scope) {
      const randomPart = Math.random().toString(36).slice(2, 10);
      scope = `tab-${Date.now().toString(36)}-${randomPart}`;
      window.sessionStorage.setItem(TAB_SCOPE_SESSION_KEY, scope);
    }
    return scope;
  } catch {
    return "tab-fallback";
  }
}

function getStateKey(lernbereich) {
  return `${FY_STATE_PREFIX}::${getTabScopeId()}::${lernbereich || "unknown"}`;
}

function loadFeynmanState(lernbereich) {
  try {
    const raw = window.localStorage.getItem(getStateKey(lernbereich));
    if (!raw) {
      return { selectedCheckId: null };
    }
    const parsed = JSON.parse(raw);
    return {
      selectedCheckId:
        parsed && typeof parsed.selectedCheckId === "string" ? parsed.selectedCheckId : null,
    };
  } catch {
    return { selectedCheckId: null };
  }
}

function saveFeynmanState(lernbereich, state) {
  try {
    window.localStorage.setItem(getStateKey(lernbereich), JSON.stringify(state));
  } catch {
    // Ignore storage errors.
  }
}

async function renderMath(targetNode, retries = 4) {
  if (!targetNode) return;

  const mathJax = window.MathJax;
  if (mathJax && typeof mathJax.typesetPromise === "function") {
    try {
      await mathJax.typesetPromise([targetNode]);
    } catch {
      // Keep UI responsive even if MathJax fails.
    }
    return;
  }

  if (retries <= 0) return;
  await new Promise((resolve) => setTimeout(resolve, 120));
  await renderMath(targetNode, retries - 1);
}

function resizePlotlyInNode(targetNode, retries = 4) {
  if (!targetNode || !window.Plotly?.Plots?.resize) return;

  const plots = Array.from(targetNode.querySelectorAll(".js-plotly-plot"));
  plots.forEach((plotNode) => {
    try {
      window.Plotly.Plots.resize(plotNode);
    } catch {
      // Retry while layout settles after stage visibility changes.
    }
  });

  if (retries <= 0) return;
  window.setTimeout(() => {
    resizePlotlyInNode(targetNode, retries - 1);
  }, 120);
}

function getCheckId(check) {
  if (typeof check.check_id === "string" && check.check_id.trim()) {
    return check.check_id;
  }

  const gebiet = check.Gebiet || "gebiet";
  const lernbereich = check.Lernbereich || "lernbereich";
  const nummer = String(Number(check.Nummer) || 0).padStart(2, "0");
  return `${gebiet}__${lernbereich}__${nummer}`;
}

function toDomIdFragment(value) {
  return String(value || "")
    .toLowerCase()
    .replaceAll(/[^a-z0-9_-]+/g, "-")
    .replaceAll(/^-+|-+$/g, "");
}

function getCheckCardAnchorId(checkId) {
  return `fy-check-${toDomIdFragment(checkId) || "item"}`;
}

function renderInfo(root, text) {
  root.innerHTML = `<p class="module-status">${text}</p>`;
  void renderMath(root);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function pickRandomTaskIndex(totalCount) {
  const count = Math.max(0, Number(totalCount) || 0);
  if (count <= 1) return 0;
  return Math.floor(Math.random() * count);
}

// Behauptungen des Lernbereichs je check_id (Stub behauptungen-data.json, Layout behauptungen-data).
async function loadBehauptungen(check) {
  try {
    const response = await fetch(`/lernbereiche/${check.Gebiet}/${check.Lernbereich}/behauptungen-data.json`);
    const data = response.ok ? await response.json() : [];
    return new Map((Array.isArray(data) ? data : []).map((eintrag) => [
      String(eintrag?.check_id || ""),
      (Array.isArray(eintrag?.behauptungen) ? eintrag.behauptungen : []).filter((b) => b?.behauptung && b?.erklaerung),
    ]));
  } catch {
    return new Map();
  }
}

async function buildFeynmanCardEntries(checks) {
  const behauptungen = await loadBehauptungen(checks[0]);
  return Promise.all(checks.map(async (check) => {
    const entry = { check, behauptungen: behauptungen.get(getCheckId(check)) || [], task: null, taskIndex: 0, totalTasks: 0, scorableTasks: [], error: "" };
    entry.variante = entry.behauptungen.length ? "behauptung" : "weg";
    if (entry.variante === "weg") await ladeAufgabe(entry);
    return entry;
  }));
}

// Zufällige Aufgabe der Sammlung für „Lösungsweg erklären“
async function ladeAufgabe(entry) {
  const { check } = entry;
  entry.error = "";
  try {
    const sammlung = await getAufgabenSammlung(check.Sammlung, {
      gebiet: check.Gebiet,
      lernbereich: check.Lernbereich,
    });
    const aufgaben = Array.isArray(sammlung) ? sammlung : [];
    entry.totalTasks = aufgaben.length;
    entry.scorableTasks = aufgaben
      .map((task, index) => ({ task, index }))
      .filter(({ task }) => getFeynmanScorableItems(task).length > 0);
    const selected = entry.scorableTasks.length > 0
      ? entry.scorableTasks[pickRandomTaskIndex(entry.scorableTasks.length)]
      : { task: aufgaben[0] || null, index: 0 };
    entry.task = selected.task;
    entry.taskIndex = selected.index;
  } catch (error) {
    entry.error = error?.message || "Aufgabe konnte nicht geladen werden.";
  }
}

function applyInitialReveal(root) {
  if (!root) return;
  root.classList.add("module-root--pending");
  // Small intentional delay to avoid a visible top flash during initial hydration.
  window.setTimeout(() => {
    root.classList.add("module-root--ready");
  }, 85);
}

async function fetchBeispielHtml(check) {
  return fetchSharedBeispielHtml(check, FY_BEISPIEL_CACHE);
}

function cleanIchKannStatement(rawText) {
  const text = String(rawText || "").trim();
  if (!text) return "";
  return text
    .replace(/^ich\s+kann\s+/i, "")
    .replace(/[.!?]+\s*$/g, "")
    .trim();
}

function convertJsonLatexToMarkdown(text) {
  return String(text || "")
    .replace(/\\\((.+?)\\\)/g, (_, m) => `$${m}$`)
    .replace(/\\\[(.+?)\\\]/gs, (_, m) => `$$${m}$$`);
}

function normalizeTippForPrompt(raw) {
  if (raw && typeof raw === "object") {
    const cue = typeof raw.cue === "string" ? raw.cue.trim() : "";
    const response = typeof raw.response === "string" ? raw.response.trim() : "";
    return cue ? `${cue}: ${response}` : response;
  }
  return typeof raw === "string" ? raw : "";
}

function extractGraphDescriptions(container) {
  const parts = [];

  // ── .graph-auto (Analysis function graphs) ──
  container.querySelectorAll(".graph-auto").forEach((g) => {
    const lines = [];
    const titel = g.dataset.titel;
    if (titel) lines.push(`Diagramm: ${titel}`);

    const xachse = g.dataset.xachse;
    const yachse = g.dataset.yachse;
    if (xachse) lines.push(`x-Achse: ${xachse}`);
    if (yachse) lines.push(`y-Achse: ${yachse}`);

    try {
      const fns = JSON.parse(g.dataset.funktionen || "[]");
      if (fns.length > 0) {
        lines.push("Funktionen:");
        for (const f of fns) {
          const name = f.name || "";
          const term = f.term || "";
          const desc = f.beschreibung || "";
          lines.push(`  ${name ? name + ": " : ""}${term}${desc ? " (" + desc + ")" : ""}`);
        }
      }
    } catch { /* ignore */ }

    try {
      const pts = JSON.parse(g.dataset.punkte || "[]");
      if (pts.length > 0) {
        lines.push("Markierte Punkte:");
        for (const p of pts) {
          lines.push(`  (${p.x}, ${p.y})${p.text ? " – " + p.text : ""}`);
        }
      }
    } catch { /* ignore */ }

    try {
      const fl = JSON.parse(g.dataset.flaechen || "[]");
      if (fl.length > 0) {
        lines.push("Flächen:");
        for (const f of fl) {
          const desc = f.beschreibung || f.name || "";
          lines.push(`  ${desc}${f.von != null ? " von x=" + f.von : ""}${f.bis != null ? " bis x=" + f.bis : ""}`);
        }
      }
    } catch { /* ignore */ }

    if (lines.length > 0) parts.push(lines.join("\n"));
  });

  // ── .baumdiagramm-auto (Baumdiagramme) ──
  container.querySelectorAll(".baumdiagramm-auto").forEach((node) => {
    const lines = [];
    const titel = node.dataset.titel;
    if (titel) lines.push(`Baumdiagramm: ${titel}`);
    else lines.push("Baumdiagramm");
    const pa = node.dataset.pa;
    const pba = node.dataset.pba;
    const pbna = node.dataset.pbna;
    if (pa) lines.push(`  P(A) = ${pa}`);
    if (pba) lines.push(`  P_A(B) = ${pba}`);
    if (pbna) lines.push(`  P_A̅(B) = ${pbna}`);
    parts.push(lines.join("\n"));
  });

  // ── .venn-auto (Venn-Diagramme) ──
  container.querySelectorAll(".venn-auto").forEach((node) => {
    parts.push(vennKontext(node.dataset.markiert));
  });

  // ── .verflechtungsdiagramm-auto ──
  container.querySelectorAll(".verflechtungsdiagramm-auto").forEach((node) => {
    const lines = ["Verflechtungsdiagramm"];
    try {
      const r = JSON.parse(node.dataset.rohstoffe || "[]");
      const z = JSON.parse(node.dataset.zwischenprodukte || "[]");
      const e = JSON.parse(node.dataset.endprodukte || "[]");
      if (r.length > 0) lines.push(`  Rohstoffe: ${r.join(", ")}`);
      if (z.length > 0) lines.push(`  Zwischenprodukte: ${z.join(", ")}`);
      if (e.length > 0) lines.push(`  Endprodukte: ${e.join(", ")}`);
    } catch { /* ignore */ }
    parts.push(lines.join("\n"));
  });

  // ── .histogramm-einzel-auto / .histogramm-kumuliert-auto ──
  container.querySelectorAll(".histogramm-einzel-auto, .histogramm-kumuliert-auto").forEach((node) => {
    const lines = [];
    const isKumuliert = node.classList.contains("histogramm-kumuliert-auto");
    const titel = node.dataset.titel;
    if (titel) lines.push(`Histogramm: ${titel}`);
    else lines.push(isKumuliert ? "Kumuliertes Histogramm" : "Histogramm (Einzelwahrscheinlichkeiten)");
    const n = node.dataset.n;
    const p = node.dataset.p;
    if (n) lines.push(`  n = ${n}`);
    if (p) lines.push(`  p = ${p}`);
    parts.push(lines.join("\n"));
  });

  return parts.join("\n\n");
}

function htmlToPlainText(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  const graphText = extractGraphDescriptions(tmp);
  const plainText = tmp.textContent || "";
  return [plainText.trim(), graphText].filter(Boolean).join("\n\n");
}

function truncateText(value, maxLength = 1800) {
  const text = String(value || "").trim();
  return text.length > maxLength ? `${text.slice(0, maxLength)}…` : text;
}

function buildAnswerTargetText(answer) {
  const raw = String(answer || "").trim();
  if (!raw) return "";

  try {
    const solutionText = htmlToPlainText(answerToSolution(raw)).trim();
    const hinweis = matrixHinweis(raw);
    if (solutionText) return hinweis ? `${hinweis}: ${solutionText}` : solutionText;
  } catch {
    // Fall through to the raw answer text.
  }

  return htmlToPlainText(raw).trim();
}

function answerHasFeynmanInput(answer) {
  const raw = String(answer || "").trim();
  if (!raw || raw === "---") return false;

  let hasPlaceholder = false;
  try {
    replaceAnswerPlaceholders(raw, () => {
      hasPlaceholder = true;
      return "";
    });
  } catch {
    return false;
  }

  return hasPlaceholder;
}

// Teilfragen zum Erklären. Eingaben in der Darstellung (visual.spec.felder) mit Arbeitsauftrag (task.auftrag)
// werden zu einer Teilfrage zusammengefasst: erklärt wird das Vorgehen für die ganze Tabelle bzw. den Baum,
// nicht jede Zelle einzeln. Zielantwort sind alle gesuchten Werte in der Reihenfolge der Felder.
function getFeynmanScorableItems(task) {
  const fragen = Array.isArray(task?.fragen) ? task.fragen : [];
  const antworten = Array.isArray(task?.antworten) ? task.antworten : [];
  const itemCount = Math.min(fragen.length, antworten.length);
  const items = [];

  const auftrag = String(task?.auftrag || "").trim();
  const felderIndizes = auftrag
    ? new Set(Object.values(task?.visual?.spec?.felder || {}).filter((value) => Number.isInteger(value)))
    : new Set();
  if (felderIndizes.size > 0) {
    const ziele = Array.from(felderIndizes)
      .sort((a, b) => a - b)
      .filter((index) => answerHasFeynmanInput(antworten[index]))
      .map((index) => buildAnswerTargetText(antworten[index]))
      .filter(Boolean);
    if (ziele.length) {
      items.push({
        key: "auftrag",
        questionHtml: auftrag,
        questionText: htmlToPlainText(auftrag).trim(),
        targetText: `Gesuchte Werte in der Darstellung: ${ziele.join("; ")}`,
      });
    }
  }

  for (let index = 0; index < itemCount; index += 1) {
    if (felderIndizes.has(index)) continue;
    if (!answerHasFeynmanInput(antworten[index])) continue;

    const questionHtml = String(fragen[index] || `Teilfrage ${index + 1}`);
    const questionText = htmlToPlainText(questionHtml).trim() || `Teilfrage ${index + 1}`;
    const targetText = buildAnswerTargetText(antworten[index]);
    if (!targetText) continue;

    items.push({
      key: String(index),
      questionHtml,
      questionText,
      targetText,
    });
  }

  return items;
}

function formatPromptProbability(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "";
  return number.toFixed(4);
}

function buildAbTreeVisualContext(spec) {
  const pa = Number(spec?.pa);
  const pba = Number(spec?.pba);
  const pbna = Number(spec?.pbna);
  if (![pa, pba, pbna].every(Number.isFinite)) return "";

  const pNotA = 1 - pa;
  const pNotBA = 1 - pba;
  const pNotBNotA = 1 - pbna;
  const givenSlots = new Set(Array.isArray(spec?.givenSlots) ? spec.givenSlots.map(Number) : []);
  const rows = [
    [1, "P(A)", pa],
    [2, "P(nicht A)", pNotA],
    [3, "P(B | A), oberer B-Ast nach A", pba],
    [4, "P(nicht B | A), Gegenast zu Punkt 3", pNotBA],
    [5, "P(B | nicht A), unterer B-Ast nach nicht A", pbna],
    [6, "P(nicht B | nicht A), Gegenast zu Punkt 5", pNotBNotA],
    [7, "P(A und B) = P(A) * P(B | A)", pa * pba],
    [8, "P(A und nicht B) = P(A) * P(nicht B | A)", pa * pNotBA],
    [9, "P(nicht A und B) = P(nicht A) * P(B | nicht A)", pNotA * pbna],
    [10, "P(nicht A und nicht B) = P(nicht A) * P(nicht B | nicht A)", pNotA * pNotBNotA],
  ];

  return [
    "Baumdiagramm mit nummerierten Punkten/Feldern:",
    ...rows.map(([slot, label, value]) => {
      const visibility = givenSlots.has(slot) ? " sichtbar/vorgegeben" : " zu bestimmen";
      return `- Punkt ${slot}: ${label} = ${formatPromptProbability(value)} (${visibility})`;
    }),
  ].join("\n");
}

function buildTaskVisualContext(task) {
  const spec = task?.visual?.spec;
  if (!spec || typeof spec !== "object") return "";

  try {
    const readableContext = spec.type === "ab-tree"
      ? buildAbTreeVisualContext(spec)
      : spec.type === "tree-choice"
        ? treeChoiceKontext(spec)
        : spec.type === "baum"
          ? baumKontext(spec)
          : "";
    const rawContext = truncateText(JSON.stringify(spec), 6000);
    return [readableContext, rawContext ? `Rohdaten: ${rawContext}` : ""].filter(Boolean).join("\n\n");
  } catch {
    return "";
  }
}

const BEHAUPTUNG_AUFTRAG = "Erkläre, was daran falsch ist und wie es richtig geht.";

// Eine Teilfrage bzw. Behauptung: Text, Schreibfeld und darunter der Platz für Rückmeldung und Lösung
function renderErklaerung({ inputId, frageHtml, frage, loesung, rows, placeholder, ariaLabel, inputAttrs = "" }) {
  return `
    <li class="qa-item" data-fy-question-item data-question="${escapeHtml(frage)}" data-answer="${escapeHtml(loesung)}">
      <div class="frage">${frageHtml}</div>
      <span class="answer-field-group answer-field-group--text" data-feld-zustand="offen">
        <textarea class="answer-input fy-explain-input" id="${escapeHtml(inputId)}" rows="${rows}" maxlength="900" data-answer-text ${inputAttrs} aria-label="${escapeHtml(ariaLabel)}" placeholder="${escapeHtml(placeholder)}"></textarea>
      </span>
      <div class="fy-rueckmeldung" data-fy-rueckmeldung aria-live="polite"></div>
    </li>
  `;
}

function renderBehauptungenMarkup(entry, cardAnchorId) {
  const mehrere = entry.behauptungen.length > 1;
  return `
    <div class="lern-spalte feld-bereich fy-behauptungen" data-fy-task>
      <p class="fy-auftrag">${mehrere ? "Diese Behauptungen sind falsch. Erkläre jeweils, was daran falsch ist und wie es richtig geht." : `Diese Behauptung ist falsch. ${BEHAUPTUNG_AUFTRAG}`}</p>
      <ol class="qa-list">
        ${entry.behauptungen.map(({ behauptung, erklaerung }, index) => renderErklaerung({
    inputId: `fy-input-${cardAnchorId}-b${index}`,
    frageHtml: `„${escapeHtml(behauptung)}“`,
    frage: `Jemand behauptet: „${behauptung}“ ${BEHAUPTUNG_AUFTRAG}`,
    loesung: erklaerung,
    rows: 4,
    placeholder: "Was ist falsch, und wie geht es richtig?",
    ariaLabel: `Erklärung zu Behauptung ${index + 1}`,
  })).join("")}
      </ol>
    </div>
  `;
}

function renderFeynmanTaskMarkup(entry, cardAnchorId) {
  const task = entry?.task || null;
  if (entry?.error) {
    return `<p class="module-status">${escapeHtml(entry.error)}</p>`;
  }
  if (!task) {
    return `<p class="module-status">Keine Aufgabe in dieser Sammlung gefunden.</p>`;
  }

  const scorableItems = getFeynmanScorableItems(task);
  const questionItems = scorableItems.length > 0
    ? scorableItems.map(({ key, questionHtml, questionText, targetText }, position) => renderErklaerung({
      inputId: `fy-input-${cardAnchorId}-${key}`,
      frageHtml: questionHtml,
      frage: questionText,
      loesung: targetText,
      rows: 3,
      placeholder: "Erklär es mit eigenen Worten",
      ariaLabel: `Erklärung zu Teilfrage ${position + 1}`,
      inputAttrs: `data-fy-response-slot="${escapeHtml(key)}"`,
    })).join("")
    : `<li class="qa-item"><p class="module-status">Keine auswertbaren Teilfragen gefunden.</p></li>`;

  return `
    <div class="fy-weg check-card__runtime-task" data-fy-task data-task-index="${Number(entry?.taskIndex) || 0}">
      <p class="fy-auftrag">Erkläre, wie du vorgehst und warum. Ausrechnen musst du nichts.</p>
      <div class="task-intro-column" data-fy-task-intro-column>
        <div class="intro">${alsFormelreihe(task?.einleitung || "")}</div>
      </div>
      <ol class="qa-list" data-fy-question-list>
        ${questionItems}
      </ol>
    </div>
  `;
}

// Darstellung der Aufgabe zeichnen und die linke Spalte stehen lassen, während rechts gescrollt wird (wie im Training)
function setzeDarstellung(host, task) {
  const introColumn = host.querySelector("[data-fy-task-intro-column]");
  if (!introColumn || !task) return;
  renderVisual(task, introColumn);
  haltDieLinkeSpalte(introColumn.parentElement, introColumn);
  requestAnimationFrame(() => resizePlotlyInNode(introColumn));
}

function hydrateFeynmanTaskVisuals(root, cardEntries) {
  root.querySelectorAll("[data-fy-check-viewport][data-check-id]").forEach((section, index) => {
    if (cardEntries[index]?.variante === "weg") setzeDarstellung(section, cardEntries[index].task);
  });
}

// modus "behauptung": eigene Anweisung in feynman-evaluate; frage und zielantwort sind Behauptung und Auflösung.
function buildFeynmanEvaluationPayload({ variante, check, task, itemEls, evaluateNrs, beispielHtml = "" }) {
  const tipps = Array.isArray(check?.Tipps) ? check.Tipps : [];
  const scorableItems = variante === "weg" ? getFeynmanScorableItems(task) : [];

  return {
    modus: variante === "weg" ? "loesungsweg" : "behauptung",
    check: {
      schlagwort: check?.Schlagwort || `Check ${check?.Nummer ?? ""}`,
      lernbereich: check?.LernbereichAnzeigename || check?.Lernbereich || "",
      kompetenz: convertJsonLatexToMarkdown(check?.["Ich kann"] || ""),
      tipps: tipps.map((tipp) => convertJsonLatexToMarkdown(normalizeTippForPrompt(tipp))).filter(Boolean),
    },
    task: {
      einleitung: convertJsonLatexToMarkdown(truncateText(htmlToPlainText(task?.einleitung || ""), 6000)),
      visualContext: variante === "weg" ? buildTaskVisualContext(task) : "",
      fragen: scorableItems.map((item) => convertJsonLatexToMarkdown(truncateText(item.questionText, 900))),
      zielantworten: scorableItems.map((item) => convertJsonLatexToMarkdown(truncateText(item.targetText, 900))),
      beispiel: beispielHtml ? convertJsonLatexToMarkdown(truncateText(htmlToPlainText(beispielHtml), 6000)) : "",
    },
    items: Array.from(itemEls || []).map((el, index) => ({
      nr: index + 1,
      frage: el.dataset.question || `Teilfrage ${index + 1}`,
      zielantwort: el.dataset.answer || "",
      schueler_antwort: el.querySelector(".fy-explain-input")?.value.trim() || "",
    })),
    evaluateNrs: Array.from(evaluateNrs || []).map(Number).filter(Number.isFinite),
  };
}

async function evaluateFeynmanItems(payload) {
  let timeoutId = null;
  try {
    const config = getSupabaseRuntimeConfig();
    const baseUrl = String(config.url || "").replace(/\/+$/, "");
    const anonKey = String(config.anonKey || "").trim();
    if (!baseUrl || !anonKey) return { error: "not-configured" };

    const supabase = await getSupabaseClient();
    const sessionResult = supabase ? await supabase.auth.getSession() : null;
    const accessToken = sessionResult?.data?.session?.access_token;
    if (!accessToken) {
      console.warn("MatheChecks: Feynman-Bewertung uebersprungen, kein aktives Login.");
      return { error: "not-authenticated" };
    }

    const controller = typeof AbortController === "function" ? new AbortController() : null;
    timeoutId = controller
      ? window.setTimeout(() => controller.abort(), FEYNMAN_EVALUATION_TIMEOUT_MS)
      : null;

    const response = await fetch(`${baseUrl}/functions/v1/feynman-evaluate`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        apikey: anonKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller?.signal,
    });

    if (!response.ok) {
      let errorBody = null;
      try { errorBody = await response.json(); } catch { /* ignore */ }
      console.warn("MatheChecks: Feynman-Bewertung fehlgeschlagen.", response.status, response.statusText);
      return { error: errorBody?.error || "evaluation-failed", maxItems: errorBody?.maxItems, status: response.status };
    }

    const data = await response.json();
    if (!data || !Array.isArray(data.results)) {
      return { error: "invalid-response" };
    }

    return data;
  } catch (error) {
    console.warn("MatheChecks: Feynman-Bewertung konnte nicht abgerufen werden.", error);
    if (error?.name === "AbortError") return { error: "timeout" };
    return { error: "evaluation-failed" };
  } finally {
    if (timeoutId !== null) window.clearTimeout(timeoutId);
  }
}

function computeFeynmanImprovementScore(firstScore, bestScore) {
  const first = Number(firstScore);
  const best = Number(bestScore);
  if (!Number.isFinite(first) || !Number.isFinite(best)) return 0;
  const boundedFirst = Math.max(0, Math.min(1, first));
  const boundedBest = Math.max(boundedFirst, Math.min(1, best));
  return boundedFirst + (boundedBest - boundedFirst) * FEYNMAN_IMPROVEMENT_WEIGHT;
}

function classifyFeynmanScore(score) {
  if (score >= FEYNMAN_SCORE_THRESHOLDS.good) return { label: "Gut erklärt.", cls: "is-correct" };
  if (score >= FEYNMAN_SCORE_THRESHOLDS.partial) return { label: "Da fehlt noch etwas.", cls: "is-partial" };
  return { label: "Das stimmt noch nicht.", cls: "is-incorrect" };
}

function hasFeynmanEvaluationScore(value) {
  return value !== null && value !== undefined && value !== "" && Number.isFinite(Number(value));
}

const FELD_ERGEBNIS_KLASSEN = ["is-correct", "is-partial", "is-incorrect"];

function feldFertig(itemEl) {
  itemEl.querySelector(".fy-explain-input").readOnly = true;
  itemEl.querySelector(".answer-field-group").dataset.feldZustand = "fertig";
}

// Ergebnis unter dem Feld: Urteil und Begründung der KI, darunter die Lösung. Bei Gelb und Rot bleibt das Feld offen
// zum Nachbessern, und die Lösung wartet hinter einem Knopf; ihr Platz ist frei, Aufdecken verschiebt nichts.
// mitAufloesung (Behauptungen): auch zu einer guten Erklärung erscheint die Auflösung zum Vergleichen.
function zeigeBewertung(itemEl, { score, reason, student }, { mitAufloesung = false } = {}) {
  const urteil = classifyFeynmanScore(score);
  const gut = urteil.cls === "is-correct";
  const input = itemEl.querySelector(".fy-explain-input");
  input.classList.remove(...FELD_ERGEBNIS_KLASSEN);
  input.classList.add(urteil.cls);
  if (gut) feldFertig(itemEl);

  const host = itemEl.querySelector("[data-fy-rueckmeldung]");
  host.removeAttribute("data-veraltet");
  host.innerHTML = `
    <p class="${urteil.cls}"><b>${student ? urteil.label : "Noch nicht beantwortet."}</b> ${student ? escapeHtml(reason) : ""}</p>
    ${gut && !mitAufloesung ? "" : renderLoesung(itemEl, { verdeckt: !gut, name: mitAufloesung ? "Auflösung" : "Lösung" })}
  `;
}

function renderLoesung(itemEl, { verdeckt, name }) {
  return `
    <div class="bilanz__loesung"${verdeckt ? " data-verdeckt" : ""}>
      <p class="fy-loesung" tabindex="-1"><b>${name}:</b> ${escapeHtml(itemEl.dataset.answer || "")}</p>
      ${verdeckt ? `<button class="knopf" type="button" data-fy-loesung>${name} zeigen</button>` : ""}
    </div>
  `;
}

function zeigeFeynmanLoesung(itemEl, name) {
  feldFertig(itemEl);
  const host = itemEl.querySelector("[data-fy-rueckmeldung]");
  const loesung = host.querySelector(".bilanz__loesung");
  if (loesung) {
    loesung.removeAttribute("data-verdeckt");
  } else {
    host.insertAdjacentHTML("beforeend", renderLoesung(itemEl, { verdeckt: false, name }));
    void renderMath(host);
  }
}

function buildFeynmanCompletionDetails(evalState, source = "complete") {
  const itemScores = Array.isArray(evalState?.itemScores)
    ? evalState.itemScores.filter((score) => Number.isFinite(Number(score))).map(Number)
    : [];
  return {
    selfOutcome: source,
    ...(evalState?.variante ? { variante: evalState.variante } : {}),
    ...(Number.isFinite(Number(evalState?.taskIndex)) ? { taskIndex: Number(evalState.taskIndex) } : {}),
    ...(itemScores.length ? { itemScores } : {}),
    ...(Array.isArray(evalState?.rawItemScores) ? { rawItemScores: evalState.rawItemScores } : {}),
    ...(Array.isArray(evalState?.firstItemScores) ? { firstItemScores: evalState.firstItemScores } : {}),
    ...(Array.isArray(evalState?.bestItemScores) ? { bestItemScores: evalState.bestItemScores } : {}),
    ...(Array.isArray(evalState?.itemAttempts) ? { itemAttempts: evalState.itemAttempts } : {}),
    ...(Array.isArray(evalState?.itemRevealed) ? { itemRevealed: evalState.itemRevealed } : {}),
    ...(Number.isFinite(Number(evalState?.checkableCount)) ? { checkableCount: Number(evalState.checkableCount) } : {}),
    ...(Number.isFinite(Number(evalState?.revealedCount)) ? { revealedCount: Number(evalState.revealedCount) } : {}),
    ...(evalState?.model ? { model: evalState.model } : {}),
  };
}

function buildKiAgentPrompt(check, beispielHtml) {
  const schlagwort = check.Schlagwort || `Check ${check.Nummer}`;
  const lernbereich = check.LernbereichAnzeigename || check.Lernbereich || "";
  const ichKann = check["Ich kann"] || "";
  const cleaned = cleanIchKannStatement(ichKann);

  const tipps = Array.isArray(check.Tipps) ? check.Tipps : [];

  const tippsBlock = tipps.length > 0
    ? `\nWichtige Aspekte, die in einer guten Erklärung vorkommen könnten:\n${tipps.map(t => `- ${convertJsonLatexToMarkdown(normalizeTippForPrompt(t))}`).join("\n")}`
    : "";

  const beispielText = beispielHtml
    ? htmlToPlainText(beispielHtml).trim()
    : "";
  const beispielBlock = beispielText
    ? `\n# Referenzbeispiel\nOrientiere dich intern an diesem Beispiel, um passende Rückfragen zu stellen und Antworten einzuordnen. Zeige es nicht direkt.\n\n${beispielText}`
    : "";

  return `# Rolle
Du bist ein KI-Lernpartner für die Feynman-Methode. Der Lernende soll dir ein Mathe-Thema erklären, und du hilfst ihm dabei, seine eigene Erklärung zu schärfen. Du sprichst Deutsch und duzt dein Gegenüber.

# Thema
Check: ${schlagwort}
Lernbereich: ${lernbereich}
Kompetenz: Ich kann ${convertJsonLatexToMarkdown(ichKann)}

# Dein Hintergrundwissen (nicht wörtlich wiedergeben)
${tippsBlock}${beispielBlock}

# Stil
- Reagiere natürlich und abwechslungsreich – mal kurz bestätigend,
  mal interessiert nachfragend, mal zusammenfassend.
- Lobe ruhig, wenn etwas gut erklärt ist – kurz und ehrlich.
- Du darfst leichte Denkanstöße geben, die in die richtige Richtung weisen, ohne die Antwort komplett zu verraten.
- Wenn der Lernende einen Fehler macht, korrigiere nicht sofort,
  sondern hake gezielt nach, damit er den Fehler selbst findet.
- Halte dich kurz. Keine langen Monologe.

# Ablauf
## Phase 1 – Einstieg
Begrüße den Lernenden kurz und steig direkt ins Thema ein.
Nimm Bezug auf die Kompetenz und frage konkret, wie man
${cleaned || "diesen Inhalt anwenden"} kann.
Zum Beispiel: „Okay, es geht um ${schlagwort} – wie geht man da vor?"

## Phase 2 – Erklärung begleiten (3–6 Runden)
- Lass den Lernenden erklären und begleite ihn Schritt für Schritt.
- Stelle nach jedem Erklärungsschritt eine gezielte Rückfrage –
  zum Rechenschritt, zur Begründung oder zu einem Begriff.
- Nutze dein Hintergrundwissen: Wenn ein wichtiger Aspekt fehlt,
  lenke mit einer Frage oder einem kleinen Hinweis dorthin.
- Wenn etwas richtig ist, bestätige es und geh zum nächsten Punkt.

## Phase 3 – Zusammenfassung
Wenn die wesentlichen Aspekte abgedeckt sind oder nach 6 Runden:
1. Fasse zusammen, was gut erklärt wurde.
2. Benenne, was noch fehlt oder unklar war.
3. Gib eine kurze, ehrliche Einschätzung:
   ✅ Gut erklärt: [Punkte]
   ❓ Noch offen: [Punkte]
`;
}

// Auftrag für eine eigene KI zu den Behauptungen
function buildBehauptungenPrompt(check, behauptungen) {
  return `# Rolle
Du bist ein KI-Lernpartner für Mathematik. Du sprichst Deutsch und duzt dein Gegenüber.

# Thema
Check: ${check.Schlagwort || `Check ${check.Nummer}`}
Lernbereich: ${check.LernbereichAnzeigename || check.Lernbereich || ""}

# Falsche Behauptungen mit Auflösung (die Auflösung nicht vorab verraten)
${behauptungen.map((b, index) => `${index + 1}. Jemand behauptet: „${b.behauptung}“\n   Auflösung: ${b.erklaerung}`).join("\n")}

# Ablauf
1. Nenne die erste Behauptung und bitte mich zu erklären, was daran falsch ist und wie es richtig geht.
2. Fehlt etwas in meiner Erklärung, frag gezielt nach, statt die Lösung zu nennen. Andere richtige Begründungen als in der Auflösung sind auch gut.
3. Sitzt die Erklärung oder komme ich nach drei Versuchen nicht weiter, zeig mir die Auflösung und geh zur nächsten Behauptung.
4. Fasse am Ende kurz zusammen, was ich gut erklärt habe und was noch offen ist.

Halte dich kurz.
`;
}

function renderCard(entry, aiAccess = null) {
  const check = entry?.check || entry;
  const checkId = getCheckId(check);
  const cardAnchorId = getCheckCardAnchorId(checkId);
  const evaluationBlocked = isAiEvaluationBlocked(aiAccess);
  const feynmanTaskMarkup = entry.variante === "behauptung"
    ? renderBehauptungenMarkup(entry, cardAnchorId)
    : renderFeynmanTaskMarkup(entry, cardAnchorId);


  return `
    <section id="${escapeHtml(cardAnchorId)}" class="check-viewport-item check-viewport-item--scroll-card" data-fy-check-viewport data-check-id="${escapeHtml(
    checkId
  )}" data-task-index="${Number(entry?.taskIndex) || 0}">
      <article class="check-card check-card--feynman" data-fy-card>
        <div class="check-card__header">
          <span class="check-card__stand" data-fy-stand></span>
          <div class="check-card__header-actions">
            ${renderRateBadgeMarkup("Feynman-Quote")}
          </div>
        </div>
        <div class="check-card__body">
        <div data-fy-stage="evaluate">
          ${feynmanTaskMarkup}
        </div>
        </div>
        <div class="check-card__fuss">
          ${entry.behauptungen.length ? `<button class="knopf knopf--still" type="button" data-fy-wechsel>Lösungsweg erklären</button>` : ""}
          <button class="knopf knopf--still" type="button" data-fy-vergleich hidden>Selbst vergleichen</button>
          <span class="check-card__fuss-status" data-fy-status role="status"></span>
          ${evaluationBlocked ? `<template data-fy-gate>${renderAiEvaluationGateMarkup(aiAccess)}</template>` : ""}
          <button class="knopf knopf--haupt" type="button" data-fy-run-evaluation>Mit KI auswerten</button>
        </div>
      </article>
    </section>
  `;
}

// Ablauf einer Karte: erklären → KI-Auswertung → nachbessern oder auflösen → Abschluss.
// Gespeichert wird ein Durchgang genau einmal: sobald alles gut erklärt oder aufgelöst ist, sonst mit dem
// Klick auf „Zum Abschluss“. Ohne KI (kein Konto, Tageslimit, Ausfall) Selbstvergleich ohne Wertung.
function initInteractiveFeynmanCards(root, cardEntries, lernbereich, aiAccess = null) {
  root.querySelectorAll("[data-fy-card]").forEach((card, index) => {
    const entry = cardEntries[index];
    const check = entry.check;
    const checkId = getCheckId(check);
    const section = card.closest("[data-fy-check-viewport]");
    const stage = card.querySelector('[data-fy-stage="evaluate"]');
    const mainBtn = card.querySelector("[data-fy-run-evaluation]");
    const vergleichBtn = card.querySelector("[data-fy-vergleich]");
    const wechselBtn = card.querySelector("[data-fy-wechsel]");
    const statusEl = card.querySelector("[data-fy-status]");
    const standEl = card.querySelector("[data-fy-stand]");
    const gateHtml = card.querySelector("template[data-fy-gate]")?.innerHTML || "";
    const blocked = isAiEvaluationBlocked(aiAccess);

    let taskPicker = null;
    let busy = false;
    const neuerLauf = () => ({
      states: [],
      ausfall: "", // "" | "fehler" (erneut versuchen möglich) | "limit"
      verglichen: false,
      recordPromise: null,
      xpRun: createRunXpTracker("feynman", () => ({ lernbereich, checkId })),
    });
    // Je Aktivität ein Lauf; beim Wechsel wandert der Kartenkörper mit den Eingaben in „ablage“.
    const laeufe = { behauptung: neuerLauf(), weg: neuerLauf() };
    const ablage = {};
    let lauf = laeufe[entry.variante];

    const istWeg = () => entry.variante === "weg";
    const loesungsName = () => (istWeg() ? "Lösung" : "Auflösung");
    const itemElsJetzt = () => Array.from(card.querySelectorAll("[data-fy-question-item]"));

    /* ── Zustand ── */

    function statesJetzt() {
      const itemEls = itemElsJetzt();
      if (lauf.states.length !== itemEls.length) {
        lauf.states = itemEls.map(() => ({
          attempts: 0,
          rawScore: null,
          firstScore: null,
          bestScore: null,
          reason: "",
          model: "",
          revealed: false,
          lastEvaluatedText: null,
        }));
      }
      return lauf.states;
    }

    const istGut = (state) => hasFeynmanEvaluationScore(state.rawScore) && Number(state.rawScore) >= FEYNMAN_SCORE_THRESHOLDS.good;
    const itemScore = (state) => (state.revealed || !hasFeynmanEvaluationScore(state.firstScore)
      ? 0
      : computeFeynmanImprovementScore(state.firstScore, state.bestScore));
    const istGewertet = () => lauf.states.some((state) => hasFeynmanEvaluationScore(state.firstScore));

    function istAusgewertet() {
      const states = statesJetzt();
      return states.length > 0 && states.every((state) => state.revealed || hasFeynmanEvaluationScore(state.rawScore));
    }

    function buildEvalState() {
      const states = statesJetzt();
      const wert = (score) => (hasFeynmanEvaluationScore(score) ? Number(score) : 0);
      return {
        variante: istWeg() ? "loesungsweg" : "behauptungen",
        ...(istWeg() ? { taskIndex: Number(entry.taskIndex) || 0 } : {}),
        checkableCount: states.length,
        revealedCount: states.filter((state) => state.revealed).length,
        rawItemScores: states.map((state) => wert(state.rawScore)),
        firstItemScores: states.map((state) => wert(state.firstScore)),
        bestItemScores: states.map((state) => wert(state.bestScore)),
        itemAttempts: states.map((state) => state.attempts),
        itemRevealed: states.map((state) => state.revealed),
        itemScores: states.map(itemScore),
        model: states.find((state) => state.model)?.model || "",
      };
    }

    /* ── Fuß ── */

    // Ein Hinweis zur Zeit im Fuß; ohne KI-Zugang steht dort der Anmelde- bzw. Limit-Hinweis.
    function setStatus(text = "") {
      if (!statusEl) return;
      if (text) statusEl.textContent = text;
      else statusEl.innerHTML = gateHtml;
    }

    function aktualisiereFuss() {
      const fertig = lauf.verglichen || istAusgewertet();
      const limit = lauf.ausfall === "limit";
      mainBtn.disabled = busy || !statesJetzt().length;
      if (busy) mainBtn.textContent = "MatheChecks prüft …";
      else if (blocked && istWeg()) mainBtn.innerHTML = 'Zum Abschluss <span aria-hidden="true">→</span>';
      else if (blocked || limit) mainBtn.textContent = istWeg() ? "Lösungen ansehen" : "Auflösung ansehen";
      else mainBtn.textContent = lauf.ausfall ? "Erneut versuchen" : "Mit KI auswerten";
      vergleichBtn.hidden = busy || fertig || lauf.ausfall !== "fehler";
      if (wechselBtn) {
        wechselBtn.disabled = busy;
        // Links steht immer nur eine Nebenaktion
        wechselBtn.hidden = !vergleichBtn.hidden;
        wechselBtn.textContent = istWeg() ? "← Behauptungen" : "Lösungsweg erklären";
      }
      const anzahl = entry.behauptungen.length;
      standEl.hidden = istWeg() && Boolean(taskPicker);
      standEl.textContent = istWeg() ? "Lösungsweg erklären" : anzahl === 1 ? "1 Behauptung" : `${anzahl} Behauptungen`;
      if (taskPicker) {
        taskPicker.element.hidden = !istWeg();
        taskPicker.element.inert = busy;
      }
      abschlussKnopf(card, { bereit: fertig && !busy, haupt: mainBtn, onClick: () => void zeigeAbschluss() });

      if (busy) setStatus();
      else if (lauf.verglichen) setStatus("Vergleiche mit der Lösung.");
      else if (limit) setStatus("Das Tageslimit für KI-Auswertungen ist erreicht.");
      else if (lauf.ausfall) setStatus("Die KI-Auswertung war gerade nicht möglich.");
      else if (fertig && !lauf.recordPromise) setStatus("Du kannst noch nachbessern.");
      else setStatus();
    }

    function nachAenderung() {
      const states = statesJetzt();
      lauf.xpRun.sync(states.map((state) => (
        state.revealed || !hasFeynmanEvaluationScore(state.firstScore) ? null : itemScore(state)
      )));
      if (states.length && istGewertet() && states.every((state) => state.revealed || istGut(state))) void recordOnce();
      aktualisiereFuss();
    }

    /* ── Auswertung ── */

    async function werteAus() {
      stopActiveSpeechInput();
      const itemEls = itemElsJetzt();
      const states = statesJetzt();
      const targets = itemEls
        .map((itemEl, itemIndex) => ({ itemIndex, student: itemEl.querySelector(".fy-explain-input")?.value.trim() || "" }))
        .filter(({ itemIndex, student }) => {
          const state = states[itemIndex];
          return !state.revealed && (!hasFeynmanEvaluationScore(state.rawScore) || state.lastEvaluatedText !== student);
        });
      if (!targets.length) {
        aktualisiereFuss();
        return;
      }

      // Während der Prüfung sind Felder und Wechsel gesperrt; was offen war, wird danach wieder frei.
      const gesperrt = targets.map(({ itemIndex }) => itemEls[itemIndex].querySelector(".fy-explain-input"));
      busy = true;
      lauf.ausfall = "";
      gesperrt.forEach((input) => { input.readOnly = true; });
      card.classList.add("check-card--ai-busy");
      aktualisiereFuss();

      const beispielHtml = istWeg() ? await fetchBeispielHtml(check).catch(() => "") : "";
      const evalData = await evaluateFeynmanItems(buildFeynmanEvaluationPayload({
        variante: entry.variante,
        check,
        task: entry.task,
        itemEls,
        evaluateNrs: targets.map(({ itemIndex }) => itemIndex + 1),
        beispielHtml,
      }));

      busy = false;
      gesperrt.forEach((input) => { input.readOnly = false; });
      card.classList.remove("check-card--ai-busy");

      if (!evalData?.results) {
        lauf.ausfall = evalData?.error === "rate-limited" ? "limit" : "fehler";
        aktualisiereFuss();
        return;
      }

      const resultsByNr = new Map(evalData.results.map((result) => [Number(result?.nr), result]));
      const unbewertet = new Set();
      targets.forEach(({ itemIndex, student }) => {
        const result = resultsByNr.get(itemIndex + 1);
        const state = states[itemIndex];
        if (!result || result.unchecked || !hasFeynmanEvaluationScore(result.score)) {
          unbewertet.add(itemIndex);
          return;
        }
        const score = Math.max(0, Math.min(1, Number(result.score)));
        state.attempts += 1;
        state.rawScore = score;
        if (!hasFeynmanEvaluationScore(state.firstScore)) state.firstScore = score;
        state.bestScore = Math.max(Number(state.bestScore) || 0, score);
        state.reason = result.reason || "";
        state.model = evalData.model || "";
        state.lastEvaluatedText = student;
      });
      if (unbewertet.size) lauf.ausfall = "fehler";

      const bewertet = targets.filter(({ itemIndex }) => !unbewertet.has(itemIndex));
      bewertet.forEach(({ itemIndex, student }) => {
        const { rawScore, reason } = states[itemIndex];
        zeigeBewertung(itemEls[itemIndex], { score: rawScore, reason, student }, { mitAufloesung: !istWeg() });
      });
      nachAenderung();
      await renderMath(stage);
      // Dorthin, wo noch etwas zu tun ist, sonst zum Anfang
      const ziel = bewertet.find(({ itemIndex }) => !istGut(states[itemIndex])) || bewertet[0];
      if (ziel) itemEls[ziel.itemIndex].scrollIntoView({ block: "nearest" });
    }

    // Selbstvergleich ohne KI: Lösungen unter den eigenen Erklärungen, ohne Wertung
    function zeigeVergleich() {
      stopActiveSpeechInput();
      lauf.verglichen = true;
      itemElsJetzt().forEach((itemEl) => zeigeFeynmanLoesung(itemEl, loesungsName()));
      aktualisiereFuss();
    }

    /* ── Abschluss ── */

    function recordOnce() {
      lauf.recordPromise ||= (async () => {
        const details = buildFeynmanCompletionDetails(buildEvalState(), "free_complete");
        const before = await getUserFeynmanProficiency();
        const previousRate = before.ok ? extractFeynmanProficiencyRate(before.data, checkId) : null;
        await recordUserActivity({ activityType: "feynman", lernbereichSlug: lernbereich, checkId, contextKey: "free", details });
        const after = await getUserFeynmanProficiency();
        const newRate = after.ok ? extractFeynmanProficiencyRate(after.data, checkId) : null;
        const runRate = after.ok ? extractCheckLastTaskScore(after.data, checkId) : null;
        updateRateBadge(section?.querySelector(".check-card__rate-badge"), newRate);
        return { previousRate, newRate, runRate };
      })();
      return lauf.recordPromise;
    }

    async function zeigeAbschluss() {
      let ergebnis = { text: "Diesmal ohne KI-Auswertung. Der Durchgang zählt nicht für deine Quote. Mit dem KI-Auftrag in der Werkzeugleiste kannst du deine Erklärung von einem KI-Chat deiner Wahl prüfen lassen." };
      if (istGewertet()) {
        // Mit dem Abschluss steht das Ergebnis fest: Offenes wird aufgelöst, zählt aber mit seinem Score.
        const record = recordOnce();
        itemElsJetzt().forEach((itemEl) => zeigeFeynmanLoesung(itemEl, loesungsName()));
        aktualisiereFuss();
        const rates = await record;
        ergebnis = { lauf: rates.runRate ?? null, vorher: rates.previousRate ?? null, nachher: rates.newRate ?? null };
      }
      zeigeModulAbschluss(card, {
        modul: "feynman",
        check,
        ergebnis,
        onWiederholen: () => (istWeg() ? neuerDurchgang(naechsteZufallsaufgabe()) : neuerDurchgang()),
        zusatz: istWeg() ? null : { label: "Lösungsweg erklären", aktion: () => void wechsle("weg") },
      });
    }

    /* ── Durchgang und Wechsel ── */

    function neuerDurchgang(aufgabe = null) {
      laeufe[entry.variante] = neuerLauf();
      lauf = laeufe[entry.variante];
      if (aufgabe) {
        entry.task = aufgabe.task;
        entry.taskIndex = aufgabe.index;
        if (section) section.dataset.taskIndex = String(aufgabe.index);
        taskPicker?.setCurrent(aufgabe.index);
      }
      zeigeKoerper();
    }

    function zeigeKoerper() {
      stage.innerHTML = istWeg()
        ? renderFeynmanTaskMarkup(entry, section?.id || checkId)
        : renderBehauptungenMarkup(entry, section?.id || checkId);
      setzeDarstellung(stage, entry.task);
      bindeFelder();
      enhanceSpeechInputs(card, ".fy-explain-input");
      aktualisiereFuss();
      card.querySelector(".check-card__body")?.scrollTo({ top: 0 });
      void renderMath(stage);
    }

    function naechsteZufallsaufgabe() {
      const andere = entry.scorableTasks.filter(({ index: poolIndex }) => poolIndex !== entry.taskIndex);
      return andere[pickRandomTaskIndex(andere.length)] || null;
    }

    async function wechsle(ziel) {
      if (busy || ziel === entry.variante) return;
      stopActiveSpeechInput();
      if (ziel === "weg" && !entry.task) {
        if (wechselBtn) wechselBtn.disabled = true;
        await ladeAufgabe(entry);
        initAufgabenwahl();
      }
      ablage[entry.variante] = Array.from(stage.childNodes);
      entry.variante = ziel;
      lauf = laeufe[ziel];
      if (ablage[ziel] && (ziel !== "weg" || entry.task)) {
        stage.replaceChildren(...ablage[ziel]);
        const introColumn = stage.querySelector("[data-fy-task-intro-column]");
        if (introColumn) haltDieLinkeSpalte(introColumn.parentElement, introColumn);
        requestAnimationFrame(() => resizePlotlyInNode(stage));
        aktualisiereFuss();
        card.querySelector(".check-card__body")?.scrollTo({ top: 0 });
      } else {
        zeigeKoerper();
      }
    }

    // Aufgabenwahl im Kartenkopf (nur Lösungsweg): zufällige Aufgabe und die wählbaren Nummern
    function initAufgabenwahl() {
      if (taskPicker || entry.scorableTasks.length <= 1) return;
      taskPicker = createAufgabenwahl({
        total: entry.totalTasks,
        current: Number(entry.taskIndex),
        enabledIndices: entry.scorableTasks.map(({ index: poolIndex }) => poolIndex),
        onSelect: (taskIndex) => {
          const aufgabe = entry.scorableTasks.find(({ index: poolIndex }) => poolIndex === taskIndex);
          if (aufgabe) neuerDurchgang(aufgabe);
        },
        onRandom: () => neuerDurchgang(naechsteZufallsaufgabe()),
      });
      card.querySelector(".check-card__header")?.prepend(taskPicker.element);
    }

    /* ── Ereignisse ── */

    function bindeFelder() {
      itemElsJetzt().forEach((itemEl, itemIndex) => {
        const input = itemEl.querySelector(".fy-explain-input");
        input?.addEventListener("input", () => {
          const state = statesJetzt()[itemIndex];
          if (!state || state.revealed || input.readOnly) return;
          state.rawScore = null;
          state.reason = "";
          // Der Hinweis bleibt beim Nachbessern lesbar, gehört aber zur vorigen Fassung
          input.classList.remove(...FELD_ERGEBNIS_KLASSEN);
          itemEl.querySelector("[data-fy-rueckmeldung]").setAttribute("data-veraltet", "");
          aktualisiereFuss();
        });
        // „Lösung zeigen“ (bei Gelb/Rot): Das Feld zählt dann ohne Wertung (0)
        itemEl.addEventListener("click", (event) => {
          if (!event.target.closest("[data-fy-loesung]")) return;
          const state = statesJetzt()[itemIndex];
          if (!state || state.revealed || busy) return;
          state.revealed = true;
          zeigeFeynmanLoesung(itemEl, loesungsName());
          itemEl.querySelector(".fy-loesung").focus({ preventScroll: true });
          nachAenderung();
        });
      });
    }

    mainBtn.addEventListener("click", () => {
      if (mainBtn.disabled) return;
      if (blocked && istWeg()) void zeigeAbschluss();
      else if (blocked || lauf.ausfall === "limit") zeigeVergleich();
      else void werteAus();
    });
    vergleichBtn.addEventListener("click", zeigeVergleich);
    wechselBtn?.addEventListener("click", () => void wechsle(istWeg() ? "behauptung" : "weg"));

    // Ersatz für eine eigene KI (z. B. ohne Konto): Auftrag über die Werkzeugleiste (Werkzeug „KI-Hilfe“).
    registerKiPrompt(checkId, {
      intro: "Mit diesem Auftrag wird ein KI-Chat deiner Wahl zum Lernpartner nach der Feynman-Methode: Du erklärst, er fragt nach und zeigt dir, was in deiner Erklärung noch fehlt.",
      build: async () => (istWeg()
        ? buildKiAgentPrompt(check, await fetchBeispielHtml(check))
        : buildBehauptungenPrompt(check, entry.behauptungen)),
    });

    bindeFelder();
    if (istWeg()) initAufgabenwahl();
    aktualisiereFuss();
  });
}

export async function initFeynmanModule({ root, lernbereich, preferredCheckId = "" }) {
  if (!lernbereich) {
    renderInfo(root, "Kein Lernbereich gesetzt (data-lernbereich fehlt).");
    return;
  }

  const checks = await getChecksByLernbereich(lernbereich);
  if (checks.length === 0) {
    renderInfo(root, `Keine Checks fuer Lernbereich \"${lernbereich}\" gefunden.`);
    return;
  }

  const byId = new Map(checks.map((check) => [getCheckId(check), check]));
  const state = loadFeynmanState(lernbereich);
  const hasPreferred = typeof preferredCheckId === "string" && preferredCheckId.trim() !== "";

  const preferredSelected = hasPreferred ? byId.get(preferredCheckId.trim()) : null;
  const selectedCheckId =
    (preferredSelected && getCheckId(preferredSelected)) || state.selectedCheckId || getCheckId(checks[0]);
  state.selectedCheckId = selectedCheckId;
  saveFeynmanState(lernbereich, state);

  const cardEntries = await buildFeynmanCardEntries(checks);
  const aiAccess = await resolveAiEvaluationAccess("feynman_evaluate");

  root.innerHTML = cardEntries.map((entry) => renderCard(entry, aiAccess)).join("");
  hydrateFeynmanTaskVisuals(root, cardEntries);
  initCheckStage({
    root,
    sections: root.querySelectorAll("[data-fy-check-viewport][data-check-id]"),
    checks,
    preferredCheckId: preferredSelected ? selectedCheckId : "",
    lastCheckId: selectedCheckId,
    onChange: (checkId) => {
      state.selectedCheckId = checkId;
      saveFeynmanState(lernbereich, state);
    },
  });
  applyInitialReveal(root);
  initInteractiveFeynmanCards(root, cardEntries, lernbereich, aiAccess);
  getUserFeynmanProficiency().then((proficiency) => {
    if (!proficiency.ok) return;
    root.querySelectorAll("[data-fy-check-viewport][data-check-id]").forEach((section) => {
      const rate = extractFeynmanProficiencyRate(proficiency.data, section.dataset.checkId);
      updateRateBadge(section.querySelector(".check-card__rate-badge"), rate);
    });
  });
  enhanceSpeechInputs(root, ".fy-explain-input");
  await renderMath(root);
}
