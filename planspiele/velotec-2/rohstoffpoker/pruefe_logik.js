/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/velotec-2/rohstoffpoker/pruefe_logik.js [zahlen.json] [modell]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). Mit Modell (stadt, kinder, renn) läuft nur dieses. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../velotec-gemeinsam/kosten.js', '../markt.js'), { fehler, ok, textOk, schluss } = pruefer(/−0(,0+)?[^\d,]/), JE = 60, roh = [], ids = {}, nur = Deno.args[1], pkt = Kern.STUFEN;
let n = 0;
for (const m of P.MODELLE.filter(v => !nur || v.key === nur)) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, sp = {}, merke = (k, v) => { const r = sp[k] = sp[k] || [1e9, -1e9]; r[0] = Math.min(r[0], v); r[1] = Math.max(r[1], v); }, t0 = performance.now(), seen = new Set();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.form, l.einkauf, l.kunststoff, l.umschlag, 1000 * i + 17), { h, N, w0, ws, p2 } = s, wo = [m.key, ...Object.values(l), i].join('/'); n++; seen.add([h.N.formel, h.A.formel].join());
    Object.entries({ w0, pG: h.pG, xG: h.xG, x0: s.x0, ws, w1: s.w1, w2: s.w2, p2, pU: s.pU, F: s.F, R: s.R, teil: s.teil, Q: s.Q }).forEach(([k, v]) => merke(k, v));
    /* Terme, Rechner und Angebot für ein w */
    for (const w of [w0, s.w2, ws]) { const A = s.angebot(w), q = s.markt(w); ok(Math.abs(A.p(0) - w) < 1e-9 && Math.abs(A.p(s.x1) - w - s.g(s.x1)) < 1e-9, wo + ' Angebot'); ok(Math.abs(N.p(q.xG) - A.p(q.xG)) < 1e-6 && q.xG > 0, wo + ' Gleichgewicht');
      [0, 7.3, 40].forEach(x => { [N, A].forEach(f => ok(Math.abs(Kern.rechne(f.text, x) - f.p(x)) < 1e-6 * Math.max(1, Math.abs(f.p(x))), `${wo} Rechner ${f.text}`)); }); }
    ok(!/\+-|--|^\+/.test(P.angebotTex(s)), wo + ' Schreibweise ' + P.angebotTex(s));
    /* Entscheidung 1 gegen Durchprobieren in Zehntelschritten */
    let b1 = null, G1 = -1e9; for (let k = 0; k <= Math.round(w0 * 20); k++) { const v = w0 - k / 20, G = P.werteEinkauf(s, v).G; if (G > G1) { G1 = G; b1 = v; } } ok(P.werteEinkauf(s, b1).stufe === 'gut', `${wo} Einkauf: ${b1} statt ${ws}`); ok(G1 > 0, wo + ' Prämie lohnt');
    const best = l.einkauf === 'reicht' ? w0 : Math.round(ws * 100) / 100; ok(P.werteEinkauf(s, best).stufe === 'gut' && P.werteEinkauf(s, best).da, wo + ' Einkauf gerundet'); ok(l.einkauf === 'reicht' || P.werteEinkauf(s, Math.floor(ws * 10) / 10).stufe === 'gut', wo + ' Einkauf auf Zehntel');
    /* Entscheidung 2: wer die Grenze ungefähr kennt, liegt bei jedem Umschlag richtig */
    ok((s.pU > p2) === (l.umschlag === 'ueber') && (s.w2 > w0) === (l.kunststoff === 'steigt'), wo + ' Fall'); [.97, .985, 1, 1.015, 1.03].forEach(f => { const e = P.werteVertrag(s, f * p2); ok(e.an === e.sollAn && e.stufe !== 'daneben', wo + ' Vertrag'); }); const xr = +s.m.xG.toFixed(2); ok(P.werteVertrag(s, Math.round(N.p(xr))).stufe !== 'daneben' && P.werteVertrag(s, +N.p(xr).toFixed(2)).stufe === 'gut', wo + ' Vertrag gerundet');
    ok(P.werteVertrag(s, l.umschlag === 'ueber' ? Math.max(h.pG, s.voll) : Math.min(h.pG, s.voll)).D * 1 <= 0, wo + ' Falle');
    const F = P.fragen(s); ok(F.length === 8 && F.filter(q => q.wert === Kern.GROSS).length === 2 && F.filter(q => q.zwei).length === 5, wo + ' Fragen');
    for (const q of F) { ids[q.id] = (ids[q.id] || 0) + 1; const st = q.einheit === 'Tsd. €' || q.einheit === '%' ? 1 : 100; ok(isFinite(q.soll) && q.soll > 0 && Kern.stimmt(q, Math.round(q.soll * st) / st), wo + ' gerundet ' + q.id + ' ' + q.soll);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], wo + ' ' + q.id + ' ' + k)); q.bekannt.forEach(b => { textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id); ok(!Kern.stimmt(q, b.wert), `${wo} ${q.id} nimmt „${b.name}“ an`); }); textOk(P.rueckmeldung(q, q.soll * 1.5 + 9), wo); }
    /* mit gerundeten Zwischenwerten weitergerechnet noch richtig */
    const x = +h.xG.toFixed(2), y = +s.y1.toFixed(2), p = +h.pG.toFixed(2), w = +s.w1.toFixed(2); ok(Kern.stimmt(F[2], N.p(x)) && Kern.stimmt(F[4], s.P1 - s.g(y)) && Kern.stimmt(F[5], x - y) && Kern.stimmt(F[6], y * s.P1) && Kern.stimmt(F[7], 100 * (s.P1 - p) / (w - w0)), wo + ' Folgefehler');
    [P.praemie, P.boerse, P.ansage].forEach(f => textOk(f(s)[1], wo));
    for (const v of [w0, best, best * .97, best * .8, w0 / 2, 0, .95 * w0].map(v => Math.round(v * 100) / 100)) { const r = P.berichtEinkauf(s, P.werteEinkauf(s, v)); textOk(Object.values(r), `${wo} Bericht 1 ${v}`); ok(r.zeilen.filter(z => z[5] === 'deine').length === 1 && r.zeilen.length <= 4, wo + ' Tabelle 1'); }
    for (const v of [p2, Math.round(p2), h.pG, s.voll, s.pU, .5 * p2, 1.4 * p2, 1.02 * p2]) { const r = P.berichtVertrag(s, P.werteVertrag(s, v)); textOk(Object.values(r), `${wo} Bericht 2 ${v}`); ok(r.zeilen.filter(z => z[4] === 'deine').length === 1 && r.zeilen.length <= 4, wo + ' Tabelle 2'); }
    /* Punkte ohne Verständnis; Anteil: heutiger Preis plus Anteil aus der letzten Frage mal Aufschlag */
    const e1 = v => pkt[P.werteEinkauf(s, v).stufe], e2 = v => pkt[P.werteVertrag(s, v).stufe]; plus('E1 nichts ändern', e1(w0)); plus('E1 20 % billiger', e1(.8 * w0)); plus('E1 40 % billiger', e1(.6 * w0)); plus('E2 alter Preis', e2(h.pG)); plus('E2 halber Aufschlag', e2(h.pG + (s.w2 - w0) / 2)); [40, 60, 70].forEach(a => plus(`E2 immer ${a} %`, e2(h.pG + a / 100 * (s.w2 - w0)))); plus('E2 mit Anteil', e2(h.pG + s.teil / 100 * (s.w2 - w0)));
    const t = q => [q.a, q.b, q.c, q.E, q.k]; roh.push({ key: m.key, ...l, N: t(N), A: t(h.A), ...Object.fromEntries(['w0', 'x0', 'ws', 'x1', 'P1', 'w1', 'w2', 'p2', 'pU', 'F', 'R'].map(k => [k, s[k]])), fragen: F.map(q => [q.id, q.soll]) });
  }
  ok(seen.size > .95 * JE, [m.key, 'zu wenig Abwechslung', seen.size].join(' '));
  console.log(`${m.key} ${Object.values(l).join(' ')}, ${Math.round((performance.now() - t0) / JE)} ms je Partie\n   ` + Object.entries(sp).map(([k, v]) => `${k} ${v.map(x => +x.toFixed(2)).join('–')}`).join(', ') + '\n   ' + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', '));
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
