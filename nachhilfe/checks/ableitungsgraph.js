// Check: Aus dem Graphen von f' folgern. Aufgabe: { g, was }, Ergebnis: Liste [{ x, art }], art: H, T oder W.
// nullstellen.vz: Vorzeichen von f' links und rechts; extrema: Hoch- und Tiefpunkte des Graphen von f'.
// Beides wird in pruefe_logik.js aus f nachgerechnet.
export const GRAPHEN = {
  1: { f: (x) => 0.5 * (x - 1) * (x - 5), nullstellen: [{ x: 1, vz: "+-" }, { x: 5, vz: "-+" }], extrema: [{ x: 3, art: "T" }] },
  2: { f: (x) => -0.5 * (x - 1) * (x - 5), nullstellen: [{ x: 1, vz: "-+" }, { x: 5, vz: "+-" }], extrema: [{ x: 3, art: "H" }] },
  3: { f: (x) => 0.5 * (x - 3) ** 2, nullstellen: [{ x: 3, vz: "++" }], extrema: [{ x: 3, art: "T" }] },
  4: { f: (x) => 0.5 * (x - 1) ** 2 * (x - 4), nullstellen: [{ x: 1, vz: "--" }, { x: 4, vz: "-+" }], extrema: [{ x: 1, art: "H" }, { x: 3, art: "T" }] },
  5: { f: (x) => 3 - x, nullstellen: [{ x: 3, vz: "+-" }], extrema: [] },
  6: { f: (x) => 0.5 * (x - 3) ** 2 + 1, nullstellen: [], extrema: [{ x: 3, art: "T" }] },
};
const WAS = { extrem: "Extremstellen", wende: "Wendestellen" };
const PUNKT = { H: "Hochpunkt", T: "Tiefpunkt" };

const wechsel = (n) => n.vz === "+-" || n.vz === "-+";
const richtigeArt = { "+-": "H", "-+": "T" };
const EXTREM = {
  richtig: (g) => g.nullstellen.filter(wechsel).map((n) => ({ x: n.x, art: richtigeArt[n.vz] })),
  lesen: (g) => g.extrema,
  alle: (g) => g.nullstellen.map((n) => ({ x: n.x, art: { ...richtigeArt, "++": "T", "--": "H" }[n.vz] })),
  vertauscht: (g) => g.nullstellen.filter(wechsel).map((n) => ({ x: n.x, art: n.vz === "+-" ? "T" : "H" })),
  // neue falsche Regel nach halbrichtigem Rat
  nurhoch: (g) => g.nullstellen.filter(wechsel).map((n) => ({ x: n.x, art: "H" })),
};
EXTREM.wendenull = EXTREM.richtig;                            // nur als Vermutung: Nullstellen von f' als Wendestellen
const rechne = (_, { g, was }, r) => {
  const graph = GRAPHEN[g];
  if (was === "extrem") return EXTREM[r](graph);
  return (r === "wendenull" ? graph.nullstellen : graph.extrema).map(({ x }) => ({ x, art: "W" }));
};
const gleich = (x, y) => JSON.stringify(x) === JSON.stringify(y);

const und = (liste) => liste.join(" und ");
const zeige = (_, liste) => (liste.length ? liste.map(({ x, art }) => `<span class="nh-fest">${art} bei ${x}</span>`).join(", ") : "keine");


function rechenweg(k, { g, was }, r) {
  const graph = GRAPHEN[g];
  const bei = (x) => `Bei $x=${x}$`;
  if (was === "wende") return graph.extrema.length
    ? graph.extrema.map(({ x, art }) => `${bei(x)} hat der Graph von $f'$ einen ${PUNKT[art]}, also hat $f$ dort eine Wendestelle.`).join(" ")
    : "Der Graph von $f'$ hat keinen Hoch- oder Tiefpunkt, also hat $f$ keine Wendestelle.";
  if (r === "lesen") return graph.extrema.length
    ? graph.extrema.map(({ x, art }) => `${bei(x)} hat der Graph einen ${PUNKT[art]}, also hat $f$ dort einen ${PUNKT[art]}.`).join(" ")
    : "Der Graph hat keinen Hoch- oder Tiefpunkt, also hat $f$ keine Extremstelle.";
  if (!graph.nullstellen.length) return "$f'$ hat keine Nullstelle, also hat $f$ keine Extremstelle.";
  const ergebnis = EXTREM[r](graph);
  return graph.nullstellen.map((n) => {
    const e = ergebnis.find((z) => z.x === n.x);
    if (wechsel(n)) return `${bei(n.x)} wechselt $f'$ von ${n.vz[0].replace("-", "−")} nach ${n.vz[1].replace("-", "−")}, also hat $f$ dort einen ${PUNKT[e.art]}.`;
    return e ? `${bei(n.x)} ist $f'$ null, also hat $f$ dort eine Extremstelle, und zwar einen ${PUNKT[e.art]}.` : `${bei(n.x)} ist $f'$ null, wechselt aber das Vorzeichen nicht. Dort liegt keine Extremstelle.`;
  }).join(" ");
}

const [XMAX, YMAX] = [6, 4];
function pfad(f, x, y) {
  let d = "", drin = false;
  for (let i = 0; i <= 240; i++) {
    const t = (i / 240) * XMAX, w = f(t);
    if (Math.abs(w) > YMAX) { drin = false; continue; }
    d += `${drin ? "L" : "M"}${x(t).toFixed(1)} ${y(w).toFixed(1)}`;
    drin = true;
  }
  return d;
}
function bild(k, { g }) {
  const [B, H, R] = [440, 290, 18];
  const x = (t) => R + (t / XMAX) * (B - 2 * R);
  const y = (w) => H / 2 - (w / YMAX) * (H / 2 - R);
  const netz = Array.from({ length: XMAX + 1 }, (_, t) => `<line class="nh-netz" x1="${x(t)}" x2="${x(t)}" y1="${R}" y2="${H - R}"/>`).join("")
    + Array.from({ length: 2 * YMAX + 1 }, (_, i) => i - YMAX).map((w) => `<line class="${w ? "nh-netz" : "nh-achse"}" x1="${R}" x2="${B - R}" y1="${y(w)}" y2="${y(w)}"/>`).join("");
  const zahlen = Array.from({ length: XMAX }, (_, i) => `<text x="${x(i + 1) + 4}" y="${y(0) + 15}">${i + 1}</text>`).join("");
  return `<svg class="nh-graph" viewBox="0 0 ${B} ${H}" role="img" aria-label="Graph ${g} der Ableitung f Strich">${netz}<line class="nh-achse" x1="${x(0)}" x2="${x(0)}" y1="${R}" y2="${H - R}"/>
    ${zahlen}<path class="nh-kurve" d="${pfad(GRAPHEN[g].f, x, y)}"/><text x="${B - R}" y="12" text-anchor="end">Graph von f′</text></svg>`;
}
const klein = (g) => `<svg class="nh-mini" viewBox="0 0 48 36" role="img" aria-label="Graph ${g}"><line class="nh-achse" x1="0" x2="48" y1="18" y2="18"/><path class="nh-kurve" d="${pfad(GRAPHEN[g].f, (t) => (t / XMAX) * 48, (w) => 18 - (w / YMAX) * 17)}"/></svg>`;

const alle = Object.keys(GRAPHEN).flatMap((g) => Object.keys(WAS).map((was) => ({ g, was })));
const NACHSEHEN = { id: "nachrechnen", sag: () => "Du hast dich verguckt. Schau noch einmal genau hin.", mika: () => "Habe ich gemacht. Ich lese wieder dasselbe ab." };

export default {
  id: "ableitungsgraph",
  titel: "Aus f′ folgern",
  modulseiten: "/lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/", nummer: 5,
  uebt: "das Ablesen am Graphen von $f'$",
  kontexte: { ohne: {} },
  start: () => ({ g: "1", was: "wende" }),
  alle: () => alle,

  kontext: () => "Das ist der Graph der <b>Ableitung</b> $f'$.",
  bild,
  bildOrt: "aufgabe",
  frageTitel: "Was soll Mika bestimmen?",
  felder: () => [
    { art: "wahl", id: "was", wort: "Gesucht", optionen: Object.entries(WAS).map(([id, html]) => ({ id, html })) },
    { art: "wahl", id: "g", wort: "Graph", optionen: Object.keys(GRAPHEN).map((g) => ({ id: g, html: klein(g), name: `Graph ${g}` })) },
  ],
  frage: (k, { g, was }) => `Welche ${WAS[was]} hat <span class="nh-fest"><i>f</i>?</span>`,
  kurz: (k, { g, was }) => `${klein(g)} ${WAS[was]}`,
  spalte: "Gefragt",
  umbruch: true,
  legende: "H: Hochpunkt, T: Tiefpunkt, W: Wendestelle",
  nochEine: "einen anderen Graphen oder die andere Frage",

  rechne, gleich, rechenweg, zeige,
  zeigeLang: (k, liste, { was }) => {
    if (!liste.length) return `keine ${was === "wende" ? "Wendestelle" : "Extremstelle"}`;
    return und(liste.map(({ x, art }) => `${art === "W" ? "eine Wendestelle" : `einen ${PUNKT[art]}`} bei x = ${x}`));
  },

  arten: [
    ["die Extremstellen bei einem Graphen, der die x-Achse schneidet", ({ g, was }) => was === "extrem" && GRAPHEN[g].nullstellen.some(wechsel)],
    ["die Extremstellen bei einem Graphen, der die x-Achse nur berührt", ({ g, was }) => was === "extrem" && GRAPHEN[g].nullstellen.some((n) => !wechsel(n))],
  ],
  vermutungen: {                                              // „wendenull“ kommt nie vor
    lesen: "Du liest den Graphen, als wäre er der Graph von $f$.",
    alle: "Du hältst jede Nullstelle von $f'$ für eine Extremstelle, auch ohne Vorzeichenwechsel.",
    vertauscht: "Du verwechselst beim Vorzeichenwechsel Hoch- und Tiefpunkt.",
    wendenull: "Du hältst die Nullstellen von $f'$ für Wendestellen.",
  },
  // Für die KI: jede Regel in einem Satz und die Aufgabe als schlichter Text
  klartext: (k, { g, was }) => {
    const { nullstellen: n, extrema: e } = GRAPHEN[g];
    const nullen = n.map(({ x, vz }) => `x = ${x} (links ${vz[0]}, rechts ${vz[1]})`).join(", ") || "keine";
    return `${WAS[was]} von f aus dem Graphen der Ableitung f' bestimmen. Nullstellen von f': ${nullen}. Hoch- und Tiefpunkte des Graphen von f': ${e.map(({ x, art }) => `${PUNKT[art]} bei x = ${x}`).join(", ") || "keine"}`;
  },
  regeln: {
    richtig: "Extremstellen von f nur an Nullstellen von f' mit Vorzeichenwechsel, von + nach − Hochpunkt, von − nach + Tiefpunkt",
    lesen: "Hoch- und Tiefpunkte des gezeigten Graphen von f' als Hoch- und Tiefpunkte von f nehmen",
    alle: "jede Nullstelle von f' ist eine Extremstelle von f, auch ohne Vorzeichenwechsel",
    vertauscht: "Nullstellen von f' mit Vorzeichenwechsel, aber von + nach − Tiefpunkt und von − nach + Hochpunkt",
    nurhoch: "jede Nullstelle von f' mit Vorzeichenwechsel ist ein Hochpunkt",
  },
  falscheRegeln: ["lesen", "alle", "vertauscht", "nurhoch"],
  fehler: ["lesen", "alle", "vertauscht"],
  erklaerungen: {
    lesen: [
      { id: "richtig", regel: "richtig", sag: () => "Der Graph zeigt die Steigung von $f$. Extremstellen hat $f$ dort, wo $f'$ null ist und das Vorzeichen wechselt.", mika: () => "Ach so, die Höhe im Bild ist die Steigung von $f$. Von + nach − heißt erst steigen, dann fallen, also Hochpunkt." },
      { id: "falsch", regel: "alle", sag: () => "Für die Extremstellen musst du die Nullstellen von $f'$ nehmen.", mika: () => "Okay, dann ist ab jetzt jede Nullstelle von $f'$ eine Extremstelle." },
      { id: "frage", sag: () => "Zeigt der Graph $f$ oder $f'$?", mika: () => "Er zeigt $f'$. Aber woran sehe ich dann, wo $f$ einen Hochpunkt hat?" },
      NACHSEHEN,
    ],
    alle: [
      { id: "richtig", regel: "richtig", sag: () => "Es zählen nur die Nullstellen, an denen $f'$ das Vorzeichen wechselt. Sonst steigt oder fällt $f$ danach einfach weiter.", mika: () => "Ach so, berühren reicht nicht. Der Graph muss durch die x-Achse gehen." },
      { id: "falsch", regel: "lesen", sag: () => "Die Nullstellen reichen nicht. Schau auf die Hoch- und Tiefpunkte im Bild.", mika: () => "Okay, dann nehme ich ab jetzt die Hoch- und Tiefpunkte im Bild." },
      { id: "frage", sag: () => "Was macht $f$ links und rechts von so einer Stelle: steigen oder fallen?", mika: () => "Das müsste ich am Vorzeichen von $f'$ sehen. Aber was hat das mit der Extremstelle zu tun?" },
      NACHSEHEN,
    ],
    vertauscht: [
      { id: "richtig", regel: "richtig", sag: () => "Wo $f'$ positiv ist, steigt $f$, wo $f'$ negativ ist, fällt $f$. Von + nach − ist also ein Hochpunkt, von − nach + ein Tiefpunkt.", mika: () => "Ach so, erst hoch und dann runter, das ist ein Gipfel. Und umgekehrt ein Tal." },
      { id: "falsch", regel: "nurhoch", sag: () => "Beim Vorzeichenwechsel liegt ein Hochpunkt, kein Tiefpunkt.", mika: () => "Okay, Vorzeichenwechsel heißt ab jetzt immer Hochpunkt." },
      { id: "frage", sag: () => "Was macht $f$, solange $f'$ positiv ist?", mika: () => "Dann steigt $f$. Aber wie hilft mir das bei Hoch- und Tiefpunkt?" },
      NACHSEHEN,
    ],
  },
};
