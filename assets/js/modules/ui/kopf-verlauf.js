// Fortschritt im Kartenkopf (rechts, keine eigene Zeile). Gestaltung: .check-card__verlauf in cards.css.
// Benannte Phasen (Warm-Up, Recall): erledigt, aktiv, offen. Hat die aktive Phase mehrere Karten, ist ihre
// Unterstreichung anteilig gefüllt (anteil 0–1, z. B. Karte 1 von 2 = 0,5), ohne Zähler.
// Auf schmalen Karten zeigt das CSS nur die aktive Phase.

export function createKopfVerlauf(label = "Fortschritt") {
  const node = document.createElement("ol");
  node.className = "check-card__verlauf";
  node.setAttribute("aria-label", label);
  return node;
}

/**
 * @param {HTMLElement} node   aus createKopfVerlauf
 * @param {{label: string, status: "erledigt"|"aktiv"|"offen", anteil?: number}[]} phasen
 */
export function renderKopfPhasen(node, phasen) {
  if (!node) return;
  node.replaceChildren();
  phasen.forEach((phase) => {
    const item = document.createElement("li");
    item.className = `check-card__phase is-${phase.status}`;
    if (phase.status === "aktiv") item.setAttribute("aria-current", "step");
    item.textContent = phase.label;
    if (phase.status === "aktiv" && Number.isFinite(phase.anteil)) {
      item.style.setProperty("--anteil", String(Math.min(Math.max(phase.anteil, 0), 1)));
    }
    node.appendChild(item);
  });
}

// Gezählte Einheiten (Test): ein Kreis je Frage, gefüllt nach Ergebnis.
// zustaende: "offen" | "aktiv" | "richtig" | "falsch". Der aktive Kreis trägt optional einen Ring,
// der sich in `sekunden` leert (Zeit für die Frage, ohne Folge).
const RING_UMFANG = 2 * Math.PI * 8;

export function renderKopfKreise(node, zustaende, { sekunden = 0 } = {}) {
  if (!node) return;
  node.classList.add("check-card__verlauf--kreise");
  node.replaceChildren();
  zustaende.forEach((zustand, index) => {
    const item = document.createElement("li");
    item.className = `check-card__kreis is-${zustand}`;
    const text = { offen: "offen", aktiv: "aktuelle Frage", richtig: "richtig", falsch: "falsch" }[zustand] || zustand;
    item.setAttribute("aria-label", `Frage ${index + 1}: ${text}`);
    if (zustand === "aktiv") {
      item.setAttribute("aria-current", "step");
      if (sekunden > 0) {
        item.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><circle class="check-card__kreis-ring" cx="10" cy="10" r="8" style="stroke-dasharray:${RING_UMFANG.toFixed(2)};--ring-umfang:${RING_UMFANG.toFixed(2)};animation-duration:${sekunden}s"/></svg>`;
      }
    }
    node.appendChild(item);
  });
}
