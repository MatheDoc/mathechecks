import { getChecksByLernbereich } from "../data/checks-repo.js?v=20261221-blatt";
import { awardXp, recordUserActivity, getUserTestProficiency, extractTestProficiencyRate, extractCheckLastTaskScore } from "../platform/progress-client.js?v=20261221-blatt";
import { updateRateBadge, renderRateBadgeMarkup } from "./ui/check-meta.js?v=20261213-quote";
import { renderKopfKreise } from "./ui/kopf-verlauf.js?v=20261212-feinschliff";
import { initCheckStage } from "./ui/check-stage.js?v=20261226-rahmen";
import { abschlussKnopf, zeigeModulAbschluss } from "./ui/modul-abschluss.js?v=20261225-behauptung";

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
  root.innerHTML = `<p class="module-status">${text}</p>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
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
  const vorlage = raw?.vorlage;
  const varianten = Array.isArray(raw?.varianten) ? raw.varianten : [];
  const hatVarianten = typeof vorlage?.frage === "string" && Array.isArray(vorlage?.antworten) && vorlage.antworten.length === 4 && varianten.length > 0;
  return { frage, antworten, fehler, sourceIndex, ...(hatVarianten ? { vorlage, varianten } : {}) };
}

// Fragen mit Varianten (test/README.md): je Durchlauf eine Wertezeile in die Vorlage einsetzen.
function waehleFassung(question) {
  if (!question.vorlage) return question;
  const zeile = question.varianten[Math.floor(Math.random() * question.varianten.length)];
  const fuelle = (text) => String(text).replace(/\[\[(\w+)\]\]/g, (platzhalter, name) => (name in zeile ? zeile[name] : platzhalter));
  return {
    frage: fuelle(question.vorlage.frage),
    antworten: question.vorlage.antworten.map(fuelle),
    fehler: Array.isArray(question.vorlage.fehler) ? question.vorlage.fehler.map(fuelle) : question.fehler,
    sourceIndex: question.sourceIndex,
  };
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
    return { question: waehleFassung(question), answerOrder };
  });
}

function applyInitialReveal(root) {
  if (!root) return;
  root.classList.add("module-root--pending");
  window.setTimeout(() => {
    root.classList.add("module-root--ready");
  }, 85);
}

function renderCard(check) {
  const checkId = getCheckId(check);
  const cardAnchorId = getCheckCardAnchorId(checkId);

  return `
    <section id="${escapeHtml(cardAnchorId)}" class="check-viewport-item check-viewport-item--scroll-card" data-test-check-viewport data-check-id="${escapeHtml(checkId)}">
      <article class="check-card check-card--test" data-test-card>
        <div class="check-card__header">
          <span class="check-card__stand" data-test-stand></span>
          <div class="check-card__header-actions">
            <ol class="check-card__verlauf" data-test-verlauf aria-label="Fragen"></ol>
            ${renderRateBadgeMarkup("Testquote")}
          </div>
        </div>
        <div class="check-card__body">
          <div class="lern-spalte">
            <div class="lern-start" data-test-stage="idle">
              <button class="knopf knopf--haupt" type="button" data-test-start>Start</button>
              <p class="test-load-error" data-test-load-error role="status"></p>
            </div>
            <div class="test-lauf" data-test-stage="run" hidden>
              <p class="test-question" data-test-question tabindex="-1"></p>
              <div class="test-antworten" data-test-answers role="radiogroup" aria-label="Antworten"></div>
              <p class="test-feedback" data-test-feedback aria-live="polite"></p>
            </div>
            <div data-test-stage="summary" hidden>
              <p class="test-summary-headline" data-test-summary-headline></p>
              <ul class="test-summary-list" data-test-summary-list></ul>
            </div>
          </div>
        </div>
        <div class="check-card__fuss" data-test-fuss hidden>
          <button class="knopf knopf--still" type="button" data-test-skip>Überspringen</button>
          <span class="check-card__fuss-status" data-test-status role="status"></span>
          <button class="knopf knopf--haupt" type="button" data-test-main>Start</button>
        </div>
      </article>
    </section>
  `;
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

// Abschluss (ui/modul-abschluss.js): Auf der Auswertungsseite wird der Hauptknopf zu „Zum Abschluss“.
function initInteractiveTestCards(root, lernbereich, { contextKey = "free" } = {}) {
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
    const standEl = card.querySelector("[data-test-stand]");
    const fussEl = card.querySelector("[data-test-fuss]");
    const mainBtn = card.querySelector("[data-test-main]");
    const skipBtn = card.querySelector("[data-test-skip]");
    const verlaufEl = card.querySelector("[data-test-verlauf]");
    const loadErrorEl = card.querySelector("[data-test-load-error]");
    const questionEl = card.querySelector("[data-test-question]");
    const answersEl = card.querySelector("[data-test-answers]");
    const feedbackEl = card.querySelector("[data-test-feedback]");
    const summaryHeadlineEl = card.querySelector("[data-test-summary-headline]");
    const summaryListEl = card.querySelector("[data-test-summary-list]");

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

    // Links im Kopf: wo man gerade ist. Vor dem Start die Zahl der Fragen (die Fragen des gezeigten Checks sind
    // dann schon geladen, vorladen()).
    function renderStand(anzahl = run.length) {
      if (!standEl) return;
      if (mode === "summary") standEl.textContent = "Auswertung";
      else if (mode === "idle") standEl.textContent = anzahl ? `${anzahl} Fragen` : "";
      else standEl.innerHTML = `Frage ${runIndex + 1} <small>von ${run.length}</small>`;
    }

    // Fuß: Überspringen nur bei offener Frage (sonst unsichtbar, Platz bleibt), Hauptknopf je Zustand.
    // Vor dem Start steht der Startknopf mittig in der Karte, der Fuß fehlt.
    function syncFuss() {
      if (skipBtn) skipBtn.style.visibility = mode === "frage" ? "visible" : "hidden";
      if (fussEl) fussEl.hidden = mode === "idle";
      if (!mainBtn) return;
      const last = runIndex + 1 >= run.length;
      const labels = {
        idle: "Start",
        frage: "Antworten",
        ausgewertet: last ? "Auswerten" : "Nächste Frage",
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
            return `
            <button class="test-answer" type="button" role="radio" aria-checked="false" data-test-answer data-original-index="${originalIndex}">
              <span class="test-answer__text">${escapeHtml(answerText)}</span>
            </button>
          `;
          })
          .join("");
      }

      questionShownAt = performance.now();
      renderVerlauf();
      renderStand();
      // Der Knopf, der hierher geführt hat, ist gleich gesperrt: Tastatur und Vorleseprogramm gehen bei der Frage weiter
      const vomFuss = fussEl?.contains(document.activeElement) || document.activeElement?.matches("[data-test-start]");
      syncFuss();
      card.querySelector(".check-card__body")?.scrollTo({ top: 0 });
      stageEls.run?.classList.add("setzt-formeln");
      void renderMath(stageEls.run).finally(() => {
        stageEls.run?.classList.remove("setzt-formeln");
        questionEl?.scrollIntoView({ block: "nearest" });
        if (vomFuss) questionEl?.focus({ preventScroll: true });
      });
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
        // Schmale Bildschirme: Die Begründung liegt sonst oft unter dem Kartenfuß
        void renderMath(feedbackEl).finally(() => feedbackEl.scrollIntoView({ block: "nearest", behavior: "smooth" }));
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
            const chosenAnswer = Number.isFinite(result?.answerIndex) ? entry.question.antworten[result.answerIndex] : "";
            const detail = result?.correct
              ? ""
              : `<p class="test-summary-item__detail">${result?.skipped ? "Übersprungen" : `Deine Antwort: ${escapeHtml(chosenAnswer)}`}<br>Richtig: <b>${escapeHtml(correctAnswer)}</b></p>`;
            return `
              <li class="test-summary-item ${result?.correct ? "test-summary-item--correct" : "test-summary-item--wrong"}">
                <div>
                  <p class="test-summary-item__question">${escapeHtml(entry.question.frage)}</p>
                  ${detail}
                </div>
              </li>
            `;
          })
          .join("");
      }
      mode = "summary";
      setStage("summary");
      renderVerlauf();
      renderStand();
      syncFuss();
      card.querySelector(".check-card__body")?.scrollTo({ top: 0 });
      summaryHeadlineEl?.scrollIntoView({ block: "nearest" });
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
        updateRateBadge(section?.querySelector(".check-card__rate-badge"), newRate);
        latestRates = { previousRate, newRate, runRate };
        return latestRates;
      })();

      return completionRecordPromise;
    }

    async function zeigeAbschluss() {
      const rates = latestRates || await recordTestActivityOnce();
      const correctCount = results.filter((result) => result.correct).length;
      const totalCount = results.length;
      const lokal = totalCount ? Math.round((correctCount / totalCount) * 100) : null;
      zeigeModulAbschluss(card, {
        modul: "test",
        check,
        ergebnis: {
          lauf: rates?.runRate ?? lokal,
          text: `${correctCount} von ${totalCount} Fragen richtig.`,
          vorher: rates?.previousRate ?? null,
          nachher: rates?.newRate ?? null,
        },
        onWiederholen: () => {
          abschlussKnopf(card, { bereit: false });
          void startRun();
        },
      });
    }

    function finishRun() {
      renderSummary();
      section?.dispatchEvent(new CustomEvent("test:run-finished", {
        detail: { results: results.slice() },
        bubbles: true,
      }));
      void recordTestActivityOnce();
      abschlussKnopf(card, { bereit: true, haupt: mainBtn, onClick: () => void zeigeAbschluss() });
    }

    function resetTestCard() {
      results = [];
      runIndex = 0;
      run = [];
      mode = "idle";
      completionRecordPromise = null;
      latestRates = null;
      abschlussKnopf(card, { bereit: false });
      if (answersEl) delete answersEl.dataset.locked;
      setStage("idle");
      renderVerlauf();
      renderStand();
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
      abschlussKnopf(card, { bereit: false });
      run = buildRun(questions);
      runIndex = 0;
      results = [];
      setStage("run");
      renderQuestion();
    }

    // Fragen des gezeigten Checks laden, bevor „Start“ gedrückt wird; ein Fehler meldet sich erst beim Start
    async function vorladen() {
      try {
        const fragen = await ensureQuestions();
        if (mode === "idle") renderStand(fragen?.length || 0);
      } catch {
        questionsPromise = null;
      }
    }

    syncFuss();
    section?.addEventListener("test:vorladen", () => void vorladen());

    // Startknopf mittig, danach ein Hauptknopf am selben Platz: Antworten → Nächste Frage → … → Auswerten → Zum Abschluss
    mainBtn?.addEventListener("click", () => {
      if (mode === "idle" || mode === "summary") {
        void startRun();
      } else if (mode === "frage") {
        evaluateAnswer();
      } else if (mode === "ausgewertet") {
        nextQuestion();
      }
    });

    const startBtn = card.querySelector("[data-test-start]");
    startBtn?.addEventListener("click", async () => {
      if (startBtn.disabled) return;
      startBtn.disabled = true;
      await startRun();
      startBtn.disabled = false;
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
  const hasPreferred = typeof preferredCheckId === "string" && preferredCheckId.trim() !== "";

  const preferredSelected = hasPreferred ? byId.get(preferredCheckId.trim()) : null;
  const selectedCheckId =
    (preferredSelected && getCheckId(preferredSelected)) || state.selectedCheckId || getCheckId(checks[0]);
  state.selectedCheckId = selectedCheckId;
  saveTestState(lernbereich, state);

  root.innerHTML = checks.map((check) => renderCard(check)).join("");
  root.querySelectorAll("[data-test-check-viewport][data-check-id]").forEach((section) => {
    section.__testCheck = byId.get(section.dataset.checkId) || null;
  });

  // check-stage meldet den ersten Check schon, bevor die Karten bedienbar sind
  let bereit = false;
  let gezeigt = selectedCheckId;
  const vorladen = (checkId) => {
    root.querySelector(`[data-test-check-viewport][data-check-id="${CSS.escape(checkId)}"]`)?.dispatchEvent(new CustomEvent("test:vorladen"));
  };

  initCheckStage({
    root,
    sections: root.querySelectorAll("[data-test-check-viewport][data-check-id]"),
    checks,
    preferredCheckId: preferredSelected ? selectedCheckId : "",
    lastCheckId: selectedCheckId,
    onChange: (checkId) => {
      gezeigt = checkId;
      if (bereit) vorladen(checkId);
      state.selectedCheckId = checkId;
      saveTestState(lernbereich, state);
    },
  });
  applyInitialReveal(root);
  initInteractiveTestCards(root, lernbereich);
  bereit = true;
  vorladen(gezeigt);
  getUserTestProficiency().then((proficiency) => {
    if (!proficiency.ok) return;
    root.querySelectorAll("[data-test-check-viewport][data-check-id]").forEach((section) => {
      const rate = extractTestProficiencyRate(proficiency.data, section.dataset.checkId);
      updateRateBadge(section.querySelector(".check-card__rate-badge"), rate);
    });
  });
  bindCheckPositionPersistence(root, lernbereich, state);
  await renderMath(root);
}
