/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/velotec-2/auflage/pruefe_logik.js [zahlen.json] [modell]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). Mit Modell (falter, pinguin, koenig) läuft nur dieses. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../velotec-gemeinsam/kosten.js', '../zyklus.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d,\u00a0])1\u00a0(Monate|Monaten|Kupplungen)\b/), JE = 150, roh = [], ids = {}, nur = Deno.args[1], pkt = Kern.STUFEN;
let n = 0;
for (const m of P.MODELLE.filter(v => !nur || v.key === nur)) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, sp = {}, merke = (k, v) => { const r = sp[k] = sp[k] || [1e9, -1e9]; r[0] = Math.min(r[0], v); r[1] = Math.max(r[1], v); }, t0 = performance.now(), seen = new Set(), enden = {};
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.lieferung, l.schluss, 1000 * i + 17), { f, tA, tE } = s, wo = [m.key, l.lieferung, l.schluss, i].join('/'); n++; seen.add([f.u, f.v, f.w].join()); enden[s.ende] = (enden[s.ende] || 0) + 1;
    Object.entries({ tH: f.tH, hoch: f.spitze, tN: f.tN, c: f.c, tA, tE, n1: s.n1, n2: s.n2, R: s.R, best: s.best, sy: s.sy, xM: s.xM }).forEach(([k, v]) => merke(k, v));
    /* bis zum Marktaustritt positiv, nach der Spitze fallend */
    let gut = f.u < 0; for (let t = 0; t < f.tN - .01; t += .05) if (!(f.a(t) > 0) || (t > f.tH + .01 && f.a1(t) >= 0) || (t < f.tH - .01 && f.a1(t) <= 0)) gut = false; ok(gut, wo + ' Verlauf');
    ok(tA >= s.t2 && tE > tA && tE <= f.tN + 1e-9 && (l.lieferung === 'start') === (s.t1 === 0) && s.xM >= f.tN, wo + ' Zeiten');
    /* Fläche unter dem Graphen durch Aufsummieren, nicht über die Stammfunktion */
    const flaeche = (a, b, k = 4000) => { let x = 0; for (let j = 0; j < k; j++) x += f.a(a + (b - a) * (j + .5) / k); return x * (b - a) / k; };
    const b1 = flaeche(s.t1, s.t2), b2 = flaeche(tA, tE); ok(Math.abs(b1 - s.bed1) < 1e-4 * b1 && Math.abs(b2 - s.bed2) < 1e-4 * b2, wo + ' Fläche');
    /* So liest man ab: Trapeze der Breite 2 mit grob abgelesenen Höhen. Das muss für volle Punkte reichen, meistens jedenfalls */
    const st = s.sy / 10, ab = t => Math.round(f.a(t) / st) * st; let trapez = 0; for (let t = s.t1; t < s.t2; t += 2) trapez += ab(t) + ab(t + 2); plus('E1 Trapeze', pkt[P.werteLiefer(s, trapez).stufe]); ok(P.werteLiefer(s, trapez).stufe !== 'daneben', wo + ' Trapeze');
    let rechteck = 0; for (let t = s.t1; t < s.t2; t += 2) rechteck += 2 * ab(t + 1); ok(P.werteLiefer(s, rechteck).stufe === 'gut', wo + ' Rechtecke'); ok(P.werteLiefer(s, s.n1).stufe === 'gut', wo + ' Lieferung');
    /* Entscheidung 2 gegen Durchprobieren */
    let best = 0, S = 1e99; for (let v = 0; v <= Math.ceil(s.n2 * 1.3); v++) { const w = P.werteAuflage(s, v).schaden; if (w < S - 1e-9) { S = w; best = v; } } ok(best === s.best && S === 0, `${wo} Auflage ${s.best} statt ${best}`); ok(P.werteAuflage(s, s.best).stufe === 'gut', wo + ' Stufe');
    /* mit auf zwei Stellen gerundetem Marktaustritt und abgelesenem Ende noch richtig */
    if (l.schluss === 'markt') [2, 1].forEach(k => ok(P.werteAuflage(s, Math.ceil(P.summe(f, tA, +f.tN.toFixed(k))) - s.R).stufe === 'gut', wo + ' Ende gerundet'));
    const F = P.fragen(s); ok(F.length === 8 && F.filter(q => q.wert === Kern.GROSS).length === 2 && F.filter(q => q.zwei).length === 5, wo + ' Fragen');
    for (const q of F) { ids[q.id] = (ids[q.id] || 0) + 1; const st = q.einheit === 'Monate' ? 10 : 1; ok(isFinite(q.soll) && Kern.stimmt(q, Math.round(q.soll * st) / st), wo + ' gerundet ' + q.id + ' ' + q.soll);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], wo + ' ' + q.id + ' ' + k)); q.bekannt.forEach(b => textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id)); textOk(P.rueckmeldung(q, q.soll * 1.5 + 9), wo); }
    [P.terme, P.abschied].forEach(h => textOk(h(s)[1], wo)); textOk(P.bisWann(s), wo); textOk([f.tex(0), f.S.tex(0)], wo + ' Terme');
    /* die Terme im Rechner ergeben die Funktionen */
    [f, f.S].forEach(h => [0, 3.7, 12].forEach(t => ok(Math.abs(Kern.rechne(h.text(0), t, 't') - h.a(t)) < 1e-6 * Math.max(1, Math.abs(h.a(t))), `${wo} Rechner ${h.text(0)}`)));
    const L = s.t2 - s.t1;
    for (const v of [s.n1, s.n1 - 1, s.n1 + 1, 0, 1, Math.round(f.spitze * L), Math.round(f.spitze), Math.round(f.a(s.t2) * L), Math.round(P.summe(f, 0, s.t2)), Math.round(s.n1 * 1.08), 3 * s.n1]) { const r = P.berichtLiefer(s, P.werteLiefer(s, v)); textOk(Object.values(r), `${wo} Bericht 1 ${v}`); ok(r.zeilen.filter(z => z[3] === 'deine').length === 1, wo + ' Tabelle 1'); }
    for (const v of [s.best, 0, 1, s.best + 1, Math.max(0, s.best - 1), s.n2, Math.ceil(s.voll), Math.max(0, Math.ceil(s.voll) - s.R), Math.round(s.best * 1.02), 3 * s.n2]) { const r = P.berichtAuflage(s, P.werteAuflage(s, v)); textOk(Object.values(r), `${wo} Bericht 2 ${v}`); ok(r.zeilen.filter(z => z[5] === 'deine').length === 1 && r.zeilen.length <= 5, wo + ' Tabelle 2'); }
    /* Punkte ohne Verständnis */
    const w1 = v => pkt[P.werteLiefer(s, v).stufe], w2 = v => pkt[P.werteAuflage(s, Math.max(0, Math.ceil(v))).stufe]; plus('E1 halbe Spitze mal Dauer', w1(f.spitze * L / 2)); plus('E1 Mitte mal Dauer', w1(f.a((s.t1 + s.t2) / 2) * L)); plus('E1 Anfang und Ende gemittelt', w1((f.a(s.t1) + f.a(s.t2)) / 2 * L)); plus('E1 letzte Frage', w1((s.q0 - s.p0) * s.m0));
    plus('E2 nichts', w2(0)); plus('E2 Vorrat vergessen', w2(s.bed2)); plus('E2 immer bis zum Ende', w2(s.voll - s.R)); plus('E2 Dreieck', w2(f.a(tA) * (tE - tA) / 2 - s.R)); plus('E2 Trapez', w2((f.a(tA) + f.a(tE)) * (tE - tA) / 2 - s.R));
    roh.push({ key: m.key, ...l, ende: s.ende, ...Object.fromEntries(['u', 'v', 'w', 'c', 'tH', 'tN'].map(k => [k, f[k]])), S: f.S.k0, ...Object.fromEntries(['t0', 'p0', 'q0', 'm0', 'unten', 'sy', 'sx', 'S', 'n', 'p', 'q', 't1', 't2', 'n1', 'tA', 'tE', 'R', 'n2', 'best', 'preis', 'gewinn'].map(k => [k === 'S' ? 'Sw' : k, s[k]])), e1: F[3].id === 'beginn' ? 0 : s.t0, fragen: F.map(q => [q.id, q.soll]) });
  }
  ok(seen.size > .97 * JE, [m.key, l.lieferung, l.schluss, 'zu wenig Abwechslung', seen.size].join(' '));
  console.log(`${m.key} ${l.lieferung} ${l.schluss}, ${Math.round((performance.now() - t0) / JE)} ms je Partie, Ende ${JSON.stringify(enden)}\n   ` + Object.entries(sp).map(([k, v]) => `${k} ${v.map(x => +x.toFixed(1)).join('–')}`).join(', ') + '\n   ' + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', '));
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
