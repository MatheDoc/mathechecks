'use strict';
/* Gemeinsame Logik der Bude ohne Oberfläche: die drei Räder der Stufe Schulfest, Kennzahlen einer Verteilung, Risiko eines Tages, Schreibweisen. Braucht kern.js. */
const Glueck = (() => {
  const { zahl, eur, tz, NB } = Kern;
  /* Auswahl der Stufe Schulfest, in jedem Kapitel dieselbe (docs/plattform/spiele-kapitelmuster.md). e: Einsatz, st: Schrittweite des Hauptgewinns. Felder und Preise zieht das Kapitel. */
  const RAEDER = [
    { key: 'konfetti', name: 'Konfettirad', unter: `1${NB}€ Einsatz`, text: 'Das reicht sogar vom Taschengeld. Hier stehen die Jüngsten Schlange.', e: 1, st: 0.5 },
    { key: 'disco', name: 'Discorad', unter: `2${NB}€ Einsatz`, text: 'Es blinkt, es glitzert, und Musik macht es auch.', e: 2, st: 1 },
    { key: 'loewe', name: 'Löwenrad', unter: `5${NB}€ Einsatz`, text: 'Das Prunkstück. Vor allem die Eltern wollen es wissen.', e: 5, st: 1 },
  ];
  /* Verteilung als Liste [Wert, Wahrscheinlichkeit] */
  function kennzahlen(V) {
    const summe = V.reduce((a, [, p]) => a + p, 0), E = V.reduce((a, [x, p]) => a + x * p, 0);
    return { summe, E, sd: Math.sqrt(Math.max(0, V.reduce((a, [x, p]) => a + (x - E) ** 2 * p, 0))) };
  }
  /* Was ein Spiel der Kasse bringt. r: { e Einsatz, N Felder, k Trostpreise zu je t, dazu ein Hauptgewinn a } */
  const spiel = (r, a, t = r.t) => [[r.e, (r.N - r.k - 1) / r.N], [r.e - t, r.k / r.N], [r.e - a, 1 / r.N]];
  function binomial(n, p) { const L = [Math.pow(1 - p, n)]; for (let i = 0; i < n; i++) L.push(L[i] * (n - i) / (i + 1) * p / (1 - p)); return L; }
  /* Wie wahrscheinlich n Spiele zusammen Verlust bringen: über alle Zahlen von Hauptgewinnen und Trostpreisen summiert, in Cent gerechnet */
  function verlust(r, a, n) {
    const c = x => Math.round(100 * x), H = binomial(n, 1 / r.N); let s = 0;
    for (let h = 0; h <= n; h++) { if (H[h] < 1e-14) continue; const T = binomial(n - h, r.k / (r.N - 1)); for (let j = 0; j <= n - h; j++) if (n * c(r.e) - h * c(a) - j * c(r.t) < 0) s += H[h] * T[j]; }
    return s;
  }
  const mindestens = (n, p, h) => binomial(n, p).slice(h).reduce((a, x) => a + x, 0);
  /* n Drehs auslosen: 0 Niete, 1 Trostpreis, 2 Hauptgewinn */
  const drehe = (z, r, n) => Array.from({ length: n }, () => { const f = Math.floor(z.r() * r.N); return f === 0 ? 2 : f <= r.k ? 1 : 0; });

  /* Beträge immer mit zwei Nachkommastellen, wenn sie nicht glatt sind. In Formeln: negative Werte in Klammern, „=“ oder „≈“ je nachdem, ob gerundet wird */
  const pct = (P, n = 1) => zahl(100 * P, Math.abs(100 * P - Math.round(100 * P)) < 0.05 ? 0 : n) + NB + '%';
  const kl = x => x < 0 ? `(${tz(x, 4)})` : tz(x, 4), gleich = (x, n = 2) => (Math.abs(x - Math.round(x * 10 ** n) / 10 ** n) < 1e-9 ? '=' : '\\approx ') + tz(x, n);
  return { RAEDER, kennzahlen, spiel, verlust, mindestens, drehe, pct, kl, gleich, eur };
})();
if (typeof module !== 'undefined') module.exports = Glueck;
