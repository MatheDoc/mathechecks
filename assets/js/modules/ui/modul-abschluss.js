// Modulabschluss (Konzept: docs/plattform/lernformate.md, „Modulabschluss“; Quoten: docs/plattform/quoten.md).
// Ersetzt das frühere Abschluss-Popup. Ablauf in jedem Modul: Ist die Aktivität fertig, wird der Hauptknopf
// unten rechts zu „Zum Abschluss“ (abschlussKnopf); erst der Klick zeigt die Abschlussansicht in derselben
// Karte (zeigeModulAbschluss): Ergebnis dieses Durchgangs, mit Konto die Modulquote mit Tendenz, das nächste
// Modul der festen Kette (empfehlungFuer), daneben „Wiederholen“, im Fuß „Zur Übersicht“.
// „Zurück“ blendet die Karte wieder ein (z. B. um Lösungen nachzulesen).
import { getChecksByLernbereich } from "../../data/checks-repo.js?v=20261221-blatt";

// zu und text: Knopf und Satz, wenn das Modul als nächstes empfohlen wird
const MODULE = {
  video: { name: "Video", quote: null },
  warmup: { name: "Warm-Up", quote: "Warm-Up-Quote", zu: "zum Warm-Up", text: "Geh das Vorgehen Schritt für Schritt durch." },
  training: { name: "Training", quote: "Trainings-Quote", zu: "zum Training", text: "Rechne jetzt eine Aufgabe selbst." },
  test: { name: "Test", quote: "Test-Quote", zu: "zum Test", text: "Prüfe, ob du alles verstanden hast." },
  recall: { name: "Recall", quote: "Recall-Quote", zu: "zum Recall", text: "Frag dich ab, was du noch auswendig weißt." },
  feynman: { name: "Feynman", quote: "Feynman-Quote", zu: "zu Feynman", text: "Die beste Probe: Erkläre es selbst." },
};

// Feste Kette, unabhängig vom Ergebnis; nach Feynman folgt das Video des nächsten Checks.
const KETTE = ["video", "warmup", "training", "test", "recall", "feynman"];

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

// Module, die es zu einem Check nicht gibt, kennt die Check-Liste im Modulkopf (_includes/module/kopf.html).
function erstesModul(check, module) {
  const wahl = document.querySelector(`.check-wahl[data-check-id="${CSS.escape(String(check.check_id || ""))}"]`);
  const ohne = (wahl?.dataset.ohne || "").split(" ");
  return module.find((modul) => !ohne.includes(modul)) || null;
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

/** Nächstes Glied der Kette: { text, label, href }. */
export async function empfehlungFuer(modul, check) {
  const weiter = erstesModul(check, KETTE.slice(KETTE.indexOf(modul) + 1));
  if (weiter) {
    return { text: MODULE[weiter].text, label: `Weiter ${MODULE[weiter].zu}`, href: modulUrl(check, weiter) };
  }
  const naechster = await naechsterCheck(check);
  if (!naechster) {
    return { text: "Das war der letzte Check dieses Lernbereichs.", label: "Zur Übersicht", href: uebersichtUrl(check) };
  }
  return {
    text: "Dieser Check ist geschafft.",
    label: `Weiter mit Check ${naechster.Nummer}`,
    href: modulUrl(naechster, erstesModul(naechster, KETTE) || "training"),
  };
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

function aktionsKnopf(label, aktion) {
  const knopf = el("button", "knopf", label);
  knopf.type = "button";
  knopf.addEventListener("click", aktion);
  return knopf;
}

/**
 * Zeigt die Abschlussansicht in der Karte.
 * @param {HTMLElement} card  .check-card (Kopf bleibt, Körper und Fuß werden ausgeblendet)
 * @param {object} options
 * @param {string} options.modul  video | warmup | training | test | recall | feynman
 * @param {object} options.check  Eintrag aus checks.json
 * @param {object} options.ergebnis  { lauf, text, vorher, nachher, ungewertet }
 * @param {function} [options.onWiederholen]  neuer Durchgang (ohne: kein Knopf „Wiederholen“)
 * @param {{ label: string, aktion: function }} [options.zusatz]  weitere Aktivität desselben Moduls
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
  const uebersicht = el("a", "knopf", "Zur Übersicht");
  uebersicht.href = modulUrl(check, "uebersicht");
  fuss.append(zurueck, status, uebersicht);

  ansicht.append(koerper, fuss);
  card.appendChild(ansicht);
  card.classList.add("zeigt-abschluss");

  const schliessen = () => {
    ansicht.remove();
    card.classList.remove("zeigt-abschluss");
  };
  zurueck.addEventListener("click", () => {
    schliessen();
    card.querySelector("[data-modul-abschluss-knopf]")?.focus({ preventScroll: true });
  });

  empfehlungFuer(modul, check).then((empfehlung) => {
    if (!ansicht.isConnected) return;
    weiter.appendChild(el("p", "modul-abschluss__weiter-text", empfehlung.text));
    const knoepfe = el("div", "modul-abschluss__knoepfe");
    const haupt = el("a", "knopf knopf--haupt", empfehlung.label);
    haupt.href = empfehlung.href;
    knoepfe.appendChild(haupt);
    if (typeof onWiederholen === "function") {
      knoepfe.appendChild(aktionsKnopf("Wiederholen", () => { schliessen(); onWiederholen(); }));
    }
    if (zusatz) knoepfe.appendChild(aktionsKnopf(zusatz.label, () => { schliessen(); zusatz.aktion(); }));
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
