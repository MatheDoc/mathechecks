/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write planspiele/deadstock-1/naht/pruefe_logik.js [zahlen.json] [sneaker]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte für die Gegenrechnung in Python (pruefe_logik.py). Mit Sneaker (mondfahrer, goldrausch, nullserie) läuft nur dieser, so lassen sich alle drei gleichzeitig prüfen. */
import { lade, pruefer } from '../../kapitel-baustein/pruefe.js';
const { Kern, P } = lade(import.meta.url, '../../deadstock-gemeinsam/ware.js'), { fehler, ok, textOk, schluss } = pruefer(/(^|[^\d\u00a0,])1\u00a0(Paare|Fälschungen|echte Paare)|0,00 €|\d\.\d/), JE = 400, roh = [], ids = {}, nur = Deno.args[1], pkt = Kern.STUFEN; let n = 0;
for (const m of P.SNEAKER.filter(v => !nur || v.key === nur)) for (const l of Kern.alleFaelle(P.FAELLE)) {
  const summe = {}, plus = (k, v) => { summe[k] = (summe[k] || 0) + v; }, arten = new Set(), wert = [], ersatz = [], S = [], t0 = performance.now(), nutzt = l.liste === 'nuetzlich', mehr = l.groesse === 'mehr';
  for (let i = 0; i < JE; i++) {
    const s = P.ziehe(m.key, l.liste, l.groesse, 1000 * i + 17), wo = [m.key, l.liste, l.groesse, i].join('/'); n++; S.push(s); arten.add([s.N, s.c, s.S, s.f, s.k, s.q, s.M, s.u, s.e, s.se].join()); wert.push(s.wert / s.alle); ersatz.push(s.soll / s.mf);
    /* Anzahlen gehen auf */
    ok(['falsch', 'drauf', 'treffer', 'fehl', 'durch', 'rest', 'blind', 'mf', 'mu', 'ue', 'soll', 'rat', 'senkelF', 'senkelE'].every(k => Number.isInteger(s[k]) && s[k] > 0), wo + ' ganze Paare');
    ok(Math.abs(s.N * s.f * s.q - s.treffer) < 1e-6 && Math.abs(s.M * s.f * s.se - s.senkelF) < 1e-6 && Math.abs(s.M * (1 - s.f) * s.e - s.ue) < 1e-6 && Math.abs(s.M * s.f * s.u - s.rat) < 1e-6, wo + ' gerundet');
    ok(nutzt ? s.q > s.k && s.wert > 0 : s.q === s.k && s.wert === 0 && s.mit > s.alle && s.treffer === s.blind, wo + ' Liste'); ok(mehr ? s.e < s.u && s.soll > s.rat : s.e === s.u && s.soll === s.rat, wo + ' Größe'); ok(s.nichts > 1.15 * s.alle, wo + ' ungeprüfter Verkauf zu günstig');
    /* beste Entscheidungen durch Auszählen: Paar für Paar, ohne die Formeln der Logik */
    let kosten = 0, off = 0; for (let j = 0; j < s.N; j++) { const falsch = j < s.falsch, drauf = falsch ? j < s.treffer : j < s.falsch + s.fehl; kosten += drauf ? s.c : falsch ? s.S : 0; } let p = 0; while (p < s.alle && p + 1 + kosten <= s.alle) p++; ok(p === s.wert, `${wo} Höchstpreis ${s.wert} statt ${p}`);
    for (let j = 0; j < s.mu; j++) off += j < s.ue ? 0 : 1; ok(off === s.soll, wo + ' Ersatz');
    /* Fragen */
    const F = P.fragen(s); ok(F.length === 9 && F.filter(q => q.wert === Kern.GROSS).length === 3, wo + ' Fragen');
    F.forEach((q, j) => { ids[q.id] = (ids[q.id] || 0) + 1; if (q.wert === Kern.GROSS) ok(F[j - 1].wert === Kern.KLEIN && (!F[j + 1] || F[j + 1].wert === Kern.KLEIN), wo + ' zwei große hintereinander'); ok(P.LEUTE[q.wer], wo + ' Person'); ok(j < 1 || F[j - 1].wer !== q.wer, wo + ' zweimal dieselbe Person');
      ok(isFinite(q.soll) && Kern.stimmt(q, q.soll) && Kern.stimmt(q, q.einheit === '%' ? Math.round(q.soll) : q.soll), `${wo} ${q.id} ${q.soll}`); if (q.einheit !== '%') ok(Number.isInteger(q.soll), wo + ' ganz ' + q.id);
      ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], `${wo} ${q.id} ${k}`)); q.bekannt.forEach(b => { if (!Kern.stimmt(q, b.wert)) textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id); }); textOk(P.rueckmeldung(q, q.soll * 2 + 9), wo); });
    ok((F[5].zwei && !F[4].zwei), wo + ' Teilung');
    /* Wertung und Berichte */
    const w1 = v => pkt[P.werteListe(s, v).stufe], w2 = v => pkt[P.werteGroesse(s, v).stufe];
    const E1 = { Anrufer: s.vorschlag, 'Labor der Liste vergessen': s.alle - s.durch * s.S, 'ungeprüfter Verkauf': s.nichts - s.mit, 'gefundene Fälschungen': s.treffer * s.S, 'immer 0': 0, 'halbes Labor': s.alle / 2, 'ganzes Labor': s.alle, 'Kosten mit Liste': s.mit },
      E2 = { Großhändler: s.rat, 'Anteil der echten': Math.round(s.M * s.f * s.e), 'alle Fälschungen': s.mf, 'Hälfte der Fälschungen': Math.round(s.mf / 2), 'alle echten in Übergröße': s.ue, 'alle Übergrößen': s.mu };
    ok(w1(s.wert) === 100 && w2(s.soll) === 100, wo + ' beste Entscheidung'); ok(nutzt ? w1(0) === 0 && Object.values(E1).every(v => v < 0 || v === s.alle / 2 || w1(v) === 0) : Object.values(E1).every(v => v <= 0 || w1(v) === 0), wo + ' Fehler 1 gewertet'); ok(w2(s.rat) === (mehr ? 0 : 100) && [s.mf, s.mf / 2, s.ue, s.mu].every(v => w2(v) === 0), wo + ' Fehler 2 gewertet');
    Object.entries(E1).forEach(([k, v]) => { plus('E1 ' + k, w1(v)); if (v >= 0) textOk(Object.values(P.berichtListe(s, P.werteListe(s, v))), wo + ' Bericht 1 ' + k); }); Object.entries(E2).forEach(([k, v]) => { plus('E2 ' + k, w2(v)); textOk(Object.values(P.berichtGroesse(s, P.werteGroesse(s, v))), wo + ' Bericht 2 ' + k); });
    for (const v of [0, 1, s.wert, Math.round(s.wert * 1.05), Math.round(s.wert * .95)]) textOk(Object.values(P.berichtListe(s, P.werteListe(s, v))), wo + ' Bericht 1'); for (const v of [0, 1, s.soll - 1, s.soll, s.soll + 1, Math.round(s.soll * 1.2)]) textOk(Object.values(P.berichtGroesse(s, P.werteGroesse(s, v))), wo + ' Bericht 2');
    roh.push({ key: m.key, ...l, ...Object.fromEntries(['N', 'c', 'S', 'f', 'k', 'q', 'M', 'u', 'e', 'se', 'wert', 'vorschlag', 'soll', 'rat', 'durch', 'mit'].map(k => [k, s[k]])), fragen: F.map(q => [q.id, q.soll, q.weg]), rechnung: [P.berichtListe(s, P.werteListe(s, 0)).rechnung, P.berichtGroesse(s, P.werteGroesse(s, 0)).rechnung] });
  }
  /* bester fester Anteil, passend zu Sneaker und Fall: so viel bringt Raten höchstens */
  const best = f => Math.max(...Array.from({ length: 100 }, (_, i) => S.reduce((a, s) => a + f(s, (i + 1) / 100), 0) / JE)), sp = L => `${Math.round(100 * Math.min(...L))} bis ${Math.round(100 * Math.max(...L))} %`;
  console.log(`${m.key} ${l.liste} ${l.groesse}: Liste ${sp(wert)} der Laborkosten, Ersatz ${sp(ersatz)} der Fälschungen, ${arten.size} verschiedene Zahlensätze, ${((performance.now() - t0) / JE).toFixed(1)} ms je Partie, bester fester Anteil ${Math.round(best((s, a) => pkt[P.werteListe(s, a * s.alle).stufe]))} und ${Math.round(best((s, a) => pkt[P.werteGroesse(s, Math.round(a * s.mf)).stufe]))} Punkte\n   ` + Object.entries(summe).map(([k, v]) => `${k} ${Math.round(v / JE)}`).join(', '));
}
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids));
schluss(roh);
