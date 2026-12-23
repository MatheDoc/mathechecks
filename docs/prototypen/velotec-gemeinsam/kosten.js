'use strict';
/* Gemeinsame Rechnung der Velotec-Kapitel, ohne Oberfläche: Terme in TeX, Gleichungen bis Grad 3, ertragsgesetzliche Kostenfunktion.
   Braucht ../kapitel-baustein/kern.js. Gerechnet wird in € und Stück: K(x) = a x^3 - b x^2 + c x + d. */
const Velotec = (() => {
  const { EPS, zahl, eur, tz } = Kern;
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

  return { sgn, poly, loese, zahl0, Kosten };
})();
