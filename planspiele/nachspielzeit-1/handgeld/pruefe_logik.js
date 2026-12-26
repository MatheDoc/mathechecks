/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/nachspielzeit-1/handgeld/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../nachspielzeit-gemeinsam/klienten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0Jahre|[^}]\d\.\d/), JE = 1000, roh = [], ids = {}, pkt = Kern.STUFEN; let n = 0;
const r2 = v => Math.round(v * 100) / 100;
for (const m of P.KLIENTEN) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), t0 = performance.now(); let hat1 = 0;
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.zins, 1000 * i + 17), wo = [m.key, l.zins, i].join('/'); n++; arten.add([s.H, s.Z, s.n, s.p1, s.m, s.p2].join());
    ok(l.zins === 'steigt' ? s.p2 > s.p1 : s.p2 < s.p1, wo + ' Zinswechsel'); ok(s.K0 < s.H && s.A >= s.K0 && s.A < s.H && s.m >= 4 && s.rest >= 5, wo + ' Bereich');
    /* Lösungen Jahr für Jahr nachgespielt */
    let g = s.K0; for (let j = 0; j < s.n; j++) g += g * s.p1 / 100; ok(Math.abs(g - s.Z) < .01, wo + ' Anlage'); g = s.A; for (let j = 0; j < s.n; j++) g += g * (j < s.m ? s.p1 : s.p2) / 100; ok(Math.abs(g - s.soll) < .01, wo + ' Zusage');
    const F = P.fragen(s); ok(F.length === 7 && F.filter(q => q.wert === Kern.GROSS).length === 2, wo + ' Fragen');
    F.forEach((q, j) => { ids[q.id] = (ids[q.id] || 0) + 1; ok(P.LEUTE[q.wer], wo + ' Person'); ok(!j || F[j - 1].wer !== q.wer, wo + ' zweimal dieselbe Person'); if (q.wert === Kern.GROSS) ok(F[j - 1].wert === Kern.KLEIN && (!F[j + 1] || F[j + 1].wert === Kern.KLEIN), wo + ' zwei große hintereinander');
      ok(isFinite(q.soll) && Kern.stimmt(q, q.soll) && Kern.stimmt(q, q.einheit ? r2(q.soll) : q.soll), `${wo} ${q.id} ${q.soll}`); if (['Jahre', '%'].includes(q.einheit)) ok(Kern.stimmt(q, q.id === 'satz' ? q.soll : Math.round(q.soll * 10) / 10), `${wo} ${q.id} auf eine Stelle`);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], `${wo} ${q.id} ${k}`)); q.bekannt.forEach(b => { ok(!Kern.stimmt(q, b.wert), `${wo} ${q.id}: „${b.name}“ gilt als richtig`); textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id); }); textOk(P.rueckmeldung(q, q.soll * 2 + 9), wo); });
    /* Punkte naheliegender Fehler und einfacher Schätzungen */
    const E1 = { 'Onkel Ralle': s.bauch, 'ohne Zinseszins': s.Z / (1 + s.n * s.p1 / 100), 'ganzes Ziel': s.Z, 'halbes Ziel': s.Z / 2, 'zwei Drittel vom Ziel': s.Z * 2 / 3, 'halbes Handgeld': s.H / 2, 'ein Jahr zu wenig': s.Z / s.q1 ** (s.n - 1) }, E2 = { 'Onkel Ralle': s.Z, 'alter Zinssatz': s.A * s.q1 ** s.n, 'neuer Zinssatz': s.A * s.q2 ** s.n, 'Phasen vertauscht': s.A * s.q2 ** s.m * s.q1 ** s.rest, 'ohne Zinseszins': s.Km * (1 + s.rest * s.p2 / 100), 'nur Zwischenwert': s.Km, 'falsche Jahre': s.Km * s.q2 ** s.n };
    ok(P.stufe(r2(s.K0), s.K0) === 'gut' && P.stufe(r2(s.soll), s.soll) === 'gut' && P.stufe(Math.round(s.K0 / 100) * 100, s.K0) === 'gut', wo + ' beste');
    ok(P.stufe(s.bauch, s.K0) === 'daneben' && P.stufe(s.Z, s.soll) === 'daneben', wo + ' Rat von Ralle');
    for (const [E, w, b, p] of [[E1, P.werteAnlage, P.berichtAnlage, 'E1 '], [E2, P.werteZusage, P.berichtZusage, 'E2 ']]) { for (const [k, v] of Object.entries(E)) { const e = w(s, r2(v)); plus(p + k, pkt[e.stufe]); const B = b(s, e); textOk(Object.values(B), `${wo} ${p}${k}`); ok(B.zeilen.filter(z => z[z.length - 1] === 'deine').length === 1, wo + ' Tabelle'); }
      const best = p === 'E1 ' ? s.K0 : s.soll; for (const q of [1, .97, 1.03, .5, 1.001]) textOk(Object.values(b(s, w(s, r2(best * q)))), `${wo} ${p}${q}`); }
    roh.push({ key: m.key, ...l, H: s.H, Z: s.Z, n: s.n, p1: s.p1, A: s.A, m: s.m, p2: s.p2, X: s.X, W: s.W, pA: s.pA, a: s.a, b: s.b, c: s.c, d: s.d, k: s.k, K0: s.K0, bauch: s.bauch, soll: s.soll, fragen: F.map(q => [q.id, q.soll, q.weg]), rechnung: [P.berichtAnlage(s, P.werteAnlage(s, 1000)).rechnung, P.berichtZusage(s, P.werteZusage(s, 1000)).rechnung] });
  }
  console.log(`${m.key} ${l.zins}: ${arten.size} verschiedene Zahlensätze, ${((performance.now() - t0) / JE).toFixed(1)} ms je Partie\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', '));
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
