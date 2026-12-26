import { getChecksByLernbereich } from "../data/checks-repo.js?v=20261221-blatt";
import { recordUserActivity, getUserRecallProficiency, extractRecallProficiencyRate, extractCheckLastTaskScore } from "../platform/progress-client.js?v=20261221-blatt";
import { createRunXpTracker } from "../platform/xp-awards.js?v=20261221-blatt";
import { getSupabaseClient, getSupabaseRuntimeConfig } from "../platform/supabase-client.js?v=20261221-blatt";
import { updateRateBadge, renderRateBadgeMarkup } from "./ui/check-meta.js?v=20261213-quote";
import { isAiEvaluationBlocked, renderAiEvaluationGateMarkup, resolveAiEvaluationAccess } from "./ui/ai-eval-gate.js?v=20261226-recall";
import { initCheckStage } from "./ui/check-stage.js?v=20261226-rahmen";
import { enhanceSpeechInputs, stopActiveSpeechInput } from "./ui/speech-input.js?v=20261212-spalten";
import { renderKopfPhasen } from "./ui/kopf-verlauf.js?v=20261212-feinschliff";
import { zeigeModulAbschluss } from "./ui/modul-abschluss.js?v=20261225-behauptung";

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

// Recall zeigt die Frage zum Tipp; ohne Frage das Stichwort (cue), das sonst nur die Werkzeugleiste nutzt.
function normalizeTipp(raw) {
  if (raw && typeof raw === "object") {
    const frage = typeof raw.frage === "string" ? raw.frage.trim() : "";
    return {
      cue: frage || (typeof raw.cue === "string" ? raw.cue.trim() : ""),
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

// Eine Frage: Frage als Überschrift, darunter ein Schreibfeld. Zu sehen ist immer nur eine.
function renderFragenMarkup(items, cardAnchorId) {
  const entries = items.length ? items : [{ cue: "", response: "" }];
  return entries
    .map((item, index) => {
      const inputId = `recall-input-${cardAnchorId}-${index}`;
      return `
        <div data-recall-cue-item data-cue="${escapeHtml(item.cue)}" data-response="${escapeHtml(item.response)}" hidden>
          <label class="lern-frage" for="${inputId}">${item.cue ? escapeHtml(item.cue) : `Punkt ${index + 1}`}</label>
          <span class="answer-field-group answer-field-group--text" data-feld-zustand="offen">
            <textarea class="answer-input recall-input-slot" id="${inputId}" rows="5" maxlength="240" data-answer-text placeholder="Schreib auf, was du noch weißt"></textarea>
          </span>
        </div>
      `;
    })
    .join("");
}

function classifyRecallScore(score) {
  if (score >= RECALL_SCORE_THRESHOLDS.correct) return "richtig";
  if (score >= RECALL_SCORE_THRESHOLDS.partial) return "teilweise";
  return "falsch";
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
      // wie einen KI-Ausfall (erneut versuchen oder selbst vergleichen).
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

// Lesezeit für die Lösungen, bevor die Lücken noch einmal abgefragt werden
const EINPRAEGEN_JE_LUECKE_MS = 3000;
const EINPRAEGEN_MAX_MS = 12000;
const ZUM_ABSCHLUSS_HTML = "Zum Abschluss <span aria-hidden=\"true\">→</span>";

function renderCard(check, aiAccess = null) {
  const checkId = getCheckId(check);
  const cardAnchorId = getCheckCardAnchorId(checkId);
  const fixedTipps = getFixedTipps(check);
  const queryTipps = getQueryTipps(check);
  const evaluationBlocked = isAiEvaluationBlocked(aiAccess);

  return `
    <section id="${escapeHtml(cardAnchorId)}" class="check-viewport-item check-viewport-item--scroll-card" data-recall-check-viewport data-check-id="${escapeHtml(
    checkId
  )}" data-recall-ref-count="${fixedTipps.length}"${evaluationBlocked ? " data-recall-blocked" : ""}>
      <article class="check-card check-card--recall" data-recall-card>
        <div class="check-card__header">
          <span class="check-card__stand" data-recall-stand></span>
          <div class="check-card__header-actions">
            <ol class="check-card__verlauf" data-recall-verlauf aria-label="Ablauf"></ol>
            ${renderRateBadgeMarkup("Recall-Quote")}
          </div>
        </div>
        <div class="check-card__body">
          <div class="lern-spalte">
            <div class="lern-start" data-recall-stage="start">
              <button class="knopf knopf--haupt" type="button" data-recall-start>Start</button>
              ${renderAiEvaluationGateMarkup(aiAccess)}
            </div>
            <div class="recall-fragen feld-bereich" data-recall-stage="abfrage" hidden>
              ${renderFragenMarkup(queryTipps, cardAnchorId)}
            </div>
            <div data-recall-stage="ergebnis" hidden>
              <p class="bilanz-titel" data-recall-titel tabindex="-1"></p>
              <p class="bilanz-auftrag" data-recall-auftrag></p>
              <ul class="bilanz" data-recall-bilanz></ul>
            </div>
          </div>
        </div>
        <div class="check-card__fuss" data-recall-fuss hidden>
          <button class="knopf knopf--still" type="button" data-recall-neben></button>
          <span class="check-card__fuss-status" data-recall-status role="status"></span>
          <button class="knopf knopf--haupt" type="button" data-recall-main></button>
        </div>
      </article>
    </section>
  `;
}

function computeRecallImprovementScore(firstScore, bestScore) {
  const first = Number(firstScore);
  const best = Number(bestScore);
  if (!Number.isFinite(first) || !Number.isFinite(best)) return 0;
  const boundedFirst = Math.max(0, Math.min(1, first));
  const boundedBest = Math.max(boundedFirst, Math.min(1, best));
  return boundedFirst + (boundedBest - boundedFirst) * RECALL_IMPROVEMENT_WEIGHT;
}

// Eine Zeile der Auswertung: Zeichen, Frage, eigene Antwort, Rückmeldung, Lösung.
// lage: richtig | teilweise | falsch | "" (ohne Wertung). verdeckt: Die Lösung wartet hinter einem Knopf; ihr Platz ist frei.
function renderBilanzZeile({ item, antwort, lage = "", hinweis = "", verdeckt = false }) {
  return `
    <li class="bilanz__zeile" data-lage="${lage}">
      <div>
        <p class="bilanz__frage">${escapeHtml(item.cue)}</p>
        <p class="bilanz__detail">${antwort ? `Deine Antwort: <span class="mathjax_ignore">${escapeHtml(antwort)}</span>` : "Nicht beantwortet"}</p>
        ${hinweis ? `<p class="bilanz__detail">${escapeHtml(hinweis)}</p>` : ""}
        <div class="bilanz__loesung"${verdeckt ? " data-verdeckt" : ""}>
          <p class="bilanz__detail" tabindex="-1">Lösung: <b>${escapeHtml(item.response)}</b></p>
          ${verdeckt ? '<button class="knopf" type="button" data-recall-loesung>Lösung zeigen</button>' : ""}
        </div>
      </div>
    </li>
  `;
}

// Rohdaten des Durchgangs für den Taskscore (nur bewertete Punkte). Lösungen erscheinen erst nach dem ersten
// Versuch, deshalb gilt kein Punkt als aufgelöst.
function buildRecallCompletionDetails(states) {
  const model = states.find((state) => state.model)?.model;
  return {
    selfOutcome: "free_complete",
    itemScores: states.map((state) => computeRecallImprovementScore(state.firstScore, state.bestScore)),
    rawItemScores: states.map((state) => Number(state.rawScore) || 0),
    firstItemScores: states.map((state) => Number(state.firstScore)),
    bestItemScores: states.map((state) => Number(state.bestScore)),
    itemAttempts: states.map((state) => state.attempts),
    itemRevealed: states.map(() => false),
    checkableCount: states.length,
    revealedCount: 0,
    ...(model ? { model } : {}),
  };
}

// Ablauf einer Karte (docs/plattform/quoten.md, „Recall-Quote“):
//   Start → Fragen (Runde 1, alle) → KI-Auswertung → Ergebnis mit Lösungen zu den Lücken
//   → Fragen (nächste Runde, nur die Lücken) → Auswertung → … → Modulabschluss.
// Der erste Durchgang zählt, spätere Runden verbessern ihn wie ein zweiter Versuch im Training.
// Ohne KI-Auswertung (kein Konto, Tageslimit, Ausfall): Lösungen zum Selbstvergleich, ohne Wertung.
function initInteractiveRecallCards(root, lernbereich, { contextKey = "free" } = {}) {
  root.querySelectorAll("[data-recall-card]").forEach((card) => {
    const section = card.closest("[data-recall-check-viewport]");
    const checkId = section?.getAttribute("data-check-id") || "";
    const check = section?.__recallCheck || null;
    const blocked = Boolean(section?.hasAttribute("data-recall-blocked"));

    const stageEls = {
      start: card.querySelector('[data-recall-stage="start"]'),
      abfrage: card.querySelector('[data-recall-stage="abfrage"]'),
      ergebnis: card.querySelector('[data-recall-stage="ergebnis"]'),
    };
    const standEl = card.querySelector("[data-recall-stand]");
    const titelEl = card.querySelector("[data-recall-titel]");
    const bilanzEl = card.querySelector("[data-recall-bilanz]");
    const fussEl = card.querySelector("[data-recall-fuss]");
    const auftragEl = card.querySelector("[data-recall-auftrag]");
    const mainBtn = card.querySelector("[data-recall-main]");
    const nebenBtn = card.querySelector("[data-recall-neben]");
    const statusEl = card.querySelector("[data-recall-status]");
    const verlaufEl = card.querySelector("[data-recall-verlauf]");
    const itemEls = Array.from(card.querySelectorAll("[data-recall-cue-item]"));
    const inputOf = (index) => itemEls[index].querySelector(".recall-input-slot");
    const alle = itemEls.map((_, index) => index);

    let runde = 0;
    let offen = []; // Indizes der Fragen dieser Runde
    let position = 0;
    let states = [];
    let busy = false;
    let abgeschlossen = false;
    let warteTimer = null;
    let hauptAktion = null;
    let nebenAktion = null;
    let recordPromise = null;
    const xpRun = createRunXpTracker("recall", () => ({ lernbereich, checkId }));

    const istBewertet = (state) => hasRecallEvaluationScore(state?.firstScore);
    const sitzt = (score) => hasRecallEvaluationScore(score) && Number(score) >= RECALL_SCORE_THRESHOLDS.correct;
    const luecken = () => alle.filter((index) => istBewertet(states[index]) && !sitzt(states[index].rawScore));

    /* ── Anzeige ── */

    function setStage(name) {
      for (const [key, el] of Object.entries(stageEls)) {
        if (el) el.hidden = key !== name;
      }
      // Vor dem Start steht nur der Startknopf in der Karte
      fussEl.hidden = name === "start";
      if (name === "start") standEl.textContent = itemEls.length === 1 ? "1 Frage" : `${itemEls.length} Fragen`;
      if (name === "ergebnis") standEl.textContent = blocked ? "Vergleich" : "Auswertung";
    }

    function setStatus(text = "") {
      statusEl.textContent = text;
    }

    function setKnoepfe({ haupt, neben = null }) {
      stopWarten();
      hauptAktion = haupt.aktion;
      mainBtn.innerHTML = haupt.html;
      nebenAktion = neben?.aktion || null;
      nebenBtn.hidden = !neben;
      if (neben) nebenBtn.innerHTML = neben.html;
    }

    function setVerlauf(aktiv, anteil) {
      const phasen = ["Abfragen", blocked ? "Vergleichen" : "Lücken"];
      renderKopfPhasen(verlaufEl, phasen.map((label, index) => ({
        label,
        status: index < aktiv ? "erledigt" : index === aktiv ? "aktiv" : "offen",
        ...(index === aktiv && Number.isFinite(anteil) ? { anteil } : {}),
      })));
    }

    // Lesezeit auf dem Hauptknopf: gesperrt, füllt sich, dann frei.
    function warteKnopf(durationMs) {
      mainBtn.disabled = true;
      void mainBtn.offsetWidth;
      mainBtn.style.setProperty("--wartezeit", `${durationMs}ms`);
      mainBtn.classList.add("knopf--wartet");
      warteTimer = window.setTimeout(stopWarten, durationMs);
    }

    function stopWarten() {
      window.clearTimeout(warteTimer);
      mainBtn.classList.remove("knopf--wartet");
      mainBtn.disabled = busy;
    }

    // Neue Ansicht: Die Karte beginnt oben; am Handy scrollt die Seite statt der Karte
    function zeigeAnfang(el) {
      card.querySelector(".check-card__body")?.scrollTo({ top: 0 });
      el?.scrollIntoView({ block: "nearest" });
    }

    /* ── Fragen ── */

    function starteRunde(indizes) {
      runde += 1;
      offen = indizes;
      position = 0;
      offen.forEach((index) => {
        inputOf(index).value = "";
        inputOf(index).readOnly = false;
      });
      setStage("abfrage");
      zeigeFrage();
    }

    function zeigeFrage() {
      const letzte = position === offen.length - 1;
      const aktuell = offen[position];
      itemEls.forEach((el, index) => { el.hidden = index !== aktuell; });

      standEl.innerHTML = `Frage ${position + 1} <small>von ${offen.length}</small>`;
      setVerlauf(runde === 1 ? 0 : 1, (position + 1) / offen.length);
      setStatus();
      setKnoepfe({
        haupt: letzte
          ? blocked
            ? { html: "Lösungen ansehen", aktion: zeigeVergleich }
            : { html: "Mit KI auswerten", aktion: () => void werteAus() }
          : { html: "Weiter", aktion: () => geheZu(position + 1) },
        neben: position > 0 ? { html: "← Zurück", aktion: () => geheZu(position - 1) } : null,
      });
      zeigeAnfang(itemEls[aktuell]);
      inputOf(aktuell).focus({ preventScroll: true });
    }

    function geheZu(neu) {
      stopActiveSpeechInput();
      position = neu;
      zeigeFrage();
    }

    /* ── Auswertung ── */

    // Leere Felder zählen ohne KI-Anfrage als nicht gewusst.
    async function werteAus() {
      stopActiveSpeechInput();
      const items = itemEls.map((el, index) => ({
        cue: el.dataset.cue || "",
        response: el.dataset.response || "",
        student: inputOf(index).value.trim(),
      }));
      const beantwortet = offen.filter((index) => items[index].student);

      let evalData = { results: [], model: "" };
      if (beantwortet.length) {
        busy = true;
        mainBtn.disabled = true;
        nebenBtn.disabled = true;
        mainBtn.textContent = "MatheChecks prüft …";
        setStatus();
        offen.forEach((index) => { inputOf(index).readOnly = true; });
        card.classList.add("check-card--ai-busy");

        evalData = await evaluateRecallItems(items, beantwortet.map((index) => index + 1));

        busy = false;
        mainBtn.disabled = false;
        nebenBtn.disabled = false;
        card.classList.remove("check-card--ai-busy");
        if (!evalData) {
          offen.forEach((index) => { inputOf(index).readOnly = false; });
          setStatus("Die KI-Auswertung war gerade nicht möglich.");
          setKnoepfe({
            haupt: { html: "Erneut versuchen", aktion: () => void werteAus() },
            neben: { html: "Selbst vergleichen", aktion: zeigeVergleich },
          });
          return;
        }
      }

      offen.forEach((index) => {
        const state = states[index];
        const leer = !items[index].student;
        const result = leer ? { score: 0 } : evalData.results.find((entry) => Number(entry?.nr) === index + 1);
        state.unchecked = !result || Boolean(result.unchecked) || typeof result.score !== "number";
        state.antwort = items[index].student;
        state.reason = result?.reason || "";
        if (state.unchecked) return;
        const score = Math.max(0, Math.min(1, result.score));
        state.attempts += 1;
        state.rawScore = score;
        if (!istBewertet(state)) state.firstScore = score;
        state.bestScore = Math.max(Number(state.bestScore) || 0, score);
        if (evalData.model) state.model = evalData.model;
      });

      xpRun.sync(states.map((state) => (
        istBewertet(state) ? computeRecallImprovementScore(state.firstScore, state.bestScore) : null
      )));
      zeigeErgebnis();
    }

    // Zeilen der Auswertung; was noch fehlt, steht oben, damit man es sich einprägen kann
    function renderBilanz(zeilen) {
      bilanzEl.innerHTML = [...zeilen.filter((zeile) => zeile.lage !== "richtig"), ...zeilen.filter((zeile) => zeile.lage === "richtig")]
        .map(renderBilanzZeile)
        .join("");
      zeigeAnfang(titelEl);
      titelEl.focus({ preventScroll: true });
      void renderMath(bilanzEl);
    }

    function bilanzZeile(index) {
      const state = states[index];
      const item = { cue: itemEls[index].dataset.cue || `Punkt ${index + 1}`, response: itemEls[index].dataset.response || "" };
      if (state.unchecked) {
        return { item, antwort: state.antwort, hinweis: "Diese Antwort konnte nicht automatisch bewertet werden." };
      }
      const lage = classifyRecallScore(state.rawScore);
      return {
        item,
        antwort: state.antwort,
        lage,
        hinweis: lage === "richtig" || !state.antwort ? "" : state.reason,
        // Teilweise richtig: in der ersten Runde erst nur der Hinweis
        verdeckt: lage === "teilweise" && runde === 1,
      };
    }

    function zeigeErgebnis() {
      setStage("ergebnis");
      const offeneLuecken = luecken();
      const gewusst = alle.filter((index) => sitzt(states[index].bestScore)).length;
      titelEl.textContent = `${gewusst} von ${alle.length} gewusst`;
      if (!offeneLuecken.length) {
        auftragEl.textContent = gewusst < alle.length ? "" : runde === 1 ? "Alles gewusst." : "Jetzt sitzt alles.";
        setVerlauf(2);
        setKnoepfe({ haupt: { html: ZUM_ABSCHLUSS_HTML, aktion: () => void zeigeAbschluss() } });
        void recordOnce();
      } else {
        const eine = offeneLuecken.length === 1;
        const nochmal = "Gleich wirst du noch einmal danach gefragt.";
        if (gewusst) {
          auftragEl.textContent = `Präg dir die ${eine ? "Lücke" : "Lücken"} ein. ${nochmal}`;
        } else {
          titelEl.textContent = `Präg dir die ${eine ? "Antwort" : "Antworten"} ein`;
          auftragEl.textContent = nochmal;
        }
        setVerlauf(1, runde === 1 ? 0 : undefined);
        setKnoepfe({
          haupt: { html: eine ? "Lücke abfragen" : "Lücken abfragen", aktion: () => starteRunde(luecken()) },
          neben: { html: ZUM_ABSCHLUSS_HTML, aktion: () => void zeigeAbschluss() },
        });
        warteKnopf(Math.min(EINPRAEGEN_MAX_MS, offeneLuecken.length * EINPRAEGEN_JE_LUECKE_MS));
      }
      setStatus();
      renderBilanz(alle.map(bilanzZeile));
    }

    // Selbstvergleich ohne KI: eigene Antwort und Lösung untereinander, ohne Wertung
    function zeigeVergleich() {
      stopActiveSpeechInput();
      const inRunde = new Set(offen);
      setStage("ergebnis");
      titelEl.textContent = "Vergleiche selbst";
      auftragEl.textContent = "Was stimmt schon, was fehlt noch?";
      setVerlauf(1);
      setStatus();
      setKnoepfe({ haupt: { html: ZUM_ABSCHLUSS_HTML, aktion: () => void zeigeAbschluss() } });
      renderBilanz(alle.map((index) => (inRunde.has(index)
        ? { ...bilanzZeile(index), antwort: inputOf(index).value.trim(), lage: "", hinweis: "", verdeckt: false }
        : bilanzZeile(index))));
    }

    /* ── Abschluss ── */

    function recordOnce() {
      recordPromise ||= (async () => {
        const details = buildRecallCompletionDetails(states.filter(istBewertet));
        const before = await getUserRecallProficiency();
        const previousRate = before.ok ? extractRecallProficiencyRate(before.data, checkId) : null;
        await recordUserActivity({ activityType: "recall", lernbereichSlug: lernbereich, checkId, contextKey, details });
        const after = await getUserRecallProficiency();
        const newRate = after.ok ? extractRecallProficiencyRate(after.data, checkId) : null;
        const runRate = after.ok ? extractCheckLastTaskScore(after.data, checkId) : null;
        updateRateBadge(section?.querySelector(".check-card__rate-badge"), newRate);
        return { previousRate, newRate, runRate };
      })();
      return recordPromise;
    }

    async function zeigeAbschluss() {
      const gewertet = states.some(istBewertet);
      // Nach dem Speichern bleibt nur der Abschluss: Eine weitere Runde würde nicht mehr zählen.
      if (!abgeschlossen) {
        abgeschlossen = true;
        setKnoepfe({ haupt: { html: ZUM_ABSCHLUSS_HTML, aktion: () => void zeigeAbschluss() } });
      }
      let ergebnis = { text: "Diesmal ohne KI-Auswertung. Der Durchgang zählt nicht für deine Quote." };
      if (gewertet) {
        mainBtn.disabled = true;
        const rates = await recordOnce();
        mainBtn.disabled = false;
        const sofort = states.filter((state) => sitzt(state.firstScore)).length;
        const amEnde = states.filter((state) => sitzt(state.bestScore)).length;
        ergebnis = {
          lauf: rates.runRate ?? null,
          vorher: rates.previousRate ?? null,
          nachher: rates.newRate ?? null,
          text: amEnde > sofort
            ? `${sofort} von ${alle.length} sofort gewusst, am Ende ${amEnde} von ${alle.length}.`
            : `${sofort} von ${alle.length} gewusst.`,
        };
      }
      zeigeModulAbschluss(card, { modul: "recall", check, ergebnis, onWiederholen: neuerDurchgang });
    }

    function neuerDurchgang() {
      runde = 0;
      abgeschlossen = false;
      recordPromise = null;
      states = alle.map(() => ({ attempts: 0, rawScore: null, firstScore: null, bestScore: null, reason: "", model: "", unchecked: false, antwort: "" }));
      xpRun.reset();
      starteRunde(alle);
    }

    /* ── Ereignisse ── */

    mainBtn.addEventListener("click", () => {
      if (!mainBtn.disabled && !busy) hauptAktion?.();
    });
    nebenBtn.addEventListener("click", () => {
      if (!busy) nebenAktion?.();
    });
    card.querySelector("[data-recall-start]")?.addEventListener("click", neuerDurchgang);

    itemEls.forEach((_, index) => {
      // Enter führt zur nächsten Frage; die KI-Auswertung startet nur über den Knopf (Einwilligung).
      inputOf(index).addEventListener("keydown", (event) => {
        if (event.key !== "Enter" || event.shiftKey || event.isComposing || event.target.readOnly) return;
        event.preventDefault();
        if (position < offen.length - 1) geheZu(position + 1);
        else mainBtn.focus();
      });
    });

    bilanzEl.addEventListener("click", (event) => {
      const loesung = event.target.closest("[data-recall-loesung]")?.closest(".bilanz__loesung");
      if (!loesung) return;
      loesung.removeAttribute("data-verdeckt");
      loesung.querySelector("p").focus({ preventScroll: true });
    });

    setStage("start");
    setVerlauf(0, 0);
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
  const hasPreferred = typeof preferredCheckId === "string" && preferredCheckId.trim() !== "";

  const preferredSelected = hasPreferred ? byId.get(preferredCheckId.trim()) : null;
  const selectedCheckId =
    (preferredSelected && getCheckId(preferredSelected)) || state.selectedCheckId || getCheckId(checks[0]);
  state.selectedCheckId = selectedCheckId;
  saveRecallState(lernbereich, state);

  const aiAccess = await resolveAiEvaluationAccess("recall_evaluate");

  root.innerHTML = checks.map((check) => renderCard(check, aiAccess)).join("");
  root.querySelectorAll("[data-recall-check-viewport][data-check-id]").forEach((section) => {
    section.__recallCheck = byId.get(section.dataset.checkId) || null;
  });
  initCheckStage({
    root,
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
      updateRateBadge(section.querySelector(".check-card__rate-badge"), rate);
    });
  });
  enhanceSpeechInputs(root, ".recall-input-slot");
  bindCheckPositionPersistence(root, lernbereich, state);
  await renderMath(root);
}
