/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/deadstock-1/acht/pruefe_logik.js [zahlen.json] [sneaker]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). Mit Sneaker (block, runner, retro) läuft nur dieser, so lassen sich alle drei gleichzeitig prüfen. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../deadstock-gemeinsam/ware.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0(Paare|Fälschungen|Reklamationen|Prozentpunkte)|\d\.\d|Erwartungswert|bei \d+ Paare\b|Mit \d+ Paare\b/), JE = 400, roh = [], ids = {}, nur = Deno.args[1], pkt = Kern.STUFEN; let n = 0;
const summe = L => L.reduce((a, b) => a + b, 0), r2 = v => Math.round(v * 100) / 100;
for (const m of P.SNEAKER.filter(v => !nur || v.key === nur)) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const punkte = {}, plus = (k, v) => { punkte[k] = (punkte[k] || 0) + v; }, p = [], c = [], eins = new Set(), zwei = new Set(), fest = Array(101).fill(0), tippe = Array(80).fill(0), t0 = performance.now(); let maiLang = 0;
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.zettel, l.siegel, 1000 * i + 17), wo = [m.key, l.zettel, l.siegel, i].join('/'); n++; p.push(s.p); c.push(s.soll); maiLang += s.nM > s.nJ;
    eins.add([s.nM, s.eM, s.nJ, s.eJ].join()); zwei.add([s.G, s.v, s.r].join());
    /* Reihenfolgen für die Kurven enden genau auf den Zahlen der Listen */
    [[s.mai, s.nM, s.eM], [s.juni, s.nJ, s.eJ], [s.samstag, 8, l.zettel === 'gut' ? 8 : 0], [s.kauf, s.N, s.N * s.p], [s.saison, s.S, s.R]].forEach(([L, a, b], j) => ok(L.length === a && Math.abs(summe(L) - b) < 1e-6, `${wo} Reihenfolge ${j}`));
    let ab = 0; s.v.forEach((v, j) => { ok(summe(s.saison.slice(ab, ab + v)) === s.r[j], wo + ' Monat ' + j); ab += v; });
    /* beste Entscheidungen gegen Durchprobieren: höchster Preis auf Cent, bei dem der Einkauf nicht mehr kostet, als er bringt; Paar für Paar bis zum Siegel */
    let lo = 0, hi = 100 * s.V; while (lo < hi) { const q = Math.ceil((lo + hi) / 2); if (q * s.T <= 100 * s.E * s.V) lo = q; else hi = q - 1; } ok(Math.abs(lo / 100 - s.grenze) < .011, `${wo} Grenze ${s.grenze} statt ${lo / 100}`);
    let k = 0; while (100 * s.R > s.G * (s.S + k)) k++; ok(k === s.soll, `${wo} Siegel ${s.soll} statt ${k}`); ok(l.siegel === 'sicher' ? k === 0 : k >= 15 && k <= 60, wo + ' Lage'); ok(l.siegel !== 'glatt' || 100 * s.R === s.G * (s.S + k), wo + ' geht nicht auf'); ok(l.siegel !== 'krumm' || 100 * s.R < s.G * (s.S + k), wo + ' geht auf');
    /* Fragen */
    const F = P.fragen(s); ok(F.length === 8 && F.filter(q => q.wert === Kern.GROSS).length === 2 && summe(F.map(q => q.wert)) === 500, wo + ' Fragen');
    F.forEach((q, j) => { ids[q.id] = (ids[q.id] || 0) + 1; ok(P.LEUTE[q.wer], wo + ' Person'); ok(j < 1 || F[j - 1].wer !== q.wer, wo + ' zweimal dieselbe Person'); ok(!!q.zwei === j > 3, wo + ' Teil');
      ok(isFinite(q.soll) && q.soll > 0 && Kern.stimmt(q, q.soll) && (q.einheit !== '%' || Kern.stimmt(q, Math.round(q.soll))), `${wo} ${q.id} ${q.soll}`); if (q.einheit !== '%') ok(Number.isInteger(q.soll), wo + ' ganz ' + q.id);
      ok(!/relative Häufigkeit/.test(q.frage), wo + ' Fachbegriff in der Frage');
      ['frage', 'tipp', 'weg', 'merke'].forEach(t => textOk(q[t], `${wo} ${q.id} ${t}`)); q.bekannt.forEach(b => { if (!Kern.stimmt(q, b.wert)) textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id); }); textOk(P.rueckmeldung(q, q.soll * 2 + 9), wo); });
    /* Berichte und Wertung: naheliegende Fehler bringen nichts, die Lösung alles */
    const w1 = v => pkt[P.wertePreis(s, v).stufe], w2 = v => pkt[P.werteSiegel(s, v).stufe], hoch = (a, b) => Math.ceil(a / b - 1e-9);
    const E1 = { 'nur Mai': s.V * s.eM / s.nM, 'nur Juni': s.V * s.eJ / s.nJ, gemittelt: s.V * s.mittel, 'halber Preis': s.V / 2, 'Zettel vom Samstag': l.zettel === 'gut' ? s.V : 0, 'Ricos Preis': s.rat }, zuviel = s.R - s.G * s.S / 100,
      E2 = { 'nichts tun': 0, 'nicht abgezogen': hoch(100 * s.R, s.G), 'zu viele Reklamationen': Math.max(0, hoch(zuviel, 1)), 'nur September': Math.max(0, hoch(100 * s.r[2], s.G) - s.v[2]) };
    ok(w1(s.grenze) === 100 && w1(r2(s.grenze)) === 100 && w2(s.soll) === 100, wo + ' beste Entscheidung');
    Object.entries(E1).forEach(([k, v]) => { plus('E1 ' + k, w1(v)); ok(w1(v) === 0, `${wo} ${k} wird gewertet`); textOk(Object.values(P.berichtPreis(s, P.wertePreis(s, r2(v)))), wo + ' Bericht 1 ' + k); });
    Object.entries(E2).forEach(([k, v]) => { plus('E2 ' + k, w2(v)); if (l.siegel !== 'sicher') ok(w2(v) === 0, `${wo} ${k} wird gewertet`); textOk(Object.values(P.berichtSiegel(s, P.werteSiegel(s, v))), wo + ' Bericht 2 ' + k); });
    for (const v of [0, 1, r2(s.grenze), r2(s.grenze * 1.05), r2(s.grenze * .95), s.V]) { const b = P.berichtPreis(s, P.wertePreis(s, v)); textOk(Object.values(b), wo + ' Bericht 1'); ok(b.zeilen.filter(z => z[5] === 'deine').length === 1, wo + ' Tabelle 1'); }
    for (const v of [0, 1, s.soll, Math.max(0, s.soll - 1), s.soll + 1, s.soll + 2, 1000]) { const e = P.werteSiegel(s, v), b = P.berichtSiegel(s, e); textOk(Object.values(b), wo + ' Bericht 2'); ok(b.zeilen.filter(z => z[6] === 'deine').length === 1 && e.haelt === v >= s.soll, wo + ' Tabelle 2'); b.zeilen.forEach(z => ok(z[5] === 'ja' || Kern.parse(z[4]) > s.G, wo + ' Quote sieht erlaubt aus: ' + z)); }
    for (let q = 0; q <= 100; q++) fest[q] += w1(s.V * q / 100); for (let q = 0; q < 80; q++) tippe[q] += w2(q);
    roh.push({ key: m.key, ...l, V: s.V, rat: s.rat, mai: [s.nM, s.eM], juni: [s.nJ, s.eJ], samstag: [8, s.e8], N: s.N, G: s.G, v: s.v, r: s.r, k: s.k, pp: s.pp, ricoN: s.ricoN, grenze: s.grenze, soll: s.soll, fragen: F.map(q => [q.id, q.wer, q.soll, q.weg]), rechnung: [P.berichtPreis(s, P.wertePreis(s, r2(s.grenze))).rechnung, P.berichtSiegel(s, P.werteSiegel(s, s.soll)).rechnung] });
  }
  const best = L => { const h = Math.max(...L); return `${L.indexOf(h)} bringt ${Math.round(h / JE)}`; };
  console.log(`${m.key} ${l.zettel} ${l.siegel}: p ${(100 * Math.min(...p)).toFixed(1)} bis ${(100 * Math.max(...p)).toFixed(1)} %, Paare bis zum Siegel ${Math.min(...c)} bis ${Math.max(...c)}, Mai länger in ${Math.round(100 * maiLang / JE)} %, verschieden ${eins.size} und ${zwei.size}, ${((performance.now() - t0) / JE).toFixed(1)} ms je Partie, bester fester Prozentsatz ${best(fest)}, bester fester Tipp ${best(tippe)}\n   ` + Object.entries(punkte).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', '));
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
