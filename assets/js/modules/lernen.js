// Player für Lernformate (Konzept: docs/plattform/lernformate.md), Prototyp mit dem Format „Neu lernen“
// (intern check-lernen, Format-Dokument: docs/plattform/lernformate/check-lernen.md).
// Eine Seite für alle Formate und Lernbereiche: /lernen.html?format=check-lernen&check_id=…
// Ohne check_id: Auswahl der Checks (?lernbereich=…) bzw. der Lernbereiche.
//
// Aufbau:
// - Ein Format liefert über next(schritt) die jeweils nächste Aktivität; der Player kennt keine Fachlogik.
// - Die Aktivitäten rendern die bestehenden Module (video.js, warmup.js, training.js); Wertung,
//   XP und Session-Gutschrift laufen dort wie in der Bibliothek, mit dem Format als context_key.
// - Übergänge sind einheitlich: nach passiven Schritten füllt sich der Weiter-Knopf (abbrechbar),
//   nach dem Training wartet der Abschluss.
// - Fortschritt je Format und Check liegt im Browser (localStorage), damit eine Einheit fortgesetzt werden kann.
import { getChecksByLernbereich } from "../data/checks-repo.js?v=20260523-checks-url-fix";
import { fetchBeispielHtml } from "./beispiel-loader.js?v=20261127-venn";
import { hasVideoForCheck, renderVideoCardForCheck } from "./video.js?v=20261130-leiste";
import { hasWarmupForCheck, loadWarmupData, renderWarmupForCheck } from "./warmup.js?v=20261203-verflechtung";
import { renderTrainingCardForCheck } from "./training.js?v=20261205-mg-einheiten";
import { buildTippsList, setToolCheck, setToolModule } from "./ui/tool-panel.js?v=20261205-mg-einheiten";

const STORAGE_KEY = "mathechecks.lernen.v1";
const COUNTDOWN_SECONDS = 8;

const STEP_LABELS = {
  video: "Video",
  warmup: "Warm-Up",
  beispiel: "Beispiel",
  training: "Training",
};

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
    erarbeitet: ok ? Boolean(entry.erarbeitet) : false,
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
    next(afterStep) {
      const index = afterStep ? steps.indexOf(afterStep) + 1 : 0;
      return index < steps.length ? steps[index] : null;
    },
  };
}

const FORMATS = {
  "check-lernen": createCheckLernenFormat,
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

/* ───────────────────────── Ansichten ───────────────────────── */

// Schrittleiste als Ablauf: Nummer bzw. ✓, dazwischen Linien (grün, wenn der Schritt davor erledigt ist).
function renderStepsNav(navNode, format, current, status, onSelect) {
  if (!navNode) return;
  navNode.innerHTML = "";
  format.steps.forEach((step, index) => {
    if (index > 0) {
      const line = el("span", "lernen-step-line");
      line.setAttribute("aria-hidden", "true");
      if (status[format.steps[index - 1]] === "done") line.dataset.done = "true";
      navNode.appendChild(line);
    }
    const tab = el("a", "check-jump-tab lernen-step");
    tab.href = `#${step}`;
    tab.dataset.step = step;
    const done = status[step] === "done";
    if (done) tab.dataset.state = "done";
    const mark = done ? "✓" : String(index + 1);
    const doneText = done ? '<span class="visually-hidden">, erledigt</span>' : "";
    tab.innerHTML = `<span class="lernen-step__mark" aria-hidden="true">${mark}</span>${STEP_LABELS[step] || step}${doneText}`;
    if (step === current) {
      tab.classList.add("active");
      tab.setAttribute("aria-current", "step");
    }
    tab.addEventListener("click", (event) => {
      event.preventDefault();
      onSelect(step);
    });
    navNode.appendChild(tab);
  });
  // Schmale Leiste (Handy): aktiven Schritt in den sichtbaren Bereich holen, ohne die Seite zu scrollen.
  const active = navNode.querySelector(".lernen-step.active");
  if (active && navNode.scrollWidth > navNode.clientWidth) {
    navNode.scrollLeft = active.offsetLeft - (navNode.clientWidth - active.offsetWidth) / 2;
  }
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

/* ───────────────────────── Neu lernen: Rückmeldung und Anschluss ───────────────────────── */

const RATE_TONE = (pct) => (pct >= 80 ? "ok" : pct >= 50 ? "mid" : "low");

// Ergebnis der Trainingsaufgabe aus den Zählwerten des Moduls (ohne Konto) und der Quote (mit Konto).
function trainingOutcome(results, status) {
  const r = results.training || {};
  const done = status.training === "done";
  const checkable = Number(r.checkableCount) || 0;
  const correct = Number(r.correctCount) || 0;
  const revealed = Number(r.revealedCount) || 0;
  const share = checkable ? Math.round((correct / checkable) * 100) : null;
  const runRate = Number.isFinite(r.runRate) ? r.runRate : null;
  const unrated = Boolean(r.unrated || r.solutionsRevealedGlobally);
  // Erarbeitet: Training fertig und mindestens eine Teilaufgabe selbst gelöst (ohne eingeblendete Lösungen).
  const selfSolved = checkable ? correct > 0 : runRate !== null;
  const erarbeitet = done && !unrated && selfSolved;
  const pct = runRate ?? share;
  const strong = erarbeitet && revealed === 0 && pct !== null && pct >= 80;
  return { done, checkable, correct, revealed, runRate, checkRate: r.checkRate, unrated, erarbeitet, strong, pct };
}

function describeStep(step, results, status) {
  const r = results[step] || {};
  const skipped = status[step] === "skipped";
  if (step === "video") {
    if (r.ended) return { text: "ganz angesehen", tone: "ok" };
    if (r.played) return { text: "angefangen", tone: "mid" };
    return { text: skipped ? "übersprungen" : "nicht abgespielt", tone: "open" };
  }
  if (step === "warmup") {
    if (!Number.isFinite(r.gradedCount)) return { text: skipped ? "übersprungen" : "nicht abgeschlossen", tone: "open" };
    if (!r.gradedCount) return { text: "abgeschlossen", tone: "ok" };
    const revealed = r.revealedCount ? `, ${r.revealedCount} mit Lösung` : "";
    return {
      text: `${r.firstTryCount} von ${r.gradedCount} Schritten auf Anhieb${revealed}`,
      tone: r.firstTryCount / r.gradedCount >= 0.7 ? "ok" : "mid",
    };
  }
  if (step === "beispiel") {
    return status.beispiel === "done" ? { text: "gelesen", tone: "ok" } : { text: "übersprungen", tone: "open" };
  }
  if (step === "training") {
    const t = trainingOutcome(results, status);
    if (!t.done) return { text: skipped ? "übersprungen" : "nicht bearbeitet", tone: "open" };
    if (t.unrated) return { text: "Lösungen eingeblendet, nicht gewertet", tone: "low" };
    const parts = [];
    if (t.checkable) parts.push(`${t.correct} von ${t.checkable} Teilaufgaben selbst gelöst`);
    if (t.revealed) parts.push(`${t.revealed} mit Lösung`);
    if (t.runRate !== null) parts.push(`Quote ${t.runRate} %`);
    return { text: parts.join(" · ") || "bearbeitet", tone: t.pct === null ? "open" : RATE_TONE(t.pct) };
  }
  return { text: "", tone: "open" };
}

function buildCheckLernenFinish({ check, nextCheck, formatKey, format, results, status, actions }) {
  const t = trainingOutcome(results, status);
  const rows = format.steps.map((step) => ({ label: STEP_LABELS[step] || step, ...describeStep(step, results, status) }));
  if (Number.isFinite(t.checkRate)) rows.push({ label: "Check-Quote", text: `${t.checkRate} % insgesamt`, tone: RATE_TONE(t.checkRate) });
  const preparationSkipped = format.steps.some((step) => step !== "training" && status[step] === "skipped");

  const nextCheckAction = (kind) => nextCheck
    ? { label: `Nächster Check: ${nextCheck.Nummer}. ${nextCheck.Schlagwort || ""} →`, href: playerUrl({ format: formatKey, check_id: nextCheck.check_id }), kind }
    : { label: "Zum Lernbereich", href: lernbereichStartUrl(check), kind };

  let next;
  if (!t.done) {
    next = {
      text: "Rechne jetzt eine Aufgabe selbst. Erst damit hast du den Check erarbeitet.",
      actions: [{ label: "Zum Training", onClick: actions.showTraining, kind: "primary" }],
    };
  } else if (!t.erarbeitet) {
    next = {
      text: t.unrated
        ? "Du hast dir die Lösungen angesehen. Rechne jetzt eine neue Aufgabe selbst, solange der Lösungsweg frisch ist."
        : "Diesmal hat es noch nicht geklappt. Rechne eine neue Aufgabe, solange der Lösungsweg frisch ist.",
      actions: [{ label: "Neue Aufgabe rechnen", onClick: actions.again, kind: "primary" }],
    };
  } else if (!t.strong) {
    next = {
      text: preparationSkipped
        ? "Ein Teil war noch schwer. Hol nach, was du übersprungen hast, oder rechne gleich eine zweite Aufgabe."
        : "Ein Teil war noch schwer. Eine zweite Aufgabe festigt den Lösungsweg, solange er frisch ist.",
      actions: [{ label: "Noch eine Aufgabe", onClick: actions.again, kind: "primary" }, nextCheckAction("secondary")],
    };
  } else {
    next = {
      text: "Du hast den Check selbst durchgerechnet. Ob er sitzt, zeigt sich mit Abstand: Test und Recall kommen in ein paar Tagen beim Festigen.",
      actions: [nextCheckAction("primary"), { label: "Noch eine Aufgabe", onClick: actions.again, kind: "secondary" }],
    };
  }

  const more = [{ label: "Von vorn beginnen", onClick: actions.restart }];
  if (nextCheck) more.unshift({ label: "Zum Lernbereich", href: lernbereichStartUrl(check) });

  return {
    erarbeitet: t.erarbeitet,
    model: {
      kicker: format.title,
      title: t.erarbeitet ? "Check erarbeitet" : "Einheit beendet",
      subject: `Check ${check.Nummer} · ${check.Schlagwort || ""}`,
      rows,
      next,
      more,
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
  renderChooser(root, {
    title: "Neu lernen",
    intro: "Wähle einen Check. Du arbeitest ihn Schritt für Schritt durch: erst zuschauen, dann mitmachen, dann selbst rechnen.",
    items: checks.map((check) => {
      const progress = loadProgress(`${formatKey}:${check.check_id}`);
      return {
        href: playerUrl({ format: formatKey, check_id: check.check_id }),
        badge: check.Nummer,
        title: check.Schlagwort || "",
        text: check["Ich kann"] || "",
        state: progress.erarbeitet ? "erarbeitet" : progress.current || progress.finishedAt ? "begonnen" : "",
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
    title: "Neu lernen",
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
  const bar = navNode?.closest(".check-jump-nav-wrap");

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
  document.title = `${check.Schlagwort} – Neu lernen – MatheChecks`;

  const warmupData = await loadWarmupData(check.Gebiet, check.Lernbereich);
  const format = FORMATS[formatKey](check, { warmupData });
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
  const setTrainingResult = (rates, task) => {
    // Teilaufgaben-Ergebnis der Aufgabe (immer) und Quoten wie im Abschluss-Popup in Prozent (nur mit Konto):
    // Quote dieses Durchgangs und Check-Quote insgesamt. Eingeblendete Lösungen: Durchgang ungewertet.
    const pct = (value) => (value !== null && value !== undefined && Number.isFinite(Number(value)) ? Math.round(Number(value)) : null);
    setResult("training", {
      checkableCount: task?.checkableCount ?? null,
      correctCount: task?.correctCount ?? null,
      revealedCount: task?.revealedCount ?? null,
      solutionsRevealedGlobally: Boolean(task?.solutionsRevealedGlobally),
      runRate: pct(rates?.runRate),
      checkRate: pct(rates?.newRate),
      unrated: Boolean(rates?.quoteUnchanged) || Boolean(task?.solutionsRevealedGlobally),
    });
  };
  // Freie Wahl in der Schrittleiste, ohne Sperren.
  const syncNav = () => {
    renderStepsNav(navNode, format, current, progress.status, (step) => show(step));
    if (nextButton) nextButton.closest(".lernen-next").hidden = !current;
  };

  // Rechte Zone der Player-Zeile: vor dem Abschluss „Überspringen“ (ohne ✓),
  // danach „Weiter zum …“ (mit ✓), optional mit Countdown und Pausenknopf.
  let nextReady = false;
  const setNext = (ready) => {
    nextReady = ready;
    if (!nextButton) return;
    const following = format.next(current);
    const target = following ? `zum ${STEP_LABELS[following] || "nächsten Schritt"}` : "zum Abschluss";
    nextButton.className = `lernen-btn lernen-next__btn ${ready ? "lernen-btn--primary" : "lernen-btn--ghost"}`;
    nextButton.innerHTML = ready
      ? `Weiter <span class="lernen-next__target">${escapeHtml(target)}</span> <span aria-hidden="true">→</span>`
      : `<span class="lernen-next__target">Überspringen</span> <span aria-hidden="true">→</span>`;
    nextButton.setAttribute("aria-label", ready ? `Weiter ${target}` : "Überspringen");
  };
  // Abschluss eines Schritts; Übergang und Countdown nur, wenn er gerade angezeigt wird
  // (Aktivitäten im Hintergrund können später fertig melden, z. B. die Quote des Trainings).
  const complete = (step, { countdown = true } = {}) => {
    progress.status[step] = "done";
    persist();
    syncNav();
    if (step !== current) return;
    setNext(true);
    if (!countdown || !nextButton) return;
    cancelCountdown();
    if (pauseButton) pauseButton.hidden = false;
    announce(`Fertig. ${nextButton.getAttribute("aria-label")} in ${COUNTDOWN_SECONDS} Sekunden, jede Taste hält an.`);
    cancelCountdown = startCountdown(nextButton, () => advance(step, "done"), COUNTDOWN_SECONDS, () => {
      if (pauseButton) pauseButton.hidden = true;
    });
  };
  nextButton?.addEventListener("click", () => {
    if (current) advance(current, nextReady ? "done" : null);
  });
  pauseButton?.addEventListener("click", () => cancelCountdown());

  // Jede Aktivität bleibt nach dem ersten Aufruf im Hintergrund erhalten (ausgeblendet), damit beim
  // Zurückspringen der Stand stimmt: Warm-Up-Karte, Eingaben im Training, Videoposition.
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
    root.dataset.step = "finish";
    hideAll();
    finishHost.hidden = false;
    // Kein hartes Tor: der Abschluss ist immer erreichbar; „erarbeitet“ (künftige Station „Gelernt“)
    // nur mit selbst gelöster Trainingsaufgabe, sonst legt der Anschluss genau das nahe.
    const { erarbeitet, model } = buildCheckLernenFinish({
      check,
      nextCheck,
      formatKey,
      format,
      results: progress.results,
      status: progress.status,
      actions: {
        showTraining: () => show("training"),
        again: () => {
          dropHost("training");
          delete progress.results.training;
          delete progress.status.training;
          show("training");
        },
        restart: () => {
          progress.status = {};
          progress.results = {};
          [...hosts.keys()].forEach(dropHost);
          show(format.steps[0]);
        },
      },
    });
    progress.finishedAt = new Date().toISOString();
    if (erarbeitet) progress.erarbeitet = true;
    persist();
    const title = renderFinishScreen(finishHost, model);
    if (!initialShow) title.focus({ preventScroll: true });
    announce(`${model.title}.`);
    initialShow = false;
  }

  function advance(fromStep, state) {
    // Überspringen bleibt von Erledigt unterschieden (Abschluss und Anschluss werten es aus).
    if (fromStep && state) progress.status[fromStep] = state;
    else if (fromStep && progress.status[fromStep] !== "done") progress.status[fromStep] = "skipped";
    const next = format.next(fromStep);
    if (next) show(next);
    else finish();
  }

  // Werkzeugleiste: Werkzeuge des Moduls, dessen Aktivität läuft (das Format schränkt hier nichts ein);
  // Ersatzweg „beispiel“ zeigt Tipps und Beispiel selbst, daher wie das Warm-Up nur den Rechner.
  const STEP_TOOL_MODULE = { video: "video", warmup: "warmup", beispiel: "warmup", training: "training" };
  setToolCheck(check);

  function show(step) {
    cancelCountdown();
    setToolModule(STEP_TOOL_MODULE[step] || "");
    current = step;
    progress.current = step;
    persist();
    syncNav();
    root.dataset.step = step;
    hideAll();
    document.querySelector(".mod-main")?.scrollTo({ top: 0, behavior: "auto" });
    // Übergang einheitlich oben rechts: nach dem Abschluss füllt sich „Weiter“ (Countdown, anhaltbar).
    // Ausnahme Training: Ergebnis und Lösung sollen gelesen werden, danach kommt nur noch der Abschluss.
    setNext(step === "beispiel" || progress.status[step] === "done");

    let host = hosts.get(step);
    if (host) host.hidden = false;
    else {
      host = buildStep(step);
      if (host) hosts.set(step, host);
    }
    // Fokus an den Anfang der neuen Aktivität (Tastatur, Screenreader), nicht beim ersten Laden der Seite.
    const position = format.steps.indexOf(step) + 1;
    if (host) host.setAttribute("aria-label", `Schritt ${position} von ${format.steps.length}: ${STEP_LABELS[step] || step}`);
    if (host && !initialShow) {
      host.tabIndex = -1;
      host.focus({ preventScroll: true });
    }
    if (!initialShow) announce(`Schritt ${position} von ${format.steps.length}: ${STEP_LABELS[step] || step}`);
    initialShow = false;
  }

  // Baut eine Aktivität auf und hängt sie vor den Abschluss (vor dem Rendern im Dokument: Messungen, MathJax).
  function buildStep(step) {
    if (step === "video") {
      const host = el("div", "vid-root lernen-activity lernen-activity--video");
      root.insertBefore(host, finishHost);
      const card = renderVideoCardForCheck(check, {
        vorschauBase: root.dataset.vorschauBase || "/assets/img/videos/",
        onPlay: () => setResult("video", { played: true }),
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
      const host = el("section", "cw-root lernen-activity lernen-activity--warmup");
      root.insertBefore(host, finishHost);
      renderWarmupForCheck(host, check, {
        warmupData,
        lernbereich: check.Lernbereich,
        contextKey: formatKey,
        onResults: (summary) => setResult("warmup", summary),
        onFinishReady: () => complete("warmup"),
      });
      return host;
    }

    if (step === "beispiel") {
      // Ersatz ohne Warm-Up: lesen, dann selbst weiter (ohne Countdown).
      const host = el("div", "lernen-activity lernen-activity--beispiel");
      root.insertBefore(host, finishHost);
      void renderBeispielStep(host, check);
      return host;
    }

    if (step === "training") {
      // Kein Haken in der Karte: fertig, wenn jede Teilaufgabe gelöst oder ihre Lösung aufgedeckt ist.
      // Neue Aufgabe wie in der Bibliothek über das Abzeichen „#n“ im Kartenkopf.
      const host = el("div", "lernen-activity lernen-activity--training");
      root.insertBefore(host, finishHost);
      void renderTrainingCardForCheck(host, check, {
        contextKey: formatKey,
        freeComplete: false,
        onReady: (rates, task) => {
          setTrainingResult(rates, task);
          complete("training", { countdown: false });
        },
      });
      return host;
    }
    return null;
  }

  // Fortsetzen: begonnene Einheit am letzten Schritt, erarbeitete mit dem Abschluss.
  if (progress.current && format.steps.includes(progress.current)) show(progress.current);
  else if (progress.finishedAt) finish();
  else show(format.steps[0]);
}
