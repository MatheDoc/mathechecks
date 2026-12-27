/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/velotec-2/sonderedition/pruefe_logik.js [zahlen.json] [modell]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). Mit Modell (stadt, kinder, renn) läuft nur dieses. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../velotec-gemeinsam/kosten.js', '../markt.js'), { fehler, ok, textOk, schluss } = pruefer(/−0(,0+)?[^\d,]/), JE = 200, roh = [], ids = {}, nur = Deno.args[1], pkt = Kern.STUFEN;
let n = 0;
const flaeche = (h, a, b, k = 2000) => { let x = 0; for (let j = 0; j < k; j++) x += h(a + (b - a) * (j + .5) / k); return x * (b - a) / k; };
for (const m of P.MODELLE.filter(v => !nur || v.key === nur)) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, sp = {}, merke = (k, v) => { const r = sp[k] = sp[k] || [1e9, -1e9]; r[0] = Math.min(r[0], v); r[1] = Math.max(r[1], v); }, t0 = performance.now(), seen = new Set();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.markt, l.edition, 1000 * i + 17), { h, KR } = s, wo = [m.key, l.markt, l.edition, i].join('/'); n++; seen.add([h.N.formel, s.m.N.formel].join());
    Object.entries({ pG: h.pG, xG: h.xG, KR, PR: s.PR, dreieck: s.dreieckK / KR, pG2: s.m.pG, p2: s.p2, H2: s.m.N.p(0), Amax: s.Amax, F: s.F, P2: s.P2 }).forEach(([k, v]) => merke(k, v));
    for (const q of [h, s.m]) for (const f of [q.N, q.A]) {   /* Stammfunktion und Terme im Rechner */
      ok(Math.abs(flaeche(x => f.p(x), 0, q.xG) - f.S(q.xG) + f.S(0)) < 1e-4 * Math.abs(f.S(q.xG) - f.S(0)), wo + ' Stammfunktion');
      [0, 7.3, 40].forEach(x => { ok(Math.abs(Kern.rechne(f.stammText, x) - f.S(x)) < 1e-6 * Math.max(1, Math.abs(f.S(x))), `${wo} Rechner ${f.stammText}`); ok(Math.abs(Kern.rechne(f.text, x) - f.p(x)) < 1e-6 * Math.max(1, f.p(x)), wo + ' Rechner'); }); textOk([f.stamm, f.formel], wo + ' Terme'); ok(!/\+-|--|^\+/.test(f.stamm + f.stammText), wo + ' Schreibweise ' + f.stamm);
    }
    /* Entscheidung 1 gegen Durchprobieren, auch mit den gerundeten Angaben auf dem Bildschirm */
    ok(P.wertePauschale(s, Math.round(KR)).stufe === 'gut' && P.wertePauschale(s, Math.round(KR)).an, wo + ' Pauschale'); const xr = +h.xG.toFixed(2), pr = +h.pG.toFixed(2); ok(P.wertePauschale(s, Math.round(h.N.S(xr) - h.N.S(0) - xr * pr)).stufe === 'gut', wo + ' Pauschale gerundet'); ok(!P.wertePauschale(s, 1.01 * KR + 2).an, wo + ' überreizt');
    /* Entscheidung 2 gegen Durchprobieren */
    let b2 = 0, G = 0, A = 0; for (let v = s.m.pG + .01; v < s.m.N.p(0); v += s.m.N.p(0) / 3000) { const w = P.werteEdition(s, v); A = Math.max(A, w.mehr); if (w.G > G) { G = w.G; b2 = v; } } ok(l.edition === 'teuer' ? b2 === 0 : Math.abs(b2 / s.p2 - 1) < .01, `${wo} Edition ${s.p2} statt ${b2}`); ok(Math.abs(A / s.Amax - 1) < 1e-3, wo + ' Abschöpfung');
    ok(P.werteEdition(s, l.edition === 'teuer' ? 0 : Math.round(s.p2 * 100) / 100).stufe === 'gut' && (l.edition === 'teuer' || P.werteEdition(s, Math.round(s.p2)).stufe === 'gut'), wo + ' Stufe');
    const F = P.fragen(s); ok(F.length === 8 && F.filter(q => q.wert === Kern.GROSS).length === 2 && F.filter(q => q.zwei).length === 5, wo + ' Fragen');
    for (const q of F) { ids[q.id] = (ids[q.id] || 0) + 1; const st = q.einheit === 'Tsd. €' ? 1 : 100; ok(isFinite(q.soll) && q.soll > 0 && Kern.stimmt(q, Math.round(q.soll * st) / st), wo + ' gerundet ' + q.id + ' ' + q.soll);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], wo + ' ' + q.id + ' ' + k)); q.bekannt.forEach(b => { textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id); ok(!Kern.stimmt(q, b.wert), `${wo} ${q.id} nimmt „${b.name}“ an`); }); textOk(P.rueckmeldung(q, q.soll * 1.5 + 9), wo); }
    /* das Dreieck genügt für die Schätzfrage; mit gerundeten Zwischenwerten weitergerechnet noch richtig */
    const x = +s.m.xG.toFixed(2), p = +s.m.pG.toFixed(2); ok(Kern.stimmt(F[1], Math.round(h.xG) * (Math.round(h.pG) - Math.round(h.A.p(0))) / 2), wo + ' Dreieck'); ok(Kern.stimmt(F[4], x * p - s.m.A.S(x)) && Kern.stimmt(F[6], +s.xP.toFixed(2) * (s.P2 - p)), wo + ' Folgefehler');
    [P.verband, P.jahr, P.gold].forEach(f => textOk(f(s)[1], wo));
    for (const v of [KR, Math.round(KR), 0, 1, s.W, h.U, s.PR, s.dreieckK, KR * 1.015, KR * .9, 3 * KR].map(Math.round)) { const r = P.berichtPauschale(s, P.wertePauschale(s, v)); textOk(Object.values(r), `${wo} Bericht 1 ${v}`); ok(r.zeilen.filter(z => z[4] === 'deine').length === 1, wo + ' Tabelle 1'); }
    for (const v of [0, s.p2, Math.round(s.p2), s.P2, s.m.pG * 1.05, s.m.N.p(0) - 1, s.p2 * 1.04, s.p2 * .95]) { const r = P.berichtEdition(s, P.werteEdition(s, v)); textOk(Object.values(r), `${wo} Bericht 2 ${v}`); ok(r.zeilen.filter(z => z[5] === 'deine').length === 1 && r.zeilen.length <= 5, wo + ' Tabelle 2'); }
    /* Punkte ohne Verständnis */
    const w1 = v => pkt[P.wertePauschale(s, v).stufe], w2 = v => pkt[P.werteEdition(s, v).stufe], H = s.m.N.p(0); plus('E1 Dreieck', w1(s.dreieckK)); plus('E1 Dreieck minus 10 %', w1(.9 * s.dreieckK)); plus('E1 Hälfte vom Umsatz', w1(h.U / 2)); plus('E2 nichts', w2(0)); plus('E2 Mitte', w2((s.m.pG + H) / 2)); plus('E2 1,5 mal Marktpreis', w2(1.5 * s.m.pG)); plus('E2 0,8 mal Höchstpreis', w2(.8 * H));
    const teil = q => [q.a, q.b, q.c, q.E, q.k]; roh.push({ key: m.key, ...l, h: [teil(h.N), teil(h.A)], m: [teil(s.m.N), teil(s.m.A)], ...Object.fromEntries(['KR', 'W', 'p2', 'Amax', 'F', 'x0', 'x1', 'P2'].map(k => [k, s[k]])), fragen: F.map(q => [q.id, q.soll]) });
  }
  ok(seen.size > .97 * JE, [m.key, 'zu wenig Abwechslung', seen.size].join(' '));
  console.log(`${m.key} ${Object.values(l).join(' ')}, ${Math.round((performance.now() - t0) / JE)} ms je Partie\n   ` + Object.entries(sp).map(([k, v]) => `${k} ${v.map(x => +x.toFixed(2)).join('–')}`).join(', ') + '\n   ' + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', '));
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
