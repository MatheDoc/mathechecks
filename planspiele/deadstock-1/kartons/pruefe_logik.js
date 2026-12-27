/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/deadstock-1/kartons/pruefe_logik.js [zahlen.json] [sneaker]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). Mit Sneaker (block, runner, retro) läuft nur dieser, so lassen sich alle drei gleichzeitig prüfen. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../deadstock-gemeinsam/ware.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0(Paare|Plätze)|\b[1] (Paare|davon haben)\b|\d\.\d|Erwartungswert|Losbude|Aufbereiter|,\d*0\u00a0%/), JE = 400, roh = [], ids = {}, nur = Deno.args[1], pkt = Kern.STUFEN; let n = 0;
const summe = L => L.reduce((a, b) => a + b, 0);
/* Beispielpartie aus dem Plan (City Runner, oder, genau): fester Test der Rechnungen, nicht der Ziehung */
{ const T = '39 43KE 45 38 42KE 41E 39K 39K 39K 44E 41E 45 38KE 44K 42K 38K 45KE 45 38KE 40E 43K 44K 42KE 45 42E'.split(' ').map((t, i) => ({ n: i + 1, gr: parseInt(t), K: t.includes('K'), E: t.includes('E'), G: parseInt(t) >= 42 })), c = P.zaehle(T), g = P.garage(30, 20, 58);
  ok(T.length === 25 && c.K === 14 && c.E === 11 && c.G === 14 && c.nurK === 8 && c.nurE === 5 && c.beide === 6 && c.und === 4 && c.oder === 10 && c.weder === 4 && c.GK === 8 && c.GE === 6, 'Beispielliste ' + JSON.stringify(c)); ok(g.u === 42 && g.b === 8 && g.x === 34 && g.nurF === 22 && g.nurS === 12 && g.mal === 6, 'Beispielgarage');
  const s = { V: 60, rest: 20, platz: 10, ersatz: 90, soll1: 10, soll2: 136 }; ok(P.werteTrainer(s, 10).bleibt === 600 && P.werteTrainer(s, 14).bleibt === 480 && P.werteWerkstatt(s, 136).bleibt === 4080 && P.werteWerkstatt(s, 200).bleibt === 3440 && P.werteWerkstatt(s, 200).leer === 64, 'Beispielrechnung'); ok(P.RICOS.some(r => r.heil !== r.F), 'Ricos Ware'); }
for (const m of P.SNEAKER.filter(v => !nur || v.key === nur)) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const eins = new Set(), zwei = new Set(), a = [], b = [], fest = Array(26).fill(0), anteil = Array(101).fill(0), punkte = {}, t0 = performance.now(), Z = P.ZAHLEN[m.key], drei = { genau: 0, fehlt: 0 };
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.auftrag, l.annahme, 1000 * i + 17), wo = [m.key, l.auftrag, l.annahme, i].join('/'), { L, c, g, N } = s; n++; eins.add(JSON.stringify(L)); zwei.add([g.F, g.S, g.h, N].join()); a.push(s.soll1); b.push(s.soll2); drei[s.frage3]++;
    ok(L.length === 25 && L.every((p, j) => p.n === j + 1 && p.gr >= 38 && p.gr <= 45 && p.G === p.gr >= 42) && Z.V.includes(s.V) && Z.N.includes(N), wo + ' Liste');
    /* beste Entscheidungen durch Durchprobieren: die Zusage und die Anmeldung, bei denen am meisten bleibt */
    const top = (f, bis) => { let v = 0; for (let k = 1; k <= bis; k++) if (f(k) > f(v)) v = k; return v; };
    ok(top(k => P.werteTrainer(s, k).bleibt, 25) === s.soll1, wo + ' Trainer nicht am besten'); ok(top(k => P.werteWerkstatt(s, k).bleibt, N) === s.soll2, wo + ' Werkstatt nicht am besten');
    ok(P.passende(s).length === s.soll1 && s.n.nurF + s.n.nurS + s.n.b + s.n.h === N && Object.values(s.n).every(Number.isInteger), wo + ' Anzahlen');
    const F = P.fragen(s); ok(F.length === 8 && F.filter(q => q.wert === Kern.GROSS).length === 2 && summe(F.map(q => q.wert)) === 500, wo + ' Fragen');
    F.forEach((q, j) => { ids[q.id] = (ids[q.id] || 0) + 1; ok(P.LEUTE[q.wer] && !!q.zwei === j > 3, wo + ' Person oder Teil'); ok(Kern.stimmt(q, q.soll) && (q.antippen ? q.soll.length >= 4 && q.soll.length <= 8 : Number.isInteger(q.soll) && q.soll > 0), `${wo} ${q.id} ${q.soll}`);
      ok(q.merke.length <= 42, `${wo} Notiz zu lang: ${q.merke}`); ok(!/Gegenereignis|Schnitt|Vereinigung|[$∩∪]|Sylvester|Venn/.test(q.frage), wo + ' Fachbegriff in der Frage'); ['frage', 'tipp', 'weg', 'merke'].forEach(t => textOk(q[t], `${wo} ${q.id} ${t}`));
      if (q.antippen) { textOk(P.rueckmeldung(q, q.soll.slice(1)), wo); textOk(P.rueckmeldung(q, [...q.soll.slice(1), L.find(p => !q.soll.includes(p.n)).n]), wo); ok(!Kern.stimmt(q, q.soll.slice(1)) && Kern.stimmt(q, [...q.soll].reverse()), wo + ' Menge'); }
      else { q.bekannt.forEach(x => { if (!Kern.stimmt(q, x.wert)) textOk(P.rueckmeldung(q, x.wert), wo + ' ' + q.id); }); textOk(P.rueckmeldung(q, q.soll * 2 + 9), wo); } });
    /* die großen Fragen: naheliegende Fehler werden nicht angenommen */
    ok([c.beide, c.eins, c.keins, c.K + c.E, 25 - s.soll3].every(v => !Kern.stimmt(F[2], 4 * v)), wo + ' Frage 3'); const r = s.rico; ok([r.kaputt, 100 - r.F - r.S, 100 - r.F - r.S + 2 * r.b, r.F, r.S, r.b].every(v => !Kern.stimmt(F[6], v)), wo + ' Frage 7'); ok(!Kern.stimmt(F[5], s.n.h), wo + ' Frage 6');
    const w1 = v => pkt[P.werteTrainer(s, v).stufe], w2 = v => pkt[P.werteWerkstatt(s, v).stufe]; ok(w1(s.soll1) === 100 && w2(s.soll2) === 100, wo + ' beste Entscheidung');
    P.fehlerTrainer(l.auftrag, c).concat(s.rat1).forEach(v => ok(w1(v) === 0, `${wo} Trainer: Fehler ${v} wird gewertet`)); P.fehlerWerkstatt(l.annahme, g).forEach(p => [Math.floor, Math.ceil].forEach(f => ok(w2(f(N * p / 100)) === 0, `${wo} Werkstatt: Fehler ${p} % wird gewertet`))); ok(w2(s.rat2) === 0 && s.rat1 <= 25 && s.rat2 <= N, wo + ' Rat');
    for (let v = 0; v <= 25; v++) { const e = P.werteTrainer(s, v), B = P.berichtTrainer(s, e); textOk(Object.values(B), `${wo} Bericht 1 bei ${v}`); ok(B.zeilen.filter(x => x[6] === 'deine').length === 1 && B.zeilen.every(x => x.length === 7), wo + ' Tabelle 1'); fest[v] += w1(v); }
    const V2 = [0, 1, N, s.soll2, s.soll2 - 1, s.soll2 + 1, s.soll2 + 3, s.rat2, ...P.fehlerWerkstatt(l.annahme, g).map(p => Math.round(N * p / 100))]; V2.forEach(v => { const B = P.berichtWerkstatt(s, P.werteWerkstatt(s, v)); textOk(Object.values(B), `${wo} Bericht 2 bei ${v}`); ok(B.zeilen.filter(x => x[4] === 'deine').length === 1 && B.zeilen.every(x => x.length === 5), wo + ' Tabelle 2'); });
    ok(/Ricos Zahl/.test(P.berichtTrainer(s, P.werteTrainer(s, s.rat1)).wahl) && /Mias Rechnung/.test(P.berichtWerkstatt(s, P.werteWerkstatt(s, s.rat2)).wahl), wo + ' Rat nicht erkannt');
    for (let q = 0; q <= 100; q++) anteil[q] += w2(Math.round(N * q / 100));
    roh.push({ key: m.key, ...l, V: s.V, rest: s.rest, platz: s.platz, ersatz: s.ersatz, N, liste: L.map(p => [p.n, p.gr, p.K, p.E]), F: g.F, S: g.S, h: g.h, rico: [r.F, r.S, r.b], kleber: s.kleber, spray: s.spray, soll1: s.soll1, soll2: s.soll2, rat1: s.rat1, rat2: s.rat2, frage3: s.frage3, fragen: F.map(q => [q.id, q.soll, q.weg]),
      rechnung: [P.berichtTrainer(s, P.werteTrainer(s, s.soll1)).rechnung, P.berichtWerkstatt(s, P.werteWerkstatt(s, s.soll2)).rechnung], bleibt: [[s.soll1, s.rat1].map(v => [v, P.werteTrainer(s, v).bleibt]), [s.soll2, s.rat2].map(v => [v, P.werteWerkstatt(s, v).bleibt])], nummern: P.passende(s) });
  }
  const best = L => { const h = Math.max(...L); return `${L.indexOf(h)} bringt ${Math.round(h / JE)}`; };
  console.log(`${m.key} ${l.auftrag} ${l.annahme}: Trainer ${Math.min(...a)} bis ${Math.max(...a)}, Werkstatt ${Math.min(...b)} bis ${Math.max(...b)}, verschieden ${eins.size} und ${zwei.size} (Tripel je N ${Z.N.map(N => P.garagen(l.annahme, N).length)}), Frage 3 ${JSON.stringify(drei)}, ${((performance.now() - t0) / JE).toFixed(1)} ms je Partie, beste feste Zusage ${best(fest)}, bester fester Prozentsatz ${best(anteil)}`);
}
console.log(n, 'Partien,', fehler.length, 'Fehler, Tripel für Rico', P.RICOS.length); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
