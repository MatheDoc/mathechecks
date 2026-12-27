'use strict';
/* Gemeinsame Logik der Bude ohne Oberfläche, Stufe Las Vegas: die drei Räder und die Regel „ab / bis k Treffern stilllegen“ (einseitiger Hypothesentest). Braucht kern.js und binomial.js. */
const Testen = (() => {
  const { NB, zahl, tz } = Kern;
  /* Auswahl der Stufe Las Vegas, in jedem Kapitel dieselbe (docs/plattform/spiele-kapitelmuster.md). treffer: Trefferfelder von 20, q: ehrliche Trefferchance 1/q. Die Zahlenbereiche stehen im Kapitel. */
  const RAEDER = [
    { key: 'comet', name: 'Silver Comet', treffer: 1, q: 20, unter: 'Trefferchance 1/20', text: 'Ein Komet auf zwanzig Feldern. Wer ihn trifft, räumt richtig ab.' },
    { key: 'mustang', name: 'Mustang', treffer: 2, q: 10, unter: 'Trefferchance 1/10', text: 'Der Liebling der Stammgäste. Trifft ab und zu und zahlt ordentlich.' },
    { key: 'queen', name: 'Cactus Queen', treffer: 5, q: 4, unter: 'Trefferchance 1/4', text: 'Trifft ständig, zahlt wenig. Hier wird es nie still.' },
  ];
  /* re: rechtsseitig, stillgelegt wird ab k Treffern; sonst linksseitig, stillgelegt wird bis k Treffer. v: Verteilung aus binomial.js. richtung: Schritt der Grenze, mit dem weniger Räder stillstehen. */
  const richtung = re => re ? 1 : -1, still = (v, k, re) => re ? v.ab(k) : v.bis(k), weiter = (v, k, re) => re ? v.bis(k - 1) : v.ab(k + 1), trifft = (x, k, re) => re ? x >= k : x <= k;
  /* größter Bereich zum Stilllegen, der ein ehrliches Rad (v0) höchstens mit Wahrscheinlichkeit L trifft */
  function grenzeEhrlich(v0, L, re) { const d = richtung(re); let k = re ? 0 : v0.n; while (still(v0, k, re) > L) k += d; return k; }
  /* kleinster Bereich zum Stilllegen, der ein gezinktes Rad (v1) höchstens mit Wahrscheinlichkeit L weiterlaufen lässt */
  function grenzeGezinkt(v1, L, re) { const d = richtung(re); let k = re ? v1.n : 0; while (weiter(v1, k, re) > L) k -= d; return k; }
  /* Schreibweisen: Regel im Nominativ oder Dativ („bei mindestens 28 Treffern“), Terme für beide Fälle */
  const regel = (k, re) => `${re ? 'mindestens' : 'höchstens'} ${zahl(k)} Treffer`, regelDativ = (k, re) => `${re ? 'mindestens' : 'höchstens'} ${k === 1 ? 'einem Treffer' : `${zahl(k)} Treffern`}`;
  const TeX = { still: (k, re) => `P(X\\${re ? 'ge' : 'le'} ${k})`, weiter: (k, re) => re ? `P(X\\le ${k - 1})` : `P(X\\ge ${k + 1})` };
  const proz = L => zahl(100 * L, Math.abs(100 * L - Math.round(100 * L)) < 1e-9 ? 0 : 1) + NB + '%', pz = (P, n = 1) => `${tz(100 * P, n)}\\,\\%`;
  return { RAEDER, richtung, still, weiter, trifft, grenzeEhrlich, grenzeGezinkt, regel, regelDativ, TeX, proz, pz };
})();
if (typeof module !== 'undefined') module.exports = Testen;
