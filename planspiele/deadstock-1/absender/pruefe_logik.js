/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/deadstock-1/absender/pruefe_logik.js [zahlen.json] [sneaker]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). Mit Sneaker (novalite, wavepro, onyxhigh) läuft nur dieser, so lassen sich alle drei gleichzeitig prüfen. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../deadstock-gemeinsam/ware.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0(Paare|Pakete|Fächer|Käufe|Rücksendungen)|(^|[^\d,\u00a0])0,00 €|\d\.\d|bedingt|Erwartungswert|\b0\u00a0(Pakete|Fächer|Käufe)/), JE = 400, roh = [], ids = {}, alleF = {}, nur = Deno.args[1], pkt = Kern.STUFEN; let n = 0;
const gleich = (x, y) => Math.abs(x - y) < 1e-6, ganz = x => Math.abs(x - Math.round(x)) < 1e-6;

/* die beiden Beispielpartien aus dem Bauplan */
const B1 = P.baue({ key: 'wavepro', aktion: 'rechnung', gruppen: 'zwei', deckel: 'verletzt', V: 120, N: 1500, M: 2000, O: 2500, p: 40, q: 65, v: 0, v2: 0, r: 30, k: 10, w: 0, a: 20, b: 10, D: 16, wahl: [0, 0, 0, 0] }), B1b = { ...B1, wahl: [1, 1, 1, 1] };
const B2 = P.baue({ key: 'wavepro', aktion: 'karte', gruppen: 'drei', deckel: 'eingehalten', V: 120, N: 1200, M: 2000, O: 2000, p: 55, q: 35, v: 15, v2: 20, r: 30, k: 10, w: 5, a: 30, b: 20, D: 18, wahl: [0, 0, 0, 0] });
const soll = (s, L, wo) => { const F = P.fragen(s).map(f => f.soll); ok(F.length === L.length && F.every((x, i) => L[i] == null || gleich(x, L[i])), `${wo}: ${F}`); };
soll(B1, [1300, 180, 10, 32400, 400, 85, 20, 34], 'Beispiel 1'); soll(B1b, [700, 180, 10, 1230, 400, 85, 20, 37], 'Beispiel 1, zweite Fassungen'); soll(B2, [700, 198, 10, 29160, 360, 81, 20, 34], 'Beispiel 2');
ok(B1.S === 460 && B1.rat === 360 && gleich(B1.neu.quote, 23) && gleich(B1.soll, 30) && B1.ohne === 575, 'Beispiel 1, Entscheidungen'); ok(B2.S === 320 && B2.rat === 405 && gleich(B2.alt.quote, 20.25) && gleich(B2.soll, 45) && B2.ohne === 320, 'Beispiel 2, Entscheidungen');

for (const m of P.SNEAKER.filter(v => !nur || v.key === nur)) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), bereich = { S: [], neu: [], soll: [] }, fest0 = {}, fest1 = {}, fest2 = {}, Z = P.ZAHLEN[m.key], t0 = performance.now(); let lang = 0, komma = 0;
  for (let i = 0; i < JE; i++) {
    const t1 = performance.now(), s = P.ziehe(m.key, l.aktion, l.gruppen, l.deckel, 1000 * i + 17); lang = Math.max(lang, performance.now() - t1); n++;
    const wo = [m.key, l.aktion, l.gruppen, l.deckel, i].join('/'), { V, N, M, O, p, q, v, v2, r, k, w, a, b, D, S, neu, alt } = s, drei = l.gruppen === 'drei';
    arten.add([V, N, M, O, p, q, v, v2, r, k, w, a, b, D].join()); bereich.S.push(S); bereich.neu.push(neu.quote); bereich.soll.push(s.soll); komma += !ganz(s.soll);
    /* Bedingungen der Ziehung */
    ok(Z.V.includes(V) && Z.N.includes(N) && Z.M.includes(M) && Z.M.includes(O) && (l.aktion === 'rechnung' ? q - p : p - q) >= 15 && r - k >= 12 && a > b && (drei ? v >= 10 && v2 >= 10 && w < k : !v && !v2) && p + v <= 90 && q + v2 <= 90, wo + ' Bereiche');
    ok([N * p, N * v, M * q, M * v2, O * D, O * q, O * s.soll].every(x => ganz(x / 100)) && [N * p * r, N * (100 - p - v) * k, N * v * w, M * q * r, M * (100 - q - v2) * k, M * v2 * w].every(x => ganz(x / 1e4)) && ganz(M * q * r * a / 1e6) && ganz(M * (100 - q - v2) * k * b / 1e6), wo + ' ganze Paare');
    ok(l.deckel === 'verletzt' ? s.soll < q && D < neu.quote : s.soll > q && D > neu.quote, wo + ' Deckel'); ok(s.soll >= 15 && s.soll <= 95 - v2 && ganz(10 * s.soll), wo + ' Anteil');
    /* beste Entscheidungen gegen Durchprobieren */
    let x = 0; while (x < 1000 - 10 * v2 && ((x + 1) * r + (1000 - x - 1 - 10 * v2) * k + 10 * v2 * w) <= 1000 * D + 1e-6) x++; ok(gleich(x / 10, s.soll), `${wo} Anteil ${s.soll}, durchprobiert ${x / 10}`); ok(P.monat(s, s.soll).zur === s.deckelZahl, wo + ' Deckel genau');
    /* Fragen, in beiden Fassungen */
    for (const S2 of [s, { ...s, wahl: s.wahl.map(y => 1 - y) }]) {
      const F = P.fragen(S2); ok(F.length === 8 && F.every((f, j) => !!f.zwei === j > 3) && F.filter(f => f.wert === Kern.GROSS).length === 3, wo + ' Fragen');
      F.forEach((f, j) => {
        ids[f.id] = (ids[f.id] || 0) + 1; ok(P.LEUTE[f.wer], wo + ' Person'); if (j && j !== 4) { ok(F[j - 1].wer !== f.wer, wo + ' zweimal dieselbe Person'); ok(f.wert === Kern.KLEIN || F[j - 1].wert === Kern.KLEIN, wo + ' zwei große hintereinander'); }
        ok(isFinite(f.soll) && Kern.stimmt(f, f.soll) && Kern.stimmt(f, f.id === 'genau' || f.id === 'mindestens' ? Math.round(f.soll) : f.soll), `${wo} ${f.id} ${f.soll}`); if (f.id !== 'genau' && f.id !== 'mindestens') ok(Number.isInteger(f.soll) && f.soll > 0, wo + ' ganz ' + f.id);
        ['frage', 'tipp', 'weg', 'merke'].forEach(y => textOk(f[y], `${wo} ${f.id} ${y}`)); ok(f.merke.length <= 42, `${wo} Notiz zu lang: ${f.merke}`); f.bekannt.forEach(y => { if (!Kern.stimmt(f, y.wert)) textOk(P.rueckmeldung(f, y.wert), wo + ' ' + f.id); }); textOk(P.rueckmeldung(f, f.soll * 2 + 9), wo);
      });
      /* naheliegende Fehler bei großen Fragen dürfen nicht als richtig durchgehen */
      const falsch = (id, ...L) => { const f = F.find(y => y.id === id); if (f) L.forEach(y => ok(!Kern.stimmt(f, y), `${wo} ${id}: ${y} gilt als richtig`)); };
      falsch('kartenquote', alt.quote, r, 100 * alt.k.zur / N, 100 * alt.k.zur / alt.zur, ...(drei ? [100 * (alt.k.zur + alt.v.zur) / alt.k.n] : [])); falsch('getragen', S * (a + b) / 100, S * a / 100, neu.r.zur * a / 100); falsch('genau', r + k, r + k - r * k / 100, r * k / 100); falsch('mindestens', r + k, r + k - r * k / 50, 100 - r * k / 100);
    }
    /* Wertung */
    const w1 = y => pkt[P.werteFaecher(s, Math.round(y)).stufe], w2 = y => pkt[P.werteRechnung(s, y).stufe];
    const E1 = { 'alte Quote': M * alt.quote / 100, 'nur Rechnung': neu.r.zur, gemittelt: M * (r + k) / 200, 'Quote der Rechnung': M * r / 100, 'alte Anzahl': alt.zur, ...(drei ? { 'gemittelt, drei': M * (r + k + w) / 300 } : {}) };
    const E2 = { 'D : r': 100 * D / r, Dreisatz: q * D / neu.quote, Prozentpunkte: q - neu.quote + D, '(D − k) : r': 100 * (D - k) / r, 'wie bisher': q, Deckel: D, Hälfte: 50 };
    ok(w1(S) === 100 && w1(S * 1.08) === 50 && w2(s.soll) === 100, wo + ' beste Entscheidung');
    Object.entries(E1).forEach(([y, z]) => { plus('E1 ' + y, w1(z)); ok(w1(z) === 0, `${wo} ${y} bringt Punkte`); }); Object.entries(E2).forEach(([y, z]) => { plus('E2 ' + y, w2(z)); ok(w2(z) === 0, `${wo} ${y} bringt Punkte`); });
    const ohneV = drei ? (100 * D - 100 * k) / (r - k) : 0; if (drei) { plus('E1 ohne Vorkasse', w1(S - neu.v.zur)); plus('E2 ohne Vorkasse', w2(ohneV)); ok(w1(S - neu.v.zur) < 100, wo + ' E1 ohne Vorkasse sehr gut'); if (Math.abs(ohneV - s.soll) > .025 * s.soll) ok(w2(ohneV) < 100, wo + ' E2 ohne Vorkasse sehr gut'); }
    for (let y = 5; y <= 35; y += .5) fest0[y] = (fest0[y] || 0) + w1(M * y / 100); for (let y = 50; y <= 200; y += 5) fest1[y] = (fest1[y] || 0) + w1(M * alt.quote * y / 1e4); for (let y = 15; y <= 95; y++) { fest2[y] = (fest2[y] || 0) + w2(y); alleF[y] = (alleF[y] || 0) + w2(y); }
    /* Berichte */
    const L = [];
    for (const y of [S, S + 1, S - 1, 0, 1, M, S * 1.01, S * .95, S * 1.06, ...Object.values(E1), S - neu.v.zur]) { const B = P.berichtFaecher(s, P.werteFaecher(s, Math.round(y))); textOk(Object.values(B), wo + ' Bericht 1'); ok(B.zeilen.filter(z => z.at(-1) === 'deine').length === 1 && B.zeilen.every(z => z.length === 5), wo + ' Tabelle 1'); }
    for (const y of [s.soll, s.soll + .1, s.soll - .1, 0, 1, 100 - v2, s.soll * 1.05, s.soll * .95, ...Object.values(E2), ohneV].filter(y => y >= 0 && y <= 100 - v2)) { const e = P.werteRechnung(s, y), B = P.berichtRechnung(s, e); L.push([e.x, e.zur]); ok(e.r + e.k + e.v === e.zur && e.k >= 0, `${wo} Summe Monat ${y}`); textOk(Object.values(B), wo + ' Bericht 2'); ok(B.zeilen.filter(z => z.at(-1) === 'deine').length === 1 && B.zeilen.every(z => z.length === B.spalten.length + 1), wo + ' Tabelle 2'); ok(!(e.d < 0 && e.ueber > 0) && !(e.d > 0 && e.ueber < 0), wo + ' Vorzeichen'); }
    /* erkannte Fehler bekommen ihren Satz */
    ok(/Rat des Buchhalters/.test(P.berichtFaecher(s, P.werteFaecher(s, s.rat)).wahl), wo + ' Satz zum Rat'); ok([q * D / neu.quote, 100 * D / r, 100 * (D - k) / r, ohneV].some(y => Math.abs(y - q) < .12) || /ohne Eingriff/.test(P.berichtRechnung(s, P.werteRechnung(s, q)).wahl), wo + ' Satz ohne Eingriff');
    roh.push({ key: m.key, ...l, V, N, M, O, p, q, v, v2, r, k, w, a, b, D, alt: alt.zur, S, rat: s.rat, ohne: s.ohne, soll: s.soll, laeufe: L, rechnung: [P.berichtFaecher(s, P.werteFaecher(s, S)).rechnung, P.berichtRechnung(s, P.werteRechnung(s, s.soll)).rechnung], fragen: [0, 1].flatMap(y => P.fragen({ ...s, wahl: [y, y, y, y, y] }).map(f => [f.id, f.soll, f.weg])) });
  }
  const sp = (L, k = 0) => `${Math.min(...L).toFixed(k)} bis ${Math.max(...L).toFixed(k)}`, max = o => Object.entries(o).sort((x, y) => y[1] - x[1])[0], best = o => `${max(o)[0]}: ${Math.round(max(o)[1] / JE)}`;
  console.log(`${m.key} ${l.aktion} ${l.gruppen} ${l.deckel}: Rücksendungen ${sp(bereich.S)}, Quote ${sp(bereich.neu, 1)}, Anteil ${sp(bereich.soll, 1)}, ${komma} mit Nachkommastelle, ${arten.size} verschiedene Zahlensätze, längste Ziehung ${lang.toFixed(0)} ms\n   ` + Object.entries(summe).filter(([, v]) => v).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', ')
    + `\n   beste feste Quote ${best(fest0)}, bester Faktor zur alten Quote in % ${best(fest1)}, bester fester Anteil ${best(fest2)}`);
}
{ const [y, v] = Object.entries(alleF).sort((a, b) => b[1] - a[1])[0]; console.log(`bester fester Anteil über alle Fälle ${y}: ${Math.round(v / n)}`); }
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
