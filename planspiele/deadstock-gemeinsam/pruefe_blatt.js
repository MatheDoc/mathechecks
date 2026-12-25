/* Prüft das Baum- und Tafelblatt ohne Browser: deno run --allow-read planspiele/deadstock-gemeinsam/pruefe_blatt.js
   Aus zufälligen Zahlen wird eine Auswahl eingetragen: Alles Ergänzte muss stimmen, und kein Wert darf erscheinen, der eine Division braucht. */
const hier = new URL('.', import.meta.url), { Kern, Blatt } = new Function([new URL('../kapitel-baustein/kern.js', hier), new URL('blatt.js', hier)].map(u => Deno.readTextFileSync(u)).join('\n') + '\nreturn { Kern, Blatt };')();
const z = Kern.zufall(5); let n = 0, falsch = 0; const ok = (b, t) => { n++; if (!b) { falsch++; if (falsch < 20) console.log('FEHLER', t); } }, nah = (a, b) => Math.abs(a - b) < 1e-6;
for (let i = 0; i < 20000; i++) {
  const p = z.aus(1, 99) / 100, q = z.aus(1, 99) / 100, r = z.aus(1, 99) / 100, a = p * q, b = (1 - p) * r;
  const B = { p0: p, p1: 1 - p, q00: q, q01: 1 - q, q10: r, q11: 1 - r, e00: a, e01: p * (1 - q), e10: b, e11: (1 - p) * (1 - r), s0: a + b, s1: 1 - a - b }, ein = Object.fromEntries(Blatt.FELDER.baum.filter(() => z.r() < .5).map(k => [k, B[k]]));
  const L = Blatt.loese('baum', ein); ok(!L.fehler, 'Baum meldet Fehler'); Object.entries(L.w).forEach(([k, v]) => ok(nah(v, B[k]), `Baum ${k}: ${v} statt ${B[k]}`));
  const T = { t00: a, t01: b, t02: a + b, t10: p - a, t11: 1 - p - b, t12: 1 - a - b, t20: p, t21: 1 - p, t22: 1 }, f = z.einer([1, 200, 500]), eT = Object.fromEntries(Blatt.FELDER.tafel.filter(() => z.r() < .45).map(k => [k, T[k] * f]));
  const M = Blatt.loese('tafel', eT); ok(!M.fehler, 'Tafel meldet Fehler'); Object.entries(M.w).forEach(([k, v]) => ok(nah(v / f, T[k]), `Tafel ${k}`));
}
const w = (art, ein) => Blatt.loese(art, ein);
ok(w('baum', { p0: .08, q00: .95, q10: .15 }).w.s0 !== undefined && nah(w('baum', { p0: .08, q00: .95, q10: .15 }).w.s0, .214), 'Randsumme'); ok(!('q00' in w('baum', { p0: .08 }).w), 'zu viel ergänzt'); ok(w('tafel', { t00: .076, t20: .08 }).w.t10 != null, 'Tafel ergänzt Differenz');
ok(w('baum', { p0: .5, p1: .6 }).fehler && w('baum', { p0: 8 }).fehler && w('tafel', { t00: 5, t01: 5, t02: 11 }).fehler && w('tafel', { t00: 5, t20: 3 }).fehler, 'Widerspruch nicht gemeldet');
ok(nah(w('quellen', { p0: .5, p1: .3, q00: .004, q10: .005, q20: .1 }).w.s0, .0235), 'drei Quellen'); ok(nah(Blatt.lies('8 %'), .08) && nah(Blatt.lies('1-0,85'), .15) && Blatt.lies('') === null && Blatt.lies('a') === null, 'Lesen');
console.log(n, 'Prüfungen,', falsch, 'Fehler'); if (falsch) Deno.exit(1);
