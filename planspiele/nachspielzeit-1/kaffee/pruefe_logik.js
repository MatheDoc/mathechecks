/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/nachspielzeit-1/kaffee/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../nachspielzeit-gemeinsam/klienten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0(Jahre|Zahlungen)|[^}\d]\d\.\d|Infinity/), JE = 1000, roh = [], ids = {}, zusammen = {}, pkt = Kern.STUFEN; let n = 0;
const r2 = v => Math.round(v * 100) / 100, L = v => [v].flat();
for (const w of P.LAEDEN) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), liste = [], t0 = performance.now();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(w.key, l.fleck, 1000 * i + 17), wo = [w.key, l.fleck, i].join('/'), { K0, A, q, E, E2, m, Z, davor, T } = s; n++; liste.push(s); arten.add([K0, s.n, s.p, s.k, m].join());
    ok(s.plan.every((z, j) => Math.abs(z[1] + z[2] - z[3]) < 1e-6 && Math.abs(z[0] - z[2] - z[4]) < 1e-6 && (!j || z[0] === s.plan[j - 1][4])) && s.plan.length === s.k && Z[2][4] === E, wo + ' Plan'); ok(s.offen >= 2 && s.k >= 4 && s.k + m + s.offen === s.n && E2 > 0 && E2 < E && s.ziel < E2 && s.AZ > A && s.B > A && s.EB > 0, wo + ' Bereich');
    ok(Math.abs(P.rest(K0, q, A, s.k) - E) < .1, wo + ' Formel und Plan'); ok(P.stufe(P.rest(K0, q, A, s.k + m), E2) === 'gut', wo + ' Formel von Anfang an');
    const F = P.fragen(s); ok(F.length === 7 && F.filter(f => f.wert === Kern.GROSS).length === 2, wo + ' Fragen');
    F.forEach((f, j) => { ids[f.id] = (ids[f.id] || 0) + 1; if (f.zusammen) zusammen[f.id] = (zusammen[f.id] || 0) + 1; ok(P.LEUTE[f.wer], wo + ' Person'); ok(!j || F[j - 1].wer !== f.wer, wo + ' zweimal dieselbe Person'); if (f.wert === Kern.GROSS) ok(F[j - 1].wert === Kern.KLEIN && (!F[j + 1] || F[j + 1].wert === Kern.KLEIN), wo + ' zwei große hintereinander');
      ok(L(f.soll).every(v => isFinite(v) && v > 0) && Kern.stimmt(f, f.soll) && Kern.stimmt(f, L(f.soll).map(r2)), `${wo} ${f.id} ${f.soll}`);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], `${wo} ${f.id} ${k}`)); f.bekannt.forEach(b => textOk(P.rueckmeldung(f, b.wert), wo + ' ' + f.id)); textOk(P.rueckmeldung(f, L(f.soll).map(v => v * 2 + 9)), wo); });
    /* Punkte naheliegender Fehler */
    const E1 = { 'Onkel Ralle': s.rat1, 'ein Jahr davor': davor, 'ganze Zahlung tilgt': davor - A, 'Zinsen abgezogen': davor - Z[2][1], 'Zahlung vergessen': davor * q, 'Tilgung vom Vorjahr': davor - Z[1][2] }, E3 = { 'Onkel Ralle': s.rat2, 'ohne Zinsen': E - m * A, 'ohne Zahlungen': E * q ** m, 'Stand heute': E, 'ein Jahr zu wenig': P.rest(E, q, A, m - 1), 'ein Jahr zu viel': P.rest(E, q, A, m + 1), 'Tilgung bleibt gleich': E - m * T, 'Ziel des Käufers': s.ziel, 'mit höherer Zahlung': s.EB };
    ok(P.stufe(r2(E), E) === 'gut' && P.stufe(r2(E2), E2) === 'gut', wo + ' beste'); ok(P.stufe(s.rat1, E) === 'daneben' && P.stufe(s.rat2, E2) === 'daneben', wo + ' Rat von Ralle');
    for (const [V, wf, b, pf, best] of [[E1, P.werteMeldung, P.berichtMeldung, 'E1 ', E], [E3, P.werteAbloese, P.berichtAbloese, 'E2 ', E2]]) { for (const [k, v] of Object.entries(V)) { const e = wf(s, r2(v)); plus(pf + k, pkt[e.stufe]); const R = b(s, e); textOk(Object.values(R), `${wo} ${pf}${k}`); ok(R.zeilen.filter(z => z[z.length - 1] === 'deine').length === 1, wo + ' Tabelle'); }
      for (const f of [1, .99, 1.01, .1, .5, 1.001, 3]) textOk(Object.values(b(s, wf(s, r2(best * f)))), `${wo} ${pf}${f}`); }
    roh.push({ key: w.key, ...l, ...Object.fromEntries(['K0', 'n', 'p', 'A', 'k', 'Z', 'g', 'E', 'm', 'E2', 'rat1', 'rat2', 'ziel', 'B'].map(k => [k, s[k]])), fragen: F.map(f => [f.id, f.soll, f.weg]), rechnung: [P.berichtMeldung(s, P.werteMeldung(s, 1000)).rechnung, P.berichtAbloese(s, P.werteAbloese(s, 1000)).rechnung].map(t => t.replace(/<[^>]+>/g, ' ')) });
  }
  /* Schätzen: bester fester Anteil an einer naheliegenden Größe */
  const zeit = (performance.now() - t0) / JE, best = (g, soll) => { let b = [0, 0]; for (let f = .3; f < 1.6; f += .005) { const p = liste.reduce((a, s) => a + pkt[P.stufe(f * g(s), soll(s))], 0) / JE; if (p > b[0]) b = [p, f]; } return `${Math.round(b[0])} (mal ${b[1].toFixed(2)})`; };
  console.log(`${w.key} ${l.fleck}: ${arten.size} verschiedene Zahlensätze, ${zeit.toFixed(1)} ms je Partie\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', ') + `\n   Schätzen: E1 von Ralles Wert ${best(s => s.rat1, s => s.E)}, vom Jahr davor ${best(s => s.davor, s => s.E)}, E2 von Ralles Wert ${best(s => s.rat2, s => s.E2)}, gleichmäßig von heute ${best(s => s.E * s.offen / (s.offen + s.m), s => s.E2)}`);
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids)); console.log('Fehlerwert fällt mit der Lösung zusammen', JSON.stringify(zusammen));
schluss(roh);
