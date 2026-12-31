// Modulabschluss (Konzept: docs/plattform/lernformate.md, „Modulabschluss“; Quoten: docs/plattform/quoten.md).
// Ersetzt das frühere Abschluss-Popup. Ablauf in jedem Modul: Ist die Aktivität fertig, wird der Hauptknopf
// unten rechts zu „Zum Abschluss“ (abschlussKnopf); erst der Klick zeigt die Abschlussansicht in derselben
// Karte (zeigeModulAbschluss): Ergebnis dieses Durchgangs, mit Konto die Modulquote mit Tendenz, eine
// Empfehlung (Regeln in empfehlungFuer) und schlicht „Wiederholen“ und „Zur Übersicht“.
// „Zurück“ blendet die Karte wieder ein (z. B. um Lösungen nachzulesen).
import { getChecksByLernbereich } from "../../data/checks-repo.js?v=20261221-blatt";

const MODULE = {
  video: { name: "Video", quote: null },
  warmup: { name: "Warm-Up", quote: "Warm-Up-Quote" },
  training: { name: "Training", quote: "Trainings-Quote" },
  test: { name: "Test", quote: "Test-Quote" },
  recall: { name: "Recall", quote: "Recall-Quote" },
  feynman: { name: "Feynman", quote: "Feynman-Quote" },
};

// Grenzen der Empfehlungen (Prozent), aus den Prototypen der Formate übernommen; leicht anpassbar.
const GUT = 80;
const MITTEL = 50;

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

function el(tag, className = "", text = null) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== null) node.textContent = text;
  return node;
}

const zahl = (wert) => (wert !== null && wert !== undefined && Number.isFinite(Number(wert)) ? Number(wert) : null);
const prozent = (wert) => `${Math.round(wert)} %`;

/* ───────────────────────── Ziele der Empfehlungen ───────────────────────── */

export function modulUrl(check, modul) {
  const base = `/lernbereiche/${check.Gebiet}/${check.Lernbereich}/`;
  if (modul === "uebersicht") return `${base}#check-${check.Nummer}`;
  return `${base}${modul}.html?check_id=${encodeURIComponent(String(check.check_id || ""))}`;
}

function uebersichtUrl(check) {
  return `/lernbereiche/${check.Gebiet}/${check.Lernbereich}/`;
}

const warmupCache = new Map();
function warmupIds(check) {
  const url = `/lernbereiche/${check.Gebiet}/${check.Lernbereich}/warmup-data.json`;
  if (!warmupCache.has(url)) {
    warmupCache.set(url, fetch(url)
      .then((response) => (response.ok ? response.json() : {}))
      .then((data) => new Set(Object.values(data && typeof data === "object" ? data : {}).map((entry) => String(entry?.check_id || ""))))
      .catch(() => new Set()));
  }
  return warmupCache.get(url);
}

const hatVideo = (check) => YOUTUBE_ID.test(String(check?.video || "").trim());
const hatWarmup = async (check) => (await warmupIds(check)).has(String(check?.check_id || ""));

// Einstieg in einen Check zum Neulernen: Video, sonst Warm-Up, sonst Training.
async function einstieg(check) {
  if (hatVideo(check)) return { modul: "video", label: "Zum Video" };
  if (await hatWarmup(check)) return { modul: "warmup", label: "Zum Warm-Up" };
  return { modul: "training", label: "Zum Training" };
}

async function naechsterCheck(check) {
  try {
    const checks = await getChecksByLernbereich(check.Lernbereich);
    const index = checks.findIndex((entry) => String(entry.check_id) === String(check.check_id));
    return index >= 0 ? checks[index + 1] || null : null;
  } catch {
    return null;
  }
}

async function zumNaechstenCheck(check, text) {
  const naechster = await naechsterCheck(check);
  if (!naechster) {
    return { text: "Das war der letzte Check dieses Lernbereichs.", label: "Zur Übersicht", href: uebersichtUrl(check) };
  }
  const ziel = await einstieg(naechster);
  return {
    text,
    label: `Weiter mit Check ${naechster.Nummer}`,
    href: modulUrl(naechster, ziel.modul),
  };
}

/**
 * Empfehlung nach einem Modul (eine Hauptempfehlung, höchstens eine Alternative).
 * lauf: Ergebnis dieses Durchgangs in Prozent oder null; aufgedeckt: Lösungen angezeigt (Training).
 * Ergebnis: { text, label, href } oder { text, label, wiederholen: true }, optional alternative.
 */
export async function empfehlungFuer(modul, check, { lauf = null, aufgedeckt = false } = {}) {
  const wert = zahl(lauf);
  switch (modul) {
    case "warmup":
      return wert !== null && wert < GUT
        ? { text: "Rechne jetzt eine Aufgabe selbst. Tipps und Beispiel findest du dabei in der Werkzeugleiste.", label: "Zum Training", href: modulUrl(check, "training") }
        : { text: "Du kennst jetzt das Vorgehen. Rechne eine Aufgabe ganz selbst.", label: "Zum Training", href: modulUrl(check, "training") };
    case "training": {
      if (wert !== null && wert >= GUT && !aufgedeckt) {
        const weiter = await zumNaechstenCheck(check, "Das sitzt. Den Test machst du am besten mit etwas Abstand, zum Beispiel morgen.");
        return { ...weiter, alternative: { label: "Noch eine Aufgabe", wiederholen: true } };
      }
      const naechster = await naechsterCheck(check);
      const alternative = naechster
        ? { label: `Weiter mit Check ${naechster.Nummer}`, href: modulUrl(naechster, (await einstieg(naechster)).modul) }
        : null;
      const text = wert !== null && wert < MITTEL
        ? "Sieh dir zuerst das Beispiel an und rechne dann noch eine Aufgabe."
        : "Rechne gleich noch eine Aufgabe, solange du im Thema bist.";
      return { text, label: "Noch eine Aufgabe", wiederholen: true, alternative };
    }
    case "test": {
      if (wert !== null && wert >= GUT) {
        return { text: "Der Check sitzt. Die beste Probe: Erkläre ihn.", label: "Zu Feynman", href: modulUrl(check, "feynman") };
      }
      if (wert !== null && wert >= MITTEL) {
        return {
          text: "Ein paar Lücken. Frag dich im Recall ab, was du noch weißt, und mach den Test in ein paar Tagen noch einmal.",
          label: "Zum Recall",
          href: modulUrl(check, "recall"),
          alternative: { label: "Zum Training", href: modulUrl(check, "training") },
        };
      }
      const ziel = await einstieg(check);
      return { text: "Arbeite den Check noch einmal von vorn durch.", label: ziel.label, href: modulUrl(check, ziel.modul) };
    }
    case "recall":
      return { text: "Wende das Vorgehen jetzt an einer neuen Aufgabe an.", label: "Zum Training", href: modulUrl(check, "training") };
    case "feynman":
      return zumNaechstenCheck(check, "Erklären ist die stärkste Probe. Weiter mit dem nächsten Check.");
    default:
      return null;
  }
}

/* ───────────────────────── Knopf „Zum Abschluss“ ───────────────────────── */

/**
 * Macht den Hauptknopf des Kartenfußes zu „Zum Abschluss“ (bereit = true) bzw. stellt ihn zurück.
 * Der ursprüngliche Knopf bleibt erhalten und wird nur versteckt.
 */
export function abschlussKnopf(card, { bereit, onClick, haupt = null } = {}) {
  const fuss = card?.querySelector(":scope > .check-card__fuss");
  if (!fuss) return;
  let knopf = fuss.querySelector("[data-modul-abschluss-knopf]");
  const original = haupt || fuss.querySelector(".knopf--haupt:not([data-modul-abschluss-knopf])");
  if (!bereit) {
    knopf?.remove();
    if (original) original.hidden = false;
    return;
  }
  if (!knopf) {
    knopf = el("button", "knopf knopf--haupt");
    knopf.type = "button";
    knopf.dataset.modulAbschlussKnopf = "";
    knopf.innerHTML = "Zum Abschluss <span aria-hidden=\"true\">→</span>";
    fuss.appendChild(knopf);
  }
  knopf.onclick = onClick;
  if (original) original.hidden = true;
}

/* ───────────────────────── Abschlussansicht ───────────────────────── */

function ergebnisBlock(modul, ergebnis) {
  const block = el("div", "modul-abschluss__ergebnis");
  const lauf = zahl(ergebnis.lauf);
  const nachher = zahl(ergebnis.nachher);
  const vorher = zahl(ergebnis.vorher);

  if (ergebnis.ungewertet) {
    block.appendChild(el("p", "modul-abschluss__notiz", "Dieser Durchgang wird nicht gewertet, weil alle Lösungen angezeigt wurden, bevor du etwas geprüft hast. Deine Quote bleibt unverändert."));
    return block;
  }

  if (lauf !== null) {
    const zeile = el("p", "modul-abschluss__lauf");
    zeile.append(el("span", "modul-abschluss__zahl", prozent(lauf)), el("span", "modul-abschluss__zahl-label", "in diesem Durchgang"));
    block.appendChild(zeile);
  }
  if (ergebnis.text) block.appendChild(el("p", "modul-abschluss__text", ergebnis.text));

  const quoteName = MODULE[modul]?.quote;
  if (quoteName && nachher !== null) {
    const tendenz = el("p", "modul-abschluss__tendenz");
    const differenz = vorher !== null ? Math.round(nachher) - Math.round(vorher) : null;
    if (differenz !== null && differenz !== 0) {
      tendenz.classList.add(differenz > 0 ? "is-up" : "is-down");
      tendenz.append(
        `${quoteName} für diesen Check: ${prozent(vorher)} → ${prozent(nachher)} `,
        el("span", "modul-abschluss__delta", `${differenz > 0 ? "+" : "−"}${Math.abs(differenz)}`)
      );
    } else if (vorher !== null) {
      tendenz.textContent = `${quoteName} für diesen Check: ${prozent(nachher)}, unverändert`;
    } else {
      tendenz.textContent = `${quoteName} für diesen Check: jetzt ${prozent(nachher)}`;
    }
    block.appendChild(tendenz);
  }
  return block;
}

function knopfFuer(ziel, { haupt, wiederholen }) {
  if (ziel.wiederholen) {
    const knopf = el("button", haupt ? "knopf knopf--haupt" : "knopf", ziel.label);
    knopf.type = "button";
    knopf.addEventListener("click", wiederholen);
    return knopf;
  }
  const link = el("a", haupt ? "knopf knopf--haupt" : "knopf", ziel.label);
  link.href = ziel.href;
  return link;
}

/**
 * Zeigt die Abschlussansicht in der Karte.
 * @param {HTMLElement} card  .check-card (Kopf bleibt, Körper und Fuß werden ausgeblendet)
 * @param {object} options
 * @param {string} options.modul  video | warmup | training | test | recall | feynman
 * @param {object} options.check  Eintrag aus checks.json
 * @param {object} options.ergebnis  { lauf, text, vorher, nachher, ungewertet, aufgedeckt }
 * @param {function} [options.onWiederholen]  neuer Durchgang (ohne: kein Knopf „Wiederholen“)
 * @param {{ label: string, aktion: function }} [options.zusatz]  weitere Aktivität desselben Moduls, als Alternative angeboten
 * @returns {{ schliessen: () => void }}
 */
export function zeigeModulAbschluss(card, { modul, check, ergebnis = {}, onWiederholen = null, zusatz = null } = {}) {
  if (!card || !check) return { schliessen() {} };
  card.querySelector(":scope > .modul-abschluss")?.remove();

  const ansicht = el("div", "modul-abschluss");
  const koerper = el("div", "check-card__body modul-abschluss__koerper");
  const spalte = el("div", "lern-spalte");
  // Im Training endet eine Aufgabe von vielen, nicht das Modul
  const titel = el("h2", "modul-abschluss__titel", `${modul === "training" ? "Aufgabe" : MODULE[modul]?.name || "Modul"} abgeschlossen`);
  titel.tabIndex = -1;
  const kopf = el("div", "modul-abschluss__kopf");
  kopf.innerHTML = '<svg class="logo" aria-hidden="true" focusable="false"><use href="#mc-logo"/></svg>'; // Zeichnung: _includes/leiste.html
  kopf.appendChild(titel);
  spalte.append(kopf, ergebnisBlock(modul, ergebnis));

  const weiter = el("section", "modul-abschluss__weiter");
  weiter.setAttribute("aria-label", "Wie geht es weiter?");
  weiter.appendChild(el("h3", "modul-abschluss__weiter-titel", "Wie geht es weiter?"));
  spalte.appendChild(weiter);
  koerper.appendChild(spalte);

  const fuss = el("div", "check-card__fuss");
  const zurueck = el("button", "knopf knopf--still", "← Zurück");
  zurueck.type = "button";
  const status = el("span", "check-card__fuss-status");
  const wiederholenKnopf = el("button", "knopf", "Wiederholen");
  wiederholenKnopf.type = "button";
  const uebersicht = el("a", "knopf", "Zur Übersicht");
  uebersicht.href = modulUrl(check, "uebersicht");
  fuss.append(zurueck, status);
  if (typeof onWiederholen === "function") fuss.appendChild(wiederholenKnopf);
  fuss.appendChild(uebersicht);

  ansicht.append(koerper, fuss);
  card.appendChild(ansicht);
  card.classList.add("zeigt-abschluss");

  const schliessen = () => {
    ansicht.remove();
    card.classList.remove("zeigt-abschluss");
  };
  const wiederholen = () => {
    schliessen();
    onWiederholen?.();
  };
  zurueck.addEventListener("click", () => {
    schliessen();
    card.querySelector("[data-modul-abschluss-knopf]")?.focus({ preventScroll: true });
  });
  wiederholenKnopf.addEventListener("click", wiederholen);

  empfehlungFuer(modul, check, { lauf: ergebnis.lauf, aufgedeckt: ergebnis.aufgedeckt }).then((empfehlung) => {
    if (!empfehlung || !ansicht.isConnected) return;
    // Wiederholen als Hauptempfehlung: nicht zusätzlich im Fuß.
    if (empfehlung.wiederholen) wiederholenKnopf.remove();
    weiter.appendChild(el("p", "modul-abschluss__weiter-text", empfehlung.text));
    const knoepfe = el("div", "modul-abschluss__knoepfe");
    knoepfe.appendChild(knopfFuer(empfehlung, { haupt: true, wiederholen }));
    if (empfehlung.alternative) knoepfe.appendChild(knopfFuer(empfehlung.alternative, { haupt: false, wiederholen }));
    if (zusatz) {
      knoepfe.appendChild(knopfFuer({ label: zusatz.label, wiederholen: true }, {
        haupt: false,
        wiederholen: () => { schliessen(); zusatz.aktion(); },
      }));
    }
    weiter.appendChild(knoepfe);
  });

  requestAnimationFrame(() => titel.focus({ preventScroll: true }));
  return { schliessen };
}

// Taskscore aus Feldzuständen wie auf dem Server (quoten.md): Feldscore 1 − (n − 1) · p, aufgelöst 0,
// gemittelt je Gruppe, dann über die Gruppen. Für Lernende ohne Konto (Training, Warm-Up).
export const VERSUCHSABZUG = 0.5;
export function lokalerScore(gruppen) {
  if (!Array.isArray(gruppen) || !gruppen.length) return null;
  const werte = gruppen.map((felder) => {
    if (!Array.isArray(felder) || !felder.length) return 0;
    const summe = felder.reduce((acc, feld) => acc
      + (feld?.correct && !feld?.revealed ? Math.max(0, 1 - (Math.max(1, Number(feld.attempts) || 1) - 1) * VERSUCHSABZUG) : 0), 0);
    return summe / felder.length;
  });
  return Math.round((werte.reduce((a, b) => a + b, 0) / werte.length) * 100);
}
