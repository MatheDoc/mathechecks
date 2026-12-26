'use strict';
/* Gemeinsame Rechnung der Stufe Konzern, ohne Oberfläche: Helme zur Wahl, Nachfrage- und Angebotsfunktionen, Marktgleichgewicht.
   Braucht ../kapitel-baustein/kern.js und ../velotec-gemeinsam/kosten.js. x in Tausend Stück pro Jahr, p in € je Stück, Umsatz also in Tausend €. */
const Konzern = (() => {
  const { tz } = Kern, { poly, loese } = Velotec;
  /* Die drei Helme der Stufe Konzern. Alle Namen sind männlich, im Dativ und Akkusativ gleich; mz: Mehrzahl, mzD: Mehrzahl im Dativ. hoch: Bereich des Höchstpreises, satt: Bereich der Sättigungsmenge */
  const MODELLE = [
    { key: 'stadt', name: 'Stadthelm', mz: 'Stadthelme', mzD: 'Stadthelmen', unter: 'Für den Weg zur Arbeit', text: 'Schlicht, leicht, überall zu sehen. Hunderttausende im Jahr.', hoch: [90, 160], satt: [150, 300] },
    { key: 'kinder', name: 'Kinderhelm', mz: 'Kinderhelme', mzD: 'Kinderhelmen', unter: 'Für kleine Köpfe', text: 'Bunt und günstig. Kinderköpfe wachsen, also wird ständig neu gekauft.', hoch: [45, 90], satt: [300, 600] },
    { key: 'renn', name: 'Rennradhelm', mz: 'Rennradhelme', mzD: 'Rennradhelmen', unter: 'Für schnelle Köpfe', text: 'Windkanal, Karbon, ein stolzer Preis. Wenige kaufen ihn, die aber gern.', hoch: [250, 450], satt: [30, 70] },
  ];
  /* p(x) = a x^2 + b x + c + E e^(-k x), entweder mit E = 0 oder mit a = b = 0 */
  class Preis {
    constructor(a, b, c, E = 0, k = 0) { Object.assign(this, { a, b, c, E, k }); }
    p(x) { return (this.a * x + this.b) * x + this.c + (this.E ? this.E * Math.exp(-this.k * x) : 0); }
    /* Menge zum Preis P, 0, wenn der Graph P für x > 0 nicht erreicht */
    menge(P) { if (this.E) { const q = (P - this.c) / this.E; return q > 0 ? Math.max(0, -Math.log(q) / this.k) : 0; } return loese(0, this.a, this.b, this.c - P).filter(x => x > 0)[0] || 0; }
    get tex() { return this.E ? poly([[this.E, `e^{-${tz(this.k)}x}`], [this.c, '']]) : poly([[this.a, 'x^2'], [this.b, 'x'], [this.c, '']]); }
    /* bei negativem E steht die Zahl vorn: 90-60e^(…) */
    get formel() { return this.E < 0 ? poly([[this.c, ''], [this.E, `e^{-${tz(this.k)}x}`]]) : this.tex; }
    /* Stammfunktion ohne Konstante; bei E ist S(0) nicht 0. Brüche bleiben stehen, damit die Terme genau sind */
    S(x) { return ((this.a / 3 * x + this.b / 2) * x + this.c) * x - (this.E ? this.E / this.k * Math.exp(-this.k * x) : 0); }
    get stamm() {
      const br = (z, n, v) => z ? `${z < 0 ? '-' : '+'}\\frac{${tz(Math.abs(z))}}{${n}}${v}` : '', s = this.E ? br(-this.E, tz(this.k), `e^{-${tz(this.k)}x}`) + (this.c < 0 ? '' : '+') + poly([[this.c, 'x']]) : br(this.a, 3, 'x^3') + (this.b > 0 ? '+' : '') + (this.b ? poly([[this.b / 2, 'x^2']]) : '') + (this.c < 0 ? '' : '+') + poly([[this.c, 'x']]);
      return s.replace(/^\+/, '');
    }
    /* für den Rechner */
    get stammText() { return this.stamm.replace(/\\frac\{((?:[^{}]|\{,\})*)\}\{((?:[^{}]|\{,\})*)\}/g, '$1/$2*').replace(/\{,\}/g, ',').replace(/\\,/g, '').replace(/e\^\{(.*?)\}/, 'e^($1)'); }
    get text() { return this.formel.replace(/\{,\}/g, ',').replace(/\\,/g, '').replace(/e\^\{(.*?)\}/, '*e^($1)').replace(/(^|[+-])\*/g, '$1'); }
  }
  /* N: Nachfrage, A: Angebot. xG, pG: Gleichgewicht, xS: Sättigungsmenge */
  class Markt {
    constructor(N, A) {
      Object.assign(this, { N, A }); this.xS = N.menge(0);
      this.xG = N.E ? -Math.log((A.c - N.c) / (N.E - A.E)) / N.k : loese(0, N.a - A.a, N.b - A.b, N.c - A.c).filter(x => x > 0)[0]; this.pG = N.p(this.xG); this.U = this.xG * this.pG;
    }
  }
  const r2 = v => +v.toPrecision(2);
  /* form: quadrat (auch Geraden) oder e. Mit A bleibt das Angebot fest. null, wenn der Markt nicht passt */
  function zieh(z, m, form, A = null) {
    const zw = (lo, hi) => lo + (hi - lo) * z.r(), H = z.aus(...m.hoch), xs = zw(...m.satt), m0 = Math.round(H * zw(.06, .3)); let N, B = A;
    if (form === 'e') {
      const k = A ? A.k : r2(zw(.8, 1.8) / xs), C = Math.max(1, Math.round(H / (Math.exp(k * xs) - 1))); N = new Preis(0, 0, -C, H + C, k);
      if (!B) { const D = Math.round(H * zw(1.2, 1.9)); B = new Preis(0, 0, D, m0 - D, k); }
    } else {
      const teil = z.einer([0, .35, .6, 1]), b = r2(H / xs * teil), a = teil === 1 ? 0 : r2((H - b * xs) / xs ** 2); N = new Preis(-a, -b, H);
      if (!B) { const ziel = H * zw(.6, 1.2), w = teil === 1 ? z.einer([0, .4]) : z.einer([0, .4, 1]); B = new Preis(r2(ziel * (1 - w) / xs ** 2) || 0, r2(ziel * w / xs) || 0, m0); }
    }
    const q = new Markt(N, B), { xG, pG, xS } = q; if (!(xG > 0 && xS > 0 && isFinite(xG))) return null;
    return pG < .3 * H || pG > .75 * H || xG < .25 * xS || xG > .75 * xS || xS < .8 * m.satt[0] || xS > 1.2 * m.satt[1] || B.p(0) > .6 * pG ? null : q;
  }
  return { MODELLE, Preis, Markt, zieh };
})();
