// Player für Lernformate (Konzept: docs/plattform/lernformate.md), Prototyp mit dem Format „Check lernen“.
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
import { hasWarmupForCheck, loadWarmupData, renderWarmupForCheck } from "./warmup.js?v=20261130-leiste";
import { renderTrainingCardForCheck } from "./training.js?v=20261201-hypothesentest";
import { buildTippsList, setToolCheck, setToolModule } from "./ui/tool-panel.js?v=20261201-hypothesentest";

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

// „Check lernen“: Video → Warm-Up → Training, nach Ausbaustand des Checks.
// Ersatz: ohne Video entfällt der Schritt; ohne Warm-Up übernehmen Beispiel und Tipps.
function createCheckLernenFormat(check, { warmupData }) {
  const steps = [];
  if (hasVideoForCheck(check)) steps.push("video");
  steps.push(hasWarmupForCheck(check, warmupData) ? "warmup" : "beispiel");
  steps.push("training");
  return {
    key: "check-lernen",
    title: "Check lernen",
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
    tab.innerHTML = `<span class="lernen-step__mark" aria-hidden="true">${mark}</span>${STEP_LABELS[step] || step}`;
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

// Rückmeldung je Schritt: was in diesem Durchlauf passiert ist (Daten aus den Modulen).
function describeStep(step, results, status) {
  const r = results[step] || {};
  if (step === "video") {
    if (r.ended) return { text: "ganz angesehen", tone: "ok" };
    if (r.played) return { text: "angefangen", tone: "mid" };
    return { text: "nicht abgespielt", tone: "open" };
  }
  if (step === "warmup") {
    if (!Number.isFinite(r.gradedCount)) return { text: "nicht abgeschlossen", tone: "open" };
    if (!r.gradedCount) return { text: "abgeschlossen", tone: "ok" };
    const revealed = r.revealedCount ? `, ${r.revealedCount} mit Lösung` : "";
    return {
      text: `${r.firstTryCount} von ${r.gradedCount} Schritten auf Anhieb${revealed}`,
      tone: r.firstTryCount / r.gradedCount >= 0.7 ? "ok" : "mid",
    };
  }
  if (step === "beispiel") {
    return status.beispiel === "done" ? { text: "gelesen", tone: "ok" } : { text: "nicht angesehen", tone: "open" };
  }
  if (step === "training") {
    // Quote dieses Durchgangs (wie im Popup: zweiter Versuch und aufgedeckte Lösungen zählen anteilig),
    // dazu die Check-Quote insgesamt als Einordnung.
    if (r.unrated) return { text: "Lösungen eingeblendet, nicht gewertet", tone: "low" };
    if (status.training !== "done") return { text: "nicht bearbeitet", tone: "open" };
    if (!Number.isFinite(r.runRate)) return { text: "bearbeitet (Quote nur mit Konto)", tone: "open" };
    const overall = Number.isFinite(r.checkRate) ? ` · Check-Quote ${r.checkRate} %` : "";
    return { text: `${r.runRate} % in diesem Durchgang${overall}`, tone: r.runRate >= 80 ? "ok" : r.runRate >= 50 ? "mid" : "low" };
  }
  return { text: "", tone: "open" };
}

function buildRecommendation(steps, results) {
  const runRate = results.training?.runRate;
  if (results.training?.unrated) {
    return { weak: true, text: "Du hast dir die Lösungen angesehen. Rechne jetzt eine neue Aufgabe selbst, solange der Lösungsweg frisch ist." };
  }
  const preparationOpen = steps
    .filter((step) => step !== "training")
    .some((step) => describeStep(step, results, {}).tone === "open" && step !== "beispiel");
  if (Number.isFinite(runRate) && runRate < 50) {
    return {
      weak: true,
      text: preparationOpen
        ? "Die Aufgabe war noch schwer. Schau dir zuerst Video und Warm-Up in Ruhe an, dann rechne eine zweite Aufgabe."
        : "Die Aufgabe war noch schwer. Rechne am besten gleich eine zweite, solange alles frisch ist.",
    };
  }
  if (Number.isFinite(runRate) && runRate < 80) {
    return { weak: false, text: "Solide. Eine zweite Aufgabe festigt das Verfahren; Test und Recall kommen mit etwas Abstand in einer späteren Einheit." };
  }
  return { weak: false, text: "Du hast den Check selbst durchgerechnet. Ob er sitzt, zeigt sich mit etwas Abstand: Test, Recall und weitere Aufgaben kommen in einer späteren Einheit." };
}

function renderFinish(host, { check, nextCheck, formatKey, steps, results, status, onAgain, onRestart }) {
  const card = el("article", "check-card lernen-finish");
  card.appendChild(el("span", "lernen-finish__kicker", "Check lernen"));
  card.appendChild(el("h2", "lernen-finish__title", "Check erarbeitet"));
  card.appendChild(el("p", "lernen-finish__check", `${escapeHtml(check.Nummer)}. ${escapeHtml(check.Schlagwort || "")}`));

  const list = el("ul", "lernen-summary");
  list.setAttribute("aria-label", "Dein Durchlauf");
  steps.forEach((step) => {
    const { text, tone } = describeStep(step, results, status);
    const item = el("li", "lernen-summary__item");
    item.dataset.tone = tone;
    item.innerHTML = `<span class="lernen-summary__label">${STEP_LABELS[step] || step}</span><span class="lernen-summary__value">${escapeHtml(text)}</span>`;
    list.appendChild(item);
  });
  card.appendChild(el("p", "lernen-summary__title", "Dein Durchlauf"));
  card.appendChild(list);

  // Abschluss = Ereignis, kein Kompetenznachweis (lernformate.md). Bei schwachem Ergebnis eher wiederholen.
  const { weak, text } = buildRecommendation(steps, results);
  card.appendChild(el("p", "lernen-finish__note", escapeHtml(text)));

  const actions = el("div", "lernen-finish__actions");
  const again = el("button", `lernen-btn${weak ? " lernen-btn--primary" : ""}`, "Noch eine Aufgabe");
  again.type = "button";
  again.addEventListener("click", onAgain);
  if (weak) actions.appendChild(again);
  if (nextCheck) {
    const next = el("a", `lernen-btn${weak ? "" : " lernen-btn--primary"}`, `Nächster Check: ${escapeHtml(nextCheck.Nummer)}. ${escapeHtml(nextCheck.Schlagwort || "")} <span aria-hidden="true">→</span>`);
    next.href = playerUrl({ format: formatKey, check_id: nextCheck.check_id });
    actions.appendChild(next);
  }
  if (!weak) actions.appendChild(again);
  const overview = el("a", "lernen-btn", "Zum Lernbereich");
  overview.href = lernbereichStartUrl(check);
  actions.appendChild(overview);
  const restart = el("button", "lernen-btn lernen-btn--ghost", "Von vorn beginnen");
  restart.type = "button";
  restart.addEventListener("click", onRestart);
  actions.appendChild(restart);
  card.appendChild(actions);
  host.replaceChildren(card);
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
    title: "Check lernen",
    intro: "Wähle einen Check. Du arbeitest ihn Schritt für Schritt durch: erst zuschauen, dann mitmachen, dann selbst rechnen.",
    items: checks.map((check) => {
      const progress = loadProgress(`${formatKey}:${check.check_id}`);
      return {
        href: playerUrl({ format: formatKey, check_id: check.check_id }),
        badge: check.Nummer,
        title: check.Schlagwort || "",
        text: check["Ich kann"] || "",
        state: progress.finishedAt ? "erarbeitet" : progress.current ? "begonnen" : "",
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
    title: "Check lernen",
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
  document.title = `${check.Schlagwort} – Check lernen – MatheChecks`;

  const warmupData = await loadWarmupData(check.Gebiet, check.Lernbereich);
  const format = FORMATS[formatKey](check, { warmupData });
  const storageKey = `${formatKey}:${check.check_id}`;
  const progress = loadProgress(storageKey);
  let current = "";
  let cancelCountdown = () => {};

  const persist = () => saveProgress(storageKey, progress);
  const setResult = (step, values) => {
    progress.results[step] = { ...(progress.results[step] || {}), ...values };
    persist();
  };
  const setTrainingRates = (rates) => {
    // Werte wie im Abschluss-Popup, bereits in Prozent: Quote dieses Durchgangs und Check-Quote insgesamt.
    // Ohne Konto kommen keine Werte; bei global eingeblendeten Lösungen ist der Durchgang ungewertet.
    if (!rates) return;
    const pct = (value) => (value !== null && value !== undefined && Number.isFinite(Number(value)) ? Math.round(Number(value)) : null);
    setResult("training", {
      runRate: pct(rates.runRate),
      checkRate: pct(rates.newRate),
      unrated: Boolean(rates.quoteUnchanged),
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
    progress.finishedAt = progress.finishedAt || new Date().toISOString();
    persist();
    current = "";
    syncNav();
    root.dataset.step = "finish";
    hideAll();
    finishHost.hidden = false;
    renderFinish(finishHost, {
      check,
      nextCheck,
      formatKey,
      steps: format.steps,
      results: progress.results,
      status: progress.status,
      onAgain: () => {
        dropHost("training");
        show("training");
      },
      onRestart: () => {
        progress.status = {};
        progress.results = {};
        progress.finishedAt = "";
        [...hosts.keys()].forEach(dropHost);
        show(format.steps[0]);
      },
    });
  }

  function advance(fromStep, state) {
    if (fromStep && state) progress.status[fromStep] = state;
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

    const cached = hosts.get(step);
    if (cached) {
      cached.hidden = false;
      return;
    }
    const host = buildStep(step);
    if (host) hosts.set(step, host);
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
        onReady: (rates) => {
          setTrainingRates(rates);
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
