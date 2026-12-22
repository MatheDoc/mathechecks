/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write docs/prototypen/velotec-preiskampf/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für eine Gegenrechnung in einer anderen Sprache. */
const src = Deno.readTextFileSync(new URL('./logik.js', import.meta.url)), module = { exports: {} };
new Function('module', src)(module);
const P = module.exports, JE = 60, fehler = [], roh = []; let n = 0; const S = { immerVoll: 0, null0: 0, mitte: 0, alt: 0, kurz: 0, sicher: 0 }, ids = {}, xs = {};
const ok = (b, t) => { if (!b && fehler.push(t) && fehler.length < 25) console.log('FEHLER', t); };
const textOk = (t, wo) => ok(!/undefined|NaN|null|Infinity|\+-|--/.test(t), wo + ': ' + t);
for (const m of P.MODELLE) for (const l of P.alleLagen()) for (let i = 0; i < JE; i++) {
  const s = P.ziehe(m.key, l.lage, l.ereignis, l.umschlag, 1000 * i + 17), { f, g } = s, wo = [m.key, l.lage, l.ereignis, l.umschlag, i].join('/'); n++;
  /* beste Stückzahl gegen Durchprobieren */
  let b = { x: 0, G: -f.d }, v = { x: 0, G: -1e99 }; for (let x = 1; x <= s.cap; x++) { const G = f.G(x, s.p), H = g.G(x, s.pU); if (G > b.G) b = { x, G }; if (H > v.G) v = { x, G: H }; }
  const w = P.werteMenge(s, b.x); ok(w.best.x === b.x && w.stufe === 'gut', wo + ' beste Menge'); ok(v.x === s.v.x, wo + ' Vertragsmenge'); ok((v.G > 0) === (s.pU > g.BO), wo + ' Vertrag gegen Grenze');
  ok((l.lage === 'B') === (s.p < f.BM) && (l.lage === 'C') === (s.p > f.BO), wo + ' Lage');
  /* Preisuntergrenzen gegen Abtasten */
  for (const h of [f, g]) { let kv = 1e99, k = 1e99; for (let x = 1; x < 3 * s.cap; x += .5) { kv = Math.min(kv, h.kv(x)); k = Math.min(k, h.k(x)); } ok(Math.abs(kv - h.BM) < .05 && Math.abs(k - h.BO) < .05, wo + ' Untergrenze'); }
  for (let x = 1; x <= s.cap; x += 7) ok(f.Ks(x) > 0, wo + ' Kosten steigen');
  const F = P.fragen(s); ok(F.length === 8, wo + ' Zahl der Fragen');
  for (const q of F) { ids[q.id] = (ids[q.id] || 0) + 1; ok(isFinite(q.soll) && P.stimmt(q, q.soll) && P.stimmt(q, Math.round(q.soll)), wo + ' ' + q.id + ' Sollwert ' + q.soll);
    ok(q.soll === Math.abs(q.soll) || !q.betrag, wo + ' Betrag'); ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], wo + ' ' + q.id + ' ' + k)); q.bekannt.forEach(b => textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id)); textOk(P.rueckmeldung(q, q.soll * 1.5 + 9), wo); }
  for (const x of [0, b.x, Math.round(f.xBO), Math.round(f.xBM), 10, s.cap]) Object.values(P.berichtMenge(s, P.werteMenge(s, x))).forEach(t => textOk(t, wo + ' Bericht ' + x));
  for (const L of [g.BO, f.BO, g.BM, s.pU + 1, s.pU, 1, 2000]) Object.values(P.berichtVertrag(s, P.werteVertrag(s, L))).forEach(t => textOk(t, wo + ' Vertrag ' + L));
  ok(P.werteVertrag(s, Math.round(g.BO)).stufe === 'gut', wo + ' Grenze gut'); ok(P.werteVertrag(s, Math.round(f.BO)).stufe !== 'gut', wo + ' alte Grenze');
  if (l.lage !== 'B') { ok(P.werteMenge(s, Math.round(f.xBO)).stufe !== 'gut' && P.werteMenge(s, Math.round(f.xBM)).stufe !== 'gut', wo + ' Falle gut'); (xs[m.key] = xs[m.key] || []).push(b.x); }
  S.immerVoll += P.STUFEN[P.werteMenge(s, s.cap).stufe]; S.null0 += P.STUFEN[P.werteMenge(s, 0).stufe]; S.mitte += P.STUFEN[P.werteMenge(s, Math.round(s.cap / 2)).stufe];
  S.alt += P.STUFEN[P.werteVertrag(s, Math.round(f.BO)).stufe]; S.kurz += P.STUFEN[P.werteVertrag(s, Math.round(g.BM)).stufe]; S.sicher += P.STUFEN[P.werteVertrag(s, 5000).stufe];
  roh.push({ f: [f.a, f.b, f.c, f.d], g: [g.a, g.b, g.c, g.d], p: s.p, p0: s.p0, pU: s.pU, dl: s.dl, n: [s.n1, s.n2, s.n3], best: w.best, v: s.v, fragen: F.map(q => [q.id, q.soll]) });
}
/* Rechner */
[['0,005x^3-2x^2+500x+72000', 200, 132000], ['2*(3+4)^2', null, 98], ['-2^2', null, -4], ['72000/x', 200, 360], ['2(3+1)', null, 8], ['3x²', 2, 12]].forEach(([t, x, v]) => ok(Math.abs(P.rechne(t, x) - v) < 1e-9, 'Rechner ' + t));
ok(P.rechne('2+', null) === null && P.rechne('x', null) === null, 'Rechner ungültig'); ok(P.parse('132.000') === 132000 && P.parse('−1 234,5 €') === -1234.5 && P.parse('abc') === null && P.parse('') === null, 'Eingabe lesen');
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
for (const k in xs) console.log('beste Stückzahl', k, Math.min(...xs[k]), 'bis', Math.max(...xs[k]));
console.log('Punkte im Mittel ohne Rechnung (von 100):', Object.entries({ 'immer 0 bauen': S.null0, 'halbe Kapazität': S.mitte, 'volle Kapazität': S.immerVoll, 'alte Grenze': S.alt, 'Grenze des Meisters': S.kurz, 'sehr hoher Mindestpreis': S.sicher }).map(([k, v]) => `${k} ${Math.round(v / n)}`).join(', '));
if (Deno.args[0]) Deno.writeTextFileSync(Deno.args[0], JSON.stringify(roh));
if (fehler.length) Deno.exit(1);
