/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/nachspielzeit-1/rente34/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../nachspielzeit-gemeinsam/klienten.js', '../../nachspielzeit-gemeinsam/renten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0Jahre|[^}\d]\d\.\d|Infinity/), JE = 500, roh = [], ids = {}, zusammen = {}, pkt = Kern.STUFEN; let n = 0;
const r2 = v => Math.round(v * 100) / 100;
for (const w of P.KLIENTEN) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), liste = [], t0 = performance.now();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(w.key, l.rente, l.werbung, 1000 * i + 17), wo = [w.key, l.rente, l.werbung, i].join('/'); n++; liste.push(s); arten.add([s.K, s.N, s.p, s.W, s.M, s.A].join());
    const { K, W, N, M, A, V, Z, t, rn, q, vor, vorW } = s, end = (n, v) => (q ** n - 1) / (q - 1) * (v ? q : 1), bar = (n, v) => end(n, v) / q ** n; ok(W > s.r1 && t < N - 6 && Z > V && rn > A, wo + ' Bereich');
    /* Konto Jahr für Jahr */
    const D = P.werteDauer(s, t); ok(D.konto.voll === Math.floor(t) && D.konto.rest === 0, `${wo} volle Auszahlungen ${t}`);
    const spare = (r, n, v) => { let g = 0; for (let j = 0; j < n; j++) g = v ? (g + r) * q : g * q + r; return g; }; ok(Math.abs(spare(A, M, vorW) - V) < .01 && Math.abs(spare(rn, M, vorW) - Z) < .01 && Math.abs(spare(A, s.k, vorW) - s.G) < .006, wo + ' Endwerte');
    const F = P.fragen(s); ok(F.length === 7 && F.filter(f => f.wert === Kern.GROSS).length === 2 && F[2].id === 'rente' && F[5].id === 'endwert', wo + ' Fragen');
    F.forEach((f, j) => { ids[f.id] = (ids[f.id] || 0) + 1; if (f.zusammen) zusammen[f.id] = (zusammen[f.id] || 0) + 1; ok(P.LEUTE[f.wer], wo + ' Person'); ok(!j || F[j - 1].wer !== f.wer, wo + ' zweimal dieselbe Person'); if (f.wert === Kern.GROSS) ok(F[j - 1].wert === Kern.KLEIN && (!F[j + 1] || F[j + 1].wert === Kern.KLEIN), wo + ' zwei große hintereinander');
      ok(isFinite(f.soll) && f.soll > 0 && Kern.stimmt(f, f.soll) && Kern.stimmt(f, r2(f.soll)), `${wo} ${f.id} ${f.soll}`); if (f.einheit !== '€') ok(Kern.stimmt(f, Math.round(f.soll * 10) / 10), `${wo} ${f.id} auf eine Stelle`);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], `${wo} ${f.id} ${k}`)); f.bekannt.forEach(b => textOk(P.rueckmeldung(f, b.wert), wo + ' ' + f.id)); textOk(P.rueckmeldung(f, f.soll * 2 + 9), wo); });
    /* wer mit gerundeten Ergebnissen weiterrechnet, liegt richtig */
    ok(Kern.stimmt(F[3], F[3].id === 'weniger' ? W - r2(s.r1) : 100 * r2(s.r1) / W) && Kern.stimmt(F[6], F[6].id === 'fehlt' ? Z - r2(V) : r2(V) - M * A), wo + ' gerundet weiter');
    /* Punkte naheliegender Fehler */
    const zeit = (v, w = W) => Math.log(w * (v ? q : 1) / (w * (v ? q : 1) - K * (q - 1))) / Math.log(q), E1 = { 'Onkel Ralle': K / W, 'anderer Zahltag': zeit(!vor), Endwertformel: Math.log(K * (q - 1) / (W * (vor ? q : 1)) + 1) / Math.log(q), Plan: N, Alter: P.ALTER + t, 'eine Zahlung': Math.log(K / W) / Math.log(q), 'auf ganze Jahre': Math.round(t) }, E2 = { 'Onkel Ralle': Z / M, 'anderer Zahltag': Z / end(M, !vorW), Barwertformel: Z / bar(M, vorW), 'Zahltag der Rente': Z / end(M, vor), 'altes Angebot': A, 'Fehlbetrag verteilt': A + (Z - V) / M, 'ein Jahr zu wenig': Z / end(M - 1, vorW) };
    ok(P.stufeZeit(Math.round(t * 10) / 10, t) === 'gut' && P.stufeZeit(r2(t), t) === 'gut' && P.stufe(r2(rn), rn) === 'gut', wo + ' beste'); ok(P.stufeZeit(K / W, t) === 'daneben' && P.stufe(Z / M, rn) === 'daneben', wo + ' Rat von Ralle'); ok(P.stufeZeit(E1['anderer Zahltag'], t) !== 'gut' && P.stufe(E2['anderer Zahltag'], rn) !== 'gut', wo + ' Zahltag');
    for (const [E, wf, b, pf, best] of [[E1, P.werteDauer, P.berichtDauer, 'E1 ', t], [E2, P.werteForderung, P.berichtForderung, 'E2 ', rn]]) { for (const [k, v] of Object.entries(E)) { const e = wf(s, r2(v)); plus(pf + k, pkt[e.stufe]); const T = b(s, e); textOk(Object.values(T), `${wo} ${pf}${k}`); ok(T.zeilen.filter(z => z[z.length - 1] === 'deine').length === 1, wo + ' Tabelle'); }
      for (const f of [1, .97, 1.03, .1, .5, 1.001, 3]) textOk(Object.values(b(s, wf(s, r2(best * f)))), `${wo} ${pf}${f}`); }
    roh.push({ key: w.key, ...l, ...Object.fromEntries(['K', 'W', 'p', 't', 'N', 'r1', 'M', 'A', 'V', 'Z', 'rn', 'k', 'G'].map(k => [k, s[k]])), fragen: F.map(f => [f.id, f.soll, f.weg]), rechnung: [P.berichtDauer(s, P.werteDauer(s, 10)).rechnung, P.berichtForderung(s, P.werteForderung(s, 1000)).rechnung].map(t => t.replace(/<[^>]+>/g, ' ')) });
  }
  /* Schätzen: bester fester Anteil an einer naheliegenden Größe */
  const zeit = (performance.now() - t0) / JE, best = (g, soll, st = P.stufe) => { let b = [0, 0]; for (let f = .3; f < 3; f += .01) { const p = liste.reduce((a, s) => a + pkt[st(f * g(s), soll(s))], 0) / JE; if (p > b[0]) b = [p, f]; } return `${Math.round(b[0])} (mal ${b[1].toFixed(2)})`; };
  console.log(`${w.key} ${l.rente} ${l.werbung}: ${arten.size} verschiedene Zahlensätze, ${zeit.toFixed(1)} ms je Partie\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', ') + `\n   Schätzen: E1 von Ralles Zeit ${best(s => s.K / s.W, s => s.t, P.stufeZeit)}, vom Plan ${best(s => s.N, s => s.t, P.stufeZeit)}, E2 von Ralles Forderung ${best(s => s.Z / s.M, s => s.rn)}, vom Angebot ${best(s => s.A, s => s.rn)}`);
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids)); console.log('Fehlerwert fällt mit der Lösung zusammen', JSON.stringify(zusammen));
schluss(roh);
