'use strict';
/* Gemeinsame Helfer der Stilprobe. Jede Richtung (abend.js, plakat.js, modell.js) trägt sich in Probe.stile ein:
   { key, name, kurz, kopf(wer, laune), anhaenger(c, x, y, s, art, w), karte(c, W, H, art), szene(c, W, H, t), spur(c, W, H) } */
const Probe = (() => {
  const stile = [], TAU = 2 * Math.PI;
  const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
  const hexa = (h, a) => `rgba(${rgb(h)},${a})`;
  /* Farbe h zum Anteil u mit z mischen */
  const misch = (h, z, u) => { const a = rgb(h), b = rgb(z); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
  const hell = (h, u) => misch(h, '#ffffff', u), dunkel = (h, u) => misch(h, '#000000', u);
  const wirr = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  /* Farbverläufe: stufen = [[0, farbe], …] */
  const lin = (c, x0, y0, x1, y1, ...st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; };
  const rad = (c, x, y, r, ...st) => { const g = c.createRadialGradient(x, y, 0, x, y, r); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; };
  const kreis = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); };
  const zug = (c, ...p) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); };
  /* Unbewegtes einmal zeichnen und danach nur noch kopieren. Neu gezeichnet wird nur, wenn sich Größe oder Auflösung ändern. */
  function speicher(male) {
    const alle = new Map();
    return (c, W, H) => {
      const f = Math.abs(c.getTransform().a) || 1, key = [W, H, f.toFixed(3)].join();
      if (!alle.has(key)) { if (alle.size > 3) alle.clear(); const l = document.createElement('canvas'); l.width = Math.ceil(W * f); l.height = Math.ceil(H * f); const x = l.getContext('2d'); x.scale(f, f); male(x, W, H); alle.set(key, l); }
      c.drawImage(alle.get(key), 0, 0, W, H);
    };
  }
  /* Rad mit Fahrerin. (x, y): Aufstandspunkt des Hinterrads, a: Drehwinkel, F: Farben, ziehe(c): zeichnet den Anhänger um seinen Aufstandspunkt */
  function gespann(c, x, y, s, a, F, ziehe) {
    c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = c.lineJoin = 'round';
    c.save(); c.translate(-62, 0); ziehe(c); c.restore();
    const linie = (b, f, ...p) => { c.lineWidth = b; c.strokeStyle = f; zug(c, ...p); c.stroke(); };
    const laufrad = X => {
      c.lineWidth = .45; c.strokeStyle = F.speiche; c.beginPath(); for (let k = 0; k < 18; k++) { const w = a + k * TAU / 18; c.moveTo(X, -20); c.lineTo(X + 18 * Math.cos(w), -20 + 18 * Math.sin(w)); } c.stroke();
      c.lineWidth = 3; c.strokeStyle = F.reifen; kreis(c, X, -20, 18.4); c.stroke(); c.lineWidth = 1; c.strokeStyle = F.felge; kreis(c, X, -20, 16.4); c.stroke(); c.fillStyle = F.felge; kreis(c, X, -20, 2); c.fill();
    };
    const knie = ph => { const hx = 15, hy = -58, px = 24 + 8 * Math.cos(a + ph), py = -20 + 8 * Math.sin(a + ph), dx = px - hx, dy = py - hy, d = Math.hypot(dx, dy), h = Math.sqrt(Math.max(0, 23.5 * 23.5 - d * d / 4)); return [[hx, hy], [hx + dx / 2 + dy / d * h, hy + dy / 2 - dx / d * h], [px, py - 2]]; };
    const bein = (ph, hose, haut, schuh) => { const [h, k, f] = knie(ph); linie(7.5, hose, h, k); linie(5.2, hose, k, [k[0] + (f[0] - k[0]) * .62, k[1] + (f[1] - k[1]) * .62]); linie(3.6, haut, [k[0] + (f[0] - k[0]) * .7, k[1] + (f[1] - k[1]) * .7], f); linie(4, schuh, [f[0] - 2, f[1] + .5], [f[0] + 5, f[1] + 1]); };
    linie(4.4, F.jackeDunkel, [36, -82], [44, -70], [52, -63]);                       /* hinterer Arm */
    bein(Math.PI, F.hoseDunkel, F.hautDunkel, F.schuh);
    laufrad(0); laufrad(58);
    linie(3, F.rahmen, [0, -20], [24, -20], [15, -52], [0, -20]); linie(3.4, F.rahmen, [16, -48], [46, -50], [24, -20]); linie(3, F.rahmen, [45, -57], [50, -38], [58, -20]);
    if (F.rahmenLicht) linie(.9, F.rahmenLicht, [17, -49.2], [45, -51.2]);
    linie(2.4, F.reifen, [45, -57], [46, -61], [53, -62]); linie(3.4, F.reifen, [9, -55], [20, -55]); linie(2, F.felge, [15, -52], [14, -55]);
    c.lineWidth = 1.6; c.strokeStyle = F.felge; kreis(c, 24, -20, 4.6); c.stroke(); linie(1.8, F.felge, [24 - 8 * Math.cos(a), -20 - 8 * Math.sin(a)], [24 + 8 * Math.cos(a), -20 + 8 * Math.sin(a)]);
    c.fillStyle = F.lampe; c.beginPath(); c.ellipse(51, -56, 3, 2.4, .1, 0, TAU); c.fill();
    bein(0, F.hose, F.haut, F.schuh);
    c.fillStyle = F.jacke; c.beginPath(); c.moveTo(8, -58); c.quadraticCurveTo(10, -77, 29, -89); c.quadraticCurveTo(39, -91, 40, -82); c.quadraticCurveTo(33, -70, 22, -55); c.quadraticCurveTo(13, -52, 8, -58); c.fill();
    if (F.jackeLicht) { c.strokeStyle = F.jackeLicht; c.lineWidth = 1.3; c.beginPath(); c.moveTo(9, -61); c.quadraticCurveTo(12, -77, 29, -88.4); c.stroke(); }
    c.fillStyle = F.tasche; c.beginPath(); c.moveTo(9, -68); c.quadraticCurveTo(8, -84, 23, -92); c.quadraticCurveTo(29, -90, 26, -84); c.lineTo(15, -67); c.closePath(); c.fill();
    linie(4.6, F.haut, [38, -87], [41, -93]);
    c.fillStyle = F.haar; c.beginPath(); c.moveTo(36, -99); c.quadraticCurveTo(26, -97, 25 + Math.sin(a * .5), -88); c.quadraticCurveTo(33, -88, 39, -93); c.fill();
    c.fillStyle = F.haut; c.beginPath(); c.ellipse(43.5, -98, 6.4, 7.4, .12, 0, TAU); c.fill(); c.beginPath(); c.moveTo(49, -99); c.lineTo(52, -96); c.lineTo(48.5, -95); c.fill();
    c.fillStyle = F.helm; c.beginPath(); c.moveTo(34.4, -99); c.quadraticCurveTo(34, -110, 45, -109.5); c.quadraticCurveTo(52, -108, 52.4, -101.5); c.quadraticCurveTo(43, -102.5, 34.4, -99); c.fill();
    linie(1.1, F.helmStreif, [38, -106], [44, -103.4]); linie(1.1, F.helmStreif, [43, -108.4], [48.4, -103.6]);
    linie(5, F.jacke, [35, -83], [42, -69]); linie(4.2, F.jacke, [42, -69], [50, -64]); linie(3.4, F.haut, [50.5, -63.6], [53, -62.6]);
    c.restore();
  }
  let nr = 0;
  return { stile, TAU, hexa, misch, hell, dunkel, wirr, lin, rad, kreis, zug, speicher, gespann, id: () => 'g' + ++nr };
})();
