// Übersicht eines Lernbereichs: Das Raster ist statisch (Liquid). Hier kommen nur für
// Angemeldete die Quoten je Modul dazu; der Platz ist reserviert, Gäste sehen ihn leer.
import {
  getUserCheckProficiency,
  getUserTestProficiency,
  getUserRecallProficiency,
  getUserFeynmanProficiency,
  getUserWarmupProficiency,
} from "../platform/progress-client.js?v=20261226-kopf2";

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

// Podcast im Kopf: schmale Leiste (Play/Pause, Fortschritt, Zeit) statt der Browser-Steuerung.
function zeitText(sekunden) {
  if (!Number.isFinite(sekunden)) return "0:00";
  const s = Math.max(0, Math.floor(sekunden));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function initPodcast(root) {
  const box = root.querySelector("[data-podcast]");
  const audio = box?.querySelector("audio");
  const play = box?.querySelector("[data-podcast-play]");
  const pos = box?.querySelector("[data-podcast-pos]");
  const zeit = box?.querySelector("[data-podcast-zeit]");
  if (!audio || !play || !pos || !zeit) return;

  const anzeigen = () => {
    const dauer = audio.duration;
    const anteil = Number.isFinite(dauer) && dauer > 0 ? audio.currentTime / dauer : 0;
    pos.value = String(Math.round(anteil * 1000));
    box.style.setProperty("--pos", `${(anteil * 100).toFixed(1)}%`);
    // Vor dem Start die Dauer, danach die Position; beides zusammen im Tooltip
    const gestartet = audio.currentTime > 0 || !audio.paused;
    zeit.textContent = zeitText(gestartet ? audio.currentTime : dauer);
    zeit.title = `${zeitText(audio.currentTime)} / ${zeitText(dauer)}`;
  };
  const knopf = () => {
    const laeuft = !audio.paused;
    play.querySelector("i").className = `fa-solid ${laeuft ? "fa-pause" : "fa-play"}`;
    play.setAttribute("aria-label", laeuft ? "Podcast anhalten" : "Podcast abspielen");
  };

  play.addEventListener("click", () => {
    if (audio.paused) void audio.play().catch(() => {});
    else audio.pause();
  });
  pos.addEventListener("input", () => {
    if (Number.isFinite(audio.duration)) audio.currentTime = (Number(pos.value) / 1000) * audio.duration;
    anzeigen();
  });
  ["loadedmetadata", "timeupdate", "ended"].forEach((name) => audio.addEventListener(name, anzeigen));
  ["play", "pause", "ended"].forEach((name) => audio.addEventListener(name, knopf));
  anzeigen();
}

export async function initUebersichtModule({ root = document.querySelector(".ub") } = {}) {
  if (!root) return;
  initPodcast(root);
  // Einleitung auf schmalen Seiten gekürzt (uebersicht.css), damit die Checks schnell in Sicht sind
  const mehr = root.querySelector("[data-intro]");
  mehr?.addEventListener("click", () => {
    const offen = root.classList.toggle("ub--intro-offen");
    mehr.setAttribute("aria-expanded", String(offen));
    mehr.textContent = offen ? "Weniger" : "Mehr lesen";
  });

  const modulKeys = Object.keys(QUELLEN);
  const ergebnisse = await Promise.all(modulKeys.map((key) => QUELLEN[key]()));
  // Nicht angemeldet oder nicht konfiguriert: alle Aufrufe werden übersprungen, nichts zu tun.
  if (!ergebnisse.some((res) => res?.ok)) return;

  const raten = {};
  modulKeys.forEach((key, i) => {
    raten[key] = ergebnisse[i]?.ok ? rateJeCheck(ergebnisse[i].data) : new Map();
  });

  // Module ohne Quote (Video, Skript, Arbeitsblatt) tragen einen Strich, sobald Quoten erscheinen:
  // Dort fehlt nichts, es gibt nur keine Quote.
  root.querySelectorAll("a.ub-modul .ub-modul__quote:not([data-quote])").forEach((slot) => { slot.textContent = "–"; });

  root.querySelectorAll(".ub-check[data-check-id]").forEach((row) => {
    const checkId = row.dataset.checkId;
    row.querySelectorAll("[data-quote]").forEach((slot) => {
      const rate = raten[slot.dataset.quote]?.get(checkId);
      if (!Number.isFinite(rate)) return;
      const text = `${Math.round(rate)} %`;
      slot.textContent = text;
      // Bewertungsfarbe wie überall: ab 80 % grün, ab 50 % orange, darunter rot (uebersicht.css)
      slot.dataset.ton = rate >= 80 ? "gut" : rate >= 50 ? "mittel" : "schwach";
      const link = slot.closest("a");
      if (link) link.setAttribute("aria-label", `${link.getAttribute("aria-label")}, Quote ${text}`);
    });
  });
}
