/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write pruefe_logik.js [zahlen.json]. Mit Dateinamen schreibt es Sollwerte für pruefe_logik.py. */
import { pruefe } from '../../nachtschalter-gemeinsam/pruefe.js';
const r2 = v => Math.round(v * 100) / 100;
pruefe(import.meta.url, { rund: [r2, r2], basis: [{ Phisto: s => (s.G - s.Z) / s.n, 'den Zinsen': s => s.G * (s.q - 1) }, { Phisto: s => s.A, 'der Jahresrente mal 30': s => 30 * s.P }],
  eigen(s, F, ok, wo) { const V = P(s); ok(Math.abs(V - s.Z) < .05, wo + ' Rest'); function P(s) { let k = s.G; for (let j = 0; j < s.n; j++) k = k * s.q - s.r; return k; } }, felder: ['G', 'p', 'n', 'Z', 'm', 'E', 'Y', 'P', 'N', 'A', 'M', 'ewig'] });
