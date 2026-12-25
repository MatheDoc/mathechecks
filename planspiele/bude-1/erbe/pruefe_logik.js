/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/bude-1/erbe/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte; pruefe_logik.py rechnet sie unabhängig nach. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../bude-gemeinsam/glueck.js'), { fehler, ok, textOk, schluss } = pruefer(/  |\.\.|\. \.|−−|\+−|−0(?![,\d])/), JE = 120, roh = [], ids = {}, saetze = {}, sum1 = {}, sum2 = {}; let n = 0;
/* Rateregeln: welche Entscheidung sie treffen und was sie im Mittel bringen */
const ab = (s, x) => Math.floor(x / s.st + 1e-9) * s.st, R1 = { 'Krauses Wert lassen': s => s.a0, 'Krause minus 20 %': s => ab(s, .8 * s.a0), 'Trostpreise vergessen': s => ab(s, s.N * (s.e - s.m)), 'aufgerundet': s => s.a1 + s.st, 'fair': s => ab(s, s.N * s.e - s.k * s.t), 'sechsmal der Einsatz': s => 6 * s.e };
const R2 = { 'lassen': s => s.a1, 'eine Stufe senken': s => s.a1 - s.st, 'um ein Viertel senken': s => ab(s, .75 * s.a1), 'halbieren': s => ab(s, .5 * s.a1), 'wie am Winterfest': s => s.aw };
for (const r of P.RAEDER) for (const l of Kern.alleFaelle(P.FAELLE)) for (let i = 0; i < JE; i++) {
  const s = P.ziehe(r.key, l.erbe, l.merkblatt, 1000 * i + 17), wo = [r.key, l.erbe, l.merkblatt, i].join('/'); n++;
  /* beste Entscheidungen durch Durchprobieren aller Stufen */
  const stufen = Array.from({ length: 300 }, (_, j) => (j + 1) * s.st).filter(a => a > s.t), geht = a => s.n * P.K(s, a).E >= s.ziel - 1e-9, best1 = Math.max(...stufen.filter(geht)), best2 = Math.max(...stufen.filter(a => geht(a) && P.K(s, a).sd <= s.grenze));
  ok(best1 === s.a1 && P.werte1(s, best1).stufe === 'gut', wo + ' Entscheidung 1'); ok(best2 === s.a2 && P.werte2(s, best2).stufe === 'gut', wo + ' Entscheidung 2 ' + best2 + ' ' + s.a2);
  ok((l.erbe === 'hoch') === (s.a0 > s.a1) && (l.erbe === 'passt') === (s.a0 === s.a1) && (l.merkblatt === 'bleibt') === (s.a1 === s.a2), wo + ' Lage');
  for (const [w, b] of [[P.werte1, best1], [P.werte2, best2]]) ok(w(s, b + s.st).stufe === 'daneben' && w(s, b - s.st).stufe === 'brauchbar' && w(s, b - 2 * s.st).stufe === 'daneben', wo + ' Stufen der Wertung');
  ok(s.pech < 0 && s.fr + s.vor + s.nach === s.n && s.nach > 0, wo + ' Tage');
  const nW = P.werte2(s, s.a2).risiko; ok(l.merkblatt === 'bleibt' || nW < P.werte2(s, s.a1).risiko, wo + ' Risiko sinkt nicht'); ok(s.e - P.K(s, s.a1).E < P.K(s, s.a1).sd, wo + ' Niete weiter weg als eine Standardabweichung');
  const F = P.fragen(s); ok(F.length === 8 && F.filter(f => f.wert === 100).length === 3 && F.reduce((a, f) => a + f.wert, 0) === 550, wo + ' Zahl der Fragen');
  for (const f of F) { ids[f.id] = (ids[f.id] || 0) + 1; const v = f.soll; ok(Kern.stimmt(f, Math.round(v * 100) / 100) && Math.abs(v) > 0.009, wo + ' ' + f.id + ' Sollwert ' + v);
    ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], wo + ' ' + f.id + ' ' + k)); ok(!/Erwartungswert|Standardabweichung|Varianz|Verteilung|Zufallsgröße/.test(f.frage), wo + ' ' + f.id + ' Fachbegriff in der Frage');
    [...f.bekannt.map(b => b.wert), v + 1, 3 * v + 9, -v, v * 1.01].forEach(x => { if (!Kern.stimmt(f, x)) textOk(P.rueckmeldung(f, x), wo + ' ' + f.id); }); }
  const T = P.erlebe(s), texte = (b, t) => [b.kopf, b.satz, b.wahl, b.rechnung, b.titel, ...b.zeilen.flat()].forEach(x => textOk(x, wo + t));
  for (const a of [s.a1, s.a1 - s.st, s.a1 - 3 * s.st, s.a1 + s.st, 2 * s.a1, s.a0]) texte(P.bericht1(s, P.werte1(s, a), T.freitag), ' Bericht 1');
  for (const a of [s.a2, s.a2 - s.st, s.a2 - 2 * s.st, s.a2 + s.st, 2 * s.a1, s.a1]) texte(P.bericht2(s, P.werte2(s, a), T.samstag), ' Bericht 2');
  for (const g in R1) sum1[g] = (sum1[g] || 0) + Kern.STUFEN[P.werte1(s, R1[g](s)).stufe]; for (const g in R2) sum2[g] = (sum2[g] || 0) + Kern.STUFEN[P.werte2(s, R2[g](s)).stufe];
  (saetze[r.key] = saetze[r.key] || new Set()).add([s.N, s.k, s.t, s.m, s.n, s.a0, s.faktor, s.aw].join());
  const { e, st, N, k, t, a0, a1, a2, ziel, faktor, grenze, vor, nach, H, pech, aw, tw, selten } = s; roh.push({ e, st, N, k, t, a0, a1, a2, n: s.n, m: s.m, ziel, faktor, grenze, vor, nach, H, T: s.T, pech, aw, tw, selten, risiko: [P.werte2(s, a1).risiko, nW], fragen: F.map(f => [f.id, f.soll, f.frage, f.weg]) });
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids)); for (const k in saetze) { const L = roh.filter((_, i) => P.RAEDER[Math.floor(i / (n / 3))].key === k), g = f => { const x = L.map(f); return Math.min(...x) + ' bis ' + Math.max(...x); }; console.log(k + ':', saetze[k].size, 'verschiedene Zahlensätze von', n / 3 + ', Hauptgewinn', g(s => s.a1) + ', Faktor', g(s => s.faktor)); }
const mittel = E => Object.entries(E).map(([k, v]) => `${k} ${Math.round(v / n)}`).join(', ');
console.log('Raten, Punkte im Mittel (von 100). Entscheidung 1:', mittel(sum1)); console.log('Entscheidung 2:', mittel(sum2)); schluss(roh);
