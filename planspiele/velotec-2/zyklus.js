'use strict';
/* Gemeinsame Rechnung der Stufe Fabrik, ohne Oberfläche: Anhänger zur Wahl und Absatzfunktion eines Produktlebenszyklus.
   Braucht ../kapitel-baustein/kern.js und ../velotec-gemeinsam/kosten.js. t in Monaten seit dem Verkaufsstart, a(t) in Stück pro Monat. */
const Fabrik = (() => {
  const { tz } = Kern, { poly, loese } = Velotec;
  /* Die drei Anhänger der Stufe Fabrik (Der Hype, Die letzte Auflage). Alle Namen sind männlich und bleiben im Dativ und Akkusativ gleich. mz: Mehrzahl. Die Bereiche der Zahlen stehen in den Kapiteln. */
  const MODELLE = [
    { key: 'falter', name: 'Falter', mz: 'Falter', unter: 'Anhänger zum Falten', text: 'Einkauf nach Hause, zweimal klappen, ab unter den Schreibtisch. Tausende im Monat.' },
    { key: 'pinguin', name: 'Pinguin', mz: 'Pinguine', unter: 'Anhänger mit Kühlung', text: 'Hält Eis, Fisch und Limo kalt, auch im August. Lieferdienste stehen Schlange.' },
    { key: 'koenig', name: 'Sonnenkönig', mz: 'Sonnenkönige', unter: 'Anhänger mit Solardach', text: 'Lädt beim Fahren das E-Bike. Teuer, selten, und alle drehen sich um.' },
  ];
  /* a(t) = (u t^2 + v t + w) e^(-c t) + d. k0, k1, k2: Klammern von a, a', a'' (Zahlen vor t^2, t und ohne t) */
  class Zyklus {
    constructor(u, v, w, c, d) {
      const r = x => +x.toFixed(8), ab = ([p, q, s]) => [r(-c * p), r(2 * p - c * q), r(q - c * s)];
      Object.assign(this, { u, v, w, c, d }); this.k0 = [u, v, w]; this.k1 = ab(this.k0); this.k2 = ab(this.k1);
    }
    wert(k, t) { return ((k[0] * t + k[1]) * t + k[2]) * Math.exp(-this.c * t); }
    a(t) { return this.wert(this.k0, t) + this.d; }
    a1(t) { return this.wert(this.k1, t); }
    a2(t) { return this.wert(this.k2, t); }
    klammer(k) { return poly([[k[0], 't^2'], [k[1], 't'], [k[2], '']]); }
    get hoch() { return 'e^{-' + tz(this.c) + 't}'; }
    tex(n) { return `(${this.klammer([this.k0, this.k1, this.k2][n])})\\cdot ${this.hoch}` + (n || !this.d ? '' : '+' + tz(this.d)); }
    /* für den Rechner */
    text(n) { return this.tex(n).replace(/\{,\}/g, ',').replace(/\\,/g, '').replace('\\cdot ', '*').replace(/e\^\{(.*?)\}/, 'e^($1)'); }
  }
  return { MODELLE, Zyklus, loese };
})();
