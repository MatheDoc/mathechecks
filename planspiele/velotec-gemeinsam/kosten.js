'use strict';
/* Gemeinsame Rechnung der Velotec-Kapitel, ohne Oberfläche: Terme in TeX, Gleichungen bis Grad 3, ertragsgesetzliche Kostenfunktion, Anhänger der Stufen Werkstatt und Betrieb.
   Braucht ../kapitel-baustein/kern.js. Gerechnet wird in € und Stück: K(x) = a x^3 - b x^2 + c x + d. */
const Velotec = (() => {
  const { EPS, reihe, zahl, eur, tz } = Kern;
  const sgn = x => (x > 0 ? '+' : '') + eur(x, 0);
  function poly(teile) {
    let s = '';
    teile.forEach(([k, v]) => { if (Math.abs(k) < EPS) return; const b = Math.abs(k); s += (k < 0 ? '-' : s ? '+' : '') + (Math.abs(b - 1) < EPS && v ? '' : tz(b)) + v; });
    return s || '0';
  }
  /* reelle Lösungen von a x^3 + b x^2 + c x + d = 0, aufsteigend */
  function loese(a, b, c, d) {
    const f = x => ((a * x + b) * x + c) * x + d, out = [];
    if (Math.abs(a) < 1e-14) {
      if (Math.abs(b) < 1e-14) return Math.abs(c) < 1e-14 ? [] : [-d / c];
      const D = c * c - 4 * b * d; if (Math.abs(D) < 1e-12 * c * c) return [-c / (2 * b)]; if (D < 0) return [];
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

  /* Die drei Anhänger der Stufe Werkstatt (Lehrjahr, Preiskampf). Alle Namen sind männlich (der Kolibri, einen Kolibri); mz: Mehrzahl, mzD: Mehrzahl im Dativ (mit 300 Packeseln). a, xm (Stückzahl mit den geringsten variablen Stückkosten), bm (kurzfristige Preisuntergrenze), d: Bereiche der Zahlen */
  const MODELLE = [
    { key: 'kolibri', name: 'Kolibri', mz: 'Kolibris', mzD: 'Kolibris', unter: 'Kinderanhänger', text: 'Große Stückzahlen, niedriger Preis. Steht vor jeder zweiten Kita.', a: [0.0002, 0.00025, 0.0004], xm: reihe(700, 1100, 50), bm: reihe(140, 220, 5), d: reihe(90000, 220000, 5000) },
    { key: 'streuner', name: 'Streuner', mz: 'Streuner', mzD: 'Streunern', unter: 'Hundeanhänger', text: 'Mittlere Serie, treue Kundschaft. Wer einen hat, kauft wieder einen.', a: [0.0005, 0.001], xm: reihe(350, 600, 25), bm: reihe(120, 200, 5), d: reihe(30000, 90000, 2000) },
    { key: 'packesel', name: 'Packesel', mz: 'Packesel', mzD: 'Packeseln', unter: 'Lastenanhänger', text: 'Wenige Stück, aufwendige Fertigung, hoher Preis. Trägt eine Waschmaschine.', a: [0.004, 0.005, 0.008], xm: reihe(125, 250, 25), bm: reihe(260, 400, 10), d: reihe(30000, 80000, 2000) },
  ];

  /* Die drei Neuheiten der Stufe Betrieb (Das Patent, Eigenbau). Die Bereiche der Zahlen stehen in den Kapiteln, dort rechnet man einmal je Quartal, einmal je Woche. */
  const BETRIEB = [
    { key: 'taucher', name: 'Haubentaucher', mz: 'Haubentaucher', unter: 'Anhänger, der schwimmen kann', text: 'Rollt hinter dem Rad zum See und fährt dort als Boot weiter. Der günstigste der drei.' },
    { key: 'sieben', name: 'Siebenschläfer', mz: 'Siebenschläfer', unter: 'Anhänger, in dem man schläft', text: 'Bett, Dach und Leselampe für die Radreise. Viel Handarbeit, hoher Preis.' },
    { key: 'barista', name: 'Barista', mz: 'Baristas', unter: 'Anhänger, der zum Café wird', text: 'Markise auf, Tresen raus, Espresso marsch. Kleine Serie, sehr hoher Preis.' },
  ];

  return { sgn, poly, loese, zahl0, Kosten, MODELLE, BETRIEB };
})();
