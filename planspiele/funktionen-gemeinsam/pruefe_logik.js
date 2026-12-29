/* Prüft die Spiellogik von „Unter Null“ und „Mondspiele“ ohne Browser, aus dem Hauptordner:
     node planspiele/funktionen-gemeinsam/pruefe_logik.js zahlen.json [spiel/kapitel …]     (ohne Kapitel alle; deno run --allow-read --allow-write geht auch)
   Je Auswahl und Fall 400 Partien: Fragen, Texte, Lösungen, Wertung, Berichte. Ausgegeben werden die Punkte naheliegender Fehler. zahlen.json ist die Eingabe für gegenrechnen.py. */
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { lade, pruefer } from '../kapitel-baustein/pruefe.js';
const ARG = globalThis.Deno ? Deno.args : process.argv.slice(2);
globalThis.Deno ??= { readTextFileSync: u => fs.readFileSync(u, 'utf8') };
const HIER = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/i, '$1')), ALLE = ['unter-null-1/funkstille', 'unter-null-1/luft', 'unter-null-1/rendezvous', 'unter-null-1/auftauchen', 'mondspiele-1/riesensatz', 'mondspiele-1/korb', 'mondspiele-1/canyon', 'mondspiele-1/doppel'];
const { fehler, ok, textOk } = pruefer(/[^}\d]\d\.\d|Infinity| {2}(?!\|)|\d €|\d %|(^|[^\d\u00a0,.])1\u00a0(Protokolle|Züge|Bilder)|\d(cm|km|min|m|s)\b|(^|[^\d}])1\\cdot|\+\s*\+|[a-z]\d{4,}|[^\\]cdot/), roh = {}, je = 400, L = v => [v].flat();
const da = ALLE.filter(k => (ARG.length < 2 || ARG.slice(1).includes(k)) && fs.existsSync(path.join(HIER, '..', k, 'logik.js')));
for (const kap of da) {
  const { Kern, P } = lade(pathToFileURL(path.join(HIER, '..', kap, 'x')).href, '../../funktionen-gemeinsam/fn.js', kap[0] === 'u' ? '../../unter-null-gemeinsam/crew.js' : '../../mondspiele-gemeinsam/team.js'), pkt = Kern.STUFEN, t0 = performance.now(), summe = {}, liste = roh[kap] = []; let n = 0, lang = 0;
  for (const o of P.OBJEKTE) for (const f of Kern.alleFaelle(P.FAELLE)) for (let i = 0; i < je; i++) {
    const s = P.partie(o.key, 1000 * i + 17, f), wo = [kap, o.key, ...Object.values(f), i].join('/'), F = P.fragen(s); n++;
    ok(Object.entries(f).every(([k, v]) => s[k] === v), wo + ' Fall'); ok(F.length === 8 && F.filter(q => q.wert === Kern.GROSS).length >= 2, wo + ' Fragen');
    F.forEach((q, j) => {
      const w = `${wo} ${q.id}`; ok(P.LEUTE[q.wer], w + ' Person'); ok(!j || F[j - 1].wer !== q.wer, w + ' zweimal dieselbe Person'); ok(L(q.soll).length && L(q.soll).every(isFinite) && Kern.stimmt(q, q.soll), w + ' Lösung ' + q.soll);
      if (!q.antippen) { const g = q.tol < .005 ? 1e6 : 100; ok(Kern.stimmt(q, L(q.soll).map(x => Math.round(x * g) / g)), w + ' gerundet'); if (q.nk != null) ok(Kern.stimmt(q, L(q.soll).map(x => +x.toFixed(q.nk))), w + ' auf nk'); }
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], `${w} ${k}`)); textOk(P.rueckmeldung(q, L(q.soll).map(x => q.antippen ? (x === 1 ? 2 : 1) : x * 2 + 9)), w); if (!q.antippen) q.bekannt.forEach(b => textOk(P.rueckmeldung(q, b.wert), w));
      if (!q.antippen && L(q.soll).length < 2) ok(Math.abs(q.soll) > 1e-9, w + ' Antwort 0');
    });
    [P.E1, P.E2].forEach((E, j) => {
      const soll = E.soll(s), r = x => Math.round(x * 100) / 100, name = `E${j + 1} `; ok(E.werte(s, r(soll)).stufe === 'gut', `${wo} ${name}Lösung ${soll}`); ok(E.werte(s, E.schlecht(s)).stufe === 'daneben', `${wo} ${name}Rat ${E.schlecht(s)} zu ${soll}`);
      for (const [k, x] of Object.entries(E.fehler(s))) summe[name + k] = (summe[name + k] || 0) + pkt[E.werte(s, x).stufe];
      for (const x of [soll, ...Object.values(E.fehler(s)), .5 * soll, .96 * soll, 1.04 * soll, 1.6 * soll].map(x => Number.isInteger(soll) ? Math.round(x) : r(x)).filter(x => x > 0)) { const B = E.bericht(s, E.werte(s, x)); textOk(Object.values(B), `${wo} ${name}${x}`); ok(B.zeilen.filter(z => z.at(-1) === 'deine').length === 1, wo + ' Tabelle'); ok(B.kopf.length < 45, wo + ' Kopf zu lang'); lang = Math.max(lang, (B.wahl + B.satz).length); }
    });
    if (i < 40) liste.push({ wo, ...f, s: { ...s, ding: undefined }, E1: P.E1.soll(s), E2: P.E2.soll(s), fragen: F.map(q => ({ id: q.id, soll: q.soll, weg: q.weg, antippen: !!q.antippen })), rechnung: [P.E1, P.E2].map(E => E.bericht(s, E.werte(s, E.soll(s))).rechnung) });
  }
  console.log(`${kap}: ${n} Partien, ${((performance.now() - t0) / n).toFixed(1)} ms je Partie. Punkte: ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / n)}`).join(', '));
}
if (ARG[0]) fs.writeFileSync(ARG[0], JSON.stringify(roh)); console.log(fehler.length, 'Fehler'); if (fehler.length) process.exitCode = 1;
