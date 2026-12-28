/* Gemeinsamer Teil der Logikprüfungen von Nachtschalter. Jedes Kapitel ruft pruefe(import.meta.url, …) in seiner pruefe_logik.js auf.
   Gezogen werden 1000 Partien je Auswahl und Fall. Geprüft: Fragen, Texte, Lösungen, Wertung, Berichte. Ausgegeben: Punkte naheliegender Fehler und was Schätzen bringt. */
import { lade, pruefer } from '../kapitel-baustein/pruefe.js';
const GEMEINSAM = ['../../nachspielzeit-gemeinsam/klienten.js', '../../nachspielzeit-gemeinsam/renten.js', '../../nachtschalter-gemeinsam/bank.js'];
/* rund: [E1, E2], wie eine richtige Eingabe gerundet wird. basis: [E1, E2], je Name eine Größe, von der aus geschätzt wird. eigen(s, F, ok, wo): Prüfungen des Kapitels. felder: Größen für die Gegenrechnung */
export function pruefe(url, { rund, basis, eigen, felder, je = 1000 }) {
  const { Kern, P } = lade(url, ...GEMEINSAM), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,.])1\u00a0(Jahre|Jahren|Zahlungen|vollen Zahlungen)\b|[^}\d]\d\.\d|Infinity| {2}(?!\|)|[a-z]\d{4,}/), roh = [], ids = {}, pkt = Kern.STUFEN; let n = 0;
  const r2 = v => Math.round(v * 100) / 100, L = v => [v].flat();
  for (const w of P.KUNDEN) for (const l of Kern.alleFaelle(P.FAELLE)) {
    const summe = {}, liste = [], t0 = performance.now(), wert = {};
    for (let i = 0; i < je; i++) {
      const s = P.partie(w.key, 1000 * i + 17, l), wo = [w.key, ...Object.values(l), i].join('/'), F = P.fragen(s); n++; liste.push(s);
      ok(Object.entries(l).every(([k, v]) => s[k] === v), wo + ' Fall'); ok(F.length === 8 && F.filter(f => f.wert === Kern.GROSS).length === 2, wo + ' Fragen');
      F.forEach((f, j) => {
        ids[f.id] = (ids[f.id] || 0) + 1; ok(P.LEUTE[f.wer], wo + ' Person'); ok(!j || F[j - 1].wer !== f.wer, wo + ' zweimal dieselbe Person ' + f.id);
        ok(L(f.soll).length && L(f.soll).every(v => isFinite(v) && v > 0) && Kern.stimmt(f, f.soll) && Kern.stimmt(f, L(f.soll).map(r2)), `${wo} ${f.id} ${f.soll}`);
        ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(f[k], `${wo} ${f.id} ${k}`)); ok(!/\d €|\d %/.test(f.frage + f.weg + f.merke), wo + ' Leerzeichen ' + f.id);
        if (f.antippen) textOk(P.rueckmeldung(f, [f.soll[0] === 1 ? 2 : 1]), wo); else { f.bekannt.forEach(b => textOk(P.rueckmeldung(f, b.wert), wo + ' ' + f.id)); textOk(P.rueckmeldung(f, L(f.soll).map(v => v * 2 + 9)), wo); }
      });
      [P.E1, P.E2].forEach((E, j) => {
        const v = rund[j], soll = E.soll(s), name = 'E' + (j + 1) + ' '; ok(E.werte(s, v(soll)).stufe === 'gut', `${wo} ${name}Lösung ${soll}`); ok(E.werte(s, E.schlecht(s)).stufe === 'daneben', `${wo} ${name}Phisto ${E.schlecht(s)} ${soll}`);
        for (const [k, x] of Object.entries(E.fehler(s))) { if (!(x > 0)) continue; const e = E.werte(s, v(x)); summe[name + k] = (summe[name + k] || 0) + pkt[e.stufe]; }
        for (const x of [soll, ...Object.values(E.fehler(s)), .5 * soll, .97 * soll, 1.03 * soll, 1.6 * soll].map(v).filter(x => x > 0)) { const B = E.bericht(s, E.werte(s, x)); textOk(Object.values(B), `${wo} ${name}${x}`); ok(!/\d €|\d %/.test(Object.values(B).flat(9).join(' ')), wo + ' Leerzeichen Bericht'); ok(B.zeilen.filter(z => z[z.length - 1] === 'deine').length === 1, `${wo} ${name} Tabelle ${x}`); ok(B.kopf.length < 50, wo + ' Kopf zu lang'); }
      });
      if (eigen) eigen(s, F, ok, wo);
      if (i < 300) roh.push({ wo, ...l, ...Object.fromEntries(felder.map(k => [k, s[k]])), E1: P.E1.soll(s), E2: P.E2.soll(s), fragen: F.map(f => [f.id, f.soll, f.weg]), rechnung: [P.E1, P.E2].map(E => E.bericht(s, E.werte(s, rund[0](E.soll(s)))).rechnung) });
    }
    const zeit = (performance.now() - t0) / je, best = (E, g) => { let b = [0, 0]; for (let f = .2; f < 3; f += .01) { const p = liste.reduce((a, s) => a + pkt[E.werte(s, rund[E === P.E1 ? 0 : 1](f * g(s))).stufe], 0) / je; if (p > b[0]) b = [p, f]; } return `${Math.round(b[0])} (mal ${b[1].toFixed(2)})`; };
    console.log(`${w.key} ${Object.values(l)}: ${zeit.toFixed(1)} ms je Partie\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / je)}`).join(', ') + '\n   Schätzen: ' + [P.E1, P.E2].flatMap((E, j) => Object.entries(basis[j]).map(([k, g]) => `E${j + 1} von ${k} ${best(E, g)}`)).join(', '));
  }
  console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids)); schluss(roh);
}
