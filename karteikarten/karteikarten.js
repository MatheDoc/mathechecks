// Karteikarten, Oberfläche des Prototyps: Start, Runde, Abschluss (Aufbau: karteikarten/README.md; Regeln: logik.js).
// Der Stand liegt nur im Browser (SCHLUESSEL). „Heute“ ist ein gezählter Tag, damit sich Tage vorspulen lassen.
import { ARTEN, SITZT, baueRunde, kartenart, lage, legeZurueck, neu, rundenChecks, rundenLaenge, schwaechster, vorrat, werteAus } from "./logik.js?v=2";
import { HOECHSTDAUER, nimmAuf, pruefe, zugang } from "./sprache.js?v=1";

const SCHLUESSEL = "karteikarten-prototyp";
const STANDARD = "binomialverteilung:1-9";
const root = document.getElementById("kk");

let alleChecks = null;           // checks.json
const geladen = new Map();       // check_id → Eintrag aus checks.json, dazu .vorrat
let checks = [];                 // der gewählte Stoff, Einträge aus geladen
let gewaehlt = new Set();        // check_ids mit Haken: daraus kommt die nächste Runde
let runde = null;
let speicher = { tag: 1, staende: {} };
let sprechen = "aus";            // ok | gast | aus (sprache.js)
let aufnahme = null;             // läuft gerade: { fertig, abbrechen, uhr }

try { speicher = { ...speicher, ...JSON.parse(localStorage.getItem(SCHLUESSEL) || "{}") }; } catch { /* dann von vorn */ }
const sichere = () => { try { localStorage.setItem(SCHLUESSEL, JSON.stringify(speicher)); } catch { /* ohne Speicher geht es auch */ } };

const esc = (s) => String(s ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const checkVon = (id) => checks.find((c) => c.check_id === id);
const mehrere = (n, eins, viele) => `${n} ${n === 1 ? eins : viele}`;

async function setze(node) {
  try {
    await window.MathJax?.startup?.promise;
    await window.MathJax?.typesetPromise?.([node]);
  } catch { /* Formeln bleiben dann als Text stehen */ }
}

function zeige(html) {
  if (root.childElementCount) window.MathJax?.typesetClear?.([root]);
  root.innerHTML = html;
  root.closest(".mitte")?.scrollTo(0, 0);
}

/* ───────── Laden ───────── */

async function json(url) {
  const r = await fetch(url, { cache: "no-cache" });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r.json();
}

// Lädt den Stoff (Text wie in spielhalle/stoff.js); schon Geladenes wird nicht noch einmal geholt.
// Schlägt etwas fehl, bleibt der bisherige Stoff stehen.
async function lade(text) {
  alleChecks ??= await json("/checks.json");
  const liste = await Promise.all(window.Stoff.zerlege(text).map(async ({ lb, nrs }) => {
    const eigene = alleChecks.filter((c) => c.Lernbereich === lb && nrs.includes(Number(c.Nummer))).sort((a, b) => a.Nummer - b.Nummer);
    const fehlend = eigene.filter((c) => !geladen.has(c.check_id));
    if (fehlend.length) {
      const basis = `/lernbereiche/${eigene[0].Gebiet}/${lb}/`;
      const [behauptungen, warmups] = await Promise.all([json(`${basis}behauptungen-data.json`), json(`${basis}warmup-data.json`)]);
      const mitWarmup = new Set(Object.values(warmups || {}).map((w) => w?.check_id));
      await Promise.all(fehlend.map(async (c) => {
        const test = await json(`/test/${c.Gebiet}/${lb}/${c.check_id}.json`);
        const eigeneBehauptungen = (behauptungen || []).find((b) => b.check_id === c.check_id)?.behauptungen || [];
        geladen.set(c.check_id, { ...c, basis, warmup: mitWarmup.has(c.check_id), vorrat: vorrat(c, test?.fragen || [], eigeneBehauptungen) });
      }));
    }
    return eigene.map((c) => geladen.get(c.check_id));
  }));
  const vorher = new Set(checks.map((c) => c.check_id));
  checks = liste.flat();
  // Neue Checks bekommen einen Haken, bei den übrigen bleibt er, wie er war
  gewaehlt = new Set(checks.map((c) => c.check_id).filter((id) => !vorher.has(id) || gewaehlt.has(id)));
}

/* ───────── Bausteine ───────── */

function standHtml(level) {
  const wort = level >= SITZT ? "Sitzt" : ARTEN[kartenart(level)];
  return `<span class="kk-stand"><span class="kk-stand__balken" aria-hidden="true">${[0, 1, 2].map((i) => `<i${level > i ? ' class="ist-voll"' : ""}></i>`).join("")}</span>${wort}</span>`;
}

function wannText(stand) {
  const { art, tage } = lage(stand, speicher.tag);
  if (art === "neu") return "neu";
  if (art === "dran") return "heute dran";
  return tage === 1 ? "morgen wieder" : `wieder in ${tage} Tagen`;
}

/* ───────── Start ───────── */

function zeigeStart() {
  brichAufnahmeAb();
  runde = null;
  const gruppen = [...new Set(checks.map((c) => c.Lernbereich))].map((lb) => checks.filter((c) => c.Lernbereich === lb));
  zeige(`
    <header class="seitenkopf"><h1>Karteikarten</h1>
      <p>Kurze Runden zu deinen Checks. Mit jeder geschafften Runde werden die Karten anspruchsvoller und der Abstand größer.</p>
      <p>Dieses Lernformat ist neu und noch in Arbeit.</p></header>
    <section class="kk-start" aria-live="polite" data-start></section>
    <p class="kk-sprechhinweis" data-sprechhinweis hidden></p>
    <div class="kk-stoff"><h2>Dein Stoff</h2><button class="knopf" type="button" data-stoff>Stoff ändern</button></div>
    ${gruppen.map((g) => `
      <h3 class="kk-lb">${esc(g[0].LernbereichAnzeigename)}</h3>
      <ul class="kk-liste">${g.map((c) => {
        const stand = speicher.staende[c.check_id] || neu();
        const dran = lage(stand, speicher.tag).art === "dran";
        return `<li class="kk-zeile"><label>
          <input type="checkbox" value="${esc(c.check_id)}"${gewaehlt.has(c.check_id) ? " checked" : ""}>
          <span class="kk-name"><span>${esc(c.Nummer)}</span>${esc(c.Schlagwort)}</span>
          ${standHtml(stand.level)}<span class="kk-wann${dran ? " ist-dran" : ""}">${wannText(stand)}</span></label></li>`;
      }).join("")}</ul>`).join("")}
    <section class="kk-proto" aria-label="Zum Ausprobieren">
      <p><b>Zum Ausprobieren, Tag ${speicher.tag}:</b> Die Tage vergehen hier noch nicht von selbst. Spule sie vor oder lass eine Runde automatisch spielen, um zu sehen, wie die Checks aufsteigen.</p>
      <div class="kk-proto__knoepfe">
        <button class="knopf" type="button" data-proto="tag">1 Tag weiter</button>
        <button class="knopf" type="button" data-proto="naechster">Zum nächsten fälligen Tag</button>
        <button class="knopf" type="button" data-proto="alles">Runde: alles gewusst</button>
        <button class="knopf" type="button" data-proto="gemischt">Runde: manches nicht gewusst</button>
        <button class="knopf" type="button" data-proto="leer">Von vorn</button>
      </div>
    </section>`);
  zeigeStartkarte();
  zeigeSprechhinweis();
}

function zeigeSprechhinweis() {
  const ort = root.querySelector("[data-sprechhinweis]");
  if (!ort) return;
  ort.hidden = sprechen === "aus";
  ort.innerHTML = sprechen === "gast"
    ? 'Mit Konto kannst du deine Antworten auch sprechen. <a href="/konto.html">Anmelden</a>'
    : "Du kannst deine Antworten auch sprechen. Eine KI von Google hört die Aufnahme an und schlägt vor, ob du es wusstest. MatheChecks speichert die Aufnahme nicht.";
}

function zeigeStartkarte() {
  const ort = root.querySelector("[data-start]");
  const ids = [...gewaehlt];
  if (!ids.length) {
    ort.innerHTML = "<div><h2>Kein Check gewählt</h2><p>Setz unten mindestens einen Haken.</p></div>";
    return;
  }
  const plan = rundenChecks(ids, speicher.staende, speicher.tag);
  const lagen = ids.map((id) => lage(speicher.staende[id], speicher.tag));
  const dran = lagen.filter((l) => l.art === "dran").length;
  const neue = lagen.filter((l) => l.art === "neu").length;
  const naechste = Math.min(...lagen.map((l) => l.tage));
  let titel;
  if (plan.vorab) titel = `Heute ist nichts dran, ${naechste === 1 ? "morgen" : `in ${naechste} Tagen`} geht es weiter`;
  else if (dran) titel = `${mehrere(dran, "Check ist", "Checks sind")} heute dran${neue ? `, ${neue} neu` : ""}`;
  else titel = `${mehrere(neue, "neuer Check", "neue Checks")}`;
  const text = plan.vorab
    ? "Du kannst trotzdem üben. Am Stand der Checks ändert das nichts."
    : `Nächste Runde: ${rundenLaenge(plan.ids.length)} Karten aus ${mehrere(plan.ids.length, "Check", "Checks")}`;
  ort.innerHTML = `<div><h2>${titel}</h2><p>${text}</p></div>
    <button class="knopf${plan.vorab ? "" : " knopf--haupt"}" type="button" data-los>${plan.vorab ? "Trotzdem üben" : "Runde starten"}</button>`;
}

function neueRunde() {
  const plan = rundenChecks([...gewaehlt], speicher.staende, speicher.tag);
  const vorraete = Object.fromEntries(plan.ids.map((id) => [id, checkVon(id).vorrat]));
  const stapel = baueRunde(plan.ids, speicher.staende, vorraete);
  return { stapel, gesamt: stapel.length, fertig: 0, erste: [], vorab: plan.vorab, karte: null, hinten: false, wartet: false };
}

/* ───────── Stoff ändern ───────── */
// Fenster und Liste stehen in index.html (_includes/stoffliste.html). Übernommen wird erst mit „Übernehmen“.

const fenster = document.getElementById("kkFenster");
const bereiche = [...fenster.querySelectorAll(".sh-lb")];
const knoepfe = (lb) => [...lb.querySelectorAll(".sh-check")];
const anGeklickt = (lb) => knoepfe(lb).filter((k) => k.getAttribute("aria-pressed") === "true");
const druecke = (knopf, an) => knopf.setAttribute("aria-pressed", String(an));

function maleFenster(meldung = "") {
  let n = 0;
  for (const lb of bereiche) {
    const alle = knoepfe(lb).length;
    const an = anGeklickt(lb).length;
    n += an;
    lb.classList.toggle("is-gewaehlt", an > 0);
    lb.querySelector("[data-lb-alle]").setAttribute("aria-checked", an === 0 ? "false" : an === alle ? "true" : "mixed");
    lb.querySelector("[data-lb-zahl]").textContent = an ? `${an} von ${alle}` : mehrere(alle, "Check", "Checks");
  }
  fenster.querySelector("[data-status]").textContent = meldung || (n ? `${mehrere(n, "Check", "Checks")} gewählt` : "Wähl mindestens einen Check.");
  fenster.querySelector("[data-uebernehmen]").disabled = n === 0;
}

function oeffneFenster() {
  for (const lb of bereiche) {
    const nrs = new Set(checks.filter((c) => c.Lernbereich === lb.dataset.lb).map((c) => Number(c.Nummer)));
    knoepfe(lb).forEach((k) => druecke(k, nrs.has(Number(k.dataset.nr))));
    lb.open = nrs.size > 0 && nrs.size < knoepfe(lb).length;   // nur zeigen, was sonst nicht erkennbar ist
  }
  maleFenster();
  fenster.showModal();
  const inhalt = fenster.querySelector(".sh-fenster__inhalt");
  inhalt.scrollTop = 0;
  inhalt.focus({ preventScroll: true });
}

async function uebernimm() {
  const text = window.Stoff.formatiere(bereiche.map((lb) => ({ lb: lb.dataset.lb, nrs: anGeklickt(lb).map((k) => Number(k.dataset.nr)) })));
  const knopf = fenster.querySelector("[data-uebernehmen]");
  knopf.disabled = true;
  try {
    await lade(text);
  } catch (e) {
    console.error(e);
    maleFenster("Der Stoff ließ sich nicht laden. Versuch es noch einmal.");
    return;
  }
  speicher.stoff = text;
  sichere();
  history.replaceState(null, "", `${location.pathname}?stoff=${text}`);
  zeigeStart();
  fenster.close();
}

function schalteAlle(lb) {
  const an = anGeklickt(lb).length < knoepfe(lb).length;
  knoepfe(lb).forEach((k) => druecke(k, an));
  maleFenster();
}

fenster.addEventListener("click", (event) => {
  const alle = event.target.closest("[data-lb-alle]");
  const knopf = event.target.closest("button");
  if (alle) {
    event.preventDefault();                        // nicht zugleich auf- oder zuklappen
    schalteAlle(alle.closest(".sh-lb"));
  } else if (knopf?.matches(".sh-check")) {
    druecke(knopf, knopf.getAttribute("aria-pressed") !== "true");
    maleFenster();
  } else if (knopf && "abbrechen" in knopf.dataset) fenster.close();
  else if (knopf && "uebernehmen" in knopf.dataset) void uebernimm();
});

fenster.addEventListener("keydown", (event) => {
  const alle = event.target.closest("[data-lb-alle]");
  if (!alle || (event.key !== " " && event.key !== "Enter")) return;
  event.preventDefault();
  schalteAlle(alle.closest(".sh-lb"));
});

fenster.addEventListener("close", () => root.querySelector("[data-stoff]")?.focus({ preventScroll: true }));

/* ───────── Runde ───────── */

const zitat = (vorne) => `<p class="kk-jemand">Jemand ${vorne.behauptung ? "behauptet" : "antwortet"}:</p><div class="kk-zitat">${esc(vorne.behauptung || vorne.falsch)}</div>`;

function vorneHtml({ vorne }) {
  const falsch = vorne.behauptung || vorne.falsch;
  return `<div class="kk-seite">${vorne.frage ? `<p class="kk-frage">${esc(vorne.frage)}</p>` : ""}
    ${falsch ? `${zitat(vorne)}<p class="kk-auftrag">${vorne.behauptung ? "Was ist daran falsch, und was ist richtig?" : "Das ist falsch. Was ist richtig?"}</p>` : ""}</div>`;
}

function hintenHtml({ id, vorne, hinten }, gesprochen) {
  const c = checkVon(id);
  let antwort = "";
  if (hinten.erklaerung) antwort = `<p class="kk-antwort__text kk-antwort__text--lang">${esc(hinten.erklaerung)}</p>`;
  else antwort = `${vorne.falsch ? '<p class="kk-jemand">Richtig:</p>' : ""}<p class="kk-antwort__text">${esc(hinten.antwort)}</p>`;
  return `<div class="kk-seite kk-hinten">
    <div class="kk-rueckblick">${vorne.frage ? `<p class="kk-frage">${esc(vorne.frage)}</p>` : ""}${vorne.behauptung || vorne.falsch ? zitat(vorne) : ""}</div>
    <div class="kk-antwort" tabindex="-1">${antwort}</div>
    ${gesprochen ? '<div class="kk-urteil mathjax_ignore" role="status" data-urteil><p>Deine Antwort wird geprüft …</p></div>' : ""}
    <p class="kk-check"><span>${esc(c.LernbereichAnzeigename)}, Check ${esc(c.Nummer)}: ${esc(c.Schlagwort)}</span>
      <a href="${c.basis}skript.html#check-${esc(c.Nummer)}" target="_blank" rel="noopener" aria-label="Im Skript nachlesen (neuer Tab)">Im Skript nachlesen<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a></p></div>`;
}

const ruhig = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const drehe = (karte, von, bis) => (ruhig() ? null : karte.animate([{ transform: `rotateY(${von}deg)` }, { transform: `rotateY(${bis}deg)` }], { duration: 150, easing: von ? "ease-out" : "ease-in", fill: "forwards" }).finished);

function starteRunde() {
  runde = neueRunde();
  zeige(`<div class="kk-buehne"><article class="check-card" data-karte>
    <header class="check-card__header">
      <button class="kk-zu" type="button" data-zu aria-label="Runde beenden"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
      <span class="check-card__stand" data-zahl></span><span class="kk-lauf" aria-hidden="true"><i data-lauf></i></span>
      <span class="kk-art" data-art></span></header>
    <div class="check-card__body" data-inhalt></div>
    <footer class="check-card__fuss" data-fuss></footer></article></div>`);
  void naechsteKarte();
}

async function naechsteKarte() {
  if (!runde.stapel.length) { beendeRunde(); return; }
  runde.karte = runde.stapel.shift();
  runde.hinten = false;
  const { karte } = runde;
  const inhalt = root.querySelector("[data-inhalt]");
  root.querySelector("[data-zahl]").innerHTML = karte.wieder ? "Noch einmal" : `Karte ${runde.erste.length + 1} <small>von ${runde.gesamt}</small>`;
  root.querySelector("[data-lauf]").style.width = `${(runde.fertig / runde.gesamt) * 100}%`;
  root.querySelector("[data-art]").textContent = ARTEN[karte.art];
  window.MathJax?.typesetClear?.([inhalt]);
  inhalt.style.visibility = "hidden";
  inhalt.classList.add("kk-vorne");
  inhalt.innerHTML = vorneHtml(karte);
  root.querySelector("[data-fuss]").innerHTML = fussVorne();
  await setze(inhalt);
  inhalt.style.visibility = "";
  root.closest(".mitte")?.scrollTo(0, 0);
  fokusVorne();
}

// Beide Wege stehen auf jeder Karte. Hauptknopf (und damit Leertaste) ist der zuletzt benutzte.
function fussVorne(meldung = "") {
  const haupt = (an) => (an ? " knopf--haupt" : "");
  const mitTon = sprechen === "ok";
  return `${meldung ? `<p class="kk-meldung" role="alert">${meldung}</p>` : ""}
    <button class="knopf${haupt(!mitTon || !speicher.sprechen)}" type="button" data-um>Umdrehen</button>
    ${mitTon ? `<button class="knopf${haupt(speicher.sprechen)}" type="button" data-sprich><i class="fa-solid fa-microphone" aria-hidden="true"></i>Sprechen</button>` : ""}`;
}

const fokusVorne = () => root.querySelector("[data-fuss] .knopf--haupt")?.focus({ preventScroll: true });

async function umdrehen(gesprochen = false) {
  if (!runde || runde.hinten || runde.wartet || aufnahme) return;
  if (!gesprochen && sprechen === "ok") speicher.sprechen = false;
  const diese = runde;
  diese.wartet = true;
  const karte = root.querySelector("[data-karte]");
  const inhalt = root.querySelector("[data-inhalt]");
  await drehe(karte, 0, 90);
  window.MathJax?.typesetClear?.([inhalt]);
  inhalt.classList.remove("kk-vorne");
  inhalt.innerHTML = hintenHtml(diese.karte, gesprochen);
  root.querySelector("[data-fuss]").innerHTML = '<button class="knopf" type="button" data-gewusst="0">Wusste ich nicht</button><button class="knopf" type="button" data-gewusst="1">Wusste ich</button>';
  await setze(inhalt);
  await drehe(karte, -90, 0);
  karte.getAnimations().forEach((a) => a.cancel());
  diese.hinten = true;
  diese.wartet = false;
  if (runde === diese) root.querySelector(".kk-antwort")?.focus({ preventScroll: true });
}

function antworte(gewusst) {
  if (!runde?.hinten || runde.wartet) return;
  const { karte } = runde;
  if (!karte.wieder) runde.erste.push({ id: karte.id, key: karte.key, art: karte.art, gewusst });
  if (gewusst || !legeZurueck(runde.stapel, karte)) runde.fertig++;
  void naechsteKarte();
}

/* ───────── Sprechen ───────── */
// Aufnehmen, umdrehen, Urteil nachreichen: Die Karte wartet nie auf die KI, und entschieden wird immer selbst.

async function sprich() {
  if (!runde || runde.hinten || runde.wartet || aufnahme) return;
  const diese = runde;
  const fuss = root.querySelector("[data-fuss]");
  diese.wartet = true;
  let neue;
  try {
    neue = await nimmAuf((pegel) => root.querySelector(".kk-pegel")?.style.setProperty("--pegel", pegel.toFixed(2)));
  } catch {
    diese.wartet = false;
    if (runde !== diese) return;
    fuss.innerHTML = fussVorne("Kein Zugriff auf das Mikrofon. Erlaube es im Browser oder dreh die Karte um.");
    root.querySelector("[data-um]").focus({ preventScroll: true });
    return;
  }
  diese.wartet = false;
  if (runde !== diese) { neue.abbrechen(); return; }
  aufnahme = { ...neue, uhr: setTimeout(() => void sprichFertig(), HOECHSTDAUER) };
  fuss.innerHTML = `<p class="kk-hoert" role="status"><span class="kk-pegel" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>Ich höre zu</p>
    <button class="knopf" type="button" data-sprich-ab>Abbrechen</button>
    <button class="knopf knopf--haupt" type="button" data-sprich-fertig>Fertig</button>`;
  root.querySelector("[data-sprich-fertig]").focus({ preventScroll: true });
}

function brichAufnahmeAb() {
  if (!aufnahme) return;
  clearTimeout(aufnahme.uhr);
  aufnahme.abbrechen();
  aufnahme = null;
}

async function sprichFertig() {
  if (!aufnahme) return;
  const diese = runde;
  const { karte } = diese;
  clearTimeout(aufnahme.uhr);
  const ton = aufnahme.fertig();
  aufnahme = null;
  speicher.sprechen = true;
  const pruefung = ton
    .then((wav) => (wav ? pruefe({ frage: vorneText(karte.vorne), erwartet: karte.hinten.erklaerung || karte.hinten.antwort, ton: wav }) : { fehler: "stille" }))
    .catch(() => ({ fehler: "ausfall" }));
  await umdrehen(true);
  const ergebnis = await pruefung;
  if (ergebnis.fehler === "limit") sprechen = "aus";
  if (ergebnis.fehler === "konto") sprechen = "gast";
  if (runde === diese && diese.karte === karte && diese.hinten) zeigeUrteil(ergebnis);
}

// Die Vorderseite als ein Text für die KI
function vorneText({ frage, falsch, behauptung }) {
  if (behauptung) return `Jemand behauptet: „${behauptung}“ Was ist daran falsch, und was ist richtig?`;
  return falsch ? `${frage} Jemand antwortet: „${falsch}“ Das ist falsch. Was ist richtig?` : frage;
}

const FEHLER = {
  stille: "Es war nichts zu hören.",
  limit: "Für heute sind deine gesprochenen Antworten aufgebraucht.",
  konto: "Du bist nicht mehr angemeldet.",
  ausfall: "Die Prüfung hat gerade nicht geklappt.",
};

// Das Urteil ist ein Vorschlag: Der passende Knopf wird zum Hauptknopf, gedrückt wird er selbst.
function zeigeUrteil({ fehler, gehoert, gewusst, grund }) {
  const ort = root.querySelector("[data-urteil]");
  const unklar = fehler || !gehoert;
  if (unklar) {
    ort.innerHTML = `<p>${FEHLER[fehler] || "Deine Antwort war nicht zu verstehen."} Entscheide selbst.</p>`;
    return;
  }
  ort.dataset.urteil = gewusst ? "gewusst" : "nicht";
  ort.innerHTML = `<p class="kk-urteil__gehoert">Du: „${esc(gehoert)}“</p>
    <p><b>${gewusst ? "Gewusst" : "Nicht gewusst"}</b>${grund ? `: ${esc(grund)}` : ""}</p>`;
  const knopf = root.querySelector(`[data-gewusst="${gewusst ? 1 : 0}"]`);
  knopf.classList.add("knopf--haupt");
  knopf.focus({ preventScroll: true });
  ort.scrollIntoView({ block: "nearest" });
}

/* ───────── Abschluss ───────── */

function empfehlung(ergebnisse) {
  const s = schwaechster(ergebnisse, speicher.staende);
  if (!s) return { titel: "Alles gewusst", text: "Den nächsten Schritt übernimmt der Abstand: Die Checks melden sich, wenn sie wieder dran sind.", knopf: "" };
  const c = checkVon(s.id);
  const ziel = s.art === "anwenden" ? ["training", "Zum Training", "Rechne dazu eine vollständige Aufgabe."]
    : s.art === "fehler" ? ["feynman", "Zu Feynman", "Erkläre den Zusammenhang einmal in eigenen Worten."]
      : c.warmup ? ["warmup", "Zum Warm-Up", "Geh das Vorgehen noch einmal Schritt für Schritt durch."]
        : ["recall", "Zum Recall", "Frag dir das Vorgehen noch einmal im Zusammenhang ab."];
  const seit = s.runden > 1 ? `in den letzten ${s.runden} Runden` : "in dieser Runde";
  return {
    titel: `Check ${c.Nummer}: ${c.Schlagwort}`,
    text: `Hier hast du ${seit} ${mehrere(s.mal, "Karte", "Karten")} nicht gewusst. ${ziel[2]}`,
    knopf: `<div class="modul-abschluss__knoepfe"><a class="knopf knopf--haupt" href="${c.basis}${ziel[0]}.html?check_id=${encodeURIComponent(c.check_id)}">${ziel[1]}</a></div>`,
  };
}

function beendeRunde() {
  const { erste, vorab } = runde;
  const ergebnisse = werteAus(erste, speicher.staende, speicher.tag, vorab);
  sichere();
  runde = null;
  const gewusst = erste.filter((e) => e.gewusst).length;
  const rat = empfehlung(ergebnisse);
  const zeilen = ergebnisse.sort((a, b) => checks.indexOf(checkVon(a.id)) - checks.indexOf(checkVon(b.id))).map((e) => {
    const c = checkVon(e.id);
    const schritt = e.nachher > e.vorher && e.nachher <= SITZT ? ", aufgestiegen" : e.nachher < Math.min(e.vorher, SITZT) ? ", eine Stufe zurück" : "";
    return `<li><span class="kk-name"><span>${esc(c.Nummer)}</span>${esc(c.Schlagwort)}<small>${e.richtig} von ${e.gesamt} gewusst${schritt}</small></span>
      ${standHtml(e.nachher)}<span class="kk-wann">${wannText(speicher.staende[e.id])}</span></li>`;
  });
  zeige(`<div class="kk-buehne"><article class="check-card">
    <div class="check-card__body">
      <h1 class="modul-abschluss__titel" tabindex="-1" data-titel>Runde geschafft</h1>
      <p class="modul-abschluss__lauf"><span class="modul-abschluss__zahl">${gewusst} von ${erste.length}</span><span class="modul-abschluss__zahl-label">Karten beim ersten Versuch gewusst</span></p>
      <section class="modul-abschluss__weiter"><h2 class="modul-abschluss__weiter-titel">${esc(rat.titel)}</h2><p class="modul-abschluss__weiter-text">${rat.text}</p>${rat.knopf}</section>
      <ul class="kk-ergebnis">${zeilen.join("")}</ul>
    </div>
    <footer class="check-card__fuss"><button class="knopf" type="button" data-start-zurueck>Zur Auswahl</button><button class="knopf" type="button" data-los>Noch eine Runde</button></footer>
  </article></div>`);
  root.querySelector("[data-titel]").focus({ preventScroll: true });
}

/* ───────── Prototyp: Zeit und automatische Runden ───────── */

function proto(was) {
  if (was === "leer") speicher = { ...speicher, tag: 1, staende: {} };
  if (was === "tag") speicher.tag++;
  if (was === "naechster") {
    const tage = Object.values(speicher.staende).map((s) => s.faellig).filter((t) => t !== null);
    speicher.tag = tage.length ? Math.max(speicher.tag, Math.min(...tage)) : speicher.tag + 1;
  }
  if ((was === "alles" || was === "gemischt") && gewaehlt.size) {
    const r = neueRunde();
    werteAus(r.stapel.map((k) => ({ id: k.id, key: k.key, art: k.art, gewusst: was === "alles" || Math.random() < 0.8 })), speicher.staende, speicher.tag, r.vorab);
  }
  sichere();
  zeigeStart();
}

/* ───────── Bedienung ───────── */

root.addEventListener("click", (event) => {
  const ziel = event.target.closest("button, a, .kk-vorne");
  if (!ziel) return;
  const d = ziel.dataset;
  if ("los" in d) starteRunde();
  else if ("stoff" in d) oeffneFenster();
  else if ("um" in d || ziel.classList.contains("kk-vorne")) void umdrehen();
  else if ("sprich" in d) void sprich();
  else if ("sprichFertig" in d) void sprichFertig();
  else if ("sprichAb" in d) { brichAufnahmeAb(); root.querySelector("[data-fuss]").innerHTML = fussVorne(); fokusVorne(); }
  else if ("gewusst" in d) antworte(d.gewusst === "1");
  else if ("startZurueck" in d) zeigeStart();
  else if ("proto" in d) proto(d.proto);
  else if ("zu" in d && (!runde.erste.length || window.confirm("Runde beenden? Diese Runde zählt dann nicht."))) zeigeStart();
});

root.addEventListener("change", (event) => {
  if (event.target.type !== "checkbox") return;
  if (event.target.checked) gewaehlt.add(event.target.value);
  else gewaehlt.delete(event.target.value);
  zeigeStartkarte();
});

// Tasten: Leertaste drückt den Hauptknopf (er hat den Fokus), danach 1 = nicht gewusst, 2 = gewusst
document.addEventListener("keydown", (event) => {
  if (!runde || event.ctrlKey || event.metaKey || event.altKey || event.target.closest?.("input, textarea")) return;
  if (event.key === "1" || event.key === "2") antworte(event.key === "2");
  else if (event.key === " " && !event.target.closest?.("button, a")) { event.preventDefault(); void umdrehen(); }
});

window.Stoff.schuetze(() => Boolean(runde?.erste.length));

try {
  // Ein Link mit ?stoff=… geht vor, sonst gilt der zuletzt gewählte Stoff
  await lade(new URLSearchParams(location.search).get("stoff") || speicher.stoff || STANDARD);
  if (!checks.length) await lade(STANDARD);
  zeigeStart();
  void zugang().then((stand) => { sprechen = stand; zeigeSprechhinweis(); });
} catch (e) {
  console.error(e);
  zeige('<p class="module-status">Die Karten ließen sich nicht laden. Prüf deine Verbindung und lade die Seite neu.</p>');
}
