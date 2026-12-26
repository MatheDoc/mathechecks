/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/deadstock-1/zoll/pruefe_logik.js [zahlen.json] [sneaker]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). Mit Sneaker (novalite, wavepro, onyxhigh) läuft nur dieser, so lassen sich alle drei gleichzeitig prüfen. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../deadstock-gemeinsam/ware.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0(Paare|Kunden)|(^|[^\d,\u00a0])0,00 €|\d\.\d|bedingt|Erwartungswert/), JE = 400, roh = [], ids = {}, nur = Deno.args[1], pkt = Kern.STUFEN; let n = 0;
console.log('Zulässige Paare (z, b):', Object.entries(P.PAARE).map(([k, L]) => `${k} ${L.length}`).join(', '));
for (const m of P.SNEAKER.filter(v => !nur || v.key === nur)) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), paare = {}, Z = P.ZAHLEN[m.key], bereich = { N: [], T: [], faktor: [], soll: [] }, fest1 = {}, fest2 = {}, t0 = performance.now();
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.angabe, l.angebot, 1000 * i + 17), wo = [m.key, l.angabe, l.angebot, i].join('/'), { z, d, b, e, p, q, V, M, T, N } = s, ast = l.angabe === 'ast', transport = l.angebot === 'transport', g = x => Math.abs(x - Math.round(x)) < 1e-6; n++;
    arten.add([z, b, V, s.EK, N, s.n0, M, s.k, s.c, q, s.probe, s.r].join()); paare[z + '/' + b] = 1; bereich.N.push(N); bereich.T.push(T); bereich.faktor.push(N / T); bereich.soll.push(s.soll);
    /* Bedingungen der Ziehung */
    ok([N * d, N * e, N * p, s.n0 * d, M * d, M * e, M * s.zus, s.probe * q, M * p * s.r, M * (transport ? d * q : q), transport ? 0 : M * (1 - q) * b].every(g) && T % 10 !== 0, wo + ' ganze Paare');
    ok(s.alt.kaputt === Math.round(M * e) && s.neu.kaputt === Math.round(transport ? M * d * q : M * (1 - q) * b) && [s.alt, s.neu].every(L => L.zoll + L.kaputt + L.heil === M) && s.neu.heil - s.alt.heil === Math.round(M * s.zus), wo + ' Wege');
    ok(Z.V.includes(V) && N >= Z.N[0] && N <= Z.N[1] && (transport ? b : z) - q > .0799 && s.probe * q > 3.9, wo + ' Bereiche');
    /* beste Entscheidungen gegen Durchprobieren */
    let x = T; while (Math.round(x * p * 1e6) / 1e6 < T) x++; ok(x === N, `${wo} Bestellung ${N}, durchprobiert ${x}`);
    let a = 0; while ((a + 1) * M <= 100 * (s.neu.heil - s.alt.heil) * V) a++; ok(Math.abs(a / 100 - s.soll) < .011, `${wo} Aufpreis ${s.soll}, durchprobiert ${a / 100}`);
    /* Fragen */
    const F = P.fragen(s); ok(F.length === 8 && F.filter(f => f.wert === Kern.GROSS).length === 3, wo + ' Fragen');
    F.forEach((f, j) => {
      ids[f.id] = (ids[f.id] || 0) + 1; ok(P.LEUTE[f.wer], wo + ' Person'); if (j && j !== 4) { ok(F[j - 1].wer !== f.wer, wo + ' zweimal dieselbe Person'); ok(f.wert === Kern.KLEIN || F[j - 1].wert === Kern.KLEIN, wo + ' zwei große hintereinander'); }
      ok(isFinite(f.soll) && Kern.stimmt(f, f.soll) && Kern.stimmt(f, Math.round(f.soll * (f.tol < .2 ? 10 : 1)) / (f.tol < .2 ? 10 : 1)), `${wo} ${f.id} ${f.soll}`); if (f.einheit !== '%') ok(Number.isInteger(f.soll) && f.soll > 0, wo + ' ganz ' + f.id);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], `${wo} ${f.id} ${k}`)); f.bekannt.forEach(k => { if (!Kern.stimmt(f, k.wert)) textOk(P.rueckmeldung(f, k.wert), wo + ' ' + f.id); }); textOk(P.rueckmeldung(f, f.soll * 2 + 9), wo);
    });
    /* naheliegende Fehler bei Fragen dürfen nicht als richtig durchgehen */
    const f = id => F.find(v => v.id === id), falsch = (id, ...L) => { const v = f(id); if (v) L.forEach(w => ok(!Kern.stimmt(v, w), `${wo} ${id}: ${w} gilt als richtig`)); };
    falsch('pfadende', 100 * b, 100 * z); falsch('ast', 100 * e, 100 * d * e); falsch('konkurrenz', 100 * (1 - s.h), 100 * (1 - s.h - s.c), 100 * (1 - s.k)); falsch('fotos', 100 * s.foto / M, 100 * s.foto / (M * d)); falsch('verloren', 100 * (z + b), 100 * z, 100 * p); falsch('schweiz', 100 * p, 100 * e, 100 * (1 - 2 * z - b), 100 * (1 - s.zwei));
    /* Wertung und Berichte */
    const w1 = v => pkt[P.werteBestellung(s, Math.round(v)).stufe], w2 = v => pkt[P.werteAufpreis(s, P.cent(v)).stufe];
    const E1 = { Rico: T * (1 + z + (ast ? b : e)), 'Verlust aufgeschlagen': T * (2 - p), 'nur Zoll': T / d, 'nur Transport': T / (1 - b), doppelt: 2 * T, anderthalbfach: 1.5 * T, ...(ast ? { 'Quoten addiert': T / (1 - z - b) } : { 'Ende als Ast': T / (d * (1 - e)) }) };
    const E2 = transport ? { 'Zoll vergessen': (b - q) * V, 'mal heil': p * (b - q) * V, b: b * V, e: e * V, 'neue Quote': d * q * V, ...(ast ? {} : { 'Ende mit Ast': Math.abs(e - q) * V }) } : { 'Transport vergessen': (z - q) * V, z: z * V, 'mal heil': p * (z - q) * V, 'alte Quote': z * (1 - b) * V };
    ok(w1(N) === 100 && w1(N * 1.04) === 50 && w2(s.soll) === 100, wo + ' beste Entscheidung');
    Object.entries(E1).forEach(([k, v]) => { plus('E1 ' + k, w1(v)); ok(w1(v) === 0, `${wo} ${k} bringt Punkte`); }); Object.entries(E2).forEach(([k, v]) => { plus('E2 ' + k, w2(v)); ok(w2(v) === 0, `${wo} ${k} bringt Punkte`); });
    if (!ast && !transport) { const v = (z - q) * (1 - e) * V; plus('E2 Ende als Ast', w2(v)); ok(w2(v) < 100, wo + ' Ende als Ast sehr gut'); }
    for (let k = 150; k <= 250; k++) fest1[k] = (fest1[k] || 0) + w1(T * k / 100); for (let k = 2; k <= 40; k += .5) fest2[k] = (fest2[k] || 0) + w2(V * k / 100);
    const L = [];
    for (const v of [T, T + 1, N, N - 1, N + 1, N - 2, N + 2, 10 * T, ...[.97, 1.03, .9, 1.1].map(k => k * N), ...Object.values(E1)]) { const w = P.werteBestellung(s, Math.round(v)), B = P.berichtBestellung(s, w); L.push([w.x, w.zoll, w.kaputt, w.heil]); ok(w.zoll + w.kaputt + w.heil === w.x && w.kaputt >= 0, wo + ' Summe'); textOk(Object.values(B), wo + ' Bericht 1'); ok(B.zeilen.filter(r => r[6] === 'deine').length === 1 && B.zeilen.every(r => r.length === 7), wo + ' Tabelle 1'); }
    for (const v of [0, 1, V, s.soll, .95 * s.soll, 1.05 * s.soll, .7 * s.soll, (z - q) * (1 - e) * V, ...Object.values(E2)]) { const B = P.berichtAufpreis(s, P.werteAufpreis(s, P.cent(v))); textOk(Object.values(B), wo + ' Bericht 2'); ok(B.zeilen.filter(r => r[6] === 'deine').length === 1 && B.zeilen.every(r => r.length === 7), wo + ' Tabelle 2'); }
    /* erkannte Fehler bekommen ihren Satz */
    ok(/gehen von der Bestellung ab/.test(P.berichtBestellung(s, P.werteBestellung(s, s.rico)).wahl), wo + ' Satz zu Rico'); ok(/fehlt der (Zoll|Transport)/.test(P.berichtAufpreis(s, P.werteAufpreis(s, P.cent(((transport ? b : z) - q) * V))).wahl), wo + ' Satz zum Aufpreis');
    roh.push({ key: m.key, ...l, z, V, EK: s.EK, B: s.B, N, T, n0: s.n0, M, angabeWert: ast ? b : e, h: s.h, c: s.c, probe: s.probe, treffer: s.treffer, foto: s.foto, rico: s.rico, soll: s.soll, alt: s.alt, neu: s.neu, laeufe: L, rechnung: [P.berichtBestellung(s, P.werteBestellung(s, N)).rechnung, P.berichtAufpreis(s, P.werteAufpreis(s, 1)).rechnung], fragen: F.map(v => [v.id, v.soll, v.weg]) });
  }
  const sp = (L, k = 0) => `${Math.min(...L).toFixed(k)} bis ${Math.max(...L).toFixed(k)}`, max = o => Object.entries(o).sort((x, y) => y[1] - x[1])[0];
  console.log(`${m.key} ${l.angabe} ${l.angebot}: Bestellung ${sp(bereich.N)}, Vorbestellungen ${sp(bereich.T)}, Faktor ${sp(bereich.faktor, 2)}, Aufpreis ${sp(bereich.soll, 2)} €, ${arten.size} verschiedene Zahlensätze, ${Object.keys(paare).length} Paare (z, b), ${((performance.now() - t0) / JE).toFixed(1)} ms je Partie\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', ')
    + `\n   bester fester Faktor ${max(fest1)[0] / 100}: ${Math.round(max(fest1)[1] / JE)}, bester fester Anteil am Preis ${max(fest2)[0]} %: ${Math.round(max(fest2)[1] / JE)}`);
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
