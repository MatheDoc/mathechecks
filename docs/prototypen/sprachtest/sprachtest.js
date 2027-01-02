// Testseite Spracheingabe (Aufbau: README.md). Eine gesprochene Antwort geht gleichzeitig durch beide Wege:
// A: Spracherkennung des Browsers, Gemini bewertet den Text.  B: Aufnahme an Gemini, das hört und bewertet.

const Erkennung = window.SpeechRecognition || window.webkitSpeechRecognition;
const AUFTRAG = {
  richtig: "Antworte richtig, in deinen Worten.",
  falsch: "Antworte absichtlich falsch, aber glaubwürdig.",
  weissnicht: "Sag, dass du es nicht weißt.",
};
const MODELLE = {
  "flash-lite": "Gemini 3.5 Flash-Lite",
  "flash-kurz": "Gemini 3.8 Flash, kurzes Nachdenken",
  flash: "Gemini 3.8 Flash, Standard",
};
const WEGE = { a: "A: Browser hört", b: "B: Gemini hört" };
const HOECHSTDAUER = 60000;

const app = document.getElementById("app");
let karten = [];
let antworten = [];      // je Karte: { karte, wav, text, textFehler, textMs, wavMs, richtig, a, b, okA, okB }
let variante = "flash-lite";
let mikro = null;
let leertaste = null;    // was die Leertaste gerade auslöst

/* ───────── Hilfen ───────── */

function el(tag, attr = {}, ...kinder) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attr)) {
    if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, "");
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  e.append(...kinder.flat().filter((k) => k != null && k !== false));
  return e;
}

async function zeige(...inhalt) {
  app.replaceChildren(...inhalt.flat().filter(Boolean));
  window.scrollTo(0, 0);
  await window.MathJax?.startup?.promise;
  await window.MathJax?.typesetPromise?.([app]);
}

const sekunden = (ms) => `${(ms / 1000).toFixed(1).replace(".", ",")}\u00a0s`;
const cent = (dollar) => `${(dollar * 100).toFixed(2).replace(".", ",")}\u00a0US-Cent`;
const median = (w) => {
  const s = w.slice().sort((x, y) => x - y);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

document.addEventListener("keydown", (e) => {
  if (e.code !== "Space" || e.repeat || !leertaste || e.target.closest("button, select")) return;
  e.preventDefault();
  leertaste();
});

/* ───────── Aufnehmen: Ton und Browser-Erkennung zugleich ───────── */

function starteAufnahme(zeigeText) {
  const stuecke = [];
  const recorder = new MediaRecorder(mikro);
  recorder.ondataavailable = (e) => stuecke.push(e.data);
  recorder.start();

  let laeuft = true, fertig = "", offen = "", fehler = "", erkennung = null, amEnde = () => {};
  const text = () => `${fertig} ${offen}`.replace(/\s+/g, " ").trim();
  if (Erkennung) {
    erkennung = new Erkennung();
    Object.assign(erkennung, { lang: "de-DE", continuous: true, interimResults: true });
    let bisher = "";
    erkennung.onresult = (e) => {
      let fest = "";
      offen = "";
      for (const r of e.results) r.isFinal ? (fest += ` ${r[0].transcript}`) : (offen += ` ${r[0].transcript}`);
      fertig = bisher + fest;
      zeigeText(text());
    };
    erkennung.onerror = (e) => { if (e.error !== "no-speech" && e.error !== "aborted") fehler = e.error; };
    // Der Browser beendet die Erkennung nach einer Sprechpause von selbst, dann geht es weiter.
    erkennung.onend = () => {
      bisher = fertig = text();
      offen = "";
      if (laeuft && !fehler) { try { erkennung.start(); return; } catch { /* nicht neu startbar */ } }
      amEnde();
      amEnde = () => {};
      erkennung.beendet = true;
    };
    try { erkennung.start(); } catch (e) { fehler = e.name; erkennung.beendet = true; }
  } else {
    fehler = "nicht-unterstuetzt";
  }

  return function beende() {
    laeuft = false;
    const start = performance.now();
    const ton = new Promise((ok) => { recorder.onstop = () => ok(new Blob(stuecke, { type: recorder.mimeType })); })
      .then(alsWav)
      .then((wav) => ({ wav, wavMs: performance.now() - start }));
    recorder.stop();
    const schrift = new Promise((ok) => {
      if (!erkennung || erkennung.beendet) return ok();
      amEnde = ok;
      setTimeout(ok, 4000);
      erkennung.stop();
    }).then(() => ({ text: text(), textFehler: text() ? "" : fehler, textMs: performance.now() - start }));
    return { ton, schrift };
  };
}

// 16 kHz, mono, 16 Bit: klein und von Google unterstützt, unabhängig vom Aufnahmeformat des Browsers.
async function alsWav(blob) {
  const roh = await new OfflineAudioContext(1, 1, 16000).decodeAudioData(await blob.arrayBuffer());
  const ctx = new OfflineAudioContext(1, Math.ceil(roh.duration * 16000), 16000);
  const quelle = ctx.createBufferSource();
  quelle.buffer = roh;
  quelle.connect(ctx.destination);
  quelle.start();
  const werte = (await ctx.startRendering()).getChannelData(0);
  const puffer = new ArrayBuffer(44 + werte.length * 2);
  const v = new DataView(puffer);
  const schreib = (pos, s) => [...s].forEach((c, i) => v.setUint8(pos + i, c.charCodeAt(0)));
  schreib(0, "RIFF"); v.setUint32(4, 36 + werte.length * 2, true); schreib(8, "WAVEfmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  schreib(36, "data"); v.setUint32(40, werte.length * 2, true);
  werte.forEach((w, i) => v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, w)) * 32767, true));
  return new Blob([puffer], { type: "audio/wav" });
}

const alsBase64 = (blob) => new Promise((ok, nein) => {
  const leser = new FileReader();
  leser.onload = () => ok(leser.result.split(",")[1]);
  leser.onerror = nein;
  leser.readAsDataURL(blob);
});

/* ───────── Bewerten ───────── */

async function bewerte(karte, eingabe) {
  const start = performance.now();
  try {
    const antwort = await fetch("/bewerte", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ variante, frage: karte.frage, antwort: karte.antwort, ...eingabe }),
    });
    const daten = await antwort.json();
    return { ...daten, ms: performance.now() - start };
  } catch {
    return { fehler: "Der lokale Server antwortet nicht." };
  }
}

// Wartezeit je Weg: vom Ende des Sprechens bis zum Urteil.
async function wegA(e) {
  if (e.textFehler) return { fehler: `Browser-Erkennung: ${e.textFehler}` };
  const r = await bewerte(e.karte, { text: e.text });
  return { ...r, gehoert: e.text, warte: e.textMs + (r.ms || 0) };
}

async function wegB(e) {
  const r = await bewerte(e.karte, { audio: await alsBase64(e.wav) });
  return { ...r, warte: e.wavMs + (r.ms || 0) };
}

/* ───────── Ansichten ───────── */

async function start() {
  leertaste = null;
  const status = await fetch("/status").then((r) => r.json()).catch(() => ({}));
  const wahl = el("select", { id: "modell", onchange: (e) => { variante = e.target.value; } },
    Object.entries(MODELLE).map(([k, name]) => el("option", { value: k, selected: k === variante }, name)));
  const meldung = el("p", { class: "nein" });
  const los = async () => {
    try {
      mikro = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      meldung.textContent = "Kein Zugriff auf das Mikrofon. Erlaube es in der Adresszeile und versuche es noch einmal.";
      return;
    }
    antworten = [];
    zeigeKarte(0);
  };
  zeige(
    el("h1", {}, "Spracheingabe testen"),
    el("p", {}, `Du beantwortest ${karten.length} Karten laut. Jede Antwort läuft gleichzeitig über zwei Wege:`),
    el("div", { class: "wege" },
      el("div", { class: "weg" }, el("h3", {}, WEGE.a), "Der Browser schreibt mit, Gemini bewertet den Text."),
      el("div", { class: "weg" }, el("h3", {}, WEGE.b), "Die Aufnahme geht direkt an Gemini, das hört und bewertet.")),
    !status.schluessel && el("div", { class: "kasten warnung" },
      el("p", {}, el("strong", {}, "Der Gemini-Schlüssel fehlt.")),
      el("p", {}, "Lege im Projektordner die Datei .env mit dieser Zeile an und lade die Seite neu:"),
      el("code", {}, "GEMINI_API_KEY=dein-schlüssel")),
    !Erkennung && el("p", { class: "nein" }, "Dieser Browser hat keine Spracherkennung, Weg A entfällt. Nimm am besten Chrome."),
    el("div", { class: "kasten" },
      el("label", { for: "modell" }, "Modell für die Bewertung "), wahl,
      el("p", { class: "leise" }, "Am Ende kannst du dieselben Aufnahmen mit einem anderen Modell neu bewerten lassen."),
      el("button", { class: "haupt", disabled: !status.schluessel, onclick: los }, "Starten"), meldung),
  );
}

function zeigeKarte(nr) {
  const karte = karten[nr];
  const live = el("p", { class: "live" });
  const meldung = el("p", { class: "nein" });
  const knopf = el("button", { class: "haupt" }, "Sprechen");
  let beende = null, uhr = null;

  const druck = () => {
    if (!beende) {
      try { beende = starteAufnahme((t) => { live.textContent = t; }); }
      catch { meldung.textContent = "Die Aufnahme startet nicht. Ist das Mikrofon noch verbunden?"; return; }
      knopf.textContent = "Fertig";
      knopf.className = "aufnahme";
      live.textContent = "Ich höre zu …";
      uhr = setTimeout(druck, HOECHSTDAUER);
    } else {
      clearTimeout(uhr);
      leertaste = null;
      pruefe(nr, beende());
    }
  };
  knopf.addEventListener("click", druck);
  leertaste = druck;

  zeige(
    el("p", { class: "leise" }, `Karte ${nr + 1} von ${karten.length}`),
    el("div", { class: "kasten" }, el("p", { class: "frage" }, karte.frage), el("p", { class: "auftrag" }, AUFTRAG[karte.auftrag]), live),
    el("div", { class: "knoepfe" }, knopf, el("span", { class: "leise" }, "oder Leertaste"), meldung),
  );
}

async function pruefe(nr, { ton, schrift }) {
  const karte = karten[nr];
  const e = { karte, richtig: karte.auftrag === "richtig" };
  antworten[nr] = e;
  const ort = el("div");
  const male = () => ort.replaceChildren(ergebnis(e, male));
  const weiter = () => (nr + 1 < karten.length ? zeigeKarte(nr + 1) : zeigeAuswertung());
  const knopf = el("button", { class: "haupt", disabled: true, onclick: weiter }, nr + 1 < karten.length ? "Nächste Karte" : "Zur Auswertung");
  const nochmal = el("button", { disabled: true, onclick: () => zeigeKarte(nr) }, "Karte wiederholen");

  male();
  zeige(
    el("p", { class: "leise" }, `Karte ${nr + 1} von ${karten.length}`),
    el("div", { class: "kasten" }, el("p", {}, karte.frage), el("p", { class: "frage" }, karte.antwort)),
    ort,
    el("div", { class: "knoepfe" }, knopf, nochmal),
  );
  await Promise.all([
    schrift.then((s) => wegA(Object.assign(e, s))).then((r) => { e.a = r; male(); }),
    ton.then((t) => wegB(Object.assign(e, t))).catch(() => ({ fehler: "Die Aufnahme ließ sich nicht umwandeln." })).then((r) => { e.b = r; male(); }),
  ]);
  knopf.disabled = nochmal.disabled = false;
  leertaste = weiter;
}

function jaNein(frage, wert, setze) {
  const knopf = (name, w) => el("button", { type: "button", "aria-pressed": String(wert === w), onclick: () => setze(w) }, name);
  return el("div", { class: "wahl" }, el("span", {}, frage), knopf("Ja", true), knopf("Nein", false));
}

function ergebnis(e, male) {
  const spalte = (weg) => {
    const r = e[weg];
    const ok = weg === "a" ? "okA" : "okB";
    return el("div", { class: "weg" }, el("h3", {}, WEGE[weg]),
      !r ? el("p", { class: "leise" }, "Wird bewertet …")
        : r.fehler ? [r.gehoert && el("p", {}, `„${r.gehoert}“`), el("p", { class: "nein" }, r.fehler)]
        : [el("dl", {},
            el("dt", {}, "Verstanden"), el("dd", {}, r.gehoert ? `„${r.gehoert}“` : "nichts"),
            el("dt", {}, "Urteil"), el("dd", {}, el("span", { class: r.gewusst ? "ja" : "nein" }, r.gewusst ? "Gewusst" : "Nicht gewusst"), ` – ${r.grund}`),
            el("dt", {}, "Wartezeit"), el("dd", {}, sekunden(r.warte))),
          jaNein("Richtig verstanden?", e[ok], (w) => { e[ok] = w; male(); })]);
  };
  return el("div", {},
    jaNein("War deine Antwort richtig?", e.richtig, (w) => { e.richtig = w; male(); }),
    el("div", { class: "wege" }, spalte("a"), spalte("b")));
}

/* ───────── Auswertung ───────── */

function bilanz(weg) {
  const gueltig = antworten.filter((e) => e[weg] && !e[weg].fehler);
  const ok = weg === "a" ? "okA" : "okB";
  const beurteilt = gueltig.filter((e) => e[ok] !== undefined);
  const warte = gueltig.map((e) => e[weg].warte);
  const n = gueltig.length;
  return {
    "Urteil stimmt": `${gueltig.filter((e) => e[weg].gewusst === e.richtig).length} von ${n}`,
    "Falsches durchgewunken": String(gueltig.filter((e) => e[weg].gewusst && !e.richtig).length),
    "Richtiges abgelehnt": String(gueltig.filter((e) => !e[weg].gewusst && e.richtig).length),
    "Richtig verstanden": beurteilt.length ? `${beurteilt.filter((e) => e[ok]).length} von ${beurteilt.length}` : "nicht angegeben",
    "Wartezeit, Mitte": n ? sekunden(median(warte)) : "–",
    "Wartezeit, längste": n ? sekunden(Math.max(...warte)) : "–",
    "Kosten für 20 Karten": n ? cent((gueltig.reduce((s, e) => s + e[weg].kosten, 0) / n) * 20) : "–",
    "Fehlgeschlagen": String(antworten.length - n),
  };
}

function alsText() {
  const a = bilanz("a"), b = bilanz("b");
  const zeile = (w, r) => (!r ? `  ${w}: –` : r.fehler ? `  ${w}: Fehler (${r.fehler})` : `  ${w}: „${r.gehoert}“ → ${r.gewusst ? "gewusst" : "nicht gewusst"}, ${sekunden(r.warte)}. ${r.grund}`);
  return [
    `Modell: ${MODELLE[variante]}`, navigator.userAgent, "",
    ...Object.keys(a).map((k) => `${k}: A ${a[k]} | B ${b[k]}`), "",
    ...antworten.flatMap((e, i) => [`${i + 1}. ${e.karte.frage} (Antwort war ${e.richtig ? "richtig" : "falsch"})`, zeile("A", e.a), zeile("B", e.b)]),
  ].join("\n");
}

function zeigeAuswertung() {
  leertaste = null;
  mikro?.getTracks().forEach((t) => t.stop());
  const tabelle = el("div", { class: "rahmen" });
  const maleTabelle = () => {
    const a = bilanz("a"), b = bilanz("b");
    tabelle.replaceChildren(el("table", {},
      el("thead", {}, el("tr", {}, el("th", {}, MODELLE[variante]), el("th", {}, WEGE.a), el("th", {}, WEGE.b))),
      el("tbody", {}, Object.keys(a).map((k) => el("tr", {}, el("th", {}, k), el("td", {}, a[k]), el("td", {}, b[k]))))));
  };
  maleTabelle();
  const kopiert = el("span", { class: "leise" });
  const kopiere = async () => {
    try { await navigator.clipboard.writeText(alsText()); kopiert.textContent = "Kopiert."; }
    catch { kopiert.textContent = "Kopieren nicht möglich."; }
  };
  const neu = Object.entries(MODELLE).filter(([k]) => k !== variante)
    .map(([k, name]) => el("button", { onclick: () => bewerteNeu(k) }, name));
  zeige(
    el("h1", {}, "Auswertung"), tabelle,
    el("div", { class: "knoepfe" }, el("button", { class: "haupt", onclick: kopiere }, "Ergebnis kopieren"), kopiert),
    el("h2", {}, "Dieselben Aufnahmen neu bewerten"),
    el("p", { class: "leise" }, "Kopiere vorher das Ergebnis, es wird ersetzt."),
    el("div", { class: "knoepfe" }, neu),
    el("h2", {}, "Alle Karten"),
    antworten.map((e, i) => {
      const ort = el("div");
      const male = () => { ort.replaceChildren(ergebnis(e, male)); maleTabelle(); };
      male();
      return el("div", { class: "kasten" }, el("p", {}, `${i + 1}. `, e.karte.frage), el("p", { class: "leise" }, "Erwartet: ", e.karte.antwort), ort);
    }),
  );
}

// Nacheinander, damit sich die Anfragen nicht gegenseitig bremsen.
async function bewerteNeu(k) {
  variante = k;
  const stand = el("p");
  zeige(el("h1", {}, MODELLE[k]), stand);
  for (const [i, e] of antworten.entries()) {
    stand.textContent = `Karte ${i + 1} von ${antworten.length} wird bewertet …`;
    const [a, b] = await Promise.all([wegA(e), e.wav ? wegB(e) : e.b]);
    if (b.gehoert !== e.b?.gehoert) e.okB = undefined;
    Object.assign(e, { a, b });
  }
  zeigeAuswertung();
}

karten = await fetch("karten.json").then((r) => r.json());
start();
