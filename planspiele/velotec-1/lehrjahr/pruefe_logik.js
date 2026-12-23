/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/velotec-1/lehrjahr/pruefe_logik.js [zahlen.json [modell]]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für pruefe_logik.py. Mit Modell läuft nur dieses, so lassen sich die drei nebeneinander starten. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../velotec-gemeinsam/kosten.js'), { fehler, ok, textOk, schluss } = pruefer(/\b1 Kolibris|\d\.\d/), JE = 60, roh = [], ids = {}, xs = {}, S = {}; let n = 0, enge = 1, engste = '';
const pkt = (k, e) => { (S[k] = S[k] || []).push(Kern.STUFEN[e.stufe]); }, schritt = v => { const p = 10 ** Math.floor(Math.log10(v)), m = v / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
for (const m of P.MODELLE.filter(m => !Deno.args[1] || m.key === Deno.args[1])) for (const l of Kern.alleFaelle(P.FAELLE)) for (let i = 0; i < JE; i++) {
  const s = P.ziehe(m.key, l.lage, l.sonder, l.schnitt, 1000 * i + 17), { f, p, p2, q, x0, cap } = s, wo = [m.key, ...Object.values(l), i].join('/'); n++;
  /* beste Stückzahlen gegen Durchprobieren */
  let b = 0, v = 0; for (let x = 0; x <= cap; x++) if (f.G(x, p) > f.G(b, p)) b = x; for (let x = 0; x <= cap - x0; x++) if (P.zusatz(s, x) > P.zusatz(s, v)) v = x;
  ok(s.w.x === b && P.werteMenge(s, b).stufe === 'gut', `${wo} beste Menge ${s.w.x} ${b}`); ok(s.extra.n === v && P.werteSonder(s, v).stufe === 'gut', `${wo} Sonderauftrag ${s.extra.n} ${v}`);
  ok((l.lage === 'voll') === (b === cap) && (l.sonder === 'nein') === (v === 0) && (l.schnitt === 'unter') === (q < f.k(x0)) && q < p2 && f.Ks(x0) <= p2 && (l.lage === 'innen') === (s.gg !== null), wo + ' Fall');
  let w = 0; for (let x = 0; x <= cap; x++) if (f.G(x, p2) > f.G(w, p2)) w = x; ok(s.w2.x === w && w < cap && w !== b && s.w2.G > 0, `${wo} beste Menge zum neuen Preis ${s.w2.x} ${w}`);
  for (let x = 1; x <= cap; x += 7) ok(f.Ks(x) > 0, wo + ' Kosten steigen');
  /* So wie der Zeiger im Spiel: Stückzahl im Raster, Beträge in ganzen Tausend € bzw. ganzen €. Damit muss alles lösbar und jede Entscheidung sehr gut sein. */
  const st = schritt(cap / 100), R = []; for (let x = 0; x <= cap + 1e-9; x += st) R.push(x); const tsd = x => Math.round(x / 1000) * 1000, E = x => tsd(p * x), K = x => tsd(f.K(x)), eins = g => x => Math.round(g(x)), gK = eins(x => f.Ks(x)), k = eins(x => f.k(x)), kv = eins(x => f.kv(x));
  const mitte = L => (L[0] + L[L.length - 1]) / 2, tief = g => { const lo = Math.min(...R.slice(1).map(g)); return mitte(R.slice(1).filter(x => g(x) === lo)); }, nah = x => R.reduce((u, w) => Math.abs(w - x) < Math.abs(u - x) ? w : u), F = P.fragen(s), hoch = Math.max(...R.map(x => E(x) - K(x)));
  const les = { fest: K(0), kosten: K(nah(s.n1)), einnahme: E(nah(s.n1)), preis: E(nah(cap)) / nah(cap), ergebnis: E(nah(s.n2)) - K(nah(s.n2)), budget: R.find(x => K(x) >= s.geld), schwelle: R.find(x => E(x) >= K(x)), voll: E(nah(cap)), vollkosten: K(nah(cap)), grenze: R.filter(x => E(x) >= K(x)).pop(),
    zusatz: gK(nah(s.n3)), neupreis: p2, wende: tief(gK), lohnt: R.filter(x => gK(x) <= p2).pop(), minimum: tief(kv), optimum: R.slice(1).find(x => gK(x) >= k(x)), bleibt: p2 - gK(nah(s.n3)), kurz: kv(tief(kv)), lang: k(tief(k)) };
  ok(F.length === 8 && F.filter(q => q.wert === Kern.GROSS).length === 4 && new Set(F.map(q => q.id)).size === 8 && F.some(q => q.id === 'kurz' || q.id === 'lang'), wo + ' Zahl der Fragen');
  for (const q of F) { ids[q.id] = (ids[q.id] || 0) + 1; ok(Kern.stimmt(q, les[q.id]), `${wo} ${q.id} ablesbar: ${les[q.id]} statt ${q.soll} ± ${q.tol}`); ok(Kern.stimmt(q, q.zeigt), wo + ' gezeigter Wert ' + q.id); const r = 1 - Math.abs(les[q.id] - q.soll) / q.tol; if (r < enge) { enge = r; engste = q.id; }
    ['frage', 'tipp', 'weg', 'merke', 'hinweis'].forEach(t => textOk(q[t], `${wo} ${q.id} ${t}`)); q.bekannt.forEach(b => textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id)); textOk(P.rueckmeldung(q, q.soll * 1.5 + 9), wo);
    if (q.art === 'tsd' && q.id !== 'preis') ok(P.tausend(q, q.zeigt / 1000) !== '' && P.tausend(q, q.soll) === '', wo + ' Tausend ' + q.id); }
  const aug = mitte(R.filter(x => E(x) - K(x) === hoch)), schnitt = R.filter(x => x >= x0 && gK(x) <= q).pop() || x0;
  ok(P.werteMenge(s, Math.round(aug)).stufe === 'gut', `${wo} Stückzahl ablesbar: ${aug} statt ${b}`); ok(P.werteSonder(s, l.sonder === 'nein' ? 0 : schnitt - x0).stufe === 'gut', `${wo} Sonderauftrag ablesbar: ${schnitt - x0} statt ${v}`);
  /* Berichte */
  for (const x of new Set([0, 1, b, b - 1, cap, Math.round(f.xBO), Math.round(s.gs)])) { const r = P.berichtMenge(s, P.werteMenge(s, x)); Object.values(r).forEach(t => textOk(t, wo + ' Bericht ' + x)); ok(r.zeilen.filter(z => z[5] === 'deine').length === 1 && r.zeilen.filter(z => z[4] === 'am besten').length === 1, wo + ' Tabelle ' + x); }
  for (const x of new Set([0, 1, v, v + 1, cap - x0, Math.min(cap - x0, s.extra.x)])) { const r = P.berichtSonder(s, P.werteSonder(s, x)); Object.values(r).forEach(t => textOk(t, wo + ' Sonder ' + x)); ok(r.zeilen.filter(z => z[5] === 'deine').length === 1 && r.zeilen.filter(z => z[4] === 'am besten').length === 1, wo + ' Tabelle Sonder ' + x); }
  /* Fallen */
  ok(P.werteMenge(s, Math.round(f.xBO)).stufe !== 'gut', wo + ' kleinste Stückkosten'); if (l.lage === 'innen') ok(P.werteMenge(s, cap).stufe === 'daneben', wo + ' volle Werkstatt'); if (l.sonder === 'ja' && s.extra.x <= cap - x0) ok(P.werteSonder(s, s.extra.x).stufe === 'daneben', wo + ' Gesamtzahl');
  pkt('1: volle Werkstatt', P.werteMenge(s, cap)); pkt('1: halbe Kapazität', P.werteMenge(s, Math.round(cap / 2))); pkt('1: drei Viertel', P.werteMenge(s, Math.round(.75 * cap))); pkt('1: kleinste Stückkosten', P.werteMenge(s, Math.round(f.xBO)));
  pkt('2: immer ablehnen', P.werteSonder(s, 0)); pkt('2: alles, was geht', P.werteSonder(s, cap - x0)); pkt('2: halbe freie Kapazität', P.werteSonder(s, Math.round((cap - x0) / 2)));
  pkt('2: Preis gegen Stückkosten', P.werteSonder(s, q < f.k(x0) ? 0 : (R.filter(x => x >= x0 && k(x) <= q).pop() || x0) - x0));
  (xs[m.key + ' ' + l.lage] = xs[m.key + ' ' + l.lage] || []).push(b / cap); (xs[m.key + ' zusätzlich'] = xs[m.key + ' zusätzlich'] || []).push(v / cap);
  roh.push({ wo, f: [f.a, f.b, f.c, f.d], p, p2, cap, q, x0, n: [s.n1, s.n2, s.n3], geld: s.geld, best: s.w, extra: s.extra, fragen: F.map(q => [q.id, q.soll, q.tol]) });
}
console.log(n, 'Partien,', fehler.length, 'Fehler, kleinster Spielraum beim Ablesen', Math.round(100 * enge) + ' % der Toleranz', engste); console.log('Fragen', JSON.stringify(ids));
for (const k in xs) console.log('beste Stückzahl als Anteil der Kapazität:', k, Math.min(...xs[k]).toFixed(2), 'bis', Math.max(...xs[k]).toFixed(2));
console.log('Punkte im Mittel ohne Ablesen (von 100):', Object.entries(S).map(([k, L]) => `${k} ${Math.round(L.reduce((a, b) => a + b, 0) / L.length)}`).join(', '));
schluss(roh);
