/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/aussenposten-1/tonne/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte; pruefe_logik.py rechnet sie unabhängig nach. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const GEMEINSAM = '../../aussenposten-gemeinsam/', { OPS, EIGENE } = new Function(Deno.readTextFileSync(new URL(GEMEINSAM + 'matrizen.js', import.meta.url)) + ';return Matrizen;')();
const { Kern, P } = lade(import.meta.url, GEMEINSAM + 'matrizen.js', GEMEINSAM + 'posten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d,\u00a0])1 (Wohnmodule|Labormodule|Zellen|Paneele|Credits)|  |\.\.|\. \.|−−|\+−/), JE = 45, roh = [], ids = {}, faelle = {}, sorten = {}, grenzen = {}; let n = 0;
/* Rateregeln: welche Entscheidung sie treffen und was sie im Mittel bringen */
const R1 = { 'Halle falsch behandelt': s => s.falsch.halle, 'Wohnmodule vergessen': s => s.falsch.wohn, 'nur Kosten je Stück': s => s.falsch.stueck, 'gleichmäßig verteilt': s => s.falsch.schnitt, 'früherer Preis': s => s.frueher, 'Preis des Wohnmoduls': s => s.p0, 'immer zusagen (0)': () => 0 };
const wenn = (s, f) => s.b.map((v, k) => f(k) ? v : 0), R2 = { 'nichts': s => [0, 0, 0], 'alles': s => s.b, 'alte Fracht': s => wenn(s, k => s.A[k] < s.c[k]), 'Fertigung vergessen': s => wenn(s, k => s.A[k] < s.c2[k] - s.kZ[k]), 'billigstes Angebot': s => wenn(s, k => s.A[k] === Math.min(...s.A)), 'Menge vom vorigen Auftrag': s => s.ZE.map((r, k) => s.kauf.includes(k) ? r[0] * s.m[0] + r[1] * s.m[1] : 0) };
const E1 = {}, E2 = {};
for (const st of P.STATIONEN) for (const l of Kern.alleFaelle(P.FAELLE)) for (let i = 0; i < JE; i++) {
  const s = P.ziehe(st.key, l.wohn, l.halle, l.umschlag, l.fracht, 1000 * i + 17), wo = [st.key, ...Object.values(l), i].join('/'); n++;
  /* Mindestpreis: Ergebnis mit und ohne Auftrag aus den Einzelposten vergleichen */
  const mit = p => s.m[0] * s.p0 + s.m[1] * p - s.m[0] * s.kv[0] - s.m[1] * s.kv[1] - s.F, ohne = l.halle === 'auftrag' ? 0 : -s.F;
  ok(Math.abs(mit(s.grenze) - ohne) < 1e-6, wo + ' Grenze'); ok((mit(s.pU) >= ohne) === (l.umschlag === 'ueber') && Math.abs(P.wertePreis(s, 0).G - (mit(s.pU) - ohne)) < 1e-6, wo + ' Umschlag');
  ok((s.p0 > s.kv[0]) === (l.wohn === 'plus') && (s.d > 0) === (l.fracht === 'teurer') && Math.min(...s.kR2) > 0, wo + ' Lage');
  const w = x => P.wertePreis(s, x).stufe; ok([s.grenze, Math.round(s.grenze), Math.ceil(s.grenze), Math.floor(s.grenze), Math.round(s.grenze * 100) / 100].every(x => w(x) === 'gut'), wo + ' beste Grenze');
  ok(Object.values(s.falsch).every(x => w(x) !== 'gut') && w(s.pU) !== 'gut' && w(s.frueher) !== 'gut', wo + ' Irrtum gilt als richtig'); ok(w(s.pU + 1) === (l.umschlag === 'ueber' ? 'daneben' : 'brauchbar') && w(0) === (l.umschlag === 'ueber' ? 'brauchbar' : 'daneben'), wo + ' Folgen');
  /* Zukauf: beste Menge je Bauteil durch Durchprobieren, auch über den Bedarf hinaus */
  const best = P.besterZukauf(s), K = x => P.werteZukauf(s, x).K; [0, 1, 2].forEach(k => { let b = [Infinity]; for (let x = 0; x <= s.b[k] + 5; x++) { const y = best.slice(); y[k] = x; const v = K(y); if (v < b[0]) b = [v, x]; } ok(b[1] === best[k], wo + ' bester Zukauf ' + k); });
  const z = x => P.werteZukauf(s, x).stufe; ok(z(best) === 'gut', wo + ' Zukauf gut'); [0, 1, 2].forEach(k => { const y = best.slice(); y[k] = best[k] ? 0 : 1; ok(z(y) === 'daneben', wo + ' falsche Sorte'); if (best[k] > 1) { y[k] = best[k] - 1; ok(z(y) === 'brauchbar', wo + ' eins zu wenig'); y[k] = best[k] * 2; ok(z(y) === 'daneben', wo + ' doppelt'); } });
  ok(z(R2['alte Fracht'](s)) === 'daneben' && (!s.kauf.length || z(R2['Fertigung vergessen'](s)) === 'daneben'), wo + ' Falle greift nicht');
  sorten[s.kauf.length] = (sorten[s.kauf.length] || 0) + 1; (grenzen[st.key] = grenzen[st.key] || []).push(s.grenze);
  const F = P.fragen(s); ok(F.length === 8 && F.reduce((a, f) => a + f.wert, 0) === 550 && F.filter(f => f.wert === 100).length === 3, wo + ' Zahl der Fragen');
  for (const f of F) { ids[f.id] = (ids[f.id] || 0) + 1; const v = f.soll[0]; ok(Kern.stimmt(f, v) && (f.id === 'luft' || Number.isInteger(v)) && (f.vorzeichen ? v !== 0 : v > 0), wo + ' ' + f.id + ' Sollwert ' + v);
    ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], wo + ' ' + f.id + ' ' + k)); ok(!/Stückkosten|Deckungsbeitrag|Erlös/.test(f.frage), wo + ' ' + f.id + ' Fachbegriff in der Frage'); [...f.bekannt.map(b => b.wert), v + 1, 3 * v + 9, -v].forEach(x => textOk(P.rueckmeldung(f, x), wo + ' ' + f.id)); }
  const bericht = (b, t) => [b.kopf, b.satz, b.wahl, b.rechnung, ...b.zeilen.flat()].forEach(x => textOk(x, wo + t));
  for (const g of Object.keys(R1)) { const e = P.wertePreis(s, R1[g](s)); E1[g] = (E1[g] || 0) + Kern.STUFEN[e.stufe]; bericht(P.berichtPreis(s, e), ' Bericht 1'); } [s.grenze, Math.round(s.grenze), s.pU, 2 * s.grenze].forEach(x => bericht(P.berichtPreis(s, P.wertePreis(s, x)), ' Bericht 1'));
  for (const g of Object.keys(R2)) { const e = P.werteZukauf(s, R2[g](s)); E2[g] = (E2[g] || 0) + Kern.STUFEN[e.stufe]; bericht(P.berichtZukauf(s, e), ' Bericht 2'); } [best, best.map(x => x && x - 1), best.map(x => x && x + 1), [1, 1, 1]].forEach(x => bericht(P.berichtZukauf(s, P.werteZukauf(s, x)), ' Bericht 2'));
  (faelle[st.key] = faelle[st.key] || new Set()).add([s.m, s.kR, s.p0, s.pU, s.A].join());
  roh.push({ halle: s.halle, RZ: s.RZ, ZE: s.ZE, m: s.m, m2: s.m2, kR: s.kR, kZ: s.kZ, kE: s.kE, F: s.F, p0: s.p0, pU: s.pU, d: s.d, A: s.A, grenze: s.grenze, zukauf: best, kosten: P.werteZukauf(s, best).K, fragen: F.map(f => [f.id, f.soll[0], f.frage, f.weg]), rechnung: [P.berichtPreis(s, P.wertePreis(s, s.grenze)).rechnung] });
}
const { mal, plus, minus } = OPS; ok(mal.rechne([[1, 2, 3]], [[4], [5], [6]]).M.join() === '32' && plus.rechne([[1, 2]], [[3, 4]]).M.join() === '4,6' && minus.rechne([[1, 2]], [[3, 5]]).M.join() === '-2,-3' && /^Passt nicht: links 1×2, rechts 2×1\./.test(plus.rechne([[1, 2]], [[3], [4]]).fehler) && EIGENE.z3.spalten === 3 && EIGENE.z3.zeilen === 1, 'Matrizenrechner');
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids)); console.log('Zahl der lohnenden Sorten', JSON.stringify(sorten));
for (const k in grenzen) console.log(k, 'Grenze', Math.round(Math.min(...grenzen[k])), 'bis', Math.round(Math.max(...grenzen[k])) + ',', faelle[k].size, 'verschiedene Zahlensätze von', n / 3);
const mittel = E => Object.entries(E).map(([k, v]) => `${k} ${Math.round(v / n)}`).join(', ');
console.log('Preis ohne richtige Rechnung, Punkte im Mittel (von 100):', mittel(E1)); console.log('Zukauf:', mittel(E2));
schluss(roh);
