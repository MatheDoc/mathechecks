/* Vorlage für Abschnitt 4 des Skills spiel-pruefen: Balancing eines Kapitels über alle Zahlensätze, hier Velotec, Kapitel Lehrjahr.
   Das Beispiel rechnet mit der alten Fassung, die nur noch in der Git-Historie liegt. Zum Ausführen zuerst: git show ed3a3922:planspiele/velotec/index.html > <ordner>/velotec-alt.html
   Aufruf aus dem Repo-Wurzelverzeichnis: deno run --allow-read .claude/skills/spiel-pruefen/scripts/beispiel_balance_velotec.js <ordner>/velotec-alt.html
   Kapitel auf dem Baustein messen dasselbe in ihrer pruefe_logik.js („Punkte ohne Verständnis“), etwa planspiele/velotec-2/rohstoffpoker/.
   Je Entscheidung: beste Menge, Meisterungsfenster, Ergebnis naheliegender Strategien ohne Rechnung (gemeistert ja/nein, Gewinn), Toleranzen der Kalkulation. */
const html = await Deno.readTextFile(Deno.args[0]);
const js = html.slice(html.indexOf("'use strict';"), html.lastIndexOf('</script>'));
const V = new Function('module', js + '\nreturn module.exports;')({ exports: {} });
const r2 = v => v.toFixed(2).padStart(7);
const ok = (w) => w.bestG - w.G <= Math.max(2, Math.abs(w.bestG) * 0.02);
console.log('Satz Q | Preis | beste x | bestG | Fenster gemeistert (ME) | ganze Zahl? | Kap/2 | Kap | x=0 | Falle');
const alle = [[], [], []];
V.KOSTEN.forEach((_, si) => {
  const M = V.modell(V.satzAus(si, 0, 0), () => 0.5), qs = V.quartale('lehrjahr', M);
  qs.forEach((q, qi) => {
    const b = V.werte(M, q, { x: 1 }), xb = b.best.x; alle[qi].push(xb);
    let lo = null, hi = null;
    for (let x = 0; x <= M.cap + 1e-9; x += 0.01) if (ok(V.werte(M, q, { x }))) { if (lo == null) lo = x; hi = x; }
    const t = x => { const w = V.werte(M, q, { x }); return (ok(w) ? 'ja ' : 'nein') + ' ' + r2(w.G); };
    // Fallen: Q1 Schnittpunkt (Gewinnschwelle), Q2 erster Schnittpunkt E'=K', Q3 Minimum von k (Betriebsoptimum)
    const falle = qi === 0 ? V.loese(-M.a, M.b, q.p - M.c, -M.d).filter(x => x > 0)[0] : qi === 1 ? V.loese(0, 3 * M.a, -2 * M.b, M.c - q.p)[0] : M.xBO;
    console.log(si, qi + 1, '|', q.p, '|', r2(xb), '|', r2(b.bestG), '|', r2(lo), 'bis', r2(hi), 'Breite', r2(hi - lo), '|', t(Math.round(xb)), '|', t(M.cap / 2), '|', t(M.cap), '|', t(0), '|', r2(falle), t(falle),
      qi === 2 ? `| BM ${r2(M.BM)} BO ${r2(M.BO)} Stillstand ${-q.fix}` : '', '| Kalk:', q.kalk.map(k => `${k.label} ${r2(k.soll)} ±${k.tol}`).join('; '));
  });
});
alle.forEach((a, i) => console.log(`Q${i + 1}: beste Menge von ${Math.min(...a).toFixed(2)} bis ${Math.max(...a).toFixed(2)}`));
console.log('Abstand beste Menge Q1 zu Q2 je Satz:', V.KOSTEN.map((_, i) => Math.abs(alle[0][i] - alle[1][i]).toFixed(2)).join(' '), '| Q2 zu Q3:', V.KOSTEN.map((_, i) => Math.abs(alle[1][i] - alle[2][i]).toFixed(2)).join(' '));
