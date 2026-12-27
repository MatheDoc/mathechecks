/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/bude-1/plakat/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte; pruefe_logik.py rechnet sie unabhängig nach. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../bude-gemeinsam/glueck.js'), { fehler, ok, textOk, schluss } = pruefer(/  |\.\.|\. \.|−−|\+−|−0(?![,\d])|\b1 Felder/), JE = 150, roh = [], ids = {}, saetze = {}, sum1 = {}, sum2 = {}, STUFEN = Kern.STUFEN; let n = 0;
/* Rateregeln und typische Fehler: welche Entscheidung sie treffen und was sie im Mittel bringen. Ungültiges zählt 0. */
const st = x => Math.ceil(x / P.ST - 1e-7) * P.ST, R1 = {
  'halb und halb': s => [Math.ceil(s.g / 2), Math.floor(s.g / 2)], 'zwei Drittel klein': s => [s.g - Math.round(s.g / 3), Math.round(s.g / 3)], 'drei Viertel klein': s => [s.g - Math.round(s.g / 4), Math.round(s.g / 4)], 'Probe lassen': s => [s.x0, s.y0], 'nur zwei große': s => [s.g - 2, 2],
  'Preise vertauscht': s => [s.y, s.x], 'Rest statt Rückzahlung': s => loese(s, s.g, (1 - s.q) * s.e * s.N), 'Einsatz vergessen': s => loese(s, s.g, s.q * s.N), 'Nieten und Gewinne verwechselt': s => loese(s, s.N - s.g, s.S), 'alles zurück': s => loese(s, s.g, s.e * s.N) };
const loese = (s, g, S) => { const y = (S - s.a * g) / (s.b - s.a); return [g - y, y]; };
const R2 = { 'großer Preis bleibt': s => s.b, 'wie Krause': s => s.X, 'doppelter kleiner Preis': s => 2 * s.a, 'dreifacher Einsatz': s => 3 * s.e, 'vierfacher Einsatz': s => 4 * s.e, 'nur ein Pfad': s => s.pfad, 'nur der andere Pfad': s => s.pfad2, 'alles zurück': s => s.fair, 'kleinen Preis vergessen': s => st(s.q * s.e / s.P.beide), 'abgerundet': s => Math.floor(s.roh / P.ST + 1e-7) * P.ST, 'zweites Rad wie das erste': s => st((s.q * s.e - s.a * 2 * s.p * (1 - s.p)) / s.p ** 2) };
const gueltig = (s, [x, y]) => Kern.ganz(x) && Kern.ganz(y) && x + y <= s.N;
for (const r of P.RAEDER) for (const l of Kern.alleFaelle(P.FAELLE)) for (let i = 0; i < JE; i++) {
  const s = P.ziehe(r.key, l.plakat, l.zweit, 1000 * i + 17), wo = [r.key, l.plakat, l.zweit, i].join('/'); n++;
  /* Entscheidung 1 durch Durchprobieren aller Aufteilungen: Felderzahl wie versprochen, Rückzahlung mindestens wie versprochen, so billig wie möglich */
  let best = null; const gut = []; for (let x = 0; x <= s.N; x++) for (let y = 0; x + y <= s.N; y++) { const w = P.werte1(s, x, y), Q = (s.a * x + s.b * y) / (s.N * s.e); if (x + y === s.g && Q >= s.q - 1e-9 && (!best || Q < best.Q)) best = { x, y, Q }; if (w.stufe === 'gut') gut.push(x + '/' + y); ok(w.stufe === 'daneben' || (w.stimmt && w.genug), wo + ' Wertung 1'); }
  ok(best.x === s.x && best.y === s.y && gut.join() === s.x + '/' + s.y && Math.abs(best.Q - s.q) < 1e-9, wo + ' Entscheidung 1');
  /* Entscheidung 2 durch Durchprobieren aller Stufen */
  let w2 = P.ST; while (s.a * s.P.eins + w2 * s.P.beide < s.q * s.e - 1e-9) w2 += P.ST; ok(w2 === s.a2 && P.werte2(s, w2).stufe === 'gut', wo + ` Entscheidung 2 ${w2} ${s.a2}`);
  ok(P.werte2(s, w2 + P.ST).stufe === 'brauchbar' && P.werte2(s, w2 + 2 * P.ST).stufe === 'daneben' && P.werte2(s, w2 - P.ST).stufe === 'daneben', wo + ' Stufen 2'); ok(Math.abs(s.P.beide + s.P.eins + s.P.keiner - 1) < 1e-12, wo + ' Baum'); ok((l.zweit === 'eigen') === (s.N === s.N2 && s.g === s.g2) || s.N2 !== s.N, wo + ' Fall');
  for (const k of ['pfad', 'pfad2', 'fair']) ok(P.werte2(s, s[k]).stufe === 'daneben', wo + ' ' + k);
  const F = P.fragen(s); ok(F.length === 8 && F.filter(f => f.wert === 100).length === 3 && F.filter(f => f.zwei).length === 4, wo + ' Zahl der Fragen');
  for (const f of F) { ids[f.id] = (ids[f.id] || 0) + 1; const v = f.soll; ok(Kern.stimmt(f, Math.round(v * 100) / 100) && v > 0.9 * (f.einheit === '€' ? 0.5 : 1), wo + ' ' + f.id + ' Sollwert ' + v); if (f.einheit === '%') ok(v < 100, wo + ' ' + f.id + ' über 100 %');
    ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], wo + ' ' + f.id + ' ' + k)); ok(!/Erwartungswert|Verteilung|Zufallsgröße|Pfad|Gleichung/.test(f.frage), wo + ' ' + f.id + ' Fachbegriff in der Frage');
    [...f.bekannt.map(b => b.wert), v + 1, 3 * v + 9, -v, v * 1.02].forEach(x => { if (!Kern.stimmt(f, x)) textOk(P.rueckmeldung(f, x), wo + ' ' + f.id); }); }
  const texte = (b, t) => [b.kopf, b.satz, b.wahl, b.rechnung, b.titel, ...b.zeilen.flat()].forEach(x => textOk(x, wo + t));
  for (const [x, y] of [[s.x, s.y], [s.x - 1, s.y + 1], [s.x + 1, s.y - 1], [s.x0, s.y0], [s.y, s.x], [1, 1], [0, s.g], [s.N - s.g, 0]]) texte(P.bericht1(s, P.werte1(s, x, y), P.vormittag(s, x, y)), ' Bericht 1');
  for (const a of [s.a2, s.a2 + P.ST, s.a2 - P.ST, s.pfad, s.pfad2, s.fair, s.X, s.b]) if (a > s.a) texte(P.bericht2(s, P.werte2(s, a), P.nachmittag(s)), ' Bericht 2');
  for (const g in R1) { const w = R1[g](s); sum1[g] = (sum1[g] || 0) + (gueltig(s, w) ? STUFEN[P.werte1(s, ...w.map(Math.round)).stufe] : 0); } for (const g in R2) sum2[g] = (sum2[g] || 0) + (R2[g](s) > s.a ? STUFEN[P.werte2(s, R2[g](s)).stufe] : 0);
  (saetze[r.key] = saetze[r.key] || new Set()).add([s.N, s.g, s.a, s.b, s.q, s.N2, s.g2].join());
  const { e, N, g, x, y, a, b, q, x0, y0, N2, g2, a2, Nk, gk, X, n1, n2 } = s; roh.push({ key: r.key, ...l, e, N, g, x, y, a, b, q, x0, y0, N2, g2, a2, pfad: s.pfad, Nk, gk, X, n1, n2, fragen: F.map(f => [f.id, f.soll, f.frage, f.weg]), rechnung: [P.bericht1(s, P.werte1(s, x, y), [0]).rechnung, P.bericht2(s, P.werte2(s, a2), [[true, false]]).rechnung] });
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
for (const k in saetze) { const L = roh.filter(s => s.key === k), g = f => { const x = L.map(f); return Math.min(...x) + ' bis ' + Math.max(...x); }, viele = f => new Set(L.map(f)).size, D = {}; L.forEach(s => { D[s.y] = (D[s.y] || 0) + 1; }); console.log(`${k}: ${saetze[k].size} Zahlensätze von ${L.length}, Aufteilungen ${viele(s => s.x + '/' + s.y)}, große Felder ${JSON.stringify(D)}, Preis für zwei Treffer ${g(s => s.a2)} (${viele(s => s.a2)} verschiedene), über dem alten großen Preis in ${Math.round(100 * L.filter(s => s.a2 > s.b).length / L.length)} %`); }
const mittel = E => Object.entries(E).map(([k, v]) => `${k} ${Math.round(v / n)}`).join(', ');
console.log('Raten, Punkte im Mittel (von 100). Entscheidung 1:', mittel(sum1)); console.log('Entscheidung 2:', mittel(sum2)); schluss(roh);
