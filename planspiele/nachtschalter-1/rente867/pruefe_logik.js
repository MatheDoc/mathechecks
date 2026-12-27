/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write pruefe_logik.js [zahlen.json]. Mit Dateinamen schreibt es Sollwerte für pruefe_logik.py. */
import { pruefe } from '../../nachtschalter-gemeinsam/pruefe.js';
const r2 = v => Math.round(v * 100) / 100;
pruefe(import.meta.url, { rund: [r2, r2], basis: [{ Phisto: s => s.G / s.n, 'der Einzahlung': s => s.S }, { Phisto: s => s.m * s.P, 'dem Topf': s => s.K }],
  eigen(s, F, ok, wo) { ok(s.T > s.K && s.k + s.m === s.n, wo + ' Verlauf'); }, felder: ['S', 'p', 'n0', 'G', 'n', 'rc', 'k', 'm', 'K', 'P', 'Z', 'W', 'vor'] });
