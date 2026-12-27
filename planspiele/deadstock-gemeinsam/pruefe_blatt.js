/* Prüft das Baum- und Tafelblatt ohne Browser: deno run --allow-read planspiele/deadstock-gemeinsam/pruefe_blatt.js
   Ergänzend: Aus zufälligen Zahlen wird eine Auswahl eingetragen. Alles Ergänzte muss stimmen, und kein Wert darf erscheinen, der eine Division braucht.
   Streng: Es darf nie ein Wert dazukommen. Richtige Einträge, auch auf drei Stellen gerundet, geben keine Meldung, ein verfälschter gibt eine. */
const hier = new URL('.', import.meta.url), { Kern, Blatt } = new Function([new URL('../kapitel-baustein/kern.js', hier), new URL('blatt.js', hier)].map(u => Deno.readTextFileSync(u)).join('\n') + '\nreturn { Kern, Blatt };')();
const z = Kern.zufall(5); let n = 0, falsch = 0; const ok = (b, t) => { n++; if (!b) { falsch++; if (falsch < 20) console.log('FEHLER', t); } }, nah = (a, b, e = 1e-6) => Math.abs(a - b) < e, P = () => z.aus(1, 99) / 100;
const { zwei, paar } = Blatt, BAUM = { aeste: zwei(paar('F'), paar('A')), summen: paar('A') }, QUELLEN = { aeste: zwei(['Nord', 'Hafen', 'Rico'], paar('E')), summen: paar('E') }, TAFEL = { spalten: paar('F'), zeilen: paar('A') };
/* Formen des Online-Shops: drei Enden (Zoll), drei Stufen mit frühem Ende (Absender) */
const [Z, nZ] = paar('Z'), zurueck = () => [{ n: 'Z', aeste: [{ n: 'G' }, { n: 'nG' }] }, { n: 'nZ' }];
const FORMEN = { baum: BAUM, quellen: QUELLEN, zoll: { aeste: [{ n: Z, aeste: paar('B').map(x => ({ n: x })) }, { n: nZ }] }, absender: { aeste: ['R', 'K', 'V'].map(x => ({ n: x, aeste: zurueck() })), summen: ['G', 'nG', 'nZ'] } };
/* unabhängig vom Blatt: alle Werte eines zufälligen Baums */
function werte(form) {
  const W = {}, je = {}, geh = (A, weg, p) => { let rest = 1; A.forEach((a, i) => { const q = i === A.length - 1 ? rest : rest * P(); rest -= q; W['a' + weg + i] = q; if (a.aeste) geh(a.aeste, weg + i, p * q); else { W['e' + weg + i] = p * q; je[a.n] = (je[a.n] || 0) + p * q; } }); };
  geh(form.aeste, '', 1); (form.summen || []).forEach((s, j) => { W['s' + j] = je[s]; }); return W;
}
const ANZAHL = { baum: 6, quellen: 9, zoll: 4, absender: 15 };
for (const [name, form] of Object.entries(FORMEN)) {
  const streng = { ...form, streng: true }; ok(Blatt.felder(form).length === ANZAHL[name], name + ': Zahl der Äste ' + Blatt.felder(form).length);
  for (let i = 0; i < 8000; i++) {
    const W = werte(form), teil = (f, q) => Object.fromEntries(Blatt.felder(f).filter(() => z.r() < q).map(k => [k, W[k]]));
    const L = Blatt.loese(form, teil(form, .5)); ok(!L.fehler, name + ' meldet Fehler'); Object.entries(L.w).forEach(([k, v]) => ok(nah(v, W[k]), `${name} ${k}: ${v} statt ${W[k]}`));
    const ein = teil(streng, z.r()), S = Blatt.loese(streng, ein); ok(!S.fehler, `${name} streng meldet Fehler: ${S.fehler}`); ok(JSON.stringify(S.w) === JSON.stringify(ein), name + ' streng ergänzt');
    /* alles eingetragen, ein Pfadende verfälscht */
    const alle = Object.fromEntries(Blatt.felder(streng).map(k => [k, W[k]])), e = z.einer(Blatt.felder(streng).filter(k => k[0] !== 'a')); alle[e] = alle[e] > .5 ? alle[e] - .01 : alle[e] + .01; ok(Blatt.loese(streng, alle).fehler, name + ' streng übersieht ' + e);
  }
}
for (let i = 0; i < 20000; i++) {
  const p = P(), q = P(), r = P(), a = p * q, b = (1 - p) * r, T = { t00: a, t01: b, t02: a + b, t10: p - a, t11: 1 - p - b, t12: 1 - a - b, t20: p, t21: 1 - p, t22: 1 }, f = z.einer([1, 200, 500]), M = Blatt.loese(TAFEL, Object.fromEntries(Blatt.felder(TAFEL).filter(() => z.r() < .45).map(k => [k, T[k] * f])));
  ok(!M.fehler, 'Tafel meldet Fehler'); Object.entries(M.w).forEach(([k, v]) => ok(nah(v / f, T[k]), `Tafel ${k}`));
}
const w = Blatt.loese, S = { ...FORMEN.zoll, streng: true };
ok(nah(w(BAUM, { a0: .08, a00: .95, a10: .15 }).w.s0, .214), 'Randsumme'); ok(!('a00' in w(BAUM, { a0: .08 }).w), 'zu viel ergänzt'); ok(w(TAFEL, { t00: .076, t20: .08 }).w.t10 != null, 'Tafel ergänzt Differenz');
ok(w(BAUM, { a0: .5, a1: .6 }).fehler && w(BAUM, { a0: 8 }).fehler && w(TAFEL, { t00: 5, t01: 5, t02: 11 }).fehler && w(TAFEL, { t00: 5, t20: 3 }).fehler, 'Widerspruch nicht gemeldet');
ok(nah(w(QUELLEN, { a0: .5, a1: .3, a00: .004, a10: .005, a20: .1 }).w.s0, .0235), 'drei Quellen'); ok(nah(Blatt.lies('8 %'), .08) && nah(Blatt.lies('1-0,85'), .15) && nah(Blatt.lies('0,14/0,7'), .2) && Blatt.lies('') === null && Blatt.lies('a') === null, 'Lesen');
/* Zoll: Beispielpartie, gerundete Einträge, die drei Widersprüche. Fehlt ein Ast, gibt es keine Meldung. */
ok(!w(S, { a0: .7, a1: .3, a00: .2, a01: .8, e00: .14, e01: .56, e1: .3 }).fehler && !w(S, { a0: .333, a1: .667, a00: .333, e00: .111 }).fehler, 'Zoll richtig'); ok(!w(S, { a0: .7, e00: .2 }).fehler, 'zu früh gemeldet');
ok(/zusammen 1/.test(w(S, { a0: .7, a1: .2 }).fehler) && /Pfadende/.test(w(S, { a0: .7, a00: .2, e00: .2 }).fehler) && /0 bis 1/.test(w(S, { a0: 70 }).fehler), 'Widersprüche streng');
console.log(n, 'Prüfungen,', falsch, 'Fehler'); if (falsch) Deno.exit(1);
