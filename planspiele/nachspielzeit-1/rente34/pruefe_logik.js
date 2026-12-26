/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/nachspielzeit-1/rente34/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../nachspielzeit-gemeinsam/klienten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0Jahre|[^}\d]\d\.\d|Infinity/), JE = 500, roh = [], ids = {}, zusammen = {}, pkt = Kern.STUFEN; let n = 0;
const r2 = v => Math.round(v * 100) / 100;
for (const w of P.KLIENTEN) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), liste = [], t0 = performance.now();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(w.key, l.rente, l.werbung, 1000 * i + 17), wo = [w.key, l.rente, l.werbung, i].join('/'); n++; liste.push(s); arten.add([s.K, s.N, s.p, s.W, s.M, s.A].join());
    const { K, W, N, R, M, A, B, X, q, vor, vorW } = s; ok(W > R + A && R <= s.r1 && X < B, wo + ' Bereich');
    /* Konto Jahr für Jahr */
    for (const [G, r, m, v] of [[K, s.r1, N, vor], [B, A, M, vorW], [X, s.mehr * P.faktor(q, N, vor) / P.faktor(q, M, vorW), M, vorW]]) { const k = P.konto(G, r, q, m, v); ok(k.voll === m && k.leer == null && k.rest === 0 && Math.abs(k.aus[m] - m * r) < 2, wo + ' Konto'); }
    ok(P.konto(K, W, q, N, vor).voll === Math.floor(s.t) + (vor ? 0 : 0), `${wo} volle Auszahlungen ${s.t}`); ok(P.konto(X, A, q, M, vorW).voll === Math.floor(s.tX), wo + ' volle Zahlungen');
    const F = P.fragen(s); ok(F.length === 7 && F.filter(f => f.wert === Kern.GROSS).length === 2 && F[2].id === 'laufzeit', wo + ' Fragen');
    F.forEach((f, j) => { ids[f.id] = (ids[f.id] || 0) + 1; if (f.zusammen) zusammen[f.id] = (zusammen[f.id] || 0) + 1; ok(P.LEUTE[f.wer], wo + ' Person'); ok(!j || F[j - 1].wer !== f.wer, wo + ' zweimal dieselbe Person'); if (f.wert === Kern.GROSS) ok(F[j - 1].wert === Kern.KLEIN && (!F[j + 1] || F[j + 1].wert === Kern.KLEIN), wo + ' zwei große hintereinander');
      ok(isFinite(f.soll) && f.soll > 0 && Kern.stimmt(f, f.soll) && Kern.stimmt(f, r2(f.soll)), `${wo} ${f.id} ${f.soll}`); if (f.einheit !== '€') ok(Kern.stimmt(f, Math.round(f.soll * 10) / 10), `${wo} ${f.id} auf eine Stelle`);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], `${wo} ${f.id} ${k}`)); f.bekannt.forEach(b => textOk(P.rueckmeldung(f, b.wert), wo + ' ' + f.id)); textOk(P.rueckmeldung(f, f.soll * 2 + 9), wo); });
    /* wer mit der gerundeten Laufzeit weiterrechnet, liegt richtig */
    const t1 = Math.round(s.t * 10) / 10; ok(Kern.stimmt(F[3], F[3].id === 'alter' ? P.ALTER + t1 : N - t1), wo + ' gerundet weiter'); if (F[3].id === 'alter') ok(Kern.stimmt(F[3], P.ALTER + Math.round(s.t)), wo + ' ganze Jahre');
    /* Punkte naheliegender Fehler */
    const E1 = { 'Onkel Ralle': K / N, 'anderer Zahltag': K / P.faktor(q, N, !vor), Wunsch: W, 'nur Zinsen': K * (q - 1), Endwertformel: K / (P.faktor(q, N, vor) * q ** N) }, E2 = { 'Onkel Ralle': M * A, 'anderer Zahltag': A * P.faktor(q, M, !vorW), Angebot: X, Endwert: B * q ** M, 'Zahltag der Rente': A * P.faktor(q, M, vor), 'Summe abgezinst': M * A / q ** M, 'ein Jahr zu wenig': A * P.faktor(q, M - 1, vorW) };
    ok(P.stufe(r2(s.r1), s.r1) === 'gut' && P.stufe(r2(B), B) === 'gut', wo + ' beste'); ok(P.stufe(K / N, s.r1) === 'daneben' && P.stufe(M * A, B) === 'daneben', wo + ' Rat von Ralle');
    for (const [E, wf, b, pf, best] of [[E1, P.werteRente, P.berichtRente, 'E1 ', s.r1], [E2, P.werteGrenze, P.berichtGrenze, 'E2 ', B]]) { for (const [k, v] of Object.entries(E)) { const e = wf(s, r2(v)); plus(pf + k, pkt[e.stufe]); const T = b(s, e); textOk(Object.values(T), `${wo} ${pf}${k}`); ok(T.zeilen.filter(z => z[z.length - 1] === 'deine').length === 1, wo + ' Tabelle'); }
      ok(wf(s, r2(best)).konto.rest === 0 && wf(s, r2(best)).konto.leer == null, wo + ' ' + pf + 'Lauf geht auf'); for (const f of [1, .97, 1.03, .1, .5, 1.001, 3]) textOk(Object.values(b(s, wf(s, r2(best * f)))), `${wo} ${pf}${f}`); }
    roh.push({ key: w.key, ...l, ...Object.fromEntries(['K', 'W', 'p', 't', 'N', 'r1', 'R', 'M', 'A', 'B', 'X', 'tX'].map(k => [k, s[k]])), fragen: F.map(f => [f.id, f.soll, f.weg]), rechnung: [P.berichtRente(s, P.werteRente(s, 1000)).rechnung, P.berichtGrenze(s, P.werteGrenze(s, 1000)).rechnung].map(t => t.replace(/<[^>]+>/g, ' ')) });
  }
  /* Schätzen: bester fester Anteil an einer naheliegenden Größe */
  const zeit = (performance.now() - t0) / JE, best = (g, soll) => { let b = [0, 0]; for (let f = .3; f < 3; f += .01) { const p = liste.reduce((a, s) => a + pkt[P.stufe(f * g(s), soll(s))], 0) / JE; if (p > b[0]) b = [p, f]; } return `${Math.round(b[0])} (mal ${b[1].toFixed(2)})`; };
  console.log(`${w.key} ${l.rente} ${l.werbung}: ${arten.size} verschiedene Zahlensätze, ${zeit.toFixed(1)} ms je Partie\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', ') + `\n   Schätzen: E1 von Erspartem durch Jahre ${best(s => s.K / s.N, s => s.r1)}, vom Wunsch ${best(s => s.W, s => s.r1)}, E2 von der Summe ${best(s => s.M * s.A, s => s.B)}, vom Angebot ${best(s => s.X, s => s.B)}`);
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids)); console.log('Fehlerwert fällt mit der Lösung zusammen', JSON.stringify(zusammen));
schluss(roh);
