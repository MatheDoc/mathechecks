'use strict';
/* Gemeinsame Logik der Bude ohne Oberfläche, Stufe Oktoberfest: Binomialverteilung, Schreibweise für Prozent und die drei Hauptpreise. Braucht kern.js. */
const Binomial = (() => {
  const { zahl, NB } = Kern;
  /* pm: Einzelwahrscheinlichkeiten, bis(k) = P(X ≤ k), ab(k) = P(X ≥ k), kleinste(q): kleinstes k mit P(X ≤ k) ≥ q */
  function verteilung(n, p) {
    const pm = [], F = []; let v = Math.pow(1 - p, n), s = 0;
    for (let k = 0; k <= n; k++) { pm.push(v); s += v; F.push(Math.min(1, s)); v *= (n - k) / (k + 1) * p / (1 - p); }
    const bis = k => k < 0 ? 0 : F[Math.min(k, n)];
    return { n, p, pm, mu: n * p, sd: Math.sqrt(n * p * (1 - p)), bis, genau: k => pm[k] || 0, ab: k => 1 - bis(k - 1), zwischen: (a, b) => b < a ? 0 : bis(b) - bis(a - 1), kleinste: q => F.findIndex(w => w >= q) };
  }
  const pct = (P, n = 1) => (P < 1 && P > 0.9995 ? 'über ' + zahl(99.9, 1) : zahl(100 * P, n)) + NB + '%';
  /* Auswahl der Stufe Oktoberfest, in jedem Kapitel dieselbe (docs/plattform/spiele-kapitelmuster.md). Am Rad sind 12 Felder, hit davon gewinnen.
     eins, mz: Kurzname; ein: Akkusativ; dat: „mit dem …“. Die Zahlenbereiche stehen im Kapitel. */
  const PREISE = [
    { key: 'riese', name: 'Riesenbär', eins: 'Bär', mz: 'Bären', ein: 'einen Riesenbären', dat: 'dem Riesenbären', hit: 1, unter: '1 von 12 Feldern', text: 'Selten, aber dann schaut das ganze Zelt hin.' },
    { key: 'pluesch', name: 'Plüschbär', eins: 'Bär', mz: 'Bären', ein: 'einen Plüschbären', dat: 'dem Plüschbären', hit: 2, unter: '2 von 12 Feldern', text: 'Der Klassiker. Passt auf dem Heimweg unter jeden Arm.' },
    { key: 'herz', name: 'Lebkuchenherz', eins: 'Herz', mz: 'Herzen', ein: 'ein Lebkuchenherz', dat: 'dem Lebkuchenherz', hit: 5, unter: '5 von 12 Feldern', text: 'Fast jeder Zweite geht mit einem Herz um den Hals.' },
  ];
  return { verteilung, pct, PREISE };
})();
if (typeof module !== 'undefined') module.exports = Binomial;
