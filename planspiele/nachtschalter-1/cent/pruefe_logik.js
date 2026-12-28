/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write pruefe_logik.js [zahlen.json]. Mit Dateinamen schreibt es Sollwerte für pruefe_logik.py. */
import { pruefe } from '../../nachtschalter-gemeinsam/pruefe.js';
const r2 = v => Math.round(v * 100) / 100;
pruefe(import.meta.url, { rund: [r2, r2], basis: [{ Phisto: s => s.rat, 'der Restschuld': s => s.R }, { Phisto: s => s.rat2, 'der alten Annuität': s => s.A }],
  eigen(s, F, ok, wo) { ok(s.w < s.m && s.l === s.w - s.j && s.l >= 3, wo + ' Zeiten'); ok(F.every((f, i) => !!f.zwei === i > 3), wo + ' Aufteilung'); }, felder: ['p', 'A', 'R', 'm', 'w', 'v', 'S', 'j', 'l', 'F', 'p2', 'Av', 'L', 'letzte'] });
