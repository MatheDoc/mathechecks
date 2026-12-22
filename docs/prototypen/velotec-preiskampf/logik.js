'use strict';
/* Preiskampf, Spiellogik ohne Oberfläche (README.md). Drei Teile:
   1. Hilfen: Zufall mit Startzahl, Zahlen schreiben und lesen, Rechner
   2. Punkte: gilt für jedes Kapitel und jedes Planspiel
   3. Kapitel: Modelle, Lagen, Zahlen ziehen, Fragen, Entscheidungen
   Gerechnet wird durchgehend in € und Stück: K(x) = a x^3 - b x^2 + c x + d. */
const Preiskampf = (() => {
  const EPS = 1e-9;

  /* ---------- 1. Hilfen ---------- */
  function zufall(seed) {
    let s = seed >>> 0;
    const r = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    return { r, einer: L => L[Math.floor(r() * L.length)], aus: (lo, hi, st = 1) => lo + st * Math.floor(r() * (Math.floor((hi - lo) / st + EPS) + 1)) };
  }
  const NB = '\u00a0';
  function zahl(x, n) {
    const d = n != null ? n : Math.abs(x - Math.round(x)) < 0.005 ? 0 : 2, [g, k] = Math.abs(x).toFixed(d).split('.');
    const null_ = Number(Math.abs(x).toFixed(d)) === 0;
    return (x < 0 && !null_ ? '−' : '') + (g.length > 3 ? g.replace(/\B(?=(\d{3})+$)/g, NB) : g) + (k ? ',' + k : '');
  }
  const eur = (x, n) => zahl(x, n) + NB + '€';
  const sgn = x => (x > 0 ? '+' : '') + eur(x, 0);
  /* Zahl im Term: bis zu sechs Nachkommastellen, Dezimalkomma und Tausendergruppen in TeX */
  function tz(x, n = 6) {
    const s = String(+Math.abs(x).toFixed(n)).includes('e') ? Math.abs(x).toFixed(n).replace(/0+$/, '') : String(+Math.abs(x).toFixed(n)), [g, k] = s.split('.');
    return (x < 0 ? '-' : '') + (g.length > 3 ? g.replace(/\B(?=(\d{3})+$)/g, '\\,') : g) + (k ? '{,}' + k : '');
  }
  function poly(teile) {
    let s = '';
    teile.forEach(([k, v]) => { if (Math.abs(k) < EPS) return; const b = Math.abs(k); s += (k < 0 ? '-' : s ? '+' : '') + (Math.abs(b - 1) < EPS && v ? '' : tz(b)) + v; });
    return s || '0';
  }
  function parse(s) {
    const u = String(s == null ? '' : s).replace(/[\s\u00a0€]/g, '').replace(/Stück/i, '').replace(/−/g, '-').replace(/^\+/, '');
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(u)) return parseFloat(u.replace(/\./g, '').replace(',', '.'));   /* 132.000 meint 132000 */
    return /^-?\d*[.,]?\d+$/.test(u) ? parseFloat(u.replace(',', '.')) : null;
  }
  /* reelle Lösungen von a x^3 + b x^2 + c x + d = 0, aufsteigend */
  function loese(a, b, c, d) {
    const f = x => ((a * x + b) * x + c) * x + d, out = [];
    if (Math.abs(a) < 1e-14) {
      if (Math.abs(b) < 1e-14) return Math.abs(c) < 1e-14 ? [] : [-d / c];
      const D = c * c - 4 * b * d; if (D < 0) return []; if (D === 0) return [-c / (2 * b)];
      return [(-c - Math.sqrt(D)) / (2 * b), (-c + Math.sqrt(D)) / (2 * b)].sort((u, v) => u - v);
    }
    const R = 1 + Math.max(Math.abs(b), Math.abs(c), Math.abs(d)) / Math.abs(a), D = 4 * b * b - 12 * a * c;
    const st = [-R, ...(D > 0 ? [(-2 * b - Math.sqrt(D)) / (6 * a), (-2 * b + Math.sqrt(D)) / (6 * a)].sort((u, v) => u - v) : []), R];
    for (let i = 0; i < st.length - 1; i++) {
      let lo = st[i], hi = st[i + 1], fl = f(lo); const fh = f(hi);
      if (Math.abs(fl) < 1e-7) { out.push(lo); continue; }
      if (Math.abs(fh) < 1e-7 || fl * fh > 0) continue;
      for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2, fm = f(m); if (fl * fm <= 0) hi = m; else { lo = m; fl = fm; } }
      out.push((lo + hi) / 2);
    }
    return out.filter((v, i) => i === 0 || Math.abs(v - out[i - 1]) > 1e-6);
  }
  /* Term ausrechnen: + - * / ^ mit Klammern, Dezimalkomma, x als Platzhalter; „2x“ heißt 2·x. null bei ungültigem Term */
  function rechne(text, x) {
    const s = String(text).replace(/[\s\u00a0]/g, '').replace(/,/g, '.').replace(/[·×]/g, '*').replace(/[:÷]/g, '/').replace(/−/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').toLowerCase();
    if (!s || /[^0-9.+\-*/()^x]/.test(s) || (/x/.test(s) && x == null)) return null;
    let i = 0;
    const basis = () => { if (s[i] === '(') { i++; const v = summe(); if (s[i] !== ')') throw 0; i++; return v; } if (s[i] === 'x') { i++; return x; }
      const m = /^\d*\.?\d+/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return parseFloat(m[0]); };
    const potenz = () => { const b = basis(); if (s[i] !== '^') return b; i++; let v = 1; if (s[i] === '-') { i++; v = -1; } return Math.pow(b, v * potenz()); };
    const vz = () => s[i] === '-' ? (i++, -vz()) : s[i] === '+' ? (i++, vz()) : potenz();
    const produkt = () => { let v = vz(); for (;;) { if (s[i] === '*') { i++; v *= vz(); } else if (s[i] === '/') { i++; v /= vz(); } else if (s[i] === '(' || s[i] === 'x') v *= potenz(); else return v; } };
    const summe = () => { let v = produkt(); while (s[i] === '+' || s[i] === '-') { const op = s[i++], w = produkt(); v = op === '+' ? v + w : v - w; } return v; };
    try { const v = summe(); return i === s.length && isFinite(v) ? v : null; } catch (e) { return null; }
  }

  /* ---------- 2. Punkte ----------
     Eine Regel für alle Kapitel: Eine Frage ist KLEIN oder GROSS wert. Mit Tipp gibt es die Hälfte, die gekaufte Lösung kostet ihren Wert.
     Eine Entscheidung bringt 100 (sehr gut), 50 (brauchbar) oder 0; Abzug gibt es dort nie. */
  const START = 500, KLEIN = 50, GROSS = 100, STUFEN = { gut: 100, brauchbar: 50, daneben: 0 };
  const punkteFrage = (wert, wie) => wie === 'allein' ? wert : wie === 'tipp' ? wert / 2 : -wert;
  const stimmt = (f, v) => v != null && Math.abs((f.betrag ? Math.abs(v) : v) - f.soll) <= f.tol;
  /* Rückmeldung auf einen falschen Wert, ohne eigenen Text je Frage: Vorzeichen, knapp daneben, oder der Wert ist im Kapitel etwas anderes (f.bekannt) */
  function rueckmeldung(f, v) {
    if (Math.abs(v + f.soll) <= f.tol) return 'Der Betrag stimmt. Prüfe das Vorzeichen.';
    const t = f.bekannt.filter(b => Math.abs(b.wert - v) <= Math.max(0.6, Math.abs(b.wert) * 0.0005) && Math.abs(b.wert - f.soll) > f.tol)[0];
    if (t) return `${zahl(v)} ist hier ${t.name}. Gefragt ist etwas anderes.`;
    if (Math.abs(v - f.soll) <= Math.abs(f.soll) * 0.02) return 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.';
    return 'Lies noch einmal, was gefragt ist, und prüfe deinen Ansatz.';
  }

  /* ---------- 3. Kapitel ---------- */
  const reihe = (lo, hi, st) => Array.from({ length: Math.round((hi - lo) / st) + 1 }, (_, i) => lo + i * st);
  /* Alle Namen sind männlich (der Kolibri, einen Kolibri); mz: Mehrzahl, mzD: Mehrzahl im Dativ (mit 300 Packeseln). a, xm (Stückzahl mit den geringsten variablen Stückkosten), bm (kurzfristige Preisuntergrenze), d: Bereiche der Zahlen */
  const MODELLE = [
    { key: 'kolibri', name: 'Kolibri', mz: 'Kolibris', mzD: 'Kolibris', art: 'Kinderanhänger', text: 'Große Stückzahlen, niedriger Preis. Steht vor jeder zweiten Kita.', a: [0.0002, 0.00025, 0.0004], xm: reihe(700, 1100, 50), bm: reihe(140, 220, 5), d: reihe(90000, 220000, 5000) },
    { key: 'streuner', name: 'Streuner', mz: 'Streuner', mzD: 'Streunern', art: 'Hundeanhänger', text: 'Mittlere Serie, treue Kundschaft. Wer einen hat, kauft wieder einen.', a: [0.0005, 0.001], xm: reihe(350, 600, 25), bm: reihe(120, 200, 5), d: reihe(30000, 90000, 2000) },
    { key: 'packesel', name: 'Packesel', mz: 'Packesel', mzD: 'Packeseln', art: 'Lastenanhänger', text: 'Wenige Stück, aufwendige Fertigung, hoher Preis. Trägt eine Waschmaschine.', a: [0.004, 0.005, 0.008], xm: reihe(125, 250, 25), bm: reihe(260, 400, 10), d: reihe(30000, 80000, 2000) },
  ];
  /* Preis gegen die beiden Preisuntergrenzen: A dazwischen, B unter beiden, C über beiden */
  const LAGEN = ['A', 'B', 'C'], EREIGNISSE = ['miete', 'material'], UMSCHLAG = ['ueber', 'unter'];

  class Kosten {
    constructor(a, b, c, d) { Object.assign(this, { a, b, c, d }); }
    K(x) { return ((this.a * x - this.b) * x + this.c) * x + this.d; }
    Kv(x) { return this.K(x) - this.d; }
    Ks(x) { return (3 * this.a * x - 2 * this.b) * x + this.c; }
    k(x) { return this.K(x) / x; }
    kv(x) { return (this.a * x - this.b) * x + this.c; }
    G(x, p) { return p * x - this.K(x); }
    get xBM() { return this.b / (2 * this.a); }
    get BM() { return this.kv(this.xBM); }
    get xBO() { return loese(2 * this.a, -this.b, 0, -this.d).filter(x => x > 0).pop(); }
    get BO() { return this.k(this.xBO); }
    /* beste ganze Stückzahl, wenn gebaut wird; null, wenn der Preis nirgends die Grenzkosten erreicht */
    best(p) {
      const x = loese(0, 3 * this.a, -2 * this.b, this.c - p).pop(); if (x == null || x <= 0) return null;
      const n = this.G(Math.floor(x), p) >= this.G(Math.ceil(x), p) ? Math.floor(x) : Math.ceil(x); return { x: n, G: this.G(n, p), genau: x };
    }
    get tex() { return poly([[this.a, 'x^3'], [-this.b, 'x^2'], [this.c, 'x'], [this.d, '']]); }
    get text() { return `${zahl0(this.a)}x^3-${zahl0(this.b)}x^2+${zahl0(this.c)}x+${zahl0(this.d)}`; }
  }
  const zahl0 = x => tz(x).replace('{,}', ',').replace(/\\,/g, '');

  /* Ein Zahlensatz zu Modell und Lage. Gezogen wird, bis alle Bedingungen halten: einfache Koeffizienten, deutlicher Abstand der beiden Preisuntergrenzen,
     krumme beste Menge, die naheliegenden falschen Mengen (geringste Stückkosten, geringste variable Stückkosten) klar neben der besten, der Preis im Umschlag klar neben der neuen Grenze. */
  function ziehe(modell, lage, ereignis, umschlag, seed) {
    const m = MODELLE.find(v => v.key === modell), z = zufall(seed), neben = (u, v, s) => Math.abs(u - v) / v >= s;
    for (let i = 0; i < 100000; i++) {
      const a = z.einer(m.a), xm = z.einer(m.xm), bm = z.einer(m.bm), d = z.einer(m.d), b = +(2 * a * xm).toFixed(6), c = +(bm + a * xm * xm).toFixed(6);
      if (Math.abs(c - Math.round(c)) > EPS || Math.abs(b * 100 - Math.round(b * 100)) > 1e-6 || b * b >= 3 * a * c) continue;
      const f = new Kosten(a, b, c, d), BO = f.BO, xBO = f.xBO;
      if (BO < 1.3 * bm || BO > 2.6 * bm) continue;
      const [lo, hi] = lage === 'A' ? [bm + .35 * (BO - bm), bm + .75 * (BO - bm)] : lage === 'B' ? [.82 * bm, .93 * bm] : [1.05 * BO, 1.13 * BO];
      const p = z.aus(Math.ceil(lo), Math.floor(hi)), w = f.best(p);
      if (p % 5 === 0 || !w || w.x % 10 === 0) continue;
      if (lage === 'A' ? w.G < -.85 * d || w.G > -.15 * d : lage === 'B' ? w.G > -1.08 * d : w.G < .05 * d) continue;
      if (lage !== 'B' && !(neben(xBO, w.x, .04) && neben(xm, w.x, .04))) continue;
      const dl = ereignis === 'miete' ? z.aus(5000, 60000, 1000) : z.aus(10, 60, 2), g = ereignis === 'miete' ? new Kosten(a, b, c, d + dl) : new Kosten(a, b, c + dl, d), BO2 = g.BO;
      if (ereignis === 'miete' ? dl < .2 * d || dl > .4 * d : dl < .07 * BO || dl > .16 * BO) continue;
      if (BO2 - BO < 16) continue;
      const [l2, h2] = umschlag === 'ueber' ? [1.05 * BO2, 1.12 * BO2] : [BO + .3 * (BO2 - BO), BO2 - .35 * (BO2 - BO)];
      if (Math.ceil(l2) > Math.floor(h2)) continue;
      const pU = z.aus(Math.ceil(l2), Math.floor(h2)), v = g.best(pU);
      if (!v || Math.abs(pU - BO2) < 8 || pU - BO < 6) continue;
      const cap = Math.ceil(1.35 * Math.max(w.x, v.x, xBO) / 50) * 50, p0 = Math.max(Math.ceil(1.18 * BO / 10) * 10, Math.ceil((p + 15) / 10) * 10);
      /* Stückzahlen für die kleinen Fragen: Zehner, abseits der Kennzahlen und nicht so groß, dass ein weiterer Anhänger ein Vielfaches des Preises kostet */
      const frei = reihe(Math.ceil(.55 * xm / 10) * 10, Math.floor(1.15 * xBO / 10) * 10, 10).filter(n => [xm, xBO, w.x, g.xBO].every(y => neben(n, y, .04)));
      if (frei.length < 4) continue;
      const n1 = z.einer(frei), n2 = z.einer(frei.filter(n => n !== n1)), n3 = z.einer(frei.filter(n => n !== n1 && n !== n2));
      return { modell: m, lage, ereignis, umschlag, seed, f, g, p, p0, w, dl, pU, v, cap, n1, n2, n3, wahl: [z.aus(0, 2), z.aus(0, 2), z.aus(0, 2), z.aus(0, 1)] };
    }
    throw new Error('Kein Zahlensatz: ' + [modell, lage, ereignis, umschlag, seed]);
  }

  /* Leute, die Fragen stellen */
  const LEUTE = { buch: 'Buchhalterin', meister: 'Meister', vertrieb: 'Vertriebsleiterin', einkauf: 'Einkäufer', chefin: 'Gesellschafterin', bank: 'Hausbank', miete: 'Vermieterin', stahl: 'Stahlhändler', kette: 'Handelskette' };

  /* Die acht Fragen des Kapitels. frage: Anlass im Szenario, ohne Fachbegriff. tipp: nennt, was gesucht ist. weg: vollständiger Rechenweg. merke: Zeile im Notizblock. */
  function fragen(s) {
    const { f, g, p, p0, n1, n2, n3, dl, modell: { name, mz, mzD } } = s, miete = s.ereignis === 'miete', T = [], N = n => zahl(n, 0);
    const xm = f.xBM, BM = f.BM, BO = f.BO, xBO = f.xBO, kvTex = h => poly([[h.a, 'x^2'], [-h.b, 'x'], [h.c, '']]), KvTex = poly([[f.a, 'x^3'], [-f.b, 'x^2'], [f.c, 'x']]);
    const bek = [[f.d, 'der feste Teil der Kosten'], [f.K(n1), `das, was ${N(n1)} Stück insgesamt kosten`], [f.Kv(n1), `das, was bei ${N(n1)} Stück für Material und Lohn anfällt`], [f.K(n2), `das, was ${N(n2)} Stück insgesamt kosten`],
      [f.Kv(n2), `das, was bei ${N(n2)} Stück für Material und Lohn anfällt`], [p * n1, `die Einnahme aus ${N(n1)} Stück zum neuen Preis`], [p0 * n1, `die Einnahme aus ${N(n1)} Stück zum alten Preis`], [f.G(n1, p0), `das Ergebnis bei ${N(n1)} Stück zum alten Preis`],
      [f.k(n2), `das, was ein Stück bei ${N(n2)} Stück im Schnitt insgesamt kostet`], [f.kv(n2), `Material und Lohn je Stück bei ${N(n2)} Stück`], [f.Ks(n2), `das, was bei ${N(n2)} Stück ein zusätzliches kostet`],
      [xm, 'eine Stückzahl, kein Betrag'], [xBO, 'eine Stückzahl, kein Betrag'], [f.K(xm), `das, was ${N(xm)} Stück zusammen kosten`], [f.Kv(xm), `das, was bei ${N(xm)} Stück zusammen für Material und Lohn anfällt`],
      [f.k(xm), `das, was ein Stück bei ${N(xm)} Stück insgesamt kostet`], [BM, 'die Grenze, ab der Material und Lohn gedeckt sind'], [BO, 'die Grenze, ab der auf Dauer alle Kosten gedeckt sind']];
    const bek2 = [[BM, 'die Grenze vor der Änderung'], [BM + dl / xm, `die alte Grenze, wenn man die Erhöhung auf ${N(xm)} Stück verteilt`], [g.BO, 'die Grenze, ab der auf Dauer alle Kosten gedeckt sind'], [dl, 'nur die Erhöhung'], [miete ? f.d : f.c, 'die Zahl vor der Änderung'],
      [f.K(n3), 'der Betrag vor der Änderung'], ...bek.filter(b => b[0] !== BM)];
    const neu = (id, o) => T.push({ id, wert: KLEIN, tol: 1, einheit: '€', bekannt: (o.zwei ? bek2 : bek).map(([wert, name]) => ({ wert, name })), ...o });
    const setze = (h, n) => `${tz(h.a)}\\cdot ${tz(n)}^3-${tz(h.b)}\\cdot ${tz(n)}^2+${tz(h.c)}\\cdot ${tz(n)}`;

    /* Block 1: Kosten insgesamt */
    [() => neu('gesamt', { wer: 'buch', frage: `Letztes Quartal haben wir ${N(n1)} ${mz} gebaut. Welche Summe schreibe ich dafür als Kosten in die Bücher?`, soll: f.K(n1),
        tipp: 'Sie braucht die Gesamtkosten. Setz die Stückzahl in die Kostenfunktion ein.', weg: `$K(${tz(n1)})=${setze(f, n1)}+${tz(f.d)}=${tz(f.K(n1), 2)}$`, merke: `${N(n1)} Stück kosten ${eur(f.K(n1))}` }),
     () => neu('fest', { wer: 'miete', frage: 'Man hört, die Preise fallen. Angenommen, ihr baut ein Quartal lang nichts: Welche Kosten hättet ihr trotzdem?', soll: f.d, betrag: true,
        tipp: 'Sie fragt nach den Fixkosten. Welcher Teil der Kostenfunktion bleibt übrig, wenn die Stückzahl 0 ist?', weg: `$K(0)=${tz(f.d)}$. Dieser Teil fällt auch bei Stillstand an.`, merke: `Kosten bei Stillstand: ${eur(f.d)}` }),
     () => neu('budget', { wer: 'einkauf', frage: `Für Material und Lohn sind ${eur(f.Kv(n1), 0)} freigegeben. Wie viele ${mz} können wir damit bauen?`, soll: n1, einheit: 'Stück',
        tipp: 'Material und Lohn sind die variablen Kosten: die Kostenfunktion ohne den festen Teil. Sie sollen genau diesen Betrag ergeben.',
        weg: `$K_v(x)=${KvTex}$. Aus $K_v(x)=${tz(f.Kv(n1), 0)}$ wird $${KvTex}-${tz(f.Kv(n1), 0)}=0$ mit der einzigen Lösung $x\\approx ${tz(n1)}$.`, merke: `${eur(f.Kv(n1), 0)} Material und Lohn reichen für ${N(n1)} Stück` })][s.wahl[0]]();
    /* Block 2: der neue Preis */
    [() => neu('einnahme', { wer: 'vertrieb', frage: `Angenommen, wir verkaufen ${N(n1)} ${mz} zum neuen Preis. Wie viel nehmen wir ein?`, soll: p * n1,
        tipp: 'Sie fragt nach dem Erlös: Preis mal Stückzahl.', weg: `$E(${tz(n1)})=${tz(p)}\\cdot ${tz(n1)}=${tz(p * n1)}$`, merke: `${N(n1)} Stück bringen ${eur(p * n1)} ein` }),
     () => neu('ergebnis', { wer: 'chefin', frage: `Nehmen wir an, wir bauen und verkaufen ${N(n1)} ${mz} zum neuen Preis. Was bleibt unterm Strich? Einen Verlust bitte mit Minus.`, soll: f.G(n1, p),
        tipp: 'Sie fragt nach dem Gewinn: Erlös minus Gesamtkosten. Er kann negativ sein.', weg: `$G(${tz(n1)})=${tz(p)}\\cdot ${tz(n1)}-K(${tz(n1)})=${tz(p * n1)}-${tz(f.K(n1), 2)}=${tz(f.G(n1, p), 2)}$`, merke: `Ergebnis bei ${N(n1)} Stück: ${eur(f.G(n1, p))}` }),
     () => neu('einbusse', { wer: 'vertrieb', frage: `Bei ${N(n1)} ${mzD}: Wie viel weniger nehmen wir ein als zum alten Preis?`, soll: (p0 - p) * n1, betrag: true,
        tipp: 'Vergleiche den Erlös vorher und nachher bei derselben Stückzahl.', weg: `$(${tz(p0)}-${tz(p)})\\cdot ${tz(n1)}=${tz((p0 - p) * n1)}$`, merke: `Bei ${N(n1)} Stück fehlen ${eur((p0 - p) * n1)} Einnahmen` })][s.wahl[1]]();
    /* Block 3: je Stück */
    const extra = Math.max(Math.abs(f.K(n2 + 1) - f.K(n2) - f.Ks(n2)), Math.abs(f.K(n2) - f.K(n2 - 1) - f.Ks(n2)));
    [() => neu('schnitt', { wer: 'buch', frage: `Wenn wir ${N(n2)} ${mz} bauen: Was kostet uns einer im Schnitt, alles eingerechnet?`, soll: f.k(n2),
        tipp: 'Sie meint die Stückkosten: die Gesamtkosten, verteilt auf alle gebauten Anhänger.', weg: `$k(${tz(n2)})=\\frac{K(${tz(n2)})}{${tz(n2)}}=\\frac{${tz(f.K(n2), 2)}}{${tz(n2)}}\\approx ${tz(f.k(n2), 2)}$`, merke: `Bei ${N(n2)} Stück kostet einer im Schnitt ${eur(f.k(n2))}` }),
     () => neu('material', { wer: 'meister', frage: `Die Halle mal außen vor: Wie viel Material und Lohn steckt im Schnitt in einem ${name}, wenn wir ${N(n2)} Stück bauen?`, soll: f.kv(n2),
        tipp: 'Er meint die variablen Stückkosten: die Kosten ohne den festen Teil, verteilt auf alle gebauten Anhänger.', weg: `$k_v(x)=${kvTex(f)}$, also $k_v(${tz(n2)})\\approx ${tz(f.kv(n2), 2)}$`, merke: `Bei ${N(n2)} Stück: ${eur(f.kv(n2))} Material und Lohn je Stück` }),
     () => neu('zusatz', { wer: 'vertrieb', frage: `${N(n2)} ${mz} sind geplant. Ein Stammkunde will noch einen zusätzlich. Was kostet uns dieser eine ungefähr?`, soll: f.Ks(n2), tol: Math.max(1, extra + 0.6),
        tipp: 'Sie fragt nach den Grenzkosten: Um wie viel steigen die Gesamtkosten durch einen Anhänger mehr?', weg: `$K'(x)=${poly([[3 * f.a, 'x^2'], [-2 * f.b, 'x'], [f.c, '']])}$, also $K'(${tz(n2)})\\approx ${tz(f.Ks(n2), 2)}$`, merke: `Bei ${N(n2)} Stück kostet ein zusätzlicher etwa ${eur(f.Ks(n2))}` })][s.wahl[2]]();
    /* die beiden Preisuntergrenzen */
    neu('kurz', { wert: GROSS, wer: 'meister', frage: 'Wie tief darf der Preis fallen, bis er nicht einmal mehr Material und Lohn deckt? Nimm an, wir bauen die Stückzahl, bei der das am günstigsten ist.', soll: BM,
      tipp: 'Er sucht die kurzfristige Preisuntergrenze: den kleinsten Wert der variablen Stückkosten.',
      weg: `$k_v(x)=${kvTex(f)}$. Aus $k_v'(x)=${poly([[2 * f.a, 'x'], [-f.b, '']])}=0$ folgt $x=${tz(xm)}$. Wegen $k_v^{\\prime\\prime}(x)=${tz(2 * f.a)}>0$ ist das ein Minimum. $k_v(${tz(xm)})=${tz(BM, 2)}$.`, merke: `Material und Lohn gedeckt ab ${eur(BM)}` });
    neu('lang', { wert: GROSS, wer: 'bank', frage: 'Der Kredit läuft noch Jahre. Welchen Preis braucht Velotec mindestens, damit auf Dauer alle Kosten gedeckt sind?', soll: BO,
      tipp: 'Die Bank fragt nach der langfristigen Preisuntergrenze: dem kleinsten Wert der Stückkosten. Jetzt zählt auch der feste Teil.', weg: wegLang(f), merke: `Auf Dauer alles gedeckt ab ${eur(BO, 0)}` });
    /* nach der Änderung */
    neu('term', { zwei: true, wer: 'buch', einheit: '', frage: 'Dann stimmt unsere Kostenfunktion nicht mehr. Genau eine Zahl darin ändert sich. Wie lautet sie jetzt?', soll: miete ? g.d : g.c, tol: 0.5,
      tipp: 'Fällt die Erhöhung auch an, wenn nichts gebaut wird, oder nur für jeden gebauten Anhänger?',
      weg: miete ? `Die Miete fällt auch bei Stillstand an, sie gehört zum festen Teil: $${tz(f.d)}+${tz(dl)}=${tz(g.d)}$.` : `Das Material kostet je Anhänger ${eur(dl)} mehr, bei $x$ Stück also $${tz(dl)}x$. Damit ändert sich die Zahl vor $x$: $${tz(f.c)}+${tz(dl)}=${tz(g.c)}$.`, merke: `Neue Zahl in $K(x)$: ${zahl(miete ? g.d : g.c)}` });
    [() => neu('gesamt2', { zwei: true, wer: 'chefin', frage: `Was kosten uns ${N(n3)} ${mz} ab jetzt insgesamt?`, soll: g.K(n3), tipp: 'Sie fragt nach den Gesamtkosten mit der neuen Kostenfunktion.',
        weg: `$K(${tz(n3)})=${setze(g, n3)}+${tz(g.d)}=${tz(g.K(n3), 2)}$`, merke: `${N(n3)} Stück kosten jetzt ${eur(g.K(n3))}` }),
     () => miete ? neu('anteil', { zwei: true, wer: 'vertrieb', frage: `Wenn wir ${N(n3)} ${mz} bauen: Um wie viel verteuert die Miete jeden einzelnen?`, soll: dl / n3, tol: 0.6, tipp: 'Verteile die Erhöhung auf alle gebauten Anhänger.',
        weg: `$\\frac{${tz(dl)}}{${tz(n3)}}\\approx ${tz(dl / n3, 2)}$`, merke: `Bei ${N(n3)} Stück: ${eur(dl / n3)} mehr Miete je Stück` })
      : neu('mehr', { zwei: true, wer: 'chefin', frage: `Bei ${N(n3)} ${mzD} im Quartal: Wie viel mehr als bisher zahlen wir dann insgesamt?`, soll: dl * n3, tipp: 'Die Erhöhung fällt bei jedem Anhänger an.', weg: `$${tz(dl)}\\cdot ${tz(n3)}=${tz(dl * n3)}$`, merke: `Bei ${N(n3)} Stück: ${eur(dl * n3)} Mehrkosten im Quartal` })][s.wahl[3]]();
    neu('kurz2', { zwei: true, wert: GROSS, wer: 'meister', frage: 'Und meine Grenze vom letzten Mal? Ab welchem Preis lohnt es sich jetzt, wenigstens für ein Quartal weiterzubauen?', soll: g.BM,
      tipp: miete ? 'Er meint wieder die kurzfristige Preisuntergrenze. Überlege, ob die Miete zu den variablen Kosten gehört.' : 'Er meint wieder die kurzfristige Preisuntergrenze. Überlege, ob das Material zu den variablen Kosten gehört.',
      weg: miete ? `Die Miete fällt auch bei Stillstand an. $k_v(x)=${kvTex(f)}$ ändert sich nicht, also bleibt es bei ${eur(BM)}.` : `Das Material gehört zu den variablen Kosten: $k_v(x)=${kvTex(g)}$. Jeder Wert steigt um ${eur(dl)}, auch der kleinste: $${tz(BM)}+${tz(dl)}=${tz(g.BM, 2)}$.`,
      merke: `Material und Lohn jetzt gedeckt ab ${eur(g.BM)}` });
    return T;
  }
  function wegLang(f) {
    return `$k(x)=${poly([[f.a, 'x^2'], [-f.b, 'x'], [f.c, '']])}+\\frac{${tz(f.d)}}{x}$. Aus $k'(x)=0$ wird nach Multiplikation mit $x^2$ die Gleichung $${poly([[2 * f.a, 'x^3'], [-f.b, 'x^2'], [-f.d, '']])}=0$ mit $x\\approx ${tz(f.xBO, 1)}$. Dort hat $k$ sein Minimum: $k(${tz(f.xBO, 1)})\\approx ${tz(f.BO, 2)}$.`;
  }

  /* ---------- Entscheidung 1: Stückzahl (0 = Stillstand) ----------
     sehr gut: höchstens 2 % neben der besten Stückzahl; brauchbar: gebaut und mindestens der halbe mögliche Vorteil gegenüber Stillstand. */
  const FENSTER = 0.02, SPIEL = 5;
  function werteMenge(s, x) {
    const { f, p, w, lage } = s, G = f.G(x, p), still = -f.d, bauen = lage !== 'B', best = bauen ? w : { x: 0, G: still };
    const stufe = !bauen ? (x === 0 ? 'gut' : 'daneben') : x > 0 && Math.abs(x - w.x) <= Math.max(1, FENSTER * w.x) ? 'gut' : x > 0 && G >= still + (w.G - still) / 2 ? 'brauchbar' : 'daneben';
    return { x, G, best, still, stufe, bauen };
  }
  function berichtMenge(s, e) {
    const { f, p, w, lage, modell: { mz, mzD } } = s, BM = eur(f.BM), BO = eur(f.BO, 0), diff = eur(e.best.G - e.G, 0);
    const lehre = lage === 'A' ? `Der Preis von ${eur(p)} liegt unter der Grenze der Bank (${BO}), aber über der des Meisters (${BM}). Für ein einzelnes Quartal zählt die des Meisters: Jeder Euro über Material und Lohn trägt einen Teil der festen Kosten, die ohnehin anfallen.`
      : lage === 'B' ? `Der Preis von ${eur(p)} liegt sogar unter der Grenze des Meisters (${BM}). Bei keiner Stückzahl deckt er Material und Lohn. Dann ist Stillstand das kleinere Übel, auch wenn die festen Kosten weiterlaufen.`
      : `Der Preis ist gefallen, liegt mit ${eur(p)} aber über beiden Grenzen (${BM} und ${BO}). Auch zu diesem Preis lässt sich Gewinn machen.`;
    let kopf, satz;
    if (e.stufe === 'gut') { kopf = 'Besser ging es nicht.'; satz = !e.bauen ? `Der Verlust bleibt bei den festen Kosten von ${eur(f.d)}. Jede Produktion hätte ihn vergrößert.` : `${zahl(e.x, 0)} ${mz} bringen ${eur(p * e.x)} ein, Material und Lohn kosten ${eur(f.Kv(e.x), 0)}. Es bleiben ${eur(p * e.x - f.Kv(e.x), 0)} für die festen Kosten.`; }
    else if (e.x === 0) { kopf = 'Stillstand war hier die teurere Wahl.'; satz = `Mit ${zahl(w.x, 0)} ${mzD} wäre das Ergebnis um ${diff} besser gewesen.`; }
    else if (!e.bauen) { kopf = 'Stillstand wäre besser gewesen.'; satz = `Er hätte ${eur(f.d)} gekostet. Mit ${zahl(e.x, 0)} ${mzD} sind es ${eur(-e.G, 0)}, also ${diff} mehr.`; }
    else { kopf = e.stufe === 'brauchbar' ? 'Bauen war richtig, die Stückzahl noch nicht.' : 'Bauen war richtig, aber nicht mit dieser Stückzahl.';
      satz = Math.abs(e.x - f.xBO) <= 0.02 * f.xBO ? `${zahl(e.x, 0)} ist die Stückzahl mit den kleinsten Stückkosten. Gesucht war die mit dem besten Ergebnis: ${zahl(w.x, 0)}. Der Unterschied ist mit ${diff} klein.`
        : Math.abs(e.x - f.xBM) <= 0.02 * f.xBM ? `${zahl(e.x, 0)} ist die Stückzahl, bei der Material und Lohn je Stück am wenigsten kosten. Das beste Ergebnis liegt bei ${zahl(w.x, 0)}, das wären ${diff} mehr gewesen.`
        : e.x > w.x ? `Die letzten ${mz} haben mehr gekostet, als sie eingebracht haben. Am besten wären ${zahl(w.x, 0)} gewesen, mit einem um ${diff} besseren Ergebnis.`
        : `Weitere ${mz} hätten noch mehr eingebracht als gekostet. Am besten wären ${zahl(w.x, 0)} gewesen, mit einem um ${diff} besseren Ergebnis.`; }
    const weg = lage === 'B' ? `Kleinster Wert von $k_v$: ${BM}. Marktpreis: ${eur(p)}. Weil der Preis darunter liegt, bleibt das Werk zu.`
      : `Ein weiterer Anhänger lohnt sich, solange er weniger kostet, als er einbringt. Am besten ist es dort, wo beides gleich ist: $K'(x)=${tz(p)}$, also $G'(x)=0$. Das führt auf $${poly([[3 * f.a, 'x^2'], [-2 * f.b, 'x'], [f.c - p, '']])}=0$ mit der größeren Lösung $x\\approx ${tz(w.genau, 1)}$, also ${zahl(w.x, 0)} Stück.`;
    return { kopf, satz, lehre, weg };
  }

  /* ---------- Entscheidung 2: Mindestpreis für den Jahresvertrag ----------
     sehr gut: höchstens 5 € neben der neuen langfristigen Preisuntergrenze; brauchbar: Vertrag kommt richtigerweise zustande oder eben nicht; sonst daneben. */
  function werteVertrag(s, L) {
    const { g, pU, v } = s, grenze = g.BO, an = pU >= L, sollAn = pU >= grenze;
    return { L, an, sollAn, grenze, G: an ? v.G : 0, jahr: an ? 4 * v.G : 0, vertrag: 4 * v.G, stufe: Math.abs(L - grenze) <= SPIEL ? 'gut' : an === sollAn ? 'brauchbar' : 'daneben' };
  }
  function berichtVertrag(s, e) {
    const { f, g, pU, v } = s, gr = eur(e.grenze, 0), alt = Math.abs(e.L - f.BO) <= 2, kurz = Math.abs(e.L - g.BM) <= 2;
    const folge = e.an ? (e.jahr >= 0 ? `Der Vertrag bringt in vier Quartalen ${eur(e.jahr, 0)} Gewinn.` : `Der Vertrag kostet in vier Quartalen ${eur(-e.jahr, 0)}. Verpachten hätte nichts gekostet.`)
      : e.vertrag > 0 ? `Dir entgehen in vier Quartalen ${eur(e.vertrag, 0)} Gewinn.` : `Zu diesem Preis hättest du im Jahr ${eur(-e.vertrag, 0)} verloren. Verpachten ist besser.`;
    const kopf = e.stufe === 'gut' ? 'Deine Grenze stimmt.' : e.stufe === 'brauchbar' ? 'Gut ausgegangen, aber die Grenze stimmt nicht.' : e.an ? 'Dieser Vertrag ist ein Verlustgeschäft.' : 'Ein gutes Angebot ist geplatzt.';
    const grund = e.stufe === 'gut' ? '' : alt ? `${eur(e.L, 0)} war die Grenze vor der Erhöhung. Jetzt liegt sie bei ${gr}.` : kurz ? `${eur(e.L, 0)} deckt nur Material und Lohn. Über ein ganzes Jahr müssen auch die festen Kosten hereinkommen, denn beim Verpachten entfallen sie. Dafür brauchst du ${gr}.`
      : `Die richtige Grenze war ${gr}.` + (e.stufe === 'brauchbar' ? ' Bei einem anderen Preis im Umschlag wäre es schiefgegangen.' : '');
    const lehre = 'Für ein ganzes Jahr zählt die Grenze der Bank: Weil beim Verpachten auch die festen Kosten entfallen, muss der Preis alle Kosten decken.' + (s.ereignis === 'miete' ? ' Die höhere Miete verschiebt nur diese Grenze, nicht die des Meisters.' : ` Das teurere Material verschiebt beide Grenzen um ${eur(s.dl)}.`);
    return { kopf, satz: folge + (grund ? ' ' + grund : ''), lehre, weg: wegLang(g) };
  }

  /* Alle Lagen eines Modells; die nächste Partie nimmt nie dieselbe wie die letzte */
  const alleLagen = () => LAGEN.flatMap(l => EREIGNISSE.flatMap(e => UMSCHLAG.map(u => ({ lage: l, ereignis: e, umschlag: u }))));
  function partie(modell, seed, wunsch = {}, letzte = '') {
    const L = alleLagen().filter(v => Object.keys(wunsch).every(k => !wunsch[k] || v[k] === wunsch[k])), M = L.filter(v => Object.values(v).join() !== letzte), z = zufall(seed ^ 0x5bd1e995), v = z.einer(M.length ? M : L);
    return ziehe(modell, v.lage, v.ereignis, v.umschlag, seed);
  }

  return { zufall, zahl, eur, sgn, tz, poly, parse, loese, rechne, START, KLEIN, GROSS, STUFEN, punkteFrage, stimmt, rueckmeldung, MODELLE, LEUTE, Kosten, alleLagen, ziehe, partie, fragen, werteMenge, berichtMenge, werteVertrag, berichtVertrag, FENSTER, SPIEL };
})();
if (typeof module !== 'undefined') module.exports = Preiskampf;
