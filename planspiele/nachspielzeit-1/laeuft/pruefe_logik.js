/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/nachspielzeit-1/laeuft/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../nachspielzeit-gemeinsam/klienten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0Jahre|[^}\d]\d\.\d/), JE = 500, roh = [], ids = {}, pkt = Kern.STUFEN; let n = 0;
const r2 = v => Math.round(v * 100) / 100;
for (const w of P.KLIENTEN) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), liste = [], t0 = performance.now();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(w.key, l.zahltag, l.ende, 1000 * i + 17), wo = [w.key, l.zahltag, l.ende, i].join('/'); n++; liste.push(s); arten.add([s.S, s.n, s.p, s.E, s.m].join());
    ok(l.ende === 'frueher' ? s.m < s.n : s.m > s.n, wo + ' Fall'); ok(s.R >= s.r1 - 1e-6 && s.EW < s.S && s.n * s.E < s.S, wo + ' Bereich');
    /* Konto Jahr für Jahr */
    const konto = (r, N) => { let g = 0; for (let j = 0; j < N; j++) g = s.vor ? (g + r) * s.q : g * s.q + r; return g; }; ok(Math.abs(konto(s.r1, s.n) - s.S) < .01, wo + ' Zahlung'); ok(Math.abs(konto(s.R, s.m) - s.soll) < .01, wo + ' Zusage');
    const F = P.fragen(s); ok(F.length === 7 && F.filter(q => q.wert === Kern.GROSS).length === 2, wo + ' Fragen');
    F.forEach((q, j) => { ids[q.id] = (ids[q.id] || 0) + 1; ok(P.LEUTE[q.wer], wo + ' Person'); ok(!j || F[j - 1].wer !== q.wer, wo + ' zweimal dieselbe Person'); if (q.wert === Kern.GROSS) ok(F[j - 1].wert === Kern.KLEIN && (!F[j + 1] || F[j + 1].wert === Kern.KLEIN), wo + ' zwei große hintereinander');
      ok(isFinite(q.soll) && q.soll > 0 && Kern.stimmt(q, q.soll) && Kern.stimmt(q, r2(q.soll)), `${wo} ${q.id} ${q.soll}`); if (q.einheit !== '€') ok(Kern.stimmt(q, Math.round(q.soll * 10) / 10), `${wo} ${q.id} auf eine Stelle`);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], `${wo} ${q.id} ${k}`)); q.bekannt.forEach(b => { ok(!Kern.stimmt(q, b.wert), `${wo} ${q.id}: „${b.name}“ gilt als richtig`); textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id); }); textOk(P.rueckmeldung(q, q.soll * 2 + 9), wo); });
    /* Punkte naheliegender Fehler */
    const { S, q, R, vor } = s, N = s.n, M = s.m, E1 = { 'Onkel Ralle': S / N, 'anderer Zahltag': S / P.faktor(q, N, !vor), 'erste Idee': s.E, 'heutiger Wert geteilt': S / q ** N / N, 'ein Jahr zu wenig': S / P.faktor(q, N - 1, vor), 'ein Jahr zu viel': S / P.faktor(q, N + 1, vor) }, E2 = { 'Onkel Ralle': M * R, 'anderer Zahltag': R * P.faktor(q, M, !vor), 'altes Ziel': S, 'anteilig': S * M / N, 'eine Zahlung': R * q ** M, 'Betrag aus Frage 6': s.X, 'ein Jahr zu wenig': R * P.faktor(q, M - 1, vor) };
    ok(P.stufe(r2(s.r1), s.r1) === 'gut' && P.stufe(r2(s.soll), s.soll) === 'gut', wo + ' beste'); ok(P.stufe(S / N, s.r1) === 'daneben' && P.stufe(M * R, s.soll) === 'daneben', wo + ' Rat von Ralle');
    for (const [E, wf, b, pf, best] of [[E1, P.werteRate, P.berichtRate, 'E1 ', s.r1], [E2, P.werteSumme, P.berichtSumme, 'E2 ', s.soll]]) { for (const [k, v] of Object.entries(E)) { const e = wf(s, r2(v)); plus(pf + k, pkt[e.stufe]); const B = b(s, e); textOk(Object.values(B), `${wo} ${pf}${k}`); ok(B.zeilen.filter(z => z[z.length - 1] === 'deine').length === 1, wo + ' Tabelle'); }
      for (const f of [1, .97, 1.03, .1, .5, 1.001, 3]) textOk(Object.values(b(s, wf(s, r2(best * f)))), `${wo} ${pf}${f}`); }
    roh.push({ key: w.key, ...l, ...Object.fromEntries(['S', 'n', 'p', 'E', 'r1', 'R', 'm', 'soll', 'X', 'k', 'G'].map(k => [k, s[k]])), fragen: F.map(f => [f.id, f.soll, f.weg]), rechnung: [P.berichtRate(s, P.werteRate(s, 1000)).rechnung, P.berichtSumme(s, P.werteSumme(s, 1000)).rechnung] });
  }
  /* Schätzen: bester fester Anteil an einer naheliegenden Größe */
  const zeit = (performance.now() - t0) / JE, best = (g, soll) => { let b = [0, 0]; for (let f = .3; f < 3; f += .01) { const p = liste.reduce((a, s) => a + pkt[P.stufe(f * g(s), soll(s))], 0) / JE; if (p > b[0]) b = [p, f]; } return `${Math.round(b[0])} (mal ${b[1].toFixed(2)})`; };
  console.log(`${w.key} ${l.zahltag} ${l.ende}: ${arten.size} verschiedene Zahlensätze, ${zeit.toFixed(1)} ms je Partie\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', ') + `\n   Schätzen: E1 von Ziel durch Jahre ${best(s => s.S / s.n, s => s.r1)}, von der ersten Idee ${best(s => s.E, s => s.r1)}, E2 von den Einzahlungen ${best(s => s.m * s.R, s => s.soll)}, vom alten Ziel ${best(s => s.S, s => s.soll)}`);
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
