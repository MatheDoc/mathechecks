// Nachhilfe, Regeln ohne Oberfläche, für alle Checks gleich (Aufbau: nachhilfe/README.md).
// m: Check aus checks/, k: Situation, a: Aufgabe, r: Regel, nach der Mika rechnet.
// Mikas Ergebnis kommt immer aus m.rechne, nie aus einem Textbaustein.

export const stimmt = (m, k, a, r) => m.gleich(m.rechne(k, a, r), m.rechne(k, a, "richtig"));
const gleicheAufgabe = (x, y) => JSON.stringify(x) === JSON.stringify(y);

// Eine Vermutung an allen bisherigen Aufgaben messen. belege: [{ a, wegGesehen }], gerechnet mit Mikas Fehler.
export function pruefeVermutung(m, k, vermutung, fehler, belege) {
  const passt = (v, { a }) => m.gleich(m.rechne(k, a, v), m.rechne(k, a, fehler));
  const dagegen = belege.find((b) => !passt(vermutung, b));
  if (dagegen) return { art: "widerlegt", beleg: dagegen };
  // Ein falsches Ergebnis samt Rechenweg zeigt den Fehler offen, dann braucht es keine weitere Aufgabe.
  const wegKlar = vermutung === fehler && belege.some((b) => b.wegGesehen && !stimmt(m, k, b.a, fehler));
  const andere = Object.keys(m.vermutungen).some((v) => v !== vermutung && belege.every((b) => passt(v, b)));
  return { art: andere && !wegKlar ? "offen" : "bestaetigt" };
}

// Arten von Aufgaben, die noch fehlen. Solange alle Ergebnisse stimmen, ist eine dabei,
// die den Fehler sicher sichtbar macht (Gegenprobe in pruefe_logik.js).
export const fehlendeArten = (m, k, belege) =>
  m.arten.filter(([, passt]) => !belege.some(({ a }) => passt(a, k))).map(([text]) => text);

// Aufgabe, an der eine falsche Regel scheitert, möglichst eine neue.
export function gegenbeispiel(m, k, regel, gestellt = [], zufall = Math.random) {
  const falsch = m.alle(k).filter((a) => !stimmt(m, k, a, regel));
  const neu = falsch.filter((a) => !gestellt.some((g) => gleicheAufgabe(g, a)));
  const topf = neu.length ? neu : falsch;
  return topf[Math.floor(zufall() * topf.length)];
}
