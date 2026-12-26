/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/velotec-2/preisfrage/pruefe_logik.js [zahlen.json] [modell]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). Mit Modell (stadt, kinder, renn) läuft nur dieses. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../velotec-gemeinsam/kosten.js', '../markt.js'), { fehler, ok, textOk, schluss } = pruefer(/−0(,0+)?[^\d,]/), JE = 120, roh = [], ids = {}, nur = Deno.args[1], pkt = Kern.STUFEN;
let n = 0;
/* Stelle, an der die monotone Funktion h den Wert y annimmt */
const stelle = (h, y, a, b) => { const auf = h(b) > h(a); for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (h(m) < y === auf) a = m; else b = m; } return (a + b) / 2; };
for (const m of P.MODELLE.filter(v => !nur || v.key === nur)) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, sp = {}, merke = (k, v) => { const r = sp[k] = sp[k] || [1e9, -1e9]; r[0] = Math.min(r[0], v); r[1] = Math.max(r[1], v); }, t0 = performance.now(), seen = new Set();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.nachfrage, l.deckel, l.form, 1000 * i + 17), wo = [m.key, l.nachfrage, l.deckel, l.form, i].join('/'); n++; seen.add([s.h.N.formel, s.m.N.formel].join());
    Object.entries({ pG1: s.h.pG, pG2: s.n.pG, pG: s.m.pG, xG: s.m.xG, xS: s.m.xS, D: s.D, fehlt: s.fehlt, kI: s.kI, u1: s.u1 }).forEach(([k, v]) => merke(k, v));
    for (const q of [s.h, s.n, s.m]) {   /* Nachfrage fällt, Angebot steigt, Gleichgewicht und Mengen stimmen */
      let gut = true; for (let k = 0; k < 50; k++) { const a = q.xS * k / 50, b = q.xS * (k + 1) / 50; if (!(q.N.p(b) < q.N.p(a) && q.A.p(b) > q.A.p(a))) gut = false; } ok(gut, wo + ' Verlauf');
      const xG = stelle(x => q.N.p(x) - q.A.p(x), 0, 0, q.xS); ok(Math.abs(xG - q.xG) < 1e-6 * q.xS && Math.abs(q.A.p(xG) - q.pG) < 1e-5 * q.pG && Math.abs(q.N.p(q.xS)) < 1e-6, wo + ' Gleichgewicht');
      for (const p of [.8, 1, 1.2].map(f => f * q.pG)) if (p > q.A.p(0) && p < q.N.p(0)) ok(Math.abs(q.N.p(q.N.menge(p)) - p) < 1e-6 * p && (q.A.menge(p) === 0 || Math.abs(q.A.p(q.A.menge(p)) - p) < 1e-6 * p), wo + ' Menge');
      [q.N, q.A].forEach(f => [0, 7.3, 40].forEach(x => ok(Math.abs(Kern.rechne(f.text, x) - f.p(x)) < 1e-6 * Math.max(1, Math.abs(f.p(x))), `${wo} Rechner ${f.text}`)));
    }
    ok((s.D < s.m.pG) === (l.deckel === 'luecke') && (s.n.pG > s.h.pG) === (l.nachfrage === 'steigt') && s.kI < s.P, wo + ' Lage');
    /* Entscheidung 1: Preis mit dem kleinsten Unterschied der Mengen */
    let b1 = 0, d1 = 1e9; for (let p = 1; p <= Math.ceil(s.n.N.p(0)); p++) { const d = Math.abs(P.werteKatalog(s, p).luecke); if (p > s.n.A.p(0) && d < d1) { d1 = d; b1 = p; } } ok(P.werteKatalog(s, b1).stufe === 'gut' && P.werteKatalog(s, Math.round(s.n.pG)).stufe === 'gut', wo + ' Katalog');
    /* Entscheidung 2 gegen Durchprobieren */
    let b2 = 0, G = -1e9; for (let v = 0; v <= 1.3 * s.m.xS; v += .05) { const g = P.werteImport(s, v).G; if (g > G + 1e-9) { G = g; b2 = v; } } ok(Math.abs(b2 - s.fehlt) < .06, `${wo} Import ${s.fehlt} statt ${b2}`); ok(P.werteImport(s, Math.round(s.fehlt * 100) / 100).stufe === 'gut', wo + ' Stufe');
    const F = P.fragen(s); ok(F.length === 8 && F.filter(q => q.wert === Kern.GROSS).length === 2 && F.filter(q => q.zwei).length === 5, wo + ' Fragen');
    for (const q of F) { ids[q.id] = (ids[q.id] || 0) + 1; const st = q.zwei ? 100 : 1; ok(isFinite(q.soll) && q.soll > 0 && Kern.stimmt(q, Math.round(q.soll * st) / st), wo + ' gerundet ' + q.id + ' ' + q.soll);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], wo + ' ' + q.id + ' ' + k)); q.bekannt.forEach(b => { textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id); }); textOk(P.rueckmeldung(q, q.soll * 1.5 + 9), wo); }
    /* mit der gerundeten Menge weitergerechnet noch richtig */
    const x2 = Math.round(s.m.xG * 100) / 100, p2 = Math.round(s.m.N.p(x2) * 100) / 100; ok(Kern.stimmt(F[5], p2) && Kern.stimmt(F[5], Math.round(s.m.A.p(x2) * 100) / 100) && Kern.stimmt(F[6], x2 * p2), wo + ' Folgefehler');
    [P.saison, P.jahr, P.deckel].forEach(h => textOk(h(s)[1], wo)); textOk([s.m.N.formel, s.m.A.formel], wo);
    for (const v of [s.n.pG, Math.round(s.n.pG), s.h.pG, 1, s.n.N.p(0) + 5, s.n.pG * 1.06, s.n.pG * .8, s.n.pG * 1.2]) { const r = P.berichtKatalog(s, P.werteKatalog(s, v)); textOk(Object.values(r), `${wo} Bericht 1 ${v}`); ok(r.zeilen.filter(z => z[5] === 'deine').length === 1, wo + ' Tabelle 1'); }
    for (const v of [s.fehlt, 0, s.xN, s.xA, Math.abs(s.m.xG - s.xA), Math.abs(s.xA - s.xN), s.fehlt * .96, s.fehlt * 1.3 + 1, 3]) { const r = P.berichtImport(s, P.werteImport(s, v)); textOk(Object.values(r), `${wo} Bericht 2 ${v}`); ok(r.zeilen.filter(z => z[5] === 'deine').length === 1 && r.zeilen.length <= 5, wo + ' Tabelle 2'); }
    /* Punkte ohne Verständnis */
    const w1 = v => pkt[P.werteKatalog(s, v).stufe], w2 = v => pkt[P.werteImport(s, Math.max(0, v)).stufe]; plus('E1 heute', w1(s.h.pG)); plus('E1 halber Höchstpreis', w1(s.n.N.p(0) / 2)); plus('E1 Mitte aus Höchst- und Mindestpreis', w1((s.n.N.p(0) + s.n.A.p(0)) / 2)); plus('E1 heute plus/minus 20 %', w1(s.h.pG * (l.nachfrage === 'steigt' ? 1.2 : .8)));
    plus('E2 nichts', w2(0)); plus('E2 immer Abstand', w2(Math.abs(s.xN - s.xA))); plus('E2 letzte Frage', w2(s.u1)); plus('E2 bis Gleichgewicht', w2(s.m.xG - s.xA));
    const teil = q => [q.a, q.b, q.c, q.E, q.k]; roh.push({ key: m.key, ...l, h: [teil(s.h.N), teil(s.h.A)], n: [teil(s.n.N), teil(s.n.A)], m: [teil(s.m.N), teil(s.m.A)], pG: [s.h.pG, s.n.pG, s.m.pG], ...Object.fromEntries(['D', 'P', 'kI', 'fehlt', 'P0', 'x0', 'P1'].map(k => [k, s[k]])), fragen: F.map(q => [q.id, q.soll]) });
  }
  ok(seen.size > .97 * JE, [m.key, 'zu wenig Abwechslung', seen.size].join(' '));
  console.log(`${m.key} ${Object.values(l).join(' ')}, ${Math.round((performance.now() - t0) / JE)} ms je Partie\n   ` + Object.entries(sp).map(([k, v]) => `${k} ${v.map(x => +x.toFixed(1)).join('–')}`).join(', ') + '\n   ' + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', '));
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
