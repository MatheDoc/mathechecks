/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write pruefe_logik.js [zahlen.json]. Mit Dateinamen schreibt es Sollwerte für pruefe_logik.py. */
import { pruefe } from '../../nachtschalter-gemeinsam/pruefe.js';
const r2 = v => Math.round(v * 100) / 100;
pruefe(import.meta.url, { rund: [r2, r2], basis: [{ Phisto: s => s.rat, 'den Zinsen': s => s.K0 * (s.q - 1) }, { Phisto: s => s.rat2, 'gleichmäßiger Tilgung': s => s.K0 - s.k * s.K0 / s.n }],
  eigen(s, F, ok, wo) { ok(Math.abs(s.E - (s.K0 * s.q ** s.k - s.A * (s.q ** s.k - 1) / (s.q - 1))) < 1, wo + ' Restschuldformel ' + s.E); for (const c of s.M.Z) ok(!c.art === (c.z === c.w[0] && c.t === c.w[1]) && Math.abs(c.z - c.a * s.M.p / 100) > (c.art ? 5 : 0) - (c.art === 'mehr' ? 0 : 0) || !c.art, wo + ' Zeile'); },
  felder: ['K0', 'n', 'p', 'A', 'k', 'Zk', 'Tk', 'a1', 'M', 'lesbar'] });
