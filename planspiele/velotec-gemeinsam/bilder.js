'use strict';
/* Alles Gezeichnete von Velotec im Stil „Abendlicht“: Anhänger, Gespann, Werkstatt, Konstruktionsbüro und die Personen für den Baustein (../kapitel-baustein/leute.js).
   Licht von links oben, warm; Schatten braun, nicht schwarz. Unbewegtes liegt in speicher(). Braucht nichts anderes. */
const VeloBilder = (() => {
  const TAU = 2 * Math.PI;
  /* Farbverläufe: stufen = [[0, farbe], …] */
  const lin = (c, x0, y0, x1, y1, ...st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; };
  const rad = (c, x, y, r, ...st) => { const g = c.createRadialGradient(x, y, 0, x, y, r); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; };
  const kreis = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); };
  const zug = (c, ...p) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); };
  /* bei jedem Laden gleiche „Zufallszahl“ zwischen 0 und 1 */
  const wirr = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  /* Zeichenfläche für den Zwischenspeicher. Verwirft der Browser ihren Inhalt, meldet weg() sie ab, damit sie neu gezeichnet wird. */
  const flaeche = (b, h, weg) => { const l = document.createElement('canvas'); l.width = Math.ceil(b); l.height = Math.ceil(h); l.addEventListener('contextlost', weg); return l; };
  /* Unbewegtes einmal zeichnen und danach nur noch kopieren. Neu gezeichnet wird nur, wenn sich Größe, Auflösung oder Lage (p) ändern. */
  function speicher(male) {
    const alle = new Map();
    return (c, W, H, ...p) => {
      const f = Math.abs(c.getTransform().a) || 1, key = [W, H, f.toFixed(3), ...p].join();
      if (!alle.has(key)) { if (alle.size) alle.clear(); const l = flaeche(W * f, H * f, () => alle.delete(key)); const x = l.getContext('2d'); x.scale(f, f); male(x, W, H, ...p); alle.set(key, l); }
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
  /* ================= Anhänger: Aufstandspunkt (x, y), Breite etwa 60·s, Deichsel rechts ================= */
  function laufrad(c, x, y, r, w) {
    c.fillStyle = rad(c, x - r * .3, y - r * .4, r * 1.5, [0, '#4a4641'], [.6, '#1c1a19'], [1, '#080707']); kreis(c, x, y, r); c.fill();
    c.fillStyle = '#2a1c12'; kreis(c, x, y, r * .74); c.fill(); c.strokeStyle = lin(c, x - r, y - r, x + r, y + r, [0, '#fdf6ea'], [.5, '#9b948b'], [1, '#4a4540']); c.lineWidth = r * .13; kreis(c, x, y, r * .74); c.stroke();
    c.strokeStyle = 'rgba(235,228,216,.8)'; c.lineWidth = r * .035; c.beginPath(); for (let k = 0; k < 14; k++) { const q = w + k * TAU / 14; c.moveTo(x + r * .1 * Math.cos(q + 1.2), y + r * .1 * Math.sin(q + 1.2)); c.lineTo(x + r * .7 * Math.cos(q), y + r * .7 * Math.sin(q)); } c.stroke();
    c.fillStyle = lin(c, x - 2, y - 2, x + 2, y + 2, [0, '#fff'], [1, '#77706a']); kreis(c, x, y, r * .15); c.fill();
    c.strokeStyle = 'rgba(255,214,150,.55)'; c.lineWidth = r * .05; c.beginPath(); c.arc(x, y, r * .95, 3.5, 5.1); c.stroke();
  }
  const rohr = (c, b, ...p) => { zug(c, ...p); c.lineWidth = b; c.strokeStyle = '#4b4743'; c.stroke(); c.save(); c.translate(0, -b * .22); zug(c, ...p); c.lineWidth = b * .35; c.strokeStyle = '#e3dace'; c.stroke(); c.restore(); };
  const holz = (c, x, y, b, h, n) => { c.fillStyle = lin(c, 0, y, 0, y + h, [0, '#d9a468'], [1, '#8a5a30']); c.beginPath(); c.roundRect(x, y, b, h, .8); c.fill(); c.strokeStyle = 'rgba(60,32,14,.55)'; c.lineWidth = .4; c.beginPath(); for (let k = 1; k < n; k++) { c.moveTo(x + b * k / n, y); c.lineTo(x + b * k / n, y + h); } c.stroke(); c.fillStyle = 'rgba(255,236,200,.6)'; c.fillRect(x, y, b, .6); };
  const deichsel = c => { rohr(c, 2.2, [22, -13], [37, -13], [45, -16]); c.fillStyle = '#c9c0b4'; kreis(c, 46, -16.4, 2); c.fill(); };
  function anhaenger(c, x, y, s, art, w = 0) {
    c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
    c.fillStyle = rad(c, 0, 0, 1, [0, 'rgba(0,0,0,.6)'], [1, 'rgba(0,0,0,0)']); c.save(); c.scale(42, 3.4); kreis(c, 0, 0, 1); c.fill(); c.restore();
    deichsel(c);
    if (art === 'packesel') {
      rohr(c, 2.4, [-31, -13], [28, -13]); holz(c, -33, -20.5, 63, 5, 9);
      c.fillStyle = lin(c, 0, -17, 0, -13, [0, '#ffd75e'], [1, '#c4811a']); c.beginPath(); c.roundRect(-33, -16.6, 63, 3.4, 1); c.fill(); c.fillStyle = 'rgba(255,250,220,.7)'; c.fillRect(-32, -16.4, 61, .5);
      [-32, 28].forEach(q => { c.fillStyle = lin(c, q, 0, q + 2, 0, [0, '#ffe08a'], [1, '#a86c14']); c.beginPath(); c.roundRect(q - .4, -28, 2.2, 12, 1); c.fill(); });
      c.fillStyle = lin(c, 14, 0, 27, 0, [0, '#d4a26c'], [1, '#96683a']); c.fillRect(13.5, -31.5, 13, 11); c.fillStyle = '#ecd6a8'; c.fillRect(18.8, -31.5, 2.4, 11); c.fillStyle = 'rgba(255,240,205,.6)'; c.fillRect(13.5, -31.5, 13, .6);
      c.fillStyle = lin(c, -20, 0, 11, 0, [0, '#fffdf8'], [.55, '#e9e3da'], [1, '#aaa299']); c.beginPath(); c.roundRect(-19.5, -51.5, 30, 31, 2.2); c.fill();      /* Waschmaschine */
      c.fillStyle = 'rgba(90,80,72,.25)'; c.fillRect(-19.5, -45, 30, .5); c.fillStyle = '#5d6670'; c.beginPath(); c.roundRect(-17, -49.8, 9, 3, .8); c.fill(); c.fillStyle = '#7ff0b0'; c.fillRect(-16, -48.8, 3, 1); c.fillStyle = '#8c857c'; kreis(c, 5.5, -48.2, 1.9); c.fill(); c.fillStyle = '#fff'; kreis(c, 5.1, -48.6, .9); c.fill();
      c.strokeStyle = lin(c, -14, -43, 5, -24, [0, '#ffffff'], [.5, '#a9a39b'], [1, '#6a645d']); c.lineWidth = 2; c.fillStyle = rad(c, -7, -37, 12, [0, '#7fb6cf'], [.6, '#2b566f'], [1, '#12283a']); kreis(c, -4.5, -33, 9); c.fill(); c.stroke();
      c.fillStyle = 'rgba(214,240,250,.5)'; c.beginPath(); c.arc(-4.5, -33, 7.6, .25, Math.PI - .5); c.fill(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.1; c.beginPath(); c.arc(-4.5, -33, 6.2, 3.4, 4.5); c.stroke();
      c.fillStyle = lin(c, 0, -52, 0, -20, [0, '#ff9a4a'], [1, '#c2521c']); c.fillRect(6.2, -52.2, 2.2, 31.7); c.fillStyle = '#d8d0c4'; c.fillRect(5.6, -29, 3.4, 3.6); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(-18, -51.3, 27, .5);
      c.strokeStyle = '#d6901c'; c.lineWidth = 2; c.beginPath(); c.arc(0, -9, 11, 3.5, 5.92); c.stroke();
    } else if (art === 'taucher') {   /* Boot auf Rädern: Rumpf, Verdeck vorn, Paddel */
      rohr(c, 2.2, [-24, -10], [24, -12]);
      const RUMPF = () => { c.beginPath(); c.moveTo(-36, -31); c.quadraticCurveTo(0, -28.5, 41, -35); c.quadraticCurveTo(33, -13, 14, -10.5); c.lineTo(-24, -10.5); c.quadraticCurveTo(-34, -13, -36, -31); c.closePath(); };
      c.save(); c.translate(-15, -38); c.rotate(-.2); c.fillStyle = lin(c, 0, -1, 0, 1.2, [0, '#e8b878'], [1, '#8a5628']); c.fillRect(-14, -1, 34, 2); c.beginPath(); c.ellipse(-20, 0, 8, 3.4, 0, 0, TAU); c.fillStyle = lin(c, 0, -4, 0, 4, [0, '#ffcf86'], [1, '#b06a2c']); c.fill(); c.strokeStyle = 'rgba(80,40,14,.6)'; c.lineWidth = .5; zug(c, [-27, 0], [-13, 0]); c.stroke(); c.restore();
      c.beginPath(); c.moveTo(-1, -29); c.quadraticCurveTo(1, -50, 13, -51); c.quadraticCurveTo(26, -48, 36, -33); c.closePath(); c.fillStyle = lin(c, 0, -52, 14, -28, [0, '#ffa25a'], [.5, '#d2582a'], [1, '#7c2a18']); c.fill();
      c.strokeStyle = 'rgba(255,232,200,.55)'; c.lineWidth = .8; c.beginPath(); c.moveTo(13, -51); c.quadraticCurveTo(13, -40, 11, -30); c.moveTo(13, -51); c.quadraticCurveTo(22, -42, 25, -32); c.stroke();
      c.fillStyle = '#2a1510'; c.beginPath(); c.moveTo(-1, -29); c.quadraticCurveTo(1, -50, 13, -51); c.quadraticCurveTo(5, -44, 5, -29.5); c.closePath(); c.fill();
      c.fillStyle = lin(c, 0, -35, 0, -10, [0, '#3f7fa6'], [.5, '#1f4f78'], [1, '#0f2840']); RUMPF(); c.fill(); c.save(); RUMPF(); c.clip();
      c.fillStyle = '#efe4cc'; c.beginPath(); c.moveTo(-40, -19); c.quadraticCurveTo(4, -16, 42, -24); c.lineTo(42, -21.4); c.quadraticCurveTo(4, -13.4, -40, -16.4); c.fill(); c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.moveTo(-36, -29); c.quadraticCurveTo(0, -26.5, 40, -33); c.lineTo(38, -29.6); c.quadraticCurveTo(0, -23.6, -35, -26); c.fill(); c.restore();
      c.strokeStyle = lin(c, 0, -37, 0, -29, [0, '#f0c88a'], [1, '#8d5a2b']); c.lineWidth = 2.2; c.beginPath(); c.moveTo(-36.5, -31.2); c.quadraticCurveTo(0, -28.7, 41.5, -35.2); c.stroke();
      c.fillStyle = '#ffd24a'; kreis(c, 36, -30.4, 1.2); c.fill();
    } else if (art === 'kolibri') {
      rohr(c, 2.2, [-28, -11], [28, -12]);
      c.strokeStyle = '#f3ead8'; c.lineWidth = 1; zug(c, [-25, -20], [-27, -62]); c.stroke(); c.fillStyle = lin(c, -27, 0, -9, 0, [0, '#ff8a3c'], [1, '#d9421e']); zug(c, [-27, -62], [-9, -57.5], [-26.4, -51]); c.closePath(); c.fill();
      const huelle = () => { c.beginPath(); c.moveTo(-31, -13); c.quadraticCurveTo(-32, -40, -14, -46); c.quadraticCurveTo(6, -50, 17, -38); c.lineTo(32, -14); c.quadraticCurveTo(31, -11.5, 26, -11.5); c.lineTo(-28, -11.5); c.closePath(); };
      c.fillStyle = lin(c, -20, -48, 10, -10, [0, '#63d6cb'], [.45, '#1f9a96'], [1, '#0c4a52']); huelle(); c.fill(); c.save(); huelle(); c.clip();
      c.fillStyle = lin(c, 0, -24, 0, -11, [0, '#ffc04a'], [1, '#d8701e']); c.beginPath(); c.moveTo(-34, -21); c.quadraticCurveTo(0, -17, 34, -21); c.lineTo(34, -8); c.lineTo(-34, -8); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.moveTo(-34, -34); c.quadraticCurveTo(-26, -48, -6, -48); c.lineTo(-10, -44); c.quadraticCurveTo(-26, -42, -30, -28); c.fill(); c.restore();
      c.beginPath(); c.moveTo(-9, -22); c.quadraticCurveTo(-10, -39, -4, -42); c.quadraticCurveTo(8, -44, 15, -36); c.lineTo(23, -22); c.closePath(); c.fillStyle = lin(c, 0, -42, 0, -22, [0, '#ffe3a8'], [1, '#c98a48']); c.fill(); c.save(); c.clip();      /* Fenster mit Kind */
      c.fillStyle = '#d0402e'; c.beginPath(); c.ellipse(5, -20, 8, 7, 0, 0, TAU); c.fill(); c.fillStyle = '#e2a676'; kreis(c, 6, -29, 5); c.fill(); c.fillStyle = lin(c, 0, -37, 0, -29, [0, '#fff2c0'], [1, '#ffc93c']); c.beginPath(); c.arc(5.6, -30.4, 5.8, 3.05, 6.35); c.fill(); c.fillStyle = '#2a1710'; kreis(c, 8, -29, .7); c.fill(); kreis(c, 4.6, -29, .7); c.fill(); c.strokeStyle = '#8a3020'; c.lineWidth = .7; c.beginPath(); c.arc(6.4, -27.8, 1.8, .4, 2.7); c.stroke(); c.restore();
      c.strokeStyle = '#0c4a52'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-9, -22); c.quadraticCurveTo(-10, -39, -4, -42); c.quadraticCurveTo(8, -44, 15, -36); c.lineTo(23, -22); c.closePath(); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1; zug(c, [14, -34], [19, -25]); c.stroke();
      c.fillStyle = '#fff0c8'; c.beginPath(); c.ellipse(-20, -30, 3.6, 2, -.5, 0, TAU); c.fill(); zug(c, [-17.4, -31.4], [-11.6, -33.4], [-17, -30]); c.fill(); zug(c, [-21, -31], [-25, -37.5], [-18.4, -32]); c.fill();   /* Vogel auf dem Stoff */
    } else if (art === 'streuner') {
      rohr(c, 2.4, [-30, -12], [29, -12]);
      c.fillStyle = lin(c, -28, -44, 24, -10, [0, '#e0694a'], [.5, '#a83a2a'], [1, '#551a18']); c.beginPath(); c.moveTo(-30, -12); c.lineTo(-30, -34); c.quadraticCurveTo(-29, -42, -20, -42); c.lineTo(16, -42); c.quadraticCurveTo(24, -41, 27, -30); c.lineTo(31, -12); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,220,180,.35)'; c.beginPath(); c.roundRect(-27, -41, 42, 1.4, .7); c.fill(); c.fillStyle = 'rgba(255,214,140,.85)'; c.fillRect(-30, -18, 60, 1.6);
      c.fillStyle = '#2a1210'; c.beginPath(); c.roundRect(-13, -37.5, 32, 18.5, 5); c.fill(); c.strokeStyle = '#f0c48a'; c.lineWidth = 1.1; c.stroke();
      c.fillStyle = '#c4c0b8'; [-26, -21.5, -17].forEach(q => { c.fillStyle = 'rgba(20,8,8,.45)'; c.beginPath(); c.roundRect(q, -35, 2.4, 13, 1.2); c.fill(); });
      const fell = '#c98f55', tief = '#8a5a30';      /* Hund schaut aus dem Fenster */
      c.fillStyle = lin(c, -4, -30, 10, -18, [0, '#dba468'], [1, tief]); c.beginPath(); c.moveTo(-6, -19.5); c.quadraticCurveTo(-5, -31, 4, -32); c.quadraticCurveTo(13, -30, 13, -19.5); c.fill(); c.fillStyle = '#2f7a86'; c.beginPath(); c.moveTo(-5, -25); c.quadraticCurveTo(4, -20, 13, -26); c.lineTo(13, -23); c.quadraticCurveTo(4, -17.5, -5.6, -22); c.fill();
      c.fillStyle = lin(c, 0, -47, 0, -27, [0, '#e4b27a'], [1, fell]); c.beginPath(); c.ellipse(5, -37, 8.6, 9, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(8, -39); c.quadraticCurveTo(20, -39, 20.5, -33.5); c.quadraticCurveTo(19, -29.5, 9, -30); c.fill(); c.fillStyle = tief; c.beginPath(); c.moveTo(-1, -45); c.quadraticCurveTo(-9, -44, -7.5, -32); c.quadraticCurveTo(-3, -29, 0, -37); c.fill(); c.fillStyle = '#fff'; kreis(c, 9, -40, 2); c.fill(); c.fillStyle = '#1a0f0a'; kreis(c, 9.5, -40, 1.4); c.fill(); c.beginPath(); c.ellipse(20, -35.4, 2, 1.6, 0, 0, TAU); c.fill(); c.fillStyle = '#e8707a'; c.beginPath(); c.ellipse(14.5, -28.6, 1.8, 3, .1, 0, TAU); c.fill();
    } else if (art === 'sieben') {
      rohr(c, 2.4, [-28, -11], [30, -11]);
      const form = () => { c.beginPath(); c.moveTo(-36, -12); c.quadraticCurveTo(-32, -34, -8, -46); c.quadraticCurveTo(12, -55, 26, -42); c.quadraticCurveTo(35, -32, 33, -14); c.quadraticCurveTo(33, -11, 29, -11); c.lineTo(-33, -11); c.closePath(); };
      c.fillStyle = lin(c, -10, -52, 10, -8, [0, '#fff6e2'], [.55, '#e6cfa6'], [1, '#8f6e48']); form(); c.fill(); c.save(); form(); c.clip(); c.fillStyle = lin(c, 0, -24, 0, -10, [0, '#3f5f96'], [1, '#1b2c50']); c.beginPath(); c.moveTo(-40, -20); c.quadraticCurveTo(0, -25, 40, -21); c.lineTo(40, -6); c.lineTo(-40, -6); c.fill(); c.fillStyle = 'rgba(255,214,130,.9)'; c.beginPath(); c.moveTo(-40, -21.4); c.quadraticCurveTo(0, -26.4, 40, -22.4); c.lineTo(40, -21); c.quadraticCurveTo(0, -25, -40, -20); c.fill(); c.restore();
      c.strokeStyle = '#6b4a2c'; c.lineWidth = 1; c.beginPath(); c.roundRect(3, -41, 19, 28, 6); c.stroke(); c.fillStyle = '#f3e3c4'; c.fillRect(19, -26, 1.8, 3.6);
      const fenster = (x, y, r) => { c.fillStyle = rad(c, x, y, r * 1.2, [0, '#fff3b8'], [.6, '#ffc14a'], [1, '#c4721c']); kreis(c, x, y, r); c.fill(); c.strokeStyle = '#7a4c24'; c.lineWidth = 1.5; c.stroke(); c.lineWidth = .7; zug(c, [x - r, y], [x + r, y]); c.stroke(); zug(c, [x, y - r], [x, y + r]); c.stroke(); };
      fenster(12.5, -33, 5); fenster(-14, -30.5, 6.2); c.fillStyle = '#ffe08a'; c.beginPath(); c.arc(-2, -17.4, 3.4, .5, 4.9); c.quadraticCurveTo(-3, -17, 1, -15.8); c.fill(); [[-9, -15], [-22, -17.4], [-28, -14.6]].forEach(([a, b]) => { kreis(c, a, b, .8); c.fill(); });
      c.fillStyle = '#5a4a3c'; c.fillRect(-1, -53, 3.4, 5); c.fillRect(-2, -54.4, 5.4, 1.8);
    } else if (art === 'barista') {
      rohr(c, 2.4, [-30, -11], [30, -11]);
      [-26, 24].forEach(q => { c.fillStyle = lin(c, q, 0, q + 2.4, 0, [0, '#f0d6a4'], [1, '#8a5c30']); c.fillRect(q, -56, 2.4, 28); });
      c.fillStyle = 'rgba(255,196,104,.28)'; c.fillRect(-24, -48, 48, 19);
      c.fillStyle = lin(c, -14, -42, 6, -30, [0, '#ffffff'], [.4, '#c9ced2'], [1, '#6f7a82']); c.beginPath(); c.roundRect(-16, -43, 19, 14, 2); c.fill(); c.fillStyle = '#3a2418'; c.fillRect(-13, -36.5, 13, 7); c.fillStyle = '#e24a34'; kreis(c, -12, -40, 1.1); c.fill(); c.fillStyle = '#ffd24a'; kreis(c, -8.6, -40, 1.1); c.fill(); c.fillStyle = '#e8edf0'; c.fillRect(-9.5, -36.5, 2, 2.6); c.fillRect(-4.5, -36.5, 2, 2.6); c.fillStyle = '#fff8ea'; c.beginPath(); c.roundRect(-10.5, -32.4, 4, 3, .8); c.fill();
      c.fillStyle = lin(c, 9, -38, 18, -29, [0, '#ffffff'], [1, '#cfc2ae']); c.beginPath(); c.moveTo(8, -37); c.lineTo(18, -37); c.quadraticCurveTo(17.4, -29.4, 15, -29.2); c.lineTo(11, -29.2); c.quadraticCurveTo(8.6, -29.4, 8, -37); c.fill(); c.strokeStyle = '#efe6d6'; c.lineWidth = 1.2; c.beginPath(); c.arc(18.4, -34, 2.2, -1.4, 1.5); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = .9; [11, 15].forEach(q => { c.beginPath(); c.moveTo(q, -39); c.quadraticCurveTo(q - 2, -41.5, q, -43.5); c.quadraticCurveTo(q + 2, -45.5, q, -47.5); c.stroke(); });
      holz(c, -32, -29.5, 64, 3, 1); c.fillStyle = lin(c, 0, -27, 0, -11, [0, '#b5733c'], [1, '#5c321a']); c.beginPath(); c.roundRect(-29, -26.6, 58, 16, 1.6); c.fill(); c.strokeStyle = 'rgba(50,24,10,.6)'; c.lineWidth = .6; c.beginPath(); for (let q = -22; q < 28; q += 7.2) { c.moveTo(q, -26); c.lineTo(q, -11); } c.stroke(); c.fillStyle = '#2b211c'; c.beginPath(); c.roundRect(-25, -24.5, 13, 9.5, 1); c.fill(); c.strokeStyle = '#f0e4cf'; c.lineWidth = .7; [-22, -19.6, -17.2].forEach((b, i) => { zug(c, [-23, b], [-14 - i * 2, b]); c.stroke(); });
      for (let i = 0; i < 6; i++) { const f = i % 2 ? ['#fff6e2', '#cbb48c'] : ['#e8553a', '#9c2c1c'], a = -28 + i * 56 / 6, b = a + 56 / 6, A = -34 + i * 68 / 6, B = A + 68 / 6; c.fillStyle = lin(c, 0, -62, 0, -45, [0, f[0]], [1, f[1]]); c.beginPath(); c.moveTo(a, -61); c.lineTo(b, -61); c.lineTo(B, -49); c.arc((A + B) / 2, -49, 34 / 6, 0, Math.PI); c.closePath(); c.fill(); } c.fillStyle = 'rgba(255,240,210,.8)'; c.fillRect(-28, -61.6, 56, 1);
    } else if (art === 'falter') {   /* Spiel 2: Faltanhänger. Scherengestell, Stoffwanne, Schmetterling */
      rohr(c, 2.2, [-30, -12], [28, -12]);
      const wanne = () => { c.beginPath(); c.moveTo(-34, -46); c.lineTo(32, -46); c.quadraticCurveTo(30, -26, 25, -15); c.lineTo(-27, -15); c.quadraticCurveTo(-32, -26, -34, -46); c.closePath(); };
      c.fillStyle = lin(c, -30, -46, 24, -14, [0, '#c8f06a'], [.5, '#6cb52e'], [1, '#2b5e1c']); wanne(); c.fill(); c.save(); wanne(); c.clip();
      c.strokeStyle = 'rgba(20,60,16,.4)'; c.lineWidth = 1; [-18, 0, 16].forEach(q => { zug(c, [q - 1, -46], [q, -14]); c.stroke(); }); c.fillStyle = 'rgba(255,255,230,.3)'; c.beginPath(); c.moveTo(-34, -44); c.quadraticCurveTo(0, -39, 32, -44); c.lineTo(31, -38); c.quadraticCurveTo(0, -33, -33, -38); c.fill(); c.restore();
      rohr(c, 1.9, [-31, -13], [27, -47]); rohr(c, 1.9, [-31, -47], [27, -13]); rohr(c, 2.6, [-35, -47], [33, -47]);
      c.fillStyle = '#ffd24a'; [[-31, -47], [27, -47], [-2, -30]].forEach(([a, b]) => { kreis(c, a, b, 2.1); c.fill(); });
      c.save(); c.translate(-2, -30); [-1, 1].forEach(q => { c.save(); c.scale(q, 1); c.fillStyle = lin(c, 0, -12, 12, 4, [0, '#ffe9a0'], [1, '#ff8a2c']); c.beginPath(); c.moveTo(1, -1); c.quadraticCurveTo(5, -13, 13, -11); c.quadraticCurveTo(15, -3, 2, 0); c.fill(); c.beginPath(); c.moveTo(1, 0); c.quadraticCurveTo(12, 1, 10, 8); c.quadraticCurveTo(4, 10, 1, 1); c.fill(); c.restore(); }); c.fillStyle = '#2a1a10'; c.beginPath(); c.ellipse(0, -1, 1.3, 6, 0, 0, TAU); c.fill(); c.strokeStyle = '#2a1a10'; c.lineWidth = .7; zug(c, [-3, -11], [0, -6], [3, -11]); c.stroke(); c.restore();
      c.fillStyle = lin(c, -26, 0, -12, 0, [0, '#ffb35a'], [1, '#c85c1e']); kreis(c, -20, -50, 4.6); c.fill(); c.fillStyle = '#4f9a3a'; c.beginPath(); c.moveTo(-9, -47); c.quadraticCurveTo(-12, -62, -4, -60); c.quadraticCurveTo(2, -64, 3, -56); c.quadraticCurveTo(7, -54, 3, -47); c.fill(); c.fillStyle = lin(c, 9, 0, 17, 0, [0, '#e8b26a'], [1, '#9c6428']); c.save(); c.translate(13, -46); c.rotate(.25); c.beginPath(); c.roundRect(-3, -18, 6, 18, 3); c.fill(); c.restore();
    } else if (art === 'pinguin') {   /* Spiel 2: Kühlanhänger, der wie ein Pinguin aussieht. Schnabel in Fahrtrichtung */
      rohr(c, 2.4, [-28, -11], [30, -11]);
      const leib = () => { c.beginPath(); c.moveTo(-31, -13); c.quadraticCurveTo(-37, -40, -20, -54); c.quadraticCurveTo(-2, -64, 17, -56); c.quadraticCurveTo(32, -46, 30, -14); c.quadraticCurveTo(30, -11, 26, -11); c.lineTo(-27, -11); c.quadraticCurveTo(-31, -11, -31, -13); c.closePath(); };
      c.fillStyle = lin(c, 26, -46, 45, -38, [0, '#ffd24a'], [1, '#f0801e']); c.beginPath(); c.moveTo(26, -48); c.quadraticCurveTo(40, -47, 45, -40); c.quadraticCurveTo(36, -37, 27, -37); c.fill(); c.strokeStyle = '#a84e10'; c.lineWidth = .8; c.beginPath(); c.moveTo(28, -42); c.quadraticCurveTo(37, -42, 44, -40); c.stroke();
      c.fillStyle = lin(c, -26, -58, 22, -10, [0, '#5a7f9c'], [.4, '#1f3c56'], [1, '#0a1726']); leib(); c.fill(); c.save(); leib(); c.clip();
      c.fillStyle = lin(c, 0, -54, 0, -10, [0, '#ffffff'], [.6, '#e4eff5'], [1, '#9db6c4']); c.beginPath(); c.moveTo(34, -52); c.quadraticCurveTo(12, -58, 9, -42); c.quadraticCurveTo(-8, -38, -9, -8); c.lineTo(36, -8); c.fill(); c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(-9, -56, 18, 3, -.16, 0, TAU); c.fill(); c.restore();
      c.fillStyle = '#0d1a26'; kreis(c, 18, -47, 3.6); c.fill(); c.fillStyle = '#fff'; kreis(c, 19.2, -48.3, 1.3); c.fill(); c.fillStyle = 'rgba(255,140,110,.5)'; kreis(c, 15, -39.5, 2.8); c.fill();
      c.fillStyle = lin(c, -26, -40, -8, -16, [0, '#3d6482'], [1, '#0b1a29']); c.beginPath(); c.moveTo(-14, -42); c.quadraticCurveTo(-32, -34, -29, -17); c.quadraticCurveTo(-14, -19, -9, -36); c.quadraticCurveTo(-9, -42, -14, -42); c.fill();   /* Flügel */
      c.strokeStyle = 'rgba(60,100,125,.6)'; c.lineWidth = .8; c.beginPath(); c.roundRect(3, -34, 20, 19, 3); c.stroke(); c.strokeStyle = '#2f9ccc'; c.lineWidth = 1.5; for (let k = 0; k < 3; k++) { const w = k * Math.PI / 3, a = 6 * Math.cos(w), b = 6 * Math.sin(w); zug(c, [13 - a, -24.5 - b], [13 + a, -24.5 + b]); c.stroke(); }   /* Klappe mit Schneeflocke */
    } else if (art === 'koenig') {   /* Spiel 2: Solaranhänger mit Krone */
      rohr(c, 2.4, [-30, -12], [29, -12]);
      c.fillStyle = lin(c, -26, -36, 24, -12, [0, '#ffe58c'], [.45, '#f0a92a'], [1, '#8a4c0e']); c.beginPath(); c.moveTo(-31, -36); c.lineTo(30, -36); c.quadraticCurveTo(31, -20, 25, -13); c.lineTo(-26, -13); c.quadraticCurveTo(-32, -20, -31, -36); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,230,.55)'; c.fillRect(-30, -35.4, 59, 1.6);
      c.save(); c.translate(0, -24); c.strokeStyle = '#fff6d0'; c.lineWidth = 1.3; for (let k = 0; k < 10; k++) { const w = k * TAU / 10; zug(c, [7.4 * Math.cos(w), 7.4 * Math.sin(w)], [10.4 * Math.cos(w), 10.4 * Math.sin(w)]); c.stroke(); } c.fillStyle = rad(c, -2, -2, 7, [0, '#ffffff'], [.6, '#ffe07a'], [1, '#ffb52e']); kreis(c, 0, 0, 5.8); c.fill(); c.fillStyle = '#7a4410'; kreis(c, -2, -1, .8); c.fill(); kreis(c, 2, -1, .8); c.fill(); c.strokeStyle = '#7a4410'; c.lineWidth = .9; c.beginPath(); c.arc(0, .4, 2.6, .4, 2.7); c.stroke(); c.restore();
      rohr(c, 1.8, [-24, -36], [-24, -49]); rohr(c, 1.8, [22, -36], [22, -54]);
      c.save(); c.translate(-1, -53); c.rotate(-.1); c.fillStyle = '#dfe9f0'; c.beginPath(); c.roundRect(-37, -3.4, 74, 7, 1.6); c.fill(); c.fillStyle = lin(c, -35, 0, 35, 0, [0, '#4f8ce0'], [.5, '#1c3f8c'], [1, '#0c1c4a']); c.fillRect(-35, -2.4, 70, 5); c.strokeStyle = 'rgba(190,220,255,.75)'; c.lineWidth = .6; for (let q = -25; q < 35; q += 10) { zug(c, [q, -2.4], [q, 2.6]); c.stroke(); } c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(-35, -2.4, 70, 1); c.restore();   /* Solardach */
      c.fillStyle = lin(c, 0, -68, 0, -56, [0, '#fff2b0'], [1, '#e09a1c']); zug(c, [-9, -55.6], [-10.5, -66], [-5, -61], [-1, -68.5], [3, -61.4], [8.5, -67], [7.4, -57]); c.closePath(); c.fill(); c.fillStyle = '#e8483a'; kreis(c, -1, -60, 1.4); c.fill();
      c.strokeStyle = '#2b2119'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(22, -40); c.quadraticCurveTo(33, -34, 36, -15); c.stroke();
    } else if (art === 'rohbau') {
      rohr(c, 2.6, [-31, -13], [26, -13]); rohr(c, 2, [-30, -13], [-30, -36], [24, -36], [24, -13]); rohr(c, 1.6, [-30, -36], [-3, -13], [24, -36]); rohr(c, 1.6, [-3, -36], [-3, -13]);
      c.fillStyle = '#ffd75e'; [[-30, -36], [24, -36], [-3, -36]].forEach(([a, b]) => { kreis(c, a, b, 1.6); c.fill(); }); c.fillStyle = '#ecd9b4'; c.save(); c.translate(24, -30); c.rotate(.12); c.fillRect(-3, 0, 9, 7); c.fillStyle = '#b0402c'; c.fillRect(-1, 2, 5, .8); c.fillRect(-1, 4, 4, .8); c.restore();
    } else {
      rohr(c, 2.4, [-31, -13], [28, -13]); holz(c, -33, -18, 63, 4, 9);
      [[0, 6], [1, 5], [2, 4]].forEach(([r, n]) => { for (let k = 0; k < n; k++) { const a = -22 + r * 4 + k * 8, b = -22.2 - r * 7; c.fillStyle = lin(c, a - 4, b - 4, a + 4, b + 4, [0, '#ffffff'], [.4, '#c3ccd4'], [.7, '#7d8892'], [1, '#d5dde3']); kreis(c, a, b, 4); c.fill(); c.fillStyle = '#241a14'; kreis(c, a, b, 2.5); c.fill(); c.strokeStyle = 'rgba(255,205,140,.7)'; c.lineWidth = .5; c.beginPath(); c.arc(a, b, 2.5, .3, 2); c.stroke(); } });
      c.fillStyle = '#d96a2a'; c.fillRect(-14, -41, 1.8, 23); c.fillRect(8, -41, 1.8, 23);
    }
    laufrad(c, 0, -9, 9, w);
    c.fillStyle = 'rgba(255,60,40,.35)'; kreis(c, -33, -15, 3); c.fill(); c.fillStyle = '#ff5a44'; kreis(c, -33, -15, 1.3); c.fill(); c.restore();
  }
  /* Kartenbild: Lichtkegel über dem Werkstattboden */
  function karte(c, W, H, art) {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#1a1210'], [.72, '#4a2b18'], [.725, '#2a1a12'], [1, '#150d0a']); c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 1; c.beginPath(); for (let k = 1; k < 16; k++) { c.moveTo(W * k / 16, 0); c.lineTo(W * k / 16, H * .72); } c.stroke();
    c.fillStyle = lin(c, 0, 0, 0, H, [0, 'rgba(255,214,140,.5)'], [1, 'rgba(255,190,100,.06)']); zug(c, [W / 2 - 16, 8], [W / 2 + 16, 8], [W / 2 + W * .42, H * .92], [W / 2 - W * .42, H * .92]); c.fill();
    c.fillStyle = rad(c, 0, 0, 1, [0, 'rgba(255,200,120,.5)'], [1, 'rgba(255,190,110,0)']); c.save(); c.translate(W / 2, H * .9); c.scale(W * .44, H * .12); kreis(c, 0, 0, 1); c.fill(); c.restore();
    c.fillStyle = '#0d0806'; c.fillRect(W / 2 - .8, 0, 1.6, 5); c.beginPath(); c.moveTo(W / 2 - 20, 11); c.quadraticCurveTo(W / 2, -4, W / 2 + 20, 11); c.fill(); c.fillStyle = '#fff1c4'; c.beginPath(); c.ellipse(W / 2, 11, 13, 2.6, 0, 0, TAU); c.fill();
    anhaenger(c, W / 2 - 6, H * .9, Math.min((H * .9 - 16) / 60, W / 98), art, .3);
  }


  /* ================= Kulissen ================= */
  const BREIT = 600, MODELLE = ['kolibri', 'streuner', 'packesel', 'taucher', 'sieben', 'barista'], ALLE = ['packesel', 'taucher', 'kolibri', 'barista', 'streuner', 'sieben'];
  const FAHR = { speiche: 'rgba(230,220,205,.55)', reifen: '#0e0b0a', felge: '#b8aea0', rahmen: '#c93f2c', rahmenLicht: '#ffb48a', lampe: '#fff3c8', haut: '#a96c47', hautDunkel: '#5e3a28', hose: '#33415c', hoseDunkel: '#1a2233', schuh: '#e9dfd0', jacke: '#2f8a86', jackeDunkel: '#17484a', jackeLicht: '#a8f0dc', tasche: '#8a4b26', haar: '#1b120e', helm: '#ffd24a', helmStreif: '#8a5f10' };
  function fahrrad(c, x, y, s, t) {   /* im Montageständer */
    c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = c.lineJoin = 'round'; const l = (b, f, ...p) => { c.lineWidth = b; c.strokeStyle = f; zug(c, ...p); c.stroke(); };
    l(4, '#1c1310', [27, -30], [27, 18]); l(4, '#1c1310', [12, 18], [42, 18]); l(3, '#1c1310', [27, -30], [16, -30]);
    [[0, t * 1.3], [58, .4]].forEach(([X, a]) => { c.lineWidth = .5; c.strokeStyle = 'rgba(60,34,18,.9)'; c.beginPath(); for (let k = 0; k < 16; k++) { const w = a + k * TAU / 16; c.moveTo(X, 0); c.lineTo(X + 18 * Math.cos(w), 18 * Math.sin(w)); } c.stroke(); c.lineWidth = 2.8; c.strokeStyle = '#17100d'; kreis(c, X, 0, 18.5); c.stroke(); });
    l(3, '#1f7a78', [0, 0], [24, 0], [15, -33], [0, 0]); l(3.4, '#1f7a78', [16, -28], [46, -30], [24, 0]); l(3, '#1f7a78', [45, -38], [58, 0]); l(2.6, '#17100d', [45, -38], [46, -42], [54, -43]); l(3.6, '#17100d', [8, -37], [20, -37]); l(1.8, '#17100d', [24 - 7 * Math.cos(t * .8), -7 * Math.sin(t * .8)], [24 + 7 * Math.cos(t * .8), 7 * Math.sin(t * .8)]);
    c.restore();
  }
  /* Die Werkstatt, linke untere Ecke im Nullpunkt, 600 breit, 270 hoch */
  function bau(c) {
    const G = 0, x0 = 0, x1 = BREIT, dach = G - 214, n = 5, z = (x1 - x0) / n, tx = x0 + 158, tb = 292, to = G - 142;
    /* Dach mit Oberlichtern */
    for (let i = 0; i < n; i++) { const a = x0 + i * z; c.fillStyle = lin(c, a, 0, a + z, 0, [0, '#120c0e'], [1, '#2d1e1a']); zug(c, [a, dach + 2], [a, dach - 6], [a + z, dach - 50], [a + z, dach + 2]); c.fill();
      c.fillStyle = lin(c, 0, dach - 44, 0, dach, [0, 'rgba(255,205,120,.85)'], [1, 'rgba(255,150,60,.35)']); zug(c, [a + z - 34, dach - 4], [a + z - 34, dach - 30], [a + z - 6, dach - 42], [a + z - 6, dach - 4]); c.fill(); c.strokeStyle = '#17100f'; c.lineWidth = 2; zug(c, [a + z - 20, dach], [a + z - 20, dach - 40]); c.stroke();
      c.strokeStyle = 'rgba(255,190,120,.6)'; c.lineWidth = 1.5; zug(c, [a, dach - 6], [a + z, dach - 50]); c.stroke(); }
    /* Ziegelwand */
    c.fillStyle = lin(c, 0, dach, 0, G, [0, '#3a2420'], [1, '#5c3626']); c.fillRect(x0, dach, x1 - x0, G - dach);
    for (let y = dach, r = 0; y < G; y += 7, r++) for (let x = x0 - (r % 2) * 9, k = 0; x < x1; x += 18, k++) { const q = wirr(r * 71 + k); c.fillStyle = q > .5 ? `rgba(255,170,110,${((q - .5) * .2).toFixed(3)})` : `rgba(10,4,4,${(.06 + q * .3).toFixed(3)})`; const a = Math.max(x, x0), b = Math.min(x + 17, x1); c.fillRect(a, y, b - a, 6); }
    c.fillStyle = '#1b1212'; c.fillRect(x0 - 5, dach - 1, x1 - x0 + 10, 6); c.fillStyle = 'rgba(255,190,120,.5)'; c.fillRect(x0 - 5, dach - 1, x1 - x0 + 10, 1.2);
    /* Fenster */
    [x0 + 28, x0 + 90, x0 + 484, x0 + 540].forEach((x, i) => { c.fillStyle = '#1a1110'; c.fillRect(x - 3, G - 110, 48, 62); c.fillStyle = rad(c, x + 21, G - 96, 60, [0, '#ffdf98'], [1, '#c26a26']); c.fillRect(x, G - 107, 42, 56); c.fillStyle = 'rgba(70,32,12,.75)'; if (i % 2) { c.fillRect(x + 5, G - 68, 32, 17); c.fillRect(x + 12, G - 82, 14, 14); } else { c.beginPath(); c.arc(x + 21, G - 66, 11, 0, TAU); c.fill(); c.fillRect(x + 6, G - 57, 30, 6); }
      c.strokeStyle = '#1a1110'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 21, G - 107); c.lineTo(x + 21, G - 51); c.moveTo(x, G - 80); c.lineTo(x + 42, G - 80); c.stroke(); c.fillStyle = '#6b4a38'; c.fillRect(x - 5, G - 48, 52, 4); });
    /* Halle hinter dem Tor */
    c.fillStyle = '#120b0a'; c.fillRect(tx - 8, to - 8, tb + 16, G - to + 8); c.save(); c.beginPath(); c.rect(tx, to, tb, G - to); c.clip();
    c.fillStyle = lin(c, 0, to, 0, G, [0, '#a85f28'], [.5, '#f2b25c'], [.8, '#d98c3e'], [.805, '#8a5028'], [1, '#c98242']); c.fillRect(tx, to, tb, G - to);
    c.fillStyle = 'rgba(96,48,20,.55)'; c.fillRect(tx + 14, to + 34, 104, 46); c.strokeStyle = '#4d2914'; c.lineWidth = 2.6; c.lineCap = 'round';   /* Werkzeugwand */
    [[24, 0], [38, 1], [52, 2], [66, 0], [80, 1], [96, 2]].forEach(([q, a]) => { const X = tx + q + 4, Y = to + 42; c.beginPath(); c.moveTo(X, Y); c.lineTo(X, Y + 26); c.stroke(); c.beginPath(); if (a === 0) c.arc(X, Y, 4, .8, 5.5); else if (a === 1) { c.moveTo(X - 6, Y); c.lineTo(X + 6, Y); } else c.arc(X, Y + 27, 4, 0, TAU); c.stroke(); });
    c.fillStyle = '#5d3218'; c.fillRect(tx + 8, G - 46, 96, 6); c.fillRect(tx + 14, G - 40, 6, 32); c.fillRect(tx + 90, G - 40, 6, 32); c.fillStyle = '#7c4722'; c.fillRect(tx + 34, G - 40, 40, 22); c.fillStyle = '#2f6f74'; c.fillRect(tx + 24, G - 58, 20, 12); c.fillStyle = '#b53d2a'; c.fillRect(tx + 60, G - 54, 14, 8);
    c.fillStyle = '#6a3a1c'; [30, 58, 86].forEach(d => c.fillRect(tx + tb - 74, to + d, 66, 4)); [[0, 30, '#c98746', 18], [22, 30, '#8f4a24', 14], [42, 30, '#d9a05c', 20], [4, 58, '#2f6f74', 24], [34, 58, '#b9783c', 16], [0, 86, '#a2602e', 20], [26, 86, '#d09048', 28]].forEach(([a, b, f, g]) => { c.fillStyle = f; c.fillRect(tx + tb - 72 + a, to + b - 16, g, 16); });
    c.restore();
    /* Tor oben eingerollt, Kanten im Licht */
    c.fillStyle = '#241817'; c.fillRect(tx - 8, to - 14, tb + 16, 14); c.strokeStyle = 'rgba(255,205,140,.5)'; c.lineWidth = 1; [3, 7, 11].forEach(d => { zug(c, [tx - 8, to - 14 + d], [tx + tb + 8, to - 14 + d]); c.stroke(); }); c.fillStyle = 'rgba(255,214,140,.75)'; c.fillRect(tx - 2, to, 2, G - to); c.fillRect(tx + tb, to, 2, G - to);
    /* Leuchtschrift */
    c.fillStyle = '#160e0f'; c.beginPath(); c.roundRect(tx + 18, dach + 14, tb - 36, 40, 7); c.fill(); c.strokeStyle = 'rgba(255,200,120,.55)'; c.lineWidth = 1.5; c.stroke();
    c.font = '800 31px Bahnschrift, "Arial Narrow", system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#ffb52e'; c.fillStyle = '#ffe9ac'; [26, 12, 4].forEach(b => { c.shadowBlur = b; c.fillText('V E L O T E C', tx + tb / 2, dach + 36); }); c.shadowBlur = 0; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  }
  const strasse = speicher((c, W, H, G, X, s, text, ohneHaus) => {
    const setze = () => { c.translate(X, G); c.scale(s, s); }, tx = X + 158 * s, tb = 292 * s; c.fillStyle = lin(c, 0, 0, 0, G, [0, '#0a0d1c'], [.4, '#241a33'], [.75, '#7a3a34'], [1, '#e08a3e']); c.fillRect(0, 0, W, G);
    for (let k = 0; k < 90; k++) { c.fillStyle = `rgba(255,240,220,${(.15 + wirr(k) * .6).toFixed(2)})`; const r = wirr(k + 500) > .9 ? 1.4 : .7; kreis(c, wirr(k + 100) * W, wirr(k + 200) * G * .5, r); c.fill(); }
    for (let k = 0; k < 26; k++) { c.save(); c.translate(wirr(k + 60) * W * 1.1, G * (.42 + wirr(k + 90) * .34)); c.scale(150 + wirr(k) * 150, 9 + wirr(k + 30) * 10); c.fillStyle = rad(c, 0, 0, 1, [0, k % 3 ? 'rgba(240,140,90,.2)' : 'rgba(40,24,50,.45)'], [1, 'rgba(0,0,0,0)']); kreis(c, 0, 0, 1); c.fill(); c.restore(); }
    [['#3c2230', 40, 74, 0], ['#1d1219', 22, 64, 300]].forEach(([f, h0, dh, sd], e) => { for (let x = -20, k = 0; x < W; k++) { const b = 34 + wirr(k + sd) * 52, h = h0 + wirr(k + sd + 40) * dh * (x > X - 100 ? 1 : .75); c.fillStyle = f; c.fillRect(x, G - h, b, h); if (wirr(k + sd + 9) > .6) { zug(c, [x, G - h], [x + b / 2, G - h - 14], [x + b, G - h]); c.fill(); } if (e) for (let i = 0; i < 12; i++) if (wirr(k * 13 + i) > .66) { c.fillStyle = `rgba(255,206,120,${(.25 + wirr(k + i) * .55).toFixed(2)})`; c.fillRect(x + 7 + (i % 3) * 13, G - h + 9 + Math.floor(i / 3) * 14, 5, 7); } x += b; } });
    if (!ohneHaus) { c.save(); setze(); bau(c); c.restore(); }
    /* nasse Straße mit Spiegelung */
    c.fillStyle = lin(c, 0, G, 0, H, [0, '#2a1c1c'], [.25, '#171014'], [1, '#0a0709']); c.fillRect(0, G, W, H - G);
    if (!ohneHaus) { c.save(); c.beginPath(); c.rect(0, G, W, H - G); c.clip(); c.globalAlpha = .34; c.translate(0, 2 * G + 6); c.scale(1, -1); setze(); bau(c); c.restore(); }
    c.fillStyle = lin(c, 0, G, 0, G + Math.max(190, (H - G) * .95), [0, 'rgba(14,9,12,.15)'], [1, 'rgba(10,7,9,1)']); c.fillRect(0, G, W, H - G);
    if (!ohneHaus) { c.fillStyle = lin(c, 0, G, 0, G + 150, [0, 'rgba(255,186,96,.42)'], [1, 'rgba(255,170,80,0)']); zug(c, [tx, G], [tx + tb, G], [tx + tb + 70, G + 150], [tx - 70, G + 150]); c.fill(); }
    for (let k = 0; k < 60; k++) { c.fillStyle = 'rgba(12,8,10,.35)'; c.fillRect((text ? X - 170 : 0) + wirr(k) * (text ? W - X + 170 : W), G + 4 + wirr(k + 70) * 110, 40 + wirr(k + 9) * 90, 1.5); }
    c.fillStyle = '#4d3830'; c.fillRect(0, G - 1, W, 4); c.fillStyle = 'rgba(255,200,130,.35)'; c.fillRect(text ? X - 190 : 0, G - 1, W, 1);
    if (ohneHaus) { c.fillStyle = 'rgba(12,8,10,.42)'; c.fillRect(0, 0, W, G - 1); }   /* in der Partie tritt der Hintergrund zurück */
    /* links dunkel, damit der Text lesbar bleibt */
    if (text) { c.fillStyle = lin(c, 0, 0, X + 20, 0, [0, 'rgba(10,8,14,.9)'], [.72, 'rgba(10,8,14,.74)'], [1, 'rgba(10,8,14,0)']); c.fillRect(0, 0, X + 20, H); }
  });
/* Straße vor der Werkstatt. G: Höhe des Bodens, x: linke Hauskante, s: Größe. Das Gespann fährt immer von ganz links durch das Bild.
     text: links steht Text, dort bleibt es dunkel, und auch das Gespann ist gedämpft, bis es das Haus erreicht. modell: gezogener Anhänger, sonst bei jeder Fahrt ein anderer */
  function werkstatt(c, W, H, t, { G = H - 44, x = Math.max(16, W / 2 - 640), s = 1.12, text = false, modell } = {}) {
    strasse(c, W, H, G, x, s, text, false); c.save(); c.translate(x, G); c.scale(s, s); haus(c, t); c.restore();
    fahrt(c, W, G, t, 1.18 * s, modell, X => text ? .38 + .62 * Math.min(1, Math.max(0, (X - x + 220) / 200)) : 1);
  }
  /* Hintergrund während der Partie: nur die Straße, ohne Haus und dunkler, mit einem kleineren Gespann am unteren Rand */
  function strecke(c, W, H, t, modell) { const G = H - 30; strasse(c, W, H, G, 0, 1, false, true); fahrt(c, W, G, t, .86, modell, () => 1); }
  /* Gespann der Größe g; klar(X): Deckkraft an der Stelle X */
  function fahrt(c, W, G, t, g, modell, klar) {
    const ab = -120 * g, weg = W - ab + 300, s = t * 46 + 160, X = ab + s % weg, an = klar(X), a = X / (20 * g), art = modell || ALLE[Math.floor(s / weg) % ALLE.length], k = g / 1.18;
    c.save(); c.globalAlpha = an; c.fillStyle = lin(c, X + 60 * k, 0, X + 270 * k, 0, [0, 'rgba(255,240,190,.5)'], [1, 'rgba(255,235,180,0)']); zug(c, [X + 51 * g, G - 53 * g], [X + 270 * k, G - 58 * k], [X + 270 * k, G + 12 * k], [X + 150 * k, G + 10 * k]); c.fill();
    c.save(); c.globalAlpha = an * .22; c.translate(0, 2 * G + 8); c.scale(1, -1); gespann(c, X, G + 2, g, a, FAHR, q => anhaenger(q, 0, 0, .95, art, a * 2.1)); c.restore();
    gespann(c, X, G + 4, g, a, FAHR, q => anhaenger(q, 0, 0, .95, art, a * 2.1)); c.restore();
  }
  /* Bewegtes am Haus: Rauch, Lampen, Fahrrad, Staub, flackernde Schrift */
  function haus(c, t) {
    const G = 0, x0 = 0, tx = 158, tb = 292, to = -142, dach = -214;
    const sx = x0 + 34; c.fillStyle = '#2c1c1b'; c.fillRect(sx, dach - 74, 22, 58); c.fillStyle = 'rgba(255,180,110,.4)'; c.fillRect(sx + 20.6, dach - 72, 1.4, 48); c.fillStyle = '#2c1c1b'; c.fillRect(sx - 3, dach - 78, 28, 6);
    for (let k = 0; k < 6; k++) { const u = (t * .06 + k / 6) % 1; c.fillStyle = `rgba(255,206,170,${(.17 * (1 - u)).toFixed(3)})`; kreis(c, sx + 11 + u * 90 + Math.sin(t * .4 + k) * 6, dach - 84 - u * 70, 7 + u * 24); c.fill(); }
    c.save(); c.beginPath(); c.rect(tx, to, tb, G - to); c.clip();
    [.27, .7].forEach((q, i) => { const X = tx + tb * q, d = Math.sin(t * .8 + i * 2) * .03; c.save(); c.translate(X, to); c.rotate(d); c.fillStyle = lin(c, 0, 14, 0, 150, [0, 'rgba(255,240,190,.5)'], [1, 'rgba(255,220,150,0)']); zug(c, [-12, 16], [12, 16], [66, 150], [-66, 150]); c.fill(); c.fillStyle = '#2a1711'; c.fillRect(-1, 0, 2, 9); c.beginPath(); c.moveTo(-17, 17); c.quadraticCurveTo(0, 0, 17, 17); c.fill(); c.fillStyle = '#fff8dc'; c.beginPath(); c.ellipse(0, 17, 11, 2.6, 0, 0, TAU); c.fill(); c.restore(); });
    fahrrad(c, tx + 128, G - 30, 1.18, t);
    for (let k = 0; k < 16; k++) { const u = (wirr(k) + t * .015 * (1 + wirr(k + 5))) % 1; c.fillStyle = `rgba(255,246,214,${(.5 * Math.sin(u * Math.PI)).toFixed(2)})`; c.fillRect(tx + wirr(k + 20) * tb, G - u * 130, 1.6, 1.6); }
    c.restore();
    if (Math.sin(t * 1.7) + Math.sin(t * 7.3) > 1.92) { c.fillStyle = 'rgba(22,14,15,.45)'; c.beginPath(); c.roundRect(tx + 19, dach + 15, tb - 38, 38, 6); c.fill(); }   /* die Schrift flackert selten */
  }
  const bretter = (c, W, F, ab) => { for (let x = ab % 46 - 46, k = 0; x < W; x += 46, k++) { c.fillStyle = `rgba(${wirr(k) > .5 ? '255,190,120' : '0,0,0'},${(.02 + wirr(k + 40) * .05).toFixed(3)})`; c.fillRect(x, 0, 45, F); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x + 45, 0, 1.4, F); } };
  function plan(c, x, y, b, h) {
    c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(x + 8, y + 9, b, h); c.fillStyle = lin(c, x, y, x + b, y + h, [0, '#2a6099'], [.5, '#1d4a80'], [1, '#12305a']); c.fillRect(x, y, b, h);
    [[60, .16], [12, .06]].forEach(([d, a]) => { c.strokeStyle = `rgba(200,228,255,${a})`; c.lineWidth = 1; c.beginPath(); for (let q = d; q < b; q += d) { c.moveTo(x + q, y); c.lineTo(x + q, y + h); } for (let q = d; q < h; q += d) { c.moveTo(x, y + q); c.lineTo(x + b, y + q); } c.stroke(); });
    c.strokeStyle = 'rgba(214,234,255,.7)'; c.lineWidth = 1.4; c.strokeRect(x + 9, y + 9, b - 18, h - 18); c.strokeRect(x + b - 159, y + h - 47, 150, 38); c.fillStyle = 'rgba(226,240,255,.9)'; c.font = '700 14px Bahnschrift, system-ui'; c.fillText('VELOTEC · PATENT', x + b - 149, y + h - 23);
    [[x + 6, y - 3], [x + b - 30, y - 3]].forEach(([a, d]) => { c.fillStyle = lin(c, 0, d, 0, d + 9, [0, '#ffe08a'], [1, '#a86c14']); c.fillRect(a, d, 24, 9); });
  }
  function regal(c, x, y, b, L) { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x + 5, y + 6, b, 10); c.fillStyle = lin(c, 0, y, 0, y + 9, [0, '#c98a4e'], [1, '#6a3f20']); c.fillRect(x, y, b, 9); L.forEach((m, i) => anhaenger(c, x + b * (i + .5) / L.length, y, .95, m, .4)); }
  /* Konstruktionsbüro (konstruktion): Bauplan mit laufendem Getriebe, davor das Modell unter der Lampe, rechts ein Regal mit Miniaturen */
  const buero = speicher((c, W, H, wahl) => {
    const F = H - 46, M = W / 2; c.fillStyle = lin(c, 0, 0, 0, F, [0, '#100b0b'], [.45, '#21150f'], [1, '#5a3620']); c.fillRect(0, 0, W, F);
    bretter(c, W, F, M);
    c.fillStyle = lin(c, 0, F, 0, H, [0, '#7a4a2a'], [1, '#28170f']); c.fillRect(0, F, W, H - F); c.fillStyle = '#1c110c'; c.fillRect(0, F - 9, W, 9); c.fillStyle = 'rgba(255,205,140,.4)'; c.fillRect(0, F - 9, W, 1); c.fillStyle = 'rgba(0,0,0,.28)'; for (let k = -9; k < 10; k++) { zug(c, [M + k * 90, F], [M + k * 90 + 2, F], [M + k * 150 + 3, H], [M + k * 150, H]); c.fill(); }
    plan(c, ...PLAN(W, H, wahl));
    /* Regal */
    [F - 176, F - 98].forEach((y, r) => regal(c, M + 300, y, 330, MODELLE.slice(r * 3, r * 3 + 3)));
    /* Podest */
    if (wahl) return;
    const px = PODEST(W); c.fillStyle = lin(c, px - 130, 0, px + 130, 0, [0, '#a86f3e'], [.4, '#d9a062'], [1, '#5e3a20']); c.beginPath(); c.roundRect(px - 134, F - 24, 268, 34, 4); c.fill(); c.fillStyle = 'rgba(255,238,205,.7)'; c.fillRect(px - 132, F - 24, 264, 1.6);
  });
  const PLAN = (W, H, wahl) => wahl ? [W / 2 + 206, 46, 430, 212] : [W / 2 - 250, H - 292, 470, 212], PODEST = W => W / 2 - 440;
  function zahnrad(c, x, y, r, n, a) {
    const z = Math.min(9, r * .16), p = TAU / n; c.beginPath();
    for (let k = 0; k < n; k++) [[-.25, r + z], [.25, r + z], [.34, r - z], [.66, r - z]].forEach(([u, q]) => c.lineTo(x + q * Math.cos(a + (k + u) * p), y + q * Math.sin(a + (k + u) * p)));
    c.closePath(); c.moveTo(x + r * .62, y); c.arc(x, y, r * .62, 0, TAU); c.moveTo(x + r * .16, y); c.arc(x, y, r * .16, 0, TAU);
    for (let k = 0; k < 6; k++) { const w = a + k * TAU / 6; c.moveTo(x + r * .16 * Math.cos(w), y + r * .16 * Math.sin(w)); c.lineTo(x + r * .62 * Math.cos(w), y + r * .62 * Math.sin(w)); } c.stroke();
  }
  function getriebe(c, x, y, b, h, t) {
    /* Getriebe im Bauplan, drei Räder im Eingriff */
    c.save(); c.beginPath(); c.rect(x + 10, y + 10, b - 20, h - 20); c.clip(); c.strokeStyle = 'rgba(222,238,255,.8)'; c.lineWidth = 1.4; const N = [26, 15, 11], r = N.map(k => k * 2.6), gx = x + b / 2, gy = y + 112, a1 = t * .1; zahnrad(c, gx, gy, r[0], N[0], a1);
    [[1, -2.7], [2, -.42]].forEach(([i, th]) => { const d = r[0] + r[i]; zahnrad(c, gx + d * Math.cos(th), gy + d * Math.sin(th), r[i], N[i], th + Math.PI + ((th - a1) * N[0] - Math.PI) / N[i]); });
    c.setLineDash([12, 4, 3, 4]); c.strokeStyle = 'rgba(222,238,255,.45)'; zug(c, [gx - 100, gy], [gx + 110, gy]); c.stroke(); zug(c, [gx, gy - 96], [gx, gy + 92]); c.stroke(); c.setLineDash([]); c.restore();
  }
  /* Hintergrund der Stufe Betrieb auf der Startseite: Bretterwand, rechts neben den Kapiteln Bauplan und Regal. (x, y, b, h): freie Fläche neben den Karten */
  const wand = speicher((c, W, H, x, y, b, h) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#0a0709'], [.16, '#1a110d'], [1, '#3d2517']); c.fillRect(0, 0, W, H); bretter(c, W, H, x);
    c.fillStyle = rad(c, x + b / 2, y + h * .35, 520, [0, 'rgba(255,190,110,.34)'], [1, 'rgba(255,170,90,0)']); c.fillRect(0, 0, W, H); c.fillStyle = lin(c, 0, 0, 0, 90, [0, 'rgba(10,7,9,1)'], [1, 'rgba(10,7,9,0)']); c.fillRect(0, 0, W, 90);
    plan(c, x + 6, y + 6, b - 12, 212); regal(c, x + 6, y + h - 22, b - 12, MODELLE.slice(3));
  });
  function betrieb(c, W, H, t, x, y, b, h) { wand(c, W, H, x, y, b, h); getriebe(c, x + 6, y + 6, b - 12, 212, t); }
  function konstruktion(c, W, H, t, { modell } = {}) {
    buero(c, W, H, !modell); const F = H - 46, [x, y, b, h] = PLAN(W, H, !modell), px = PODEST(W);
    getriebe(c, x, y, b, h, t);
    if (!modell) return;   /* auf der Auswahl hängt der Plan oben rechts, das Podest bleibt weg */
    /* Lampe über dem Modell */
    const oben = F - 330; c.save(); c.translate(px, oben); c.rotate(Math.sin(t * .6) * .015); c.fillStyle = lin(c, 0, 20, 0, 330, [0, 'rgba(255,232,170,.5)'], [1, 'rgba(255,205,120,.06)']); zug(c, [-24, 20], [24, 20], [150, 308], [-150, 308]); c.fill(); c.fillStyle = '#120b09'; c.fillRect(-1.5, -oben, 3, oben + 6); c.fillStyle = lin(c, -32, 0, 32, 0, [0, '#3f7a74'], [1, '#153634']); c.beginPath(); c.moveTo(-34, 22); c.quadraticCurveTo(0, -14, 34, 22); c.fill(); c.fillStyle = '#fff6d6'; c.beginPath(); c.ellipse(0, 22, 24, 4.6, 0, 0, TAU); c.fill(); c.restore();
    anhaenger(c, px - 6, F - 24, 2.7, modell, t * .25);
    for (let k = 0; k < 16; k++) { const u = (wirr(k) + t * .012 * (1 + wirr(k + 5))) % 1; c.fillStyle = `rgba(255,246,214,${(.5 * Math.sin(u * Math.PI)).toFixed(2)})`; c.fillRect(px - 110 + wirr(k + 20) * 220, F - 30 - u * 250, 1.7, 1.7); }
  }

  /* ================= Für die Läufe ================= */
  /* Anhänger mit Farbe am Boden: Lichtschein und Balken sagen, was er bringt. (x, y): Aufstandspunkt */
  const fertige = new Map();   /* fertig gezeichnete Anhänger je Modell, Größe und Farbe: Im Lauf stehen bis zu 18 davon im Bild */
  function markiert(c, x, y, s, art, farbe) {
    const f = Math.abs(c.getTransform().a) || 1, key = [art, s.toFixed(3), farbe, f].join(), b = 100 * s, h = 72 * s, u = h - 6;
    if (!fertige.has(key)) {
      if (fertige.size > 24) fertige.clear();
      const l = flaeche(b * f, h * f, () => fertige.delete(key)), z = l.getContext('2d'); z.scale(f, f); z.translate(b / 2, u);
      z.fillStyle = lin(z, 0, -52 * s, 0, 0, [0, farbe + '00'], [1, farbe + '80']); z.fillRect(-34 * s, -52 * s, 68 * s, 52 * s); anhaenger(z, 0, 0, s, art); z.fillStyle = farbe; z.fillRect(-34 * s, 0, 68 * s, Math.max(3, 4 * s)); fertige.set(key, l);
    }
    const l = fertige.get(key); c.drawImage(l, x - b / 2, y - u, l.width / f, l.height / f);
  }
  /* Ein Mensch, 46·s hoch, geht nach rechts; ph: Schrittphase */
  function mensch(c, x, y, s, col, ph) {
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = c.fillStyle = col; c.lineCap = c.lineJoin = 'round'; c.lineWidth = 4; const q = 7 * Math.sin(ph);
    zug(c, [q, 0], [q * .45 + 1.6, -9], [0, -18], [-q * .45 + 1.6, -9], [-q, 0]); c.stroke(); c.lineWidth = 8.5; zug(c, [0, -20], [1, -31]); c.stroke(); c.lineWidth = 3; zug(c, [1, -32], [-q * .7 - 2, -25], [-q * .8 + 2, -20]); c.stroke(); kreis(c, 2.4, -41, 5.4); c.fill(); c.restore();
  }

  /* ================= Leute: je Person ein Gesicht, in allen Kapiteln gleich (Angaben: ../kapitel-baustein/README.md, „Leute“) ================= */
  const LEUTE = {
    buch: { haut: '#e6b48c', haar: '#74432a', kleid: '#3f7886', augen: '#5b7a4a', weich: true, frisur: 'lang', brille: true, tracht: 'blazer' },
    meister: { haut: '#bf8058', haar: '#2b2019', kleid: '#2f5c96', gesicht: 'kantig', frisur: 'seiten', bart: 'stoppeln schnurr', kopf: 'kappe', zeichen: 'V', tracht: 'latz' },
    vertrieb: { haut: '#8a5638', haar: '#21150f', kleid: '#c4513a', weich: true, frisur: 'locken', tracht: 'bluse', schmuck: 'ohrringe' },
    einkauf: { haut: '#edc29c', haar: '#b57b3a', kleid: '#5f7f45', augen: '#4f7488', gesicht: 'rund', frisur: 'kurz', bart: 'voll', tracht: 'hemd' },
    chefin: { haut: '#e6b894', haar: '#bdb6ae', kleid: '#6d4a7d', augen: '#56707e', weich: true, alt: true, frisur: 'welle', tracht: 'blazer', schmuck: 'perlen' },
    bank: { haut: '#d39c74', haar: '#5a4a40', kleid: '#34405a', gesicht: 'kantig', alt: true, frisur: 'kranz', brille: '#6b5a48', tracht: 'anzug', krawatte: '#b23a2c' },
    miete: { haut: '#efc8aa', haar: '#a4452c', kleid: '#8a7340', augen: '#5f7f55', gesicht: 'rund', weich: true, frisur: 'dutt', tracht: 'pulli', schmuck: 'ohrringe' },
    stahl: { haut: '#ab7450', haar: '#33302e', kleid: '#c7762a', gesicht: 'kantig', frisur: 'seiten', bart: 'stoppeln', kopf: 'helm', deck: '#f0b429', tracht: 'weste' },
    kette: { haut: '#ecc19a', haar: '#241c18', kleid: '#1f6f5c', augen: '#4c6a55', frisur: 'scheitel', tracht: 'anzug', krawatte: '#e0a63a' },
    verleih: { haut: '#7a4a30', haar: '#1a1210', kleid: '#d08a2e', gesicht: 'oval', frisur: 'kurz', bart: 'voll', tracht: 'pulli' },
    markt: { haut: '#cf966e', haar: '#2a1c16', kleid: '#3f8f86', weich: true, frisur: 'bob', brille: '#a8382c', tracht: 'pulli' },
    /* nur in Spiel 2 */
    trend: { haut: '#c98d62', haar: '#3a1f4a', kleid: '#d9447a', augen: '#4a6a58', weich: true, frisur: 'bob', brille: '#ffd24a', tracht: 'pulli', schmuck: 'ohrringe' },
    controller: { haut: '#e9c3a2', haar: '#6a4a32', kleid: '#3f5f8a', augen: '#4c6a80', gesicht: 'oval', frisur: 'scheitel', brille: '#1f2d3a', tracht: 'hemd' },
    logistik: { haut: '#9a6440', haar: '#1c1512', kleid: '#e08a1e', gesicht: 'oval', weich: true, frisur: 'zopf', kopf: 'helm', deck: '#f4f6f8', tracht: 'weste' },
    kundin: { haut: '#e2ae88', haar: '#1d1a20', kleid: '#1f4f5c', augen: '#3a5a4a', weich: true, alt: true, frisur: 'dutt', tracht: 'blazer', schmuck: 'perlen ohrringe' },
    ministerin: { haut: '#d8a07a', haar: '#5b2f22', kleid: '#8a2f3f', augen: '#4a5a46', weich: true, frisur: 'bob', tracht: 'blazer', schmuck: 'perlen' },
    zulieferer: { haut: '#e0ab86', haar: '#c9c4bc', kleid: '#5a6f4a', augen: '#4f6a7a', gesicht: 'rund', alt: true, frisur: 'kranz', bart: 'schnurr', tracht: 'latz' },
  };
  /* stift: Werkzeug für die Bilder von Spiel 2 (../velotec-2/bilder.js) */
  return { anhaenger, markiert, karte, werkstatt, strecke, betrieb, konstruktion, mensch, LEUTE, stift: { lin, rad, kreis, zug, wirr, speicher, flaeche, gespann, bau, FAHR, ALLE } };
})();
