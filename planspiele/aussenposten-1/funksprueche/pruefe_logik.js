/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/aussenposten-1/funksprueche/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte; pruefe_logik.py rechnet sie unabhängig nach. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const GEMEINSAM = '../../aussenposten-gemeinsam/', { sum, mv, mal, luecke, OPS } = new Function(Deno.readTextFileSync(new URL(GEMEINSAM + 'matrizen.js', import.meta.url)) + ';return Matrizen;')();
const { Kern, P } = lade(import.meta.url, GEMEINSAM + 'matrizen.js', GEMEINSAM + 'posten.js'), { fehler, ok, textOk, schluss } = pruefer(/1 (Wohnmodule|Labormodule|Zellen|Paneele|Pakete|Paketen|Stück)|  |\.\.|\. \./), JE = 40, roh = [], ids = {}, aus = {}, faelle = {}, zusagen = {}; let n = 0, summeTaeuscht = 0, mitMangel = 0, mitNull = 0;
const R1 = { 'nichts bestellen': s => [0, 0, 0], 'ganzer Bedarf': s => s.bedarf, 'ein Viertel vom Lager': s => s.lager.map(x => Math.round(x / 4)), 'vertauschte Module': s => mv(s.RE, [s.m[1], s.m[0]]).map((b, i) => Math.max(0, b - s.lager[i])) };
const q = (T, b) => T.map((t, i) => t / b[i]), fl = Math.floor;
const R2 = { 'kleinster Bestand': s => fl(q(s.T1, s.satz1)[s.kl]), 'Summe durch Summe': s => fl(sum(s.T1) / sum(s.satz1)), 'Stand vor dem Ereignis': s => s.vorher, 'neue Tanks, altes Verhältnis': s => fl(Math.min(...q(s.T1, s.satz0))), 'nur der Rohstoff aus Frage 7': s => fl(q(s.T1, s.satz1)[s.k7]), 'aufgerundet': s => s.soll + 1, 'etwas mehr als in Frage 8': s => s.y + 2 };
const E1 = {}, E2 = {};
for (const m of P.STATIONEN) for (const l of Kern.alleFaelle(P.FAELLE)) for (let i = 0; i < JE; i++) {
  const s = P.ziehe(m.key, l.lage, l.ereignis, l.engpass, 1000 * i + 17), wo = [m.key, l.lage, l.ereignis, l.engpass, i].join('/'); n++;
  /* Bestellung: nichts darf fehlen, keine Tonne weniger */
  ok(P.werteBestellung(s, s.fehlt).stufe === 'gut' && !P.werteBestellung(s, s.fehlt).bau.eng.length, wo + ' beste Bestellung');
  ok(s.fehlt.filter(x => x).length === { A: 2, B: 0, C: 1 }[l.lage], wo + ' Lage');
  if (l.lage !== 'B') { mitMangel++; if (sum(s.lager) >= sum(s.bedarf)) summeTaeuscht++; }
  [0, 1, 2].forEach(k => { const w = d => s.fehlt.map((x, j) => x + (j === k ? d : 0)); if (s.fehlt[k]) ok(P.werteBestellung(s, w(-1)).stufe === 'daneben' && P.werteBestellung(s, w(-1)).bau.eng.join() === '' + k, wo + ' eine Tonne zu wenig'); ok(P.werteBestellung(s, w(1)).stufe === 'brauchbar', wo + ' eine Tonne zu viel'); ok(P.werteBestellung(s, w(sum(s.bedarf))).stufe === 'daneben', wo + ' viel zu viel'); });
  /* Zusage durch Durchprobieren: so lange bauen, bis ein Tank nicht mehr reicht */
  let x = 0; const T = s.T1.slice(); while (T.every((t, k) => t >= s.satz1[k])) { T.forEach((t, k) => { T[k] -= s.satz1[k]; }); x++; }
  ok(x === s.soll && P.werteZusage(s, x).stufe === 'gut' && P.werteZusage(s, x + 1).stufe === 'daneben' && P.werteZusage(s, x - 1).stufe === 'brauchbar' && P.werteZusage(s, fl(x * .7)).stufe === 'daneben', wo + ' beste Zusage');
  ok((s.eng === s.kl) === (l.engpass === 'klein') && s.eng !== undefined, wo + ' Engpass'); if (l.ereignis === 'leck') ok(s.vorher > s.soll && s.eng === s.leck, wo + ' Leck'); if (l.ereignis === 'harmlos') ok(s.vorher === s.soll && s.T1[s.leck] < s.T0[s.leck], wo + ' harmlos');
  s.q0.concat(s.q1).forEach(v => ok(v - fl(v) > .07 && v - fl(v) < .93, wo + ' knapp ' + v));
  const F = P.fragen(s); ok(F.length === 8 && F.reduce((a, f) => a + f.wert, 0) === 550 && F.filter(f => f.wert === 100).length === 3, wo + ' Zahl der Fragen'); ok(F.filter(f => f.ausfall).length === 1, wo + ' Ausfall ' + s.ausfall);
  /* Fehlende Spalte: Bis zur Lösung hat ZE genau dort Lücken, und kein Text vor der Lösung nennt eine der Zahlen. Sonst ist ZE immer vollständig. */
  { const f = F[0], offen = P.matrizen(s, false).ZE, l = s.luecke; ok((f.id === 'spalte') === (l !== null) && f.luecke === (l ?? undefined), wo + ' Lücke nur bei der neuen Frage'); ok(P.matrizen(s, true).ZE.join() === s.ZE.join() && P.matrizen(s, false).RZ.join() === s.RZ.join(), wo + ' nach der Lösung vollständig');
    if (l === null) ok(!luecke(offen), wo + ' Lücke ohne Frage');
    else { const L = s.ZE.map(r => r[l]), fremd = s.ZE.map(r => r[1 - l]); if (L.includes(0)) mitNull++; ok(offen.every((r, i) => r[l] === null && r[1 - l] === s.ZE[i][1 - l]), wo + ' Lücke an der falschen Stelle'); ok(f.soll.join() === L.join() && f.soll.length === 3, wo + ' Sollwert der Spalte');
      ok(![f.frage, f.tipp, P.rueckmeldung(f, fremd), P.rueckmeldung(f, L.map((v, i) => v + (i ? 0 : 1)))].some(x => /[1-9]/.test(x)), wo + ' Text verrät eine Zahl'); ok(/^Das sind hier die Zahlen für ein (Wohn|Labor)modul\./.test(P.rueckmeldung(f, fremd)), wo + ' falsches Modul erkannt'); } }
  for (const f of F) { ids[f.id] = (ids[f.id] || 0) + 1; if (f.ausfall) aus[f.id] = (aus[f.id] || 0) + 1;
    ok(Kern.stimmt(f, f.soll) && f.soll.every(v => Number.isInteger(v) && v >= 0) && f.soll.some(v => v > 0), wo + ' ' + f.id + ' Sollwert ' + f.soll);
    ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], wo + ' ' + f.id + ' ' + k)); f.bekannt.forEach(b => textOk(P.rueckmeldung(f, b.wert), wo + ' ' + f.id)); textOk(P.rueckmeldung(f, f.soll.map(v => v + 1)), wo); textOk(P.rueckmeldung(f, f.soll.map(v => 3 * v + 9)), wo);
    if (f.soll.length > 1) textOk(P.rueckmeldung(f, f.soll.map((v, j) => v + (j ? 0 : 1))), wo); }
  for (const g of Object.keys(R1)) { const v = R1[g](s), e = P.werteBestellung(s, v); E1[g] = (E1[g] || 0) + Kern.STUFEN[e.stufe]; const b = P.berichtBestellung(s, e); [b.kopf, b.satz, b.wahl, b.rechnung, ...b.zeilen.flat()].forEach(t => textOk(t, wo + ' Bericht 1')); }
  for (const v of [s.fehlt, s.fehlt.map(v => v + 1), s.fehlt.map(v => Math.max(0, v - 1))]) { const b = P.berichtBestellung(s, P.werteBestellung(s, v)); [b.kopf, b.satz, b.wahl, b.rechnung, ...b.zeilen.flat()].forEach(t => textOk(t, wo + ' Bericht 1')); }
  for (const g of Object.keys(R2)) E2[g] = (E2[g] || 0) + Kern.STUFEN[P.werteZusage(s, R2[g](s)).stufe];
  for (const v of [0, 1, s.soll - 1, s.soll, s.soll + 1, s.vorher, 500, ...Object.values(R2).map(f => f(s))]) { const b = P.berichtZusage(s, P.werteZusage(s, v)); [b.kopf, b.satz, b.wahl, b.rechnung, ...b.zeilen.flat()].forEach(t => textOk(t, wo + ' Bericht 2')); }
  (faelle[m.key] = faelle[m.key] || new Set()).add([s.m, s.lager, s.T1].join()); (zusagen[m.key] = zusagen[m.key] || []).push(s.soll);
  roh.push({ RZ: s.RZ, ZE: s.ZE, m: s.m, lager: s.lager, v0: s.v0, v1: s.v1, T0: s.T0, T1: s.T1, fehlt: s.fehlt, soll: s.soll, eng: s.eng, vorher: s.vorher, platz: s.platz, bedarf: s.bedarf, teile: s.teile, y: s.y, k7: s.k7, k8: s.k8, stueck: s.stueck, frei: s.frei, rate: s.rate, offen: P.matrizen(s, false).ZE, fragen: F.map(f => [f.id, f.soll, f.frage, f.weg]) });
}
ok(Kern.parse('12 t') === 12 && Kern.parse('1 340') === 1340 && Kern.parse('') === null && Kern.parse('17,9') === 17.9, 'Eingabe lesen'); ok(Kern.rechne('1340/66') > 20.3 && Kern.rechne('2+') === null, 'Rechner');
ok(OPS.mal.rechne([[1, 2], [3, 4]], [[5], [6]]).M.join() === '17,39' && /links 3 Spalten, rechts 2 Zeilen/.test(OPS.mal.rechne([[1, 2, 3]], [[1], [2]]).fehler) && OPS.mal.name('RZ', 'ZE') === 'RZ·ZE' && luecke([[1, null]]) && !luecke([[1, 0]]) && mal([[1, 2]], [[3], [4]]).join() === '11', 'Matrizenrechner');
ok(mitNull > 0 && mitNull < ids.spalte, 'Spalten mit und ohne 0');
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids), 'Rechnerausfall', JSON.stringify(aus));
console.log('Fehlende Spalte in', ids.spalte, 'Partien, davon mit einer 0:', mitNull);
console.log('Summe täuscht in', Math.round(100 * summeTaeuscht / mitMangel), '% der Partien mit Fehlmenge');
for (const k in zusagen) console.log(k, 'höchste Zusage', Math.min(...zusagen[k]), 'bis', Math.max(...zusagen[k]) + ',', faelle[k].size, 'verschiedene Zahlensätze von', n / 3);
const mittel = E => Object.entries(E).map(([k, v]) => `${k} ${Math.round(v / n)}`).join(', ');
console.log('Bestellung ohne Rechnung, Punkte im Mittel (von 100):', mittel(E1)); console.log('Zusage:', mittel(E2));
schluss(roh);
