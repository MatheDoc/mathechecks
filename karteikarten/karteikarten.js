// Karteikarten, Oberfläche des Prototyps: Start, Runde, Abschluss (Aufbau: karteikarten/README.md; Regeln: logik.js).
// Der Stand liegt nur im Browser (SCHLUESSEL). „Heute“ ist ein gezählter Tag, damit sich Tage vorspulen lassen.
import { ARTEN, SITZT, baueRunde, kartenart, lage, legeZurueck, neu, rundenChecks, rundenLaenge, schwaechster, vorrat, werteAus } from "./logik.js?v=1";
import { fetchBeispielHtml } from "../assets/js/modules/beispiel-loader.js?v=20261127-venn";
import { initSkriptVisuals, refreshSkriptTables } from "../assets/js/modules/skript-visuals.js?v=20261228-achsen";

const SCHLUESSEL = "karteikarten-prototyp";
const STANDARD = "binomialverteilung:1-9";
const root = document.getElementById("kk");

let checks = [];                 // Einträge aus checks.json, dazu .vorrat
let gewaehlt = new Set();        // check_ids mit Haken
let runde = null;
let speicher = { tag: 1, staende: {} };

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

async function lade() {
  const stoff = window.Stoff.zerlege(new URLSearchParams(location.search).get("stoff") || STANDARD);
  const alle = await json("/checks.json");
  const liste = [];
  await Promise.all(stoff.map(async ({ lb, nrs }, platz) => {
    const eigene = alle.filter((c) => c.Lernbereich === lb && nrs.includes(Number(c.Nummer)));
    if (!eigene.length) return;
    const basis = `/lernbereiche/${eigene[0].Gebiet}/${lb}/`;
    const [behauptungen, warmups] = await Promise.all([json(`${basis}behauptungen-data.json`), json(`${basis}warmup-data.json`)]);
    const mitWarmup = new Set(Object.values(warmups || {}).map((w) => w?.check_id));
    liste[platz] = await Promise.all(eigene.map(async (c) => {
      const test = await json(`/test/${c.Gebiet}/${lb}/${c.check_id}.json`);
      const eigeneBehauptungen = (behauptungen || []).find((b) => b.check_id === c.check_id)?.behauptungen || [];
      return { ...c, basis, warmup: mitWarmup.has(c.check_id), vorrat: vorrat(c, test?.fragen || [], eigeneBehauptungen) };
    }));
  }));
  checks = liste.filter(Boolean).flat().sort((a, b) => (a.Lernbereich === b.Lernbereich ? a.Nummer - b.Nummer : 0));
  gewaehlt = new Set(checks.map((c) => c.check_id));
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
  runde = null;
  const gruppen = [...new Set(checks.map((c) => c.Lernbereich))].map((lb) => checks.filter((c) => c.Lernbereich === lb));
  zeige(`
    <header class="seitenkopf"><h1>Karteikarten</h1>
      <p>Kurze Runden zu deinen Checks. Mit jeder geschafften Runde werden die Karten anspruchsvoller und der Abstand größer.</p>
      <p>Dieses Lernformat ist neu und noch in Arbeit.</p></header>
    <section class="kk-start" aria-live="polite" data-start></section>
    ${gruppen.map((g) => `
      <h2 class="kk-lb">${esc(g[0].LernbereichAnzeigename)}</h2>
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

/* ───────── Runde ───────── */

const zitat = (vorne) => `<p class="kk-jemand">Jemand ${vorne.behauptung ? "behauptet" : "antwortet"}:</p><div class="kk-zitat">${esc(vorne.behauptung || vorne.falsch)}</div>`;

function vorneHtml({ vorne }) {
  const falsch = vorne.behauptung || vorne.falsch;
  return `<div class="kk-seite">${vorne.frage ? `<p class="kk-frage">${esc(vorne.frage)}</p>` : ""}
    ${falsch ? `${zitat(vorne)}<p class="kk-auftrag">Was ist daran falsch, und was ist richtig?</p>` : ""}</div>`;
}

function hintenHtml({ id, vorne, hinten }) {
  const c = checkVon(id);
  let antwort = "";
  if (hinten.erklaerung) antwort = `<p class="kk-antwort__text kk-antwort__text--lang">${esc(hinten.erklaerung)}</p>`;
  else {
    antwort = `${vorne.falsch ? '<p class="kk-jemand">Richtig:</p>' : ""}<p class="kk-antwort__text">${esc(hinten.antwort)}</p>`;
    if (vorne.falsch) antwort += `<p class="kk-fehler"><b>Der Fehler:</b> ${esc(hinten.fehler)}</p>`;
    else if (hinten.fehler) antwort += `<p class="kk-fehler"><b>Typischer Fehler:</b> ${esc(hinten.falsch)} (${esc(hinten.fehler)})</p>`;
  }
  return `<div class="kk-seite kk-hinten">${vorne.frage ? `<p class="kk-frage">${esc(vorne.frage)}</p>` : ""}
    ${vorne.behauptung || vorne.falsch ? zitat(vorne) : ""}
    <div class="kk-antwort" tabindex="-1">${antwort}</div>
    <p class="kk-check">Check ${esc(c.Nummer)}: ${esc(c.Schlagwort)}</p>
    <button class="knopf kk-beispiel-knopf" type="button" data-beispiel aria-expanded="false">Beispiel ansehen</button>
    <div class="kk-beispiel" data-beispiel-ort tabindex="-1" hidden></div></div>`;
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
  root.querySelector("[data-fuss]").innerHTML = '<button class="knopf knopf--haupt" type="button" data-um>Umdrehen</button>';
  await setze(inhalt);
  inhalt.style.visibility = "";
  root.closest(".mitte")?.scrollTo(0, 0);
  root.querySelector("[data-um]")?.focus({ preventScroll: true });
}

async function umdrehen() {
  if (!runde || runde.hinten || runde.wartet) return;
  const diese = runde;
  diese.wartet = true;
  const karte = root.querySelector("[data-karte]");
  const inhalt = root.querySelector("[data-inhalt]");
  await drehe(karte, 0, 90);
  window.MathJax?.typesetClear?.([inhalt]);
  inhalt.classList.remove("kk-vorne");
  inhalt.innerHTML = hintenHtml(diese.karte);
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

async function zeigeBeispiel(knopf) {
  const ort = root.querySelector("[data-beispiel-ort]");
  const auf = ort.hidden;
  ort.hidden = !auf;
  knopf.setAttribute("aria-expanded", String(auf));
  knopf.textContent = auf ? "Beispiel ausblenden" : "Beispiel ansehen";
  if (!auf || ort.childElementCount) return;
  const html = await fetchBeispielHtml(checkVon(runde.karte.id));
  if (!ort.isConnected) return;
  ort.innerHTML = html || "<p>Zu diesem Check gibt es noch kein Beispiel.</p>";
  initSkriptVisuals(ort);
  await setze(ort);
  refreshSkriptTables(ort);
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
  if (was === "leer") speicher = { tag: 1, staende: {} };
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
  else if ("um" in d || ziel.classList.contains("kk-vorne")) void umdrehen();
  else if ("gewusst" in d) antworte(d.gewusst === "1");
  else if ("beispiel" in d) void zeigeBeispiel(ziel);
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

// Tasten: Leertaste dreht um (der Knopf hat den Fokus), danach 1 = nicht gewusst, 2 = gewusst
document.addEventListener("keydown", (event) => {
  if (!runde || event.ctrlKey || event.metaKey || event.altKey || event.target.closest?.("input, textarea")) return;
  if (event.key === "1" || event.key === "2") antworte(event.key === "2");
  else if (event.key === " " && !event.target.closest?.("button, a")) { event.preventDefault(); void umdrehen(); }
});

window.Stoff.schuetze(() => Boolean(runde?.erste.length));

try {
  await lade();
  if (checks.length) zeigeStart();
  else zeige('<p class="module-status">Zu dieser Auswahl gibt es keine Checks.</p>');
} catch (e) {
  console.error(e);
  zeige('<p class="module-status">Die Karten ließen sich nicht laden. Prüf deine Verbindung und lade die Seite neu.</p>');
}
