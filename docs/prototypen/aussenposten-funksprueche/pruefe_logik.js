/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write docs/prototypen/aussenposten-funksprueche/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte; pruefe_logik.py rechnet sie unabhängig nach. */
const src = Deno.readTextFileSync(new URL('./logik.js', import.meta.url)), module = { exports: {} };
new Function('module', src)(module);
const P = module.exports, JE = 40, fehler = [], roh = [], ids = {}, aus = {}, faelle = {}, zusagen = {}; let n = 0, summeTaeuscht = 0, mitMangel = 0;
const R1 = { 'nichts bestellen': s => [0, 0, 0], 'ganzer Bedarf': s => s.bedarf, 'ein Viertel vom Lager': s => s.lager.map(x => Math.round(x / 4)), 'vertauschte Module': s => P.mv(s.RE, [s.m[1], s.m[0]]).map((b, i) => Math.max(0, b - s.lager[i])) };
const q = (T, b) => T.map((t, i) => t / b[i]), fl = Math.floor;
const R2 = { 'kleinster Bestand': s => fl(q(s.T1, s.satz1)[s.kl]), 'Summe durch Summe': s => fl(P.sum(s.T1) / P.sum(s.satz1)), 'Stand vor dem Ereignis': s => s.vorher, 'neue Tanks, altes Verhältnis': s => fl(Math.min(...q(s.T1, s.satz0))), 'nur der Rohstoff aus Frage 7': s => fl(q(s.T1, s.satz1)[s.k7]), 'aufgerundet': s => s.soll + 1, 'etwas mehr als in Frage 8': s => s.y + 2 };
const E1 = {}, E2 = {};
const ok = (b, t) => { if (!b && fehler.push(t) && fehler.length < 25) console.log('FEHLER', t); };
const textOk = (t, wo) => ok(!/undefined|NaN|null|Infinity|\+-|--|\b1 (Wohnmodule|Labormodule|Zellen|Paneele|Pakete|Paketen|Stück)\b|  |\.\.|\. \./.test(t), wo + ': ' + t);
for (const m of P.STATIONEN) for (const l of P.alleLagen()) for (let i = 0; i < JE; i++) {
  const s = P.ziehe(m.key, l.lage, l.ereignis, l.engpass, 1000 * i + 17), wo = [m.key, l.lage, l.ereignis, l.engpass, i].join('/'); n++;
  /* Bestellung: nichts darf fehlen, keine Tonne weniger */
  ok(P.werteBestellung(s, s.fehlt).stufe === 'gut' && !P.werteBestellung(s, s.fehlt).bau.eng.length, wo + ' beste Bestellung');
  ok(s.fehlt.filter(x => x).length === { A: 2, B: 0, C: 1 }[l.lage], wo + ' Lage');
  if (l.lage !== 'B') { mitMangel++; if (P.sum(s.lager) >= P.sum(s.bedarf)) summeTaeuscht++; }
  [0, 1, 2].forEach(k => { const w = d => s.fehlt.map((x, j) => x + (j === k ? d : 0)); if (s.fehlt[k]) ok(P.werteBestellung(s, w(-1)).stufe === 'daneben' && P.werteBestellung(s, w(-1)).bau.eng.join() === '' + k, wo + ' eine Tonne zu wenig'); ok(P.werteBestellung(s, w(1)).stufe === 'brauchbar', wo + ' eine Tonne zu viel'); ok(P.werteBestellung(s, w(P.sum(s.bedarf))).stufe === 'daneben', wo + ' viel zu viel'); });
  /* Zusage durch Durchprobieren: so lange bauen, bis ein Tank nicht mehr reicht */
  let x = 0; const T = s.T1.slice(); while (T.every((t, k) => t >= s.satz1[k])) { T.forEach((t, k) => { T[k] -= s.satz1[k]; }); x++; }
  ok(x === s.soll && P.werteZusage(s, x).stufe === 'gut' && P.werteZusage(s, x + 1).stufe === 'daneben' && P.werteZusage(s, x - 1).stufe === 'brauchbar' && P.werteZusage(s, fl(x * .7)).stufe === 'daneben', wo + ' beste Zusage');
  ok((s.eng === s.kl) === (l.engpass === 'klein') && s.eng !== undefined, wo + ' Engpass'); if (l.ereignis === 'leck') ok(s.vorher > s.soll && s.eng === s.leck, wo + ' Leck'); if (l.ereignis === 'harmlos') ok(s.vorher === s.soll && s.T1[s.leck] < s.T0[s.leck], wo + ' harmlos');
  s.q0.concat(s.q1).forEach(v => ok(v - fl(v) > .07 && v - fl(v) < .93, wo + ' knapp ' + v));
  const F = P.fragen(s); ok(F.length === 8 && F.reduce((a, f) => a + f.wert, 0) === 550 && F.filter(f => f.wert === 100).length === 3, wo + ' Zahl der Fragen'); ok(F.filter(f => f.ausfall).length === 1, wo + ' Ausfall ' + s.ausfall);
  for (const f of F) { ids[f.id] = (ids[f.id] || 0) + 1; if (f.ausfall) aus[f.id] = (aus[f.id] || 0) + 1;
    ok(P.stimmt(f, f.soll) && f.soll.every(v => Number.isInteger(v) && v >= 0) && f.soll.some(v => v > 0), wo + ' ' + f.id + ' Sollwert ' + f.soll);
    ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], wo + ' ' + f.id + ' ' + k)); f.bekannt.forEach(b => textOk(P.rueckmeldung(f, b.wert), wo + ' ' + f.id)); textOk(P.rueckmeldung(f, f.soll.map(v => v + 1)), wo); textOk(P.rueckmeldung(f, f.soll.map(v => 3 * v + 9)), wo);
    if (f.soll.length > 1) textOk(P.rueckmeldung(f, f.soll.map((v, j) => v + (j ? 0 : 1))), wo); }
  for (const g of Object.keys(R1)) { const v = R1[g](s), e = P.werteBestellung(s, v); E1[g] = (E1[g] || 0) + P.STUFEN[e.stufe]; const b = P.berichtBestellung(s, e); [b.kopf, b.satz, b.wahl, b.rechnung, ...b.zeilen.flat()].forEach(t => textOk(t, wo + ' Bericht 1')); }
  for (const v of [s.fehlt, s.fehlt.map(v => v + 1), s.fehlt.map(v => Math.max(0, v - 1))]) { const b = P.berichtBestellung(s, P.werteBestellung(s, v)); [b.kopf, b.satz, b.wahl, b.rechnung, ...b.zeilen.flat()].forEach(t => textOk(t, wo + ' Bericht 1')); }
  for (const g of Object.keys(R2)) E2[g] = (E2[g] || 0) + P.STUFEN[P.werteZusage(s, R2[g](s)).stufe];
  for (const v of [0, 1, s.soll - 1, s.soll, s.soll + 1, s.vorher, 500, ...Object.values(R2).map(f => f(s))]) { const b = P.berichtZusage(s, P.werteZusage(s, v)); [b.kopf, b.satz, b.wahl, b.rechnung, ...b.zeilen.flat()].forEach(t => textOk(t, wo + ' Bericht 2')); }
  (faelle[m.key] = faelle[m.key] || new Set()).add([s.m, s.lager, s.T1].join()); (zusagen[m.key] = zusagen[m.key] || []).push(s.soll);
  roh.push({ RZ: s.RZ, ZE: s.ZE, m: s.m, lager: s.lager, v0: s.v0, v1: s.v1, T0: s.T0, T1: s.T1, fehlt: s.fehlt, soll: s.soll, eng: s.eng, vorher: s.vorher, platz: s.platz, bedarf: s.bedarf, teile: s.teile, y: s.y, k7: s.k7, k8: s.k8, stueck: s.stueck, frei: s.frei, rate: s.rate, fragen: F.map(f => [f.id, f.soll, f.frage, f.weg]) });
}
ok(P.parse('12 t') === 12 && P.parse('1 340') === 1340 && P.parse('') === null && P.parse('17,9') === 17.9, 'Eingabe lesen'); ok(P.rechne('1340/66') > 20.3 && P.rechne('2+') === null, 'Rechner');
ok(P.produkt([[1, 2], [3, 4]], [[5], [6]]).M.join() === '17,39' && /links 3 Spalten, rechts 2 Zeilen/.test(P.produkt([[1, 2, 3]], [[1], [2]]).fehler), 'Matrizenrechner');
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids), 'Rechnerausfall', JSON.stringify(aus));
console.log('Summe täuscht in', Math.round(100 * summeTaeuscht / mitMangel), '% der Partien mit Fehlmenge');
for (const k in zusagen) console.log(k, 'höchste Zusage', Math.min(...zusagen[k]), 'bis', Math.max(...zusagen[k]) + ',', faelle[k].size, 'verschiedene Zahlensätze von', n / 3);
const mittel = E => Object.entries(E).map(([k, v]) => `${k} ${Math.round(v / n)}`).join(', ');
console.log('Bestellung ohne Rechnung, Punkte im Mittel (von 100):', mittel(E1)); console.log('Zusage:', mittel(E2));
if (Deno.args[0]) Deno.writeTextFileSync(Deno.args[0], JSON.stringify(roh));
if (fehler.length) Deno.exit(1);
