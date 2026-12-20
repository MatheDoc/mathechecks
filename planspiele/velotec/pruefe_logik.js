/* Prüft die Spiellogik von „Velotec führen“: Für jeden Zahlensatz und jedes Quartal muss werte(...).bestG mit dem
   Durchprobieren aller zulässigen Eingaben übereinstimmen. Aufruf aus dem Repo-Wurzelverzeichnis:
     deno run --allow-read planspiele/velotec/pruefe_logik.js        (mit -v: Kennzahlen je Quartal)
   Liest das Skript aus index.html; die Oberfläche läuft dabei nicht (kein document). */
const html = await Deno.readTextFile(new URL('./index.html', import.meta.url));
const js = html.slice(html.indexOf("'use strict';"), html.lastIndexOf('</script>'));
const V = new Function('module', js + '\nreturn module.exports;')({ exports: {} });
const laut = Deno.args.includes('-v');
let fehler = 0, n = 0;
const gleich = (a, b, was) => { n++; if (Math.abs(a - b) > 1e-6) { fehler++; console.log('FEHLER', was, 'werte:', a, 'Durchprobieren:', b); } };
V.SAETZE.forEach((satz, si) => [0.1, 0.9].forEach(rv => {
  const M = V.modell(satz, () => rv);
  V.KAPITEL.forEach(kap => V.quartale(kap.key, M).forEach((q, qi) => {
    const was = `Satz ${si}, ${kap.key} ${qi + 1} (${q.typ}${q.art ? ' ' + q.art : ''})`;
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
    if (laut && rv < 0.5) console.log(`${was}: bestG ${wert.bestG.toFixed(2)}` + (q.typ === 'wert' ? `, bester Wert ${wert.vBest}, Stelle ${q.stern.toFixed(4)}, mäßig (${q.mies}): ${V.werte(M, q, { v: q.mies, option: 'an' }).G.toFixed(2)}` : '')
      + (q.kalk.length ? ` | Kalkulation: ${q.kalk.map(k => k.soll.toFixed(3)).join('; ')}` : ''));
  }));
}));
console.log(`${n} Prüfungen, ${fehler} Fehler`);
if (fehler) Deno.exit(1);
