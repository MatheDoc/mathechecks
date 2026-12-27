'use strict';
/* Läufe von Nachtschalter nach einer Entscheidung: Münztürme Jahr für Jahr (turm), Restschuld mit Zinsen und Tilgung (schuld) und Zahlungen, die auf heute zurückwandern (rueckwaerts).
   Rechts bleiben 320 px für das Bild der Kundschaft und die Legende (seite). Sie rechnen nichts, sie zeichnen nur, was die Logik liefert. Braucht kapitel.js und bilder.js. */
const NachtLauf = (() => {
  const RECHTS = 330, FONT = 'px system-ui'; let farben; const F = () => farben || (farben = { ...Kapitel.farben(), muenze: '#e3b95a', dunkel: '#a57427', zins: '#e0694c', linie: 'rgba(140,140,130,.55)' });
  const text = (x, t, X, Y, f = F().text, g = '14px', a = 'left') => { x.textAlign = a; x.fillStyle = f; x.font = g + ' system-ui'; x.fillText(t, X, Y); };
  const strecke = (x, X0, Y0, X1, Y1, f, b = 2, strich = []) => { x.strokeStyle = f; x.lineWidth = b; x.setLineDash(strich); x.beginPath(); x.moveTo(X0, Y0); x.lineTo(X1, Y1); x.stroke(); x.setLineDash([]); };
  /* ein Turm aus Münzen: Kanten nur, wenn er breit genug ist */
  function muenzen(x, X, y, b, h, f = F().muenze) { if (h <= 0) return; x.fillStyle = f; x.fillRect(X, y - h, b, h); if (b < 5) return; x.fillStyle = 'rgba(255,255,255,.28)'; x.fillRect(X + b * .16, y - h, b * .16, h); x.fillStyle = 'rgba(40,22,4,.24)'; x.fillRect(X + b * .78, y - h, b * .22, h); for (let Y = y - 5; Y > y - h; Y -= 5) x.fillRect(X, Y, b, 1); }
  /* welche Jahreszahlen stehen da: so viele, wie ohne Gedränge passen */
  const schrittweite = (n, w) => [1, 2, 5, 10, 20, 50].find(k => k * w >= 26) || 100;
  const jahre = (x, n, l, w, y, bis) => { const k = schrittweite(n, w); for (let j = 0; j <= n; j += k) text(x, String(j), l + (j + .5) * w, y, j <= bis ? F().text : F().dim, `${j <= bis ? 600 : 400} 13px`, 'center'); };
  /* senkrechte Marken [Jahr, Wort, Farbe, Zeile]; das Wort steht dort, wo Platz ist */
  const marken = (x, M, l, r, w, unten) => M.forEach(([j, t, f, zeile = 0]) => { const X = Math.min(r, l + (j + .5) * w), y = 13 + 18 * zeile; x.font = '600 14px system-ui'; const re = X + 8 + x.measureText(t).width > r; strecke(x, X, y - 10, X, unten, f, 2, [6, 5]); text(x, t, X + (re ? -7 : 7), y, f, '600 14px', re ? 'right' : 'left'); });
  /* rechte Seite: Bild, Satz darunter, Legende [Farbe, Text, gestrichelt] */
  function seite(x, W, { key, z, satz, farbe, legende = [] }) {
    NachtBilder.tafel(x, W - 142, 4, 250, key, z, F().akzent); text(x, satz, W - 142, 142, farbe || F().text, '600 15px', 'center');
    legende.forEach(([f, t, strich], i) => { const y = 168 + i * 21, X = W - 272; if (strich) strecke(x, X, y - 5, X + 16, y - 5, f, 2.5, [3, 4]); else { x.fillStyle = f; x.fillRect(X, y - 11, 14, 12); } text(x, t, X + 23, y, F().dim, '13.5px'); });
  }
  /* o: n letztes Jahr, jahr (0 bis n, auch dazwischen), stand(j), max; farbe(j); blass(j) gepunktete Vergleichslinie; ziel { w, t }; marken; zahlung(j): true gezahlt, false ausgefallen, sonst nichts */
  function turm(x, W, H, o) {
    const l = 8, r = W - RECHTS, reihe = o.zahlung ? 18 : 0, u = H - 24 - reihe, h = u - (o.marken ? 14 + 18 * o.marken.length : 22), w = (r - l) / (o.n + 1), Y = v => u - h * v / o.max, bis = Math.floor(o.jahr + 1e-9);
    x.clearRect(0, 0, W, H); strecke(x, l, u, r, u, F().linie, 1.5); jahre(x, o.n, l, w, H - 7, o.jahr);
    for (let j = 0; j <= o.n; j++) {
      const X = l + j * w + w * .11, b = Math.max(1.5, w * .78), q = j <= bis ? 1 : j === bis + 1 ? o.jahr - bis : 0; if (q <= 0) continue; x.globalAlpha = .3 + .7 * q; muenzen(x, X, u, b, Math.max(0, h * o.stand(j) / o.max), o.farbe ? o.farbe(j) : undefined); x.globalAlpha = 1;
      const z = o.zahlung && j <= bis ? o.zahlung(j) : null, m = X + b / 2, k = Math.min(6, w * .36); if (z === true) { x.fillStyle = F().gain; x.beginPath(); x.arc(m, u + 10, k, 0, 7); x.fill(); } else if (z === false) { strecke(x, m - k, u + 10 - k, m + k, u + 10 + k, F().loss, 2.4); strecke(x, m + k, u + 10 - k, m - k, u + 10 + k, F().loss, 2.4); }
    }
    if (o.blass) { x.strokeStyle = F().text; x.lineWidth = 2; x.setLineDash([2, 5]); x.beginPath(); let an = false; for (let j = 0; j <= bis; j++) { const v = o.blass(j); if (v == null || v > o.max * 1.02) break; const X = l + (j + .5) * w; an ? x.lineTo(X, Y(v)) : x.moveTo(X, Y(v)); an = true; } x.stroke(); x.setLineDash([]); }
    if (o.ziel) { const y = Y(o.ziel.w); strecke(x, l, y, r + 4, y, F().text, 2, [9, 6]); x.font = '600 14px system-ui'; const b = x.measureText(o.ziel.t).width; x.fillStyle = o.grund; x.fillRect(l, y - 22, b + 10, 18); text(x, o.ziel.t, l + 5, y - 8, F().text, '600 14px'); }
    if (o.marken) marken(x, o.marken, l, r, w, u);
  }
  /* o: V je Jahr { r Restschuld am Ende, z Zinsen, t Tilgung }, jahr; max; blass(j); marken; alt: Höhe der bisherigen Annuität; ab: erste gezeigte Zahlung; geist(j): Zahlung, die wegfällt; null0: Restschuld von heute während der Sondertilgung; rot: Rest am Ende ist ein Fehler */
  function schuld(x, W, H, o) {
    const { V, jahr } = o, n = V.length - 1, l = 8, r = W - RECHTS, w = (r - l) / (n + 1), g1 = 140, h1 = o.marken ? 116 - 18 * o.marken.length : 112, g2 = H - 24, h2 = 46, bis = Math.floor(jahr + 1e-9), oben = Math.max(o.alt || 0, ...V.map(v => v.z + v.t)), Y = v => g1 - h1 * v / o.max;
    x.clearRect(0, 0, W, H); text(x, 'Restschuld am Jahresende', l, 14, F().dim, '600 14px'); text(x, o.unten || 'Annuität', l, g2 - h2 - 7, F().dim, '600 14px'); jahre(x, n, l, w, H - 7, jahr);
    for (let j = 0; j <= n; j++) {
      const X = l + j * w + w * .13, b = w * .74, q = j <= bis ? 1 : j === bis + 1 ? jahr - bis : 0, v = V[j], rest = j === 0 && o.null0 != null ? o.null0 : v.r;
      if (o.geist && o.geist(j)) { x.globalAlpha = o.nebel; x.fillStyle = F().zins; x.fillRect(X, g2 - h2 * (v.z + v.t) / oben, b, h2 * v.z / oben); x.fillStyle = F().dim; x.fillRect(X, g2 - h2 * v.t / oben, b, h2 * v.t / oben); x.globalAlpha = 1; continue; }
      if (q <= 0) continue; x.globalAlpha = .3 + .7 * q; muenzen(x, X, g1, b, h1 * rest / o.max, o.rot && jahr >= n && j === n && rest > .003 * o.max ? F().loss : F().stein || '#9d9a94'); if (rest < .001 * o.max) { x.fillStyle = F().gain; x.fillRect(X, g1 - 3, b, 3); }
      if (j) { const a = h2 * v.t / oben * q, z = h2 * v.z / oben * q; x.fillStyle = F().akzent; x.fillRect(X, g2 - a, b, a); x.fillStyle = F().zins; x.fillRect(X, g2 - a - z, b, z); } x.globalAlpha = 1;
    }
    strecke(x, l, g1, r, g1, F().linie, 1.5); strecke(x, l, g2, r, g2, F().linie, 1.5);
    if (o.blass) { x.strokeStyle = F().text; x.lineWidth = 2; x.setLineDash([2, 5]); x.beginPath(); for (let j = 0; j <= bis; j++) { const v = Math.max(0, Math.min(o.max, o.blass(j))), X = l + (j + .5) * w; j ? x.lineTo(X, Y(v)) : x.moveTo(X, Y(v)); } x.stroke(); x.setLineDash([]); }
    if (o.alt) strecke(x, l + w, g2 - h2 * o.alt / oben, r, g2 - h2 * o.alt / oben, F().text, 1.5, [5, 5]); if (o.marken) marken(x, o.marken, l, r, w, g1); return { l, r, w, g1, h1, Y };
  }
  /* zwei Zahlungen wandern auf dem Zeitstrahl nach heute und schrumpfen. Z: [{ n, w, jetzt }], jetzt ist das Jahr, in dem die Zahlung gerade steht; wert(z): ihr Wert dort; linien [[Betrag, Wort, Farbe]] am linken Rand */
  function rueckwaerts(x, W, H, o) {
    const l = 8, r = W - RECHTS, w = (r - l) / (o.n + 1), u = H - 24, h = u - 24, Y = v => u - h * v / o.max; x.clearRect(0, 0, W, H); strecke(x, l, u, r, u, F().linie, 1.5); jahre(x, o.n, l, w, H - 7, 0); let sockel = 0;
    const b = Math.max(16, w * .8), T = [F().muenze, '#7fd0b4'];
    o.Z.forEach((z, i) => { const wo = l + (z.jetzt + .5) * w, v = o.wert(z), da = z.jetzt < .01, X = Math.max(l, wo - b / 2); if (!da) { x.globalAlpha = .22; muenzen(x, l + (z.n + .5) * w - b / 2, u, b, h * z.w / o.max); x.globalAlpha = 1; x.strokeStyle = F().dim; x.lineWidth = 1.6; x.setLineDash([3, 5]); x.beginPath(); for (let j = z.n; j >= 0; j -= .25) { const X = l + (j + .5) * w, y = Y(z.w * (z.q ** (j - z.n)) + sockel * 0); j === z.n ? x.moveTo(X, y) : x.lineTo(X, y); } x.stroke(); x.setLineDash([]); } else { x.globalAlpha = .22; muenzen(x, l + (z.n + .5) * w - b / 2, u, b, h * z.w / o.max); x.globalAlpha = 1; } muenzen(x, X, u - (da ? h * sockel / o.max : 0), b, h * v / o.max, T[i]); if (da) sockel += v; if (!da) text(x, o.schreib(v), wo + (z.jetzt > o.n * .8 ? -b / 2 - 6 : b / 2 + 6), Y(v) + 12, F().text, '600 14px', z.jetzt > o.n * .8 ? 'right' : 'left'); });
    let frei = -99; [...o.linien].sort((a, b) => b[0] - a[0]).forEach(([v, t, f]) => { const y = Y(Math.min(v, o.max)); strecke(x, l, y, r * .62, y, f, 2, [8, 6]); const Yt = Math.max(y - 6, frei + 17); frei = Yt; text(x, t, l + Math.max(b, w) + 26, Yt, f, '600 14px'); });
  }
  return { F, text, strecke, seite, turm, schuld, rueckwaerts };
})();
