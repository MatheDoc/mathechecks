/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/nachspielzeit-1/verlaengerung/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../nachspielzeit-gemeinsam/klienten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0(Jahre|Zahlungen)|[^}\d]\d\.\d|Infinity/), JE = 1000, roh = [], ids = {}, zusammen = {}, pkt = Kern.STUFEN; let n = 0;
const r2 = v => Math.round(v * 100) / 100, r1 = v => Math.round(v * 10) / 10, L = v => [v].flat(), ln = Math.log;
for (const w of P.LAEDEN) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), liste = [], t0 = performance.now();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(w.key, l.zins, 1000 * i + 17), wo = [w.key, l.zins, i].join('/'), { K0, A, q, q2, R, m, k, N, A2, T1 } = s; n++; liste.push(s); arten.add([K0, s.n, s.p, k, s.p2].join());
    ok(k + m === s.n && R > 0 && R < K0 && T1 > 0 && s.Rj > 0 && s.Rj < R, wo + ' Bereich'); ok(l.zins === 'hoeher' ? s.p2 > s.p && A2 > A && N > m + 1 : s.p2 < s.p && A2 < A && N < m - 1, wo + ' Fall');
    /* Lösungen Jahr für Jahr nachgespielt */
    let r = R; for (let j = 0; j < m; j++) r = r * q2 - A2; ok(Math.abs(r) < .05, wo + ' neue Annuität läuft nicht auf 0'); r = R; let j = 0; while (r * q2 > A) { r = r * q2 - A; j++; } ok(j === Math.ceil(N) - 1, wo + ' letztes Jahr'); ok(Math.abs(T1 * q2 ** N - A) < .01, wo + ' A = T1 q^n');
    const F = P.fragen(s); ok(F.length === 7 && F.every((f, i) => (f.wert === Kern.GROSS) === (i === 2 || i === 5)), wo + ' Fragen');
    F.forEach((f, j) => { ids[f.id] = (ids[f.id] || 0) + 1; if (f.zusammen) zusammen[f.id] = (zusammen[f.id] || 0) + 1; ok(P.LEUTE[f.wer], wo + ' Person'); ok(!j || F[j - 1].wer !== f.wer, wo + ' zweimal dieselbe Person');
      ok(L(f.soll).every(v => isFinite(v) && v > 0) && Kern.stimmt(f, f.soll) && Kern.stimmt(f, L(f.soll).map(r2)), `${wo} ${f.id} ${f.soll}`);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], `${wo} ${f.id} ${k}`)); f.bekannt.forEach(b => textOk(P.rueckmeldung(f, b.wert), wo + ' ' + f.id)); textOk(P.rueckmeldung(f, L(f.soll).map(v => v * 2 + 9)), wo); });
    /* Punkte naheliegender Fehler */
    const E1 = { 'Onkel Ralle': s.rat1, 'wie bisher': A, 'Zinsunterschied dazu': s.mehr, 'ohne Zinsen': R / m, 'Zinsen fest': R / m + s.zn, 'neuer Zinssatz von Anfang an': K0 * P.faktor(q2, s.n), 'ganze Laufzeit': R * P.faktor(q2, s.n), 'ganzer Kredit': K0 * P.faktor(q2, m), 'ein Jahr zu viel': R * P.faktor(q2, m + 1), 'ein Jahr zu wenig': R * P.faktor(q2, m - 1) };
    const E2 = { 'Onkel Ralle': r1(s.rat2), 'Ralle aufgerundet': Math.ceil(s.rat2), 'altes Ende': m, 'ganze Laufzeit': s.n, 'Tilgung wächst nicht': r1(R / T1), 'alter Zinsfaktor': r1(ln(A / T1) / ln(q)), 'alte Tilgung': r1(ln(A / (A - R * (q - 1))) / ln(q2)), 'neue Annuität geteilt': r1(R / A2), 'aufgerundet': Math.ceil(N), 'abgerundet': Math.floor(N) };
    ok(P.stufe(r2(A2), A2) === 'gut' && P.stufeJahre(r1(N), N) === 'gut', wo + ' beste'); for (const v of Object.values(E1).slice(0, 8)) ok(P.stufe(r2(v), A2) === 'daneben', wo + ' Fehler in E1 zählt'); for (const v of Object.values(E2).slice(0, 8)) ok(P.stufeJahre(v, N) === 'daneben', wo + ' Fehler in E2 zählt ' + v + ' ' + N);
    for (const [V, wf, b, pf, best, rd] of [[E1, P.werteAnnuitaet, P.berichtAnnuitaet, 'E1 ', A2, r2], [E2, P.werteEnde, P.berichtEnde, 'E2 ', N, r1]]) { for (const [k, v] of Object.entries(V)) { const e = wf(s, rd(v)); plus(pf + k, pkt[e.stufe]); const B = b(s, e); textOk(Object.values(B), `${wo} ${pf}${k}`); ok(B.zeilen.filter(z => z[z.length - 1] === 'deine').length === 1, wo + ' Tabelle'); }
      for (const f of [1, .97, 1.03, .1, .5, 1.001, 3]) textOk(Object.values(b(s, wf(s, rd(best * f)))), `${wo} ${pf}${f}`); }
    roh.push({ key: w.key, ...l, ...Object.fromEntries(['K0', 'n', 'k', 'm', 'p', 'p2', 'A', 'R', 'A2', 'N', 'rat1', 'rat2', 'j'].map(k => [k, s[k]])), fragen: F.map(f => [f.id, f.soll, f.weg]), rechnung: [P.berichtAnnuitaet(s, P.werteAnnuitaet(s, 1000)).rechnung, P.berichtEnde(s, P.werteEnde(s, 9)).rechnung] });
  }
  /* Schätzen: bester fester Anteil an einer naheliegenden Größe */
  const zeit = (performance.now() - t0) / JE, best = (g, soll, st) => { let b = [0, 0]; for (let f = .3; f < 2; f += .005) { const p = liste.reduce((a, s) => a + pkt[st(f * g(s), soll(s))], 0) / JE; if (p > b[0]) b = [p, f]; } return `${Math.round(b[0])} (mal ${b[1].toFixed(2)})`; }, plusJahre = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map(d => [d, Math.round(liste.reduce((a, s) => a + pkt[P.stufeJahre(s.m + d, s.N)], 0) / JE)]);
  console.log(`${w.key} ${l.zins}: ${arten.size} verschiedene Zahlensätze, ${zeit.toFixed(1)} ms je Partie\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', ')
    + `\n   Schätzen: E1 von der alten Annuität ${best(s => s.A, s => s.A2, P.stufe)}, von Rest durch Jahre ${best(s => s.R / s.m, s => s.A2, P.stufe)}, E2 vom alten Ende ${best(s => s.m, s => s.N, P.stufeJahre)}, von Ralles Wert ${best(s => s.rat2, s => s.N, P.stufeJahre)}, altes Ende plus Jahre ${plusJahre.map(([d, p]) => `${d}: ${p}`).join(', ')}`);
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids)); console.log('Fehlerwert fällt mit der Lösung zusammen', JSON.stringify(zusammen));
schluss(roh);
