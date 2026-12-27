/* Meine Checks (meine-checks/index.html): die Seite zur eigenen Check-Auswahl.

   Quelle ist allein die Datenbank (Supabase), im Browser wird nichts gespeichert:
   - Auswahl = die aktive Session des Kontos (learning_sessions mit Name und Zieldatum, session_lernbereiche,
     session_check_exclusions); gespeichert wird über save_active_learning_session.
   - Quoten je Modul aus denselben Abfragen wie die Übersicht eines Lernbereichs (progress-client.js).
   - Streak aus get_user_activity_overview, Name aus dem Konto.
   Ohne Anmeldung zeigt die Seite nur die Einladung zum Anmelden.

   ?demo=1 zeigt die Seite ohne Konto mit erfundenen, je Check festen Quoten (zum Prüfen des Layouts; speichert nichts).
   Die Auswahl geht im Format der Spielhalle (spielhalle/stoff.js) als ?stoff=… an die Formate.

   Teilen: „Link teilen“ kopiert /meine-checks/?stoff=…&name=…&termin=… (die Auswahl steckt ganz im Link, nichts in der
   Datenbank). Wer den Link öffnet, sieht die geteilte Auswahl auch ohne Konto mit allen Modulen; mit Konto lässt sie
   sich als eigene Auswahl übernehmen (ersetzt die bisherige). */
import { buildAccountUrl, formatAuthDisplayName, getCurrentAuthState, getSupabaseClient } from "/assets/js/platform/supabase-client.js?v=20261221-blatt";
import {
  getUserCheckProficiency,
  getUserFeynmanProficiency,
  getUserRecallProficiency,
  getUserTestProficiency,
  getUserWarmupProficiency,
} from "/assets/js/platform/progress-client.js?v=20261226-kopf2";

const NBSP = "\u00a0";
const SEITE = "/meine-checks/";
const MODULE = [
  { key: "video", name: "Video", icon: "fa-circle-play", quote: false },
  { key: "warmup", name: "Warm-Up", icon: "fa-fire", quote: true, quelle: getUserWarmupProficiency },
  { key: "training", name: "Training", icon: "fa-dumbbell", quote: true, quelle: getUserCheckProficiency },
  { key: "test", name: "Test", icon: "fa-bullseye", quote: true, quelle: getUserTestProficiency },
  { key: "recall", name: "Recall", icon: "fa-brain", quote: true, quelle: getUserRecallProficiency },
  { key: "feynman", name: "Feynman", icon: "fa-chalkboard-user", quote: true, quelle: getUserFeynmanProficiency },
  { key: "arbeitsblatt", name: "Arbeitsblatt", icon: "fa-file-lines", quote: false },
  { key: "skript", name: "Skript", icon: "fa-book-open", quote: false },
];
const DEMO = {
  vorname: "Sven",
  streak: { tage: 5, heute: true },
  name: "Klausur Stochastik",
  termin: "2027-01-14",
  stoff: "bedingte-wahrscheinlichkeiten:1-7;zufallsgroessen:1-5",
};
const STANDARDNAME = "Meine Checks";

const parameter = new URLSearchParams(location.search);
const demo = parameter.get("demo") === "1";
const wurzel = document.getElementById("mc");
const inhalt = document.getElementById("mcInhalt");
const fenster = document.getElementById("mcFenster");

let alleChecks = [], lernbereiche = [], gebiete = [], warmups = new Set(), blaetter = {};
let supabase = null, nutzer = null;
/* auswahl: Map Lernbereich-Slug → Set der Check-Nummern */
const stand = { name: "", termin: "", auswahl: new Map(), quoten: {}, streak: { tage: 0, heute: false }, vorname: "" };
let entwurf = null; // beim Bearbeiten: { name, termin, auswahl }, sonst null
let geteilt = null; // geöffneter Teilen-Link: { name, termin, auswahl }, sonst null
let meldung = "", speichert = false;

const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[z]));
const zwei = (n) => String(n).padStart(2, "0");
const ton = (q) => (q >= 80 ? "gut" : q >= 50 ? "mittel" : "schwach");
const prozent = (q) => `${Math.round(q)}${NBSP}%`;
const datumText = (d) => `${d.getFullYear()}-${zwei(d.getMonth() + 1)}-${zwei(d.getDate())}`;
const anzahl = (karte) => [...karte.values()].reduce((s, m) => s + m.size, 0);
const kopie = (karte) => new Map([...karte].map(([lb, menge]) => [lb, new Set(menge)]));

/* ── Auswahl ── */
function checksVon(slug) {
  return alleChecks.filter((c) => c.Lernbereich === slug).sort((a, b) => a.Nummer - b.Nummer);
}

/* Lernbereiche in fester Reihenfolge: Gebiet, dann didaktische Reihenfolge */
function sortierteLernbereiche() {
  const rang = new Map(gebiete.map((g) => [g.key, g.order ?? 99]));
  return [...lernbereiche].sort((a, b) => (rang.get(a.gebiet) - rang.get(b.gebiet)) || ((a.didactic_order || 0) - (b.didactic_order || 0)));
}

function gruppen(karte) {
  return sortierteLernbereiche()
    .map((lb) => ({ lb, checks: checksVon(lb.slug).filter((c) => karte.get(lb.slug)?.has(c.Nummer)) }))
    .filter((g) => g.checks.length);
}

/* Format der Spielhalle: "lernbereich:1-7;lernbereich:1,3" */
function alsStoff(karte) {
  return gruppen(karte).map(({ lb, checks }) => {
    const s = checks.map((c) => c.Nummer), teile = [];
    for (let i = 0; i < s.length; i++) {
      let j = i;
      while (j + 1 < s.length && s[j + 1] === s[j] + 1) j++;
      teile.push(j > i ? `${s[i]}-${s[j]}` : String(s[i]));
      i = j;
    }
    return `${lb.slug}:${teile.join(",")}`;
  }).join(";");
}

function ausStoff(text) {
  const karte = new Map();
  for (const teil of String(text || "").split(";")) {
    const [lb, nrText] = teil.split(":");
    if (!lb || !nrText) continue;
    const menge = new Set();
    for (const st of nrText.split(",")) {
      const [a, b] = st.split("-").map(Number);
      for (let n = a; n <= (Number.isInteger(b) ? b : a); n++) menge.add(n);
    }
    karte.set(lb, menge);
  }
  return karte;
}

/* Nur Checks, die es gibt (ein Link kann älter sein als die Checks) */
function bereinigt(karte) {
  const sauber = new Map();
  for (const [slug, menge] of karte) {
    const da = new Set(checksVon(slug).map((c) => c.Nummer).filter((n) => menge.has(n)));
    if (da.size) sauber.set(slug, da);
  }
  return sauber;
}

/* Link zum Teilen; : ; , bleiben lesbar */
function teilenLink() {
  const wert = (t) => encodeURIComponent(t).replace(/%3A/gi, ":").replace(/%3B/gi, ";").replace(/%2C/gi, ",");
  const teile = [`stoff=${wert(alsStoff(stand.auswahl))}`];
  if (stand.name) teile.push(`name=${wert(stand.name)}`);
  if (stand.termin && stand.termin >= datumText(new Date())) teile.push(`termin=${stand.termin}`);
  return `${location.origin}${SEITE}?${teile.join("&")}`;
}

function liesGeteilt() {
  const stoff = parameter.get("stoff");
  if (stoff === null) return null;
  const termin = String(parameter.get("termin") || "");
  return {
    name: String(parameter.get("name") || "").trim().slice(0, 80),
    termin: /^\d{4}-\d{2}-\d{2}$/.test(termin) && termin >= datumText(new Date()) ? termin : "",
    auswahl: bereinigt(ausStoff(stoff)),
  };
}

/* ── Datenbank ── */
async function ladeAuswahl() {
  const { data: sessions, error } = await supabase
    .from("learning_sessions")
    .select("id, name, target_date")
    .eq("status", "active")
    .order("started_at", { ascending: false })
    .limit(1);
  if (error) throw error;
  const session = Array.isArray(sessions) ? sessions[0] : null;
  stand.name = String(session?.name || "").trim();
  stand.termin = String(session?.target_date || "").slice(0, 10);
  stand.auswahl = new Map();
  if (!session?.id) return;

  const [lbs, aus] = await Promise.all([
    supabase.from("session_lernbereiche").select("lernbereich_slug").eq("session_id", session.id),
    supabase.from("session_check_exclusions").select("check_id").eq("session_id", session.id),
  ]);
  if (lbs.error) throw lbs.error;
  if (aus.error) throw aus.error;
  const ausgeschlossen = new Set((aus.data || []).map((z) => String(z.check_id || "").trim()));
  for (const zeile of lbs.data || []) {
    const slug = String(zeile.lernbereich_slug || "").trim();
    const menge = new Set(checksVon(slug).filter((c) => !ausgeschlossen.has(c.check_id)).map((c) => c.Nummer));
    if (menge.size) stand.auswahl.set(slug, menge);
  }
}

async function ladeQuoten() {
  const mitQuote = MODULE.filter((m) => m.quote);
  const ergebnisse = await Promise.all(mitQuote.map((m) => m.quelle()));
  stand.quoten = {};
  mitQuote.forEach((m, i) => {
    const karte = new Map();
    const liste = ergebnisse[i]?.ok && Array.isArray(ergebnisse[i].data?.checks) ? ergebnisse[i].data.checks : [];
    for (const e of liste) {
      const rate = Number(e?.rate);
      if (e?.checkId && Number.isFinite(rate)) karte.set(String(e.checkId), rate);
    }
    stand.quoten[m.key] = karte;
  });
}

/* Streak: aufeinanderfolgende aktive Tage bis zum letzten aktiven Tag;
   er zählt, wenn dieser Tag heute oder gestern ist. */
async function ladeStreak() {
  stand.streak = { tage: 0, heute: false };
  const { data, error } = await supabase.rpc("get_user_activity_overview");
  if (error || !data) return;
  const letzter = String(data.lastActivityDate || "").slice(0, 10);
  if (!letzter) return;
  const tage = new Map((data.activityMap?.days || []).map((e) => [String(e?.date || "").slice(0, 10), Number(e?.count) || 0]));
  let laenge = 0;
  const zeiger = new Date(`${letzter}T00:00:00`);
  while (!Number.isNaN(zeiger.getTime()) && (tage.get(datumText(zeiger)) || 0) > 0) {
    laenge++;
    zeiger.setDate(zeiger.getDate() - 1);
  }
  if (String(data.longestStreak?.endDate || "").slice(0, 10) === letzter) laenge = Math.max(laenge, Number(data.longestStreak?.length) || 0);
  const heute = new Date(), gestern = new Date();
  gestern.setDate(gestern.getDate() - 1);
  if (letzter === datumText(heute)) stand.streak = { tage: laenge, heute: true };
  else if (letzter === datumText(gestern)) stand.streak = { tage: laenge, heute: false };
}

async function speichere(quelle) {
  const karte = quelle.auswahl;
  const gr = gruppen(karte);
  const aus = [];
  for (const { lb } of gr) for (const c of checksVon(lb.slug)) if (!karte.get(lb.slug).has(c.Nummer)) aus.push(c.check_id);
  const { error } = await supabase.rpc("save_active_learning_session", {
    p_name: quelle.name || STANDARDNAME,
    p_target_date: quelle.termin || null,
    p_lernbereiche: gr.map((g) => g.lb.slug),
    p_excluded_check_ids: aus,
  });
  if (error) throw error;
}

/* ── Demo (?demo=1): erfundene, je Check feste Quoten ── */
function zufall(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

function fuelleDemo() {
  Object.assign(stand, { name: DEMO.name, termin: DEMO.termin, auswahl: ausStoff(DEMO.stoff), streak: DEMO.streak, vorname: DEMO.vorname });
  demoQuoten();
}

function demoQuoten() {
  const checks = gruppen(stand.auswahl).flatMap((g) => g.checks);
  stand.quoten = {};
  MODULE.filter((m) => m.quote).forEach((m, k) => {
    const karte = new Map();
    checks.forEach((c, pos) => {
      const anteil = checks.length > 1 ? 1 - pos / checks.length : 1;
      if (zufall(c.check_id + m.key) >= anteil * 1.55 - (k + 1) * 0.2 + 0.05) return;
      karte.set(c.check_id, Math.round(42 + 58 * Math.min(1, 0.45 * anteil + 0.75 * zufall(m.key + c.check_id))));
    });
    stand.quoten[m.key] = karte;
  });
}

/* ── Bausteine ── */
function hatModul(check, key) {
  if (key === "video") return Boolean(check.video);
  if (key === "warmup") return warmups.has(`${check.Lernbereich}:${zwei(check.Nummer)}`);
  if (key === "arbeitsblatt") return Boolean(blaetter[check.check_id]);
  if (key === "recall" || key === "feynman") return Array.isArray(check.Tipps) && check.Tipps.length > 0;
  return true;
}

function modulUrl(check, key) {
  const b = `/lernbereiche/${check.Gebiet}/${check.Lernbereich}/`;
  if (key === "test") return `${b}test.html#test-check-${check.check_id}`;
  if (key === "recall") return `${b}recall.html#recall-check-${check.check_id}`;
  if (key === "feynman") return `${b}feynman.html#fy-check-${check.check_id}`;
  if (key === "arbeitsblatt") return blaetter[check.check_id];
  return `${b}${key}.html#check-${check.Nummer}`;
}

const quote = (check, key) => stand.quoten[key]?.get(check.check_id);

/* Dieselbe Zeile wie in der Übersicht eines Lernbereichs (_includes/module/uebersicht-content.html) */
function zeile(check, spalten) {
  const zellen = spalten.map((m) => {
    if (!hatModul(check, m.key)) return '<span class="ub-modul ub-modul--leer" aria-hidden="true"></span>';
    const q = m.quote ? quote(check, m.key) : undefined;
    /* Module ohne Quote (Video, Skript, Arbeitsblatt) tragen einen Strich: Hier fehlt nichts, es gibt nur keine Quote */
    const wert = !m.quote ? (nutzer || demo ? "–" : "") : q === undefined ? "" : prozent(q);
    return `<a class="ub-modul" href="${modulUrl(check, m.key)}" data-modul="${m.key}" aria-label="${m.name} zu Check ${check.Nummer}: ${esc(check.Schlagwort)}${q === undefined ? "" : ", Quote " + wert}">
      <i class="fa-solid ${m.icon}" aria-hidden="true"></i><span class="ub-modul__name" aria-hidden="true">${m.key === "arbeitsblatt" ? "Blatt" : m.name}</span>
      <span class="ub-modul__quote"${q === undefined ? "" : ` data-ton="${ton(q)}"`}>${wert}</span></a>`;
  }).join("");
  return `<li class="ub-check">
    <div class="ub-check__info">
      <span class="ub-check__nr" aria-hidden="true">${check.Nummer}</span>
      <div class="ub-check__text">
        <h3 class="ub-check__titel"><span class="visually-hidden">Check ${check.Nummer}: </span>${esc(check.Schlagwort)}</h3>
        <p class="ub-check__kompetenz">Ich kann ${esc(check["Ich kann"])}</p>
      </div>
    </div>
    <div class="ub-raster">${zellen}</div>
  </li>`;
}

/* Begrüßung: Satz nach Tageszeit, Datum, Streak */
function begruessung() {
  const jetzt = new Date(), h = jetzt.getHours();
  const texte = h >= 4 && h < 12 ? ["Grüß dich, {name}!", "Guten Morgen, {name}.", "Was steht heute an, {name}?"]
    : h >= 12 && h < 18 ? ["Eine Runde Mathe checken, {name}?", "Guten Tag, {name}.", "Zeit für den nächsten Schritt."]
      : h >= 18 && h < 23 ? ["Guten Abend, {name}.", "Mathe am Abend, {name}?", "Heute Abend Mathe checken, {name}?"]
        : ["Die Nachteule ist unterwegs.", "Nachts Mathe checken, {name}? Respekt.", "Spätschicht, {name}?"];
  let text = texte[jetzt.getDate() % texte.length];
  text = stand.vorname ? text.replace("{name}", esc(stand.vorname)) : text.replace(", {name}", "");
  const datum = new Intl.DateTimeFormat("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(jetzt);
  const s = stand.streak;
  const flamme = s.tage > 0
    ? `<span class="mc-streak${s.heute ? "" : " mc-streak--offen"}" title="Streak: ${s.tage}${NBSP}${s.tage === 1 ? "Tag" : "Tage"}, ${s.heute ? "heute aktiv" : "heute noch offen"}"><i class="fa-solid fa-fire" aria-hidden="true"></i> ${s.tage}<span class="visually-hidden"> ${s.tage === 1 ? "Tag" : "Tage"} in Folge aktiv${s.heute ? "" : ", heute noch offen"}</span></span>` : "";
  return `<header class="seitenkopf mc-gruss">
    <h1>${text}</h1>
    <p class="mc-gruss__zeile"><span>${datum}</span>${flamme}</p>
  </header>`;
}

function terminText(termin = stand.termin) {
  if (!termin) return "";
  const t = new Date(`${termin}T00:00:00`);
  if (Number.isNaN(t.getTime())) return "";
  const heute = new Date(); heute.setHours(0, 0, 0, 0);
  const tage = Math.round((t - heute) / 86400000);
  const monat = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"][t.getMonth()];
  const rest = tage > 1 ? `noch ${tage}${NBSP}Tage` : tage === 1 ? "morgen" : tage === 0 ? "heute" : "vorbei";
  return ` · ${t.getDate()}.${NBSP}${monat}, ${rest}`;
}

/* Die Auswahl geht als Stoff an die Spielhalle (?stoff=…). Weitere Formate über die Auswahl (Diagnose, Karteikarten,
   Probeklausur) kommen hier dazu, sobald es sie gibt: docs/plattform/lernformate.md. */
function spielhalleKnopf(auswahl) {
  return `<a class="knopf" href="/spielhalle/?stoff=${encodeURIComponent(alsStoff(auswahl))}"><i class="fa-solid fa-gamepad" aria-hidden="true"></i> Spielhalle</a>`;
}

/* Fortschritt der Auswahl ohne Schwelle je Check: alle Module mit Quote, nach Bewertungsfarbe gezählt */
function fortschritt(checks) {
  const zahl = { gut: 0, mittel: 0, schwach: 0, offen: 0 };
  for (const c of checks) for (const m of MODULE.filter((x) => x.quote && hatModul(c, x.key))) {
    const q = quote(c, m.key);
    zahl[q === undefined ? "offen" : ton(q)]++;
  }
  const alle = zahl.gut + zahl.mittel + zahl.schwach + zahl.offen;
  const teil = (k) => (zahl[k] ? `<span class="mc-stand__teil" data-ton="${k}" style="flex-grow:${zahl[k]}"></span>` : "");
  const name = { gut: `ab 80${NBSP}%`, mittel: `50 bis 79${NBSP}%`, schwach: `unter 50${NBSP}%`, offen: "offen" };
  const arten = ["gut", "mittel", "schwach", "offen"];
  return `<section class="mc-stand" aria-label="Fortschritt deiner Auswahl">
    <div class="mc-stand__kopf">
      <p class="mc-stand__zahl"><strong>${alle - zahl.offen}</strong> von ${alle} Modulen bearbeitet</p>
      <p class="mc-stand__legende">${arten.filter((k) => zahl[k]).map((k) => `<span data-ton="${k}">${name[k]}: ${zahl[k]}</span>`).join("")}</p>
    </div>
    <div class="mc-stand__balken" aria-hidden="true">${arten.map(teil).join("")}</div>
  </section>`;
}

/* ── Ansichten ── */
/* Checks je Lernbereich, Zeilen wie in der Übersicht */
function checkBloecke(auswahl) {
  const gr = gruppen(auswahl);
  const checks = gr.flatMap((g) => g.checks);
  /* Spalten wie in der Übersicht: nur Module, die mindestens ein Check der Auswahl hat; auf der ganzen Seite dieselben */
  const spalten = MODULE.filter((m) => checks.some((c) => hatModul(c, m.key)));
  wurzel.style.setProperty("--ub-cols", spalten.length);
  wurzel.classList.toggle("ub--viele-module", spalten.length > 7);
  const kopfzeile = spalten.map((m) => `<span class="ub-spalte">${m.name}</span>`).join("");
  const bloecke = gr.map((g) => `<section class="ub-checks mc-lb">
    <div class="ub-checks__kopf">
      <h3 class="ub-checks__titel"><a href="/lernbereiche/${g.lb.gebiet}/${g.lb.slug}/">${esc(g.lb.name)}</a></h3>
      <div class="ub-raster ub-raster--kopf" aria-hidden="true">${kopfzeile}</div>
    </div>
    <ol class="ub-liste">${g.checks.map((c) => zeile(c, spalten)).join("")}</ol>
  </section>`).join("");
  const umfang = `${checks.length === 1 ? "1 Check" : checks.length + " Checks"} aus ${gr.length === 1 ? "einem Lernbereich" : gr.length + " Lernbereichen"}`;
  return { checks, bloecke, umfang };
}

function ansichtAuswahl() {
  const { checks, bloecke, umfang } = checkBloecke(stand.auswahl);
  return `${begruessung()}
    <section class="mc-auswahl">
      <div class="mc-kopf">
        <div>
          <h2 class="mc-kopf__titel">${esc(stand.name || STANDARDNAME)}</h2>
          <p class="mc-kopf__meta">${umfang}${terminText()}</p>
        </div>
        <div class="mc-knoepfe">
          ${spielhalleKnopf(stand.auswahl)}
          <button class="knopf" type="button" data-aktion="teilen" title="Link zu dieser Auswahl kopieren, etwa für deine Klasse"><i class="fa-solid fa-link" aria-hidden="true"></i> <span data-teilen-text>Link teilen</span></button>
          <button class="knopf" type="button" data-aktion="bearbeiten"><i class="fa-solid fa-sliders" aria-hidden="true"></i> Bearbeiten</button>
        </div>
      </div>
      ${fortschritt(checks)}
    </section>
    ${bloecke}`;
}

/* Geöffneter Teilen-Link: die Auswahl eines anderen, mit eigenen Quoten (falls angemeldet) */
function ansichtGeteilt() {
  if (anzahl(geteilt.auswahl) === 0) {
    return `<header class="seitenkopf">
      <h1>Dieser Link enthält keine Checks</h1>
      <p>Vielleicht ist er unvollständig oder die Checks gibt es nicht mehr. Frag am besten nach einem neuen Link.</p>
      <div class="mc-knoepfe"><a class="knopf" href="${SEITE}">Zu Meine Checks</a><a class="knopf" href="/material.html">Lernbereiche ansehen</a></div>
    </header>`;
  }
  const { checks, bloecke, umfang } = checkBloecke(geteilt.auswahl);
  const eigene = anzahl(stand.auswahl) > 0;
  const hinweis = meldung
    ? `<p class="mc-geteilt__hinweis mc-fehler" role="status">${esc(meldung)}</p>`
    : nutzer || demo
      ? `<p class="mc-geteilt__hinweis">${eigene ? `Übernehmen ersetzt deine bisherige Auswahl „${esc(stand.name || STANDARDNAME)}“.` : "Übernimm sie als deine Auswahl, dann siehst du hier jederzeit deinen Stand."}</p>`
      : `<p class="mc-geteilt__hinweis">Alle Module kannst du direkt öffnen. Mit einem Konto übernimmst du die Auswahl und siehst deine Quoten.</p>`;
  const knoepfe = nutzer || demo
    ? `<button class="knopf knopf--haupt" type="button" data-aktion="uebernehmen"${speichert ? " disabled" : ""}>${speichert ? "Übernehme …" : "Als meine Auswahl übernehmen"}</button>
       <a class="knopf" href="${SEITE}${demo ? "?demo=1" : ""}">${eigene ? "Zu meiner Auswahl" : "Nicht übernehmen"}</a>`
    : `<a class="knopf knopf--haupt" href="${esc(buildAccountUrl(location.pathname + location.search))}">Anmelden und übernehmen</a>`;
  return `<header class="seitenkopf">
      <p class="ub-kopf__gebiet"><i class="fa-solid fa-link" aria-hidden="true"></i> Geteilte Auswahl</p>
      <h1>${esc(geteilt.name || "Checks für dich")}</h1>
      <p>${umfang}${terminText(geteilt.termin)}</p>
    </header>
    <section class="mc-auswahl">
      ${hinweis}
      <div class="mc-knoepfe">${knoepfe}${spielhalleKnopf(geteilt.auswahl)}</div>
      ${nutzer || demo ? fortschritt(checks) : ""}
    </section>
    ${bloecke}`;
}

function ansichtLeer() {
  return `${begruessung()}
    <section class="mc-auswahl">
      <h2 class="mc-kopf__titel">Stell dir deinen Stoff zusammen</h2>
      <p>Wähl die Checks, die du gerade brauchst, etwa den Stoff der nächsten Klausur. Hier siehst du dann auf einen Blick, wie weit du bist, und kommst direkt in jedes Modul.</p>
      <div class="mc-knoepfe">
        <button class="knopf knopf--haupt" type="button" data-aktion="bearbeiten">Checks auswählen</button>
        <a class="knopf" href="/material.html">Lernbereiche ansehen</a>
      </div>
    </section>`;
}

function ansichtGast() {
  return `<header class="seitenkopf">
      <h1>Dein Stoff, dein Stand</h1>
      <p>Mit einem Konto stellst du dir die Checks zusammen, die du gerade brauchst, und siehst zu jedem Modul deine Quote. Alle Lernbereiche kannst du auch ohne Konto nutzen.</p>
      <div class="mc-knoepfe">
        <a class="knopf knopf--haupt" href="${esc(buildAccountUrl(SEITE))}">Anmelden</a>
        <a class="knopf" href="/material.html">Lernbereiche ansehen</a>
      </div>
    </header>`;
}

function ansichtBearbeiten() {
  const karte = entwurf.auswahl;
  const baum = [...gebiete].sort((a, b) => a.order - b.order).map((g) => {
    const zeilen = sortierteLernbereiche().filter((l) => l.gebiet === g.key).map((lb) => {
      const checks = checksVon(lb.slug);
      if (!checks.length) return "";
      const wahl = karte.get(lb.slug) || new Set();
      const haken = wahl.size === 0 ? "false" : wahl.size >= checks.length ? "true" : "mixed";
      return `<details class="sh-lb${wahl.size ? " is-gewaehlt" : ""}" data-lb="${lb.slug}"${wahl.size && wahl.size < checks.length ? " open" : ""}>
        <summary class="sh-lb__kopf">
          <span class="sh-haken" role="checkbox" tabindex="0" aria-checked="${haken}" aria-label="${esc(lb.name)}: alle Checks"><i class="fa-solid fa-check" aria-hidden="true"></i></span>
          <span class="sh-lb__name">${esc(lb.name)}</span>
          <span class="sh-lb__zahl">${wahl.size ? `${wahl.size} von ${checks.length}` : `${checks.length} Checks`}</span>
          <i class="sh-lb__pfeil fa-solid fa-chevron-down" aria-hidden="true"></i>
        </summary>
        <div class="sh-checks">${checks.map((c) => `<button class="sh-check" type="button" data-nr="${c.Nummer}" aria-pressed="${wahl.has(c.Nummer)}"><span class="sh-check__nr">${c.Nummer}</span>${esc(c.Schlagwort)}</button>`).join("")}</div>
      </details>`;
    }).join("");
    return zeilen ? `<div class="sh-gebiet"><p class="sh-gebiet__titel"><i class="fa-solid ${g.fa_icon}" aria-hidden="true"></i> ${esc(g.name)}</p>${zeilen}</div>` : "";
  }).join("");
  const n = anzahl(karte);
  const text = meldung || (n === 0 ? "Wähl mindestens einen Check." : n === 1 ? "1 Check gewählt" : `${n} Checks gewählt`);
  return `<div class="sh-fenster__inhalt" tabindex="-1">
      <h2 class="sh-fenster__titel" id="mcFensterTitel">Auswahl bearbeiten</h2>
      <div class="mc-felder">
        <label class="mc-feld"><span>Name</span><input type="text" id="mcName" maxlength="80" value="${esc(entwurf.name)}" placeholder="z.${NBSP}B. Klausur Stochastik"></label>
        <label class="mc-feld"><span>Termin (freiwillig)</span><input type="date" id="mcTermin" min="${datumText(new Date())}" value="${esc(entwurf.termin)}"></label>
      </div>
      <div class="mc-baum">${baum}</div>
    </div>
    <footer class="sh-fenster__fuss">
      <p class="sh-fenster__status${meldung ? " mc-fehler" : ""}" role="status">${esc(text)}</p>
      <div class="mc-knoepfe">
        <button class="knopf" type="button" data-aktion="abbrechen"${speichert ? " disabled" : ""}>Abbrechen</button>
        <button class="knopf knopf--haupt" type="button" data-aktion="fertig"${n === 0 || speichert ? " disabled" : ""}>${speichert ? "Speichere …" : "Speichern"}</button>
      </div>
    </footer>`;
}

/* ── Zeichnen und Bedienen ── */
/* Bearbeitet wird in einem Fenster über der Seite (.sh-fenster wie in der Spielhalle) */
function zeichne() {
  if (entwurf) {
    fenster.innerHTML = ansichtBearbeiten();
    if (!fenster.open) { fenster.showModal(); fenster.querySelector(".sh-fenster__inhalt").focus({ preventScroll: true }); }
    return;
  }
  inhalt.innerHTML = geteilt ? ansichtGeteilt()
    : !nutzer && !demo ? ansichtGast()
      : anzahl(stand.auswahl) === 0 ? ansichtLeer() : ansichtAuswahl();
  if (fenster.open) { fenster.close(); inhalt.querySelector('[data-aktion="bearbeiten"]')?.focus({ preventScroll: true }); }
}

function uebernimmFelder() {
  const name = document.getElementById("mcName"), termin = document.getElementById("mcTermin");
  if (name) entwurf.name = name.value.trim();
  if (termin) entwurf.termin = termin.value;
}

/* Fenster neu zeichnen, ohne dass Lernbereiche zugehen, die Liste springt oder der Fokus verloren geht */
function zeichneBaum() {
  const offen = [...fenster.querySelectorAll(".sh-lb[open]")].map((d) => d.dataset.lb);
  const oben = fenster.querySelector(".sh-fenster__inhalt").scrollTop;
  const aktiv = document.activeElement, slug = aktiv?.closest(".sh-lb")?.dataset.lb, nr = aktiv?.dataset.nr;
  uebernimmFelder();
  zeichne();
  fenster.querySelectorAll(".sh-lb").forEach((d) => d.toggleAttribute("open", offen.includes(d.dataset.lb)));
  if (slug) fenster.querySelector(`.sh-lb[data-lb="${slug}"] ${nr ? `[data-nr="${nr}"]` : ".sh-haken"}`)?.focus({ preventScroll: true });
  fenster.querySelector(".sh-fenster__inhalt").scrollTop = oben;
}

async function fertig() {
  uebernimmFelder();
  if (anzahl(entwurf.auswahl) === 0) return;
  if (entwurf.termin && entwurf.termin < datumText(new Date())) {
    meldung = "Der Termin muss heute oder später liegen.";
    zeichneBaum();
    return;
  }
  meldung = "";
  if (demo) {
    Object.assign(stand, { name: entwurf.name, termin: entwurf.termin, auswahl: entwurf.auswahl });
    demoQuoten();
  } else {
    speichert = true;
    zeichneBaum();
    try {
      await speichere(entwurf);
      await ladeAuswahl();
    } catch (fehler) {
      console.warn("MatheChecks: Auswahl konnte nicht gespeichert werden.", fehler);
      speichert = false;
      meldung = "Die Auswahl konnte nicht gespeichert werden. Versuch es noch einmal.";
      zeichneBaum();
      return;
    }
    speichert = false;
  }
  entwurf = null;
  zeichne();
}

async function teilen(knopf) {
  const link = teilenLink();
  const text = knopf.querySelector("[data-teilen-text]");
  try {
    await navigator.clipboard.writeText(link);
    if (text) text.textContent = "Link kopiert";
  } catch {
    /* Ohne Zwischenablage (z. B. unsichere Verbindung): Link zum Kopieren anzeigen */
    window.prompt("Link zu dieser Auswahl:", link);
    return;
  }
  setTimeout(() => { if (text?.isConnected) text.textContent = "Link teilen"; }, 2500);
}

/* Teilen-Link als eigene Auswahl speichern; danach die eigene Seite ohne Parameter */
async function uebernehmen() {
  meldung = "";
  if (demo) {
    Object.assign(stand, { name: geteilt.name, termin: geteilt.termin, auswahl: kopie(geteilt.auswahl) });
    demoQuoten();
  } else {
    speichert = true;
    zeichne();
    try {
      await speichere(geteilt);
      await ladeAuswahl();
    } catch (fehler) {
      console.warn("MatheChecks: Geteilte Auswahl konnte nicht übernommen werden.", fehler);
      speichert = false;
      meldung = "Die Auswahl konnte nicht übernommen werden. Versuch es noch einmal.";
      zeichne();
      return;
    }
    speichert = false;
  }
  geteilt = null;
  history.replaceState(null, "", `${SEITE}${demo ? "?demo=1" : ""}`);
  zeichne();
  window.scrollTo(0, 0);
}

function klick(ev) {
  const ziel = ev.target.closest("[data-aktion]");
  const aktion = ziel?.dataset.aktion;
  if (aktion === "teilen") { void teilen(ziel); return; }
  if (aktion === "uebernehmen") { void uebernehmen(); return; }
  if (aktion === "bearbeiten") {
    entwurf = { name: stand.name, termin: stand.termin, auswahl: kopie(stand.auswahl) };
    meldung = "";
    zeichne();
    return;
  }
  if (aktion === "abbrechen") { entwurf = null; zeichne(); return; }
  if (aktion === "fertig") { void fertig(); return; }
  if (!entwurf) return;

  const haken = ev.target.closest(".sh-haken");
  if (haken) {
    ev.preventDefault();
    const slug = haken.closest(".sh-lb").dataset.lb;
    if (haken.getAttribute("aria-checked") === "true") entwurf.auswahl.delete(slug);
    else entwurf.auswahl.set(slug, new Set(checksVon(slug).map((c) => c.Nummer)));
    meldung = "";
    zeichneBaum();
    return;
  }
  const check = ev.target.closest(".mc-baum .sh-check");
  if (check) {
    const slug = check.closest(".sh-lb").dataset.lb, nr = Number(check.dataset.nr);
    const menge = entwurf.auswahl.get(slug) || new Set();
    if (menge.has(nr)) menge.delete(nr); else menge.add(nr);
    if (menge.size) entwurf.auswahl.set(slug, menge); else entwurf.auswahl.delete(slug);
    meldung = "";
    zeichneBaum();
  }
}

function taste(ev) {
  if ((ev.key === " " || ev.key === "Enter") && ev.target.matches(".sh-haken")) { ev.preventDefault(); ev.target.click(); }
}

async function start() {
  const lies = (id) => { try { return JSON.parse(document.getElementById(id)?.textContent || "[]"); } catch (e) { return []; } };
  lernbereiche = lies("lernbereiche-data");
  gebiete = lies("gebiete-data");
  warmups = new Set((document.getElementById("mcWarmups")?.textContent || "").split("|").filter(Boolean));
  wurzel.addEventListener("click", klick);
  wurzel.addEventListener("keydown", taste);
  /* Esc verwirft wie „Abbrechen“, nur nicht mitten im Speichern */
  fenster.addEventListener("cancel", (ev) => { ev.preventDefault(); if (!speichert) { entwurf = null; zeichne(); } });

  try {
    const [checks, blatt, auth] = await Promise.all([
      fetch(document.body.dataset.checksUrl || "/checks.json").then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); }),
      fetch("/arbeitsblaetter.json").then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
      demo ? null : getCurrentAuthState(),
    ]);
    alleChecks = checks;
    blaetter = blatt;
    /* Nur Lernbereiche mit Checks zählen */
    lernbereiche = lernbereiche.filter((lb) => alleChecks.some((c) => c.Lernbereich === lb.slug));
    geteilt = liesGeteilt();

    if (demo) {
      fuelleDemo();
    } else if (auth?.user) {
      nutzer = auth.user;
      supabase = await getSupabaseClient();
      const name = formatAuthDisplayName(nutzer).split("@")[0].trim().split(/\s+/)[0] || "";
      stand.vorname = name === "Profil" ? "" : name;
      await Promise.all([ladeAuswahl(), ladeQuoten(), ladeStreak().catch(() => {})]);
    }
  } catch (fehler) {
    console.warn("MatheChecks: Meine Checks konnte nicht geladen werden.", fehler);
    inhalt.innerHTML = '<p class="mc-laden">Deine Checks konnten nicht geladen werden. Lade die Seite neu oder versuch es später noch einmal.</p>';
    return;
  }
  zeichne();
}

void start();
