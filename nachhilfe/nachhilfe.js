// Nachhilfe, Oberfläche des Prototyps (Aufbau: nachhilfe/README.md; Regeln: logik.js; Inhalte: checks/).
// Alles läuft als Chat mit Mika. Zwei Formen:
//   gespraech  Man stellt Mika Aufgaben, bis der Denkfehler auffällt.
//   blatt      Mika schickt vier gelöste Aufgaben, man sucht eine falsche heraus (?form=blatt).
// In beiden fragt Mika „Warum nicht?“, wendet die Antwort wörtlich an und rechnet neu.
// Ob etwas stimmt, erfährt Mika von Jule. Die Seite selbst kommentiert nichts.
import { stimmt, pruefeVermutung, fehlendeArten, gegenbeispiel } from "./logik.js?v=4";
import aenderungsrate from "./checks/aenderungsrate.js?v=5";
import binomial from "./checks/binomial.js?v=6";
import matrizen from "./checks/matrizen.js?v=4";
import ableitungsgraph from "./checks/ableitungsgraph.js?v=6";
import { UNKLAR, alsText, ordneZu, schlicht, zugang } from "./ki.js?v=2";

const CHECKS = [aenderungsrate, ableitungsgraph, matrizen, binomial];
const TIPPZEIT = 600;                  // so lange „schreibt“ Mika, in ms
const root = document.getElementById("nh");
const parameter = new URLSearchParams(location.search);   // ?check=binomial&fehler=einschluss&kontext=bus zum Prüfen
const m = CHECKS.find((c) => c.id === parameter.get("check"));
const blattform = parameter.get("form") === "blatt" && Boolean(m?.blatt);

let s = null;                          // Stand der Sitzung
let letzterKontext = null;
let ki = "anonymous";                  // ok | anonymous | limited; nur bei ok gibt es das freie Textfeld
let kette = Promise.resolve();         // Nachrichten erscheinen nacheinander
let gesperrt = false;                  // solange Mika schreibt
const geschafft = new Set();           // überwundene Denkfehler, bis die Seite neu geladen wird

const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
const warte = (ms) => new Promise((fertig) => setTimeout(fertig, ms));
const zufaellig = (liste) => liste[Math.floor(Math.random() * liste.length)];
const mische = (liste) => liste.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(([, x]) => x);
const $ = (wahl) => root.querySelector(wahl);
const andere = (liste, nicht) => (liste.length > 1 ? liste.filter((x) => x !== nicht) : liste);

async function setze(node) {
  try {
    await window.MathJax?.startup?.promise;
    await window.MathJax?.typesetPromise?.([node]);
  } catch { /* Formeln bleiben dann als Text stehen */ }
}

/* ───────── Startseite ───────── */

function zeigeAuswahl() {
  const liste = (checks, form) => `<ul class="nh-auswahl">${checks.map((c) => `<li><a class="nh-option" href="?check=${c.id}${form}">${c.titel}</a></li>`).join("")}</ul>`;
  root.innerHTML = `
    <header class="seitenkopf"><h1>Nachhilfe für Mika</h1>
      <p>Mika macht bei jedem Thema einen Denkfehler, der nicht bei jeder Aufgabe auffällt. Finde ihn und erkläre, wie es richtig geht.</p>
      <p>Dieses Lernformat ist neu und noch in Arbeit.</p></header>
    <section class="nh-form"><h2>Du stellst die Aufgaben</h2><p>Frag Mika ab, bis du den Fehler findest.</p>${liste(CHECKS, "")}</section>
    <section class="nh-form"><h2>Mikas Übungsblatt</h2><p>Mika hat schon gerechnet. Such eine falsche Aufgabe heraus.</p>${liste(CHECKS.filter((c) => c.blatt), "&form=blatt")}</section>`;
}

/* ───────── Sitzung ───────── */

function neueSitzung() {
  const offen = m.fehler.filter((f) => !geschafft.has(f));
  const fehler = !s && m.fehler.includes(parameter.get("fehler")) ? parameter.get("fehler") : zufaellig(offen.length ? offen : andere(m.fehler, s?.fehler));
  const name = m.kontexte[parameter.get("kontext")] ? parameter.get("kontext") : zufaellig(andere(Object.keys(m.kontexte), letzterKontext));
  letzterKontext = name;
  const erneut = Boolean(s);
  const k = m.kontexte[name];
  s = {
    fehler, k, regel: fehler,
    lage: "frage",                        // frage | urteil | blatt | warum | fertig
    aufgabe: m.start(k),
    belege: [],                           // { a, regel, beurteilt, wegGesehen } seit der letzten wirksamen Erklärung
    gestellt: [],                         // alle Aufgaben
    gewaehlt: null,                       // Übungsblatt: die angetippte Aufgabe
    benannt: false,                       // Der Denkfehler ist ausgesprochen, jetzt geht es ums Erklären
    vorschlaege: false, entwurf: "", verlauf: [],   // Vorschläge statt Textfeld; Text im Feld; Gespräch für die KI
    gesagt: new Set(), vermutungen: mische(Object.keys(m.vermutungen)), saetze: mische(m.erklaerungen[fehler]),
  };
  baueSeite();
  if (erneut) sage("mika", "Hey, da bin ich wieder. Den Fehler von vorhin mache ich nicht mehr, aber es klappt immer noch nicht jedes Mal.");
  else sage("mika", `Hey, hast du kurz Zeit? Ich übe gerade ${m.uebt}.`);
  if (blattform) {
    sage("mika", "Jule aus meinem Kurs sagt, dass auf meinem Übungsblatt etwas falsch ist, verrät aber nicht, was.");
    schickeBlatt(m.blatt.aufgaben(k), fehler);
    sage("mika", "Findest du eine Aufgabe, die nicht stimmt?");
    s.lage = "blatt";
  } else {
    if (!erneut) sage("mika", "Manchmal habe ich dasselbe heraus wie Jule aus meinem Kurs und manchmal nicht. Ich weiß nicht, warum.");
    sage("mika", "Stell mir mal eine Aufgabe, dann rechne ich sie dir vor.");
  }
  zeichne();
}

function baueSeite() {
  window.MathJax?.typesetClear?.([root]);
  root.innerHTML = `
    <header class="seitenkopf"><h1>Nachhilfe für Mika</h1></header>
    <article class="check-card nh-karte${blattform ? " nh-karte--blatt" : ""}">
      <header class="check-card__header nh-kopf"><span class="nh-bildchen" aria-hidden="true">M</span><span>Mika<small>${m.titel}</small></span></header>
      <div class="nh-spalten">
        <section class="nh-gespraech" aria-label="Gespräch mit Mika">
          <div class="nh-verlauf" role="log" tabindex="0" aria-label="Verlauf" data-log></div>
          <div class="nh-aktion" tabindex="-1" data-aktion></div>
        </section>
        ${blattform ? "" : '<section class="nh-belege" aria-label="Dein Notizzettel" data-belege></section>'}
      </div>
    </article>`;
  zeichneBelege();
}

/* ───────── Nachrichten ───────── */

// wer: mika | du | notiz (nur Technisches, etwa wenn die KI nicht antwortet)
function blase(wer, html) {
  const p = document.createElement("div");
  p.className = `nh-satz nh-satz--${wer}`;
  p.innerHTML = `${wer === "notiz" ? "" : `<span class="visually-hidden">${wer === "mika" ? "Mika" : "Du"}: </span>`}<div>${html}</div>`;
  $("[data-log]").append(p);
  runter();
  if (/\$/.test(html)) setze(p).then(runter);
  return p;
}

const tippt = () => blase("mika", '<span class="nh-tippt" role="img" aria-label="Mika schreibt"><i></i><i></i><i></i></span>');

function nacheinander(schritt) {
  const sitzung = s;
  kette = kette.then(() => (s === sitzung ? schritt(sitzung) : null)).catch(console.error);
}

function sage(wer, html, sofort = false) {
  nacheinander(async (sitzung) => {
    if (wer === "mika" && !sofort && !ruhig) {
      const punkte = tippt();
      await warte(TIPPZEIT);
      if (s !== sitzung) return;
      punkte.remove();
    }
    blase(wer, html);
  });
}

function runter() {
  const log = $("[data-log]");
  if (!log) return;
  if (getComputedStyle(log).overflowY === "auto") log.scrollTop = log.scrollHeight;
  else $("[data-aktion]").scrollIntoView({ block: "nearest" });   // schmal: Der Chat scrollt mit der Seite
}

const bildIn = (ort, a, regel) => (m.bildOrt === ort ? m.bild(s.k, a, regel) : "");
const ergebnis = (a, regel) => { const wert = m.rechne(s.k, a, regel); return wert === null ? "kein Ergebnis" : m.zeigeLang(s.k, wert, a); };
// Mikas Ergebnis als Nachricht, beim Taschenrechner mit Anzeige
const vorgerechnet = (vorspann, a, regel) => (m.bildOrt === "antwort"
  ? `${vorspann} Das habe ich eingegeben:${m.bild(s.k, a, regel)}`
  : `${vorspann} Ich habe <b>${ergebnis(a, regel)}</b> heraus.`);

const buchstabe = (i) => `${"abcdef"[i]})`;

function schickeBlatt(aufgaben, regel) {
  const vorher = s.belege;
  s.belege = aufgaben.map((a) => ({ a, regel, beurteilt: true, wegGesehen: true }));
  const { k } = s;
  const karten = aufgaben.map((a, i) => {
    const neu = vorher.length && m.blatt.rechnung(k, a, regel) !== m.blatt.rechnung(k, a, vorher[i].regel);
    return `<button type="button" class="nh-option" data-aufgabe="${i}"><span><b>${buchstabe(i)}</b> ${m.blatt.zeile(k, a)}${neu ? ' <em class="nh-neu">geändert</em>' : ""}</span><span class="nh-rechnung">${m.blatt.rechnung(k, a, regel)}</span></button>`;
  }).join("");
  nacheinander(() => root.querySelectorAll("[data-aufgabe]").forEach((alt) => { alt.disabled = true; }));
  sage("mika", `<div class="nh-zettel"><p>${m.blatt.kopf(k)}</p><div class="nh-aufgaben">${karten}</div>${m.legende ? `<p class="nh-legende">${m.legende}</p>` : ""}</div>`);
}

/* ───────── Zeichnen ───────── */

// Die Aktionen erscheinen erst, wenn Mika fertig geschrieben hat.
function zeichne() {
  const box = $("[data-aktion]");
  const fokus = box.contains(document.activeElement);
  gesperrt = true;
  box.inert = true;
  nacheinander(() => {
    gesperrt = false;
    box.inert = false;
    zeichneBelege();
    zeichneAktion(fokus);
    runter();                             // der Platz für den Verlauf hängt von den Aktionen ab
  });
}

const haken = (ok) => `<span class="${ok ? "ist-ok" : "ist-falsch"}" role="img" aria-label="${ok ? "richtig" : "falsch"}">${ok ? "✓" : "✗"}</span>`;

function zeichneBelege() {
  if (blattform) return;
  const fertig = s.belege.filter((e) => e.beurteilt);
  $("[data-belege]").innerHTML = `<h2>Dein Notizzettel</h2>${fertig.length
    ? `<table><thead><tr><th scope="col">${m.spalte}</th><th scope="col">Mika</th></tr></thead><tbody>${fertig.map(({ a, regel }) => `<tr><td>${m.kurz(s.k, a)}</td><td><span class="${m.umbruch ? "" : "nh-fest"}">${m.zeige(s.k, m.rechne(s.k, a, regel))} ${haken(stimmt(m, s.k, a, regel))}</span></td></tr>`).join("")}</tbody></table>`
    : '<p class="nh-legende">Hier sammeln sich Mikas Ergebnisse.</p>'}${m.legende ? `<p class="nh-legende">${m.legende}</p>` : ""}`;
}

function feld(f) {
  const wert = s.aufgabe[f.id];
  if (f.art === "steller") return `<div class="nh-steller" role="group" aria-label="${f.wort}"><span>${f.wort}</span>
    <button type="button" class="knopf" data-feld="${f.id}" data-um="-1" aria-label="${f.wort} kleiner"${wert <= f.min(s.aufgabe) ? " disabled" : ""}>−</button><output>${wert}</output>
    <button type="button" class="knopf" data-feld="${f.id}" data-um="1" aria-label="${f.wort} größer"${wert >= f.max(s.aufgabe) ? " disabled" : ""}>+</button></div>`;
  return `<div class="nh-chips" role="group" aria-label="${f.wort}">${f.zeige ? `<i>${f.wort}</i>` : ""}${f.optionen.map((o) => `<button type="button" class="nh-chip" data-feld="${f.id}" data-wert="${o.id}" aria-pressed="${o.id === wert}"${o.name ? ` aria-label="${o.name}"` : ""}>${o.html}</button>`).join("")}</div>`;
}

const knopf = (tu, text, haupt = false) => `<button type="button" class="knopf${haupt ? " knopf--haupt" : ""}" data-tu="${tu}">${text}</button>`;

function zeichneAktion(fokus = false) {
  const box = $("[data-aktion]");
  if (s.lage === "urteil") {
    box.innerHTML = `<p class="nh-frage">Was antwortest du?</p>
      <div class="nh-knoepfe">${knopf("stimmt", "Ja, das stimmt")}${knopf("stimmt-nicht", "Nein, das stimmt nicht")}${wegKnopf(s.belege.at(-1))}</div>`;
  } else if (s.lage === "warum") {
    zeichneAntwort(box);
  } else if (s.lage === "blatt") {
    box.innerHTML = '<p class="nh-frage">Tippe oben eine Aufgabe an, die nicht stimmt.</p>';
  } else if (s.lage === "fertig") {
    const alle = geschafft.size === m.fehler.length;
    box.innerHTML = `<p class="nh-frage">${alle ? `Geschafft: Du hast alle ${m.fehler.length} Denkfehler gefunden.` : `Geschafft: ${geschafft.size} von ${m.fehler.length} Denkfehlern gefunden.`}</p>
      <div class="nh-knoepfe">${alle ? "" : knopf("neu", "Nächster Denkfehler", true)}
      <a class="knopf${alle ? " knopf--haupt" : ""}" href="${m.modulseiten}test.html#check-${m.nummer}">Zum Test</a><a class="knopf" href="./">Anderes Thema</a></div>`;
  } else {
    const kontext = s.gestellt.length ? "" : m.kontext(s.k);
    box.innerHTML = `<p class="nh-frage">${m.frageTitel}</p>
      <div class="nh-auswahlbild">${m.bildOrt === "stellen" ? '<div data-bild></div>' : ""}<div class="nh-stellen" data-felder></div></div>
      <p class="nh-entwurf">${kontext ? `<span>${kontext} </span>` : ""}<span data-frage></span></p>
      <div class="nh-knoepfe">${knopf("stellen", "Senden", true)}${irrtum() ? knopf("warum", "Ich weiß, was Mika falsch macht") : ""}</div>`;
    zeichneFelder();
  }
  if (/\$/.test(box.textContent)) setze(box).then(runter);
  if (fokus) ($("[data-text]") ?? box).focus({ preventScroll: true });
}

const wegKnopf = (e) => (e.wegGesehen ? "" : knopf("weg", "Zeig mal deinen Rechenweg"));

// Antwort auf „Warum nicht?“: eigene Worte oder ein Vorschlag
function zeichneAntwort(box) {
  const mehr = `${wegKnopf(irrtum())}${blattform ? "" : knopf("nocheine", "Ich stelle dir noch eine Aufgabe")}`;
  if (ki === "ok" && !s.vorschlaege) {
    box.innerHTML = `<label class="nh-frage" for="nh-text">Deine Nachricht an Mika</label>
      <textarea class="nh-text" id="nh-text" rows="2" maxlength="600" data-text></textarea>
      <div class="nh-knoepfe">${knopf("senden", "Senden", true)}${knopf("vorschlaege", "Vorschläge zeigen")}${mehr}</div>`;
    $("[data-text]").value = s.entwurf;
    return;
  }
  const { a, regel } = irrtum();
  // Nach freiem Text kann Mika bei einer Regel sein, zu der die Rückfrage aus den Vorschlägen nicht passt.
  const passend = regel === s.fehler || s.saetze.some((e) => e.regel === regel);
  const eintraege = s.benannt
    ? s.saetze.filter((e) => !s.gesagt.has(e.id) && e.regel !== s.regel && (e.id !== "frage" || passend)).map((e) => [e.id, e.sag(s.k, a, regel)])
    : s.vermutungen.map((v) => [v, m.vermutungen[v]]);
  box.innerHTML = `<p class="nh-frage">Was antwortest du Mika?</p>
    <div class="nh-wahl">${eintraege.map(([id, text]) => `<button type="button" class="nh-option" data-wahl="${id}">${text}</button>`).join("")}</div>
    <div class="nh-knoepfe">${ki === "ok" ? knopf("frei", "Selbst schreiben") : ""}${mehr}</div>
    ${ki === "anonymous" ? '<p class="nh-hinweis">Mit Konto kannst du Mika in eigenen Worten schreiben. <a href="/konto.html">Anmelden</a></p>' : ""}`;
}

// Der Entwurf zeigt die Nachricht so, wie Mika sie bekommt.
function zeichneFelder() {
  $("[data-felder]").innerHTML = m.felder(s.k).map(feld).join("");
  $("[data-frage]").innerHTML = m.frage(s.k, s.aufgabe);
  if ($("[data-bild]")) $("[data-bild]").innerHTML = bildIn("stellen", s.aufgabe);
}

/* ───────── Aktionen ───────── */

const istFalsch = (e) => !stimmt(m, s.k, e.a, e.regel);
// Die Aufgabe, um die es bei „Warum nicht?“ geht
const irrtum = () => (blattform ? s.gewaehlt : s.belege.findLast((e) => e.beurteilt && istFalsch(e)));

function stelleFeld({ feld: id, um, wert }) {
  s.aufgabe = { ...s.aufgabe, [id]: um ? s.aufgabe[id] + Number(um) : wert };
  zeichneFelder();
  const gleich = $(`[data-feld="${id}"][${um ? `data-um="${um}"` : `data-wert="${wert}"`}]`);
  (gleich.disabled ? $(`[data-feld="${id}"]:not(:disabled)`) : gleich)?.focus({ preventScroll: true });
}

const TUN = {
  stellen() {
    const { k, regel, aufgabe: a } = s;
    const kontext = s.gestellt.length ? "" : m.kontext(k);
    s.belege.push({ a, regel, beurteilt: false, wegGesehen: Boolean(m.zeigtWeg) });
    s.gestellt.push(a);
    sage("du", `${kontext ? `${kontext} ` : ""}${m.frage(k, a)}${bildIn("stellen", a)}${bildIn("aufgabe", a)}`);
    sage("mika", m.rechne(k, a, regel) === null ? "Da müsste ich durch 0 teilen. Da kommt nichts heraus, oder?" : `${vorgerechnet("", a, regel)} Stimmt das?`);
    s.lage = "urteil";
    zeichne();
  },

  weg() {
    const e = s.lage === "urteil" ? s.belege.at(-1) : irrtum();
    e.wegGesehen = true;
    sage("du", "Zeig mal deinen Rechenweg.");
    sage("mika", m.rechenweg(s.k, e.a, e.regel));
    zeichne();
  },

  stimmt: () => urteile(true),
  "stimmt-nicht": () => urteile(false),

  warum() {
    sage("du", "Ich glaube, ich weiß, was du falsch machst.");
    sage("mika", `Ja? Was denn? Falsch war zuletzt das hier: ${m.kurz(s.k, irrtum().a)}.`);
    s.lage = "warum";
    zeichne();
  },

  nocheine() {
    sage("du", "Ich stelle dir lieber noch eine Aufgabe.");
    sage("mika", "Okay, ich bin bereit.");
    s.lage = "frage";
    zeichne();
  },

  vorschlaege() { s.vorschlaege = true; zeichneAktion(true); runter(); },
  frei() { s.vorschlaege = false; zeichneAktion(true); runter(); },

  async senden() {
    const text = s.entwurf.trim();
    if (!text) { $("[data-text]").focus(); return; }
    const sitzung = s;
    const { a, regel } = irrtum();
    const box = $("[data-aktion]");
    const fokus = box.contains(document.activeElement);
    gesperrt = true;
    box.inert = true;
    $("[data-text]").value = "";
    const meine = blase("du", alsText(text));
    const punkte = tippt();
    const r = await ordneZu({
      art: "erklaeren",
      thema: m.titel,
      aufgabe: m.klartext(s.k, a),
      rechenweg: schlicht(m.rechenweg(s.k, a, regel)),
      loesung: schlicht(m.rechenweg(s.k, a, "richtig")),
      verlauf: s.verlauf.slice(-6),
      vorgehen: m.regeln[regel],
      optionen: Object.entries(m.regeln).map(([id, t]) => ({ id, text: t })),
      text,
    });
    if (s !== sitzung) return;
    punkte.remove();
    if (r.fehler) {                       // Der Text bleibt im Feld stehen
      meine.remove();
      if (r.fehler !== "ausfall") ki = r.fehler === "limit" ? "limited" : "anonymous";
      sage("notiz", {
        ausfall: "Deine Nachricht kam nicht an. Schick sie noch einmal oder nimm einen Vorschlag.",
        limit: "Für heute sind deine eigenen Nachrichten aufgebraucht. Mit Vorschlägen geht es weiter.",
        konto: "Du bist nicht mehr angemeldet. Mit Vorschlägen geht es weiter.",
      }[r.fehler]);
    } else {
      s.entwurf = "";
      const antwort = r.antwort ? alsText(r.antwort) : "";
      s.verlauf.push({ wer: "person", text });
      if (r.option === regel) {           // Der Text beschreibt, was Mika schon tut
        s.verlauf.push({ wer: "antwort", text: "Genau so mache ich es. Und wie geht es richtig?" });
        sage("mika", "Ja, genau so mache ich es. Und wie geht es richtig?", true);
      } else {
        s.verlauf.push({ wer: "antwort", text: r.antwort });
        if (r.option === UNKLAR) sage("mika", antwort || "Das habe ich noch nicht verstanden. Was genau soll ich anders machen?", true);
        else {
          sage("mika", antwort || "Okay, so mache ich es ab jetzt.", true);
          wendeAn(r.option);
        }
      }
    }
    zeichne();
    if (fokus) nacheinander(() => ($("[data-text]") ?? box).focus({ preventScroll: true }));
  },

  neu: neueSitzung,
};

function urteile(ja) {
  const e = s.belege.at(-1);
  const ok = !istFalsch(e);
  e.beurteilt = true;
  sage("du", ja ? "Ja, das stimmt." : "Nein, das stimmt nicht.");
  if (ok) {
    sage("mika", ja ? "Super, dann kann ich die ja." : "Echt? Jule hat hier aber genau dasselbe heraus wie ich. Ich glaube, das ist richtig.");
    if (!s.belege.some(istFalsch)) sage("mika", s.belege.length === 1
      ? `Manchmal klappt es aber nicht. Nimm mal ${m.nochEine}.`
      : `Bisher war alles richtig. Nimm mal ${fehlendeArten(m, s.k, s.belege).join(" oder ")}.`);
    s.lage = "frage";
  } else {
    sage("mika", ja ? "Hm, Jule hat hier aber etwas anderes heraus. Was habe ich falsch gemacht?" : "Echt? Warum nicht?");
    s.lage = "warum";
  }
  zeichne();
}

// Übungsblatt: eine Aufgabe angetippt
function tippeAn(i) {
  const e = s.belege[i];
  sage("du", `<span class="nh-zitat">${m.blatt.rechnung(s.k, e.a, e.regel)}</span>${buchstabe(i)} stimmt nicht.`);
  if (istFalsch(e)) {
    s.gewaehlt = e;
    s.lage = "warum";
    sage("mika", "Echt? Warum nicht?");
  } else {
    s.gewaehlt = null;
    s.lage = "blatt";
    sage("mika", `Bei ${buchstabe(i)} hat Jule dasselbe heraus wie ich. Die ist richtig, glaube ich.`);
  }
  zeichne();
}

// Vorschlag, was Mika falsch macht. Mika misst ihn an den eigenen Ergebnissen.
function vermute(v) {
  const { k, fehler, belege } = s;
  const r = pruefeVermutung(m, k, v, fehler, belege);
  sage("du", m.vermutungen[v]);
  if (r.art === "widerlegt") {
    const { a } = r.beleg;
    sage("mika", `Hm, nein. Dann hätte ich hier (${m.kurz(k, a)}) etwas anderes heraus: ${ergebnis(a, v)}. Ich habe aber: ${ergebnis(a, fehler)}.`);
  } else if (r.art === "offen") {
    sage("mika", "Kann sein. Zu meinen Ergebnissen würde aber auch ein anderer Fehler passen. Stell mir noch eine Aufgabe oder lass dir den Rechenweg zeigen, dann sehen wir es.");
  } else {
    sage("mika", "Stimmt, genau so mache ich das! Und wie geht es richtig?");
    s.benannt = true;
  }
  zeichne();
}

function erklaere(id) {
  const { k } = s;
  const e = m.erklaerungen[s.fehler].find((x) => x.id === id);
  const { a, regel } = irrtum();
  sage("du", e.sag(k, a, regel));
  sage("mika", e.mika(k, a, regel));
  if (e.regel) wendeAn(e.regel);
  else s.gesagt.add(id);
  zeichne();
}

// Mika wendet die Antwort sofort und wörtlich an.
function wendeAn(neu) {
  const { a } = irrtum();
  s.regel = neu;
  s.benannt = true;                       // Ab jetzt geht es nur noch um die Erklärung
  s.gesagt.clear();
  if (blattform) rechneBlattNeu(neu);
  else rechneNach(neu, a);
  if (neu === "richtig") {
    geschafft.add(s.fehler);
    s.lage = "fertig";
  }
}

function rechneBlattNeu(neu) {
  sage("mika", "Ich rechne gleich alles noch mal so.");
  schickeBlatt(s.belege.map((e) => e.a), neu);
  s.gewaehlt = null;
  if (neu === "richtig") sage("mika", "Jetzt habe ich überall dasselbe wie Jule. Danke!");
  else {
    sage("mika", "Jule sagt, da ist immer noch etwas falsch. Dabei habe ich es genau so gemacht, wie du gesagt hast. Was stimmt denn nicht?");
    s.lage = "blatt";
  }
}

// Zuerst die falsche Aufgabe von eben. Geht die mit einer neuen falschen Regel zufällig auf,
// kommt eine zweite dazu, an der die Regel scheitert.
function rechneNach(neu, a) {
  const { k } = s;
  const aufgaben = [a];
  if (neu !== "richtig" && stimmt(m, k, a, neu)) aufgaben.push(gegenbeispiel(m, k, neu, s.gestellt));
  s.gestellt.push(...aufgaben.slice(1));
  s.belege = aufgaben.map((x) => ({ a: x, regel: neu, beurteilt: true, wegGesehen: Boolean(m.zeigtWeg) }));
  sage("mika", vorgerechnet(`Also noch mal (${m.kurz(k, a)}).`, a, neu));
  if (neu === "richtig") {
    sage("mika", "Genau wie Jule. Danke, jetzt habe ich es verstanden!");
    return;
  }
  if (aufgaben.length > 1) {
    const zweite = aufgaben[1];
    sage("mika", "Genau wie Jule! Ich probiere gleich noch eine.");
    sage("mika", `${vorgerechnet(`Jetzt ${m.kurz(k, zweite)}.`, zweite, neu)}${bildIn("aufgabe", zweite)}${bildIn("stellen", zweite)}`);
  }
  sage("mika", "Hm, Jule hat etwas anderes heraus. Dabei habe ich es genau so gemacht, wie du gesagt hast. Was stimmt denn nicht?");
  s.lage = "warum";
}

root.addEventListener("click", (ereignis) => {
  const ziel = ereignis.target.closest("[data-tu], [data-wahl], [data-feld], [data-aufgabe]");
  if (!ziel || ziel.disabled || gesperrt) return;
  const { tu, wahl, feld: f, aufgabe } = ziel.dataset;
  if (f) stelleFeld(ziel.dataset);
  else if (tu) TUN[tu]();
  else if (aufgabe) { if (s.lage !== "fertig") tippeAn(Number(aufgabe)); }
  else if (s.benannt) erklaere(wahl);
  else vermute(wahl);
});

root.addEventListener("input", (ereignis) => {
  if (ereignis.target.matches("[data-text]")) s.entwurf = ereignis.target.value;
});
// Eingabetaste schickt ab, mit Umschalttaste neue Zeile
root.addEventListener("keydown", (ereignis) => {
  if (!ereignis.target.matches("[data-text]") || ereignis.key !== "Enter" || ereignis.shiftKey || ereignis.isComposing) return;
  ereignis.preventDefault();
  if (!gesperrt) TUN.senden();
});

if (m) zugang().then((stand) => {
  ki = stand;
  if (s.lage === "warum" && !gesperrt) zeichneAktion();
});
if (m) neueSitzung();
else zeigeAuswahl();
