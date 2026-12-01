// Einheitliches Abschluss-Popup freier Aktivitäten (Bibliothek): Start, Warm-Up, Training, Test, Recall,
// Feynman, Flashcards. Zeigt Quote bzw. Zusammenfassung, einziger Knopf „OK“; man bleibt auf der Seite.
// Übergänge zu anderen Aktivitäten regeln die Lernformate (docs/plattform/lernformate.md).
// Spezifikation Quotendelta: docs/plattform/quoten.md.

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

/**
 * Zeigt das Abschluss-Popup.
 * @param {object} options
 * @param {("start"|"warmup"|"training"|"test"|"recall"|"feynman"|"flashcards")} options.mode
 * @param {boolean} options.showQuote   Quotendelta anzeigen.
 * @param {number|null} options.previousRate
 * @param {number|null} options.newRate
 * @param {number|null} options.runRate    Score des aktuellen Durchgangs (Prozent).
 * @param {string} options.summary  Zusammenfassung ohne Quote (z. B. Warm-Up), reiner Text.
 * @param {function} options.onClose  Nach „OK“ bzw. Schließen.
 * Ältere Optionen (onRepeat, onDashboard, onStay) werden ignoriert: keine Wahlmöglichkeiten im Popup.
 */
export function showTaskCompletionPopup({
  mode = "training",
  showQuote = false,
  quoteUnchanged = false,
  previousRate = null,
  newRate = null,
  runRate = null,
  summary = "",
  onClose = null,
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

  const TITLES = {
    training: "Aufgabe abgeschlossen",
    recall: "Recall abgeschlossen",
    test: "Test abgeschlossen",
    start: "Start abgeschlossen",
    warmup: "Warm-Up abgeschlossen",
    feynman: "Feynman abgeschlossen",
  };
  const heading = document.createElement("h2");
  heading.className = "task-completion-popup__title";
  heading.textContent = TITLES[mode] || "Durchgang abgeschlossen";
  popup.appendChild(heading);

  if (summary) {
    const summaryNode = document.createElement("p");
    summaryNode.className = "task-completion-popup__summary";
    summaryNode.textContent = summary;
    popup.appendChild(summaryNode);
  }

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

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    overlay.remove();
    document.removeEventListener("keydown", onKey);
    if (typeof onClose === "function") onClose();
  };
  const onKey = (event) => {
    if (event.key === "Escape") close();
  };

  const actions = document.createElement("div");
  actions.className = "task-completion-popup__actions task-completion-popup__actions--single";
  const okBtn = document.createElement("button");
  okBtn.type = "button";
  okBtn.className = "task-completion-popup__ok";
  okBtn.textContent = "OK";
  okBtn.addEventListener("click", close);
  actions.appendChild(okBtn);

  popup.appendChild(actions);
  overlay.appendChild(popup);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) close();
  });
  document.addEventListener("keydown", onKey);

  document.body.appendChild(overlay);
  requestAnimationFrame(() => {
    overlay.classList.add("is-visible");
    okBtn.focus({ preventScroll: true });
  });
  return { close };
}
