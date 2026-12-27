/* Prüft das Formelblatt ohne Browser: deno run --allow-read planspiele/nachspielzeit-gemeinsam/pruefe_formelblatt.js
   Jede Folge aus bis zu fünf Umstellungen (sieben, wo ausgeklammert wird, ab der sechsten ohne die ganz langen Gleichungen) muss mit echten Werten eine wahre Gleichung bleiben, und jede Größe muss sich freistellen lassen. */
const F = new Function('module', Deno.readTextFileSync(new URL('./formelblatt.js', import.meta.url)) + '\nreturn module.exports;')({}), nah = (a, b) => Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
const WERTE = { annuitaet: [[300000, 1.05, 15], [60000, 1.0425, 9]].map(([K0, q, n]) => ({ K0, q, n, A: K0 * q ** n * (q - 1) / (q ** n - 1) })), laufzeit: [[13900, 1.05, 15], [2000, 1.0425, 7.3]].map(([T1, q, n]) => ({ T1, q, n, A: T1 * q ** n })),
  endwertNach: [[12000, 1.04, 10], [2500, 1.0325, 7.4]].map(([r, q, n]) => ({ r, q, n, Rn: r * (q ** n - 1) / (q - 1) })), endwertVor: [[12000, 1.04, 10], [2500, 1.0325, 7.4]].map(([r, q, n]) => ({ r, q, n, Rv: r * q * (q ** n - 1) / (q - 1) })),
  barwertNach: [[12000, 1.04, 10], [2500, 1.0325, 7.4]].map(([r, q, n]) => ({ r, q, n, R0: r * (q ** n - 1) / (q ** n * (q - 1)) })), barwertVor: [[12000, 1.04, 10], [2500, 1.0325, 7.4]].map(([r, q, n]) => ({ r, q, n, Rq: r * q * (q ** n - 1) / (q ** n * (q - 1)) })),
  ...Object.fromEntries([['aufNach', 1, 0], ['aufVor', 1, 1], ['abNach', -1, 0], ['abVor', -1, 1]].map(([k, z, v]) => [k, [[150000, 8000, 1.04, 10], [80000, 1500, 1.0325, 7.4]].map(([K0, r, q, n]) => ({ K0, r, q, n, [v ? 'Ev' : 'En']: K0 * q ** n + z * r * (v ? q : 1) * (q ** n - 1) / (q - 1) }))])),
  restschuld: [[300000, 28902.69, 1.05, 10], [60000, 8000, 1.0425, 4]].map(([K0, A, q, n]) => ({ K0, A, q, n, RK: K0 * q ** n - A * (q ** n - 1) / (q - 1) })),
  zinseszins: [3000, 1.03, 6, 140276, 1.0425, 13].reduce((L, _, i, W) => i % 3 ? L : [...L, { K0: W[i], q: W[i + 1], n: W[i + 2], Kn: W[i] * W[i + 1] ** W[i + 2] }], []) };
/* Werte unter −300 sind Logarithmen von fast null, dort bleibt nur der Rundungsfehler übrig */
let fehler = 0; for (const [name, f] of Object.entries(F.FORMELN)) {
  /* Ebene für Ebene, jede Gleichung nur einmal: 7 Schritte, wo nach n mit Ausklammern umgestellt wird, sonst 5 (tiefer bleibt dort nur Rundungsrauschen) */
  const bis = f.schritte.some(s => s[0] === 'aufloesen') ? 7 : 5; let n = 0, ebene = [f.start]; const kurz = {}, da = new Set([JSON.stringify(f.start)]);
  for (let tief = 0; ebene.length; tief++) {
    const neu = []; for (const G of ebene) {
      n++; for (const W of WERTE[name]) { const [a, b] = G.map(t => F.wert(t, W)); if (isFinite(a) && isFinite(b) && !(a < -300 && b < -300) && !nah(a, b)) { fehler++; console.log('FEHLER', JSON.stringify(G), a, b); } const z = F.frei(G); if (z && !nah(F.wert(z[1], W), W[z[0]])) { fehler++; console.log('FEHLER frei', JSON.stringify(z)); } if (z) kurz[z[0]] ??= tief; }
      if (tief < bis) f.schritte.forEach(s => { const H = F.tu(G, s), t = H && JSON.stringify(H); if (H && !da.has(t) && (tief < 5 || t.length < 330)) { da.add(t); neu.push(H); } });
    }
    ebene = neu;
  }
  for (const v of f.loesbar || f.groessen) if (kurz[v] == null) { fehler++; console.log('FEHLER', v, 'lässt sich nicht freistellen'); } console.log(name + ':', n, 'Gleichungen, kürzeste Wege', JSON.stringify(kurz));
}
/* Der Weg nach n, wie an der Tafel */
for (const name of ['barwertNach', 'barwertVor', 'aufNach', 'aufVor', 'abNach', 'abVor']) { const f = F.FORMELN[name], art = a => f.schritte.find(s => s[0] === a), i = f.schritte.findIndex(s => s[0] === 'mal'); let G = f.start; for (const s of [f.schritte[i], ...(name.startsWith('bar') ? [f.schritte[i + 1]] : []), 'aufloesen', 'sortieren', 'ausklammern', 'klammer', 'log'].map(s => typeof s === 'string' ? art(s) : s)) { const H = F.tu(G, s); if (!H) { fehler++; console.log('FEHLER', name, 'Schritt geht nicht', s[0], JSON.stringify(G)); break; } G = H; } if (F.frei(G)?.[0] !== 'n') { fehler++; console.log('FEHLER', name, 'nicht nach n', JSON.stringify(G)); } }
console.log(fehler, 'Fehler'); if (fehler) Deno.exit(1);
