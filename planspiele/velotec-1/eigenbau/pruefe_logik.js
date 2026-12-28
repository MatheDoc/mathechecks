/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/velotec-1/eigenbau/pruefe_logik.js [zahlen.json] [modell]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). Mit Modell (taucher, sieben, barista) läuft nur dieses, so lassen sich alle drei gleichzeitig prüfen. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../velotec-gemeinsam/kosten.js'), { fehler, ok, textOk, schluss } = pruefer(/\b1 (Baristas|Wochen)\b|[^\d]0,00 €/), JE = 150, roh = [], ids = {}, nur = Deno.args[1], pkt = Kern.STUFEN;
let n = 0;
for (const m of P.MODELLE.filter(v => !nur || v.key === nur)) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, sp = {}, merke = (k, v) => { const r = sp[k] = sp[k] || [1e9, -1e9]; r[0] = Math.min(r[0], v); r[1] = Math.max(r[1], v); }, t0 = performance.now();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.halle, l.umbau, 1000 * i + 17), wo = [m.key, l.halle, l.umbau, i].join('/'); n++;
    Object.entries({ x0: s.x0, p: s.p, q: s.q, a: s.aGrenz, b: s.b, tGrenz: s.tGrenz, tMax: s.tMax, heute: s.heute, P: s.P, B: s.B, rate: s.rate }).forEach(([k, v]) => merke(k, v));
    /* Kosten steigen überall, und nur Material und Lohn ohne Aluminium sind je Stück immer positiv */
    for (const [f, al] of [...s.pfad, ...s.kurven].map(a => [P.Ka(s, a), a]).concat([s.b, s.tMax].map(t => [P.Kt(s, t), s.aFest]))) for (let x = 0; x <= Math.max(s.xM, s.xM2); x++) if (!(f.Ks(x) > 0 && f.kv(x) > al)) { ok(false, wo + ' Kostenverlauf'); break; }
    /* Entscheidung 1: beste Grenze gegen Durchprobieren */
    let G = -1e99; for (const v of [0, ...s.pfad, 1e9]) G = Math.max(G, P.werteGrenze(s, v).G); const g = P.werteGrenze(s, s.aGrenz);
    ok(Math.abs(G - g.G) < 1e-6 && Math.abs(g.G - g.best) < 1e-6 && g.stufe === 'gut', wo + ' beste Grenze'); ok(Math.abs(P.selbst(s, s.aGrenz) - P.fremd(s)) < 1e-6, wo + ' Gleichstand'); ok(P.fremd(s) > 0, wo + ' Auftragsfertiger bringt Gewinn');
    ok(s.pfad.length === 12 && s.pfad.every(a => a > 0) && [Math.floor, Math.ceil, Math.round].every(r => P.werteGrenze(s, r(s.aGrenz)).stufe === 'gut'), wo + ' Wochen'); ok([s.aNull, s.aBeste, s.aFix, s.q].every(v => P.werteGrenze(s, v).stufe === 'daneben'), wo + ' Fallen');
    /* Entscheidung 2: gegen Durchprobieren in Hundertsteln */
    let best = -1e99, tb = 0; for (let h = Math.round(s.b * 100); h <= Math.round(s.tMax * 100); h++) { const e = P.werteUmbau(s, h / 100); if (e.G > best + 1e-6) { best = e.G; tb = h / 100; } }
    ok(Math.abs(tb - s.tBest) < 1e-9, `${wo} bester Ausbau ${s.tBest} statt ${tb}`); ok(l.umbau === 'lohnt' ? tb > s.b && best > 0 : tb === s.b && (l.umbau === 'zuteuer' ? best === 0 : best === s.B), wo + ' Aussage');
    ok(P.werteUmbau(s, 0).G === P.werteUmbau(s, s.b).G && s.tBest <= s.tMax && s.P > s.aFest, wo + ' Rahmen');
    /* Fragen */
    const F = P.fragen(s); ok(F.length === 8 && F.filter(q => q.wert === Kern.GROSS).length === 3 && F.every((q, i) => q.zwei === i > 3) && F.every((q, i) => !i || i === 4 || F[i - 1].wer !== q.wer), wo + ' Fragen');
    for (const q of F) { ids[q.id] = (ids[q.id] || 0) + 1; ok(isFinite(q.soll) && Kern.stimmt(q, q.soll) && Kern.stimmt(q, Math.round(q.soll * 100) / 100), wo + ' ' + q.id + ' ' + q.soll); if (q.einheit === 'Stück') ok(Number.isInteger(q.soll), wo + ' ganze ' + q.id);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], wo + ' ' + q.id + ' ' + k)); q.bekannt.forEach(b => textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id)); textOk(P.rueckmeldung(q, q.soll * 1.5 + 9), wo); }
    [P.fertiger, P.jahr, P.angebot].forEach(f => textOk(f(s)[1], wo)); textOk([P.KaTex(s), P.KtTex(s)], wo + ' Terme');
    /* Berichte zu typischen Eingaben */
    for (const v of [s.aGrenz, Math.round(s.aGrenz), s.aFix, s.aNull, s.aBeste, s.q, 0, 1, 99999, s.aGrenz * .96, s.aGrenz * 1.05]) { const e = P.werteGrenze(s, v), r = P.berichtGrenze(s, e); textOk(Object.values(r), `${wo} Bericht 1 ${v}`); ok(r.zeilen.filter(z => z[5] === 'deine').length === 1, wo + ' Tabelle 1'); if (v === s.aFix) ok(/festen Kosten/.test(r.wahl), wo + ' Falle nicht erkannt'); }
    for (const v of [s.tBest, s.b, 0, s.tMax, Math.floor(s.tGrenz * 100) / 100, Math.ceil(s.tGrenz * 10) / 10, s.t1, Math.round(s.t2 * 100) / 100].filter(v => !v || v >= s.b)) { const r = P.berichtUmbau(s, P.werteUmbau(s, v)); textOk(Object.values(r), `${wo} Bericht 2 ${v}`); ok(r.zeilen.filter(z => z[6] === 'deine').length === 1, wo + ' Tabelle 2'); }
    /* Punkte ohne Rechnung */
    const w1 = v => pkt[P.werteGrenze(s, v).stufe], w2 = v => pkt[P.werteUmbau(s, v).stufe]; ok(w2(s.tBest) === 100, wo + ' beste Entscheidung 2');
    plus('E1 mittlere Kurve', w1(s.kurven[1])); plus('E1 Mitte aus a1 und a2', w1((s.a1 + s.a2) / 2)); plus('E1 Hälfte von q', w1(s.q / 2)); plus('E1 feste Kosten falsch', w1(s.aFix)); plus('E1 ohne Verlust', w1(s.aNull));
    plus('E2 nichts', w2(s.b)); plus('E2 größter', w2(s.tMax)); plus('E2 Mitte', w2((s.b + s.tMax) / 2)); plus('E2 abgerundet', w2(Math.max(s.b, Math.floor(s.tGrenz * 100) / 100))); if (l.umbau === 'lohnt') plus('E2 eine Nachkommastelle auf', w2(Math.ceil(s.tGrenz * 10) / 10));
    roh.push({ key: m.key, ...l, ...Object.fromEntries(['A', 'b', 'l', 'd', 'x0', 'q', 'p', 'pfad', 'kurven', 'a1', 'a2', 'aFest', 'P', 'B', 'rate', 'tMax', 'x1', 'x2', 'x3', 't1', 'v2', 'v3', 'aGrenz', 'aNull', 'aBeste', 'aFix', 'tGrenz', 'tBest'].map(k => [k, s[k]])), wochen: g.wochen.map(w => [w.eigen, w.G]), G2: best, fragen: F.map(q => [q.id, q.soll]) });
  }
  console.log(`${m.key} ${l.halle} ${l.umbau}, ${Math.round((performance.now() - t0) / JE)} ms je Partie\n   ` + Object.entries(sp).map(([k, v]) => `${k} ${v.map(x => +x.toFixed(1)).join('–')}`).join(', ') + '\n   ' + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', '));
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
