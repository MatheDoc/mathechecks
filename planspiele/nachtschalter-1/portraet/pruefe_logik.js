/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write pruefe_logik.js [zahlen.json]. Mit Dateinamen schreibt es Sollwerte für pruefe_logik.py. */
import { pruefe } from '../../nachtschalter-gemeinsam/pruefe.js';
pruefe(import.meta.url, { rund: [v => Math.round(v * 100) / 100, v => Math.round(v * 100) / 100], basis: [{ 'der Summe': s => s.W1 + s.W2, 'dem Museum': s => s.M }, { Phisto: s => s.lin, 'unserem Zinssatz': s => s.p }],
  eigen(s, F, ok, wo) { ok(s.G >= s.H, wo + ' Nachgebot'); ok(s.gebote.some(g => g.h > s.M) && s.gebote.some(g => g.h < s.M), wo + ' Gebote'); ok(s.p3 > s.p, wo + ' p3'); },
  felder: ['M', 'p', 'gebote', 'oben', 'n1', 'n2', 'W1', 'W2', 'G', 't', 'X', 'wahl'] });
