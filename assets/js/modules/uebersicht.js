// Übersicht eines Lernbereichs: Das Raster ist statisch (Liquid). Hier kommen nur für
// Angemeldete die Quoten je Modul dazu; der Platz ist reserviert, Gäste sehen ihn leer.
import {
  completeSessionStart,
  getUserCheckProficiency,
  getUserTestProficiency,
  getUserRecallProficiency,
  getUserFeynmanProficiency,
  getUserWarmupProficiency,
} from "../platform/progress-client.js?v=20261214-abschluss";

const QUELLEN = {
  warmup: getUserWarmupProficiency,
  training: getUserCheckProficiency,
  test: getUserTestProficiency,
  recall: getUserRecallProficiency,
  feynman: getUserFeynmanProficiency,
};

function rateJeCheck(proficiency) {
  const map = new Map();
  const checks = Array.isArray(proficiency?.checks) ? proficiency.checks : [];
  checks.forEach((entry) => {
    const rate = Number(entry?.rate);
    if (entry?.checkId && Number.isFinite(rate)) map.set(String(entry.checkId), rate);
  });
  return map;
}

export async function initUebersichtModule({ root = document.querySelector(".ub"), lernbereich = "" } = {}) {
  if (!root) return;

  // Feed-Schritt „start“ (bis zum Abbau des Feeds): Wer die Übersicht öffnet, hat sich orientiert (idempotent, still).
  if (lernbereich) void completeSessionStart({ lernbereichSlug: lernbereich });

  const modulKeys = Object.keys(QUELLEN);
  const ergebnisse = await Promise.all(modulKeys.map((key) => QUELLEN[key]()));
  // Nicht angemeldet oder nicht konfiguriert: alle Aufrufe werden übersprungen, nichts zu tun.
  if (!ergebnisse.some((res) => res?.ok)) return;

  const raten = {};
  modulKeys.forEach((key, i) => {
    raten[key] = ergebnisse[i]?.ok ? rateJeCheck(ergebnisse[i].data) : new Map();
  });

  root.querySelectorAll(".ub-check[data-check-id]").forEach((row) => {
    const checkId = row.dataset.checkId;
    row.querySelectorAll("[data-quote]").forEach((slot) => {
      const rate = raten[slot.dataset.quote]?.get(checkId);
      if (!Number.isFinite(rate)) return;
      const text = `${Math.round(rate)} %`;
      slot.textContent = text;
      const link = slot.closest("a");
      if (link) link.setAttribute("aria-label", `${link.getAttribute("aria-label")}, Quote ${text}`);
    });
  });
}
