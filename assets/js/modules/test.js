import { getChecksByLernbereich } from "../data/checks-repo.js?v=20260523-checks-url-fix";
import { awardXp, recordUserActivity, getUserTestProficiency, extractTestProficiencyRate, extractCheckLastTaskScore } from "../platform/progress-client.js?v=20261213-ohne-flashcards";
import { formatCheckNumber, renderCheckMetaRowMarkup } from "./ui/check-meta.js";
import { renderKopfKreise } from "./ui/kopf-verlauf.js?v=20261212-feinschliff";
import { attachFreeCompletionControl } from "./ui/feed-card-controls.js?v=20261213-ohne-flashcards";
import { enhanceCheckJumpNav } from "./ui/check-jump-nav.js";
import { initCheckStage } from "./ui/check-stage.js?v=20261130-buehne";
import { showTaskCompletionPopup } from "./ui/task-completion-popup.js?v=20261213-ohne-flashcards";

const TEST_STATE_PREFIX = "test-state-v1";
const TAB_SCOPE_SESSION_KEY = "mathechecks.tabScope.v1";
const TEST_QUESTION_SECONDS = 20;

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
  return `${TEST_STATE_PREFIX}::${getTabScopeId()}::${lernbereich || "unknown"}`;
}

function loadTestState(lernbereich) {
  try {
    const raw = window.localStorage.getItem(getStateKey(lernbereich));
    if (!raw) return { selectedCheckId: null };
    const parsed = JSON.parse(raw);
    return {
      selectedCheckId:
        parsed && typeof parsed.selectedCheckId === "string" ? parsed.selectedCheckId : null,
    };
  } catch {
    return { selectedCheckId: null };
  }
}

function saveTestState(lernbereich, state) {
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
  return `test-check-${toDomIdFragment(checkId) || "item"}`;
}

function renderInfo(root, text) {
  root.innerHTML = `<p style="color:var(--text-dim);line-height:1.6;">${text}</p>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function updateTestRateBadge(badgeEl, rate) {
  if (!badgeEl) return;
  if (rate === null || !Number.isFinite(rate)) {
    badgeEl.textContent = "–";
    badgeEl.removeAttribute("data-has-rate");
    return;
  }
  badgeEl.textContent = `${Math.round(rate)}\u00a0%`;
  badgeEl.setAttribute("data-has-rate", "true");
}

function shuffleArray(items) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildTestSourceUrl(check) {
  const gebiet = encodeURIComponent(String(check?.Gebiet || "").trim());
  const lernbereich = encodeURIComponent(String(check?.Lernbereich || "").trim());
  const checkId = encodeURIComponent(getCheckId(check));
  return `/test/${gebiet}/${lernbereich}/${checkId}.json`;
}

function normalizeQuestion(raw, sourceIndex) {
  const frage = typeof raw?.frage === "string" ? raw.frage.trim() : "";
  const antworten = Array.isArray(raw?.antworten)
    ? raw.antworten.map((item) => (typeof item === "string" ? item.trim() : "")).filter(Boolean)
    : [];
  const fehler = Array.isArray(raw?.fehler)
    ? raw.fehler.map((item) => (typeof item === "string" ? item.trim() : ""))
    : [];
  if (!frage || antworten.length !== 4) return null;
  return { frage, antworten, fehler, sourceIndex };
}

async function loadTestQuestions(check) {
  const response = await fetch(buildTestSourceUrl(check), { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`Test-Quelle nicht erreichbar (${response.status})`);
  }
  const data = await response.json();
  const fragen = Array.isArray(data?.fragen) ? data.fragen : [];
  const normalized = fragen
    .map((raw, index) => normalizeQuestion(raw, index))
    .filter(Boolean);
  if (!normalized.length) {
    throw new Error("Test-Quelle enthält keine gültigen Fragen.");
  }
  return normalized;
}

function buildRun(questions) {
  return shuffleArray(questions).map((question) => {
    // answerOrder[i] = Original-Index der Antwort an Anzeigeposition i (0 = richtig).
    const answerOrder = shuffleArray([0, 1, 2, 3]);
    return { question, answerOrder };
  });
}

function applyInitialReveal(root) {
  if (!root) return;
  root.classList.add("module-root--pending");
  window.setTimeout(() => {
    root.classList.add("module-root--ready");
  }, 85);
}

const ANSWER_LONG_TEXT_THRESHOLD = 55;

// Sichtbare Textlaenge ohne LaTeX-Markup (Befehle/Klammern zaehlen nicht als Anzeigebreite).
function estimateVisibleLength(text) {
  return String(text || "")
    .replaceAll(/\\[()\[\]]/g, "")
    .replaceAll(/\\[a-zA-Z]+/g, "")
    .replaceAll(/[{}_^]/g, "")
    .trim()
    .length;
}

function renderCard(check) {
  const begriff = check.Schlagwort || `Check ${check.Nummer}`;
  const ichKann = check?.["Ich kann"] || "";
  const checkId = getCheckId(check);
  const cardAnchorId = getCheckCardAnchorId(checkId);
  const checkNummer = formatCheckNumber(check?.Nummer);

  return `
    <section id="${escapeHtml(cardAnchorId)}" class="check-viewport-item check-viewport-item--scroll-card" data-test-check-viewport data-check-id="${escapeHtml(checkId)}">
      <article class="check-card check-card--test" data-test-card>
        <div class="check-card__header">
          ${renderCheckMetaRowMarkup({
    numberText: checkNummer,
    titleText: begriff,
    prefix: "Test",
    tone: "test",
    rowClass: "check-card__header-left",
    titleTag: "span",
  })}
          <div class="check-card__header-actions">
            <ol class="check-card__verlauf" data-test-verlauf aria-label="Fragen"></ol>
            <span class="check-card__rate-badge" aria-label="Test-Quote">–</span>
          </div>
        </div>
        <div class="check-card__body">
          <div class="lern-spalte">
            <div data-test-stage="idle">
              <p class="lern-kompetenz">${escapeHtml(ichKann.replace(/\.$/, ""))}</p>
              <p class="lern-hinweis">Wähle je Frage eine Antwort und bestätige mit „Antworten“. Der Ring oben zeigt, wie viel Zeit für die Frage gedacht ist.</p>
              <p class="test-load-error" data-test-load-error role="status"></p>
            </div>
            <div data-test-stage="run" hidden>
              <p class="test-question" data-test-question></p>
              <div class="test-answer-grid" data-test-answers role="radiogroup" aria-label="Antworten"></div>
              <p class="test-feedback" data-test-feedback aria-live="polite"></p>
            </div>
            <div data-test-stage="summary" hidden>
              <p class="test-summary-headline" data-test-summary-headline></p>
              <div class="test-summary-list" data-test-summary-list></div>
            </div>
          </div>
        </div>
        <div class="check-card__fuss">
          <button class="knopf knopf--still" type="button" data-test-skip>Überspringen</button>
          <span class="check-card__fuss-status" data-test-status role="status"></span>
          <button class="knopf knopf--haupt" type="button" data-test-main>Start</button>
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
      const label = `${nummer}. ${check.Schlagwort || "Check"}`;
      const href = `#${getCheckCardAnchorId(checkId)}`;
      const activeClass = checkId === activeCheckId ? " active" : "";
      return `<a class="check-jump-tab${activeClass}" href="${escapeHtml(href)}" data-check-id="${escapeHtml(checkId)}">${escapeHtml(label)}</a>`;
    })
    .join("");

  enhanceCheckJumpNav(navNode);
}

function buildTestCompletionDetails(results, source = "complete") {
  const questionResults = results.map((result) => ({
    sourceIndex: result.sourceIndex,
    correct: Boolean(result.correct),
    answerIndex: result.answerIndex,
    skipped: Boolean(result.skipped),
    timeMs: result.timeMs,
  }));
  const correctCount = questionResults.filter((entry) => entry.correct).length;
  return {
    selfOutcome: source,
    questionResults,
    correctCount,
    totalCount: questionResults.length,
  };
}

// Optionen für den Player (lernen.js): contextKey für die Ereignisse; onProgress(anteil 0–1) je
// beantworteter Frage; onReady(rates, { correctCount, totalCount }) nach der Auswertung statt Haken und Popup.
function initInteractiveTestCards(root, lernbereich, { contextKey = "free", onProgress = null, onReady = null } = {}) {
  const player = typeof onReady === "function";
  const cards = root.querySelectorAll("[data-test-card]");

  cards.forEach((card) => {
    const section = card.closest("[data-test-check-viewport]");
    const checkId = section?.getAttribute("data-check-id") || "";
    const check = section?.__testCheck || null;

    const stageEls = {
      idle: card.querySelector('[data-test-stage="idle"]'),
      run: card.querySelector('[data-test-stage="run"]'),
      summary: card.querySelector('[data-test-stage="summary"]'),
    };
    const mainBtn = card.querySelector("[data-test-main]");
    const skipBtn = card.querySelector("[data-test-skip]");
    const statusEl = card.querySelector("[data-test-status]");
    const verlaufEl = card.querySelector("[data-test-verlauf]");
    const loadErrorEl = card.querySelector("[data-test-load-error]");
    const questionEl = card.querySelector("[data-test-question]");
    const answersEl = card.querySelector("[data-test-answers]");
    const feedbackEl = card.querySelector("[data-test-feedback]");
    const summaryHeadlineEl = card.querySelector("[data-test-summary-headline]");
    const summaryListEl = card.querySelector("[data-test-summary-list]");

    let freeCompletionControl = null;
    let completionRecordPromise = null;
    let latestRates = null;

    let questionsPromise = null;
    let run = [];
    let runIndex = 0;
    let results = [];
    let questionShownAt = 0;
    // Zustand des Kartenfußes: idle → frage → ausgewertet → … → summary (ein Hauptknopf am selben Platz)
    let mode = "idle";

    function setStage(name) {
      for (const [key, el] of Object.entries(stageEls)) {
        if (el) el.hidden = key !== name;
      }
      if (name === "run") {
        card.setAttribute("data-test-run-active", "");
      } else {
        card.removeAttribute("data-test-run-active");
      }
    }

    // Fuß: Überspringen nur bei offener Frage (sonst unsichtbar, Platz bleibt), Hauptknopf je Zustand
    function syncFuss() {
      if (skipBtn) skipBtn.style.visibility = mode === "frage" ? "visible" : "hidden";
      if (!mainBtn) return;
      const last = runIndex + 1 >= run.length;
      const labels = {
        idle: "Start",
        frage: "Antworten",
        ausgewertet: last ? "Zur Auswertung" : "Nächste Frage",
        summary: "Neuer Durchlauf",
      };
      mainBtn.textContent = labels[mode] || "Start";
      mainBtn.disabled = mode === "frage" && !answersEl?.querySelector(".test-answer.is-gewaehlt");
    }

    function renderVerlauf() {
      if (!verlaufEl) return;
      if (!run.length) {
        verlaufEl.replaceChildren();
        return;
      }
      const zustaende = run.map((_, index) => {
        const result = results[index];
        if (result) return result.correct ? "richtig" : "falsch";
        return index === runIndex && mode === "frage" ? "aktiv" : "offen";
      });
      renderKopfKreise(verlaufEl, zustaende, { sekunden: mode === "frage" ? TEST_QUESTION_SECONDS : 0 });
    }

    function ensureQuestions() {
      if (!questionsPromise && check) {
        questionsPromise = loadTestQuestions(check);
      }
      return questionsPromise;
    }

    function renderQuestion() {
      const entry = run[runIndex];
      if (!entry) return;

      mode = "frage";
      if (typeof onProgress === "function") onProgress(runIndex / run.length);
      if (feedbackEl) {
        feedbackEl.innerHTML = "";
        feedbackEl.classList.remove("is-correct", "is-incorrect");
      }
      if (questionEl) questionEl.innerHTML = escapeHtml(entry.question.frage);

      if (answersEl) {
        delete answersEl.dataset.locked;
        answersEl.innerHTML = entry.answerOrder
          .map((originalIndex) => {
            const answerText = entry.question.antworten[originalIndex];
            const longClass = estimateVisibleLength(answerText) > ANSWER_LONG_TEXT_THRESHOLD ? " test-answer--long" : "";
            return `
            <button class="test-answer${longClass}" type="button" role="radio" aria-checked="false" data-test-answer data-original-index="${originalIndex}">
              <span class="test-answer__scroll"><span class="test-answer__text">${escapeHtml(answerText)}</span></span>
            </button>
          `;
          })
          .join("");
      }

      questionShownAt = performance.now();
      renderVerlauf();
      syncFuss();
      card.querySelector(".check-card__body")?.scrollTo({ top: 0 });
      void renderMath(stageEls.run);
    }

    // Antippen wählt nur aus (Fläche in der Systemfarbe); gewertet wird mit „Antworten“.
    function selectAnswer(button) {
      if (mode !== "frage" || !answersEl) return;
      answersEl.querySelectorAll("[data-test-answer]").forEach((answerBtn) => {
        const chosen = answerBtn === button;
        answerBtn.classList.toggle("is-gewaehlt", chosen);
        answerBtn.setAttribute("aria-checked", chosen ? "true" : "false");
      });
      syncFuss();
    }

    function evaluateAnswer() {
      const entry = run[runIndex];
      const button = answersEl?.querySelector(".test-answer.is-gewaehlt");
      if (!entry || !button || mode !== "frage") return;
      answersEl.dataset.locked = "1";

      const chosenOriginalIndex = Number(button.dataset.originalIndex);
      const correct = chosenOriginalIndex === 0;
      const timeMs = Math.round(performance.now() - questionShownAt);

      results.push({
        sourceIndex: entry.question.sourceIndex,
        correct,
        answerIndex: chosenOriginalIndex,
        skipped: false,
        timeMs,
      });

      if (correct && checkId) {
        void awardXp({
          activityType: "test",
          lernbereichSlug: lernbereich,
          checkId,
          units: [{ key: `q${entry.question.sourceIndex}` }],
        });
      }

      answersEl.querySelectorAll("[data-test-answer]").forEach((answerBtn) => {
        answerBtn.disabled = true;
        const originalIndex = Number(answerBtn.dataset.originalIndex);
        if (originalIndex === 0) {
          answerBtn.classList.add("test-answer--correct");
        } else if (answerBtn === button) {
          answerBtn.classList.add("test-answer--wrong");
        } else {
          answerBtn.classList.add("test-answer--muted");
        }
      });

      if (feedbackEl) {
        if (correct) {
          feedbackEl.innerHTML = `<strong>Richtig.</strong>`;
          feedbackEl.classList.add("is-correct");
        } else {
          const fehlerText = entry.question.fehler?.[chosenOriginalIndex - 1] || "";
          feedbackEl.innerHTML = fehlerText
            ? `<strong>Leider falsch.</strong> ${escapeHtml(fehlerText)}`
            : `<strong>Leider falsch.</strong>`;
          feedbackEl.classList.add("is-incorrect");
        }
        void renderMath(feedbackEl);
      }

      mode = "ausgewertet";
      renderVerlauf();
      syncFuss();
      mainBtn?.focus({ preventScroll: true });
    }

    // Überspringen = Frage gilt als falsch beantwortet.
    function recordSkippedQuestion() {
      const entry = run[runIndex];
      if (!entry) return;
      results.push({
        sourceIndex: entry.question.sourceIndex,
        correct: false,
        answerIndex: null,
        skipped: true,
        timeMs: Math.round(performance.now() - questionShownAt),
      });
    }

    function nextQuestion() {
      runIndex += 1;
      if (runIndex >= run.length) {
        if (typeof onProgress === "function") onProgress(1);
        finishRun();
        return;
      }
      renderQuestion();
    }

    function renderSummary() {
      const correctCount = results.filter((result) => result.correct).length;
      if (summaryHeadlineEl) {
        summaryHeadlineEl.textContent = `${correctCount} von ${results.length} Fragen richtig`;
      }
      if (summaryListEl) {
        summaryListEl.innerHTML = run
          .map((entry, index) => {
            const result = results[index];
            const correctAnswer = entry.question.antworten[0];
            const chosenAnswer = result?.skipped
              ? "übersprungen"
              : Number.isFinite(result?.answerIndex)
                ? entry.question.antworten[result.answerIndex]
                : "";
            const detail = result?.correct
              ? ""
              : `<p class="test-summary-item__detail"><span class="test-summary-item__label">Deine Antwort:</span> ${escapeHtml(chosenAnswer)}<br><span class="test-summary-item__label">Richtig:</span> ${escapeHtml(correctAnswer)}</p>`;
            return `
              <div class="test-summary-item ${result?.correct ? "test-summary-item--correct" : "test-summary-item--wrong"}">
                <span class="test-summary-item__icon">${result?.correct ? "✓" : "✗"}</span>
                <div class="test-summary-item__content">
                  <p class="test-summary-item__question">${escapeHtml(entry.question.frage)}</p>
                  ${detail}
                </div>
              </div>
            `;
          })
          .join("");
      }
      mode = "summary";
      setStage("summary");
      renderVerlauf();
      syncFuss();
      card.querySelector(".check-card__body")?.scrollTo({ top: 0 });
      void renderMath(stageEls.summary);
    }

    async function recordTestActivityOnce() {
      if (completionRecordPromise) return completionRecordPromise;

      completionRecordPromise = (async () => {
        const before = await getUserTestProficiency();
        const previousRate = before.ok ? extractTestProficiencyRate(before.data, checkId) : null;

        await recordUserActivity({
          activityType: "test",
          lernbereichSlug: lernbereich,
          checkId,
          contextKey,
          details: buildTestCompletionDetails(results, "free_complete"),
        });

        const after = await getUserTestProficiency();
        const newRate = after.ok ? extractTestProficiencyRate(after.data, checkId) : null;
        const runRate = after.ok ? extractCheckLastTaskScore(after.data, checkId) : null;
        updateTestRateBadge(section?.querySelector(".check-card__rate-badge"), newRate);
        latestRates = { previousRate, newRate, runRate };
        return latestRates;
      })();

      return completionRecordPromise;
    }

    async function openFreeCompletionPopup() {
      const rates = latestRates || await recordTestActivityOnce();
      showTaskCompletionPopup({
        mode: "test",
        showQuote: true,
        previousRate: rates.previousRate,
        newRate: rates.newRate,
        runRate: rates.runRate ?? null,
      });
    }

    function ensureFreeCompletionControl(ready = false) {
      if (player) return;
      if (!freeCompletionControl) {
        freeCompletionControl = attachFreeCompletionControl(section, {
          cardSelector: "[data-test-card]",
          onComplete: () => {
            void openFreeCompletionPopup();
          },
        });
      }
      if (freeCompletionControl) freeCompletionControl.setReady(Boolean(ready));
    }

    function finishRun() {
      renderSummary();
      section?.dispatchEvent(new CustomEvent("test:run-finished", {
        detail: { results: results.slice() },
        bubbles: true,
      }));
      const recording = recordTestActivityOnce();
      ensureFreeCompletionControl(true);
      if (player) {
        const summary = { correctCount: results.filter((result) => result.correct).length, totalCount: results.length };
        recording.then((rates) => onReady(rates, summary), () => onReady(null, summary));
      }
    }

    function resetTestCard() {
      results = [];
      runIndex = 0;
      run = [];
      mode = "idle";
      completionRecordPromise = null;
      latestRates = null;
      if (freeCompletionControl) freeCompletionControl.setReady(false);
      if (answersEl) delete answersEl.dataset.locked;
      setStage("idle");
      renderVerlauf();
      syncFuss();
    }

    async function startRun() {
      if (mainBtn) mainBtn.disabled = true;
      if (loadErrorEl) loadErrorEl.textContent = "";

      let questions;
      try {
        questions = await ensureQuestions();
      } catch (error) {
        console.error("Test-Fragen konnten nicht geladen werden:", error);
        questionsPromise = null;
        if (mainBtn) mainBtn.disabled = false;
        if (loadErrorEl) loadErrorEl.textContent = "Die Testfragen konnten gerade nicht geladen werden. Bitte versuche es erneut.";
        return;
      }

      completionRecordPromise = null;
      latestRates = null;
      if (freeCompletionControl) freeCompletionControl.setReady(false);
      run = buildRun(questions);
      runIndex = 0;
      results = [];
      setStage("run");
      renderQuestion();
    }

    ensureFreeCompletionControl(false);
    syncFuss();

    // Ein Hauptknopf am selben Platz: Start → Antworten → Nächste Frage → … → Zur Auswertung → Neuer Durchlauf
    mainBtn?.addEventListener("click", () => {
      if (mode === "idle" || mode === "summary") {
        void startRun();
      } else if (mode === "frage") {
        evaluateAnswer();
      } else if (mode === "ausgewertet") {
        nextQuestion();
      }
    });

    skipBtn?.addEventListener("click", () => {
      if (mode !== "frage") return;
      recordSkippedQuestion();
      nextQuestion();
    });

    answersEl?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-test-answer]");
      if (!button || button.disabled) return;
      selectAnswer(button);
    });

    // Enter bestätigt (wie „Prüfen“ im Training); auf einer Antwort erst auswählen, dann bestätigen.
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" || event.defaultPrevented || mode === "idle" || mode === "summary") return;
      if (event.target.closest?.("[data-test-main], [data-test-skip]")) return;
      const answer = event.target.closest?.("[data-test-answer]");
      if (answer && mode === "frage") {
        event.preventDefault();
        selectAnswer(answer);
        evaluateAnswer();
        return;
      }
      if (mainBtn && !mainBtn.disabled) {
        event.preventDefault();
        mainBtn.click();
      }
    });

    section?.addEventListener("test:reset-request", resetTestCard);
  });
}

function bindCheckPositionPersistence(root, lernbereich, state) {
  const cards = root.querySelectorAll("[data-test-check-viewport][data-check-id]");
  cards.forEach((card) => {
    const checkId = card.getAttribute("data-check-id") || "";
    if (!checkId) return;

    const remember = () => {
      state.selectedCheckId = checkId;
      saveTestState(lernbereich, state);
    };

    card.addEventListener("pointerdown", remember);
    card.addEventListener("focusin", remember);
    card.addEventListener("click", remember);
  });
}

export async function initTestModule({ root, lernbereich, preferredCheckId = "" }) {
  if (!lernbereich) {
    renderInfo(root, "Kein Lernbereich gesetzt (data-lernbereich fehlt).");
    return;
  }

  const checks = await getChecksByLernbereich(lernbereich);
  if (checks.length === 0) {
    renderInfo(root, `Keine Checks fuer Lernbereich "${lernbereich}" gefunden.`);
    return;
  }

  const byId = new Map(checks.map((check) => [getCheckId(check), check]));
  const state = loadTestState(lernbereich);
  const navNode = document.getElementById("test-jump-nav");
  const hasPreferred = typeof preferredCheckId === "string" && preferredCheckId.trim() !== "";

  const preferredSelected = hasPreferred ? byId.get(preferredCheckId.trim()) : null;
  const selectedCheckId =
    (preferredSelected && getCheckId(preferredSelected)) || state.selectedCheckId || getCheckId(checks[0]);
  state.selectedCheckId = selectedCheckId;
  saveTestState(lernbereich, state);

  renderJumpNav(navNode, checks, selectedCheckId);
  root.innerHTML = checks.map((check) => renderCard(check)).join("");
  root.querySelectorAll("[data-test-check-viewport][data-check-id]").forEach((section) => {
    section.__testCheck = byId.get(section.dataset.checkId) || null;
  });

  initCheckStage({
    root,
    navNode,
    sections: root.querySelectorAll("[data-test-check-viewport][data-check-id]"),
    checks,
    preferredCheckId: preferredSelected ? selectedCheckId : "",
    lastCheckId: selectedCheckId,
    onChange: (checkId) => {
      state.selectedCheckId = checkId;
      saveTestState(lernbereich, state);
    },
  });
  applyInitialReveal(root);
  initInteractiveTestCards(root, lernbereich);
  getUserTestProficiency().then((proficiency) => {
    if (!proficiency.ok) return;
    root.querySelectorAll("[data-test-check-viewport][data-check-id]").forEach((section) => {
      const rate = extractTestProficiencyRate(proficiency.data, section.dataset.checkId);
      updateTestRateBadge(section.querySelector(".check-card__rate-badge"), rate);
    });
  });
  bindCheckPositionPersistence(root, lernbereich, state);
  await renderMath(root);
}

// Eine Testkarte für einen einzelnen Check (Player, Format „Festigen“, lernen.js).
export async function renderTestCardForCheck(host, check, { contextKey = "free", onProgress = null, onReady = null } = {}) {
  if (!host || !check) return null;
  host.innerHTML = renderCard(check);
  const section = host.querySelector("[data-test-check-viewport]");
  if (section) section.__testCheck = check;
  initInteractiveTestCards(host, check.Lernbereich || "", { contextKey, onProgress, onReady });
  getUserTestProficiency().then((proficiency) => {
    if (!proficiency.ok) return;
    updateTestRateBadge(host.querySelector(".check-card__rate-badge"), extractTestProficiencyRate(proficiency.data, getCheckId(check)));
  });
  await renderMath(host);
  return section;
}
