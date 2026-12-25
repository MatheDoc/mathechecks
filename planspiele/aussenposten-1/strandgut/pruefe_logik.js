/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/aussenposten-1/strandgut/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte; pruefe_logik.py rechnet sie unabhängig nach. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const GEMEINSAM = '../../aussenposten-gemeinsam/', { OPS, bruch, inverse } = new Function(Deno.readTextFileSync(new URL(GEMEINSAM + 'matrizen.js', import.meta.url)) + ';return Matrizen;')();
const { Kern, P } = lade(import.meta.url, GEMEINSAM + 'matrizen.js', GEMEINSAM + 'posten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d,\u00a0])1 (Wohnmodule|Labormodule|Frachtmodule|Funkmodule|Zellen|Paneele|Kerne|Ringe)|  |\.\.|\. \.|−−|\+−/), JE = 80, roh = [], ids = {}, E1 = {}, E2 = {}, saetze = {}, spanne = {}; let n = 0, gewicht = 0, eng = 0, voll = 0;
const sum = v => v.reduce((a, b) => a + b, 0), nur = (j, x) => j ? [0, x] : [x, 0], sp = (M, j) => M.map(r => r[j]), endlich = x => x === Infinity ? 0 : x;
/* Rateregeln: welche Entscheidung sie treffen und was sie im Mittel bringen, gewichtet wie im Spiel */
const sorte = (s, w) => w[0] > w[1] ? 0 : 1, R1 = { 'nichts öffnen': () => [0, 0], 'Depot vergessen': s => { const v = [0, 1].map(j => P.noetig(s.bedarf, sp(s.ZE, j))); return v[0] <= v[1] ? [v[0], 0] : [0, v[1]]; }, 'schwerere Sorte, sonst richtig': s => { const j = sorte(s, s.w); return nur(j, endlich(s.n[j])); }, 'mehr Bauteile je Modul, sonst richtig': s => { const j = sorte(s, [0, 1].map(k => sum(sp(s.ZE, k)))); return nur(j, endlich(s.n[j])); }, 'Bauteile zusammengezählt': s => { const v = [0, 1].map(j => Math.ceil(sum(s.fehl) / sum(sp(s.ZE, j)))); return v[0] <= v[1] ? [v[0], 0] : [0, v[1]]; }, 'andere Sorte': s => { const j = P.besteBeute(s)[0] ? 1 : 0; return nur(j, endlich(s.n[j])); } };
const R2 = { 'nichts': () => [0, 0], 'alles': s => s.vorrat, 'Tank vergessen': s => P.wenigste(s.eisSoll, s.e, s.vorrat), 'falsche Reihenfolge': s => P.wenigste(s.eisFehlt, s.falsch2[1], s.vorrat), 'zuerst Kerne': s => { const a = Math.max(0, Math.min(s.vorrat[0], Math.ceil(s.eisFehlt / s.e[0]))); return [a, Math.max(0, Math.min(s.vorrat[1], Math.ceil((s.eisFehlt - a * s.e[0]) / s.e[1])))]; } };
for (const st of P.ASTEROIDEN) for (const l of Kern.alleFaelle(P.FAELLE)) for (let i = 0; i < JE; i++) {
  const s = P.ziehe(st.key, l.beute, l.wasser, 1000 * i + 17), wo = [st.key, l.beute, l.wasser, i].join('/'), g = P.oft(l); n++; gewicht += g;
  /* Wrack: beste Wahl durch Durchprobieren */
  const reicht = x => [0, 1, 2].every(k => s.depot[k] + s.ZE[k][0] * x[0] + s.ZE[k][1] * x[1] >= s.bedarf[k]); let best = [Infinity], zahl = 0;
  for (const j of [0, 1]) for (let q = 0; q <= 300; q++) if (reicht(nur(j, q))) { if (q < best[0]) { best = [q, j]; zahl = 1; } else if (q === best[0] && q) zahl++; break; }
  const b = P.besteBeute(s), z = x => P.werteWrack(s, x).stufe; ok(sum(b) === best[0] && reicht(b) && (!best[0] || (zahl === 1 && b[best[1]] === best[0])), wo + ' beste Beute'); ok((l.beute === 'null') === !best[0] && (!best[0] || (best[1] === 1) === (l.beute === 'labor')), wo + ' Lage');
  ok(z(b) === 'gut' && z(nur(best[1], best[0] + 1)) === (best[0] ? 'brauchbar' : 'daneben') && (!best[0] || z(nur(best[1], best[0] - 1)) === 'daneben'), wo + ' Stufen'); if (best[0]) ['Depot vergessen', 'Bauteile zusammengezählt', 'andere Sorte', 'nichts öffnen'].forEach(k => ok(z(R1[k](s)) === 'daneben', wo + ' ' + k));
  if (best[0]) { const f = s.fehl, k = f.indexOf(Math.max(...f)); voll += g; if (Math.ceil(f[k] / s.ZE[k][best[1]]) < best[0]) eng += g; }
  /* Eis: alle Paare durchprobieren */
  let B = Infinity, beste = []; for (let x = 0; x <= s.vorrat[0]; x++) for (let y = 0; y <= s.vorrat[1] && x + y <= B; y++) if (s.tank + x * s.e[0] + y * s.e[1] >= s.eisSoll) { if (x + y < B) { B = x + y; beste = []; } beste.push([x, y].join()); break; }
  ok(beste.length === 1 && beste[0] === s.best2.join(), wo + ' beste Teile ' + beste.join(' / ')); ok((l.wasser === 'null') === !B && (l.wasser === 'beide') === (s.best2[0] > 0 && s.best2[1] > 0), wo + ' Lage Eis'); const y = x => P.werteEis(s, x).stufe; ok(y(s.best2) === 'gut', wo + ' Eis gut');
  if (B) ['nichts', 'falsche Reihenfolge', 'Tank vergessen'].forEach(k => ok(y(R2[k](s)) === 'daneben', wo + ' Eis ' + k)); ok(s.falsch2.flat().every(v => Number.isInteger(v) && v > 0), wo + ' falsches Produkt verrät sich');
  /* Rechner: Inverse und Brüche */
  const I = OPS.inv.rechne(s.RZ).M, I2 = OPS.inv.rechne(s.ZE2).M; ok(OPS.mal.rechne(I, s.RE).M.join() === s.ZE.join() && OPS.mal.rechne(s.RE2, I2).M.join() === s.RZ2.join(), wo + ' Rechner'); ok([...I.flat(), ...I2.flat()].every(x => { const q = bruch(x); return q && q[1] <= 12 && Math.abs(q[0] / q[1] - x) < 1e-9; }), wo + ' Brüche');
  const F = P.fragen(s); ok(F.length === 8 && F.reduce((a, f) => a + f.wert, 0) === 550 && [2, 4, 6].every(k => F[k].wert === 100), wo + ' Zahl der Fragen');
  for (const f of F) { ids[f.id] = (ids[f.id] || 0) + 1; ok(f.soll.every(v => Number.isInteger(v) && v >= 0) && sum(f.soll) > 0 && (f.felder || [0]).length === f.soll.length, wo + ' ' + f.id + ' Sollwert ' + f.soll);
    ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], wo + ' ' + f.id + ' ' + k)); ok(!/Invers|Matrix|Output|\$/.test(f.frage), wo + ' ' + f.id + ' Fachbegriff in der Frage'); ok(!/Invers/.test(f.tipp), wo + ' Tipp nimmt den Ansatz vorweg');
    [...f.bekannt.map(x => x.wert), f.soll.map(v => v + 1), f.soll.map(v => 3 * v + 9)].forEach(x => { if (!Kern.stimmt(f, x)) textOk(P.rueckmeldung(f, x), wo + ' ' + f.id); }); }
  const bericht = (r, t) => [r.kopf, r.satz, r.wahl, r.rechnung, ...r.zeilen.flat()].forEach(x => textOk(x, wo + t));
  for (const k in R1) { const e = P.werteWrack(s, R1[k](s)); E1[k] = (E1[k] || 0) + g * Kern.STUFEN[e.stufe]; bericht(P.berichtWrack(s, e), ' Bericht 1'); } [b, nur(best[1] || 0, best[0] + 1), [1, 0], [0, 1], [0, 500]].forEach(x => bericht(P.berichtWrack(s, P.werteWrack(s, x)), ' Bericht 1'));
  for (const k in R2) { const e = P.werteEis(s, R2[k](s)); E2[k] = (E2[k] || 0) + g * Kern.STUFEN[e.stufe]; bericht(P.berichtEis(s, e), ' Bericht 2'); } [s.best2, [1, 1], [s.vorrat[0], 0], [0, s.vorrat[1]]].forEach(x => bericht(P.berichtEis(s, P.werteEis(s, x)), ' Bericht 2'));
  (saetze[st.key] = saetze[st.key] || new Set()).add([s.RZ, s.ZE, s.bedarf, s.RE2, s.eisSoll].join()); if (best[0]) (spanne[st.key] = spanne[st.key] || []).push(best[0]);
  roh.push({ RZ: s.RZ, RE: s.RE, bedarf: s.bedarf, depot: s.depot, ZE2: s.ZE2, RE2: s.RE2, tank: s.tank, eisSoll: s.eisSoll, vorrat: s.vorrat, beute: b, eis: s.best2, fragen: F.map(f => [f.id, f.soll, f.frage, f.weg]) });
}
ok(OPS.inv.rechne([[1, 2], [2, 4]]).fehler && OPS.inv.rechne([[1, 2, 3], [4, 5, 6]]).fehler && inverse([[0, 1], [1, 0]]).join() === '0,1,1,0' && bruch(-5 / 12).join() === '-5,12', 'Inverse');
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
for (const k in spanne) console.log(k, 'Module', Math.min(...spanne[k]), 'bis', Math.max(...spanne[k]) + ',', saetze[k].size, 'verschiedene Zahlensätze von', n / 3);
console.log('Der größte Fehlbestand ist in', Math.round(100 * eng / voll), '% nicht der Engpass');
const mittel = E => Object.entries(E).map(([k, v]) => `${k} ${Math.round(v / gewicht)}`).join(', ');
console.log('Wrack ohne richtige Rechnung, Punkte im Mittel (von 100):', mittel(E1)); console.log('Eis:', mittel(E2));
schluss(roh);
