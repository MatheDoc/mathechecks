// Vergleicht die Suche aus zusammenstellen.js an 150 zufälligen Auswahlen (jede zweite mit Vorgaben für den Teil) mit der besten Lösung aller Kombinationen.
// Aufruf im Ordner probeklausur: node pruefen/auswahl.js   Erwartet: „nicht optimal: 0“
const path = require('path'), ordner = path.join(__dirname, '..');
global.window = {};
require(path.join(ordner, 'daten.js'));
const D = window.PROBEKLAUSUR;
delete global.window;
const K = require(path.join(ordner, 'zusammenstellen.js')), { kandidaten, strafe, suche } = K._intern;
const alle = D.lernbereiche.flatMap(l => l.checks.map(c => c.id));
let r = 1;
const zufall = () => (r = (r * 16807) % 2147483647) / 2147483647;
let n = 0, schlechter = 0, max = 0;
while (n < 150) {
  const quote = zufall(), gewaehlt = new Set(alle.filter(() => zufall() < quote));
  if (!gewaehlt.size) continue;
  const mittel = ['ohne', 'mit', 'beides'][n % 3], wo = new Map(n % 2 ? [...gewaehlt].filter(() => zufall() < 0.4).map(c => [c, ['A', 'B', 'AB'][Math.floor(3 * zufall())]]) : []);
  const ks = kandidaten(D.aufgaben, gewaehlt, mittel, wo);
  if (!ks.length || ks.length > 15) continue;
  const pflicht = K.zieleVon([...gewaehlt].filter(() => zufall() < 0.3), mittel === 'beides' ? wo : new Map()), ziel = [45, 90, 135][n % 3] * 40 / 90;
  const moeglich = new Set(ks.flatMap(k => k.ziele)), laune = ks.map(() => 0), anteil = mittel === 'beides' ? 0.25 * zufall() : null;
  let beste = Infinity;
  for (let i = 1; i < 1 << ks.length; i++) beste = Math.min(beste, strafe(ks, ks.map((_, j) => !!(i >> j & 1)), moeglich, pflicht, ziel, anteil, laune));
  const wahl = suche(ks, pflicht, ziel, anteil, 1), ids = new Set(wahl.map(a => a.id)), dabei = new Set(wahl.flatMap(k => k.ziele));
  for (const c of pflicht) if (moeglich.has(c) && !dabei.has(c)) throw new Error('Pflicht fehlt: ' + c);
  if (mittel === 'beides') for (const k of wahl) for (const c of k.checks) if (wo.has(c) && !wo.get(c).includes(k.teil)) throw new Error('Falscher Teil: ' + c);
  const x = strafe(ks, ks.map(k => ids.has(k.id)), moeglich, pflicht, ziel, anteil, laune);
  if (x > beste + 1e-6) { schlechter++; max = Math.max(max, x - beste); }
  n++;
}
console.log(n, 'Fälle, nicht optimal:', schlechter, 'größte Abweichung', max);
const t = Date.now(), e = K.erstelle({ aufgaben: D.aufgaben, gewaehlt: new Set(alle), pflicht: new Set(), minuten: 90 });
console.log(D.aufgaben.length, 'Aufgaben,', alle.length, 'Checks; 90 Minuten aus allem:', e.punkte, 'Punkte in', Date.now() - t, 'ms');
