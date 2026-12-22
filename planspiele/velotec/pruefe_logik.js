/* Prüft die Spiellogik von „Velotec führen“. Die Zahlen eines Starts bestehen aus drei getrennt gezogenen Teilen (Kosten, Lebenszyklus,
   Helmmarkt). Geprüft wird: 1. für jeden Eintrag jedes Teils und jedes Quartal der zugehörigen Kapitel stimmt werte(...).bestG mit dem
   Durchprobieren aller zulässigen Eingaben überein; 2. in allen Kombinationen der Einträge hängt ein Kapitel nur von seinem Teil ab.
   Beides zusammen deckt alle Kombinationen ab. Aufruf aus dem Repo-Wurzelverzeichnis:
     deno run --allow-read planspiele/velotec/pruefe_logik.js        (mit -v: Kennzahlen je Quartal)
   Liest das Skript aus index.html; die Oberfläche läuft dabei nicht (kein document). */
const html = await Deno.readTextFile(new URL('./index.html', import.meta.url));
const js = html.slice(html.indexOf("'use strict';"), html.lastIndexOf('</script>'));
const V = new Function('module', js + '\nreturn module.exports;')({ exports: {} });
const laut = Deno.args.includes('-v');
let fehler = 0, n = 0;
const gleich = (a, b, was) => { n++; if (Math.abs(a - b) > 1e-6) { fehler++; console.log('FEHLER', was, 'werte:', a, 'Durchprobieren:', b); } };
const NAMEN = { k: 'Kosten', lz: 'Lebenszyklus', hm: 'Helmmarkt' }, TEILE = Object.keys(V.TEILE);
const satz = (teil, i) => V.satzAus(teil === 'k' ? i : 0, teil === 'lz' ? i : 0, teil === 'hm' ? i : 0);
TEILE.forEach(teil => V.TEILE[teil].forEach((_, si) => [0.1, 0.9].forEach(rv => {
  const M = V.modell(satz(teil, si), () => rv);
  V.KAPITEL.filter(kap => kap.zahlen === teil).forEach(kap => V.quartale(kap.key, M).forEach((q, qi) => {
    const was = `${NAMEN[teil]} ${si}, ${kap.key} ${qi + 1} (${q.typ}${q.art ? ' ' + q.art : ''})`;
    let best = -1e9, wert = null;
    const probiere = e => { const w = V.werte(M, q, e); if (w.G > best) best = w.G; wert = w; };
    if (q.typ === 'menge') for (let x = 0; x <= M.cap + 1e-9; x += 0.001) probiere({ x });
    else if (q.typ === 'vertrag') { probiere({ option: 'ab' }); for (let x = 0; x <= M.cap + 1e-9; x += 0.001) probiere({ option: 'an', x }); }
    else if (q.typ === 'preis') for (let p = 0; p <= q.n; p += 0.01) probiere({ preis: p });
    else if (q.typ === 'kampagne') ['an', 'ab'].forEach(option => { for (let p = 0; p <= q.n2; p += 0.01) probiere({ option, preis: p }); });
    else if (q.typ === 'limit') for (let l = q.stern - 40; l <= q.stern + 40; l += 0.05) probiere({ limit: l });
    else if (q.typ === 'stufe') for (let a = q.a0; a <= q.amax + 1e-9; a += 0.01) probiere({ a: Math.round(a * 100) / 100 });
    else if (q.typ === 'wahl') q.optionen.forEach((o, i) => probiere({ option: String(i) }));
    else if (q.typ === 'wert') { const E = q.eingabe, k = Math.round((E.hi - E.lo) / E.schritt);
      if (q.opt) probiere({ option: 'ab' });
      for (let i = 0; i <= k; i++) probiere({ option: 'an', v: Math.round((E.lo + i * E.schritt) * 1e6) / 1e6 }); }
    /* Menge und Preis sind stetig: Das Raster trifft das Maximum nur näherungsweise */
    if (['menge', 'vertrag', 'preis', 'kampagne'].includes(q.typ)) { n++; if (wert.bestG < best - 1e-9 || wert.bestG - best > 0.01) { fehler++; console.log('FEHLER', was, wert.bestG, best); } }
    else gleich(wert.bestG, best, was);
    if (q.typ === 'wert') { const kante = q.stern / q.eingabe.schritt, fr = kante - Math.floor(kante);
      /* Schwellen: Der beste Wert darf nicht knapp an einer Rundungskante liegen, sonst entscheidet die Rundung der Werkzeuge */
      if (['katalog', 'pauschale', 'ziel', 'kapaz'].includes(q.art) && (fr < 0.05 || fr > 0.95)) console.log('WARNUNG Rundungskante', was, q.stern);
      if (q.art === 'luecke' && Math.abs(q.stern * 10 - Math.round(q.stern * 10)) < 0.03) console.log('WARNUNG runde Lösung', was, q.stern); }
    /* Kalkulation: Sollwerte endlich, Felder eindeutig; wo ein Fragenvorrat besteht (Lehrjahr): jede Frage im Szenario verdrahtet,
       Mengen im Diagramm, und keine Menge, die als Entscheidung durchginge (gefragt wird die Lage, nicht die Entscheidung) */
    const kfehl = t => { n++; fehler++; console.log('FEHLER Kalkulation', was, t); };
    q.kalk.forEach(k => { if (!Number.isFinite(k.soll)) kfehl(`${k.id}: Sollwert ${k.soll}`); });
    if (new Set(q.kalk.map(k => k.id)).size !== q.kalk.length) kfehl('Feld doppelt');
    if (q.vorrat) { const xb = V.werte(M, q, { x: 1 }).best.x;
      if (q.kalk.length !== 2 || !q.vorrat.includes(q.kalk[0]) || q.kalk[1] !== q.kern) kfehl('nicht: eine Frage aus dem Vorrat, dann die Kernfrage');
      /* Jede Frage des Vorrats muss eine andere Antwort haben als die Kernfrage, sonst fragt das Quartal zweimal dasselbe */
      q.vorrat.forEach(k => { n++; if (k.einheit === q.kern.einheit && Math.abs(k.soll - q.kern.soll) <= k.tol + q.kern.tol) kfehl(`${k.id}: ${k.soll.toFixed(2)} fast gleich der Kernfrage ${q.kern.soll.toFixed(2)}`); });
      [...q.vorrat, q.kern].forEach(k => { n++;
        if (!k.tipp || !k.weg) kfehl(`${k.id}: Tipp oder Rechenweg fehlt`);
        if (!(k.stelle >= 0 && k.stelle <= M.cap)) kfehl(`${k.id}: Marke bei ${k.stelle} liegt nicht im Diagramm`);
        if (!k.frage || !/\?$/.test(k.frage)) kfehl(`${k.id}: keine Frage im Szenario`);
        if (!Number.isFinite(k.soll)) kfehl(`${k.id}: Sollwert ${k.soll}`);
        if (k.einheit === 'ME' && (k.soll <= 0 || k.soll > M.cap)) kfehl(`${k.id}: ${k.soll} ME liegt nicht im Diagramm`);
        if (k.einheit === 'ME' && Math.abs(k.soll - xb) < 0.5) kfehl(`${k.id}: ${k.soll.toFixed(2)} ME liegt zu nah an der besten Menge ${xb.toFixed(2)}`); }); }
    if (laut && rv < 0.5) console.log(`${was}: bestG ${wert.bestG.toFixed(2)}` + (q.typ === 'wert' ? `, bester Wert ${wert.vBest}, Stelle ${q.stern.toFixed(4)}, mäßig (${q.mies}): ${V.werte(M, q, { v: q.mies, option: 'an' }).G.toFixed(2)}` : '')
      + (q.kalk.length ? ` | Kalkulation: ${q.kalk.map(k => k.soll.toFixed(3)).join('; ')}` : ''));
  }));
})));
/* Unabhängigkeit: Lage, Sollwerte, Kurse und bester Gewinn eines Kapitels dürfen sich nicht ändern, wenn ein anderer Teil wechselt */
const bild = (M, kap) => JSON.stringify(V.quartale(kap.key, M).map(q => [q, V.werte(M, q, { x: 1, preis: 1, option: 'an', limit: 0, a: 0, v: 1 }).bestG]));
let kombi = 0;
[0.1, 0.9].forEach(rv => {
  const soll = {}; TEILE.forEach(teil => V.TEILE[teil].forEach((_, i) => { const M = V.modell(satz(teil, i), () => rv);
    V.KAPITEL.filter(kap => kap.zahlen === teil).forEach(kap => { soll[kap.key + i] = bild(M, kap); }); }));
  V.KOSTEN.forEach((_, k) => V.ZYKLEN.forEach((_, l) => V.MAERKTE.forEach((_, h) => {
    const M = V.modell(V.satzAus(k, l, h), () => rv), nr = { k, lz: l, hm: h }; kombi++;
    V.KAPITEL.forEach(kap => { n++; if (bild(M, kap) !== soll[kap.key + nr[kap.zahlen]]) { fehler++; console.log(`FEHLER Kombination ${k}.${l}.${h}: ${kap.key} hängt nicht nur von ${NAMEN[kap.zahlen]} ab`); } });
  })));
});
console.log(`${TEILE.map(t => `${V.TEILE[t].length} × ${NAMEN[t]}`).join(', ')}; ${kombi / 2} Kombinationen`);
/* Regel der Kapitel mit korrektur: Prämie nach Versuch, geschafft ist das Kapitel mit richtiger Kalkulation, unabhängig von der Entscheidung */
[[1, true, 10], [2, true, 5], [3, true, 0], [1, false, 0]].forEach(([versuche, ok, soll]) => gleich(V.praemieFuer({ versuche, ok }), soll, `Prämie, Versuch ${versuche}`));
{ const kap = V.KAPITEL.find(k => k.korrektur), zeile = ok => [{ q: { kap }, w: { G: -50, bestG: 100 }, kalk: [{ ok: true }, { ok }] }];
  gleich(+V.gemeistert(zeile(true)), 1, 'geschafft trotz schlechter Entscheidung'); gleich(+V.gemeistert(zeile(false)), 0, 'nicht geschafft mit offenem Wert'); }
console.log(`${n} Prüfungen, ${fehler} Fehler`);
if (fehler) Deno.exit(1);
