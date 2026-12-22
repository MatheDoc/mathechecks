/* Prüft die Spiellogik ohne Browser: deno run --allow-read --allow-write docs/prototypen/bude-abendshow/pruefe_logik.js [zahlen.json]
   Mit Dateinamen schreibt es Rohdaten und Sollwerte; pruefe_logik.py rechnet sie unabhängig nach. */
const src = Deno.readTextFileSync(new URL('./logik.js', import.meta.url)), module = { exports: {} };
new Function('module', src)(module);
const P = module.exports, JE = 60, fehler = [], roh = [], ids = {}, aus = {}, faelle = {}, bereich = {}; let n = 0;
const S = { 'nichts bestellen': 0, 'auf Erwartungswert auffüllen': 0, 'Erwartungswert plus zwei σ': 0, 'Wette: 0 €': 0, 'Wette: 100 €': 0, 'Wette: 1 000 €': 0, 'Wette: Zahlen von Freitag': 0 };
const ok = (b, t) => { if (!b && fehler.push(t) && fehler.length < 25) console.log('FEHLER', t); };
const textOk = (t, wo) => ok(!/undefined|NaN|null|Infinity|\+-|--|\b1 (Bären|Herzen|Kartons)\b/.test(t), wo + ': ' + t);
for (const m of P.PREISE) for (const l of P.alleLagen()) for (let i = 0; i < JE; i++) {
  const s = P.ziehe(m.key, l.lage, l.ereignis, l.umschlag, 1000 * i + 17), { v, v2 } = s, wo = [m.key, l.lage, l.ereignis, l.umschlag, i].join('/'); n++;
  /* beste Bestellung durch Durchprobieren */
  let x = 0; while (v.bis(s.lager + x * s.karton) < s.level) x++;
  ok(x === s.soll && P.werteBestellung(s, x).stufe === 'gut', wo + ' beste Bestellung'); ok((l.lage === 'B') === (x === 0), wo + ' Lage');
  if (x) ok(P.werteBestellung(s, x - 1).stufe === 'daneben', wo + ' zu wenig'); ok(P.werteBestellung(s, x + 1).stufe === 'brauchbar' && P.werteBestellung(s, x + 3).stufe === 'daneben', wo + ' zu viel');
  const F = P.fragen(s); ok(F.length === 8 && F.reduce((a, q) => a + q.wert, 0) === 550, wo + ' Zahl der Fragen');
  /* Rechnerausfall: genau eine Frage, mit den auf 0,1 % gerundeten Säulen lösbar, auch auf ganze Prozent gerundet */
  const au = F.filter(q => q.ausfall), r1 = x => Math.round(1000 * x) / 10, art = au[0].id + '-' + au[0].ausfall; ok(au.length === 1, wo + ' Ausfall'); aus[art] = (aus[art] || 0) + 1;
  if (au[0].id === 'ansage') { let t = r1(v.bis(s.b)) - r1(v.bis(s.a - 1)); if (au[0].ausfall === 'einzeln') { t = 0; for (let k = s.a; k <= s.b; k++) t += r1(v.genau(k)); ok(s.b - s.a <= 5, wo + ' zu viele Säulen'); }
    ok(P.stimmt(au[0], t) && P.stimmt(au[0], Math.round(t)), wo + ' ablesen ' + t); au[0].bekannt.slice(0, 3).forEach(b => ok(!P.stimmt(au[0], b.wert), wo + ' Toleranz zu groß')); }
  else ok(r1(v2.bis(s.k2)) >= 100 * s.level && r1(v2.bis(s.k2 - 1)) < 100 * s.level, wo + ' Schwelle ablesen');
  for (const q of F) { ids[q.id] = (ids[q.id] || 0) + 1; ok(P.stimmt(q, q.soll) && (q.einheit !== '%' || P.stimmt(q, Math.round(q.soll))), wo + ' ' + q.id + ' Sollwert ' + q.soll);
    if (q.einheit === '%') ok(q.soll > 1.5 && q.soll <= 100, wo + ' ' + q.id + ' Prozent ' + q.soll);
    ['frage', 'tipp', 'weg', 'merke'].forEach(k => textOk(q[k], wo + ' ' + q.id + ' ' + k)); q.bekannt.forEach(b => textOk(P.rueckmeldung(q, b.wert), wo + ' ' + q.id)); textOk(P.rueckmeldung(q, q.soll * 1.5 + 9), wo); }
  for (const y of [0, x, x + 1, x + 2, x + 5, Math.max(0, x - 1)]) for (const h of [0, 1, s.lager, s.k1, s.k1 + 1, s.k1 + 4, s.n]) Object.values(P.berichtBestellung(s, P.werteBestellung(s, y), h)).forEach(t => textOk(String(t), wo + ' Bericht'));
  for (const L of [0, s.fair, s.alt, s.mehr, 100, s.pU, s.pU + 1, 100 * s.P / (1 - s.P), 5000]) for (const h of [1, s.g - 1, s.g]) Object.values(P.berichtWette(s, P.werteWette(s, L), h)).forEach(t => textOk(String(t), wo + ' Wette'));
  /* fairer Betrag: Erwartungswert 0, auch mit gerundeter Wahrscheinlichkeit getroffen */
  ok(Math.abs(s.P * s.fair - (1 - s.P) * 100) < 1e-9 && (s.ew > 0) === (l.umschlag === 'ueber'), wo + ' fair'); const r = Math.round(100 * s.P) / 100;
  for (const L of [Math.round(s.fair), Math.round(100 * (1 - r) / r)]) ok(P.werteWette(s, L).stufe === 'gut', wo + ' gerundeter Betrag ' + L);
  for (const L of [s.alt, s.mehr, 100]) ok(P.werteWette(s, Math.round(L)).stufe !== 'gut', wo + ' Falle ' + L);
  const e = P.erlebe(s); ok(e.folge1.length === s.n && e.folge2.length === s.n2, wo + ' Abend');
  ok(Math.sign(s.h100.summe) === Math.sign(s.ew) && s.h100.g + s.h100.v === 100, wo + ' 100 Wetten ' + [s.h100.summe, s.ew]);
  const ord = z => P.STUFEN[P.werteBestellung(s, Math.max(0, Math.ceil((z - s.lager) / s.karton - 1e-9))).stufe], wet = L => P.STUFEN[P.werteWette(s, L).stufe];
  [P.STUFEN[P.werteBestellung(s, 0).stufe], ord(v.mu), ord(Math.ceil(v.mu + 2 * v.sd)), wet(0), wet(100), wet(1000), wet(Math.round(s.alt))].forEach((p, j) => S[Object.keys(S)[j]] += p);
  (faelle[m.key] = faelle[m.key] || new Set()).add([s.n, s.level, s.lager, s.n2, s.g].join()); (bereich[m.key] = bereich[m.key] || []).push(s.k1);
  roh.push({ n: s.n, hit: s.hit, level: s.level, lager: s.lager, karton: s.karton, soll: s.soll, k1: s.k1, n2: s.n2, hit2: s.hit2, k2: s.k2, g: s.g, P: s.P, fair: s.fair, pU: s.pU, ew: s.ew, summe: s.h100.summe, a: s.a, b: s.b, k0: s.k0, erste: s.erste, voll: s.voll, stueck: s.stueck, kosten: s.kosten, gut: s.gut, lage: s.lage, fragen: F.map(q => [q.id, q.soll]) });
}
/* Zufall der Abende: eine Partie, 10 000 Startwerte. Mittelwert und Anteil „Vorrat reicht“ müssen zur Verteilung passen (vier Standardfehler) */
for (const m of P.PREISE) { const s = P.ziehe(m.key, 'A', 'feld', 'ueber', 17), N = 10000, sum = L => L.filter(Boolean).length; let a = 0, b = 0, c = 0;
  for (let i = 1; i <= N; i++) { const e = P.erlebe({ ...s, seed: i * 7919 }), h = sum(e.folge1); a += h; b += sum(e.folge2); c += h <= s.k1; }
  const q = s.v.bis(s.k1); ok(Math.abs(a / N - s.v.mu) < 0.04 * s.v.sd && Math.abs(b / N - s.v2.mu) < 0.04 * s.v2.sd && Math.abs(c / N - q) < 0.04 * Math.sqrt(q * (1 - q)), m.key + ' Zufall der Abende ' + [a / N, s.v.mu, b / N, s.v2.mu, c / N, q]); }
ok(P.parse('13,7 %') === 13.7 && P.parse('abc') === null && P.parse('') === null, 'Eingabe lesen'); ok(P.rechne('100*(1-0,549)/0,549') > 82.1 && P.rechne('2/12') === 2 / 12 && P.rechne('2+') === null, 'Rechner');
console.log(n, 'Partien,', fehler.length, 'Fehler'); console.log('Fragen', JSON.stringify(ids), 'Rechnerausfall', JSON.stringify(aus));
for (const k in bereich) console.log(k, 'kleinste sichere Menge', Math.min(...bereich[k]), 'bis', Math.max(...bereich[k]) + ',', faelle[k].size, 'verschiedene Zahlensätze von', n / 3);
console.log('Punkte im Mittel ohne Rechnung (von 100):', Object.entries(S).map(([k, v]) => `${k} ${Math.round(v / n)}`).join(', '));
if (Deno.args[0]) Deno.writeTextFileSync(Deno.args[0], JSON.stringify(roh));
if (fehler.length) Deno.exit(1);
