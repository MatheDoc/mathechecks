// Liste der Checks in der Leiste (_includes/leiste.html) und Kopf der Modulseite (_includes/module/kopf.html).
// Die Liste ist statisch (Liquid). Hier bekommt sie die Ziele des Moduls, und der gewählte Check wird überall
// gleichzeitig gesetzt: in der Liste, als Überschrift und in den Links zu den anderen Modulen.

const ANKER = { test: "test-check-", recall: "recall-check-", feynman: "fy-check-" };
const OHNE = { video: "Zu diesem Check gibt es noch kein Video", warmup: "Zu diesem Check gibt es noch kein Warm-Up" };

const eintraege = () => Array.from(document.querySelectorAll("#check-liste .check-wahl"));

function sperre(link, grund) {
  if (!link.dataset.name) link.dataset.name = link.title || "";
  if (grund) {
    link.setAttribute("aria-disabled", "true");
    link.title = grund;
  } else {
    link.removeAttribute("aria-disabled");
    link.title = link.dataset.name;
  }
}

function zeigeInListe(wahl) {
  const kasten = document.getElementById("leisteInhalt");
  if (!kasten || !wahl) return;
  const k = kasten.getBoundingClientRect();
  const w = wahl.getBoundingClientRect();
  if (w.top < k.top || w.bottom > k.bottom) kasten.scrollTop += w.top - k.top - (k.height - w.height) / 2;
}

// Arbeitsblatt in der Modulleiste: nur in Lernbereichen mit Blättern, gesperrt bei Checks ohne Blatt.
let blaetter = null;
async function setzeArbeitsblatt(checkId) {
  const link = document.querySelector("[data-ab-ziel]");
  if (!link) return;
  blaetter ||= fetch(link.dataset.abZiel).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  const urls = await blaetter;
  try { localStorage.setItem("mathechecks-arbeitsblaetter", JSON.stringify(urls)); } catch { /* nur Vorgriff für kopf.html */ }
  link.hidden = !eintraege().some((wahl) => urls[wahl.dataset.checkId]);
  if (urls[checkId]) link.href = urls[checkId];
  sperre(link, urls[checkId] ? "" : "Zu diesem Check gibt es noch kein Arbeitsblatt");
}

export function markiereCheck(checkId) {
  const wahl = eintraege().find((link) => link.dataset.checkId === checkId);
  if (!wahl) return;
  eintraege().forEach((link) => {
    if (link === wahl) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  zeigeInListe(wahl);

  const { nummer } = wahl.dataset;
  const titel = document.getElementById("modulTitel");
  if (titel) titel.textContent = wahl.querySelector("span").textContent;
  const check = document.getElementById("modulCheck");
  if (check) check.textContent = `Check ${nummer} von ${eintraege().length}`;

  const ohne = (wahl.dataset.ohne || "").split(" ");
  document.querySelectorAll("[data-modul]").forEach((link) => {
    const key = link.dataset.modul;
    link.hash = ANKER[key] ? `${ANKER[key]}${checkId}` : `check-${nummer}`;
    sperre(link, ohne.includes(key) ? OHNE[key] : "");
  });
  void setzeArbeitsblatt(checkId);
}

// ziele: check_id → Adresse (fehlt sie, ist der Check hier gesperrt). onWahl(checkId) übernimmt Klicks auf Anker der Seite.
export function bindeCheckListe({ ziele, onWahl = null, grund = "" }) {
  const key = document.body.dataset.moduleKey;
  eintraege().forEach((link) => {
    const ziel = ziele.get(link.dataset.checkId);
    if (ziel) link.href = ziel;
    sperre(link, ziel ? "" : grund || OHNE[key] || "Zu diesem Check gibt es hier noch nichts");
    link.addEventListener("click", (event) => {
      if (link.getAttribute("aria-disabled") === "true" || !onWahl) return;
      event.preventDefault();
      onWahl(link.dataset.checkId);
    });
  });
}
