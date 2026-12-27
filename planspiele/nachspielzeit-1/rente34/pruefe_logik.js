/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/nachspielzeit-1/rente34/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../nachspielzeit-gemeinsam/klienten.js', '../../nachspielzeit-gemeinsam/renten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0Jahre|[^}\d]\d\.\d|Infinity/), JE = 500, roh = [], ids = {}, zusammen = {}, pkt = Kern.STUFEN; let n = 0;
const r2 = v => Math.round(v * 100) / 100;
for (const w of P.KLIENTEN) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), liste = [], t0 = performance.now();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(w.key, l.rente, l.werbung, 1000 * i + 17), wo = [w.key, l.rente, l.werbung, i].join('/'); n++; liste.push(s); arten.add([s.K, s.N, s.p, s.W, s.M, s.A].join());
    const { K, W, N, R, M, A, V, Z, q, vor, vorW } = s, end = (n, v) => (q ** n - 1) / (q - 1) * (v ? q : 1), bar = (n, v) => end(n, v) / q ** n; ok(W > R + A && R <= s.r1 && Z < V && s.m < s.tZ && s.tZ < M && s.rn > A, wo + ' Bereich');
    /* Konto Jahr für Jahr */
    ok(P.werteRente(s, s.r1).konto.rest === 0 && P.werteRente(s, s.r1).konto.voll === N, wo + ' Rente'); ok(P.werteRente(s, W).konto.voll === Math.floor(s.t), `${wo} volle Auszahlungen ${s.t}`);
    const spare = (r, n, v) => { let g = 0; for (let j = 0; j < n; j++) g = v ? (g + r) * q : g * q + r; return g; }; ok(Math.abs(spare(A, M, vorW) - V) < .01 && Math.abs(spare(s.rn, s.m, vorW) - Z) < .01 && Math.abs(spare(A, s.k, vorW) - s.G) < .006, wo + ' Endwerte');
    const F = P.fragen(s); ok(F.length === 7 && F.filter(f => f.wert === Kern.GROSS).length === 2 && F[2].id === 'laufzeit', wo + ' Fragen');
    F.forEach((f, j) => { ids[f.id] = (ids[f.id] || 0) + 1; if (f.zusammen) zusammen[f.id] = (zusammen[f.id] || 0) + 1; ok(P.LEUTE[f.wer], wo + ' Person'); ok(!j || F[j - 1].wer !== f.wer, wo + ' zweimal dieselbe Person'); if (f.wert === Kern.GROSS) ok(F[j - 1].wert === Kern.KLEIN && (!F[j + 1] || F[j + 1].wert === Kern.KLEIN), wo + ' zwei große hintereinander');
      ok(isFinite(f.soll) && f.soll > 0 && Kern.stimmt(f, f.soll) && Kern.stimmt(f, r2(f.soll)), `${wo} ${f.id} ${f.soll}`); if (f.einheit !== '€') ok(Kern.stimmt(f, Math.round(f.soll * 10) / 10), `${wo} ${f.id} auf eine Stelle`);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], `${wo} ${f.id} ${k}`)); f.bekannt.forEach(b => textOk(P.rueckmeldung(f, b.wert), wo + ' ' + f.id)); textOk(P.rueckmeldung(f, f.soll * 2 + 9), wo); });
    /* wer mit der gerundeten Laufzeit weiterrechnet, liegt richtig */
    const t1 = Math.round(s.t * 10) / 10; ok(Kern.stimmt(F[3], F[3].id === 'alter' ? P.ALTER + t1 : N - t1), wo + ' gerundet weiter'); if (F[3].id === 'alter') ok(Kern.stimmt(F[3], P.ALTER + Math.round(s.t)), wo + ' ganze Jahre');
    /* Punkte naheliegender Fehler */
    const E1 = { 'Onkel Ralle': K / N, 'anderer Zahltag': K / bar(N, !vor), Wunsch: W, 'nur Zinsen': K * (q - 1), Endwertformel: K / end(N, vor) }, E2 = { 'Onkel Ralle': M * A, 'anderer Zahltag': A * end(M, !vorW), Barwert: A * bar(M, vorW), 'Zahltag der Rente': A * end(M, vor), 'Preis': Z, 'eine Zahlung': A * q ** M, 'ein Jahr zu wenig': A * end(M - 1, vorW) };
    ok(P.stufe(r2(s.r1), s.r1) === 'gut' && P.stufe(r2(V), V) === 'gut', wo + ' beste'); ok(P.stufe(K / N, s.r1) === 'daneben' && P.stufe(M * A, V) === 'daneben', wo + ' Rat von Ralle');
    for (const [E, wf, b, pf, best] of [[E1, P.werteRente, P.berichtRente, 'E1 ', s.r1], [E2, P.werteSumme, P.berichtSumme, 'E2 ', V]]) { for (const [k, v] of Object.entries(E)) { const e = wf(s, r2(v)); plus(pf + k, pkt[e.stufe]); const T = b(s, e); textOk(Object.values(T), `${wo} ${pf}${k}`); ok(T.zeilen.filter(z => z[z.length - 1] === 'deine').length === 1, wo + ' Tabelle'); }
      if (pf === 'E1 ') ok(wf(s, r2(best)).konto.rest === 0 && wf(s, r2(best)).konto.leer == null, wo + ' ' + pf + 'Lauf geht auf'); for (const f of [1, .97, 1.03, .1, .5, 1.001, 3]) textOk(Object.values(b(s, wf(s, r2(best * f)))), `${wo} ${pf}${f}`); }
    roh.push({ key: w.key, ...l, ...Object.fromEntries(['K', 'W', 'p', 't', 'N', 'r1', 'R', 'M', 'A', 'V', 'Z', 'm', 'k', 'G'].map(k => [k, s[k]])), fragen: F.map(f => [f.id, f.soll, f.weg]), rechnung: [P.berichtRente(s, P.werteRente(s, 1000)).rechnung, P.berichtSumme(s, P.werteSumme(s, 1000)).rechnung].map(t => t.replace(/<[^>]+>/g, ' ')) });
  }
  /* Schätzen: bester fester Anteil an einer naheliegenden Größe */
  const zeit = (performance.now() - t0) / JE, best = (g, soll) => { let b = [0, 0]; for (let f = .3; f < 3; f += .01) { const p = liste.reduce((a, s) => a + pkt[P.stufe(f * g(s), soll(s))], 0) / JE; if (p > b[0]) b = [p, f]; } return `${Math.round(b[0])} (mal ${b[1].toFixed(2)})`; };
  console.log(`${w.key} ${l.rente} ${l.werbung}: ${arten.size} verschiedene Zahlensätze, ${zeit.toFixed(1)} ms je Partie\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', ') + `\n   Schätzen: E1 von Erspartem durch Jahre ${best(s => s.K / s.N, s => s.r1)}, vom Wunsch ${best(s => s.W, s => s.r1)}, E2 von den Einzahlungen ${best(s => s.M * s.A, s => s.V)}, vom Preis ${best(s => s.Z, s => s.V)}`);
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids)); console.log('Fehlerwert fällt mit der Lösung zusammen', JSON.stringify(zusammen));
schluss(roh);
