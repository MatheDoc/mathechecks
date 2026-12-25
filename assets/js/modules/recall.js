import { getChecksByLernbereich } from "../data/checks-repo.js?v=20261221-blatt";
import { recordUserActivity, getUserRecallProficiency, extractRecallProficiencyRate, extractCheckLastTaskScore } from "../platform/progress-client.js?v=20261221-blatt";
import { createRunXpTracker } from "../platform/xp-awards.js?v=20261221-blatt";
import { getSupabaseClient, getSupabaseRuntimeConfig } from "../platform/supabase-client.js?v=20261221-blatt";
import { formatCheckNumber, renderCheckMetaRowMarkup, updateRateBadge, renderRateBadgeMarkup } from "./ui/check-meta.js?v=20261213-quote";
import { isAiEvaluationBlocked, renderAiEvaluationGateMarkup, resolveAiEvaluationAccess } from "./ui/ai-eval-gate.js?v=20261221-blatt";
import { enhanceCheckJumpNav } from "./ui/check-jump-nav.js";
import { initCheckStage } from "./ui/check-stage.js?v=20261130-buehne";
import { enhanceSpeechInputs, stopActiveSpeechInput } from "./ui/speech-input.js?v=20261212-spalten";
import { renderFreitextFeldMarkup, resetFreitextFeld, setFeldRueckmeldung, setFeldZustand, showFeldLoesung } from "./ui/freitext-feld.js?v=20261212-fy1";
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

// Abfragepunkt: Frage (oder Stichwort), Freitextfeld in Tinte (Feldbaustein des Trainings, task-render.css) und eine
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
    placeholder: "Deine Antwort, sonst leer lassen",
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

// Fragen einzeln nacheinander; mit ?fragen=alle zum Vergleich alle auf einmal.
const FRAGEN_EINZELN = new URLSearchParams(window.location.search).get("fragen") !== "alle";
// Lesezeit für die Lösungen, bevor die Lücken noch einmal abgefragt werden
const EINPRAEGEN_JE_LUECKE_MS = 3000;
const EINPRAEGEN_MAX_MS = 12000;
const ZUM_ABSCHLUSS_HTML = "Zum Abschluss <span aria-hidden=\"true\">→</span>";

function renderCard(check, aiAccess = null) {
  const begriff = check?.recall?.begriff || check.Schlagwort || `Check ${check.Nummer}`;
  const checkId = getCheckId(check);
  const cardAnchorId = getCheckCardAnchorId(checkId);
  const checkNummer = formatCheckNumber(check?.Nummer);
  const fixedTipps = getFixedTipps(check);
  const queryTipps = getQueryTipps(check);
  const evaluationBlocked = isAiEvaluationBlocked(aiAccess);

  return `
    <section id="${escapeHtml(cardAnchorId)}" class="check-viewport-item check-viewport-item--scroll-card" data-recall-check-viewport data-check-id="${escapeHtml(
    checkId
  )}" data-recall-ref-count="${fixedTipps.length}"${evaluationBlocked ? " data-recall-blocked" : ""}>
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
            ${renderRateBadgeMarkup("Recall-Quote")}
          </div>
        </div>
        <div class="check-card__body">
          <div class="lern-spalte">
            <div class="lern-start" data-recall-stage="start">
              <button class="knopf knopf--haupt" type="button" data-recall-start>Start</button>
            </div>
            <div data-recall-stage="abfrage" hidden>
              <p class="lern-auftrag" data-recall-auftrag aria-live="polite"></p>
              <div class="recall-cue-list feld-bereich" data-recall-cue-list>
                ${renderCueItemsMarkup(queryTipps, cardAnchorId)}
              </div>
            </div>
          </div>
        </div>
        <div class="check-card__fuss">
          <button class="knopf knopf--still" type="button" data-recall-neben hidden></button>
          <span class="check-card__fuss-status" data-recall-status role="status"></span>
          ${evaluationBlocked ? `<template data-recall-gate>${renderAiEvaluationGateMarkup(aiAccess)}</template>` : ""}
          <button class="knopf knopf--haupt" type="button" data-recall-main></button>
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

function showPunktLoesung(itemEl) {
  const badge = showFeldLoesung(itemEl, itemEl?.dataset.response || "");
  if (badge) void renderMath(badge);
}

// Ergebnis eines Punkts: richtig grün; teilweise gelb mit Hinweis und Auge (Lösung auf Wunsch, nur in der
// ersten Runde); sonst rot mit Lösung. Leer gelassen: nur die Lösung, ohne Rot.
function zeigePunktErgebnis(itemEl, state, { hinweisZuerst }) {
  const input = itemEl.querySelector(".recall-input-slot");
  input.readOnly = true;
  if (state.unchecked) {
    showPunktLoesung(itemEl);
    setFeldZustand(itemEl, "fertig");
    setFeldRueckmeldung(itemEl, "Dieser Punkt konnte nicht automatisch bewertet werden.", "neutral");
    return;
  }
  const { cls } = classifyRecallScore(state.rawScore);
  if (!state.leer) {
    input.classList.add({ correct: "is-correct", partial: "is-partial", wrong: "is-incorrect" }[cls]);
    setFeldRueckmeldung(itemEl, state.reason, cls);
  }
  if (cls === "partial" && hinweisZuerst) {
    setFeldZustand(itemEl, "falsch");
    return;
  }
  setFeldZustand(itemEl, "fertig");
  if (cls !== "correct") showPunktLoesung(itemEl);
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
    const gateHtml = card.querySelector("template[data-recall-gate]")?.innerHTML || "";

    const stageEls = {
      start: card.querySelector('[data-recall-stage="start"]'),
      abfrage: card.querySelector('[data-recall-stage="abfrage"]'),
    };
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
    }

    function setStatus(text = "") {
      if (!statusEl) return;
      if (text) statusEl.textContent = text;
      else statusEl.innerHTML = blocked ? gateHtml : "";
    }

    function setKnoepfe({ haupt, neben = null }) {
      stopWarten();
      hauptAktion = haupt.aktion;
      mainBtn.innerHTML = haupt.html;
      mainBtn.style.visibility = haupt.html ? "visible" : "hidden";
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

    function scrollNachOben() {
      card.querySelector(".check-card__body")?.scrollTo({ top: 0 });
    }

    /* ── Fragen ── */

    function starteRunde(indizes) {
      runde += 1;
      offen = indizes;
      position = 0;
      offen.forEach((index) => {
        inputOf(index).value = "";
        resetFreitextFeld(itemEls[index]);
      });
      setStage("abfrage");
      zeigeFragen();
    }

    function zeigeFragen({ fokus = true } = {}) {
      const einzeln = FRAGEN_EINZELN;
      const letzte = !einzeln || position === offen.length - 1;
      const sichtbar = new Set(einzeln ? [offen[position]] : offen);
      itemEls.forEach((el, index) => { el.hidden = !sichtbar.has(index); });

      auftragEl.textContent = einzeln
        ? `Frage ${position + 1} von ${offen.length}`
        : runde === 1 ? "Was weißt du?" : "Weißt du es jetzt?";
      setVerlauf(runde === 1 ? 0 : 1, einzeln ? (position + 1) / offen.length : undefined);
      setStatus();
      setKnoepfe({
        haupt: letzte
          ? blocked
            ? { html: "Lösungen ansehen", aktion: zeigeVergleich }
            : { html: "Mit KI auswerten", aktion: () => void werteAus() }
          : { html: "Weiter", aktion: () => geheZu(position + 1) },
        neben: einzeln && position > 0 ? { html: "← Zurück", aktion: () => geheZu(position - 1) } : null,
      });
      scrollNachOben();
      if (fokus) inputOf(offen[position]).focus({ preventScroll: true });
    }

    function geheZu(neu) {
      stopActiveSpeechInput();
      position = neu;
      zeigeFragen();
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
        state.leer = leer;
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

    function zeigeErgebnis() {
      const inRunde = new Set(offen);
      itemEls.forEach((el, index) => {
        el.hidden = false;
        if (inRunde.has(index)) zeigePunktErgebnis(el, states[index], { hinweisZuerst: runde === 1 });
      });

      const offeneLuecken = luecken();
      const gewusst = alle.filter((index) => sitzt(states[index].bestScore)).length;
      if (!offeneLuecken.length) {
        auftragEl.textContent = gewusst < alle.length ? "Das war die Auswertung." : runde === 1 ? "Alles gewusst." : "Jetzt sitzt alles.";
        setVerlauf(2);
        setKnoepfe({ haupt: { html: ZUM_ABSCHLUSS_HTML, aktion: () => void zeigeAbschluss() } });
        void recordOnce();
      } else {
        const einpraegen = offeneLuecken.length === 1 ? "Präg dir die Lücke ein." : "Präg dir die Lücken ein.";
        auftragEl.textContent = gewusst ? `${gewusst} von ${alle.length} gewusst. ${einpraegen}` : "Präg dir die Antworten ein.";
        setVerlauf(1, runde === 1 ? 0 : undefined);
        setKnoepfe({
          haupt: {
            html: offeneLuecken.length === 1 ? "Lücke abfragen" : "Lücken abfragen",
            aktion: () => starteRunde(luecken()),
          },
          neben: { html: ZUM_ABSCHLUSS_HTML, aktion: () => void zeigeAbschluss() },
        });
        warteKnopf(Math.min(EINPRAEGEN_MAX_MS, offeneLuecken.length * EINPRAEGEN_JE_LUECKE_MS));
      }
      setStatus();
      scrollNachOben();
      void renderMath(stageEls.abfrage);
    }

    // Selbstvergleich ohne KI: Lösungen als Schild unter den eigenen Antworten, ohne Wertung
    function zeigeVergleich() {
      stopActiveSpeechInput();
      const inRunde = new Set(offen);
      itemEls.forEach((el, index) => {
        el.hidden = false;
        if (!inRunde.has(index)) return;
        inputOf(index).readOnly = true;
        showPunktLoesung(el);
        setFeldZustand(el, "fertig");
      });
      auftragEl.textContent = "Vergleiche deine Antworten mit den Lösungen.";
      setVerlauf(1);
      setStatus();
      setKnoepfe({ haupt: { html: ZUM_ABSCHLUSS_HTML, aktion: () => void zeigeAbschluss() } });
      scrollNachOben();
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
      states = alle.map(() => ({ attempts: 0, rawScore: null, firstScore: null, bestScore: null, reason: "", model: "", unchecked: false, leer: false }));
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

    itemEls.forEach((itemEl, index) => {
      // Enter führt zur nächsten Frage; die KI-Auswertung startet nur über den Knopf (Einwilligung).
      inputOf(index).addEventListener("keydown", (event) => {
        if (!FRAGEN_EINZELN || event.key !== "Enter" || event.shiftKey || event.isComposing || event.target.readOnly) return;
        event.preventDefault();
        if (position < offen.length - 1) geheZu(position + 1);
        else mainBtn.focus();
      });
      // Auge (teilweise richtig): Lösung als Schild, die eigene Eingabe bleibt stehen
      itemEl.querySelector("[data-feld-auge]")?.addEventListener("click", () => {
        showPunktLoesung(itemEl);
        setFeldZustand(itemEl, "fertig");
      });
    });

    setVerlauf(0, 0);
    setStatus();
    setKnoepfe({ haupt: { html: "", aktion: null } });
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
  root.querySelectorAll("[data-recall-check-viewport][data-check-id]").forEach((section) => {
    section.__recallCheck = byId.get(section.dataset.checkId) || null;
  });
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
      updateRateBadge(section.querySelector(".check-card__rate-badge"), rate);
    });
  });
  enhanceSpeechInputs(root, ".recall-input-slot");
  bindCheckPositionPersistence(root, lernbereich, state);
  await renderMath(root);
}
