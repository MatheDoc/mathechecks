/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/nachspielzeit-1/vertraege/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../nachspielzeit-gemeinsam/klienten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0Jahre|[^}\d]\d\.\d/), JE = 1000, roh = [], ids = {}, pkt = Kern.STUFEN; let n = 0;
const r2 = v => Math.round(v * 100) / 100;
for (const m of P.KLIENTEN) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), liste = [], t0 = performance.now();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.besser, 1000 * i + 17), wo = [m.key, l.besser, i].join('/'); n++; liste.push(s); arten.add([s.b0, s.b1, s.n, s.p, s.so, s.m].join());
    ok(l.besser === 'a' ? s.a0 > s.K : s.a0 < s.K, wo + ' Fall'); ok(s.a0 < s.summe && s.G < s.summe && s.G >= s.K && s.so > 0 && s.off > 0, wo + ' Bereich');
    /* Lösungen Jahr für Jahr nachgespielt: K angelegt bringt beide Zahlungen, der offene Rest wächst zur Forderung */
    let g = s.K - s.b0; for (let j = 0; j < s.n; j++) g += g * s.p / 100; ok(Math.abs(g - s.b1) < .01, wo + ' Barwert'); g = s.off; for (let j = 0; j < s.m; j++) g += g * s.p / 100; ok(Math.abs(g - s.soll) < .01, wo + ' Rest');
    const F = P.fragen(s); ok(F.length === 7 && F.filter(q => q.wert === Kern.GROSS).length === 2, wo + ' Fragen');
    F.forEach((q, j) => { ids[q.id] = (ids[q.id] || 0) + 1; ok(P.LEUTE[q.wer], wo + ' Person'); ok(!j || F[j - 1].wer !== q.wer, wo + ' zweimal dieselbe Person'); if (q.wert === Kern.GROSS) ok(F[j - 1].wert === Kern.KLEIN && (!F[j + 1] || F[j + 1].wert === Kern.KLEIN), wo + ' zwei große hintereinander');
      ok(isFinite(q.soll) && Kern.stimmt(q, q.soll) && Kern.stimmt(q, r2(q.soll)), `${wo} ${q.id} ${q.soll}`); if (q.einheit !== '€') ok(Kern.stimmt(q, Math.round(q.soll * 10) / 10), `${wo} ${q.id} auf eine Stelle`);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], `${wo} ${q.id} ${k}`)); q.bekannt.forEach(b => { ok(!Kern.stimmt(q, b.wert), `${wo} ${q.id}: „${b.name}“ gilt als richtig`); textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id); }); textOk(P.rueckmeldung(q, q.soll * 2 + 9), wo); });
    /* Punkte naheliegender Fehler */
    const { b0, b1, q, p, G, so, off } = s, N = s.n, M = s.m, E1 = { 'Onkel Ralle': s.summe, 'alles abgezinst': s.summe / q ** N, 'ohne Sofortzahlung': s.B1, 'Wert am Ende': b0 * q ** N + b1, 'einfache Zinsen': b0 + b1 / (1 + N * p / 100), 'Zinsen abgezogen': b0 + b1 * (1 - N * p / 100), 'ein Jahr zu wenig': b0 + b1 / q ** (N - 1) }, E2 = { 'Onkel Ralle': off, 'ohne Zinseszins': off * (1 + M * p / 100), 'alles aufgezinst': G * q ** M, 'erst zinsen, dann abziehen': G * q ** M - so, 'abgezinst': off / q ** M, 'Vorschlag aus der Frage': s.x, 'ein Jahr zu wenig': off * q ** (M - 1) };
    ok(P.stufe(r2(s.K), s.K) === 'gut' && P.stufe(r2(s.soll), s.soll) === 'gut', wo + ' beste'); ok(P.stufe(s.summe, s.K) === 'daneben' && P.stufe(off, s.soll) === 'daneben', wo + ' Rat von Ralle');
    ok(P.werteGrenze(s, s.K * 1.01).nimmt === (l.besser === 'a') && P.werteGrenze(s, s.K * .99).nimmt === (l.besser === 'a'), wo + ' gute Grenze entscheidet falsch');
    for (const [E, w, b, pf, best] of [[E1, P.werteGrenze, P.berichtGrenze, 'E1 ', s.K], [E2, P.werteRest, P.berichtRest, 'E2 ', s.soll]]) { for (const [k, v] of Object.entries(E)) { const e = w(s, r2(v)); plus(pf + k, pkt[e.stufe]); const R = b(s, e); textOk(Object.values(R), `${wo} ${pf}${k}`); ok(R.zeilen.filter(z => z[z.length - 1] === 'deine').length === 1, wo + ' Tabelle'); }
      for (const f of [1, .97, 1.03, .1, .5, 1.001, 3]) textOk(Object.values(b(s, w(s, r2(best * f)))), `${wo} ${pf}${f}`); }
    roh.push({ key: m.key, ...l, ...Object.fromEntries(['b0', 'b1', 'n', 'p', 'K', 'a0', 'G', 'so', 'off', 'm', 'soll', 'w', 'k', 'y', 'h', 'x'].map(k => [k, s[k]])), fragen: F.map(f => [f.id, f.soll, f.weg]), rechnung: [P.berichtGrenze(s, P.werteGrenze(s, 1000)).rechnung, P.berichtRest(s, P.werteRest(s, 1000)).rechnung] });
  }
  /* Schätzen: bester fester Anteil an einer naheliegenden Größe */
  const zeit = (performance.now() - t0) / JE, best = (g, soll) => { let b = [0, 0]; for (let f = .3; f < 3; f += .01) { const w = liste.reduce((a, s) => a + pkt[P.stufe(f * g(s), soll(s))], 0) / JE; if (w > b[0]) b = [w, f]; } return `${Math.round(b[0])} (mal ${b[1].toFixed(2)})`; };
  console.log(`${m.key} ${l.besser}: ${arten.size} verschiedene Zahlensätze, ${zeit.toFixed(1)} ms je Partie\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', ') + `\n   Schätzen: E1 von der Summe ${best(s => s.summe, s => s.K)}, E2 vom offenen Rest ${best(s => s.off, s => s.soll)}, vom Vorschlag ${best(s => s.x, s => s.soll)}`);
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
