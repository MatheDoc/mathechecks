/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/nachspielzeit-1/reichen/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../nachspielzeit-gemeinsam/klienten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0Jahre|[^}\d]\d\.\d|Infinity/), JE = 500, roh = [], ids = {}, zusammen = {}, pkt = Kern.STUFEN; let n = 0;
const r2 = v => Math.round(v * 100) / 100;
for (const w of P.KLIENTEN) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), liste = [], t0 = performance.now(); let vor2 = 0;
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(w.key, l.entnahme, l.zahltag, 1000 * i + 17), wo = [w.key, l.entnahme, l.zahltag, i].join('/'); n++; liste.push(s); arten.add([s.K, s.R, s.N, s.p, s.A, s.M].join()); vor2 += s.vor2;
    const { K, R, N, E, Z, G, A, M, E2, Z2, q, vor } = s;
    /* Konto Jahr für Jahr */
    const konto = (g, r, m, v) => { for (let j = 0; j < m; j++) g = v ? (g + r) * q : g * q + r; return g; }; ok(Math.abs(konto(K, -R, N, vor) - E) < .01 && Math.abs(konto(G, A, M, s.vor2) - E2) < .01, wo + ' Konto'); ok(Math.abs(konto(K, -R, s.k, vor) - G) <= .5001, wo + ' Stand beim Wechsel');
    ok(l.entnahme === 'mehr' ? konto(K, -R, 1, vor) < K && E < K && Z < K : konto(K, -R, 1, vor) > K && E > K && Z > K, wo + ' Fall'); ok(Z2 > E2 && Z2 > Z && s.r2 > A && s.K2 > G, wo + ' Bereich');
    const F = P.fragen(s); ok(F.length === 7 && F.filter(f => f.wert === Kern.GROSS).length === 2 && F[2].id === 'laufzeit', wo + ' Fragen');
    F.forEach((f, j) => { ids[f.id] = (ids[f.id] || 0) + 1; if (f.zusammen) zusammen[f.id] = (zusammen[f.id] || 0) + 1; ok(P.LEUTE[f.wer], wo + ' Person'); ok(!j || F[j - 1].wer !== f.wer, wo + ' zweimal dieselbe Person'); if (f.wert === Kern.GROSS) ok(F[j - 1].wert === Kern.KLEIN && (!F[j + 1] || F[j + 1].wert === Kern.KLEIN), wo + ' zwei große hintereinander');
      ok(isFinite(f.soll) && f.soll > 0 && Kern.stimmt(f, f.soll) && Kern.stimmt(f, r2(f.soll)), `${wo} ${f.id} ${f.soll}`); if (f.einheit !== '€') ok(Kern.stimmt(f, Math.round(f.soll * 10) / 10), `${wo} ${f.id} auf eine Stelle`);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], `${wo} ${f.id} ${k}`)); f.bekannt.forEach(b => textOk(P.rueckmeldung(f, b.wert), wo + ' ' + f.id)); textOk(P.rueckmeldung(f, f.soll * 2 + 9), wo); });
    /* wer mit der gerundeten Laufzeit weiterrechnet, liegt richtig */
    const t1 = Math.round(s.t * 10) / 10; ok(Kern.stimmt(F[3], F[3].id === 'alter' ? P.ALTER + t1 : N - t1), wo + ' gerundet weiter');
    /* Punkte naheliegender Fehler */
    const E1 = { 'Onkel Ralle': K - N * R, 'anderer Zahltag': P.ende(K, -R, q, N, !vor), 'ohne Entnahmen': K * q ** N, eingezahlt: P.ende(K, R, q, N, vor), 'Entnahmen ohne Zinsen': K * q ** N - N * R, 'Stand heute': K, 'Preis des Traums': Z }, E3 = { 'Onkel Ralle': G + M * A, 'anderer Zahltag': P.ende(G, A, q, M, !s.vor2), 'nur Startkapital': G * q ** M, 'nur Einzahlungen': A * P.faktor(q, M, s.vor2), abgehoben: P.ende(G, -A, q, M, s.vor2), 'Einzahlungen ohne Zinsen': G * q ** M + M * A, 'Preis des Traums': Z2 };
    ok(P.stufe(r2(E), E) === 'gut' && P.stufe(r2(E2), E2) === 'gut', wo + ' beste'); ok(P.stufe(K - N * R, E) === 'daneben' && P.stufe(G + M * A, E2) === 'daneben', wo + ' Rat von Ralle'); ok(P.stufe(E1['anderer Zahltag'], E) !== 'gut' && P.stufe(E3['anderer Zahltag'], E2) !== 'gut', wo + ' Zahltag');
    for (const [L, wf, b, pf, best] of [[E1, P.werteRest, P.berichtRest, 'E1 ', E], [E3, P.werteGuthaben, P.berichtGuthaben, 'E2 ', E2]]) { for (const [k, v] of Object.entries(L)) { const e = wf(s, r2(v)); plus(pf + k, pkt[e.stufe]); const T = b(s, e); textOk(Object.values(T), `${wo} ${pf}${k}`); ok(T.zeilen.filter(z => z[z.length - 1] === 'deine').length === 1, wo + ' Tabelle'); }
      for (const f of [1, .97, 1.03, .1, .5, 1.001, 3]) textOk(Object.values(b(s, wf(s, r2(best * f)))), `${wo} ${pf}${f}`); }
    roh.push({ key: w.key, ...l, ...Object.fromEntries(['K', 'R', 'p', 'N', 'E', 'Z', 't', 'k', 'G', 'M', 'A', 'E2', 'Z2', 'vor2'].map(k => [k, s[k]])), fragen: F.map(f => [f.id, f.soll, f.weg]), rechnung: [P.berichtRest(s, P.werteRest(s, 1000)).rechnung, P.berichtGuthaben(s, P.werteGuthaben(s, 1000)).rechnung].map(t => t.replace(/<[^>]+>/g, ' ')) });
  }
  /* Schätzen: bester fester Anteil an einer naheliegenden Größe */
  const zeit = (performance.now() - t0) / JE, best = (g, soll) => { let b = [0, 0]; for (let f = .3; f < 3; f += .01) { const p = liste.reduce((a, s) => a + pkt[P.stufe(f * g(s), soll(s))], 0) / JE; if (p > b[0]) b = [p, f]; } return `${Math.round(b[0])} (mal ${b[1].toFixed(2)})`; };
  console.log(`${w.key} ${l.entnahme} ${l.zahltag}: ${arten.size} verschiedene Zahlensätze, ${zeit.toFixed(1)} ms je Partie, Einzahlung zu Neujahr ${Math.round(vor2 / JE * 100)} %\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', ') + `\n   Schätzen: E1 vom Rest ohne Zinsen ${best(s => s.K - s.N * s.R, s => s.E)}, vom Stand heute ${best(s => s.K, s => s.E)}, vom Traum ${best(s => s.Z, s => s.E)}, E2 von der Summe ${best(s => s.G + s.M * s.A, s => s.E2)}, vom Traum ${best(s => s.Z2, s => s.E2)}`);
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids)); console.log('Fehlerwert fällt mit der Lösung zusammen', JSON.stringify(zusammen));
schluss(roh);
