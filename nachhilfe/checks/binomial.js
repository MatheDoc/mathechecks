// Check: Intervallwahrscheinlichkeiten der Binomialverteilung mit dem Taschenrechner, Bcd(a;b;n;p) = P(a ≤ X ≤ b).
// Aufgabe: { wort, k }, Ergebnis: Wahrscheinlichkeit.
import { gleich, tex, text } from "../zahlen.js?v=1";

const WORTE = { hoechstens: "höchstens", mindestens: "mindestens", weniger: "weniger als", mehr: "mehr als" };
const STELLEN = 4;

const einzeln = (n, p, i) => {
  let c = 1;
  for (let j = 1; j <= i; j++) c = (c * (n - i + j)) / j;
  return c * p ** i * (1 - p) ** (n - i);
};
const von = (n, p, a, b) => { let s = 0; for (let i = a; i <= b; i++) s += einzeln(n, p, i); return s; };

// Je Regel und Formulierung: Mikas Eingabe [a, b, von 1 abziehen?]
const ANSATZ = {
  richtig: { hoechstens: (k) => [0, k], weniger: (k) => [0, k - 1], mindestens: (k, n) => [k, n], mehr: (k, n) => [k + 1, n] },
  einschluss: { hoechstens: (k) => [0, k], weniger: (k) => [0, k], mindestens: (k, n) => [k, n], mehr: (k, n) => [k, n] },
  abeins: { hoechstens: (k) => [1, k], weniger: (k) => [1, k - 1], mindestens: (k, n) => [k, n], mehr: (k, n) => [k + 1, n] },
  vonunten: { hoechstens: (k) => [0, k], weniger: (k) => [0, k - 1], mindestens: (k) => [0, k], mehr: (k) => [0, k] },
  // neue falsche Regeln nach halbrichtigem Rat
  ohnek: { hoechstens: (k) => [0, k - 1], weniger: (k) => [0, k - 1], mindestens: (k, n) => [k + 1, n], mehr: (k, n) => [k + 1, n] },
  immernull: { hoechstens: (k) => [0, k], weniger: (k) => [0, k - 1], mindestens: (k, n) => [0, n], mehr: (k, n) => [0, n] },
  gegengrenze: { hoechstens: (k) => [0, k], weniger: (k) => [0, k - 1], mindestens: (k) => [0, k, true], mehr: (k) => [0, k, true] },
  immereins: { hoechstens: (k) => [0, k, true], weniger: (k) => [0, k - 1, true], mindestens: (k) => [0, k, true], mehr: (k) => [0, k, true] },
};
ANSATZ.niete = ANSATZ.richtig;                                // nur als Vermutung: mit 1 − p gerechnet

const eingabe = (s, { wort, k }, r) => ANSATZ[r][wort](k, s.n);
const rechne = (s, aufgabe, r) => {
  const [a, b, gegen] = eingabe(s, aufgabe, r);
  const w = von(s.n, r === "niete" ? 1 - s.p : s.p, a, b);
  return gegen ? 1 - w : w;
};

function rechenweg(s, aufgabe, r) {
  const [a, b, gegen] = eingabe(s, aufgabe, r);
  return `<span class="nh-weg">$${gegen ? "1-" : ""}\\operatorname{Bcd}(${a};${b};${s.n};${tex(s.p)})$ $\\approx ${tex(rechne(s, aufgabe, r), STELLEN, true)}$</span>`;
}

const getippt = (s, aufgabe, r) => {
  const [a, b, gegen] = eingabe(s, aufgabe, r);
  return `${gegen ? "1 − " : ""}Bcd(${a}; ${b}; ${s.n}; ${text(s.p)})`;
};
function bild(s, aufgabe, regel) {
  return `<div class="nh-rechner"><p class="nh-eingabe">${getippt(s, aufgabe, regel)}</p>
    <p class="nh-ausgabe">${text(rechne(s, aufgabe, regel), STELLEN, true)}</p></div>`;
}

const alle = (s) => Object.keys(WORTE).flatMap((wort) => Array.from({ length: s.kmax - s.kmin + 1 }, (_, i) => ({ wort, k: s.kmin + i })));
const bereich = (s, { wort, k }) => ({ hoechstens: `0 bis ${k}`, weniger: `0 bis ${k - 1}`, mindestens: `${k} bis ${s.n}`, mehr: `${k + 1} bis ${s.n}` })[wort];
const FRAGE = {
  id: "frage",
  sag: (s, { wort, k }) => `Welche Anzahlen sind mit „${WORTE[wort]} ${k}“ gemeint?`,
  mika: (s, aufgabe, r) => {
    const [a, b, gegen] = eingabe(s, aufgabe, r);
    return `Das sind ${bereich(s, aufgabe)}. Hm, gerechnet habe ich mit ${gegen ? `${b + 1} bis ${s.n}` : `${a} bis ${b}`}. Worauf muss ich beim nächsten Mal achten?`;
  },
};
const NACHRECHNEN = { id: "nachrechnen", sag: () => "Du hast dich vertippt. Gib es noch einmal in den Rechner ein.", mika: () => "Habe ich gemacht. Es kommt wieder dasselbe heraus." };

export default {
  id: "binomial",
  titel: "Intervall-Wkt berechnen",
  modulseiten: "/lernbereiche/stochastik/binomialverteilung/", nummer: 3,
  uebt: "Wahrscheinlichkeiten bei der Binomialverteilung",
  zeigtWeg: true,                                             // Mikas Eingabe ist in jeder Antwort zu sehen
  // kmin bis kmax so, dass jede Abweichung in der vierten Nachkommastelle zu sehen ist (pruefe_logik.js)
  kontexte: {
    baeckerei: { text: "Von den 10 nächsten Kunden einer Bäckerei zahlt jeder mit der Wahrscheinlichkeit 0,3 bar, unabhängig von den anderen", was: (z) => `dass ${z} der 10 Kunden bar zahlen`, n: 10, p: 0.3, kmin: 2, kmax: 5 },
    dreier: { text: "Eine Basketballerin wirft 10 Dreier. Jeder trifft mit der Wahrscheinlichkeit 0,25, unabhängig von den anderen", was: (z) => `dass ${z} der 10 Dreier treffen`, n: 10, p: 0.25, kmin: 3, kmax: 5 },
    bus: { text: "Ein Bus ist jeden Tag mit der Wahrscheinlichkeit 0,35 verspätet, unabhängig von den anderen Tagen. Betrachtet werden 12 Tage", was: (z) => `dass der Bus an ${z} der 12 Tage verspätet ist`, n: 12, p: 0.35, kmin: 3, kmax: 6 },
  },
  start: (s) => ({ wort: "hoechstens", k: s.kmin + 1 }),
  alle,

  kontext: (s) => `${s.text}.`,
  bild,
  bildOrt: "antwort",
  legende: 'Bcd(a; b; n; p) berechnet <span class="nh-fest">P(a ≤ X ≤ b)</span>.',
  // Mikas Übungsblatt: jede Formulierung einmal. So sind bei jedem Fehler zwei von vier Aufgaben falsch,
  // und jede falsche Regel scheitert an mindestens einer (pruefe_logik.js).
  blatt: {
    aufgaben: (s, zufall = Math.random) => Object.keys(WORTE).map((wort) => ({ wort, k: s.kmin + Math.floor(zufall() * (s.kmax - s.kmin + 1)) })),
    kopf: (s) => `${s.text}. Wie groß ist die Wahrscheinlichkeit, …`,
    zeile: (s, { wort, k }) => `${s.was(`${WORTE[wort]} ${k}`)}?`,
    rechnung: (s, aufgabe, r) => `${getippt(s, aufgabe, r)} <span class="nh-fest">≈ ${text(rechne(s, aufgabe, r), STELLEN, true)}</span>`,
  },
  frageTitel: "Welche Wahrscheinlichkeit soll Mika berechnen?",
  felder: (s) => [
    { art: "wahl", id: "wort", wort: "Formulierung", optionen: Object.entries(WORTE).map(([id, w]) => ({ id, html: w })) },
    { art: "steller", id: "k", wort: "Anzahl", min: () => s.kmin, max: () => s.kmax },
  ],
  frage: (s, { wort, k }) => `Wie groß ist die Wahrscheinlichkeit, ${s.was(`${WORTE[wort]} ${k}`)}?`,
  kurz: (s, { wort, k }) => `${WORTE[wort]} ${k}`,
  spalte: "Gefragt",
  nochEine: "eine andere Formulierung",

  rechne, gleich, rechenweg,
  zeige: (s, wert) => text(wert, STELLEN, true),
  zeigeLang: (s, wert) => `etwa ${text(wert, STELLEN, true)}`,

  arten: [
    ["eine mit „mindestens“", ({ wort }) => wort === "mindestens"],
    ["eine mit „weniger als“", ({ wort }) => wort === "weniger"],
    ["eine mit „mehr als“", ({ wort }) => wort === "mehr"],
  ],
  vermutungen: {                                              // „niete“ kommt nie vor
    einschluss: "Bei „weniger als“ und „mehr als“ nimmst du die Zahl selbst mit in den Bereich.",
    abeins: "Du vergisst bei „höchstens“ und „weniger als“, dass auch 0 Treffer dazugehören.",
    vonunten: "Bei „mindestens“ und „mehr als“ gibst du den Bereich von 0 bis zur Zahl ein.",
    niete: "Du gibst die Wahrscheinlichkeit für Niete statt für Treffer ein.",
  },
  // Für die KI: jede Regel in einem Satz und die Aufgabe als schlichter Text
  klartext: (s, { wort, k }) => `Binomialverteilung mit n = ${s.n} und p = ${text(s.p)}: Wahrscheinlichkeit für ${WORTE[wort]} ${k} Treffer. Gerechnet wird mit dem Taschenrechner, Bcd(a;b;n;p) = P(a ≤ X ≤ b)`,
  regeln: {
    richtig: "höchstens k: Bcd von 0 bis k; weniger als k: 0 bis k − 1; mindestens k: k bis n; mehr als k: k + 1 bis n",
    einschluss: "wie richtig, aber die Zahl selbst auch bei weniger als und mehr als mitnehmen: weniger als k: 0 bis k, mehr als k: k bis n",
    abeins: "wie richtig, aber bei höchstens und weniger als erst bei 1 statt bei 0 anfangen",
    vonunten: "auch bei mindestens k und mehr als k den Bereich 0 bis k eingeben",
    ohnek: "die Zahl selbst bei keiner Formulierung mitnehmen, auch nicht bei höchstens und mindestens",
    immernull: "bei jeder Formulierung bei 0 anfangen, auch bei mindestens und mehr als, dort also 0 bis n",
    gegengrenze: "bei mindestens k und mehr als k jeweils 1 minus Bcd von 0 bis k, sonst wie richtig (bei mindestens k fehlt dann k)",
    immereins: "bei jeder Formulierung am Ende 1 minus das Ergebnis rechnen, auch bei höchstens und weniger als",
  },
  falscheRegeln: ["einschluss", "abeins", "vonunten", "ohnek", "immernull", "gegengrenze", "immereins"],
  fehler: ["einschluss", "abeins", "vonunten"],
  erklaerungen: {
    einschluss: [
      { id: "richtig", regel: "richtig", sag: () => "Bei „weniger als $k$“ und „mehr als $k$“ gehört $k$ nicht dazu, bei „höchstens“ und „mindestens“ schon.", mika: () => "Ach so, ich muss erst überlegen, ob die Zahl selbst dabei ist." },
      { id: "falsch", regel: "ohnek", sag: () => "Du darfst die Zahl aus der Aufgabe nicht mitnehmen.", mika: () => "Okay, dann nehme ich sie ab jetzt nie mehr mit." },
      FRAGE, NACHRECHNEN,
    ],
    abeins: [
      { id: "richtig", regel: "richtig", sag: () => "Bei „höchstens“ und „weniger als“ kann es auch 0 Treffer geben. Fang dort bei 0 an.", mika: () => "Ach so, gar kein Treffer ist ja auch höchstens $k$." },
      { id: "falsch", regel: "immernull", sag: () => "Der Bereich fängt nicht bei 1 an, sondern immer bei 0.", mika: () => "Okay, ab jetzt gebe ich vorne immer die 0 ein." },
      FRAGE, NACHRECHNEN,
    ],
    vonunten: [
      { id: "richtig", regel: "richtig", sag: () => "„Mindestens $k$“ geht von $k$ bis $n$, „mehr als $k$“ von $k+1$ bis $n$.", mika: () => "Ach so, da geht der Bereich nach oben bis $n$." },
      { id: "falsch", regel: "gegengrenze", sag: () => "Zieh dein Ergebnis bei „mindestens“ und „mehr als“ von 1 ab.", mika: () => "Okay, dort rechne ich jetzt 1 minus mein Ergebnis." },
      FRAGE, NACHRECHNEN,
    ],
  },
};
