/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/nachspielzeit-1/laeuft/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../nachspielzeit-gemeinsam/klienten.js', '../../nachspielzeit-gemeinsam/renten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0Jahre|[^}\d]\d\.\d|Infinity/), JE = 500, roh = [], ids = {}, zusammen = {}, pkt = Kern.STUFEN; let n = 0;
const r2 = v => Math.round(v * 100) / 100;
for (const w of P.KLIENTEN) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), liste = [], t0 = performance.now();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(w.key, l.zahltag, l.vertrag, 1000 * i + 17), wo = [w.key, l.zahltag, l.vertrag, i].join('/'); n++; liste.push(s); arten.add([s.S, s.n, s.p, s.E, s.M, s.A].join());
    const { S, E, M, A, B, V, X, q, vor, vorW } = s, N = s.n, end = (n, v) => (q ** n - 1) / (q - 1) * (v ? q : 1), bar = (n, v) => end(n, v) / q ** n; ok(M < N && s.EW < S && N * E < S && X < B && B < M * A && M * A < V && A > s.r1 && s.t < M, wo + ' Bereich');
    /* Konto Jahr für Jahr */
    const spare = (r, n, v) => { let g = 0; for (let j = 0; j < n; j++) g = v ? (g + r) * q : g * q + r; return g; }; ok(Math.abs(spare(s.r1, N, vor) - S) < .01 && Math.abs(spare(A, M, vorW) - V) < .01, wo + ' Endwerte');
    ok(P.werteGrenze(s, B).konto.voll === M && P.werteGrenze(s, B).konto.rest === 0, wo + ' Barwert');
    const F = P.fragen(s); ok(F.length === 8 && F.filter(f => f.wert === Kern.GROSS).length === 2 && F[2].id === 'endwert', wo + ' Fragen');
    F.forEach((f, j) => { ids[f.id] = (ids[f.id] || 0) + 1; if (f.zusammen) zusammen[f.id] = (zusammen[f.id] || 0) + 1; ok(P.LEUTE[f.wer], wo + ' Person'); ok(!j || F[j - 1].wer !== f.wer, wo + ' zweimal dieselbe Person'); if (f.wert === Kern.GROSS) ok(F[j - 1].wert === Kern.KLEIN && (!F[j + 1] || F[j + 1].wert === Kern.KLEIN), wo + ' zwei große hintereinander');
      ok(isFinite(f.soll) && f.soll > 0 && Kern.stimmt(f, f.soll) && Kern.stimmt(f, r2(f.soll)), `${wo} ${f.id} ${f.soll}`); if (f.einheit !== '€') ok(Kern.stimmt(f, Math.round(f.soll * 10) / 10), `${wo} ${f.id} auf eine Stelle`);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], `${wo} ${f.id} ${k}`)); f.bekannt.forEach(b => textOk(P.rueckmeldung(f, b.wert), wo + ' ' + f.id)); textOk(P.rueckmeldung(f, f.soll * 2 + 9), wo); });
    /* Punkte naheliegender Fehler */
    const E1 = { 'Onkel Ralle': S / N, 'anderer Zahltag': S / end(N, !vor), 'erste Idee': E, Barwertformel: S / bar(N, vor), 'ein Jahr zu wenig': S / end(N - 1, vor), 'ein Jahr zu viel': S / end(N + 1, vor) }, E2 = { 'Onkel Ralle': M * A, 'anderer Zahltag': A * bar(M, !vorW), Angebot: X, Endwert: V, 'Zahltag des Sparplans': A * bar(M, vor), 'Summe abgezinst': M * A / q ** M, Sparziel: S, 'ein Jahr zu wenig': A * bar(M - 1, vorW) };
    ok(P.stufe(r2(s.r1), s.r1) === 'gut' && P.stufe(r2(B), B) === 'gut', wo + ' beste'); ok(P.stufe(S / N, s.r1) === 'daneben' && P.stufe(M * A, B) === 'daneben', wo + ' Rat von Ralle');
    for (const [E, wf, b, pf, best] of [[E1, P.werteRate, P.berichtRate, 'E1 ', s.r1], [E2, P.werteGrenze, P.berichtGrenze, 'E2 ', B]]) { for (const [k, v] of Object.entries(E)) { const e = wf(s, r2(v)); plus(pf + k, pkt[e.stufe]); const T = b(s, e); textOk(Object.values(T), `${wo} ${pf}${k}`); ok(T.zeilen.filter(z => z[z.length - 1] === 'deine').length === 1, wo + ' Tabelle'); }
      if (pf === 'E2 ') ok(wf(s, r2(best)).konto.rest === 0 && wf(s, r2(best)).konto.leer == null, wo + ' ' + pf + 'Lauf geht auf'); for (const f of [1, .97, 1.03, .1, .5, 1.001, 3]) textOk(Object.values(b(s, wf(s, r2(best * f)))), `${wo} ${pf}${f}`); }
    roh.push({ key: w.key, ...l, ...Object.fromEntries(['S', 'n', 'p', 'E', 'r1', 'M', 'A', 'B', 'V', 'X', 't'].map(k => [k, s[k]])), fragen: F.map(f => [f.id, f.soll, f.weg]), rechnung: [P.berichtRate(s, P.werteRate(s, 1000)).rechnung, P.berichtGrenze(s, P.werteGrenze(s, 1000)).rechnung].map(t => t.replace(/<[^>]+>/g, ' ')) });
  }
  /* Schätzen: bester fester Anteil an einer naheliegenden Größe */
  const zeit = (performance.now() - t0) / JE, best = (g, soll) => { let b = [0, 0]; for (let f = .3; f < 3; f += .01) { const p = liste.reduce((a, s) => a + pkt[P.stufe(f * g(s), soll(s))], 0) / JE; if (p > b[0]) b = [p, f]; } return `${Math.round(b[0])} (mal ${b[1].toFixed(2)})`; };
  console.log(`${w.key} ${l.zahltag} ${l.vertrag}: ${arten.size} verschiedene Zahlensätze, ${zeit.toFixed(1)} ms je Partie\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', ') + `\n   Schätzen: E1 von Ziel durch Jahre ${best(s => s.S / s.n, s => s.r1)}, von der ersten Idee ${best(s => s.E, s => s.r1)}, E2 von der Summe ${best(s => s.M * s.A, s => s.B)}, vom Angebot ${best(s => s.X, s => s.B)}`);
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids)); console.log('Fehlerwert fällt mit der Lösung zusammen', JSON.stringify(zusammen));
schluss(roh);
