/* Prüft die Spiellogik von „Deadstock“ über viele Ziehungen. Aufruf aus dem Repo-Wurzelverzeichnis:
     deno run --allow-read planspiele/deadstock/pruefe_logik.js [Zahl der Ziehungen, Vorgabe 2000] [-v]
   Liest das Skript aus index.html; die Oberfläche läuft dabei nicht (kein document).
   Je Runde und Ziehung:
   1. Das Ziel der Runde (r.ziel, aus der Rechnung hergeleitet) ist die beste Wahl beim Durchprobieren aller Eingaben.
   2. Beste gegen nächstbeste Wahl: bei Optionen der Abstand zur zweitbesten Option, bei scharfen Zahlen zu beiden Nachbarn
      im Raster, dazu jede Falle der Runde (typischer Irrtum). Der Abstand muss über der Meisterungsgrenze liegen (2 %, 2 €).
   3. Keine Schwelle knapp an einer Rasterkante, Kalkulationswerte zwischen 0 und 1 und von ihren Fehlerbildern verschieden.
   4. Texte ohne „undefined“ oder „NaN“; das Blatt rechnet mit richtig abgelegten Kärtchen die Kalkulationswerte aus.
   5. Rechnung und Lauf stimmen überein (Mittel über viele simulierte Läufe, an den ersten Ziehungen). */
const html = await Deno.readTextFile(new URL('./index.html', import.meta.url));
const js = html.slice(html.indexOf("'use strict';"), html.lastIndexOf('</script>'));
const D = new Function('module', js + '\nreturn module.exports;')({ exports: {} });
const laut = Deno.args.includes('-v'), ZIEHUNGEN = +(Deno.args.find(a => /^\d+$/.test(a)) || 2000);
let fehler = 0, pruefungen = 0;
const melde = (was, text) => { fehler++; if (fehler <= 40) console.log('FEHLER', was, text); };
const stat = {};
for (const kap of D.KAPITEL) for (let seed = 1; seed <= ZIEHUNGEN; seed++) {
  let R; try { R = D.runden(kap.key, seed); } catch (e) { melde(`${kap.key} #${seed}`, e.message); continue; }
  R.forEach((r, ri) => {
    const was = `${kap.key} ${ri + 1} (${r.key}) #${seed}`, S = stat[`${kap.key} ${ri + 1} ${r.key}`] ||= { n: 0, minAbs: 1e9, minRel: 1e9, minFalle: 1e9, best: {}, bestG: [1e9, -1e9] };
    const os = r.optionen ? r.optionen.map((_, i) => i) : [null], vs = D.raster(r), g = (v, o) => D.gerechnet(r, v, o);
    /* 1. Ziel gegen Durchprobieren */
    let bG = -1e9; const jeO = os.map(o => { let m = -1e9; vs.forEach(v => { const x = g(v, o); if (x > m) m = x; }); if (m > bG) bG = m; return m; });
    const zi = { v: r.ziel.v ?? null, o: r.ziel.o ?? null }, gz = g(zi.v, zi.o); pruefungen++;
    if (r.eingabe && !vs.some(v => Math.abs(v - zi.v) < 1e-9)) melde(was, `Ziel ${zi.v} liegt nicht im Raster`);
    if (Math.abs(gz - bG) > 1e-6) melde(was, `Ziel ${JSON.stringify(zi)} bringt ${gz.toFixed(2)}, Durchprobieren ${bG.toFixed(2)}`);
    if (Math.abs(D.beste(r).G - bG) > 1e-6) melde(was, 'beste() weicht vom Durchprobieren ab');
    if (bG <= 0 && !(r.nullZiel && bG === 0)) melde(was, `beste Wahl bringt nichts (${bG.toFixed(2)})`);
    const grenze = Math.max(0.02 * Math.abs(bG), 2), abstand = [];
    /* 2. nächstbeste Wahl */
    if (r.optionen) { const zweite = Math.max(...jeO.filter((_, i) => i !== zi.o)); abstand.push(bG - zweite); }
    if (r.scharf) [-1, 1].forEach(d => { const v = Math.round((zi.v + d * r.eingabe.schritt) * 1e6) / 1e6; if (v >= r.eingabe.lo - 1e-9 && v <= r.eingabe.hi + 1e-9) abstand.push(bG - g(v, zi.o)); });
    (r.fallen || []).forEach(f => { const o = f.o ?? zi.o, x = f.v == null ? jeO[os.indexOf(o)] : g(f.v, o); pruefungen++;
      if (f.v != null && !vs.some(v => Math.abs(v - f.v) < 1e-9)) return;   /* Falle außerhalb des Rasters: kann niemand eingeben */
      if (f.v != null && Math.abs(f.v - zi.v) < 1e-9 && o === zi.o) return melde(was, `Falle fällt mit dem Ziel zusammen (${f.v})`);
      S.minFalle = Math.min(S.minFalle, bG - x); if (bG - x <= grenze) melde(was, `Falle (${JSON.stringify({ o: f.o, v: f.v })}) liegt nur ${(bG - x).toFixed(2)} unter der besten Wahl`); });
    if (!r.optionen && !r.scharf && r.typ !== 'limit') melde(was, 'Runde ohne Optionen, nicht scharf, kein Limit: Abstand ungeprüft');
    abstand.forEach(a => { pruefungen++; if (a <= (r.scharf && !r.optionen ? 1e-6 : grenze)) melde(was, `nächstbeste Wahl liegt nur ${a.toFixed(2)} zurück (beste ${bG.toFixed(2)})`); });
    if (abstand.length) { const a = Math.min(...abstand); S.minAbs = Math.min(S.minAbs, a); S.minRel = Math.min(S.minRel, a / Math.abs(bG)); }
    /* Limit: Um die Schwelle muss Luft sein (mindestens 1 € zu jedem Preis), und das Ziel braucht die Prämie */
    if (r.typ === 'limit') { const e = r.erg(zi.v, zi.o, 0); pruefungen++;
      if (Math.min(...r.kurse.map(k => Math.abs(k - e.stern))) < 1) melde(was, 'Preis näher als 1 € an der Schwelle');
      if (!e.fix.some(x => x.betrag === D.SAUBER)) melde(was, 'Ziel ohne Prämie');
      if (!e.kauf.some(Boolean) || e.kauf.every(Boolean)) melde(was, 'Ziel kauft alles oder nichts'); }
    S.n++; const bk = zi.o != null ? 'Option ' + (zi.o + 1) : 'Zahl'; S.best[bk] = (S.best[bk] || 0) + 1; S.bestG = [Math.min(S.bestG[0], bG), Math.max(S.bestG[1], bG)];
    /* 3. Kalkulation */
    r.kalk.forEach(k => { pruefungen++; if (k.art === 'janein') return;
      if (!(k.soll > 0 && k.soll < 1)) melde(was, `Kalkulation ${k.id}: Sollwert ${k.soll}`);
      if (!D.kalkOk(k, D.zahl(k.soll, 4))) melde(was, `Kalkulation ${k.id}: gerundeter Sollwert wird nicht anerkannt`);
      (k.fehler || []).forEach(f => { if (Math.abs(f.wert - k.soll) <= 2 * D.TOL) melde(was, `Kalkulation ${k.id}: Fehlerbild ${f.wert} fällt mit dem Sollwert zusammen`); }); });
    /* 4. Texte und Blatt */
    const texte = [r.titel, r.lage, r.akte, r.frage, r.erklaere(), r.sag(zi), ...r.kalk.map(k => k.label), ...(r.fallen || []).map(f => f.text), ...(r.optionen || []).map(o => o.label + (o.text || '')),
      ...os.flatMap(o => { const e = r.erg(zi.v, o, 0); return [...e.fix.map(x => x.label), ...e.fluss.flatMap(po => [po.label, ...po.blaetter.map(b => b.label)]), e.pruef || '']; })].join(' ¦ ');
    pruefungen++; if (/undefined|NaN|null|\[object/.test(texte)) melde(was, 'Text mit undefined/NaN: ' + texte.match(/.{0,40}(undefined|NaN|null|\[object).{0,20}/)[0]);
    if (r.werkzeuge.includes('blatt') && r.blatt.richtig) { const ges = {}; Object.entries(r.blatt.richtig).forEach(([v, i]) => { ges[v] = r.blatt.karten[i].v; });
      const w = D.blattLoesen(r.blatt.st.erste.length, ges), soll = r.kalk[0].soll; pruefungen++;
      if (!Object.values(w).some(x => Math.abs(x - soll) < 1e-9)) melde(was, 'Blatt liefert mit richtig abgelegten Kärtchen den ersten Kalkulationswert nicht'); }
    /* Verteilungen der Blätter summieren sich zu 1 */
    os.forEach(o => (r.welten || [0]).forEach((_, wi) => r.erg(zi.v, o, wi).fluss.forEach(po => { pruefungen++; const s = po.blaetter.reduce((a, b) => a + b.p, 0);
      if (Math.abs(s - 1) > 1e-9 || po.blaetter.some(b => b.p < -1e-9)) melde(was, `Posten „${po.label}“: Anteile summieren sich zu ${s}`); })));
    /* 5. Rechnung gegen Lauf */
    if (seed <= 12) { const rnd = D.zufall(seed * 7919 + ri).rnd, L = 400; let s = 0, q = 0; for (let i = 0; i < L; i++) { const x = D.simuliere(r, zi.v, zi.o, rnd).netto; s += x; q += x * x; }
      const mittel = s / L, se = Math.sqrt(Math.max(0, q / L - mittel * mittel) / L); pruefungen++;
      if (Math.abs(mittel - gz) > 4 * se + 3) melde(was, `Lauf im Mittel ${mittel.toFixed(2)}, gerechnet ${gz.toFixed(2)}`); }
  });
}
/* Werkzeuge */
const P = [{ A: true, B: false, C: true }, { A: false, B: true, C: true }, { A: true, B: true, C: false }, { A: false, B: false, C: false }];
const menge = (z, soll) => { pruefungen++; const b = D.mengeParse(z.split('')); const ist = b ? P.map(p => D.mengeTest(b, p) ? 1 : 0).join('') : 'x'; if (ist !== soll) melde('Lagerfilter', `${z}: ${ist} statt ${soll}`); };
menge('AsnB', '1000'); menge('n(BuC)', '0001'); menge('nBsnC', '0001'); menge('(BuC)sn(BsC)', '1010'); menge('AsBuC', 'x'); menge('nnA', '1010'); menge('As', 'x');
[['2,5 * (120 - 80)', 100], ['0,3+0,2-0,08', 0.42], ['1 - 0,42', 0.58], ['0,68 : 0,8', 0.85], ['85 % * 60', 51], ['(3', null]].forEach(([a, b]) => { pruefungen++; const x = D.rechne(a); if (b == null ? x != null : Math.abs(x - b) > 1e-9) melde('Nebenrechnung', `${a} = ${x}`); });
pruefungen++; if (Math.abs(D.parseWkt('27/80') - 0.3375) > 1e-12 || Math.abs(D.parseWkt('33,75 %') - 0.3375) > 1e-12) melde('parseWkt', 'Bruch oder Prozent');
D.KAPITEL.forEach(k => [...k.checks.zug, ...k.checks.vor].forEach(id => { pruefungen++; if (!D.CHECKS[id]) melde('Checks', `${id} ohne Kurztext`); }));

console.log('Runde'.padEnd(34), 'kleinster Abstand zur nächstbesten Wahl', ' kleinste Falle', ' beste Wahl');
Object.entries(stat).forEach(([k, s]) => console.log(k.padEnd(34), (s.minAbs > 1e8 ? '–' : s.minAbs.toFixed(2) + ' €').padStart(12), (s.minRel > 1e8 ? '' : '(' + (s.minRel * 100).toFixed(1) + ' %)').padStart(10),
  ''.padStart(16), (s.minFalle > 1e8 ? '–' : s.minFalle.toFixed(2) + ' €').padStart(12), `  ${s.bestG[0].toFixed(0)} bis ${s.bestG[1].toFixed(0)} €  `, Object.entries(s.best).map(([a, b]) => `${a}: ${b}`).join(', ')));
if (laut) D.KAPITEL.forEach(k => D.runden(k.key, 1).forEach(r => console.log(`\n[${k.key}] ${r.titel}: ${r.sag({ v: r.ziel.v ?? null, o: r.ziel.o ?? null })} → ${D.beste(r).G.toFixed(2)} €\n  ${r.erklaere().replace(/<br>/g, '\n  ')}`)));
console.log(`\n${ZIEHUNGEN} Ziehungen je Kapitel, ${pruefungen} Prüfungen, ${fehler} Fehler`);
if (fehler) Deno.exit(1);
