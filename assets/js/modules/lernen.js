// Player für Lernformate (Konzept: docs/plattform/lernformate.md, je Format docs/plattform/lernformate/<format>.md).
// Eine Seite für alle Formate und Lernbereiche: /lernen.html?format=<format>&check_id=…
// Formate: check-lernen („Neu lernen“: Video → Warm-Up → Training), check-festigen („Festigen“: Recall → Training → Test).
// Ohne check_id: Auswahl der Checks (?lernbereich=…) bzw. der Lernbereiche.
//
// Aufbau:
// - Ein Format liefert seine Schritte, über next(schritt) die jeweils nächste Aktivität und den Abschluss
//   (Modell für den gemeinsamen Abschlussbildschirm). Der Player kennt keine Fachlogik.
// - Die Aktivitäten rendern die bestehenden Module (video, warmup, training, recall, test) als Einzelkarte;
//   Wertung, XP und Gutschrift laufen dort wie in der Bibliothek, mit dem Format als context_key.
//   Jedes Modul meldet seinen Fortschritt (0–1) für die Streifen der Player-Zeile und „fertig“.
// - Player-Zeile: links ✕ (Beenden), Mitte ein Streifen je Schritt (füllt sich mit dem Fortschritt im Modul,
//   antippen springt zum Schritt), rechts „Weiter“ erst nach dem Abschluss eines Schritts, nach passiven
//   Schritten mit Countdown (sich füllender Knopf, anhaltbar).
// - Fortschritt je Format und Check liegt im Browser (localStorage), damit eine Einheit fortgesetzt werden kann.
import { getChecksByLernbereich } from "../data/checks-repo.js?v=20260523-checks-url-fix";
import { fetchBeispielHtml } from "./beispiel-loader.js?v=20261127-venn";
import { hasVideoForCheck, renderVideoCardForCheck } from "./video.js?v=20261207-player";
import { hasWarmupForCheck, loadWarmupData, renderWarmupForCheck } from "./warmup.js?v=20261213-ohne-flashcards";
import { renderTrainingCardForCheck } from "./training.js?v=20261213-ohne-flashcards";
import { hasRecallForCheck, renderRecallCardForCheck } from "./recall.js?v=20261213-ohne-flashcards";
import { renderTestCardForCheck } from "./test.js?v=20261213-ohne-flashcards";
import { buildTippsList, setToolCheck, setToolModule } from "./ui/tool-panel.js?v=20261213-ohne-flashcards";

const STORAGE_KEY = "mathechecks.lernen.v1";
const COUNTDOWN_SECONDS = 8;

// Schritte (Aktivitäten) aller Formate: Name, Werkzeugleiste (Sperren des Moduls), Übergang.
// countdown: nach dem Abschluss automatisch weiter (passive Schritte); readyOnShow: sofort „fertig“ (Lesen).
const STEPS = {
  video: { label: "Video", tool: "video", countdown: true },
  warmup: { label: "Warm-Up", tool: "warmup", countdown: true },
  beispiel: { label: "Beispiel", tool: "warmup", readyOnShow: true },
  recall: { label: "Recall", tool: "recall" },
  training: { label: "Training", tool: "training" },
  test: { label: "Test", tool: "test" },
};
const stepLabel = (step) => STEPS[step]?.label || step;

function el(tag, className = "", html = null) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== null) node.innerHTML = html;
  return node;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function playerUrl(params) {
  const query = new URLSearchParams(params);
  return `${window.location.pathname}?${query.toString()}`;
}

function lernbereichStartUrl(check) {
  return `/lernbereiche/${check.Gebiet}/${check.Lernbereich}/start.html`;
}

/* ───────────────────────── Fortschritt im Browser ───────────────────────── */

function loadAll() {
  try {
    const raw = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch {
    return {};
  }
}

// status: erledigte Schritte („done“); results: Rückmeldung je Schritt für den Abschluss
function loadProgress(key) {
  const entry = loadAll()[key];
  const ok = entry && typeof entry === "object";
  return {
    status: ok && entry.status ? entry.status : {},
    results: ok && entry.results ? entry.results : {},
    current: ok ? entry.current || "" : "",
    finishedAt: ok ? entry.finishedAt || "" : "",
    // Format-Ereignis erreicht („erarbeitet“, „gefestigt“); einmal gesetzt, sinkt nicht.
    erreicht: ok ? Boolean(entry.erreicht || entry.erarbeitet) : false,
    fill: ok && entry.fill ? entry.fill : {},
  };
}

function saveProgress(key, progress) {
  try {
    const all = loadAll();
    all[key] = { ...progress, updatedAt: new Date().toISOString() };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    /* ohne Speicher läuft die Einheit trotzdem */
  }
}

function readLernbereiche() {
  try {
    const list = JSON.parse(document.getElementById("lernbereiche-feed-data")?.textContent || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

/* ───────────────────────── Formate ───────────────────────── */

function sequence(steps) {
  return (afterStep) => {
    const index = afterStep ? steps.indexOf(afterStep) + 1 : 0;
    return index < steps.length ? steps[index] : null;
  };
}

// „Neu lernen“: Video → Warm-Up → Training, nach Ausbaustand des Checks.
// Ersatz: ohne Video entfällt der Schritt; ohne Warm-Up übernehmen Beispiel und Tipps.
function createCheckLernenFormat(check, { warmupData }) {
  const steps = [];
  if (hasVideoForCheck(check)) steps.push("video");
  steps.push(hasWarmupForCheck(check, warmupData) ? "warmup" : "beispiel");
  steps.push("training");
  return {
    key: "check-lernen",
    title: "Neu lernen",
    steps,
    next: sequence(steps),
    buildFinish: buildCheckLernenFinish,
  };
}

// „Festigen“: Recall → Training → Test (docs/plattform/lernformate/check-festigen.md).
// Ohne Tipps entfällt der Recall.
function createCheckFestigenFormat(check) {
  const steps = [];
  if (hasRecallForCheck(check)) steps.push("recall");
  steps.push("training", "test");
  return {
    key: "check-festigen",
    title: "Festigen",
    steps,
    next: sequence(steps),
    buildFinish: buildCheckFestigenFinish,
  };
}

// Je Format: Name, Ereignis (für die Auswahl), Einleitung der Auswahl, Erzeugung.
const FORMATS = {
  "check-lernen": {
    title: "Neu lernen",
    eventLabel: "erarbeitet",
    chooserIntro: "Wähle einen Check. Du arbeitest ihn Schritt für Schritt durch: erst zuschauen, dann mitmachen, dann selbst rechnen.",
    create: createCheckLernenFormat,
  },
  "check-festigen": {
    title: "Festigen",
    eventLabel: "gefestigt",
    chooserIntro: "Wähle einen Check, den du schon kennst. Erst aus dem Gedächtnis abrufen, dann eine neue Aufgabe rechnen, am Ende der Test.",
    create: createCheckFestigenFormat,
  },
};

/* ───────────────────────── Übergang: sich füllender Weiter-Knopf ───────────────────────── */

// Startet den Countdown auf einem Knopf; jede Interaktion mit der Seite (außer mit dem Knopf) bricht ab.
// Läuft gerade ein Element (z. B. das YouTube-Video) im Vollbild, beginnt der Countdown erst nach dessen Ende,
// sonst liefe er unsichtbar ab. Gibt eine Abbruchfunktion zurück.
export function startCountdown(button, onFire, seconds = COUNTDOWN_SECONDS, onStop = null) {
  if (!button) return () => {};
  let done = false;
  let timer = 0;
  const events = ["pointerdown", "keydown", "wheel", "touchstart"];
  const elementFullscreen = () => {
    const full = document.fullscreenElement || document.webkitFullscreenElement;
    return Boolean(full) && full !== document.documentElement;
  };
  const cancel = () => {
    if (done) return;
    done = true;
    window.clearTimeout(timer);
    button.classList.remove("lernen-countdown");
    document.removeEventListener("fullscreenchange", onFullscreen);
    events.forEach((type) => document.removeEventListener(type, onInteract, true));
    if (typeof onStop === "function") onStop();
  };
  const onInteract = (event) => {
    if (button.contains(event.target)) return;
    cancel();
  };
  const begin = () => {
    button.style.setProperty("--lernen-countdown", `${seconds}s`);
    button.classList.remove("lernen-countdown");
    void button.offsetWidth; // Animation neu starten
    button.classList.add("lernen-countdown");
    timer = window.setTimeout(() => {
      cancel();
      onFire();
    }, seconds * 1000);
    events.forEach((type) => document.addEventListener(type, onInteract, true));
  };
  const onFullscreen = () => {
    if (done || elementFullscreen()) return;
    document.removeEventListener("fullscreenchange", onFullscreen);
    begin();
  };
  if (elementFullscreen()) document.addEventListener("fullscreenchange", onFullscreen);
  else begin();
  return cancel;
}

/* ───────────────────────── Aktivitäten ───────────────────────── */

function renderTipps(check) {
  const list = buildTippsList(check);
  if (!list) return null;
  const card = el("article", "check-card lernen-tipps");
  card.appendChild(el("div", "check-card__header", '<span class="check-card__title">Tipps</span>'));
  card.appendChild(el("div", "check-card__body", "")).appendChild(list);
  return card;
}

async function renderBeispielStep(host, check) {
  const wrap = el("div", "lernen-beispiel");
  const tipps = renderTipps(check);
  if (tipps) wrap.appendChild(tipps);
  const card = el("article", "check-card lernen-beispiel__card");
  card.appendChild(el("div", "check-card__header", '<span class="check-card__title">Beispiel</span>'));
  const body = el("div", "check-card__body", '<p class="module-status">Das Beispiel wird geladen …</p>');
  card.appendChild(body);
  wrap.appendChild(card);
  host.appendChild(wrap);
  const html = await fetchBeispielHtml(check);
  body.innerHTML = html || '<p class="module-status">Für diesen Check gibt es noch kein Beispiel.</p>';
  window.MathJax?.typesetPromise?.([wrap]).catch(() => {});
}

/* ───────────────────────── Player-Zeile: Streifen je Schritt ───────────────────────── */

// Ein Streifen je Schritt, gefüllt nach dem Fortschritt im Modul; erledigte Schritte ganz.
// Antippen springt zum Schritt (ersetzt „Überspringen“).
function renderSegments(navNode, format, current, progress, onSelect) {
  if (!navNode) return;
  navNode.innerHTML = "";
  format.steps.forEach((step, index) => {
    const done = progress.status[step] === "done";
    const fill = done ? 1 : Number(progress.fill[step]) || 0;
    const seg = el("button", "lernen-seg");
    seg.type = "button";
    seg.dataset.step = step;
    if (done) seg.dataset.state = "done";
    if (step === current) {
      seg.classList.add("is-active");
      seg.setAttribute("aria-current", "step");
    }
    const state = done ? ", erledigt" : progress.status[step] === "skipped" ? ", übersprungen" : "";
    seg.innerHTML = `<span class="lernen-seg__bar" aria-hidden="true"><i style="width:${Math.round(fill * 100)}%"></i></span>`
      + `<span class="lernen-seg__label">${escapeHtml(stepLabel(step))}</span>`
      + `<span class="visually-hidden">, Schritt ${index + 1} von ${format.steps.length}${state}</span>`;
    seg.addEventListener("click", () => onSelect(step));
    navNode.appendChild(seg);
  });
}

function setSegmentFill(navNode, step, fill) {
  const bar = navNode?.querySelector(`.lernen-seg[data-step="${step}"] i`);
  if (bar) bar.style.width = `${Math.round(Math.max(0, Math.min(1, fill)) * 100)}%`;
}

/* ───────────────────────── Abschluss (gemeinsam für alle Formate) ───────────────────────── */

// Einheitlicher Abschlussbildschirm des Players. Das Format liefert nur das Modell:
// { kicker, title, subject, rows: [{ label, text, tone }], next: { text, actions }, more: [actions] }
// Aktion: { label, href } oder { label, onClick }, dazu kind: "primary" | "secondary" | "ghost".
// Zonen: Ergebnis („Dein Durchlauf“), Anschluss („Wie geht es weiter?“, genau ein Hauptknopf), Fußzeile.
function renderAction({ label, href, onClick, kind = "secondary" }) {
  const cls = `lernen-btn${kind === "primary" ? " lernen-btn--primary" : kind === "ghost" ? " lernen-btn--ghost" : ""}`;
  const node = href ? el("a", cls, label) : el("button", cls, label);
  if (href) node.href = href;
  else {
    node.type = "button";
    node.addEventListener("click", onClick);
  }
  return node;
}

function renderFinishScreen(host, model) {
  const card = el("article", "check-card lernen-finish");
  card.setAttribute("aria-labelledby", "lernen-finish-title");

  const head = el("header", "lernen-finish__head");
  head.appendChild(el("span", "lernen-finish__kicker", escapeHtml(model.kicker)));
  const title = el("h2", "lernen-finish__title", escapeHtml(model.title));
  title.id = "lernen-finish-title";
  title.tabIndex = -1;
  head.appendChild(title);
  if (model.subject) head.appendChild(el("p", "lernen-finish__subject", escapeHtml(model.subject)));
  card.appendChild(head);

  if (model.rows?.length) {
    const result = el("section", "lernen-finish__result");
    result.setAttribute("aria-labelledby", "lernen-finish-result");
    const heading = el("h3", "lernen-finish__label", "Dein Durchlauf");
    heading.id = "lernen-finish-result";
    result.appendChild(heading);
    const list = el("ul", "lernen-summary");
    model.rows.forEach(({ label, text, tone }) => {
      const item = el("li", "lernen-summary__item");
      item.dataset.tone = tone || "open";
      item.innerHTML = `<span class="lernen-summary__label">${escapeHtml(label)}</span><span class="lernen-summary__value">${escapeHtml(text)}</span>`;
      list.appendChild(item);
    });
    result.appendChild(list);
    if (model.trend) {
      const { label, before, after } = model.trend;
      const trend = el("p", "lernen-finish__trend");
      if (before === null) {
        trend.innerHTML = `${escapeHtml(label)} jetzt <strong>${after} %</strong>`;
      } else if (after === before) {
        trend.innerHTML = `${escapeHtml(label)} <strong>${after} %</strong> (unverändert)`;
      } else {
        const diff = after - before;
        trend.dataset.trend = diff > 0 ? "up" : "down";
        trend.innerHTML = `${escapeHtml(label)} <span>${before} %</span> <span aria-hidden="true">→</span><span class="visually-hidden">auf</span> <strong>${after} %</strong>`
          + ` <span class="lernen-finish__delta">${diff > 0 ? "+" : "−"}${Math.abs(diff)}</span>`;
      }
      result.appendChild(trend);
    }
    card.appendChild(result);
  }

  if (model.next) {
    const next = el("section", "lernen-finish__next");
    next.setAttribute("aria-labelledby", "lernen-finish-next");
    const heading = el("h3", "lernen-finish__label", "Wie geht es weiter?");
    heading.id = "lernen-finish-next";
    next.appendChild(heading);
    next.appendChild(el("p", "lernen-finish__note", escapeHtml(model.next.text)));
    const actions = el("div", "lernen-finish__actions");
    (model.next.actions || []).forEach((action) => actions.appendChild(renderAction(action)));
    next.appendChild(actions);
    card.appendChild(next);
  }

  if (model.more?.length) {
    const more = el("footer", "lernen-finish__more");
    model.more.forEach((action) => more.appendChild(renderAction({ kind: "ghost", ...action })));
    card.appendChild(more);
  }

  host.replaceChildren(card);
  return title;
}

/* ───────────────────────── Rückmeldung je Schritt ───────────────────────── */

const RATE_TONE = (pct) => (pct >= 80 ? "ok" : pct >= 50 ? "mid" : "low");
const pctOf = (value) => (value !== null && value !== undefined && Number.isFinite(Number(value)) ? Math.round(Number(value)) : null);

// Taskscore einer Trainingsaufgabe wie auf dem Server (docs/plattform/quoten.md): Feldscore
// 1 − (n − 1) · p (aufgelöst 0), gemittelt über alle Eingaben (task-render.js meldet eine Gruppe).
// Für Lernende ohne Konto; mit Konto gilt der Wert des Servers.
const RETRY_PENALTY = 0.5;
function localTaskScore(questionFields) {
  if (!Array.isArray(questionFields) || !questionFields.length) return null;
  const questionScores = questionFields.map((fields) => {
    if (!Array.isArray(fields) || !fields.length) return 0;
    const sum = fields.reduce((acc, field) => acc
      + (field?.correct ? Math.max(0, 1 - (Math.max(1, Number(field.attempts) || 1) - 1) * RETRY_PENALTY) : 0), 0);
    return sum / fields.length;
  });
  return Math.round((questionScores.reduce((a, b) => a + b, 0) / questionScores.length) * 100);
}

// Trainingsaufgaben dieser Einheit (results.training.runs, je Aufgabe ein Eintrag).
// Quote der Einheit = Mittel der gewerteten Aufgaben; „Alle Lösungen zeigen“ zählt wie auf dem Server nicht.
function trainingOutcome(results, status) {
  const runs = Array.isArray(results.training?.runs) ? results.training.runs : [];
  const done = status.training === "done" || runs.length > 0;
  const rated = runs.filter((run) => !run.unrated && Number.isFinite(run.rate));
  const pct = rated.length ? Math.round(rated.reduce((acc, run) => acc + run.rate, 0) / rated.length) : null;
  // Selbst gelöst: mindestens eine Teilaufgabe einer gewerteten Aufgabe richtig.
  const solved = rated.some((run) => (run.correctCount ?? 1) > 0 && run.rate > 0);
  const last = runs[runs.length - 1] || {};
  const strong = solved && pct !== null && pct >= 80 && !(last.revealedCount > 0);
  return { done, runs, rated, pct, solved, strong, unrated: runs.length > 0 && !rated.length };
}

// Quote je Schritt: eine Zahl pro Zeile. Video und Beispiel haben keine Quote.
function describeStep(step, results, status) {
  const r = results[step] || {};
  const skipped = status[step] === "skipped";
  const open = { text: skipped ? "übersprungen" : "nicht bearbeitet", tone: "open" };
  if (step === "video") {
    if (r.ended) return { text: "angesehen", tone: "ok" };
    if (r.played) return { text: "angefangen", tone: "mid" };
    return open;
  }
  if (step === "beispiel") {
    return status.beispiel === "done" ? { text: "gelesen", tone: "ok" } : open;
  }
  if (step === "warmup") {
    if (!Number.isFinite(r.gradedCount)) return open;
    if (!r.gradedCount) return { text: "abgeschlossen", tone: "ok" };
    const pct = Math.round((r.firstTryCount / r.gradedCount) * 100);
    return { text: `${pct} % auf Anhieb`, tone: RATE_TONE(pct) };
  }
  if (step === "recall") {
    if (status.recall !== "done") return open;
    if (r.blocked || !Number.isFinite(r.rate)) return { text: "abgeschlossen (Quote nur mit Konto)", tone: "open" };
    return { text: `${r.rate}\u00a0%`, tone: RATE_TONE(r.rate) };
  }
  if (step === "training") {
    const t = trainingOutcome(results, status);
    if (!t.done) return open;
    if (t.unrated) return { text: "Lösungen eingeblendet, nicht gewertet", tone: "low" };
    if (t.pct === null) return { text: "bearbeitet", tone: "open" };
    const count = t.rated.length > 1 ? ` · Mittel aus ${t.rated.length} Aufgaben` : "";
    return { text: `${t.pct} %${count}`, tone: RATE_TONE(t.pct) };
  }
  if (step === "test") {
    if (status.test !== "done" || !Number.isFinite(r.rate)) return open;
    return { text: `${r.rate}\u00a0%`, tone: RATE_TONE(r.rate) };
  }
  return { text: "", tone: "open" };
}

// Entwicklung der Check-Quote durch diese Einheit: vor der ersten, nach der letzten Trainingsaufgabe.
// Nur mit Konto (sonst keine Werte). Motivierend, aber kein eigener Schritt: Zusatzzeile unter „Dein Durchlauf“.
function checkTrend(results) {
  const runs = (Array.isArray(results.training?.runs) ? results.training.runs : []).filter((run) => Number.isFinite(run.checkAfter));
  if (!runs.length) return null;
  const before = runs[0].checkBefore;
  const after = runs[runs.length - 1].checkAfter;
  return { label: "Check-Quote", before: Number.isFinite(before) ? before : null, after };
}

function stepRows(format, results, status) {
  return format.steps.map((step) => ({ label: stepLabel(step), ...describeStep(step, results, status) }));
}

function nextCheckAction(ctx, kind) {
  const { check, nextCheck, format } = ctx;
  return nextCheck
    ? { label: `Nächster Check: ${nextCheck.Nummer}. ${nextCheck.Schlagwort || ""} →`, href: playerUrl({ format: format.key, check_id: nextCheck.check_id }), kind }
    : { label: "Zum Lernbereich", href: lernbereichStartUrl(check), kind };
}

function finishMore(ctx) {
  const more = [{ label: "Von vorn beginnen", onClick: ctx.actions.restart }];
  if (ctx.nextCheck) more.unshift({ label: "Zum Lernbereich", href: lernbereichStartUrl(ctx.check) });
  return more;
}

/* ───────────────────────── Abschluss: Neu lernen ───────────────────────── */

// Ereignis „Check erarbeitet“ nur mit selbst gelöster Trainingsaufgabe; kein hartes Tor, der Anschluss
// legt den fehlenden Schritt nahe (docs/plattform/lernformate/check-lernen.md).
function buildCheckLernenFinish(ctx) {
  const { check, format, results, status, actions } = ctx;
  const t = trainingOutcome(results, status);
  const rows = stepRows(format, results, status);
  const preparationSkipped = format.steps.some((step) => step !== "training" && status[step] === "skipped");

  let next;
  if (!t.done) {
    next = {
      text: "Rechne jetzt eine Aufgabe selbst. Erst damit hast du den Check erarbeitet.",
      actions: [{ label: "Zum Training", onClick: () => actions.show("training"), kind: "primary" }],
    };
  } else if (!t.solved) {
    next = {
      text: t.unrated
        ? "Du hast dir die Lösungen angesehen. Rechne jetzt eine neue Aufgabe selbst, solange der Lösungsweg frisch ist."
        : "Diesmal hat es noch nicht geklappt. Rechne eine neue Aufgabe, solange der Lösungsweg frisch ist.",
      actions: [{ label: "Neue Aufgabe rechnen", onClick: () => actions.again("training"), kind: "primary" }],
    };
  } else if (!t.strong) {
    next = {
      text: preparationSkipped
        ? "Ein Teil war noch schwer. Hol nach, was du übersprungen hast, oder rechne gleich eine zweite Aufgabe."
        : "Ein Teil war noch schwer. Eine zweite Aufgabe festigt den Lösungsweg, solange er frisch ist.",
      actions: [{ label: "Noch eine Aufgabe", onClick: () => actions.again("training"), kind: "primary" }, nextCheckAction(ctx, "secondary")],
    };
  } else {
    next = {
      text: "Du hast den Check selbst durchgerechnet. Ob er sitzt, zeigt sich mit Abstand: In ein paar Tagen festigst du ihn mit Recall, einer neuen Aufgabe und dem Test.",
      actions: [nextCheckAction(ctx, "primary"), { label: "Noch eine Aufgabe", onClick: () => actions.again("training"), kind: "secondary" }],
    };
  }

  return {
    reached: t.solved,
    model: {
      kicker: format.title,
      title: t.solved ? "Check erarbeitet" : "Einheit beendet",
      subject: `Check ${check.Nummer} · ${check.Schlagwort || ""}`,
      rows,
      trend: checkTrend(results),
      next,
      more: finishMore(ctx),
    },
  };
}

/* ───────────────────────── Abschluss: Festigen ───────────────────────── */

function feynmanUrl(check) {
  const fragment = String(check.check_id || "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-");
  return `/lernbereiche/${check.Gebiet}/${check.Lernbereich}/feynman.html#fy-check-${fragment}`;
}

// Ereignis „Check gefestigt“ nach dem Test (Kompetenznachweis); Anschluss nach dem Testergebnis
// (docs/plattform/lernformate/check-festigen.md).
function buildCheckFestigenFinish(ctx) {
  const { check, format, results, status, actions } = ctx;
  const rows = stepRows(format, results, status);
  const test = results.test || {};
  const testDone = status.test === "done" && Number.isFinite(test.rate);
  const testPct = testDone ? test.rate : null;

  let next;
  if (!testDone) {
    next = {
      text: "Zum Festigen gehört der Test am Ende. Er zeigt, ob der Check mit Abstand sitzt.",
      actions: [{ label: "Zum Test", onClick: () => actions.show("test"), kind: "primary" }],
    };
  } else if (testPct >= 80) {
    next = {
      text: "Der Check sitzt. Die beste Probe fürs Verständnis ist, ihn jemandem zu erklären.",
      actions: [{ label: "Check erklären (Feynman)", href: feynmanUrl(check), kind: "primary" }, nextCheckAction(ctx, "secondary")],
    };
  } else if (testPct >= 50) {
    next = {
      text: "Solide, aber noch nicht sicher. Rechne noch eine Aufgabe und festige den Check in ein paar Tagen erneut.",
      actions: [{ label: "Noch eine Trainingsaufgabe", onClick: () => actions.again("training"), kind: "primary" }, nextCheckAction(ctx, "secondary")],
    };
  } else {
    next = {
      text: "Der Test zeigt noch Lücken. Arbeite den Check mit Video und Warm-Up noch einmal durch.",
      actions: [
        { label: "Neu lernen", href: playerUrl({ format: "check-lernen", check_id: check.check_id }), kind: "primary" },
        { label: "Noch eine Trainingsaufgabe", onClick: () => actions.again("training"), kind: "secondary" },
      ],
    };
  }

  return {
    reached: testDone,
    model: {
      kicker: format.title,
      title: testDone ? "Check gefestigt" : "Einheit beendet",
      subject: `Check ${check.Nummer} · ${check.Schlagwort || ""}`,
      rows,
      trend: checkTrend(results),
      next,
      more: finishMore(ctx),
    },
  };
}

function renderChooser(root, { title, intro, items }) {
  const wrap = el("div", "lernen-chooser");
  wrap.appendChild(el("h2", "lernen-chooser__title", escapeHtml(title)));
  if (intro) wrap.appendChild(el("p", "lernen-chooser__intro", escapeHtml(intro)));
  const list = el("ol", "lernen-chooser__list");
  items.forEach((item) => {
    const li = el("li", "");
    const link = el("a", "lernen-chooser__item");
    link.href = item.href;
    link.innerHTML = `<span class="lernen-chooser__nr">${escapeHtml(item.badge)}</span>`
      + `<span class="lernen-chooser__text"><strong>${escapeHtml(item.title)}</strong>`
      + (item.text ? `<span>${escapeHtml(item.text)}</span>` : "")
      + "</span>"
      + (item.state ? `<span class="lernen-chooser__state" data-state="${item.state}">${item.state}</span>` : "");
    li.appendChild(link);
    list.appendChild(li);
  });
  wrap.appendChild(list);
  root.replaceChildren(wrap);
  window.MathJax?.typesetPromise?.([wrap]).catch(() => {});
}

function renderCheckChooser(root, formatKey, checks) {
  const format = FORMATS[formatKey];
  renderChooser(root, {
    title: format.title,
    intro: format.chooserIntro,
    items: checks.map((check) => {
      const progress = loadProgress(`${formatKey}:${check.check_id}`);
      return {
        href: playerUrl({ format: formatKey, check_id: check.check_id }),
        badge: check.Nummer,
        title: check.Schlagwort || "",
        text: check["Ich kann"] || "",
        state: progress.erreicht ? format.eventLabel : progress.current || progress.finishedAt ? "begonnen" : "",
      };
    }),
  });
}

function readGebietOrder() {
  try {
    const list = JSON.parse(document.getElementById("gebiete-feed-data")?.textContent || "[]");
    return new Map((Array.isArray(list) ? list : []).map((g) => [g.key, Number(g.order) || 0]));
  } catch {
    return new Map();
  }
}

function renderLernbereichChooser(root, formatKey) {
  // Reihenfolge wie im Lernbereich-Menü: Gebiet, dann didaktische Reihenfolge
  const gebietOrder = readGebietOrder();
  const lernbereiche = readLernbereiche().sort((a, b) =>
    (gebietOrder.get(a.gebiet) || 0) - (gebietOrder.get(b.gebiet) || 0)
    || (Number(a.didactic_order) || 0) - (Number(b.didactic_order) || 0));
  renderChooser(root, {
    title: FORMATS[formatKey].title,
    intro: "Wähle einen Lernbereich.",
    items: lernbereiche.map((lb) => ({
      href: playerUrl({ format: formatKey, lernbereich: lb.slug }),
      badge: "›",
      title: lb.name || lb.slug,
      text: "",
      state: "",
    })),
  });
}

/* ───────────────────────── Player ───────────────────────── */

export async function initLernenModule({ root } = {}) {
  if (!root) return;
  const params = new URLSearchParams(window.location.search);
  const formatKey = FORMATS[params.get("format")] ? params.get("format") : "check-lernen";
  const checkId = String(params.get("check_id") || "").trim();
  const navNode = document.getElementById("lernen-steps");
  const exitLink = document.getElementById("lernen-exit");
  const nextButton = document.getElementById("lernen-next");
  const pauseButton = document.getElementById("lernen-pause");
  const bar = navNode?.closest(".lernen-bar");

  // check_id hat das Schema <gebiet>__<lernbereich>__<NN>
  const lernbereich = checkId.split("__")[1] || String(params.get("lernbereich") || "").trim();
  let lbChecks = [];
  try {
    lbChecks = lernbereich ? await getChecksByLernbereich(lernbereich) : [];
  } catch (error) {
    root.innerHTML = `<p class="module-status">${escapeHtml(error.message)}</p>`;
    return;
  }

  const check = lbChecks.find((item) => item.check_id === checkId);
  if (!check) {
    if (bar) bar.hidden = true;
    if (lbChecks.length) renderCheckChooser(root, formatKey, lbChecks);
    else renderLernbereichChooser(root, formatKey);
    return;
  }

  const nextCheck = lbChecks[lbChecks.indexOf(check) + 1] || null;
  if (exitLink) exitLink.href = lernbereichStartUrl(check);
  document.title = `${check.Schlagwort} – ${FORMATS[formatKey].title} – MatheChecks`;

  const warmupData = formatKey === "check-lernen" ? await loadWarmupData(check.Gebiet, check.Lernbereich) : null;
  const format = FORMATS[formatKey].create(check, { warmupData });
  const storageKey = `${formatKey}:${check.check_id}`;
  const progress = loadProgress(storageKey);
  let current = "";
  let cancelCountdown = () => {};
  let initialShow = true;
  const liveNode = document.getElementById("lernen-live");
  const announce = (text) => {
    if (!liveNode) return;
    liveNode.textContent = "";
    window.setTimeout(() => { liveNode.textContent = text; }, 60);
  };

  const persist = () => saveProgress(storageKey, progress);
  const setResult = (step, values) => {
    progress.results[step] = { ...(progress.results[step] || {}), ...values };
    persist();
  };
  // Fortschritt im Modul (0–1) → Streifen; gespeichert wird er mit dem nächsten Ereignis.
  const setFill = (step, value) => {
    const fill = Math.max(0, Math.min(1, Number(value) || 0));
    progress.fill[step] = fill;
    if (progress.status[step] !== "done") setSegmentFill(navNode, step, fill);
  };

  const syncNav = () => {
    renderSegments(navNode, format, current, progress, (step) => jumpTo(step));
  };

  // Rechte Zone der Player-Zeile: „Weiter zum …“ erst nach dem Abschluss eines Schritts,
  // nach passiven Schritten mit Countdown und Knopf zum Anhalten.
  const nextZone = nextButton?.closest(".lernen-next");
  const setNext = (ready) => {
    if (nextZone) nextZone.hidden = !ready;
    if (!nextButton || !ready) return;
    const following = format.next(current);
    const target = following ? `zum ${stepLabel(following)}` : "zum Abschluss";
    nextButton.innerHTML = `Weiter <span class="lernen-next__target">${escapeHtml(target)}</span> <span aria-hidden="true">→</span>`;
    nextButton.setAttribute("aria-label", `Weiter ${target}`);
  };
  // Abschluss eines Schritts; Übergang und Countdown nur, wenn er gerade angezeigt wird
  // (Aktivitäten im Hintergrund können später fertig melden, z. B. die Quote des Trainings).
  const complete = (step) => {
    const already = progress.status[step] === "done";
    progress.status[step] = "done";
    progress.fill[step] = 1;
    persist();
    syncNav();
    if (step !== current) return;
    setNext(true);
    if (already || !STEPS[step]?.countdown || !nextButton) return;
    cancelCountdown();
    if (pauseButton) pauseButton.hidden = false;
    announce(`Fertig. ${nextButton.getAttribute("aria-label")} in ${COUNTDOWN_SECONDS} Sekunden, jede Taste hält an.`);
    cancelCountdown = startCountdown(nextButton, () => advance(step), COUNTDOWN_SECONDS, () => {
      if (pauseButton) pauseButton.hidden = true;
    });
  };
  nextButton?.addEventListener("click", () => {
    if (current) advance(current);
  });
  pauseButton?.addEventListener("click", () => cancelCountdown());

  // Jede Aktivität bleibt nach dem ersten Aufruf im Hintergrund erhalten (ausgeblendet), damit beim
  // Zurückspringen der Stand stimmt: Warm-Up-Karte, Eingaben, Videoposition.
  // Neu aufgebaut wird nur auf Wunsch (neue Aufgabe vom Abschluss, Von vorn beginnen) und nach Neuladen.
  const hosts = new Map();
  const finishHost = el("div", "lernen-finish-host");
  root.replaceChildren(finishHost);
  finishHost.hidden = true;
  const hideAll = () => {
    hosts.forEach((host) => {
      host.hidden = true;
      host.querySelectorAll(".vid-frame").forEach((frame) => frame.pauseVideo?.());
    });
    finishHost.hidden = true;
  };
  const dropHost = (step) => {
    hosts.get(step)?.remove();
    hosts.delete(step);
  };

  function finish() {
    cancelCountdown();
    setToolModule("");
    progress.current = "";
    current = "";
    syncNav();
    setNext(false);
    root.dataset.step = "finish";
    hideAll();
    finishHost.hidden = false;
    const { reached, model } = format.buildFinish({
      check,
      nextCheck,
      format,
      results: progress.results,
      status: progress.status,
      actions: {
        show: (step) => show(step),
        // Schritt neu aufbauen (neue Aufgabe), Ergebnis dieses Schritts verwerfen
        again: (step) => {
          dropHost(step);
          delete progress.status[step];
          progress.fill[step] = 0;
          show(step);
        },
        restart: () => {
          progress.status = {};
          progress.results = {};
          progress.fill = {};
          [...hosts.keys()].forEach(dropHost);
          show(format.steps[0]);
        },
      },
    });
    progress.finishedAt = new Date().toISOString();
    if (reached) progress.erreicht = true;
    persist();
    const title = renderFinishScreen(finishHost, model);
    if (!initialShow) title.focus({ preventScroll: true });
    announce(`${model.title}.`);
    initialShow = false;
  }

  function advance(fromStep) {
    const next = format.next(fromStep);
    if (next) show(next);
    else finish();
  }

  // Sprung über die Streifen: Schritte, die dabei nach vorn übergangen werden, gelten als übersprungen
  // (bleibt von „erledigt“ unterschieden; Abschluss und Anschluss werten es aus).
  function jumpTo(step) {
    const from = format.steps.indexOf(current);
    const to = format.steps.indexOf(step);
    if (from >= 0 && to > from) {
      format.steps.slice(from, to).forEach((passed) => {
        if (progress.status[passed] !== "done") progress.status[passed] = "skipped";
      });
    }
    show(step);
  }

  setToolCheck(check);

  function show(step) {
    cancelCountdown();
    setToolModule(STEPS[step]?.tool || "");
    current = step;
    progress.current = step;
    if (STEPS[step]?.readyOnShow) progress.status[step] = "done";
    persist();
    syncNav();
    root.dataset.step = step;
    hideAll();
    document.querySelector(".mod-main")?.scrollTo({ top: 0, behavior: "auto" });
    setNext(progress.status[step] === "done");

    let host = hosts.get(step);
    if (host) host.hidden = false;
    else {
      host = buildStep(step);
      if (host) hosts.set(step, host);
    }
    // Fokus an den Anfang der neuen Aktivität (Tastatur, Screenreader), nicht beim ersten Laden der Seite.
    const position = format.steps.indexOf(step) + 1;
    const label = `Schritt ${position} von ${format.steps.length}: ${stepLabel(step)}`;
    if (host) host.setAttribute("aria-label", label);
    if (host && !initialShow) {
      host.tabIndex = -1;
      host.focus({ preventScroll: true });
    }
    if (!initialShow) announce(label);
    initialShow = false;
  }

  // Baut eine Aktivität auf und hängt sie vor den Abschluss (vor dem Rendern im Dokument: Messungen, MathJax).
  function buildStep(step) {
    const onProgress = (value) => setFill(step, value);
    const mount = (extraClass = "", tag = "div") => {
      const host = el(tag, `lernen-activity lernen-activity--${step}${extraClass ? ` ${extraClass}` : ""}`);
      root.insertBefore(host, finishHost);
      return host;
    };

    if (step === "video") {
      const host = mount("vid-root");
      const card = renderVideoCardForCheck(check, {
        vorschauBase: root.dataset.vorschauBase || "/assets/img/videos/",
        onPlay: () => setResult("video", { played: true }),
        onProgress,
        onEnded: () => {
          setResult("video", { played: true, ended: true });
          complete("video");
        },
      });
      if (card) host.appendChild(card);
      return host;
    }

    if (step === "warmup") {
      // Das Warm-Up blättert in seiner eigenen Navigation; den Übergang übernimmt die Player-Zeile.
      const host = mount("cw-root", "section");
      renderWarmupForCheck(host, check, {
        warmupData,
        lernbereich: check.Lernbereich,
        contextKey: format.key,
        onProgress,
        onResults: (summary) => setResult("warmup", summary),
        onFinishReady: () => complete("warmup"),
      });
      return host;
    }

    if (step === "beispiel") {
      // Ersatz ohne Warm-Up: lesen, dann selbst weiter (ohne Countdown).
      const host = mount();
      void renderBeispielStep(host, check);
      return host;
    }

    if (step === "recall") {
      const host = mount();
      void renderRecallCardForCheck(host, check, {
        contextKey: format.key,
        onProgress,
        onReady: (rates, evalState) => {
          setResult("recall", {
            blocked: Boolean(evalState?.blocked),
            checkableCount: evalState?.checkableCount ?? null,
            revealedCount: evalState?.revealedCount ?? null,
            // Quote dieses Durchgangs (nur mit Konto, KI-Auswertung)
            rate: pctOf(rates?.runRate),
          });
          complete("recall");
        },
      });
      return host;
    }

    if (step === "training") {
      // Kein Haken in der Karte: fertig, wenn jede Teilaufgabe gelöst oder ihre Lösung aufgedeckt ist.
      // Neue Aufgabe wie in der Bibliothek über das Abzeichen „#n“ im Kartenkopf.
      const host = mount();
      void renderTrainingCardForCheck(host, check, {
        contextKey: format.key,
        freeComplete: false,
        onProgress,
        onReady: (rates, task) => {
          // Je Aufgabe ein Eintrag: Quote dieses Durchgangs (Server, sonst lokal nach quoten.md);
          // eingeblendete Lösungen: ungewertet. Neue Aufgabe in derselben Einheit hängt an.
          const unrated = Boolean(rates?.quoteUnchanged) || Boolean(task?.solutionsRevealedGlobally);
          const runs = Array.isArray(progress.results.training?.runs) ? progress.results.training.runs : [];
          runs.push({
            rate: pctOf(rates?.runRate) ?? localTaskScore(task?.questionFields),
            // Check-Quote vor und nach dieser Aufgabe (nur mit Konto) für die Entwicklung im Abschluss
            checkBefore: pctOf(rates?.previousRate),
            checkAfter: pctOf(rates?.newRate),
            correctCount: task?.correctCount ?? null,
            revealedCount: task?.revealedCount ?? null,
            unrated,
          });
          setResult("training", { runs });
          complete("training");
        },
      });
      return host;
    }

    if (step === "test") {
      const host = mount();
      void renderTestCardForCheck(host, check, {
        contextKey: format.key,
        onProgress,
        onReady: (rates, summary) => {
          // Quote dieses Durchgangs: Server, sonst Anteil richtiger Fragen
          const local = summary.totalCount ? Math.round((summary.correctCount / summary.totalCount) * 100) : null;
          setResult("test", { rate: pctOf(rates?.runRate) ?? local });
          complete("test");
        },
      });
      return host;
    }
    return null;
  }

  // Fortsetzen: begonnene Einheit am letzten Schritt, beendete mit dem Abschluss.
  if (progress.current && format.steps.includes(progress.current)) show(progress.current);
  else if (progress.finishedAt) finish();
  else show(format.steps[0]);
}
