// Freitextfeld für KI-ausgewertete Antworten (Recall, Feynman): Feldbaustein des Trainings
// (task-render.css, .answer-field-group--text) mit Tinte, Mikrofon, Auge und Lösungsschild,
// darunter eine Zeile mit reservierter Höhe für die Rückmeldung der KI (.feld-rueckmeldung).
// Zustände des Felds (data-feld-zustand): offen = Mikrofon, falsch = Auge, fertig = nichts.

export const AUGE_SVG = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 8s2.6-5 7-5 7 5 7 5-2.6 5-7 5-7-5-7-5Z"/><circle cx="8" cy="8" r="2"/></svg>';

export const FELD_ERGEBNIS_KLASSEN = ["is-correct", "is-incorrect", "is-partial"];

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Markup von Feld und Rückmeldungszeile. inputAttrs: zusätzliche Attribute der textarea (fertig escaped).
 */
export function renderFreitextFeldMarkup({ id, inputClass = "", inputAttrs = "", placeholder = "", ariaLabel = "", maxlength = 600, augeLabel = "Lösung zeigen" }) {
  return `
    <span class="answer-field-group answer-field-group--text" data-feld-zustand="offen">
      <textarea class="answer-input ${inputClass}" id="${escapeHtml(id)}" rows="1" maxlength="${maxlength}" data-answer-text ${inputAttrs}${ariaLabel ? ` aria-label="${escapeHtml(ariaLabel)}"` : ""} placeholder="${escapeHtml(placeholder)}"></textarea>
      <button class="feld-auge" type="button" title="${escapeHtml(augeLabel)}" aria-label="${escapeHtml(augeLabel)}" data-feld-auge>${AUGE_SVG}</button>
    </span>
    <p class="feld-rueckmeldung" data-feld-rueckmeldung aria-live="polite"></p>
  `;
}

export function setFeldZustand(itemEl, zustand) {
  const group = itemEl?.querySelector(".answer-field-group");
  if (group) group.dataset.feldZustand = zustand;
}

// Lösung als Schild unter dem Feld; gibt das Schild zurück (für Formelsatz durch den Aufrufer).
export function showFeldLoesung(itemEl, text) {
  const group = itemEl?.querySelector(".answer-field-group");
  if (!group) return null;
  const vorhanden = group.querySelector(":scope > .feld-loesung");
  if (vorhanden) return vorhanden;
  const badge = document.createElement("span");
  badge.className = "feld-loesung";
  badge.textContent = text || "";
  badge.setAttribute("aria-label", `Lösung: ${text || ""}`);
  group.appendChild(badge);
  return badge;
}

// cls: correct | partial | incorrect | neutral
export function setFeldRueckmeldung(itemEl, text = "", cls = "") {
  const feedback = itemEl?.querySelector("[data-feld-rueckmeldung]");
  if (!feedback) return;
  const klasse = cls === "wrong" ? "incorrect" : cls;
  feedback.textContent = text;
  feedback.className = `feld-rueckmeldung${klasse ? ` is-${klasse}` : ""}`;
}

export function resetFreitextFeld(itemEl) {
  const input = itemEl?.querySelector("textarea.answer-input");
  if (input) {
    input.classList.remove(...FELD_ERGEBNIS_KLASSEN);
    input.readOnly = false;
  }
  itemEl?.querySelector(".feld-loesung")?.remove();
  setFeldRueckmeldung(itemEl);
  setFeldZustand(itemEl, "offen");
}
