/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/deadstock-1/scanner/pruefe_logik.js [zahlen.json] [sneaker]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). Mit Sneaker (mondfahrer, goldrausch, nullserie) läuft nur dieser, so lassen sich alle drei gleichzeitig prüfen. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../deadstock-gemeinsam/ware.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0(Paare|Fälschungen)|0,00 €|\d\.\d/), JE = 400, roh = [], ids = {}, nur = Deno.args[1], pkt = Kern.STUFEN; let n = 0;
for (const m of P.SNEAKER.filter(v => !nur || v.key === nur)) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, g = [], c = [], arten = new Set(), gross = {}, t0 = performance.now();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.quelle, l.scanner, 1000 * i + 17), { L, Q } = s, wo = [m.key, l.quelle, l.scanner, i].join('/'); n++; g.push(s.pE); c.push(s.pR); arten.add([s.V, s.N, s.f, s.s, s.a, s.M, Q.map(q => [q.anteil, q.f, q.s])].join());
    /* Anzahlen gehen auf */
    ok(L.falsch + L.echt === s.N && L.alarm + L.still === s.N && L.durch + L.treffer === L.falsch && L.echtStill + L.fehl === L.echt, wo + ' Anzahlen'); ok(Object.values(L).every(Number.isInteger) && Q.every(q => [q.n, q.falsch, q.durch].every(Number.isInteger) && q.durch > 0), wo + ' ganze Paare');
    ok(Math.abs(Q.reduce((u, q) => u + q.n, 0) - s.M) < 1e-6 && s.schaden === s.X * s.je, wo + ' Quellen'); ok(Q[l.quelle === 'trueb' ? 2 : 0].f === s.f, wo + ' Quote wechselt'); ok(l.scanner === 'gleich' ? Q[2].s === s.s : Q[2].s < s.s, wo + ' Scanner');
    /* beste Entscheidung gegen Durchprobieren: die höchste Grenze, bei der das Labor nicht mehr kostet, als die echten Paare bringen (auf Cent) */
    let lo = 0, hi = 100 * s.V; while (lo < hi) { const q = Math.ceil((lo + hi) / 2); if (q * L.alarm <= 100 * L.fehl * s.V) lo = q; else hi = q - 1; } ok(Math.abs(lo / 100 - s.grenze) < .011, `${wo} Grenze ${s.grenze} statt ${lo / 100}`);
    /* Fragen */
    const F = P.fragen(s); ok(F.length === 8 && F.every((q, j) => !!q.zwei === j > 3) && F.filter(q => q.wert === Kern.GROSS).length === 3, wo + ' Fragen'); F.forEach((q, j) => { ids[q.id] = (ids[q.id] || 0) + 1; if (q.wert === Kern.GROSS) { gross[j] = 1; ok(F[j - 1].wert === Kern.KLEIN && (!F[j + 1] || F[j + 1].wert === Kern.KLEIN), wo + ' zwei große hintereinander'); }
      ok(P.LEUTE[q.wer], wo + ' Person'); ok(j < 1 || F[j - 1].wer !== q.wer, wo + ' zweimal dieselbe Person'); ok(isFinite(q.soll) && Kern.stimmt(q, q.soll) && Kern.stimmt(q, Math.round(q.soll * 10) / 10), `${wo} ${q.id} ${q.soll}`); if (q.einheit !== '%') ok(Number.isInteger(q.soll), wo + ' ganz ' + q.id);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], `${wo} ${q.id} ${k}`)); q.bekannt.forEach(b => { if (!Kern.stimmt(q, b.wert)) textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id); }); textOk(P.rueckmeldung(q, q.soll * 2 + 9), wo); });
    /* Berichte und Wertung */
    const w1 = v => pkt[P.werteLabor(s, v).stufe], w2 = v => pkt[P.werteRegress(s, v).stufe], r2 = v => Math.round(v * 100) / 100, E1 = { Vertreter: s.rat, Fehlalarmquote: s.V * s.a, 'Pfadende statt Quotient': s.V * L.fehl / s.N, 'Anteil der Fälschungen': s.V * L.treffer / L.alarm, 'halber Preis': s.V / 2, 'ganzer Preis': s.V, 'Drittel': s.V / 3 }, an = Q.reduce((u, q) => u + q.falsch, 0),
      E2 = { Warenanteil: Q[2].anteil * s.schaden, Fälschungsquote: Q[2].f * s.schaden, 'Scanner vergessen': s.schaden * Q[2].falsch / an, alles: s.schaden, Hälfte: s.schaden / 2, 'drei Viertel': .75 * s.schaden, 'alle seine Fälschungen': Q[2].falsch * s.je };
    ok(w1(s.grenze) === 100 && w1(r2(s.grenze)) === 100 && w1(Math.round(100 * s.pE) / 100 * s.V) === (Math.abs(Math.round(100 * s.pE) / 100 / s.pE - 1) <= .02 + 1e-9 ? 100 : 50), wo + ' beste Grenze'); ok(w2(s.soll) === 100 && w2(Math.round(100 * s.pR) / 100 * s.schaden) === 100, wo + ' beste Forderung');
    Object.entries(E1).forEach(([k, v]) => { plus('E1 ' + k, w1(v)); textOk(Object.values(P.berichtLabor(s, P.werteLabor(s, r2(v)))), wo + ' Bericht 1 ' + k); }); Object.entries(E2).forEach(([k, v]) => { plus('E2 ' + k, w2(v)); textOk(Object.values(P.berichtRegress(s, P.werteRegress(s, r2(v)))), wo + ' Bericht 2 ' + k); });
    for (const v of [0, 1, r2(s.grenze), s.grenze * 1.05, s.grenze * .95]) { const b = P.berichtLabor(s, P.werteLabor(s, r2(v))); textOk(Object.values(b), wo + ' Bericht 1'); ok(b.zeilen.filter(z => z[5] === 'deine').length === 1, wo + ' Tabelle'); } for (const v of [0, s.soll, s.soll * 1.05, s.soll * .95]) textOk(Object.values(P.berichtRegress(s, P.werteRegress(s, r2(v)))), wo + ' Bericht 2');
    roh.push({ key: m.key, ...l, V: s.V, N: s.N, f: s.f, s: s.s, a: s.a, M: s.M, Q: Q.map(q => [q.anteil, q.f, q.s]), H: s.H, schaden: s.schaden, X: s.X, grenze: s.grenze, soll: s.soll, fragen: F.map(q => [q.id, q.wer, q.soll, q.weg]) });
  }
  const sp = L => `${Math.round(100 * Math.min(...L))} bis ${Math.round(100 * Math.max(...L))} %`;
  console.log(`${m.key} ${l.quelle} ${l.scanner}: Alarme echt ${sp(g)}, Ricos Anteil ${sp(c)}, ${arten.size} verschiedene Zahlensätze, ${((performance.now() - t0) / JE).toFixed(1)} ms je Partie, große Fragen ${Object.keys(gross)}\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', '));
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
