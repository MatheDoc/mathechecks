import { getChecksByLernbereich } from "../data/checks-repo.js?v=20260523-checks-url-fix";
import { recordUserActivity, getUserRecallProficiency, extractRecallProficiencyRate, extractCheckLastTaskScore } from "../platform/progress-client.js?v=20261121-feed-simple";
import { createRunXpTracker } from "../platform/xp-awards.js?v=20261121-feed-simple";
import { getSupabaseClient, getSupabaseRuntimeConfig } from "../platform/supabase-client.js?v=20260520-feed-loading";
import { formatCheckNumber, renderCheckMetaRowMarkup } from "./ui/check-meta.js";
import { isAiEvaluationBlocked, renderAiEvaluationGateMarkup, resolveAiEvaluationAccess } from "./ui/ai-eval-gate.js?v=20261007-ai-gate-timeout";
import { attachFreeCompletionControl } from "./ui/feed-card-controls.js?v=20261206-kein-haken";
import { enhanceCheckJumpNav } from "./ui/check-jump-nav.js";
import { initCheckStage } from "./ui/check-stage.js?v=20261130-buehne";
import { enhanceSpeechInputs, stopActiveSpeechInput } from "./ui/speech-input.js?v=20261201-tab-skip";
import { showTaskCompletionPopup } from "./ui/task-completion-popup.js?v=20261130-auto-popup";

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

function renderCueItemsMarkup(items, cardAnchorId) {
  return items
    .map((item, index) => {
      const inputId = `recall-input-${cardAnchorId}-${index}`;
      const label = item.cue ? escapeHtml(item.cue) : `Punkt ${index + 1}`;
      const solutionText = escapeHtml(item.response);
      return `
        <div class="recall-cue-item recall-tipp" data-recall-cue-item data-cue="${escapeHtml(item.cue)}" data-response="${escapeHtml(item.response)}">
          <label class="recall-cue-item__label recall-tipp__cue" for="${inputId}">${label}</label>
          <div class="recall-response-cell">
            <textarea class="recall-input-slot answer-input" id="${inputId}" rows="1" maxlength="240" data-recall-slot="${index}" placeholder="Tipp"></textarea>
            <div class="task-feedback recall-inline-feedback" data-recall-feedback hidden></div>
            <div class="solution recall-inline-solution" data-recall-solution hidden><span class="solution-badge">${solutionText}</span></div>
            <button class="answer-reveal-request" type="button" data-recall-show-solution hidden>Lösung anzeigen</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderBlockedCueItemsMarkup(items, aiAccess) {
  const gateMarkup = renderAiEvaluationGateMarkup(aiAccess);
  const entries = items.length ? items : [{ cue: "" }];
  return entries
    .map((item, index) => {
      const label = item.cue ? escapeHtml(item.cue) : `Punkt ${index + 1}`;
      return `
        <div class="recall-cue-item recall-tipp">
          <span class="recall-cue-item__label recall-tipp__cue">${label}</span>
          <div class="recall-response-cell">${gateMarkup}</div>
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

const RECALL_DELAY_MS = 5000;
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
  const cueItemsMarkup = evaluationBlocked
    ? renderBlockedCueItemsMarkup(queryTipps, aiAccess)
    : queryTipps.length
      ? renderCueItemsMarkup(queryTipps, cardAnchorId)
      : `
        <div class="recall-cue-item recall-tipp" data-recall-cue-item data-cue="" data-response="">
          <span class="recall-cue-item__label recall-tipp__cue">Punkt 1</span>
          <div class="recall-response-cell">
            <textarea class="recall-input-slot answer-input" rows="1" maxlength="240" data-recall-slot="0" placeholder="Was fällt dir ein?"></textarea>
          </div>
        </div>
      `;

  return `
    <section id="${escapeHtml(cardAnchorId)}" class="check-viewport-item check-viewport-item--scroll-card" data-recall-check-viewport data-check-id="${escapeHtml(
    checkId
  )}" data-recall-ref-count="${fixedTipps.length}">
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
            <span class="check-card__rate-badge" aria-label="Recall-Quote">–</span>
          </div>
        </div>
        <div class="check-card__body">
        <div class="recall-focus">
          <p class="recall-competence">${escapeHtml(ichKann.replace(/\.$/, ""))}</p>
        </div>
        <div data-recall-stage="recall">
          <div data-recall-idle>
            <div class="recall-action-row">
              <button class="module-action-button" type="button" data-recall-start>Start</button>
            </div>
          </div>
          <div data-recall-active hidden>
            <p class="recall-prompt">Welche Tipps fallen dir dazu ein?</p>
            <div class="recall-timer-bar" data-recall-timer-bar="recall">
              <div class="recall-timer-bar__fill" data-recall-timer-fill="recall"></div>
            </div>
            <div class="recall-action-row">
              <button class="module-action-button module-action-button--locked" type="button" data-recall-to-memorize disabled>Zu den Tipps</button>
            </div>
          </div>
        </div>

        <div data-recall-stage="memorize" hidden>
          <p class="recall-prompt">Merke dir jetzt die wichtigsten Tipps.</p>
          <div class="recall-timer-bar" data-recall-timer-bar="memorize">
            <div class="recall-timer-bar__fill" data-recall-timer-fill="memorize"></div>
          </div>
          ${fixedTipps.length ? kernpunkteMarkup : noRefsNote}
          <div class="recall-action-row">
            <button class="module-action-button module-action-button--locked" type="button" data-recall-to-retrieve disabled>Jetzt abfragen</button>
          </div>
        </div>

        <div data-recall-stage="retrieve" hidden>
          <p class="recall-prompt">Welche Tipps kannst du abrufen?</p>
          <div class="recall-cue-list check-card__runtime-task" data-recall-cue-list>
            ${cueItemsMarkup}
          </div>
          <div class="recall-action-row">
            ${evaluationBlocked && player
    ? `<button class="module-action-button" type="button" data-recall-close>Recall abschließen</button>`
    : `<button class="module-action-button${evaluationBlocked ? " module-action-button--locked" : ""}" type="button" data-recall-to-compare${evaluationBlocked ? " disabled" : ""}>Antworten auswerten</button>`}
          </div>
          <div data-recall-eval-status class="recall-eval-status"></div>
        </div>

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

function revealComparePanel(comparePanel) {
  if (!comparePanel) return;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  comparePanel.hidden = false;

  const cardBody = comparePanel.closest(".check-card")?.querySelector(".check-card__body");
  const scrollTarget = comparePanel.querySelector(".recall-divider") || comparePanel;
  if (cardBody) {
    const bodyRect = cardBody.getBoundingClientRect();
    const targetRect = scrollTarget.getBoundingClientRect();
    const top = cardBody.scrollTop + (targetRect.top - bodyRect.top) - 10;

    cardBody.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }
}

function computeRecallImprovementScore(firstScore, bestScore) {
  const first = Number(firstScore);
  const best = Number(bestScore);
  if (!Number.isFinite(first) || !Number.isFinite(best)) return 0;
  const boundedFirst = Math.max(0, Math.min(1, first));
  const boundedBest = Math.max(boundedFirst, Math.min(1, best));
  return boundedFirst + (boundedBest - boundedFirst) * RECALL_IMPROVEMENT_WEIGHT;
}

const RECALL_INPUT_STATE_CLASSES = [
  "recall-input-slot--partial",
  "recall-input-slot--unchecked",
  "is-correct",
  "is-incorrect",
  "is-partial",
];

function resetRecallInputEvaluation(root) {
  root?.querySelectorAll?.("[data-recall-cue-item]").forEach((itemEl) => {
    const input = itemEl.querySelector(".recall-input-slot");
    const feedback = itemEl.querySelector("[data-recall-feedback]");
    const solution = itemEl.querySelector("[data-recall-solution]");
    const revealButton = itemEl.querySelector("[data-recall-show-solution]");

    input?.classList.remove(...RECALL_INPUT_STATE_CLASSES);
    input?.removeAttribute("data-recall-evaluation");
    if (feedback) {
      feedback.textContent = "";
      feedback.hidden = true;
      feedback.classList.remove("is-correct", "is-incorrect", "is-neutral", "is-partial");
    }
    if (solution) solution.hidden = true;
    if (revealButton) {
      revealButton.hidden = true;
      revealButton.onclick = null;
    }
  });
}

function applyRecallInputEvaluations(cueItemEls, finalItems, itemStates, onStateChange = null) {
  cueItemEls.forEach((itemEl, index) => {
    const input = itemEl.querySelector(".recall-input-slot");
    const feedback = itemEl.querySelector("[data-recall-feedback]");
    const solution = itemEl.querySelector("[data-recall-solution]");
    const revealButton = itemEl.querySelector("[data-recall-show-solution]");
    if (!input) return;
    input.classList.remove(...RECALL_INPUT_STATE_CLASSES);
    if (feedback) {
      feedback.textContent = "";
      feedback.hidden = true;
      feedback.classList.remove("is-correct", "is-incorrect", "is-neutral", "is-partial");
    }
    if (solution) solution.hidden = true;
    if (revealButton) {
      revealButton.hidden = true;
      revealButton.onclick = null;
    }

    const item = finalItems[index];
    const state = itemStates[index];
    if (!item || item.unchecked) {
      input.classList.add("recall-input-slot--unchecked");
      input.dataset.recallEvaluation = "unchecked";
      if (feedback) {
        feedback.textContent = "Dieser Punkt konnte nicht automatisch bewertet werden.";
        feedback.classList.add("is-neutral");
        feedback.hidden = false;
      }
      return;
    }

    const verdict = classifyRecallScore(item.score);
    if (verdict.cls === "correct") {
      input.classList.add("is-correct");
    } else if (verdict.cls === "partial") {
      input.classList.add("is-partial", "recall-input-slot--partial");
    } else {
      input.classList.add("is-incorrect");
    }
    input.dataset.recallEvaluation = verdict.cls;

    if (feedback && item.reason) {
      feedback.textContent = item.reason;
      feedback.classList.add(verdict.cls === "correct" ? "is-correct" : verdict.cls === "partial" ? "is-partial" : "is-incorrect");
      feedback.hidden = false;
    }

    if (solution) {
      solution.hidden = verdict.cls !== "correct" && !state?.revealed;
      void renderMath(solution);
    }

    if (revealButton && solution && verdict.cls !== "correct" && !state?.revealed) {
      revealButton.hidden = false;
      revealButton.onclick = () => {
        if (state) state.revealed = true;
        solution.hidden = false;
        revealButton.hidden = true;
        void renderMath(solution);
        if (typeof onStateChange === "function") onStateChange();
      };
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
      recall: card.querySelector('[data-recall-stage="recall"]'),
      memorize: card.querySelector('[data-recall-stage="memorize"]'),
      retrieve: card.querySelector('[data-recall-stage="retrieve"]'),
    };

    const recallIdle = card.querySelector("[data-recall-idle]");
    const recallActive = card.querySelector("[data-recall-active]");
    const startBtn = card.querySelector("[data-recall-start]");
    const toMemorizeBtn = card.querySelector("[data-recall-to-memorize]");
    const toRetrieveBtn = card.querySelector("[data-recall-to-retrieve]");
    const toCompareBtn = card.querySelector("[data-recall-to-compare]");
    const comparePanel = card.querySelector("[data-recall-compare-panel]");
    const cueList = card.querySelector("[data-recall-cue-list]");
    const evalStatusEl = card.querySelector("[data-recall-eval-status]");
    const userNotesEl = card.querySelector("[data-recall-user-notes]");
    const closeBtn = card.querySelector("[data-recall-close]");

    function setStage(name) {
      for (const [key, el] of Object.entries(stageEls)) {
        if (el) el.hidden = key !== name;
      }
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

    function runMemorizeReveal() {
      clearMemorizeReveal();
      const tippEls = Array.from(stageEls.memorize?.querySelectorAll("[data-recall-tipp]") || []);
      tippEls.forEach((el) => el.classList.remove("recall-tipp--cue-visible", "recall-tipp--response-visible"));

      if (tippEls.length === 0) {
        startTimerBar("memorize", RECALL_MEMORIZE_DELAY_MS, toRetrieveBtn);
        return;
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        tippEls.forEach((el) => el.classList.add("recall-tipp--cue-visible", "recall-tipp--response-visible"));
        startTimerBar("memorize", RECALL_MEMORIZE_DELAY_MS, toRetrieveBtn, tippEls.length);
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

      startTimerBar("memorize", at, toRetrieveBtn, tippEls.length);
    }

    function goToMemorizeStage() {
      reportProgress(0.3);
      setStage("memorize");
      runMemorizeReveal();
      void renderMath(stageEls.memorize);
    }

    function resetRecallCard() {
      if (comparePanel) comparePanel.hidden = true;
      if (freeCompletionControl) freeCompletionControl.setReady(false);
      completionRecordPromise = null;
      latestRates = null;
      itemStates = [];
      xpRun.reset();
      if (cueList) {
        cueList.querySelectorAll(".recall-input-slot").forEach((el) => { el.value = ""; });
        resetRecallInputEvaluation(cueList);
      }
      if (evalStatusEl) evalStatusEl.innerHTML = "";
      if (userNotesEl) { userNotesEl.hidden = true; userNotesEl.innerHTML = ""; }
      cardEvalState.delete(card);
      section?.dispatchEvent(new CustomEvent("recall:evaluation-ready", { detail: { ready: false }, bubbles: true }));
      if (recallActive) recallActive.hidden = true;
      if (recallIdle) recallIdle.hidden = false;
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

    function startTimerBar(scope, durationMs, btn, segments = 0) {
      const bar = card.querySelector(`[data-recall-timer-bar="${scope}"]`);
      if (bar) {
        if (segments > 1) {
          bar.classList.add("recall-timer-bar--segmented");
          bar.style.setProperty("--recall-segments", String(segments));
        } else {
          bar.classList.remove("recall-timer-bar--segmented");
          bar.style.removeProperty("--recall-segments");
        }
      }
      const fill = card.querySelector(`[data-recall-timer-fill="${scope}"]`);
      if (fill) {
        fill.style.transition = "none";
        fill.style.width = "100%";
        void fill.offsetWidth;
        fill.style.transition = `width ${durationMs}ms linear`;
        fill.style.width = "0%";
      }
      if (btn) {
        btn.disabled = true;
        btn.classList.add("module-action-button--locked");
        setTimeout(() => {
          btn.disabled = false;
          btn.classList.remove("module-action-button--locked");
        }, durationMs);
      }
    }

    // Start button → reveal Kompetenz + timer
    startBtn?.addEventListener("click", () => {
      if (recallIdle) recallIdle.hidden = true;
      if (recallActive) recallActive.hidden = false;
      void renderMath(recallActive);
      startTimerBar("recall", RECALL_DELAY_MS, toMemorizeBtn);
      reportProgress(0.12);
    });

    // Phase 1 → 2
    toMemorizeBtn?.addEventListener("click", () => {
      goToMemorizeStage();
    });

    // Phase 2 → 3
    toRetrieveBtn?.addEventListener("click", () => {
      clearMemorizeReveal();
      if (cueList) {
        cueList.querySelectorAll(".recall-input-slot").forEach((el) => { el.value = ""; });
        resetRecallInputEvaluation(cueList);
      }
      if (comparePanel) comparePanel.hidden = true;
      if (evalStatusEl) evalStatusEl.innerHTML = "";
      if (userNotesEl) { userNotesEl.hidden = true; userNotesEl.innerHTML = ""; }
      cardEvalState.delete(card);
      completionRecordPromise = null;
      latestRates = null;
      itemStates = [];
      xpRun.reset();
      section?.dispatchEvent(new CustomEvent("recall:evaluation-ready", { detail: { ready: false }, bubbles: true }));
      setStage("retrieve");
      reportProgress(0.6);
      ensureItemStates();
      const first = cueList?.querySelector(".recall-input-slot");
      first?.focus();
    });

    // Phase 3: KI-Bewertung + Vergleich + Selbstcheck innerhalb derselben Stage
    toCompareBtn?.addEventListener("click", async () => {
      if (toCompareBtn.disabled) return;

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

      toCompareBtn.disabled = true;
      const originalLabel = toCompareBtn.textContent;
      toCompareBtn.textContent = "MatheChecks prüft ...";
      toCompareBtn.classList.add("module-action-button--ai-busy");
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

      if (evalStatusEl) evalStatusEl.innerHTML = "";
      toCompareBtn.disabled = false;
      toCompareBtn.textContent = originalLabel;
      toCompareBtn.classList.remove("module-action-button--ai-busy");
      card.classList.remove("check-card--ai-busy");

      if (evaluationOk) {
        if (userNotesEl) { userNotesEl.hidden = true; userNotesEl.innerHTML = ""; }

        applyRecallInputEvaluations(cueItemEls, finalItems, states, publishCompletionState);
        publishCompletionState();
      } else {
        if (userNotesEl) { userNotesEl.hidden = true; userNotesEl.innerHTML = ""; }
        if (evalStatusEl && hasScorableItems) {
          evalStatusEl.innerHTML = `<p class="recall-eval-note">Automatische Bewertung war gerade nicht möglich. Die Lösungen werden angezeigt.</p>`;
        }
        if (hasScorableItems) {
          evaluationTargets.forEach(({ item, index }) => {
            const state = states[index];
            if (!state) return;
            state.revealed = true;
            state.rawScore = hasRecallEvaluationScore(state.rawScore) ? Number(state.rawScore) : 0;
            state.effectiveScore = 0;
            state.reason = "Automatische Bewertung war nicht möglich; die Lösung ist eingeblendet.";
            finalItems[index] = {
              ...item,
              score: state.rawScore,
              reason: state.reason,
              unchecked: false,
            };
          });
          applyRecallInputEvaluations(cueItemEls, finalItems, states, publishCompletionState);
          publishCompletionState();
        } else {
          resetRecallInputEvaluation(cueList);
          cardEvalState.delete(card);
          section?.dispatchEvent(new CustomEvent("recall:evaluation-ready", { detail: null, bubbles: true }));
        }
      }

      revealComparePanel(comparePanel);
      void renderMath(stageEls.retrieve);
    });

    card.querySelectorAll("[data-recall-cue-item]").forEach((itemEl, index) => {
      const input = itemEl.querySelector(".recall-input-slot");
      input?.addEventListener("input", () => {
        const states = ensureItemStates();
        const state = states[index];
        if (!state || state.revealed) return;
        state.rawScore = null;
        state.effectiveScore = null;
        state.reason = "";
        const feedback = itemEl.querySelector("[data-recall-feedback]");
        const solution = itemEl.querySelector("[data-recall-solution]");
        const revealButton = itemEl.querySelector("[data-recall-show-solution]");
        input.classList.remove(...RECALL_INPUT_STATE_CLASSES);
        input.removeAttribute("data-recall-evaluation");
        if (feedback) {
          feedback.textContent = "";
          feedback.hidden = true;
          feedback.classList.remove("is-correct", "is-incorrect", "is-neutral", "is-partial");
        }
        if (solution) solution.hidden = true;
        if (revealButton) revealButton.hidden = true;
        publishCompletionState();
      });
    });

    // Player ohne KI-Auswertung (kein Konto, Tageslimit): eigenes Erinnern genügt zum Abschluss.
    closeBtn?.addEventListener("click", () => {
      closeBtn.disabled = true;
      reportProgress(1);
      onReady?.(null, { blocked: true, ready: true, checkableCount: 0 });
    });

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
