// Bau mir eins, Oberfläche des Prototyps (Aufbau und Regeln: bau-mir-eins/README.md; Inhalte: ketten/).
// Man baut ein Objekt, das alle Bedingungen erfüllt; jede Runde bringt eine neue. Manche sind unerfüllbar.
import gewinn from "./ketten/gewinn.js?v=1";
import krankheitstest from "./ketten/krankheitstest.js?v=1";

const KETTEN = [gewinn, krankheitstest];
const root = document.getElementById("bm");
const parameter = new URLSearchParams(location.search);      // ?kette=gewinn&runde=3&zahlen=2 zum Prüfen
const k = KETTEN.find((x) => x.id === parameter.get("kette"));
const $ = (wahl) => root.querySelector(wahl);
const ganz = (name, anzahl) => Math.min(Math.max(Number(parameter.get(name)) || 1, 1), anzahl) - 1;

let s = null;
// lage: bauen | grund (Warum geht es nicht?) | passt | gehtNicht (richtig erkannt) | gezeigt (Lösung angesehen)
const neuerStand = (zahlen, runde) => ({
  zahlen, runde, roh: k.leer,
  o: null, geprueft: false,          // zuletzt geprüfter Entwurf; geprueft: seitdem nicht verändert
  vorher: null,                      // passende Lösung der Runde davor
  versucht: false,                   // in dieser Runde schon geprüft
  lage: "bauen", meldung: "", bild: "",
  hilfe: false, zwischenGeschafft: false, widerlegt: new Set(),
});
const z = () => k.zahlen[s.zahlen];
const r = () => k.runden[s.runde];
const erfuelltAlles = (o) => r().gilt.every((b) => k.bedingungen[b].pruefe(o, z()));

/* ───────── Startseite ───────── */

function zeigeAuswahl() {
  root.innerHTML = `<header class="seitenkopf"><h1>Bau mir eins</h1>
      <p>Erfinde etwas, das alle Bedingungen erfüllt. Es gibt viele Lösungen, aber in jeder Runde kommt eine Bedingung dazu. Manchmal geht es auch gar nicht. Dann sagst du das und nennst den Grund.</p>
      <p>Dieses Lernformat ist neu und noch in Arbeit.</p></header>
    <ul class="bm-auswahl">${KETTEN.map((x) => `<li><a class="bm-option" href="?kette=${x.id}"><b>${x.titel}</b><small>${x.thema}</small></a></li>`).join("")}</ul>`;
}

/* ───────── Karte ───────── */

function baueSeite() {
  root.innerHTML = `<header class="seitenkopf"><h1>Bau mir eins</h1></header>
    <article class="check-card bm-karte">
      <header class="check-card__header"><b class="bm-titel">${k.titel}</b><span class="check-card__header-actions" data-runde></span></header>
      <div class="bm-spalten">
        <div class="bm-auftrag"><p>${k.auftrag()}</p></div>
        <section class="bm-bedingungen" aria-label="Bedingungen" data-bedingungen></section>
        <section class="bm-arbeit" aria-label="Dein Entwurf"><div data-felder></div><div class="bm-aktion" data-aktion></div></section>
        <section class="bm-bild" aria-label="Bild" data-bild></section>
      </div>
    </article>`;
}

function zeichneBedingungen() {
  const davor = s.runde ? k.runden[s.runde - 1].gilt : [];
  const neu = r().gilt.filter((b) => s.runde && !davor.includes(b));
  const weg = s.versucht ? [] : davor.filter((b) => !r().gilt.includes(b));   // nur bis zum ersten Prüfen
  const punkt = (b) => {
    const { text, pruefe, beiDir } = k.bedingungen[b];
    const stand = s.geprueft ? (pruefe(s.o, z()) ? "ok" : "falsch") : "offen";
    const zeichen = { ok: ["fa-check", "erfüllt"], falsch: ["fa-xmark", "nicht erfüllt"], offen: ["fa-minus", "noch nicht geprüft"] }[stand];
    return `<li class="bm-punkt-${stand}"><i class="fa-solid ${zeichen[0]}" role="img" aria-label="${zeichen[1]}"></i><div>${text(z())}${neu.includes(b) ? ' <span class="bm-neu">neu</span>' : ""}${s.geprueft ? `<small>Bei dir: ${beiDir(s.o, z())}</small>` : ""}</div></li>`;
  };
  $("[data-runde]").textContent = `Runde ${s.runde + 1} von ${k.runden.length}`;
  $("[data-bedingungen]").innerHTML = `<h2>Bedingungen</h2><ul>${r().gilt.map(punkt).join("")}${weg.map((b) => `<li class="bm-weg"><i class="fa-solid fa-minus" aria-hidden="true"></i><div><s>${k.bedingungen[b].text(z())}</s><small>Gilt nicht mehr.</small></div></li>`).join("")}</ul>`;
}

function zeichneBild() {
  $("[data-bild]").innerHTML = s.bild || (s.o ? k.bild(s.o, z(), s.vorher && s.vorher !== s.o ? s.vorher : null) : '<p class="bm-leer">Nach dem Prüfen siehst du hier deinen Entwurf.</p>');
}

const knopf = (tun, text, haupt) => `<button type="button" class="knopf${haupt ? " knopf--haupt" : ""}" data-tun="${tun}">${text}</button>`;

function zeichneAktion() {
  const meldung = s.meldung ? `<p class="bm-meldung" role="status">${s.meldung}</p>` : "";
  const letzte = s.runde === k.runden.length - 1;
  let html = "";
  if (s.lage === "bauen") {
    const schritt = s.hilfe ? `<p class="bm-zwischen"><b>Zwischenschritt${s.zwischenGeschafft ? " geschafft" : ""}:</b> ${r().zwischen.text(z())}</p>` : "";
    html = `${meldung}${schritt}<div class="bm-knoepfe">${knopf("pruefen", "Prüfen", true)}${knopf("gehtNicht", "Geht nicht")}${s.hilfe ? knopf("zeigen", "Auflösen") : knopf("hilfe", "Ich komme nicht weiter")}</div>`;
  } else if (s.lage === "grund") {
    const offen = r().gruende.some((_, i) => !s.widerlegt.has(i));
    html = `${offen ? '<p class="bm-frage">Warum geht es nicht?</p>' : ""}<div class="bm-gruende">${r().gruende.map((g, i) => `<button type="button" class="bm-option" data-grund="${i}"${s.widerlegt.has(i) ? " disabled" : ""}>${g.text(z())}</button>`).join("")}</div>${meldung}<div class="bm-knoepfe">${knopf("bauen", "Doch weiterbauen", !offen)}</div>`;
  } else if (s.lage === "gezeigt" && !r().unmoeglich) {
    html = `${meldung}<div class="bm-knoepfe">${knopf("andereZahlen", "Selbst bauen, mit anderen Zahlen", true)}</div>`;
  } else if (!letzte) {
    html = `${meldung}<div class="bm-knoepfe">${knopf("weiter", "Nächste Bedingung", true)}</div>`;
  } else {
    const naechste = KETTEN[(KETTEN.indexOf(k) + 1) % KETTEN.length];
    html = `${meldung}<p>Das war die letzte Runde.</p><div class="bm-knoepfe"><a class="knopf knopf--haupt" href="?kette=${naechste.id}">Weiter mit: ${naechste.titel}</a>${knopf("vonVorn", "Noch einmal, mit anderen Zahlen")}<a class="knopf" href="${k.modulseiten}training.html#check-${k.check}">Zum Training</a></div>`;
  }
  $("[data-aktion]").innerHTML = html;
}

function zeichneFelder() {
  $("[data-felder]").innerHTML = k.felder(s.roh);
  k.rechneMit?.(root, s.roh);
  sperre();
}
// Eingaben nur, solange gebaut wird
const sperre = () => root.querySelectorAll("[data-feld], [data-taste]").forEach((f) => { f.disabled = s.lage !== "bauen"; });

function zeichne() {
  zeichneBedingungen();
  zeichneBild();
  zeichneAktion();
  sperre();
}

// Nach dem Prüfen sollen die Haken zu sehen sein, nach einem Grund die Antwort
function zeigeOben(wahl) {
  const e = $(wahl), oben = e.getBoundingClientRect().top;
  if (oben < 60 || oben > innerHeight * 0.7) e.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

/* ───────── Ablauf ───────── */

// Nimmt den Entwurf auf; liefert false, wenn er sich nicht lesen lässt
function pruefe() {
  s.roh = k.rohAus(root);
  const { o, fehler } = k.lies(s.roh);
  s.meldung = fehler ?? "";
  s.bild = "";
  if (fehler) { s.geprueft = false; return zeichne(); }
  s.o = o;
  s.geprueft = s.versucht = true;
  if (s.hilfe) s.zwischenGeschafft ||= r().zwischen.pruefe(o, z(), s.vorher);
  if (erfuelltAlles(o)) { s.lage = "passt"; s.meldung = "<b>Passt.</b>"; }
  document.activeElement?.blur?.();
  zeichne();
  zeigeOben("[data-bedingungen]");
}

function starte(zahlen, runde) {
  s = neuerStand(zahlen, runde);
  zeichneFelder();
  zeichne();
}

const TUN = {
  pruefen: pruefe,
  hilfe() {
    s.hilfe = true;
    s.meldung = "";
    zeichne();
  },
  gehtNicht() {
    s.lage = "grund";
    s.meldung = s.bild = "";
    zeichne();
  },
  bauen() {
    s.lage = "bauen";
    s.meldung = s.bild = "";
    zeichne();
    $("[data-feld]").focus({ preventScroll: true });
  },
  zeigen() {
    s.lage = "gezeigt";
    if (r().unmoeglich) {
      s.meldung = r().unmoeglich.text(z());
      s.bild = r().unmoeglich.bild(z());
      s.geprueft = false;
    } else {
      s.roh = r().loesung(z());
      s.o = k.lies(s.roh).o;
      s.geprueft = true;
      s.bild = "";
      s.meldung = "So geht es zum Beispiel.";
      zeichneFelder();
    }
    zeichne();
    zeigeOben("[data-bedingungen]");
  },
  andereZahlen: () => { starte((s.zahlen + 1) % k.zahlen.length, s.runde); zeigeOben("[data-bedingungen]"); },
  vonVorn: () => { starte((s.zahlen + 1) % k.zahlen.length, 0); zeigeOben("[data-bedingungen]"); },
  // Der Entwurf bleibt stehen und wird gleich an der neuen Bedingung gemessen
  weiter() {
    const passend = s.lage === "passt" ? s.o : s.vorher;
    Object.assign(s, { ...neuerStand(s.zahlen, s.runde + 1), roh: s.roh, o: passend, vorher: passend });
    if (passend && !gleicherEntwurf(passend)) { s.roh = k.leer; s.o = null; }
    if (s.o) {
      s.geprueft = true;
      if (erfuelltAlles(s.o)) { s.lage = "passt"; s.meldung = `<b>Passt.</b> ${k.ding} erfüllt das schon.`; }
    }
    zeichneFelder();
    zeichne();
    zeigeOben("[data-bedingungen]");
  },
};
const gleicherEntwurf = (o) => JSON.stringify(k.lies(s.roh).o) === JSON.stringify(o);

function waehleGrund(i) {
  const g = r().gruende[i];
  s.meldung = g.antwort(z(), s.vorher);
  s.bild = g.bild?.(z()) ?? "";
  if (g.wahr) { s.lage = "gehtNicht"; s.bild = r().unmoeglich.bild(z()); s.geprueft = false; } else s.widerlegt.add(i);
  zeichne();
  zeigeOben(".bm-meldung");
}

function fuegeEin(zeichen) {
  const f = $("[data-feld]");
  f.focus({ preventScroll: true });
  f.setRangeText(zeichen, f.selectionStart, f.selectionEnd, "end");
  f.dispatchEvent(new Event("input", { bubbles: true }));
}

root.addEventListener("pointerdown", (e) => { if (e.target.closest("[data-taste]")) e.preventDefault(); });   // die Tastatur bleibt offen
root.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  if (b.dataset.taste) fuegeEin(b.dataset.taste);
  else if (b.dataset.grund) waehleGrund(Number(b.dataset.grund));
  else if (b.dataset.tun) TUN[b.dataset.tun]();
});
root.addEventListener("input", () => {
  s.roh = k.rohAus(root);
  k.rechneMit?.(root, s.roh);
  if (s.geprueft) { s.geprueft = false; zeichneBedingungen(); }
});
root.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches("[data-feld]")) { e.preventDefault(); pruefe(); }
});

if (k) {
  baueSeite();
  starte(ganz("zahlen", k.zahlen.length), ganz("runde", k.runden.length));
} else zeigeAuswahl();
