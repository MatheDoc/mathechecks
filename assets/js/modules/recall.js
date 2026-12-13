import { getChecksByLernbereich } from "../data/checks-repo.js?v=20260523-checks-url-fix";
import { recordUserActivity, getUserRecallProficiency, extractRecallProficiencyRate, extractCheckLastTaskScore } from "../platform/progress-client.js?v=20261213-ohne-flashcards";
import { createRunXpTracker } from "../platform/xp-awards.js?v=20261213-ohne-flashcards";
import { getSupabaseClient, getSupabaseRuntimeConfig } from "../platform/supabase-client.js?v=20260520-feed-loading";
import { formatCheckNumber, renderCheckMetaRowMarkup } from "./ui/check-meta.js";
import { isAiEvaluationBlocked, renderAiEvaluationGateMarkup, resolveAiEvaluationAccess } from "./ui/ai-eval-gate.js?v=20261007-ai-gate-timeout";
import { attachFreeCompletionControl } from "./ui/feed-card-controls.js?v=20261213-ohne-flashcards";
import { enhanceCheckJumpNav } from "./ui/check-jump-nav.js";
import { initCheckStage } from "./ui/check-stage.js?v=20261130-buehne";
import { enhanceSpeechInputs, stopActiveSpeechInput } from "./ui/speech-input.js?v=20261212-spalten";
import { FELD_ERGEBNIS_KLASSEN, renderFreitextFeldMarkup, resetFreitextFeld, setFeldRueckmeldung, setFeldZustand, showFeldLoesung } from "./ui/freitext-feld.js?v=20261212-fy1";
import { renderKopfPhasen } from "./ui/kopf-verlauf.js?v=20261212-feinschliff";
import { showTaskCompletionPopup } from "./ui/task-completion-popup.js?v=20261213-ohne-flashcards";

const RECALL_STATE_PREFIX = "recall-state-v1";
const TAB_SCOPE_SESSION_KEY = "mathechecks.tabScope.v1";
const RECALL_EVALUATION_TIMEOUT_MS = 30000;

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
  return `${RECALL_STATE_PREFIX}::${getTabScopeId()}::${lernbereich || "unknown"}`;
}

function loadRecallState(lernbereich) {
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

function saveRecallState(lernbereich, state) {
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
  return `recall-check-${toDomIdFragment(checkId) || "item"}`;
}

function renderInfo(root, text) {
  root.innerHTML = `<p style="color:var(--text-dim);line-height:1.6;">${text}</p>`;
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

function updateRecallRateBadge(badgeEl, rate) {
  if (!badgeEl) return;
  if (rate === null || !Number.isFinite(rate)) {
    badgeEl.textContent = "–";
    badgeEl.removeAttribute("data-has-rate");
    return;
  }
  badgeEl.textContent = `${Math.round(rate)}\u00a0%`;
  badgeEl.setAttribute("data-has-rate", "true");
}

function renderRecallListMarkup(items, { user = false } = {}) {
  const listClassName = user ? "recall-list recall-list--user" : "recall-list";
  return `
    <ul class="${listClassName}">
      ${items.map((item) => `<li class="recall-list__item">${escapeHtml(item)}</li>`).join("")}
    </ul>
  `;
}

const RECALL_SCORE_THRESHOLDS = { correct: 0.82, partial: 0.65 };
const RECALL_IMPROVEMENT_WEIGHT = 0.5;

function shuffleArray(items) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalizeTipp(raw) {
  if (raw && typeof raw === "object") {
    return {
      cue: typeof raw.cue === "string" ? raw.cue.trim() : "",
      response: typeof raw.response === "string" ? raw.response.trim() : "",
    };
  }
  return { cue: "", response: typeof raw === "string" ? raw.trim() : "" };
}

function getFixedTipps(check) {
  return Array.isArray(check?.Tipps) ? check.Tipps.map(normalizeTipp).filter((tipp) => tipp.response) : [];
}

function getQueryTipps(check) {
  const tipps = getFixedTipps(check);
  const order = String(check?.tippOrder || "shuffle").trim().toLowerCase();
  return order === "fixed" ? tipps : shuffleArray(tipps);
}

function renderTippListMarkup(items) {
  return `
    <ul class="recall-list recall-list--tips recall-list--stepped">
      ${items
      .map((item) => {
        const cueMarkup = item.cue ? `<span class="recall-tipp__cue">${escapeHtml(item.cue)}</span>` : "";
        return `<li class="recall-list__item recall-tipp" data-recall-tipp>${cueMarkup}<span class="recall-tipp__response">${escapeHtml(item.response)}</span></li>`;
      })
      .join("")}
    </ul>
  `;
}


// Abfragepunkt: Stichwort, Freitextfeld in Tinte (Feldbaustein des Trainings, task-render.css) und eine
// Zeile mit reservierter Höhe für die Rückmeldung der KI. Die Lösung kommt als Schild unter das Feld.
function renderCueItemsMarkup(items, cardAnchorId) {
  const entries = items.length ? items : [{ cue: "", response: "" }];
  return entries
    .map((item, index) => {
      const inputId = `recall-input-${cardAnchorId}-${index}`;
      const label = item.cue ? escapeHtml(item.cue) : `Punkt ${index + 1}`;
      return `
        <div class="recall-punkt" data-recall-cue-item data-cue="${escapeHtml(item.cue)}" data-response="${escapeHtml(item.response)}">
          <label class="recall-punkt__cue" for="${inputId}">${label}</label>
          ${renderFreitextFeldMarkup({
    id: inputId,
    inputClass: "recall-input-slot",
    inputAttrs: `data-recall-slot="${index}"`,
    placeholder: item.cue ? "Was fällt dir dazu ein?" : "Was fällt dir ein?",
    maxlength: 240,
    augeLabel: "Lösung zu diesem Punkt zeigen",
  })}
        </div>
      `;
    })
    .join("");
}

function classifyRecallScore(score) {
  if (score >= RECALL_SCORE_THRESHOLDS.correct) return { label: "korrekt", cls: "correct" };
  if (score >= RECALL_SCORE_THRESHOLDS.partial) return { label: "teilweise", cls: "partial" };
  return { label: "nicht erkannt", cls: "wrong" };
}

function hasRecallEvaluationScore(value) {
  return value !== null && value !== undefined && value !== "" && Number.isFinite(Number(value));
}

async function evaluateRecallItems(items, evaluateNrs) {
  let timeoutId = null;
  try {
    const config = getSupabaseRuntimeConfig();
    const baseUrl = String(config.url || "").replace(/\/+$/, "");
    const anonKey = String(config.anonKey || "").trim();
    if (!baseUrl || !anonKey) return null;

    const supabase = await getSupabaseClient();
    const sessionResult = supabase ? await supabase.auth.getSession() : null;
    const accessToken = sessionResult?.data?.session?.access_token;
    if (!accessToken) {
      // Ohne echtes Login keine KI-Bewertung anfragen; Aufrufer behandelt das
      // wie einen KI-Ausfall (Loesungen werden eingeblendet).
      console.warn("MatheChecks: Recall-Bewertung uebersprungen, kein aktives Login.");
      return null;
    }

    const controller = typeof AbortController === "function" ? new AbortController() : null;
    timeoutId = controller
      ? window.setTimeout(() => controller.abort(), RECALL_EVALUATION_TIMEOUT_MS)
      : null;

    const response = await fetch(`${baseUrl}/functions/v1/recall-evaluate`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        apikey: anonKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        items: items.map((item) => ({ cue: item.cue, response: item.response, student: item.student })),
        evaluateNrs: Array.from(evaluateNrs || []).map(Number).filter(Number.isFinite),
      }),
      signal: controller?.signal,
    });

    if (!response.ok) {
      console.warn("MatheChecks: Recall-Bewertung fehlgeschlagen.", response.status, response.statusText);
      return null;
    }

    const data = await response.json();
    if (!data || !Array.isArray(data.results)) {
      return null;
    }

    return data;
  } catch (error) {
    console.warn("MatheChecks: Recall-Bewertung konnte nicht abgerufen werden.", error);
    return null;
  } finally {
    if (timeoutId !== null) window.clearTimeout(timeoutId);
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

const RECALL_MEMORIZE_DELAY_MS = 1000;
const RECALL_TIPP_CUE_REVEAL_MS = 2000;
const RECALL_TIPP_NEXT_REVEAL_MS = 4000;

function renderCard(check, aiAccess = null, { player = false } = {}) {
  const begriff = check?.recall?.begriff || check.Schlagwort || `Check ${check.Nummer}`;
  const ichKann = check?.["Ich kann"] || "";
  const checkId = getCheckId(check);
  const cardAnchorId = getCheckCardAnchorId(checkId);
  const checkNummer = formatCheckNumber(check?.Nummer);
  const fixedTipps = getFixedTipps(check);
  const queryTipps = getQueryTipps(check);
  const kernpunkteMarkup = fixedTipps.length ? renderTippListMarkup(fixedTipps) : "";
  const noRefsNote = `<p class="recall-no-refs">Keine Kernpunkte hinterlegt.</p>`;
  const evaluationBlocked = isAiEvaluationBlocked(aiAccess);

  return `
    <section id="${escapeHtml(cardAnchorId)}" class="check-viewport-item check-viewport-item--scroll-card" data-recall-check-viewport data-check-id="${escapeHtml(
    checkId
  )}" data-recall-ref-count="${fixedTipps.length}"${evaluationBlocked ? " data-recall-blocked" : ""}${player ? " data-recall-player" : ""}>
      <article class="check-card check-card--recall" data-recall-card>
        <div class="check-card__header">
          ${renderCheckMetaRowMarkup({
    numberText: checkNummer,
    titleText: begriff,
    prefix: "Recall",
    tone: "recall",
    rowClass: "check-card__header-left",
    titleTag: "span",
  })}
          <div class="check-card__header-actions">
            <ol class="check-card__verlauf" data-recall-verlauf aria-label="Ablauf"></ol>
            <span class="check-card__rate-badge" aria-label="Recall-Quote">–</span>
          </div>
        </div>
        <div class="check-card__body">
          <div class="lern-spalte">
            <div data-recall-stage="start">
              <p class="lern-kompetenz">${escapeHtml(ichKann.replace(/\.$/, ""))}</p>
              <p class="lern-hinweis">Präg dir zuerst die Tipps zu dieser Kompetenz ein, danach rufst du sie aus dem Gedächtnis ab.</p>
            </div>
            <div data-recall-stage="memorize" hidden>
              <p class="lern-auftrag">Präg dir die Tipps ein.</p>
              ${fixedTipps.length ? kernpunkteMarkup : noRefsNote}
            </div>
            <div data-recall-stage="retrieve" hidden>
              <p class="lern-auftrag">Welche Tipps kannst du abrufen?</p>
              <div class="recall-cue-list feld-bereich" data-recall-cue-list>
                ${renderCueItemsMarkup(queryTipps, cardAnchorId)}
              </div>
            </div>
          </div>
        </div>
        <div class="check-card__fuss">
          <button class="knopf knopf--still" type="button" data-recall-alle-loesungen hidden>Lösungen zeigen</button>
          <span class="check-card__fuss-status" data-recall-status role="status"></span>
          ${evaluationBlocked ? `<template data-recall-gate>${renderAiEvaluationGateMarkup(aiAccess)}</template>` : ""}
          <button class="knopf knopf--haupt" type="button" data-recall-main>Start</button>
        </div>
      </article>
    </section>
  `;
}

function renderJumpNav(navNode, checks, activeCheckId) {
  if (!navNode) return;

  navNode.innerHTML = checks
    .map((check) => {
      const checkId = getCheckId(check);
      const nummer = Number.isFinite(Number(check?.Nummer)) ? Number(check.Nummer) : "";
      const label = `${nummer}. ${check.Schlagwort || check?.recall?.begriff || "Check"}`;
      const href = `#${getCheckCardAnchorId(checkId)}`;
      const activeClass = checkId === activeCheckId ? " active" : "";
      return `<a class="check-jump-tab${activeClass}" href="${escapeHtml(href)}" data-check-id="${escapeHtml(checkId)}">${escapeHtml(label)}</a>`;
    })
    .join("");

  enhanceCheckJumpNav(navNode);
}

function computeRecallImprovementScore(firstScore, bestScore) {
  const first = Number(firstScore);
  const best = Number(bestScore);
  if (!Number.isFinite(first) || !Number.isFinite(best)) return 0;
  const boundedFirst = Math.max(0, Math.min(1, first));
  const boundedBest = Math.max(boundedFirst, Math.min(1, best));
  return boundedFirst + (boundedBest - boundedFirst) * RECALL_IMPROVEMENT_WEIGHT;
}

const RECALL_INPUT_STATE_CLASSES = FELD_ERGEBNIS_KLASSEN;
const setPunktZustand = setFeldZustand;
const setPunktRueckmeldung = setFeldRueckmeldung;

function showPunktLoesung(itemEl) {
  const badge = showFeldLoesung(itemEl, itemEl?.dataset.response || "");
  if (badge) void renderMath(badge);
}

function resetRecallInputEvaluation(root) {
  root?.querySelectorAll?.("[data-recall-cue-item]").forEach((itemEl) => {
    itemEl.querySelector(".recall-input-slot")?.removeAttribute("data-recall-evaluation");
    resetFreitextFeld(itemEl);
  });
}

function applyRecallInputEvaluations(cueItemEls, finalItems, itemStates) {
  cueItemEls.forEach((itemEl, index) => {
    const input = itemEl.querySelector(".recall-input-slot");
    if (!input) return;
    input.classList.remove(...RECALL_INPUT_STATE_CLASSES);
    setPunktRueckmeldung(itemEl);

    const item = finalItems[index];
    const state = itemStates[index];
    if (state?.revealed) {
      showPunktLoesung(itemEl);
      input.readOnly = true;
      setPunktZustand(itemEl, "fertig");
    }
    if (!item || item.unchecked) {
      input.dataset.recallEvaluation = "unchecked";
      setPunktRueckmeldung(itemEl, "Dieser Punkt konnte nicht automatisch bewertet werden.", "neutral");
      return;
    }

    const verdict = classifyRecallScore(item.score);
    input.classList.add(verdict.cls === "correct" ? "is-correct" : verdict.cls === "partial" ? "is-partial" : "is-incorrect");
    input.dataset.recallEvaluation = verdict.cls;
    if (item.reason) setPunktRueckmeldung(itemEl, item.reason, verdict.cls);
    if (verdict.cls === "correct") {
      input.readOnly = true;
      setPunktZustand(itemEl, "fertig");
    } else if (!state?.revealed) {
      setPunktZustand(itemEl, "falsch");
    }
  });
}

function buildRecallCompletionDetails(evalState, source = "complete") {
  const itemScores = Array.isArray(evalState?.itemScores)
    ? evalState.itemScores.filter((score) => Number.isFinite(Number(score))).map(Number)
    : [];
  return {
    selfOutcome: source,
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

// Optionen für den Player (lernen.js): contextKey für die Ereignisse; onProgress(anteil 0–1) für die
// Fortschrittsanzeige; onReady(rates, evalState) statt Abschluss-Haken und Popup, sobald alle Punkte
// erkannt oder aufgedeckt sind (ohne Konto: nach „Recall abschließen“, rates = null, evalState.blocked).
function initInteractiveRecallCards(root, lernbereich, { contextKey = "free", onProgress = null, onReady = null } = {}) {
  const player = typeof onReady === "function";
  const reportProgress = (value) => {
    if (typeof onProgress === "function") onProgress(Math.max(0, Math.min(1, value)));
  };
  const cards = root.querySelectorAll("[data-recall-card]");
  const cardEvalState = new WeakMap();

  cards.forEach((card) => {
    const section = card.closest("[data-recall-check-viewport]");
    const checkId = section?.getAttribute("data-check-id") || "";

    const stageEls = {
      start: card.querySelector('[data-recall-stage="start"]'),
      memorize: card.querySelector('[data-recall-stage="memorize"]'),
      retrieve: card.querySelector('[data-recall-stage="retrieve"]'),
    };

    const mainBtn = card.querySelector("[data-recall-main]");
    const revealAllBtn = card.querySelector("[data-recall-alle-loesungen]");
    const statusEl = card.querySelector("[data-recall-status]");
    const verlaufEl = card.querySelector("[data-recall-verlauf]");
    const cueList = card.querySelector("[data-recall-cue-list]");
    const blocked = section?.hasAttribute("data-recall-blocked");
    const inPlayer = section?.hasAttribute("data-recall-player");

    // Ablauf: idle → einpraegen → abfragen; ein Hauptknopf im Fuß am selben Platz.
    let mode = "idle";
    let busy = false;
    let warteTimer = null;

    function setStage(name) {
      for (const [key, el] of Object.entries(stageEls)) {
        if (el) el.hidden = key !== name;
      }
    }

    function renderVerlauf() {
      const order = ["einpraegen", "abfragen"];
      const labels = { einpraegen: "Einprägen", abfragen: "Abfragen" };
      const activeIndex = order.indexOf(mode);
      renderKopfPhasen(verlaufEl, order.map((key, index) => ({
        label: labels[key],
        status: index < activeIndex ? "erledigt" : index === activeIndex ? "aktiv" : "offen",
      })));
    }

    function setStatus(html = "") {
      if (statusEl) statusEl.innerHTML = html;
    }

    function syncFuss() {
      if (!mainBtn) return;
      const labels = {
        idle: "Start",
        einpraegen: "Jetzt abfragen",
        abfragen: blocked && inPlayer ? "Recall abschließen" : "Auswerten",
      };
      if (!busy) mainBtn.textContent = labels[mode];
      if (mode === "abfragen" && blocked && !inPlayer) mainBtn.disabled = true;
      if (revealAllBtn) revealAllBtn.hidden = !(mode === "abfragen" && blocked);
      setStatus(mode === "abfragen" && blocked ? (card.querySelector("template[data-recall-gate]")?.innerHTML || "") : "");
      renderVerlauf();
    }

    // Wartezeit auf dem Hauptknopf: gesperrt, füllt sich, dann frei.
    function warteKnopf(durationMs) {
      if (!mainBtn) return;
      window.clearTimeout(warteTimer);
      mainBtn.disabled = true;
      mainBtn.classList.remove("knopf--wartet");
      void mainBtn.offsetWidth;
      mainBtn.style.setProperty("--wartezeit", `${Math.max(0, durationMs)}ms`);
      mainBtn.classList.add("knopf--wartet");
      warteTimer = window.setTimeout(() => {
        mainBtn.classList.remove("knopf--wartet");
        mainBtn.disabled = false;
      }, durationMs);
    }

    function stopWarten() {
      window.clearTimeout(warteTimer);
      mainBtn?.classList.remove("knopf--wartet");
      if (mainBtn) mainBtn.disabled = false;
    }

    let freeCompletionControl = null;
    let completionRecordPromise = null;
    let latestRates = null;
    let itemStates = [];
    const xpRun = createRunXpTracker("recall", () => ({ lernbereich, checkId }));

    function ensureItemStates(cueItemEls = Array.from(card.querySelectorAll("[data-recall-cue-item]"))) {
      if (itemStates.length !== cueItemEls.length) {
        itemStates = cueItemEls.map((_, index) => itemStates[index] || {
          attempts: 0,
          rawScore: null,
          firstScore: null,
          bestScore: null,
          effectiveScore: null,
          reason: "",
          model: "",
          revealed: false,
          lastEvaluatedText: null,
        });
      }
      return itemStates;
    }

    function buildEvalState() {
      const cueItemEls = Array.from(card.querySelectorAll("[data-recall-cue-item]"));
      const states = ensureItemStates(cueItemEls);
      const scorable = cueItemEls
        .map((el, index) => ({ el, state: states[index] }))
        .filter(({ el }) => String(el.dataset.response || "").trim());

      const ready = scorable.length > 0 && scorable.every(({ state }) => {
        return Boolean(state?.revealed) || Number(state?.rawScore) >= RECALL_SCORE_THRESHOLDS.correct;
      });

      return {
        ready,
        checkableCount: scorable.length,
        revealedCount: scorable.filter(({ state }) => Boolean(state?.revealed)).length,
        rawItemScores: scorable.map(({ state }) => hasRecallEvaluationScore(state?.rawScore) ? Number(state.rawScore) : 0),
        firstItemScores: scorable.map(({ state }) => hasRecallEvaluationScore(state?.firstScore) ? Number(state.firstScore) : 0),
        bestItemScores: scorable.map(({ state }) => hasRecallEvaluationScore(state?.bestScore) ? Number(state.bestScore) : 0),
        itemAttempts: scorable.map(({ state }) => Math.max(0, Number(state?.attempts) || 0)),
        itemRevealed: scorable.map(({ state }) => Boolean(state?.revealed)),
        itemScores: scorable.map(({ state }) => {
          if (state?.revealed) return 0;
          return computeRecallImprovementScore(state?.firstScore, state?.bestScore);
        }),
        model: scorable.find(({ state }) => state?.model)?.state?.model || "",
      };
    }

    function publishCompletionState() {
      const evalState = buildEvalState();
      xpRun.sync(ensureItemStates().map((state) => (
        state?.revealed || !hasRecallEvaluationScore(state?.firstScore)
          ? null
          : computeRecallImprovementScore(state.firstScore, state.bestScore)
      )));
      if (evalState.checkableCount > 0) {
        cardEvalState.set(card, evalState);
      } else {
        cardEvalState.delete(card);
      }
      section?.dispatchEvent(new CustomEvent("recall:evaluation-ready", { detail: evalState, bubbles: true }));
      ensureFreeCompletionControl(evalState.ready);
      if (player && evalState.checkableCount) {
        const resolved = ensureItemStates().filter((state) => state?.revealed || Number(state?.rawScore) >= RECALL_SCORE_THRESHOLDS.correct).length;
        reportProgress(0.6 + 0.4 * (resolved / evalState.checkableCount));
        if (evalState.ready) {
          void recordRecallActivityOnce().then((rates) => onReady(rates, evalState));
        }
      }
      return evalState;
    }

    async function recordRecallActivityOnce() {
      if (completionRecordPromise) return completionRecordPromise;

      completionRecordPromise = (async () => {
        const evalState = cardEvalState.get(card);
        const details = buildRecallCompletionDetails(evalState, "free_complete");
        if (!Array.isArray(details.itemScores) || details.itemScores.length === 0) {
          latestRates = { previousRate: null, newRate: null };
          return latestRates;
        }

        const before = await getUserRecallProficiency();
        const previousRate = before.ok ? extractRecallProficiencyRate(before.data, checkId) : null;

        await recordUserActivity({
          activityType: "recall",
          lernbereichSlug: lernbereich,
          checkId,
          contextKey,
          details,
        });

        const after = await getUserRecallProficiency();
        const newRate = after.ok ? extractRecallProficiencyRate(after.data, checkId) : null;
        const runRate = after.ok ? extractCheckLastTaskScore(after.data, checkId) : null;
        updateRecallRateBadge(section?.querySelector(".check-card__rate-badge"), newRate);
        latestRates = { previousRate, newRate, runRate };
        return latestRates;
      })();

      return completionRecordPromise;
    }

    async function openFreeCompletionPopup() {
      const rates = latestRates || await recordRecallActivityOnce();
      showTaskCompletionPopup({
        mode: "recall",
        showQuote: true,
        previousRate: rates.previousRate,
        newRate: rates.newRate,
        runRate: rates.runRate ?? null,
      });
    }

    const memorizeRevealTimeouts = [];

    function clearMemorizeReveal() {
      memorizeRevealTimeouts.forEach((id) => window.clearTimeout(id));
      memorizeRevealTimeouts.length = 0;
    }

    // Tipps nacheinander einblenden (Platz ist reserviert, nur die Deckkraft ändert sich);
    // „Jetzt abfragen“ wird frei, wenn alle Tipps zu sehen sind.
    function runMemorizeReveal() {
      clearMemorizeReveal();
      const tippEls = Array.from(stageEls.memorize?.querySelectorAll("[data-recall-tipp]") || []);
      tippEls.forEach((el) => el.classList.remove("recall-tipp--cue-visible", "recall-tipp--response-visible"));

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (tippEls.length === 0 || reduceMotion) {
        tippEls.forEach((el) => el.classList.add("recall-tipp--cue-visible", "recall-tipp--response-visible"));
        warteKnopf(RECALL_MEMORIZE_DELAY_MS);
        return;
      }

      let at = 0;
      tippEls.forEach((el) => {
        const hasCue = Boolean(el.querySelector(".recall-tipp__cue"));
        const revealCueAt = at;
        memorizeRevealTimeouts.push(window.setTimeout(() => {
          el.classList.add("recall-tipp--cue-visible");
          if (!hasCue) el.classList.add("recall-tipp--response-visible");
        }, revealCueAt));
        if (hasCue) {
          memorizeRevealTimeouts.push(window.setTimeout(() => {
            el.classList.add("recall-tipp--response-visible");
          }, revealCueAt + RECALL_TIPP_CUE_REVEAL_MS));
          at = revealCueAt + RECALL_TIPP_CUE_REVEAL_MS + RECALL_TIPP_NEXT_REVEAL_MS;
        } else {
          at = revealCueAt + RECALL_TIPP_NEXT_REVEAL_MS;
        }
      });
      warteKnopf(at);
    }

    function goToMemorizeStage() {
      mode = "einpraegen";
      reportProgress(0.3);
      setStage("memorize");
      card.querySelector(".check-card__body")?.scrollTo({ top: 0 });
      syncFuss();
      runMemorizeReveal();
      void renderMath(stageEls.memorize);
    }

    function clearRetrieve() {
      if (cueList) {
        cueList.querySelectorAll(".recall-input-slot").forEach((el) => { el.value = ""; });
        resetRecallInputEvaluation(cueList);
      }
      cardEvalState.delete(card);
      completionRecordPromise = null;
      latestRates = null;
      itemStates = [];
      xpRun.reset();
      section?.dispatchEvent(new CustomEvent("recall:evaluation-ready", { detail: { ready: false }, bubbles: true }));
    }

    function goToRetrieveStage() {
      clearMemorizeReveal();
      stopWarten();
      clearRetrieve();
      mode = "abfragen";
      setStage("retrieve");
      card.querySelector(".check-card__body")?.scrollTo({ top: 0 });
      syncFuss();
      reportProgress(0.6);
      ensureItemStates();
      cueList?.querySelector(".recall-input-slot")?.focus({ preventScroll: true });
    }

    function resetRecallCard() {
      if (freeCompletionControl) freeCompletionControl.setReady(false);
      clearRetrieve();
      goToMemorizeStage();
    }

    function ensureFreeCompletionControl(ready = false) {
      if (player) return;
      if (!freeCompletionControl) {
        freeCompletionControl = attachFreeCompletionControl(section, {
          cardSelector: "[data-recall-card]",
          onComplete: () => {
            void openFreeCompletionPopup();
          },
        });
      }
      if (freeCompletionControl) freeCompletionControl.setReady(Boolean(ready));
    }

    ensureFreeCompletionControl(false);

    // KI-Bewertung aller neuen oder geänderten Punkte
    async function evaluate() {
      stopActiveSpeechInput();

      const cueItemEls = Array.from(card.querySelectorAll("[data-recall-cue-item]"));
      const states = ensureItemStates(cueItemEls);
      const allItems = cueItemEls.map((el) => ({
        cue: el.dataset.cue || "",
        response: el.dataset.response || "",
        student: el.querySelector(".recall-input-slot")?.value.trim() || "",
      }));
      const evaluationTargets = allItems
        .map((item, index) => ({ item, index }))
        .filter(({ item, index }) => {
          const state = states[index];
          if (!item.response || state?.revealed) return false;
          if (Number(state?.rawScore) >= RECALL_SCORE_THRESHOLDS.correct) return false;
          return !hasRecallEvaluationScore(state?.rawScore) || state?.lastEvaluatedText !== item.student;
        });
      const hasScorableItems = allItems.some((item) => item.response);

      busy = true;
      mainBtn.disabled = true;
      mainBtn.textContent = "MatheChecks prüft …";
      setStatus("");
      card.classList.add("check-card--ai-busy");

      let finalItems = allItems.map((item, index) => ({
        ...item,
        score: hasRecallEvaluationScore(states[index]?.rawScore) ? Number(states[index].rawScore) : 0,
        reason: states[index]?.reason || "",
        unchecked: !hasRecallEvaluationScore(states[index]?.rawScore) && !states[index]?.revealed,
      }));
      let evaluationOk = false;

      if (evaluationTargets.length) {
        const evalData = await evaluateRecallItems(
          allItems,
          evaluationTargets.map(({ index }) => index + 1)
        );
        if (evalData?.results) {
          evaluationTargets.forEach(({ item, index }, targetPos) => {
            const result = evalData.results.find((candidate) => Number(candidate?.nr) === index + 1)
              || evalData.results[targetPos]
              || {};
            const state = states[index];
            const score = typeof result.score === "number" ? Math.max(0, Math.min(1, result.score)) : 0;
            state.attempts += 1;
            state.rawScore = score;
            if (!hasRecallEvaluationScore(state.firstScore)) state.firstScore = score;
            state.bestScore = hasRecallEvaluationScore(state.bestScore) ? Math.max(Number(state.bestScore), score) : score;
            state.effectiveScore = computeRecallImprovementScore(state.firstScore, state.bestScore);
            state.reason = result.reason || "";
            state.model = evalData.model || "";
            state.lastEvaluatedText = item.student;
            finalItems[index] = {
              ...item,
              score,
              reason: result.reason || "",
              unchecked: Boolean(result.unchecked),
            };
          });
          evaluationOk = true;
        }
      } else if (hasScorableItems) {
        evaluationOk = true;
      }

      setStatus("");
      busy = false;
      mainBtn.disabled = false;
      mainBtn.textContent = "Auswerten";
      card.classList.remove("check-card--ai-busy");

      if (evaluationOk) {
        applyRecallInputEvaluations(cueItemEls, finalItems, states);
        publishCompletionState();
      } else if (hasScorableItems) {
        setStatus("Automatische Bewertung war gerade nicht möglich. Die Lösungen sind eingeblendet.");
        evaluationTargets.forEach(({ item, index }) => {
          const state = states[index];
          if (!state) return;
          state.revealed = true;
          state.rawScore = hasRecallEvaluationScore(state.rawScore) ? Number(state.rawScore) : 0;
          state.effectiveScore = 0;
          state.reason = "";
          finalItems[index] = { ...item, score: state.rawScore, reason: "", unchecked: false };
        });
        applyRecallInputEvaluations(cueItemEls, finalItems, states);
        publishCompletionState();
      } else {
        resetRecallInputEvaluation(cueList);
        cardEvalState.delete(card);
        section?.dispatchEvent(new CustomEvent("recall:evaluation-ready", { detail: null, bubbles: true }));
      }
      void renderMath(stageEls.retrieve);
    }

    mainBtn?.addEventListener("click", () => {
      if (mainBtn.disabled || busy) return;
      if (mode === "idle") goToMemorizeStage();
      else if (mode === "einpraegen") goToRetrieveStage();
      else if (mode === "abfragen") {
        if (blocked) {
          // Player ohne KI-Auswertung (kein Konto, Tageslimit): eigenes Erinnern genügt zum Abschluss.
          if (inPlayer) {
            mainBtn.disabled = true;
            reportProgress(1);
            onReady?.(null, { blocked: true, ready: true, checkableCount: 0 });
          }
          return;
        }
        void evaluate();
      }
    });

    // Ohne KI-Auswertung: alle Lösungen als Schild zeigen (nur zum Vergleichen, ohne Wertung)
    revealAllBtn?.addEventListener("click", () => {
      card.querySelectorAll("[data-recall-cue-item]").forEach((itemEl) => {
        if (!itemEl.dataset.response) return;
        showPunktLoesung(itemEl);
        setPunktZustand(itemEl, "fertig");
      });
      revealAllBtn.disabled = true;
    });

    card.querySelectorAll("[data-recall-cue-item]").forEach((itemEl, index) => {
      const input = itemEl.querySelector(".recall-input-slot");
      input?.addEventListener("input", () => {
        const states = ensureItemStates();
        const state = states[index];
        if (!state || state.revealed || input.readOnly) return;
        state.rawScore = null;
        state.effectiveScore = null;
        state.reason = "";
        input.classList.remove(...RECALL_INPUT_STATE_CLASSES);
        input.removeAttribute("data-recall-evaluation");
        setPunktRueckmeldung(itemEl);
        setPunktZustand(itemEl, "offen");
        publishCompletionState();
      });
      // Auge: Lösung dieses Punkts als Schild, die eigene Eingabe bleibt stehen
      itemEl.querySelector("[data-feld-auge]")?.addEventListener("click", () => {
        const state = ensureItemStates()[index];
        if (!state || state.revealed) return;
        state.revealed = true;
        showPunktLoesung(itemEl);
        if (input) input.readOnly = true;
        setPunktZustand(itemEl, "fertig");
        publishCompletionState();
      });
    });

    syncFuss();

    section?.addEventListener("recall:reset-request", resetRecallCard);
  });
}

function bindCheckPositionPersistence(root, lernbereich, state) {
  const cards = root.querySelectorAll("[data-recall-check-viewport][data-check-id]");
  cards.forEach((card) => {
    const checkId = card.getAttribute("data-check-id") || "";
    if (!checkId) return;

    const remember = () => {
      state.selectedCheckId = checkId;
      saveRecallState(lernbereich, state);
    };

    card.addEventListener("pointerdown", remember);
    card.addEventListener("focusin", remember);
    card.addEventListener("click", remember);
  });
}

export async function initRecallModule({ root, lernbereich, preferredCheckId = "" }) {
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
  const state = loadRecallState(lernbereich);
  const navNode = document.getElementById("recall-jump-nav");
  const hasPreferred = typeof preferredCheckId === "string" && preferredCheckId.trim() !== "";

  const preferredSelected = hasPreferred ? byId.get(preferredCheckId.trim()) : null;
  const selectedCheckId =
    (preferredSelected && getCheckId(preferredSelected)) || state.selectedCheckId || getCheckId(checks[0]);
  state.selectedCheckId = selectedCheckId;
  saveRecallState(lernbereich, state);

  renderJumpNav(navNode, checks, selectedCheckId);
  const aiAccess = await resolveAiEvaluationAccess("recall_evaluate");

  root.innerHTML = checks.map((check) => renderCard(check, aiAccess)).join("");
  initCheckStage({
    root,
    navNode,
    sections: root.querySelectorAll("[data-recall-check-viewport][data-check-id]"),
    checks,
    preferredCheckId: preferredSelected ? selectedCheckId : "",
    lastCheckId: selectedCheckId,
    onChange: (checkId) => {
      state.selectedCheckId = checkId;
      saveRecallState(lernbereich, state);
    },
  });
  applyInitialReveal(root);
  initInteractiveRecallCards(root, lernbereich);
  getUserRecallProficiency().then((proficiency) => {
    if (!proficiency.ok) return;
    root.querySelectorAll("[data-recall-check-viewport][data-check-id]").forEach((section) => {
      const rate = extractRecallProficiencyRate(proficiency.data, section.dataset.checkId);
      updateRecallRateBadge(section.querySelector(".check-card__rate-badge"), rate);
    });
  });
  enhanceSpeechInputs(root, ".recall-input-slot");
  bindCheckPositionPersistence(root, lernbereich, state);
  await renderMath(root);
}

// Eine Recall-Karte für einen einzelnen Check (Player, Format „Festigen“, lernen.js).
export function hasRecallForCheck(check) {
  return getFixedTipps(check).length > 0;
}

export async function renderRecallCardForCheck(host, check, { contextKey = "free", onProgress = null, onReady = null } = {}) {
  if (!host || !check) return null;
  const aiAccess = await resolveAiEvaluationAccess("recall_evaluate");
  host.innerHTML = renderCard(check, aiAccess, { player: true });
  initInteractiveRecallCards(host, check.Lernbereich || "", { contextKey, onProgress, onReady });
  getUserRecallProficiency().then((proficiency) => {
    if (!proficiency.ok) return;
    const rate = extractRecallProficiencyRate(proficiency.data, getCheckId(check));
    updateRecallRateBadge(host.querySelector(".check-card__rate-badge"), rate);
  });
  enhanceSpeechInputs(host, ".recall-input-slot");
  await renderMath(host);
  return host.firstElementChild;
}
