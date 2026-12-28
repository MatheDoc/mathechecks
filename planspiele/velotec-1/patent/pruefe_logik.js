/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/velotec-1/patent/pruefe_logik.js [zahlen.json] [modell]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). Mit Modell (taucher, sieben, barista) läuft nur dieses, so lassen sich alle drei gleichzeitig prüfen. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../velotec-gemeinsam/kosten.js'), { fehler, ok, textOk, schluss } = pruefer(/\b1 (Baristas)\b|[^\d]0,00 €/), JE = 150, roh = [], ids = {}, nur = Deno.args[1];
const pkt = Kern.STUFEN, neben = (u, v) => Math.abs(u - v) / v; let n = 0;
for (const m of P.MODELLE.filter(v => !nur || v.key === nur)) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, xs = [], ps = [], verh = [], t0 = performance.now();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.ereignis, l.richtung, 1000 * i + 17), { f, g, w, w2 } = s, wo = [m.key, l.ereignis, l.richtung, i].join('/'); n++; xs.push(w.x); ps.push(w.p);
    /* bester Preis gegen Durchprobieren aller ganzen Preise, größter Erlös ebenso */
    for (const [M, b] of [[f, w], [g, w2]]) { let G = -1e99, E = -1, pG = 0, eE = 0; for (let v = 1; v <= M.n + 5; v++) { const e = M.bei(v); if (e.G > G + 1e-6) { G = e.G; pG = v; } if (e.E > E) { E = e.E; eE = v; } }
      ok(Math.abs(G - b.G) < 1e-6 && Math.abs(pG - b.p) < 1e-9, `${wo} bester Preis ${b.p} statt ${pG}`); if (M === f) ok(E === s.erl.E && eE === s.erl.p, `${wo} Erlös ${eE}`);
      /* Gewinnschwelle und Gewinngrenze gegen Durchzählen */
      let auf = 0, ab = 0, bis = 0; for (let x = 1; x <= M.n / M.m; x++) { const a = M.G(x - 1) > 0, c = M.G(x) > 0; if (!a && c) { auf++; ab = x; } if (c) bis = x; ok(M.f.Ks(x) > 0, wo + ' Kosten steigen'); }
      ok(auf === 1 && (M === f ? ab === s.ab && bis === s.bis : ab === s.ab2 && bis === s.bis2), wo + ' Schwelle'); }
    /* Ziehungsbedingungen */
    ok(s.erl.G < .9 * w.G, wo + ' Erlös zu nah'); ok(w.x % 1 === 0 && s.alt.x === (g.n - w.p) / g.m, wo + ' ganze Stück'); ok(w.p % 5 !== 0, wo + ' runder Preis');
    const D = Math.abs(w2.p - w.p), Dg = Math.abs(g.p(g.genau) - f.p(f.genau));
    if (l.ereignis === 'miete') ok(D === 0 && Dg < 1e-6 && neben(s.rat, w.p) >= .03, wo + ' Miete'); else { verh.push(Dg / s.dl); ok(D >= .04 * w.p && w2.G - s.alt.G >= .03 * w2.G && neben(s.rat, w2.p) >= .03, wo + ' Änderung');
      ok(Math.sign(w2.p - w.p) === s.vz && (l.ereignis === 'material' ? Dg < s.dl / 2 && D < s.dl / 2 : Dg > s.dl / 2 && Dg < s.dl && D > s.dl / 2 && D < s.dl), wo + ' Aussage des Kapitels'); }
    /* Im Bild der ganze Bereich mit Gewinn und alle Stückzahlen zum Ablesen */
    ok([f, g].every(M => M.f.K(M === f ? s.bis : s.bis2) < s.hoch && M.f.K(s.n2) < s.hoch), wo + ' Bildhöhe');
    /* Fragen */
    const F = P.fragen(s); ok(F.length === 8 && F.every((q, i) => !!q.zwei === i > 3 && (!i || i === 4 || F[i - 1].wer !== q.wer)) && F.filter(q => q.wert === Kern.GROSS).length === 3, wo + ' Fragen');
    for (const q of F) { ids[q.id] = (ids[q.id] || 0) + 1; ok(isFinite(q.soll) && Kern.stimmt(q, q.soll) && Kern.stimmt(q, Math.round(q.soll * 100) / 100), wo + ' ' + q.id + ' ' + q.soll); if (q.einheit === 'Stück') ok(Number.isInteger(q.soll), wo + ' ganze ' + q.id);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], wo + ' ' + q.id + ' ' + k)); q.bekannt.forEach(b => textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id)); textOk(P.rueckmeldung(q, q.soll * 1.5 + 9), wo); }
    Object.values(P.ereignis(s)).forEach(t => textOk(t, wo)); textOk(P.rat(s), wo + ' Rat');
    /* Berichte zu typischen Eingaben */
    for (const [nr, b] of [[1, w], [2, w2]]) for (const v of [b.p, b.p + 1, b.p - 1, b.x, s.erl.p, w.p, s.rat, f.n + 200, g.n - g.m, 1, Math.round(b.p * .93), Math.round(b.p * 1.07)]) { const r = P.bericht(s, P.werte(s, nr, v)); textOk(Object.values(r), `${wo} Bericht ${nr} ${v}`);
      ok(r.zeilen.filter(z => z[6] === 'deine').length === 1 && r.zeilen.filter(z => /bester Preis/.test(z[0])).length === 1, `${wo} Tabelle ${v}`); if (v === b.x) ok(/besten Stückzahl/.test(r.wahl), `${wo} Stückzahl nicht erkannt ${v}`); }
    /* Wertung */
    const w1 = v => pkt[P.werte(s, 1, v).stufe], z2 = v => pkt[P.werte(s, 2, v).stufe]; ok(w1(w.p) === 100 && z2(w2.p) === 100, wo + ' beste Entscheidung'); ok(w1(Math.round(f.p(f.genau))) === 100 && z2(Math.round(g.p(g.genau))) === 100, wo + ' gerechneter Preis');
    plus('E1 höchster Erlös', w1(s.erl.p)); plus('E1 Stückkosten +20 %', w1(Math.round(1.2 * w.K / w.x))); plus('E1 Stückzahl', w1(w.x)); plus('E1 drei Viertel von n', w1(Math.round(.75 * f.n))); plus('E2 lassen', z2(w.p)); plus('E2 Rat', z2(s.rat)); plus('E2 Stückzahl', z2(w2.x)); plus('E2 halbe Änderung', z2(w.p + s.vz * Math.round((l.ereignis === 'miete' ? s.dl / w.x : s.dl) / 2)));
    roh.push({ key: m.key, ...l, f: [f.f.a, f.f.b, f.f.c, f.f.d, f.n, f.m], g: [g.f.a, g.f.b, g.f.c, g.f.d, g.n, g.m], dl: s.dl, n: [s.n0, s.n1, s.n2], best: w, best2: w2, alt: s.alt, rat: s.rat, erl: s.erl, fragen: F.map(q => [q.id, q.soll]) });
  }
  const sp = L => `${Math.min(...L)} bis ${Math.max(...L)}`;
  console.log(`${m.key} ${l.ereignis} ${l.richtung}: Stück ${sp(xs)}, Preis ${sp(ps)}, ${Math.round((performance.now() - t0) / JE)} ms je Partie${verh.length ? `, je € ${Math.min(...verh).toFixed(2)} bis ${Math.max(...verh).toFixed(2)}` : ''}\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', '));
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
