// Check: Mittlere Änderungsrate. Aufgabe: { a, b }, Ergebnis: Zahl (null: Division durch 0).
import { glatt, gleich, tex, text } from "../zahlen.js?v=1";

const TMAX = 10;
const zahl = (x) => (x === null ? "nicht möglich" : (glatt(x) ? "" : "etwa ") + text(x));

const REGELN = {
  richtig: (fa, fb, a, b) => (fb - fa) / (b - a),
  betrag: (fa, fb, a, b) => Math.abs(fb - fa) / (b - a),
  ende: (fa, fb, a, b) => (fb - fa) / b,
  ohne: (fa, fb) => fb - fa,
  kehrwert: (fa, fb, a, b) => (fb === fa ? null : (b - a) / (fb - fa)),
  minus: (fa, fb, a, b) => -Math.abs(fb - fa) / (b - a),
  anfang: (fa, fb, a) => (a === 0 ? null : (fb - fa) / a),
  halb: (fa, fb) => (fb - fa) / 2,
};
const rechne = (k, { a, b }, r) => {
  const wert = REGELN[r](k.f(a), k.f(b), a, b);
  return wert === null ? null : wert + 0;                    // -0 wird 0
};
const alle = [];
for (let a = 0; a < TMAX; a++) for (let b = a + 1; b <= TMAX; b++) alle.push({ a, b });

const NACHRECHNEN = { id: "nachrechnen", sag: () => "Du hast dich verrechnet. Rechne noch einmal in Ruhe nach.", mika: () => "Habe ich gemacht. Ich komme wieder auf dasselbe." };

function graph(k, { a, b }) {
  const [B, H, L, R, O, U] = [440, 250, 44, 14, 24, 34];
  const x = (t) => L + (t / TMAX) * (B - L - R);
  const y = (w) => H - U - (w / k.ymax) * (H - U - O);
  const kurve = Array.from({ length: 101 }, (_, i) => `${i ? "L" : "M"}${x(i / 10).toFixed(1)} ${y(k.f(i / 10)).toFixed(1)}`).join("");
  const waagerecht = Array.from({ length: k.ymax / k.schritt + 1 }, (_, i) => i * k.schritt)
    .map((w) => `<line class="nh-netz" x1="${L}" x2="${B - R}" y1="${y(w)}" y2="${y(w)}"/><text x="${L - 7}" y="${y(w) + 4}" text-anchor="end">${w}</text>`).join("");
  const unten = Array.from({ length: TMAX + 1 }, (_, t) => `<text x="${x(t)}" y="${H - U + 17}" text-anchor="middle">${t}</text>`).join("");
  const punkt = (t) => `<line class="nh-lot" x1="${x(t)}" x2="${x(t)}" y1="${y(0)}" y2="${y(k.f(t))}"/><circle class="nh-punkt" cx="${x(t)}" cy="${y(k.f(t))}" r="5.5"/>`;
  return `<svg class="nh-graph" viewBox="0 0 ${B} ${H}" role="img" aria-label="Graph von ${k.name} mit den Stellen ${a} und ${b}">
    ${waagerecht}${unten}<text x="${L - 7}" y="12" text-anchor="end">${k.yname}</text><text x="${B - R}" y="${H - 3}" text-anchor="end">t</text>
    <rect class="nh-bereich" x="${x(a)}" y="${O}" width="${x(b) - x(a)}" height="${H - U - O}"/>
    <path class="nh-kurve" d="${kurve}"/>${punkt(a)}${punkt(b)}</svg>
    <p class="nh-werte">${k.name}(${a}) = ${zahl(k.f(a))}   und   ${k.name}(${b}) = ${zahl(k.f(b))}</p>`;
}

function rechenweg(k, { a, b }, r) {
  const [fa, fb] = [k.f(a), k.f(b)];
  const [gross, klein] = [Math.max(fa, fb), Math.min(fa, fb)];
  const wert = rechne(k, { a, b }, r);
  const normal = `${tex(fb)}-${tex(fa)}`;
  const ist = wert === null ? "" : `${glatt(wert) ? "=" : "\\approx"} ${tex(wert)}`;
  const bruch = (z, n) => `\\frac{${z}}{${n}} ${ist}`;
  const formel = {
    richtig: () => bruch(normal, `${b}-${a}`),
    betrag: () => bruch(`${tex(gross)}-${tex(klein)}`, `${b}-${a}`),
    ende: () => bruch(normal, b),
    ohne: () => `${normal} ${ist}`,
    minus: () => `-${bruch(`${tex(gross)}-${tex(klein)}`, `${b}-${a}`)}`,
    anfang: () => bruch(normal, a),
    halb: () => bruch(normal, 2),
  }[r]();
  return `$\\displaystyle ${formel}$`;
}

export default {
  id: "aenderungsrate",
  titel: "Mittlere Änderungsrate",
  modulseiten: "/lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/", nummer: 1,
  uebt: "die mittlere Änderungsrate",
  kontexte: {
    freibad: { text: "Gäste in einem Freibad, $t$ Stunden nach der Öffnung", name: "B", term: "-15t^2+150t", f: (t) => -15 * t * t + 150 * t, einheit: "Gäste pro Stunde", zeit: "Stunde", ymax: 400, schritt: 100, yname: "Gäste" },
    becken: { text: "Wasserstand in einem Regenbecken in cm, $t$ Tage nach Messbeginn", name: "W", term: "t^2-12t+60", f: (t) => t * t - 12 * t + 60, einheit: "cm pro Tag", zeit: "Tag", ymax: 60, schritt: 20, yname: "cm" },
    gewaechshaus: { text: "Temperatur in einem Gewächshaus in °C, $t$ Stunden nach Messbeginn", name: "T", term: "-0{,}5t^2+6t+8", f: (t) => -0.5 * t * t + 6 * t + 8, einheit: "°C pro Stunde", zeit: "Stunde", ymax: 30, schritt: 10, yname: "°C" },
  },
  start: () => ({ a: 0, b: 5 }),
  alle: () => alle,

  kontext: (k) => `${k.text}: $${k.name}(t)=${k.term}$.`,
  bild: graph,
  bildOrt: "stellen",
  frageTitel: "Welches Intervall soll Mika rechnen?",
  felder: () => [
    { art: "steller", id: "a", wort: "Von", min: () => 0, max: (e) => e.b - 1 },
    { art: "steller", id: "b", wort: "bis", min: (e) => e.a + 1, max: () => TMAX },
  ],
  frage: (k, { a, b }) => `Wie groß ist die mittlere Änderungsrate im Intervall <span class="nh-fest">[${a}; ${b}]?</span>`,
  kurz: (k, { a, b }) => `[${a}; ${b}]`,
  spalte: "Intervall",
  nochEine: "ein Intervall, das ganz anders liegt",

  rechne, gleich, rechenweg,
  zeige: (k, wert) => zahl(wert),
  zeigeLang: (k, wert) => (wert === null ? "kein Ergebnis, denn man müsste durch 0 teilen" : `${zahl(wert)} ${k.einheit}`),

  arten: [
    ["eins, das nicht bei 0 beginnt", ({ a, b }, k) => k.f(a) !== k.f(b) && a > 0],
    ["eins, in dem der Wert insgesamt sinkt", ({ a, b }, k) => k.f(b) < k.f(a)],
    ["eins, das länger als 1 ist", ({ a, b }, k) => k.f(a) !== k.f(b) && b - a > 1],
  ],
  vermutungen: {                                              // „kehrwert“ kommt nie vor
    betrag: "Du ziehst immer den kleineren Wert vom größeren ab.",
    ende: "Du teilst durch das Ende des Intervalls statt durch seine Länge.",
    ohne: "Du berechnest nur die Änderung und teilst gar nicht.",
    kehrwert: "Du vertauschst Zähler und Nenner.",
  },
  // Für die KI: jede Regel in einem Satz und die Aufgabe als schlichter Text
  klartext: (k, { a, b }) => `Mittlere Änderungsrate von ${k.name}(t) = ${k.term} (${k.yname}) im Intervall [${a}; ${b}], ${k.name}(${a}) = ${zahl(k.f(a))}, ${k.name}(${b}) = ${zahl(k.f(b))}`,
  regeln: {
    richtig: "Wert am Ende minus Wert am Anfang (das Ergebnis darf negativ sein), geteilt durch die Länge des Intervalls, also Ende minus Anfang",
    betrag: "immer den kleineren vom größeren Wert abziehen, dann durch die Länge des Intervalls teilen; das Ergebnis ist nie negativ",
    minus: "den kleineren vom größeren Wert abziehen, durch die Länge teilen und immer ein Minus davorsetzen",
    ende: "Wert am Ende minus Wert am Anfang, geteilt durch das Ende des Intervalls",
    anfang: "Wert am Ende minus Wert am Anfang, geteilt durch den Anfang des Intervalls",
    ohne: "nur Wert am Ende minus Wert am Anfang, ohne zu teilen",
    halb: "Wert am Ende minus Wert am Anfang, immer geteilt durch 2",
  },
  falscheRegeln: ["betrag", "ende", "ohne", "minus", "anfang", "halb"],
  fehler: ["betrag", "ende", "ohne"],
  // sag und mika bekommen die letzte falsche Aufgabe: (k, a, r)
  erklaerungen: {
    betrag: [
      { id: "richtig", regel: "richtig", sag: () => "Rechne immer den Wert am Ende minus den Wert am Anfang, auch wenn das Ergebnis negativ wird.", mika: () => "Ach so, die Reihenfolge ist fest. Dann darf auch etwas Negatives herauskommen." },
      { id: "falsch", regel: "minus", sag: () => "Da fehlt ein Minus. Setz eins vor dein Ergebnis.", mika: () => "Okay, also immer ein Minus davor. Das merke ich mir." },
      { id: "frage", sag: (k, { a, b }) => `Schau auf den Graphen: Geht es von $t=${a}$ bis $t=${b}$ insgesamt nach oben oder nach unten?`, mika: (k, { a, b }) => (k.f(b) > k.f(a) ? "Nach oben. Dann passt mein Minus nicht. Aber was muss ich beim Rechnen ändern?" : "Nach unten. Dann passt mein Ergebnis nicht, das würde ja nach oben heißen. Aber was muss ich beim Rechnen ändern?") },
      NACHRECHNEN,
    ],
    ende: [
      { id: "richtig", regel: "richtig", sag: () => "Teile durch die Länge des Intervalls, also durch Ende minus Anfang.", mika: () => "Ach so, es zählt nur die Zeit dazwischen und nicht die Zeit seit 0." },
      { id: "falsch", regel: "anfang", sag: () => "Das Ende ist falsch. Nimm den Anfang des Intervalls.", mika: () => "Okay, dann teile ich ab jetzt durch den Anfang." },
      { id: "frage", sag: (k, { a, b }) => `Wie lang ist das Intervall von $t=${a}$ bis $t=${b}$?`, mika: (k, { a, b }, r) => `Die Länge ist ${b - a}. Moment, ich habe durch ${r === "anfang" ? a : b} geteilt. Und was mache ich jetzt mit der ${b - a}?` },
      NACHRECHNEN,
    ],
    ohne: [
      { id: "richtig", regel: "richtig", sag: () => "Teile die Änderung durch die Länge des Intervalls.", mika: () => "Ach so, erst dann weiß ich, wie viel es im Durchschnitt pro Einheit ist." },
      { id: "falsch", regel: "halb", sag: () => "Es sind zwei Werte, also teile am Ende noch durch 2.", mika: () => "Okay, am Ende immer durch 2. Das ist einfach." },
      { id: "frage", sag: (k) => `Was bedeutet „pro ${k.zeit}“ in der Aufgabe?`, mika: (k, { a, b }, r) => `Es geht um das, was in einer Einheit passiert. ${r === "halb" ? `Ich teile aber durch 2, und das Intervall hat die Länge ${b - a}.` : `Mein Ergebnis gilt aber für alle ${b - a} zusammen.`} Und wie komme ich auf eine?` },
      NACHRECHNEN,
    ],
  },
};
