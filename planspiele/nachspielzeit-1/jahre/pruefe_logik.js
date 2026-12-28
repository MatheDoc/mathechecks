/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/nachspielzeit-1/jahre/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../nachspielzeit-gemeinsam/klienten.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0(Jahre|Zahlungen)|[^}\d]\d\.\d|Infinity/), JE = 1000, roh = [], ids = {}, zusammen = {}, pkt = Kern.STUFEN; let n = 0;
const r2 = v => Math.round(v * 100) / 100;
for (const w of P.LAEDEN) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), liste = [], t0 = performance.now(); let mehr = 0;
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(w.key, l.zuerst, 1000 * i + 17), wo = [w.key, l.zuerst, i].join('/'), { q, T, S, M } = s; n++; liste.push(s); arten.add([s.K0, s.n, s.p, s.k, S, s.j].join()); mehr += s.abstand > 0;
    /* beide Teile Jahr für Jahr nachgespielt: Bis auf Rundung ist zum geplanten Ende alles weg */
    let r = s.R, jahr = 0; for (const [nr, t] of T.entries()) { ok(Math.abs(r - t.vor) < .02, wo + ' Anschluss'); if (t.art === 'gut') r -= S; else { r = r * q - r * (q - 1); jahr++; } ok(Math.abs(r - t.offen) < .02, wo + ' offen'); for (let j = 0; j < (nr ? M : s.j); j++) { r = r * q - t.soll; jahr++; } }
    ok(jahr === s.m && Math.abs(r) < .5, wo + ' geplantes Ende ' + r); ok(Math.abs(s.letzte - T[1].soll) < .5 && s.abstand && T[1].n === M, wo + ' letzte Zahlung');
    ok(T.every(t => t.art === 'gut' ? t.soll < t.alt : t.soll > t.alt) && S > 0 && S < .5 * T.find(t => t.art === 'gut').vor, wo + ' Bereich');
    const F = P.fragen(s); ok(F.length === 8 && F.every((f, i) => (f.wert === Kern.GROSS) === (i === 2 || i === 5) && !!f.zwei === i > 3), wo + ' Fragen');
    F.forEach((f, j) => { ids[f.id] = (ids[f.id] || 0) + 1; if (f.zusammen) zusammen[f.id] = (zusammen[f.id] || 0) + 1; ok(P.LEUTE[f.wer], wo + ' Person'); ok(!j || F[j - 1].wer !== f.wer, wo + ' zweimal dieselbe Person');
      ok(isFinite(f.soll) && f.soll > 0 && Kern.stimmt(f, f.soll) && Kern.stimmt(f, r2(f.soll)), `${wo} ${f.id} ${f.soll}`);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], `${wo} ${f.id} ${k}`)); f.bekannt.forEach(b => textOk(P.rueckmeldung(f, b.wert), wo + ' ' + f.id)); textOk(P.rueckmeldung(f, f.soll * 2 + 9), wo); });
    /* Punkte naheliegender Fehler */
    T.forEach((t, nr) => { const E = P.fehler(t, q), a = nr ? 'E2 ' : 'E1 ', mal = { ...E, 'ein Jahr zu viel': t.offen * P.faktor(q, t.n + 1), 'ein Jahr zu wenig': t.offen * P.faktor(q, t.n - 1), 'noch nicht verändert': t.vor * P.faktor(q, t.n), ...t.art === 'schlecht' ? { 'nur Tilgung verteilt': t.alt + (t.alt - t.vor * (q - 1)) / t.n } : {} };
      ok(P.stufe(t.soll, t.soll) === 'gut' && Object.values(E).every(v => P.stufe(r2(v), t.soll) === 'daneben'), wo + ' Fehler zählt');
      for (const [k, v] of Object.entries(mal)) { if (t.art === 'schlecht' && k === 'noch nicht verändert') continue; const e = P.werte(s, nr, r2(v)); plus(a + k, pkt[e.stufe]); const B = P.bericht(s, e); textOk(Object.values(B), `${wo} ${k}`); ok(B.zeilen.filter(z => z[z.length - 1] === 'deine').length === 1, wo + ' Tabelle'); }
      for (const f of [1, .99, 1.01, .1, .5, 1.001, 3]) textOk(Object.values(P.bericht(s, P.werte(s, nr, r2(t.soll * f)))), `${wo} ${f}`); });
    roh.push({ key: w.key, ...l, ...Object.fromEntries(['K0', 'n', 'k', 'm', 'p', 'A', 'R', 'S', 'j', 'M', 'T', 'schluss', 'letzte'].map(k => [k, s[k]])), fragen: F.map(f => [f.id, f.soll, f.weg]), rechnung: [0, 1].map(nr => P.bericht(s, P.werte(s, nr, 1000)).rechnung) });
  }
  /* Schätzen: bester fester Anteil an einer naheliegenden Größe */
  const zeit = (performance.now() - t0) / JE, best = (g, nr) => { let b = [0, 0]; for (let f = .3; f < 2; f += .0025) { const p = liste.reduce((a, s) => a + pkt[P.stufe(f * g(s.T[nr]), s.T[nr].soll)], 0) / JE; if (p > b[0]) b = [p, f]; } return `${Math.round(b[0])} (mal ${b[1].toFixed(2)})`; };
  console.log(`${w.key} ${l.zuerst}: ${arten.size} verschiedene Zahlensätze, ${zeit.toFixed(1)} ms je Partie, letzte Zahlung höher ${Math.round(100 * mehr / JE)} %\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', ')
    + `\n   Schätzen: ${[0, 1].map(nr => `E${nr + 1} alte Annuität ${best(t => t.alt, nr)}, Ralle ${best(t => t.rat, nr)}, Rest durch Jahre ${best(t => t.offen / t.n, nr)}`).join('; ')}`);
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids)); console.log('Fehlerwert fällt mit der Lösung zusammen', JSON.stringify(zusammen));
schluss(roh);
