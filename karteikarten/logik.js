// Karteikarten, Regeln ohne Oberfläche (Aufbau: karteikarten/README.md).
// Wiederholt wird der Check, nicht die Karte: Jeder Check hat einen Stand (level) und einen Tag, an dem er wieder dran ist.
// Mit jeder geschafften Runde wechselt die Art der Karten: Wissen, Anwenden, Fehler finden, danach gemischt.

export const ARTEN = { wissen: "Wissen", anwenden: "Anwenden", fehler: "Fehler finden" };
const FOLGE = ["wissen", "anwenden", "fehler"];
export const SITZT = 3;                          // ab diesem Level sind alle drei Arten einmal geschafft
const ABSTAND = [0, 1, 3, 7, 14, 30];            // Tage bis zur nächsten Runde, wenn das Level erreicht ist
const RUNDE = 20;                                // Karten je Runde
const MAX_CHECKS = 10;                           // Checks je Runde (mindestens zwei Karten je Check)
const MAX_JE_CHECK = 4;                          // bei wenigen Checks wird die Runde kürzer
const GESCHAFFT = 0.8;                           // Anteil gewusster Karten; bis vier Karten heißt das: alle
const ZURUECK_NACH = 3;                          // nicht gewusst: Karte kommt nach so vielen anderen wieder
const MAX_WIEDER = 2;

// Fragen, die ohne ihre Antwortauswahl nicht funktionieren. Vorläufig am Wortlaut erkannt; später Feld "karte": false.
const NUR_MIT_AUSWAHL = /aussage|welche[rs]? der |für welche (ziel)?funktion|kommt .* in frage|\btrifft\b.*zu|ist (richtig|falsch)\?|\bstimmt\?/i;

export const brauchtAuswahl = (frage) => NUR_MIT_AUSWAHL.test(frage);

const zufall = (n) => Math.floor(Math.random() * n);

export function mische(liste) {
  const a = liste.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = zufall(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ───────── Karten eines Checks ───────── */

// Kartenvorrat: je Art eine Liste { key, bau }, bau() liefert { art, vorne, hinten } mit frischen Zahlen.
export function vorrat(check, fragen, behauptungen) {
  const wissen = (check.Tipps || []).filter((t) => t.frage && t.response).map((t, i) => ({
    key: `r${i}`,
    bau: () => ({ art: "wissen", vorne: { frage: t.frage }, hinten: { antwort: t.response } }),
  }));

  const test = fragen.map((f, i) => ({ f, i })).filter(({ f }) => f.kurz !== false && !brauchtAuswahl(f.frage));
  const testkarte = (art) => ({ f, i }) => ({
    key: `t${i}`,
    bau: () => {
      const q = fassung(f);
      return { art, vorne: { frage: q.frage }, hinten: { antwort: q.antworten[0], falsch: q.antworten[1], fehler: q.fehler?.[0] || "" } };
    },
  });
  // Rechenfragen haben Zahlenfassungen. Gibt es davon kaum welche, trägt „Anwenden“ alle Testfragen.
  const mitZahlen = test.filter(({ f }) => f.varianten?.length);
  const genug = mitZahlen.length >= 3;
  const anwenden = (genug ? mitZahlen : test).map(testkarte("anwenden"));
  if (genug) wissen.push(...test.filter(({ f }) => !f.varianten?.length).map(testkarte("wissen")));

  const fehler = behauptungen.map((b, i) => ({
    key: `b${i}`,
    bau: () => ({ art: "fehler", vorne: { behauptung: b.behauptung }, hinten: { erklaerung: b.erklaerung } }),
  }));
  fehler.push(...test.filter(({ f }) => f.fehler?.[0]).map(({ f, i }) => ({
    key: `f${i}`,
    bau: () => {
      const q = fassung(f);
      return { art: "fehler", vorne: { frage: q.frage, falsch: q.antworten[1] }, hinten: { antwort: q.antworten[0], fehler: q.fehler[0] } };
    },
  })));
  return { wissen, anwenden, fehler };
}

// Eine Zahlenfassung der Testfrage (Vorlage und Wertezeilen: test/README.md)
function fassung(f) {
  if (!f.vorlage || !f.varianten?.length) return f;
  const zeile = f.varianten[zufall(f.varianten.length)];
  const fuelle = (s) => s.replace(/\[\[(\w+)\]\]/g, (_, name) => zeile[name] ?? "");
  return {
    frage: fuelle(f.vorlage.frage),
    antworten: f.vorlage.antworten.map(fuelle),
    fehler: Array.isArray(f.vorlage.fehler) ? f.vorlage.fehler.map(fuelle) : f.fehler,
  };
}

/* ───────── Stand eines Checks ───────── */

export const neu = () => ({ level: 0, faellig: null, runden: [], gesehen: {} });

export function lage(stand, heute) {
  if (!stand || stand.faellig === null) return { art: "neu", tage: 0 };
  const tage = stand.faellig - heute;
  return tage <= 0 ? { art: "dran", tage: 0 } : { art: "spaeter", tage };
}

export const kartenart = (level, nr = 0) => (level < SITZT ? FOLGE[level] : FOLGE[nr % FOLGE.length]);

/* ───────── Runde ───────── */

// Zuerst Fälliges (am längsten überfällig zuerst), dann Neues in der Reihenfolge der Checks.
// vorab: Es ist nichts dran, geübt wird trotzdem; die Runde ändert dann keinen Stand.
export function rundenChecks(ids, staende, heute) {
  const mit = ids.map((id) => ({ id, ...lage(staende[id], heute) }));
  const dran = mit.filter((e) => e.art === "dran").sort((a, b) => staende[a.id].faellig - staende[b.id].faellig);
  const offen = [...dran, ...mit.filter((e) => e.art === "neu")];
  const vorab = !offen.length;
  const wahl = vorab ? mit.sort((a, b) => a.tage - b.tage) : offen;
  return { ids: wahl.slice(0, MAX_CHECKS).map((e) => e.id), offen: offen.length, vorab };
}

export const rundenLaenge = (anzahlChecks) => Math.min(RUNDE, MAX_JE_CHECK * anzahlChecks);

// Karten reihum über die Checks, je Durchgang neu gemischt; derselbe Check nie zweimal direkt hintereinander
// (außer es gibt nur einen). Je Check zuerst die Karten, die am seltensten zu sehen waren.
export function baueRunde(ids, staende, vorraete) {
  const laenge = rundenLaenge(ids.length);
  const gezogen = Object.fromEntries(ids.map((id) => [id, new Set()]));
  const nr = Object.fromEntries(ids.map((id) => [id, 0]));
  const karten = [];
  let letzter = null;
  while (karten.length < laenge) {
    const durchgang = mische(ids);
    if (durchgang.length > 1 && durchgang[0] === letzter) durchgang.push(durchgang.shift());
    let gelegt = 0;
    for (const id of durchgang) {
      if (karten.length >= laenge) break;
      const stand = staende[id] || neu();
      const karte = zieh(vorraete[id], kartenart(stand.level, nr[id]), stand.gesehen, gezogen[id]);
      if (!karte) continue;
      nr[id]++;
      gelegt++;
      karten.push({ id, wieder: 0, vorrat: karte, ...karte.bau(), key: karte.key });
      letzter = id;
    }
    if (!gelegt) break;
  }
  return karten;
}

function zieh(vorrat, art, gesehen, gezogen) {
  const oft = (k) => gesehen[k.key] || 0;
  for (const a of [art, ...FOLGE.filter((x) => x !== art)]) {
    const frei = mische(vorrat[a].filter((k) => !gezogen.has(k.key))).sort((x, y) => oft(x) - oft(y));
    if (frei.length) {
      gezogen.add(frei[0].key);
      return frei[0];
    }
  }
  return null;
}

// Nicht gewusst: Die Karte kommt in derselben Runde wieder, Rechenfragen mit anderen Zahlen.
export function legeZurueck(stapel, karte) {
  if (karte.wieder >= MAX_WIEDER) return false;
  const neueKarte = { ...karte, ...karte.vorrat.bau(), wieder: karte.wieder + 1 };
  stapel.splice(Math.min(ZURUECK_NACH, stapel.length), 0, neueKarte);
  return true;
}

// erste: [{ id, key, art, gewusst }], nur die ersten Versuche. Ändert staende und liefert je Check das Ergebnis.
export function werteAus(erste, staende, heute, vorab = false) {
  return [...new Set(erste.map((e) => e.id))].map((id) => {
    const eigene = erste.filter((e) => e.id === id);
    const stand = staende[id] || (staende[id] = neu());
    const richtig = eigene.filter((e) => e.gewusst).length;
    const vorher = stand.level;
    for (const e of eigene) stand.gesehen[e.key] = (stand.gesehen[e.key] || 0) + 1;
    stand.runden = [...stand.runden, [richtig, eigene.length]].slice(-3);
    if (!vorab) {
      const geschafft = richtig / eigene.length >= GESCHAFFT;
      stand.level = geschafft ? Math.min(ABSTAND.length - 1, vorher + 1) : Math.max(0, vorher - 1);
      stand.faellig = heute + (geschafft ? ABSTAND[stand.level] : 1);
    }
    return { id, richtig, gesamt: eigene.length, vorher, nachher: stand.level, faellig: stand.faellig, verpasst: eigene.filter((e) => !e.gewusst).map((e) => e.art) };
  });
}

// Der Check, bei dem in den letzten (höchstens drei) Runden am meisten fehlte und in dieser auch; null, wenn alles saß.
export function schwaechster(ergebnisse, staende) {
  const fehlt = (id) => staende[id].runden.reduce((s, [r, g]) => s + g - r, 0);
  const kandidaten = ergebnisse.filter((e) => e.verpasst.length).sort((a, b) => fehlt(b.id) - fehlt(a.id));
  if (!kandidaten.length) return null;
  const e = kandidaten[0];
  const haeufig = FOLGE.map((art) => [art, e.verpasst.filter((a) => a === art).length]).sort((a, b) => b[1] - a[1])[0][0];
  return { id: e.id, art: haeufig, mal: fehlt(e.id), runden: staende[e.id].runden.length };
}
