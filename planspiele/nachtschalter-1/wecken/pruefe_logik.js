/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write pruefe_logik.js [zahlen.json]. Mit Dateinamen schreibt es Sollwerte für pruefe_logik.py. */
import { pruefe } from '../../nachtschalter-gemeinsam/pruefe.js';
pruefe(import.meta.url, { rund: [Math.round, Math.round], basis: [{ Phisto: s => s.lin }, { 'dem alten Wecker': s => s.N, Phisto: s => s.mittel }],
  eigen(s, F, ok, wo) { /* Jahr für Jahr nachgespielt */ let k = s.K0, j = 0; while (k < s.Z) { k *= s.q; j++; } ok(j === s.N, wo + ' N'); k = s.K0; j = 0; while (k < s.Z) { k *= j < s.m ? s.q : s.q2; j++; } ok(j === s.N2, wo + ' N2'); ok(s.zins === 'steigt' ? s.N2 < s.N : s.N2 > s.N, wo + ' Richtung'); },
  felder: ['K0', 'p', 'Z', 'N', 'm', 'p2', 'N2', 's0', 'buch', 'wahl', 'Km'] });
