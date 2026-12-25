/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/velotec-2/ansturm/pruefe_logik.js [zahlen.json] [modell]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). Mit Modell (falter, pinguin, koenig) läuft nur dieses. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../velotec-gemeinsam/kosten.js', '../zyklus.js'), { fehler, ok, textOk, schluss } = pruefer(/\b1 (Monate|Monaten)\b/), JE = 150, roh = [], ids = {}, nur = Deno.args[1], pkt = Kern.STUFEN;
let n = 0;
for (const m of P.MODELLE.filter(v => !nur || v.key === nur)) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, sp = {}, merke = (k, v) => { const r = sp[k] = sp[k] || [1e9, -1e9]; r[0] = Math.min(r[0], v); r[1] = Math.max(r[1], v); }, t0 = performance.now(), seen = new Set();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.start, l.programm, 1000 * i + 17), { f, g } = s, wo = [m.key, l.start, l.programm, i].join('/'); n++; seen.add([f.u, f.v, g.u, g.v].join());
    Object.entries({ tH1: f.tH, tH2: g.tH, max1: f.a(f.tH), max2: s.hoch, tP: s.tP, K0: s.K0, best: s.best, B: s.B, rate: s.rate, xM: s.xM, xM2: s.xM2 }).forEach(([k, v]) => merke(k, v));
    /* Absatz immer positiv, nach dem höchsten Punkt fallend */
    for (const h of [f, g]) { let gut = true; for (let t = 0; t <= 60; t += .05) if (!(h.a(t) > 0) || (t > h.tH + .01 && h.a1(t) >= 0)) gut = false; ok(gut, wo + ' Verlauf'); }
    /* Entscheidung 1 gegen Durchprobieren in Zehnteln */
    let b1 = 0; for (let k = 0; k <= 300; k++) if (f.a(k / 10) > f.a(b1)) b1 = k / 10; ok(P.werteSchicht(s, b1).stufe === 'gut', wo + ' Schicht'); ok((l.start === 'delle') === (f.a1(0) < 0) && (f.tT != null) === (l.start === 'delle'), wo + ' Lage');
    /* Entscheidung 2 gegen Durchprobieren aller Kapazitäten; nötig ist der größte Absatz ab tP */
    let max = 0; for (let t = s.tP; t <= 60; t += .002) max = Math.max(max, g.a(t)); let G = -1e99, v2 = 0; for (let v = s.K0; v <= Math.ceil(s.hoch * 1.2); v++) { const x = (v >= max ? s.B : 0) - s.rate * (v - s.K0); if (x > G) { G = x; v2 = v; } }
    ok(v2 === s.best && G > 0, `${wo} Kapazität ${s.best} statt ${v2}`); ok(P.werteLinie(s, s.best).stufe === 'gut' && P.werteLinie(s, 0).v === s.K0, wo + ' Stufe'); if (l.programm !== 'reicht') ok(P.werteLinie(s, s.best - 1).stufe === 'brauchbar', wo + ' abgerundet');
    const F = P.fragen(s); ok(F.length === 8 && F.filter(q => q.wert === Kern.GROSS).length === 2 && F.filter(q => q.zwei).length === 5, wo + ' Fragen');
    for (const q of F) { ids[q.id] = (ids[q.id] || 0) + 1; ok(isFinite(q.soll) && Kern.stimmt(q, Math.round(q.soll * (q.einheit === 'Monate' ? 10 : 1)) / (q.einheit === 'Monate' ? 10 : 1)), wo + ' gerundet ' + q.id + ' ' + q.soll);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], wo + ' ' + q.id + ' ' + k)); q.bekannt.forEach(b => textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id)); textOk(P.rueckmeldung(q, q.soll * 1.5 + 9), wo); }
    /* mit auf zwei Stellen gerundetem Zeitpunkt noch richtig */
    ok(Kern.stimmt(F[7], Math.round(g.a(Math.round(g.tW1 * 100) / 100))), wo + ' schwung gerundet');
    [P.video, P.angebot].forEach(h => textOk(h(s)[1], wo)); textOk([0, 1, 2].flatMap(k => [f.tex(k), g.tex(k)]), wo + ' Terme');
    /* der Term im Rechner ergibt die Funktion */
    [h => h.a.bind(h), h => h.a1.bind(h), h => h.a2.bind(h)].forEach((h, k) => [0, 3.7, 12].forEach(t => ok(Math.abs(Kern.rechne(g.text(k), t, 't') - h(g)(t)) < 1e-6 * s.hoch, `${wo} Rechner ${g.text(k)}`)));
    for (const v of [f.tH, b1, f.tW1, f.tW2, f.tT, 0, 1, f.tH + .7, 40].filter(v => v != null)) { const r = P.berichtSchicht(s, P.werteSchicht(s, v)); textOk(Object.values(r), `${wo} Bericht 1 ${v}`); ok(r.zeilen.filter(z => z[4] === 'deine').length === 1, wo + ' Tabelle 1'); }
    for (const v of [s.best, 0, s.K0, s.best - 1, Math.round(s.best * 1.004), Math.ceil(s.hoch), Math.ceil(g.a(s.tP)), 2 * s.best, s.best + 3].filter(v => !v || v >= s.K0)) { const r = P.berichtLinie(s, P.werteLinie(s, v)); textOk(Object.values(r), `${wo} Bericht 2 ${v}`); ok(r.zeilen.filter(z => z[5] === 'deine').length === 1 && r.zeilen.length <= 4, wo + ' Tabelle 2'); }
    /* Punkte ohne Verständnis */
    const w1 = v => pkt[P.werteSchicht(s, v).stufe], w2 = v => pkt[P.werteLinie(s, Math.max(s.K0, v)).stufe]; plus('E1 Monat 7', w1(7)); plus('E1 stärkster Anstieg', w1(f.tW1)); plus('E1 erste Nullstelle', w1(f.tT ?? f.tH)); plus('E1 letzte Frage 2', w1(s.t1));
    plus('E2 nichts', w2(s.K0)); plus('E2 immer Spitze', w2(Math.ceil(s.hoch))); plus('E2 immer Programmstart', w2(Math.ceil(g.a(s.tP)))); plus('E2 Spitze grob abgelesen', w2(Math.ceil(s.hoch / m.rund) * m.rund)); plus('E2 K0 mal 1,5', w2(Math.round(s.K0 * 1.5)));
    const teil = h => ({ u: h.u, v: h.v, w: h.w, c: h.c, d: h.d, tH: h.tH, tT: h.tT, tW1: h.tW1, tW2: h.tW2, k1: h.k1, k2: h.k2 });
    roh.push({ key: m.key, ...l, f: teil(f), g: teil(g), ...Object.fromEntries(['t0', 'y1', 'tP', 'K0', 'rate', 'B', 'noetig', 'best', 'n', 'S'].map(k => [k, s[k]])), G2: G, fragen: F.map(q => [q.id, q.soll]) });
  }
  ok(seen.size > .97 * JE, [m.key, l.start, l.programm, 'zu wenig Abwechslung', seen.size].join(' '));
  console.log(`${m.key} ${l.start} ${l.programm}, ${Math.round((performance.now() - t0) / JE)} ms je Partie\n   ` + Object.entries(sp).map(([k, v]) => `${k} ${v.map(x => +x.toFixed(1)).join('–')}`).join(', ') + '\n   ' + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', '));
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
