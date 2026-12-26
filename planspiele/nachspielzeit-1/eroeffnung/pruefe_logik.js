/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/nachspielzeit-1/eroeffnung/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../nachspielzeit-gemeinsam/klienten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0Jahre|[^}\d]\d\.\d/), JE = 1000, roh = [], ids = {}, pkt = Kern.STUFEN; let n = 0;
const r2 = v => Math.round(v * 100) / 100, L = v => [v].flat();
for (const m of P.LAEDEN) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), liste = [], t0 = performance.now();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.kredit, 1000 * i + 17), wo = [m.key, l.kredit, i].join('/'); n++; liste.push(s); arten.add([s.A, s.n, s.p, s.B, s.n2].join());
    ok(l.kredit === 'reicht' ? s.B < s.K0 && s.n2 < s.n : s.B > s.K0 && s.n2 > s.n, wo + ' Fall'); ok(s.soll < s.A && s.P + s.U - s.E === s.B && s.P > 0, wo + ' Bereich');
    /* Lösungen Jahr für Jahr nachgespielt */
    for (const [K, A, j] of [[s.K0, s.A, s.n], [s.B, s.soll, s.n2]]) { let r = K; for (let k = 0; k < j; k++) r = r * s.q - A; ok(Math.abs(r) < .01, wo + ' Kredit läuft nicht auf 0'); }
    ok(s.plan[2][4] === 0 && s.plan.every((z, j) => Math.abs(z[1] + z[2] - z[3]) < 1e-6 && Math.abs(z[0] - z[2] - z[4]) < 1e-6 && (!j || z[0] === s.plan[j - 1][4])), wo + ' Tilgungsplan');
    const F = P.fragen(s); ok(F.length === 7 && F.filter(q => q.wert === Kern.GROSS).length === 2, wo + ' Fragen');
    F.forEach((q, j) => { ids[q.id] = (ids[q.id] || 0) + 1; ok(P.LEUTE[q.wer], wo + ' Person'); ok(!j || F[j - 1].wer !== q.wer, wo + ' zweimal dieselbe Person'); if (q.wert === Kern.GROSS) ok(F[j - 1].wert === Kern.KLEIN && (!F[j + 1] || F[j + 1].wert === Kern.KLEIN), wo + ' zwei große hintereinander');
      ok(L(q.soll).every(isFinite) && Kern.stimmt(q, q.soll) && Kern.stimmt(q, L(q.soll).map(r2)), `${wo} ${q.id} ${q.soll}`); if (q.einheit === 'Jahre') ok(Kern.stimmt(q, Math.round(q.soll * 10) / 10), `${wo} ${q.id} auf eine Stelle`);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], `${wo} ${q.id} ${k}`)); q.bekannt.forEach(b => { ok(!Kern.stimmt(q, b.wert), `${wo} ${q.id}: „${b.name}“ gilt als richtig`); textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id); }); textOk(P.rueckmeldung(q, L(q.soll).map(v => v * 2 + 9)), wo); });
    /* Punkte naheliegender Fehler */
    const { A, q, p, B, n2 } = s, N = s.n, E1 = { 'Onkel Ralle': s.bauch1, 'Endwert statt Barwert': A * (q ** N - 1) / (q - 1), 'einfache Zinsen': N * A / (1 + N * p / 100), 'was fehlt': B, 'ein Jahr zu viel': A / P.faktor(q, N + 1) }, E2 = { 'Onkel Ralle': s.bauch2, 'ohne Zinsen': B / n2, 'Schulden aufgezinst durch Jahre': B * q ** n2 / n2, 'alte Laufzeit': B * P.faktor(q, N), 'höchste Zahlung': A, 'Zahlung aus der Frage': s.aw, 'ein Jahr zu viel': B * P.faktor(q, n2 + 1) };
    ok(P.stufe(r2(s.K0), s.K0) === 'gut' && P.stufe(r2(s.soll), s.soll) === 'gut', wo + ' beste'); ok(P.stufe(s.bauch1, s.K0) === 'daneben' && P.stufe(s.bauch2, s.soll) === 'daneben', wo + ' Rat von Ralle');
    for (const [E, w, b, pf, best] of [[E1, P.werteKredit, P.berichtKredit, 'E1 ', s.K0], [E2, P.werteVertrag, P.berichtVertrag, 'E2 ', s.soll]]) { for (const [k, v] of Object.entries(E)) { const e = w(s, r2(v)); plus(pf + k, pkt[e.stufe]); const R = b(s, e); textOk(Object.values(R), `${wo} ${pf}${k}`); ok(R.zeilen.filter(z => z[z.length - 1] === 'deine').length === 1, wo + ' Tabelle'); }
      for (const f of [1, .97, 1.03, .1, .5, 1.001, 3]) textOk(Object.values(b(s, w(s, r2(best * f)))), `${wo} ${pf}${f}`); }
    roh.push({ key: m.key, ...l, ...Object.fromEntries(['A', 'n', 'p', 'K0', 'bauch1', 'B', 'n2', 'soll', 'bauch2', 'E', 'U', 'P', 'G', 'pm', 'Am', 'plan', 'aw', 'n3', 'x'].map(k => [k, s[k]])), fragen: F.map(f => [f.id, f.soll, f.weg]), rechnung: [P.berichtKredit(s, P.werteKredit(s, 1000)).rechnung, P.berichtVertrag(s, P.werteVertrag(s, 1000)).rechnung] });
  }
  /* Schätzen: bester fester Anteil an einer naheliegenden Größe */
  const zeit = (performance.now() - t0) / JE, best = (g, soll) => { let b = [0, 0]; for (let f = .05; f < 2.5; f += .01) { const w = liste.reduce((a, s) => a + pkt[P.stufe(f * g(s), soll(s))], 0) / JE; if (w > b[0]) b = [w, f]; } return `${Math.round(b[0])} (mal ${b[1].toFixed(2)})`; };
  console.log(`${m.key} ${l.kredit}: ${arten.size} verschiedene Zahlensätze, ${zeit.toFixed(1)} ms je Partie\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', ')
    + `\n   Schätzen: E1 vom Produkt ${best(s => s.bauch1, s => s.K0)}, von der Lücke ${best(s => s.B, s => s.K0)}, E2 von der höchsten Zahlung ${best(s => s.A, s => s.soll)}, von Kredit durch Jahre ${best(s => s.B / s.n2, s => s.soll)}`);
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
