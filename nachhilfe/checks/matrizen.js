// Check: Matrizenmultiplikation. Aufgabe: { A, B } (Namen aus M), Ergebnis: 2×2-Matrix.
const M = { E: [[1, 0], [0, 1]], D: [[2, 0], [0, 3]], S: [[1, 2], [2, 0]], G: [[1, 2], [3, 1]], H: [[2, 1], [0, 1]] };

const mal = (x, y) => x.map((z) => [0, 1].map((j) => z[0] * y[0][j] + z[1] * y[1][j]));
const kippe = (x) => [[x[0][0], x[1][0]], [x[0][1], x[1][1]]];
const REGELN = {
  richtig: (a, b) => mal(a, b),
  eintrag: (a, b) => a.map((z, i) => z.map((x, j) => x * b[i][j])),
  tausch: (a, b) => mal(b, a),
  zeilen: (a, b) => mal(a, kippe(b)),
  summe: (a, b) => a.map((z, i) => z.map((x, j) => x + b[i][j])),
  // neue falsche Regeln nach halbrichtigem Rat
  quadrat: (a) => mal(a, a),
  spalten: (a, b) => mal(kippe(a), b),
};
const rechne = (_, { A, B }, r) => REGELN[r](M[A], M[B]);
const gleich = (x, y) => JSON.stringify(x) === JSON.stringify(y);

// Matrix als HTML, damit sie auch in Knöpfen und in der Tabelle ohne Formelsatz steht
const matrix = (x) => `<span class="nh-matrix" role="img" aria-label="Matrix, erste Zeile ${x[0].join(" ")}, zweite Zeile ${x[1].join(" ")}">${x.flat().map((w) => `<span aria-hidden="true">${w}</span>`).join("")}</span>`;
const produkt = ({ A, B }) => `<span class="nh-fest">${matrix(M[A])} · ${matrix(M[B])}</span>`;

const texMatrix = (z) => `\\begin{pmatrix}${z.map((x) => x.join("&")).join("\\\\")}\\end{pmatrix}`;
function rechenweg(k, { A, B }, r) {
  const [a, b] = [M[A], M[B]];
  const paare = (z, s) => [0, 1].map((i) => [0, 1].map((j) => `${z(i)[0]}\\cdot ${s(j)[0]}+${z(i)[1]}\\cdot ${s(j)[1]}`));
  const [zeile, spalte] = [(m) => (i) => m[i], (m) => (j) => [m[0][j], m[1][j]]];
  const weg = {
    richtig: () => paare(zeile(a), spalte(b)),
    eintrag: () => a.map((z, i) => z.map((x, j) => `${x}\\cdot ${b[i][j]}`)),
    tausch: () => paare(zeile(b), spalte(a)),
    zeilen: () => paare(zeile(a), zeile(b)),
    quadrat: () => paare(zeile(a), spalte(a)),
    spalten: () => paare(spalte(a), spalte(b)),
  }[r]();
  return `<span class="nh-weg">$${texMatrix(weg)}$ $=${texMatrix(rechne(k, { A, B }, r))}$</span>`;
}

const alle = Object.keys(M).flatMap((A) => Object.keys(M).map((B) => ({ A, B })));
const diagonal = (n) => n === "E" || n === "D";
const optionen = Object.entries(M).map(([id, x]) => ({ id, html: matrix(x) }));
const NACHRECHNEN = { id: "nachrechnen", sag: () => "Du hast dich verrechnet. Rechne noch einmal in Ruhe nach.", mika: () => "Habe ich gemacht. Ich komme wieder auf dasselbe." };

export default {
  id: "matrizen",
  titel: "Matrizenmultiplikation",
  modulseiten: "/lernbereiche/lineare-algebra/matrizenrechnung/", nummer: 3,
  uebt: "das Multiplizieren von Matrizen",
  kontexte: { ohne: {} },
  start: () => ({ A: "D", B: "D" }),
  alle: () => alle,

  kontext: () => "",
  // Die Matrizen stehen schon in der Frage
  frageTitel: "Welche Matrizen soll Mika multiplizieren?",
  felder: () => [
    { art: "wahl", id: "A", wort: "A", zeige: true, optionen },
    { art: "wahl", id: "B", wort: "B", zeige: true, optionen },
  ],
  frage: (k, a) => `Was ist ${produkt(a)}?`,
  kurz: (k, a) => produkt(a),
  spalte: "Produkt",
  nochEine: "zwei ganz andere Matrizen",

  rechne, gleich, rechenweg,
  zeige: (k, wert) => matrix(wert),
  zeigeLang: (k, wert) => matrix(wert),

  arten: [
    ["zwei Matrizen, die beide keine Diagonalmatrizen sind", ({ A, B }) => !diagonal(A) && !diagonal(B)],
    ["zwei verschiedene Matrizen ohne die Einheitsmatrix", ({ A, B }) => A !== B && A !== "E" && B !== "E"],
    ["als rechte Matrix eine, die nicht symmetrisch ist", ({ B }) => B === "G" || B === "H"],
  ],
  vermutungen: {                                              // „summe“ kommt nie vor
    eintrag: "Du multiplizierst nur die Einträge, die an derselben Stelle stehen.",
    tausch: "Du vertauschst die Reihenfolge und rechnest <i>B</i> · <i>A</i>.",
    zeilen: "Du rechnest Zeile mal Zeile statt Zeile mal Spalte.",
    summe: "Du addierst die Matrizen, statt sie zu multiplizieren.",
  },
  // Für die KI: jede Regel in einem Satz und die Aufgabe als schlichter Text
  klartext: (k, { A, B }) => `Produkt A · B mit A = ${JSON.stringify(M[A])} und B = ${JSON.stringify(M[B])} (zeilenweise)`,
  regeln: {
    richtig: "für jeden Eintrag eine Zeile der linken Matrix A mit einer Spalte der rechten Matrix B paarweise multiplizieren und addieren",
    eintrag: "nur die Einträge multiplizieren, die in A und B an derselben Stelle stehen",
    tausch: "Zeilen von B mal Spalten von A, also B · A",
    zeilen: "Zeilen von A mal Zeilen von B",
    quadrat: "Zeilen von A mal Spalten von A, also ohne B",
    spalten: "Spalten von A mal Spalten von B",
  },
  falscheRegeln: ["eintrag", "tausch", "zeilen", "quadrat", "spalten"],
  fehler: ["eintrag", "tausch", "zeilen"],
  erklaerungen: {
    eintrag: [
      { id: "richtig", regel: "richtig", sag: () => "Nimm für jeden Eintrag eine Zeile von $A$ und eine Spalte von $B$, multipliziere paarweise und addiere.", mika: () => "Ach so, in jedem Eintrag steckt eine ganze Zeile und eine ganze Spalte." },
      { id: "falsch", regel: "zeilen", sag: () => "Du musst mit den ganzen Zeilen rechnen, nicht mit einzelnen Einträgen.", mika: () => "Okay, dann rechne ich ab jetzt Zeile von $A$ mal Zeile von $B$." },
      { id: "frage", sag: () => "Welche Zeile und welche Spalte gehören zum Eintrag oben rechts?", mika: () => "Die erste Zeile und die zweite Spalte. Aber was mache ich mit den beiden?" },
      NACHRECHNEN,
    ],
    tausch: [
      { id: "richtig", regel: "richtig", sag: () => "Die Reihenfolge zählt: Nimm die Zeilen der linken Matrix $A$ und die Spalten der rechten Matrix $B$.", mika: () => "Ach so, anders als bei Zahlen darf ich hier nicht tauschen." },
      { id: "falsch", regel: "quadrat", sag: () => "Du nimmst die falschen Zeilen. Nimm die von $A$.", mika: () => "Okay, die Zeilen von $A$. Die Spalten nehme ich wie bisher auch von $A$." },
      { id: "frage", sag: () => "Ist $A\\cdot B$ dasselbe wie $B\\cdot A$?", mika: () => "Bei Zahlen schon. Bei Matrizen etwa nicht? Und welche Zeilen und Spalten nehme ich dann?" },
      NACHRECHNEN,
    ],
    zeilen: [
      { id: "richtig", regel: "richtig", sag: () => "Nimm von $A$ die Zeilen, von $B$ aber die Spalten.", mika: () => "Ach so, links waagerecht und rechts senkrecht." },
      { id: "falsch", regel: "spalten", sag: () => "Du musst Spalten nehmen, keine Zeilen.", mika: () => "Okay, dann rechne ich ab jetzt Spalte mal Spalte." },
      { id: "frage", sag: () => "Welche Zeile und welche Spalte gehören zum Eintrag oben rechts?", mika: () => "Die erste Zeile und die zweite Spalte. Hm, aber aus welcher Matrix kommt was?" },
      NACHRECHNEN,
    ],
  },
};
