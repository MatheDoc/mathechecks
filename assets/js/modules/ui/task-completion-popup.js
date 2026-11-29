// Einheitliches Abschluss-Popup aller Session-Aktivitäten (Start/Training/Test/Recall/Feynman/Flashcards).
// Spezifikation: docs/plattform/quoten.md (Abschluss-Popup, Quotendelta), docs/plattform/feed.md (Nächste Aktion).

import { goToNextFeedActivity } from "./feed-card-controls.js?v=20261121-feed-simple";

const OVERLAY_CLASS = "task-completion-overlay";

function closeExistingPopups() {
  document.querySelectorAll(`.${OVERLAY_CLASS}`).forEach((node) => node.remove());
}

function formatRate(rate) {
  if (rate === null || rate === undefined || !Number.isFinite(Number(rate))) return null;
  const rounded = Math.round(Number(rate));
  return `${rounded}\u202f%`;
}

function buildQuoteDelta(previousRate, newRate, { labelText = "Deine Quote für diesen Check", runRate = null } = {}) {
  const wrap = document.createElement("div");
  wrap.className = "task-completion-popup__quote";

  const hasNew = Number.isFinite(Number(newRate));
  const hasPrev = Number.isFinite(Number(previousRate));

  if (!hasNew) {
    wrap.classList.add("is-empty");
    const note = document.createElement("p");
    note.className = "task-completion-popup__quote-note";
    note.textContent = "Quote wird nach dem ersten gewerteten Durchgang sichtbar.";
    wrap.appendChild(note);
    return wrap;
  }

  const direction = !hasPrev
    ? "neutral"
    : Number(newRate) > Number(previousRate)
      ? "up"
      : Number(newRate) < Number(previousRate)
        ? "down"
        : "flat";
  wrap.classList.add(`is-${direction}`);

  const label = document.createElement("div");
  label.className = "task-completion-popup__quote-label";
  label.textContent = labelText;
  wrap.appendChild(label);

  const valueRow = document.createElement("div");
  valueRow.className = "task-completion-popup__quote-values";

  if (hasPrev && direction !== "flat") {
    const prev = document.createElement("span");
    prev.className = "task-completion-popup__quote-prev";
    prev.textContent = formatRate(previousRate);
    valueRow.appendChild(prev);

    const arrow = document.createElement("span");
    arrow.className = "task-completion-popup__quote-arrow";
    arrow.textContent = direction === "up" ? "\u2191" : "\u2193";
    valueRow.appendChild(arrow);
  }

  const current = document.createElement("span");
  current.className = "task-completion-popup__quote-current";
  current.textContent = formatRate(newRate);
  valueRow.appendChild(current);

  wrap.appendChild(valueRow);

  // Nur zeigen, wenn der Durchgang von der gemittelten Quote abweicht (sonst redundant).
  const hasRun = Number.isFinite(Number(runRate));
  if (hasRun && Math.round(Number(runRate)) !== Math.round(Number(newRate))) {
    const run = document.createElement("p");
    run.className = "task-completion-popup__quote-run";
    run.textContent = `Dieser Durchgang: ${formatRate(runRate)}`;
    wrap.appendChild(run);
  }

  return wrap;
}

function buildDialogButton({ variant = "primary", icon = "", label = "", detail = "" } = {}) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `task-completion-popup__button task-completion-popup__button--${variant}`;

  const iconNode = document.createElement("span");
  iconNode.className = "task-completion-popup__button-icon";
  iconNode.setAttribute("aria-hidden", "true");
  iconNode.textContent = icon;
  button.appendChild(iconNode);

  const copy = document.createElement("span");
  copy.className = "task-completion-popup__button-copy";

  const labelNode = document.createElement("span");
  labelNode.className = "task-completion-popup__button-label";
  labelNode.textContent = label;
  copy.appendChild(labelNode);

  if (detail) {
    const detailNode = document.createElement("span");
    detailNode.className = "task-completion-popup__button-detail";
    detailNode.textContent = detail;
    copy.appendChild(detailNode);
  }

  button.appendChild(copy);
  return button;
}

/**
 * Zeigt das Abschluss-Popup.
 * @param {object} options
 * @param {("start"|"training"|"test"|"recall"|"feynman"|"flashcards")} options.mode
 * @param {boolean} options.showQuote   Quotendelta anzeigen.
 * @param {number|null} options.previousRate
 * @param {number|null} options.newRate
 * @param {number|null} options.runRate    Score des aktuellen Durchgangs (Prozent).
 * @param {function} options.onRepeat   Callback fuer "Wiederholen" (ohne Callback: Button entfaellt).
 * @param {function} options.onDashboard Callback fuer "Zum Dashboard".
 * @param {function} options.onStay     Callback fuer "Auf Seite bleiben" (Popup schliessen, Zustand behalten).
 */
export function showTaskCompletionPopup({
  mode = "training",
  showQuote = false,
  quoteUnchanged = false,
  previousRate = null,
  newRate = null,
  runRate = null,
  onRepeat = null,
  onDashboard = null,
  onStay = null,
} = {}) {
  closeExistingPopups();

  const overlay = document.createElement("div");
  overlay.className = OVERLAY_CLASS;
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");

  const popup = document.createElement("div");
  popup.className = `task-completion-popup task-completion-popup--${mode}`;

  const eyebrow = document.createElement("p");
  eyebrow.className = "task-completion-popup__eyebrow";
  eyebrow.textContent = "Abschluss";
  popup.appendChild(eyebrow);

  const heading = document.createElement("h2");
  heading.className = "task-completion-popup__title";
  heading.textContent = mode === "training"
    ? "Aufgabe abgeschlossen"
    : mode === "recall"
      ? "Recall abgeschlossen"
      : mode === "test"
        ? "Test abgeschlossen"
        : mode === "start"
          ? "Start abgeschlossen"
          : "Durchgang abgeschlossen";
  popup.appendChild(heading);

  if (showQuote && !quoteUnchanged) {
    popup.appendChild(buildQuoteDelta(previousRate, newRate, {
      runRate,
      labelText: mode === "recall"
        ? "Deine Recall-Quote für diesen Check"
        : mode === "feynman"
          ? "Deine Feynman-Quote für diesen Check"
          : mode === "test"
            ? "Deine Test-Quote für diesen Check"
            : "Deine Trainings-Quote für diesen Check",
    }));
  }

  if (quoteUnchanged) {
    const note = document.createElement("p");
    note.className = "task-completion-popup__void-note";
    note.textContent = "Dieser Durchgang wurde nicht gewertet, da alle Lösungen angezeigt wurden. Deine Quote bleibt unverändert, und er zählt nicht für deine Session.";
    popup.appendChild(note);
  }

  const close = () => overlay.remove();

  const actions = document.createElement("div");
  actions.className = "task-completion-popup__actions";

  // Ein ungewerteter Durchgang schreibt keine Session-Gutschrift; "Nächste Aktion" würde hierher zurückführen.
  if (!quoteUnchanged) {
    const nextBtn = buildDialogButton({
      variant: "primary",
      icon: "\u2705",
      label: "N\u00e4chste Aktion",
      detail: "Empfehlung aus deiner Session",
    });
    nextBtn.addEventListener("click", () => {
      nextBtn.disabled = true;
      void goToNextFeedActivity().finally(close);
    });
    actions.appendChild(nextBtn);
  }

  const dashboardBtn = buildDialogButton({
    variant: "secondary",
    icon: "\u2197",
    label: "Zum Dashboard",
    detail: "\u00dcbersicht",
  });
  dashboardBtn.addEventListener("click", () => {
    close();
    if (typeof onDashboard === "function") {
      onDashboard();
      return;
    }
    window.location.assign("/dashboard.html");
  });
  actions.appendChild(dashboardBtn);

  if (typeof onRepeat === "function") {
    const repeatDetail = mode === "training" ? "Neue Variante" : "Neuer Durchgang";
    const repeatBtn = buildDialogButton({
      variant: "neutral",
      icon: "\u21ba",
      label: "Wiederholen",
      detail: repeatDetail,
    });
    repeatBtn.addEventListener("click", () => {
      close();
      onRepeat();
    });
    actions.appendChild(repeatBtn);
  }

  const stayBtn = buildDialogButton({
    variant: "neutral",
    icon: "\u2713",
    label: "Auf Seite bleiben",
    detail: mode === "start" || mode === "flashcards" ? "Weiter ansehen" : "Antworten ansehen",
  });
  stayBtn.addEventListener("click", () => {
    close();
    if (typeof onStay === "function") onStay();
  });
  actions.appendChild(stayBtn);

  popup.appendChild(actions);
  overlay.appendChild(popup);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) close();
  });
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape") close();
    },
    { once: true }
  );

  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add("is-visible"));
  return { close };
}
