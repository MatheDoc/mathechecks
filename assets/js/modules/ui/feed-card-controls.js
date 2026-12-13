/**
 * Abschluss freier Modulaufrufe (Bibliothek), ohne Bedienelement im Kartenkopf.
 * Sobald das Modul „abschließbar“ meldet (setReady(true) nach eigener Bearbeitung), ruft der Baustein
 * onComplete einmal auf (Abschluss-Popup). Erneut erst nach setReady(false), z. B. bei einer neuen Aufgabe.
 * Wird ein gespeicherter Stand beim Laden wiederhergestellt (noch keine Eingabe in der Karte), wird nur
 * still „abschließbar“ gesetzt.
 * @param {HTMLElement} section
 * @param {object} options
 * @param {string} options.cardSelector
 * @param {function} [options.onComplete]
 * @returns {{ setReady: (ready: boolean) => void } | null}
 */
export function attachFreeCompletionControl(section, { cardSelector, onComplete } = {}) {
  const card = section?.querySelector?.(cardSelector || ".check-card");
  if (!card) return null;
  // Eingaben in der Sektion (auch nach Neuaufbau der Karte) zählen als eigene Bearbeitung.
  if (section.dataset.autoCompleteBound !== "true") {
    section.dataset.autoCompleteBound = "true";
    ["pointerdown", "keydown"].forEach((type) => section.addEventListener(type, () => {
      section.dataset.autoCompleteActed = "true";
    }, true));
  }
  let ready = false;
  const setReady = (next) => {
    const isReady = Boolean(next);
    const acted = section.dataset.autoCompleteActed === "true";
    if (isReady && !ready && acted && typeof onComplete === "function") onComplete();
    ready = isReady;
  };
  return { setReady };
}

