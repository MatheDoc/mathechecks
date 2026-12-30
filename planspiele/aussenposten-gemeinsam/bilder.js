'use strict';
/* Alles Gezeichnete des Außenpostens: Module, Stationen, Frachter, Kulissen, Kartenbilder und die Personen (../kapitel-baustein/leute.js).
   Mondwerft: kühles Blaugrau, Licht von links oben. Asteroidengürtel: dunkles Violett und Rost. Unbewegtes liegt in speicher(). Braucht kapitel.js. */
const PostenBilder = (() => {
  const TAU = 2 * Math.PI, { wirr } = Kapitel;
  const FARBEN = { nacht: '#020305', wohn: '#7cc4ff', labor: '#c9a4ff', solar: '#ffd45e', dock: '#7fdcb4', roh: ['#c98a5e', '#9fdcf5', '#d9d3b0'], rand: '#7e97b4', licht: '#ffd58a', rot: '#ff7a8a', orange: '#ffb454' }, F = FARBEN;
  const lin = (c, x0, y0, x1, y1, ...st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; };
  const rad = (c, x, y, r, ...st) => { const g = c.createRadialGradient(x, y, 0, x, y, r); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; };
  const kreis = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); };
  const zug = (c, ...p) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); };
  const kasten = (c, x, y, b, h, r) => { c.beginPath(); c.roundRect(x, y, b, h, r); };
  /* Unbewegtes einmal zeichnen und danach nur noch kopieren. Neu nur, wenn sich Größe, Auflösung oder Lage (p) ändern oder der Browser den Inhalt verwirft. */
  function speicher(male) {
    let key = '', bild = null;
    return (c, W, H, ...p) => {
      const f = Math.abs(c.getTransform().a) || 1, k = [W, H, f.toFixed(3), ...p].join();
      if (k !== key) { const l = document.createElement('canvas'); l.width = Math.ceil(W * f); l.height = Math.ceil(H * f); l.addEventListener('contextlost', () => { if (bild === l) key = ''; }); const x = l.getContext('2d'); x.scale(f, f); male(x, W, H, ...p); bild = l; key = k; }
      c.drawImage(bild, 0, 0, W, H);
    };
  }

  /* ================= Module und Stationen ================= */
  /* Zeichen für ein Modul mit Mittelpunkt (x, y), Größe s; j: 0 Wohnmodul, 1 Labormodul, 2 Solarmodul, 3 Dockmodul; art leer: nur der Umriss, fehlt: roter Umriss */
  function modul(c, x, y, s, j, art) {
    c.save(); c.translate(x, y); c.scale(s / 24, s / 24); c.lineWidth = 1.6; c.lineJoin = 'round'; const voll = !art; c.strokeStyle = art === 'fehlt' ? F.rot : art ? 'rgba(170,200,235,.38)' : '#0a121c'; c.fillStyle = [F.wohn, F.labor, F.solar, F.dock][j]; c.beginPath();
    if (j === 2) { c.rect(-11, -7, 7, 14); c.rect(4, -7, 7, 14); c.rect(-3, -9, 6, 18); } else if (j === 3) { c.arc(0, 0, 10, 0, TAU); } else if (j) { c.moveTo(-6, -9); c.lineTo(6, -9); c.lineTo(10, 0); c.lineTo(6, 9); c.lineTo(-6, 9); c.lineTo(-10, 0); c.closePath(); } else { c.moveTo(-10, 8); c.lineTo(-10, 1); c.arc(0, 1, 10, Math.PI, 0); c.lineTo(10, 8); c.closePath(); }
    if (voll) c.fill(); c.stroke(); if (voll) { c.fillStyle = '#0a121c'; if (j === 2) { c.fillRect(-11, -.8, 7, 1.6); c.fillRect(4, -.8, 7, 1.6); } else if (j === 3) { kreis(c, 0, 0, 5.4); c.fill(); c.fillStyle = F.dock; c.fillRect(-1.2, -9, 2.4, 18); c.fillRect(-9, -1.2, 18, 2.4); } else if (j) { kreis(c, 0, 0, 3.6); c.fill(); } else { kasten(c, -2.6, 1, 5.2, 7, [2.6, 2.6, 0, 0]); c.fill(); c.fillRect(-4, -5, 8, 2); } } c.restore();
  }
  /* Zeichen für ein Bauteil, Mitte (x, y), Größe s; k: 0 Träger, 1 Zelle, 2 Paneel */
  function bauteil(c, x, y, s, k) {
    c.save(); c.translate(x, y); c.scale(s / 24, s / 24); c.lineWidth = 1.5; c.lineJoin = 'round'; c.strokeStyle = '#0a121c';
    if (k === 0) { c.strokeStyle = '#c9d5e4'; c.lineWidth = 2; c.strokeRect(-11, -5, 22, 10); c.lineWidth = 1.3; zug(c, [-11, 5], [-5.5, -5], [0, 5], [5.5, -5], [11, 5]); c.stroke(); }
    else if (k === 1) { c.fillStyle = '#8fd0b4'; kasten(c, -7, -9, 14, 19, 3); c.fill(); c.stroke(); c.fillStyle = '#dbe6f2'; c.fillRect(-3, -12, 6, 3); c.fillStyle = '#0a121c'; zug(c, [1.5, -6], [-4, 2], [-.5, 2], [-1.5, 7], [4, -1], [.5, -1]); c.fill(); }
    else { c.fillStyle = '#4f7fc0'; c.fillRect(-11, -8, 22, 16); c.strokeRect(-11, -8, 22, 16); c.strokeStyle = 'rgba(219,230,242,.75)'; c.lineWidth = 1; [-3.7, 3.7].forEach(d => { zug(c, [d, -8], [d, 8]); c.stroke(); }); zug(c, [-11, 0], [11, 0]); c.stroke(); }
    c.restore();
  }
  function kuppel(c, x, y, r, licht) { c.fillStyle = '#2a3a4e'; c.strokeStyle = F.rand; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, r, Math.PI, 0); c.closePath(); c.fill(); c.stroke(); c.fillStyle = licht; const n = Math.max(1, Math.round(r / 9)); for (let i = 0; i < n; i++) c.fillRect(x + (i - (n - 1) / 2) * 11 - 3, y - r * .42, 6, 5); }
  /* Radioteleskop, Fuß bei (x, y) */
  function schuessel(c, x, y, s = 1, w = -.55) {
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = F.rand; c.fillStyle = '#dbe6f2'; c.lineWidth = 3; zug(c, [-14, 0], [0, -44], [14, 0]); c.stroke(); c.translate(0, -54); c.rotate(w); c.beginPath(); c.moveTo(-46, -8); c.quadraticCurveTo(0, 40, 46, -8); c.closePath(); c.fill(); c.strokeStyle = '#4a6078'; c.lineWidth = 1.5; c.stroke(); zug(c, [0, 12], [0, -34]); c.stroke(); c.fillStyle = F.orange; kreis(c, 0, -35, 4); c.fill(); c.restore();
  }
  function himmel(c, W, H, r = 9) { c.fillStyle = lin(c, 0, 0, 0, H, [0, '#0a1322'], [1, '#04070c']); kasten(c, 0, 0, W, H, r); c.fill(); c.clip(); c.fillStyle = '#fff'; for (let i = 0; i < 46; i++) { c.globalAlpha = .25 + .6 * wirr(i); c.fillRect(wirr(i + 50) * W, wirr(i + 90) * (H - 50), 1.5, 1.5); } c.globalAlpha = 1; }
  function boden(c, W, H, y, f = '#39424e') { c.fillStyle = f; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 12; x += 12) c.lineTo(x, y + 4 * Math.sin(x / 47)); c.lineTo(W, H); c.fill(); }
  /* Karte der Auswahl: die drei Stationen auf dem Mond */
  function station(c, W, H, key) {
    const y = H - 34, m = W / 2, L = F.licht; c.save(); himmel(c, W, H); boden(c, W, H, y);
    if (key === 'farside') { kuppel(c, m - 74, y + 3, 24, L); schuessel(c, m + 48, y + 2); }
    else if (key === 'tycho') { [[-104, 20], [-52, 32], [14, 42], [78, 27], [120, 17]].forEach(([d, r]) => kuppel(c, m + d, y + 4, r, L)); c.strokeStyle = F.rand; zug(c, [m + 14, y - 38], [m + 14, y - 66]); c.stroke(); c.fillStyle = F.rot; kreis(c, m + 14, y - 67, 3); c.fill(); }
    else { for (let i = 0; i < 13; i++) kuppel(c, (i + .5) * W / 13, y - 6, 14 + 12 * wirr(i + 7), L); [[-90, 86], [-58, 60], [-8, 108], [28, 74], [88, 92]].forEach(([d, h]) => { c.fillStyle = '#243346'; c.strokeStyle = F.rand; kasten(c, m + d - 12, y - h, 24, h + 6, [12, 12, 0, 0]); c.fill(); c.stroke(); c.fillStyle = L; for (let k = 0; k * 13 < h - 24; k++) { c.fillRect(m + d - 6, y - h + 16 + k * 13, 4, 5); c.fillRect(m + d + 2, y - h + 16 + k * 13, 4, 5); } }); for (let i = 0; i < 9; i++) kuppel(c, (i + .3) * W / 8.6, y + 9, 13 + 13 * wirr(i + 31), L); }
    c.restore();
  }

  /* ================= Fahrzeuge und Gerät ================= */
  /* Frachter, Triebwerk 18 über (x, y + 18·s) */
  function frachter(c, x, y, flug, s = 1) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (flug) { c.fillStyle = F.orange; [-26, 26].forEach(d => { zug(c, [d - 9, 18], [d, 48], [d + 9, 18]); c.fill(); }); }
    c.fillStyle = '#c9d5e4'; c.strokeStyle = '#0a121c'; c.lineWidth = 2; c.beginPath(); c.moveTo(-46, 18); c.lineTo(-46, -50); c.quadraticCurveTo(-42, -108, 0, -132); c.quadraticCurveTo(42, -108, 46, -50); c.lineTo(46, 18); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#2c4a6b'; kreis(c, 0, -88, 13); c.fill(); c.stroke(); c.fillStyle = '#93a5bb'; c.fillRect(-32, -56, 64, 56); c.strokeRect(-32, -56, 64, 56); c.fillStyle = '#c2622e'; [-1, 1].forEach(d => { zug(c, [46 * d, -16], [66 * d, 26], [46 * d, 18]); c.fill(); c.stroke(); }); c.restore();
  }
  /* kleine Kapsel mit Solarflügeln, zieht in jeder Kulisse durchs Bild */
  const kapsel = (c, x, y) => { c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(x - 5, y - 3, 10, 6); c.fillStyle = 'rgba(111,211,255,.45)'; c.fillRect(x - 21, y - 2, 13, 4); c.fillRect(x + 8, y - 2, 13, 4); };
  /* Modul im Großen, Mitte (x, y), Länge etwa 100·s. band: Farbe der Sorte, kaputt: Wrack mit Riss */
  function rumpf(c, x, y, s, band, w = 0, kaputt = false) {
    c.save(); c.translate(x, y); c.rotate(w); c.scale(s, s); c.lineJoin = 'round'; const metall = kaputt ? ['#a98f8c', '#6b5358', '#2c1f28'] : ['#eef4fa', '#9fb0c4', '#3d4c5f'];
    c.fillStyle = lin(c, 0, -26, 0, 26, [0, metall[0]], [.5, metall[1]], [1, metall[2]]); c.strokeStyle = '#0a121c'; c.lineWidth = 1.5;
    kasten(c, -56, -11, 14, 22, 3); c.fill(); c.stroke(); kasten(c, 42, -11, 14, 22, 3); c.fill(); c.stroke(); kasten(c, -44, -26, 88, 52, 13); c.fill(); c.stroke();
    c.fillStyle = band; c.globalAlpha = kaputt ? .55 : .9; c.fillRect(-30, -25, 9, 50); c.fillRect(21, -25, 9, 50); c.globalAlpha = 1;
    [-10, 10].forEach((d, i) => { c.fillStyle = '#101a26'; kreis(c, d, -3, 7.5); c.fill(); c.fillStyle = kaputt ? '#1c131c' : lin(c, d - 5, -8, d + 5, 3, [0, '#ffe7b0'], [1, '#e79a3e']); if (kaputt && i) c.fillStyle = '#2b1d28'; kreis(c, d, -3, 5.4); c.fill(); });
    if (kaputt) { c.fillStyle = '#120a14'; zug(c, [32, -26], [26, -12], [35, -4], [27, 8], [38, 27], [44, 14], [44, -16]); c.closePath(); c.fill(); c.strokeStyle = '#c96a3c'; c.lineWidth = 1.2; zug(c, [32, -26], [26, -12], [35, -4], [27, 8], [38, 27]); c.stroke(); }
    c.restore();
  }
  /* fremde Bauteile, Mitte (x, y), Größe s; k: 0 Kern, 1 Ring */
  function fremdteil(c, x, y, s, k) {
    c.save(); c.translate(x, y); c.scale(s / 24, s / 24); c.lineWidth = 1.5; c.strokeStyle = '#170b14';
    if (k) { c.strokeStyle = '#170b14'; c.lineWidth = 7.5; kreis(c, 0, 0, 7.5); c.stroke(); c.strokeStyle = '#8fd3e8'; c.lineWidth = 5; kreis(c, 0, 0, 7.5); c.stroke(); c.strokeStyle = '#eafaff'; c.lineWidth = 1.3; c.beginPath(); c.arc(0, 0, 8, 3.4, 4.6); c.stroke(); }
    else { c.fillStyle = '#d98a5c'; zug(c, [0, -11], [9.5, -5.5], [9.5, 5.5], [0, 11], [-9.5, 5.5], [-9.5, -5.5]); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#8fd3e8'; kreis(c, 0, 0, 5); c.fill(); c.stroke(); }
    c.restore();
  }
  /* Fachwerk zwischen zwei Höhen */
  const fachwerk = (c, x, y0, y1, b, n) => { c.strokeRect(x, y0, b, y1 - y0); const h = (y1 - y0) / n; for (let j = 0; j < n; j++) { zug(c, [x, y0 + j * h], [x + b, y0 + (j + 1) * h]); c.stroke(); zug(c, [x + b, y0 + j * h], [x, y0 + (j + 1) * h]); c.stroke(); } };
  const blink = (c, x, y, t, f = '255,90,90') => { c.fillStyle = `rgba(${f},${.25 + .7 * (.5 + .5 * Math.sin(t * 2.2))})`; kreis(c, x, y, 3.5); c.fill(); };

  /* ================= Himmelskörper ================= */
  function erde(c, x, y, r) {
    c.save(); c.fillStyle = rad(c, x, y, r * 1.35, [.7, 'rgba(110,175,240,.32)'], [1, 'rgba(110,175,240,0)']); kreis(c, x, y, r * 1.35); c.fill(); kreis(c, x, y, r); c.clip(); c.fillStyle = rad(c, x - r * .35, y - r * .4, r * 1.6, [0, '#8cc6f4'], [.45, '#2f6cae'], [1, '#0c2140']); c.fillRect(x - r, y - r, 2 * r, 2 * r);
    c.fillStyle = 'rgba(98,150,96,.75)'; [[-.35, -.3, .34, .22, .5], [-.12, .32, .2, .34, -.3], [.42, -.05, .22, .3, .4]].forEach(([a, b, p, q, w]) => { c.beginPath(); c.ellipse(x + a * r, y + b * r, p * r, q * r, w, 0, TAU); c.fill(); });
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineCap = 'round'; [[-.7, -.1, .5], [-.4, .15, .7], [-.2, -.62, .6], [-.55, .55, .8]].forEach(([a, b, l], i) => { c.lineWidth = r * (.05 + .03 * wirr(i)); c.beginPath(); c.moveTo(x + a * r, y + b * r); c.quadraticCurveTo(x + (a + l / 2) * r, y + (b - .14) * r, x + (a + l) * r, y + (b + .04) * r); c.stroke(); });
    c.fillStyle = 'rgba(2,3,8,.74)'; kreis(c, x + r * .62, y + r * .38, r * 1.12); c.fill(); c.restore();
  }
  /* Asteroid: Umriss aus festen Zufallszahlen zu i, Licht von links oben */
  const GESTEIN = ['#c98a62', '#7a4a3e', '#23131c'];
  function fels(c, x, y, r, i, a = 0, flach = .8, [hell, mittel, dunkel] = GESTEIN) {
    const N = 13, P = Array.from({ length: N }, (_, k) => { const w = a + k * TAU / N, q = r * (.8 + .26 * wirr(i * 13 + k)); return [x + Math.cos(w) * q, y + Math.sin(w) * q * flach]; }), mitte = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    c.save(); c.beginPath(); c.moveTo(...mitte(P[N - 1], P[0])); P.forEach((p, k) => c.quadraticCurveTo(...p, ...mitte(p, P[(k + 1) % N]))); c.closePath();
    c.fillStyle = rad(c, x - r * .42, y - r * .5 * flach, r * 1.6, [0, hell], [.42, mittel], [1, dunkel]); c.fill(); c.clip();
    if (r > 14) for (let k = 0; k < Math.min(11, r / 7); k++) { const w = a + TAU * wirr(i * 7 + k * 3), d = r * .72 * Math.sqrt(wirr(i + k * 5 + 60)), q = r * (.06 + .12 * wirr(i + k * 9)), X = x + d * Math.cos(w), Y = y + d * flach * Math.sin(w); c.fillStyle = 'rgba(255,200,160,.16)'; c.beginPath(); c.ellipse(X + q * .16, Y + q * .2 * flach, q * 1.1, q * Math.min(.82, flach * 1.1), 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(16,7,14,.5)'; c.beginPath(); c.ellipse(X, Y, q, q * Math.min(.7, flach), 0, 0, TAU); c.fill(); }
    c.restore();
  }
  const krater = (c, x, y, b, h) => { c.fillStyle = 'rgba(190,210,232,.2)'; c.beginPath(); c.ellipse(x + 1, y + h * .28, b * 1.05, h, 0, 0, TAU); c.fill(); c.fillStyle = lin(c, x - b, y, x + b, y, [0, 'rgba(4,7,12,.75)'], [1, 'rgba(4,7,12,.3)']); c.beginPath(); c.ellipse(x, y, b, h, 0, 0, TAU); c.fill(); };
  const sterne = (c, W, H, n, i0) => { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(255,255,255,${.2 + .6 * wirr(i + i0)})`; const g = .8 + 1.1 * wirr(i + i0 + 200); c.fillRect(wirr(i + i0 + 400) * W, wirr(i + i0 + 700) * H, g, g); } };

  /* ================= Kulissen ================= */
  /* Je Stufe zwei Bilder: In der Auswahl ist Betrieb, während der Fragen (Kapitel.S) bleibt ein ruhiger Blick in die Ferne mit einer kleinen Bewegung. */
  /* Rover mit sechs Rädern, Scheinwerfer nach rechts; (x, y) Mitte unten */
  function rover(c, x, y, s, t, f = '#dbe6f2') {
    c.save(); c.translate(x, y + Math.sin(t * 5) * .5); c.scale(s, s); c.fillStyle = lin(c, 34, 0, 190, 0, [0, 'rgba(255,232,180,.42)'], [1, 'rgba(255,232,180,0)']); zug(c, [34, -21], [190, -40], [190, 6], [34, -15]); c.fill();
    c.strokeStyle = '#0a121c'; c.lineWidth = 1.5; c.fillStyle = lin(c, 0, -36, 0, -8, [0, f], [1, '#5d6f86']); kasten(c, -36, -24, 70, 15, 5); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0, -24); c.lineTo(5, -40); c.lineTo(24, -40); c.quadraticCurveTo(33, -36, 33, -24); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#ffd58a'; zug(c, [9, -26], [12, -37], [23, -37], [28, -26]); c.fill();
    F.roh.forEach((q, i) => { c.fillStyle = q; kasten(c, -34 + i * 11, -33, 10, 9, 1.5); c.fill(); c.stroke(); }); c.strokeStyle = F.rand; c.lineWidth = 1.4; zug(c, [-3, -24], [-3, -50]); c.stroke(); c.fillStyle = F.rot; kreis(c, -3, -51, 1.8); c.fill();
    [-26, 0, 25].forEach(d => { c.fillStyle = '#0d141d'; kreis(c, d, -7, 8); c.fill(); c.strokeStyle = '#8397b0'; c.lineWidth = 1.6; for (let i = 0; i < 3; i++) { const w = t * 2.2 + i * TAU / 6; zug(c, [d - 5.5 * Math.cos(w), -7 - 5.5 * Math.sin(w)], [d + 5.5 * Math.cos(w), -7 + 5.5 * Math.sin(w)]); c.stroke(); } }); c.restore();
  }
  /* Mensch im Raumanzug, Füße bei (x, y); hoch: Höhe über dem Boden, 0 bis 1 */
  function raumanzug(c, x, y, s, hoch = 0) {
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(2,4,8,.45)'; c.beginPath(); c.ellipse(0, 1, 13 - 5 * hoch, 2.6, 0, 0, TAU); c.fill(); c.translate(0, -26 * hoch); c.rotate(.1 * hoch); c.lineCap = 'round';
    const glied = (...p) => { c.strokeStyle = '#4d5d74'; c.lineWidth = 9; zug(c, ...p); c.stroke(); c.strokeStyle = '#e6eef7'; c.lineWidth = 6.5; c.stroke(); }; c.fillStyle = '#7d8fa6'; kasten(c, -13, -37, 9, 20, 3); c.fill();
    glied([-3, -16], [-5 - 4 * hoch, -9], [-5 - 8 * hoch, -3]); glied([4, -16], [6 + 4 * hoch, -9], [5 + hoch, -3]); c.fillStyle = lin(c, -9, 0, 9, 0, [0, '#a9b8ca'], [.5, '#ffffff'], [1, '#c3cfde']); kasten(c, -9, -37, 18, 23, 7); c.fill(); c.fillStyle = F.orange; c.fillRect(-9, -22, 18, 3);
    glied([8, -31], [13, -26 - 8 * hoch], [17, -24 - 16 * hoch]); glied([-7, -31], [-12, -25 - 4 * hoch], [-13, -20 - 10 * hoch]); c.fillStyle = '#f3f7fb'; kreis(c, 0, -45, 10.5); c.fill(); c.fillStyle = lin(c, -6, -52, 8, -38, [0, '#ffe7b0'], [.5, '#d98a3a'], [1, '#4a2a1a']); kreis(c, 2, -45, 7.6); c.fill(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.6; c.beginPath(); c.arc(2, -45, 5.4, 3.5, 4.6); c.stroke(); c.restore();
  }
  /* Raumgleiter mit Triebwerksspur, fliegt nach rechts */
  function gleiter(c, x, y, s, t, f = '159,220,245') {
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = lin(c, -250, 0, -26, 0, [0, `rgba(${f},0)`], [1, `rgba(${f},.6)`]); zug(c, [-26, -3], [-250, 0], [-26, 3.5]); c.fill(); c.fillStyle = `rgba(255,255,255,${.6 + .3 * Math.sin(t * 9)})`; c.beginPath(); c.ellipse(-28, 0, 8, 2.6, 0, 0, TAU); c.fill();
    c.fillStyle = '#5d6f86'; zug(c, [-24, -2], [-34, -17], [-22, -17], [2, -3]); c.fill(); c.fillStyle = lin(c, 0, -8, 0, 8, [0, '#f3f7fb'], [1, '#76889f']); c.beginPath(); c.moveTo(-28, -5); c.lineTo(8, -8); c.quadraticCurveTo(30, -5, 40, 2); c.quadraticCurveTo(24, 7, -28, 5); c.closePath(); c.fill(); c.fillStyle = '#17263a'; c.beginPath(); c.moveTo(10, -6.4); c.quadraticCurveTo(22, -4.5, 28, -1); c.lineTo(10, -1.4); c.fill(); c.fillStyle = '#8c9db4'; zug(c, [-16, 2], [-30, 15], [-18, 15], [12, 3]); c.fill(); c.restore();
  }
  /* Hügelkette mit Lichtkante; h: Höhe, f: Farben oben und unten */
  function kette(c, W, H, y, h, i, [oben, unten, rand]) { const k = X => y - h * (.5 + .3 * Math.sin(X / 173 + i * 2.1) + .16 * Math.sin(X / 61 + i) + .05 * Math.sin(X / 23 + i * 5)); c.beginPath(); c.moveTo(0, H); for (let X = 0; X <= W + 10; X += 10) c.lineTo(X, k(X)); c.lineTo(W + 10, H); c.closePath(); c.fillStyle = lin(c, 0, y - h, 0, y + h * .8, [0, oben], [1, unten]); c.fill(); if (rand) { c.strokeStyle = rand; c.lineWidth = 1.2; c.beginPath(); for (let X = 0; X <= W + 10; X += 10) X ? c.lineTo(X, k(X)) : c.moveTo(X, k(X)); c.stroke(); } }
  const funkeln = (c, W, H, t, i0, n = 26) => { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(235,244,255,${(.45 + .45 * Math.sin(t * (.6 + wirr(i + i0)) + i * 2)).toFixed(2)})`; c.fillRect(wirr(i + i0 + 9) * W, wirr(i + i0 + 60) * H, 2, 2); } };

  const werftFest = speicher((c, W, H, G) => {
    c.fillStyle = lin(c, 0, 0, 0, G, [0, '#070d1a'], [.6, '#0e1c33'], [1, '#1d3656']); c.fillRect(0, 0, W, H); sterne(c, W, G, 170, 0); erde(c, W * .8, 128, 62); kette(c, W, H, G - 6, 62, 1, ['#33435a', '#1c2738', 'rgba(170,200,235,.35)']); kette(c, W, H, G + 4, 26, 4, ['#4a5b73', '#243145', 'rgba(190,215,245,.4)']);
    c.fillStyle = lin(c, 0, G, 0, H, [0, '#6b7b92'], [.4, '#414f65'], [1, '#1c2534']); c.fillRect(0, G, W, H - G); for (let i = 0; i < 22; i++) { const v = wirr(i + 20); krater(c, wirr(i + 3) * W, G + 26 + v * (H - G - 24), (12 + 30 * wirr(i + 8)) * (.5 + v), (2 + 5 * wirr(i + 8)) * (.5 + v)); }
    /* Siedlung links: Kuppeln, Röhre, Schüssel kommt bewegt dazu */
    const x = W * .05; c.fillStyle = '#2a3a4e'; c.strokeStyle = F.rand; c.lineWidth = 1.5; kasten(c, x + 20, G - 9, 190, 11, 5); c.fill(); c.stroke(); [[0, 30], [66, 44], [132, 26], [196, 36]].forEach(([d, r]) => { c.save(); c.shadowColor = 'rgba(255,200,120,.5)'; c.shadowBlur = 10; kuppel(c, x + 20 + d, G + 3, r, F.licht); c.restore(); });
    /* Halle mit offenem Tor */
    const hx = W * .53; c.fillStyle = rad(c, hx - 30, G - 50, 120, [0, '#8fa3ba'], [.5, '#4a5c73'], [1, '#1d2836']); c.strokeStyle = '#0a121c'; c.beginPath(); c.arc(hx, G - 4, 78, Math.PI, 0); c.lineTo(hx + 78, G + 8); c.lineTo(hx - 78, G + 8); c.closePath(); c.fill(); c.stroke(); c.fillStyle = lin(c, 0, G - 44, 0, G + 8, [0, '#ffe2a4'], [1, '#d98a3a']); c.beginPath(); c.arc(hx, G - 4, 42, Math.PI, 0); c.lineTo(hx + 42, G + 8); c.lineTo(hx - 42, G + 8); c.closePath(); c.fill(); c.stroke(); modul(c, hx - 17, G - 6, 27, 0); modul(c, hx + 16, G - 6, 27, 1);
    c.fillStyle = lin(c, 0, G + 8, 0, G + 60, [0, 'rgba(255,196,110,.5)'], [1, 'rgba(255,196,110,0)']); zug(c, [hx - 42, G + 8], [hx + 42, G + 8], [hx + 96, G + 60], [hx - 96, G + 60]); c.fill();
    /* Portalkran, Kisten, Landeplatz */
    const kx = W * .6; c.strokeStyle = '#8397b0'; c.lineWidth = 2; fachwerk(c, kx, G - 112, G + 8, 20, 5); fachwerk(c, kx + 190, G - 112, G + 8, 20, 5); c.fillStyle = lin(c, 0, G - 128, 0, G - 112, [0, '#ffc877'], [1, '#b06a24']); c.fillRect(kx - 20, G - 127, 250, 15); F.roh.forEach((f, i) => { c.fillStyle = lin(c, 0, G - 12, 0, G + 10, [0, f], [1, '#3a3230']); c.strokeStyle = '#0a121c'; c.lineWidth = 1.5; kasten(c, kx + 218 + i * 26, G - 10, 22, 19, 3); c.fill(); c.stroke(); });
    const lx = W * .9; c.fillStyle = 'rgba(4,7,12,.45)'; c.beginPath(); c.ellipse(lx + 8, G + 20, 100, 9, 0, 0, TAU); c.fill(); c.fillStyle = '#4d5d74'; kasten(c, lx - 76, G + 5, 152, 10, 3); c.fill();
  });
  const werftFern = speicher((c, W, H, G) => {
    c.fillStyle = lin(c, 0, 0, 0, G, [0, '#060a13'], [.6, '#0a1424'], [1, '#132640']); c.fillRect(0, 0, W, H); sterne(c, W, G, 120, 300); erde(c, W * .46, G - 34, 96); kette(c, W, H, G - 2, 46, 6, ['#26344a', '#131c2a', 'rgba(150,185,225,.4)']);
    c.fillStyle = lin(c, 0, G, 0, H, [0, '#2f3d52'], [1, '#0e1520']); c.beginPath(); c.moveTo(0, H); for (let X = 0; X <= W + 20; X += 20) c.lineTo(X, G + 5 * Math.sin(X / 210)); c.lineTo(W + 20, H); c.fill(); for (let i = 0; i < 15; i++) { const v = wirr(i + 20); krater(c, wirr(i + 33) * W, G + 16 + v * (H - G - 20), (12 + 26 * wirr(i + 8)) * (.5 + v), (2 + 4 * wirr(i + 8)) * (.5 + v)); }
    [[-30, 8], [-12, 13], [12, 9], [28, 6]].forEach(([d, r]) => { const X = W * .64 + d; c.fillStyle = '#1d2a3c'; c.beginPath(); c.arc(X, G + 2, r, Math.PI, 0); c.fill(); c.fillStyle = 'rgba(255,213,138,.8)'; c.fillRect(X - 2, G - r * .5, 3, 2.4); });
  });
  function werft(c, W, H, t) {
    if (Kapitel.S) { const G = H - 104; werftFern(c, W, H, G); funkeln(c, W, G - 60, t, 900, 18); blink(c, W * .64 - 12, G - 16, t); const b = W + 420; rover(c, (t * 17 + W * .42) % b - 210, G + 44, .72, t, '#aab9cc'); return kapsel(c, (t * 14 + 700) % (W + 260) - 130, 46 + 6 * Math.sin(t / 3)); }
    const G = H - 84, kx = W * .6, lx = W * .9; werftFest(c, W, H, G); funkeln(c, W, G - 90, t, 900); schuessel(c, W * .05 + 290, G + 6, .7, -.5 + .5 * Math.sin(t * .28)); blink(c, W * .05 + 86, G - 43, t, '140,205,255'); blink(c, W * .53, G - 84, t + .7, '140,205,255');
    /* Der Kran trägt ein Modul hin und her */
    const X = kx + 104 + 46 * Math.sin(t / 4), Y = G - 52 + 5 * Math.sin(t / 5.5); c.fillStyle = '#2a3748'; c.fillRect(X - 13, G - 114, 26, 9); c.strokeStyle = '#a9bbd0'; c.lineWidth = 1.3; [-26, 26].forEach(d => { zug(c, [X, G - 105], [X + d, Y - 20]); c.stroke(); }); rumpf(c, X, Y, .74, F.labor, .04 * Math.sin(t * 1.1)); blink(c, kx + 10, G - 132, t); blink(c, kx + 200, G - 132, t + 1.4);
    /* Frachter: steht, hebt ab, kommt zurück */
    const u = t / 36 % 1, h = u < .4 ? 0 : u < .62 ? ((u - .4) / .22) ** 2.2 : u < .78 ? 1 : ((1 - u) / .22) ** 2.2, fy = G - 14 - h * (H + 60); if (h > 0 && h < .5) { c.fillStyle = rad(c, lx, G + 8, 130, [0, `rgba(255,190,110,${(.5 * (1 - 2 * h)).toFixed(2)})`], [1, 'rgba(255,190,110,0)']); c.fillRect(lx - 130, G - 122, 260, 200); for (let i = 0; i < 10; i++) { const q = (t * .9 + i / 10) % 1; c.fillStyle = `rgba(200,212,228,${(.4 * (1 - q) * (1 - 2 * h)).toFixed(2)})`; kreis(c, lx + (i % 2 ? 1 : -1) * (30 + 110 * q), G + 10 - 9 * q * wirr(i), 6 + 13 * q); c.fill(); } } if (h < 1) frachter(c, lx, fy, h > 0, .72);
    const sp = Math.max(0, Math.sin(t * 1.5)); raumanzug(c, W * .4 + 26 * Math.sin(t * .16), G + 40, 1, sp); raumanzug(c, W * .415 + 90, G + 30, .86, 0); rover(c, (t * 34 + W * .2) % (W + 440) - 220, G + 66, 1.05, t); kapsel(c, (t * 22 + 700) % (W + 260) - 130, 40 + 8 * Math.sin(t / 3));
  }

  /* Asteroidengürtel: in der Auswahl die Station in Betrieb, während der Fragen ein dunkler Horizont mit Raumgleiter */
  const weltall = (c, W, H, a) => { c.fillStyle = lin(c, 0, 0, 0, H, [0, '#120a1a'], [.6, '#210f24'], [1, '#0d0812']); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, W * .84, H * .2, W * .5, [0, `rgba(226,104,58,${a})`], [.5, `rgba(150,56,84,${a * .5})`], [1, 'rgba(90,30,60,0)']); c.fillRect(0, 0, W, H); sterne(c, W, H, 150, 500); };
  const guertelband = (c, W, y, n, a) => { for (let i = 0; i < n; i++) { const X = wirr(i + 31) * W, r = .8 + 3 * wirr(i + 211) ** 3; c.fillStyle = `rgba(${170 + 40 * wirr(i)},${100 + 40 * wirr(i)},84,${a * (.4 + wirr(i + 5))})`; c.beginPath(); c.ellipse(X, y - X * .16 + (wirr(i + 77) + wirr(i + 143) - 1) * 120, r * 1.3, r, 0, 0, TAU); c.fill(); } };
  const bergungFest = speicher((c, W, H, G) => {
    weltall(c, W, H, .36); guertelband(c, W, H * .5, 220, .4); const s = W * .86; c.fillStyle = rad(c, s, 118, 150, [0, '#fff3d6'], [.09, '#ffd79a'], [.16, 'rgba(255,170,90,.4)'], [1, 'rgba(255,140,80,0)']); c.fillRect(s - 150, -32, 300, 300);
    fels(c, W * .44, G + W * .17, W * .58, 6, .2, .32, ['#a86a4e', '#63373a', '#24121c']); const y = G + 4, B = (x, w) => { c.strokeStyle = '#d9a27c'; c.lineWidth = 2; zug(c, [x - w, y + 6], [x, y - 104], [x + w, y + 6]); c.stroke(); for (let i = 0; i < 4; i++) { const a = w * (.2 + i * .2), Y = y - 84 + i * 23; zug(c, [x - a, Y], [x + a, Y], [x - a - 5, Y + 23]); c.stroke(); } zug(c, [x, y - 104], [x, y + 10]); c.stroke(); }; B(W * .6, 24);
    [[.33, 32], [.385, 22], [.425, 28], [.52, 20]].forEach(([q, r]) => { const x = W * q; c.fillStyle = lin(c, x - r, 0, x + r, 0, [0, '#a97a72'], [1, '#3b2230']); c.strokeStyle = '#1a0d14'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y + 6, r, Math.PI, 0); c.closePath(); c.fill(); c.stroke(); c.save(); c.shadowColor = 'rgba(255,190,110,.8)'; c.shadowBlur = 9; c.fillStyle = '#ffc27a'; [-1, 0, 1].forEach(k => c.fillRect(x + k * r * .45 - 3, y - 6, 6, 5)); c.restore(); }); frachter(c, W * .24, y + 6, false, .4); c.fillStyle = '#7a5a56'; kasten(c, W * .24 - 40, y + 13, 80, 5, 3); c.fill();
  });
  const bergungFern = speicher((c, W, H, G) => { weltall(c, W, H, .17); guertelband(c, W, H * .86, 150, .28); fels(c, W * .62, H + W * .11, W * .7, 6, .2, .27, ['#5a343a', '#321b24', '#140b12']); c.fillStyle = '#180d14'; [[-26, 9], [-6, 13], [18, 8]].forEach(([d, r]) => { c.beginPath(); c.arc(W * .52 + d, G + 5, r, Math.PI, 0); c.fill(); }); c.fillStyle = 'rgba(255,190,120,.75)'; [-26, -9, -2, 18].forEach(d => c.fillRect(W * .52 + d - 1.5, G - 3, 3, 2.6)); });
  function bergung(c, W, H, t) {
    const G = H - 86, brocken = (n, v0, stoff) => { for (let i = 0; i < n; i++) { const v = .4 + .6 * wirr(i + 40); fels(c, (wirr(i) * (W + 200) + t * v0 * v) % (W + 200) - 100, 60 + wirr(i + 7) * (H - 240), 4 + 13 * v * wirr(i + 3), i + 20, t * .06 * (wirr(i) - .5), .8, stoff); } };
    if (Kapitel.S) { bergungFern(c, W, H, G); funkeln(c, W, H * .7, t, 1200, 14); brocken(5, 4, ['#6d4640', '#40252a', '#1a0e16']); const u = t * 15 + W * .36; return gleiter(c, u % (W + 500) - 200, H - 142 + 7 * Math.sin(t * .4), .72, t, '255,190,130'); }
    bergungFest(c, W, H, G); funkeln(c, W, H * .7, t, 1200); brocken(9, 8); blink(c, W * .6, G - 102, t, '255,166,61'); blink(c, W * .425, G - 20, t + 1, '140,205,255');
    /* Eine Drohne schneidet einen Brocken auf */
    const dx = W * .68 + 16 * Math.sin(t * .5), dy = G - 48 + 8 * Math.sin(t * .8), bx = W * .82, by = G - 18 + 5 * Math.sin(t * .4), an = Math.sin(t * .7) > -.35; fels(c, bx, by, 52, 9, t * .05, .84); const zx = bx - 40, zy = by - 12 + 9 * Math.sin(t * 1.3);
    if (an) { c.strokeStyle = 'rgba(120,230,255,.3)'; c.lineWidth = 7; zug(c, [dx + 26, dy + 8], [zx, zy]); c.stroke(); c.strokeStyle = '#d8faff'; c.lineWidth = 1.8; c.stroke(); c.fillStyle = rad(c, zx, zy, 24, [0, 'rgba(255,240,200,.95)'], [.3, 'rgba(255,170,80,.6)'], [1, 'rgba(255,140,60,0)']); c.fillRect(zx - 24, zy - 24, 48, 48); for (let i = 0; i < 9; i++) { const q = (t * 1.3 + i / 9) % 1, w = 2.4 + 1.7 * wirr(i + Math.floor(t * 1.3 + i / 9) * 3); c.fillStyle = `rgba(255,205,130,${(1 - q).toFixed(2)})`; c.fillRect(zx + Math.cos(w) * 46 * q, zy - Math.sin(w) * 34 * q + 16 * q * q, 2.2, 2.2); } }
    c.save(); c.translate(dx, dy); c.rotate(.08 * Math.sin(t * .8)); c.strokeStyle = '#170b14'; c.lineWidth = 1.5; c.fillStyle = lin(c, 0, -16, 0, 16, [0, '#f0dccd'], [1, '#6d4c4e']); kasten(c, -28, -14, 54, 28, 9); c.fill(); c.stroke(); c.fillStyle = '#23131c'; kasten(c, 2, -9, 18, 12, 4); c.fill(); c.fillStyle = F.orange; c.fillRect(-20, -14, 6, 28); c.fillStyle = '#4a6fa8'; [[-46, -30], [-46, 18]].forEach(([a, b]) => { kasten(c, a + 14, b, 38, 10, 2); c.fill(); c.stroke(); }); c.fillStyle = `rgba(255,190,110,${.55 + .3 * Math.sin(t * 11)})`; c.beginPath(); c.ellipse(-36, 0, 9, 4, 0, 0, TAU); c.fill(); c.restore();
    gleiter(c, (t * 46 + W * .55) % (W + 700) - 200, 74 + 10 * Math.sin(t * .3), .9, t, '255,190,130');
  }
  /* Karte der Auswahl: die drei Asteroiden, nach Größe */
  function asteroid(c, W, H, key) {
    const m = W / 2, G = { gaspra: [34, 12, .62], ida: [62, 9, .46], vesta: [92, 5, .84] }[key]; c.save(); kasten(c, 0, 0, W, H, 9); c.clip(); c.fillStyle = lin(c, 0, 0, W, H, [0, '#160c20'], [.6, '#32162a'], [1, '#170b14']); c.fillRect(0, 0, W, H); sterne(c, W, H, 60, 40);
    const y = key === 'vesta' ? H + 6 : H * .56, r = G[0], o = y - r * G[2] * .86; fels(c, m, y, r, G[1], .35, G[2]); if (key === 'ida') fels(c, m + 104, H * .3, 7, 3);
    const haus = (d, q) => { c.fillStyle = '#3b2230'; c.strokeStyle = '#d9a27c'; c.lineWidth = 1.3; c.beginPath(); c.arc(m + d, o + Math.abs(d) * .12 + 5, q, Math.PI, 0); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#ffc27a'; const n = Math.max(1, Math.round(q / 6)); for (let k = 0; k < n; k++) c.fillRect(m + d + (k - (n - 1) / 2) * 7 - 2, o + Math.abs(d) * .12 - q * .4 + 3, 4, 4); };
    ({ gaspra: [[0, 8]], ida: [[-20, 9], [2, 13], [24, 8]], vesta: [[-50, 11], [-26, 16], [6, 21], [38, 15], [60, 10]] })[key].forEach(q => haus(...q)); c.restore();
  }

  /* Startseite oben: der Mond mit der Werft im Betrieb. G: Horizont, x: linker Rand des freien Platzes neben dem Text */
  const mondFest = speicher((c, W, H, G, x) => {
    c.fillStyle = lin(c, 0, 0, 0, G, [0, '#050912'], [1, '#12233c']); c.fillRect(0, 0, W, H); sterne(c, W, G, 210, 0); erde(c, x + 74, 84, 48);
    /* Oberfläche: rechts im Licht, links dunkel, damit die Schrift lesbar bleibt; nach unten läuft sie ins All aus */
    const kante = X => G + 5 * Math.sin(X / 170 + 1) + 2.5 * Math.sin(X / 47), form = () => { c.beginPath(); c.moveTo(0, H); for (let X = 0; X <= W + 20; X += 20) c.lineTo(X, kante(X)); c.lineTo(W + 20, H); c.closePath(); };
    c.save(); c.shadowColor = 'rgba(150,190,235,.55)'; c.shadowBlur = 18; form(); c.fillStyle = lin(c, 0, G, 0, H, [0, '#7f8fa3'], [.16, '#55637a'], [.55, '#2a3446'], [1, '#0a0e17']); c.fill(); c.restore(); c.save(); form(); c.clip();
    for (let i = 0; i < 46; i++) { const v = wirr(i + 20), Y = G + 14 + v * v * (H - G - 60), q = .35 + 1.5 * (Y - G) / (H - G); krater(c, wirr(i + 3) * W, Y, (10 + 34 * wirr(i + 8)) * q, (2.4 + 6 * wirr(i + 8)) * q); }
    krater(c, W - 205, G + 178, 150, 34); c.fillStyle = lin(c, 0, 0, W, 0, [0, 'rgba(5,8,14,.86)'], [.5, 'rgba(5,8,14,.62)'], [.72, 'rgba(5,8,14,.06)'], [1, 'rgba(5,8,14,.2)']); c.fillRect(0, G - 10, W, H); c.fillStyle = lin(c, 0, H - 150, 0, H, [0, 'rgba(7,10,16,0)'], [1, '#0b0a14']); c.fillRect(0, H - 150, W, 150); c.restore();
    /* Halle mit offenem, erleuchtetem Tor */
    const hx = x + 92; c.fillStyle = rad(c, hx - 30, G - 60, 130, [0, '#8fa3ba'], [.5, '#4a5c73'], [1, '#1d2836']); c.strokeStyle = '#0a121c'; c.lineWidth = 1.5; c.beginPath(); c.arc(hx, G - 14, 78, Math.PI, 0); c.lineTo(hx + 78, G + 4); c.lineTo(hx - 78, G + 4); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(10,18,28,.4)'; [-52, -26, 0, 26, 52].forEach(d => { c.beginPath(); c.ellipse(hx, G - 14, Math.abs(d) || .5, 78, 0, d < 0 ? Math.PI : 1.5 * Math.PI, d < 0 ? 1.5 * Math.PI : TAU); c.stroke(); });
    c.fillStyle = lin(c, 0, G - 52, 0, G + 4, [0, '#ffe2a4'], [1, '#d98a3a']); c.beginPath(); c.arc(hx, G - 14, 40, Math.PI, 0); c.lineTo(hx + 40, G + 4); c.lineTo(hx - 40, G + 4); c.closePath(); c.fill(); c.stroke(); modul(c, hx - 16, G - 9, 26, 0); modul(c, hx + 15, G - 9, 26, 1);
    c.fillStyle = lin(c, 0, G + 4, 0, G + 56, [0, 'rgba(255,196,110,.42)'], [1, 'rgba(255,196,110,0)']); zug(c, [hx - 40, G + 4], [hx + 40, G + 4], [hx + 88, G + 56], [hx - 88, G + 56]); c.fill();
    /* Portalkran */
    const kx = x + 215; c.strokeStyle = '#8397b0'; c.lineWidth = 2; fachwerk(c, kx, G - 146, G + 5, 22, 6); fachwerk(c, kx + 190, G - 146, G + 5, 22, 6); c.fillStyle = lin(c, 0, G - 166, 0, G - 146, [0, '#ffc877'], [1, '#b06a24']); c.fillRect(kx - 22, G - 164, 256, 16); c.fillStyle = 'rgba(20,14,8,.55)'; for (let i = 0; i < 16; i++) { zug(c, [kx - 22 + i * 16, G - 148], [kx - 14 + i * 16, G - 164], [kx - 8 + i * 16, G - 164], [kx - 16 + i * 16, G - 148]); c.fill(); }
    /* Landeplatz mit Frachter, davor Kisten mit den drei Rohstoffen */
    const fx = Math.min(W - 76, x + 540); c.fillStyle = 'rgba(4,7,12,.45)'; c.beginPath(); c.ellipse(fx + 26, G + 12, 96, 9, 0, 0, TAU); c.fill(); c.fillStyle = '#4d5d74'; kasten(c, fx - 70, G - 3, 140, 9, 3); c.fill(); frachter(c, fx, G - 26, false, 1.12);
    F.roh.forEach((f, i) => { c.fillStyle = lin(c, 0, G - 14, 0, G + 8, [0, f], [1, '#3a3230']); c.strokeStyle = '#0a121c'; kasten(c, kx + 38 + i * 27, G - 14, 23, 20, 3); c.fill(); c.stroke(); });
  });
  function mond(c, W, H, t, { G, x }) {
    mondFest(c, W, H, G, x); const kx = x + 215, X = kx + 106 + 48 * Math.sin(t / 5), w = .035 * Math.sin(t * 1.1), Y = G - 82 + 6 * Math.sin(t / 7);
    c.fillStyle = '#2a3748'; c.fillRect(X - 13, G - 151, 26, 9); c.strokeStyle = '#a9bbd0'; c.lineWidth = 1.3; [-26, 26].forEach(d => { zug(c, [X, G - 142], [X + d, Y - 22]); c.stroke(); }); rumpf(c, X, Y, .84, F.wohn, w);
    blink(c, kx + 11, G - 170, t); blink(c, kx + 201, G - 170, t + 1.4); blink(c, x + 92, G - 95, t + .7, '140,205,255'); kapsel(c, (t * 22 + W * .62) % (W + 260) - 130, 24 + 6 * Math.sin(t / 3));
    /* neben den Karten: Rover, Schüssel, jemand hüpft */
    if (W > 1180) { const l = 900, b = W - l + 260, X = l - 100 + (t * 24 + 190) % b, a = Math.min(1, Math.max(0, (X - l) / 70)); c.save(); c.globalAlpha = a; rover(c, X, G + 262, 1.25, t); c.restore(); raumanzug(c, W - 118, G + 118, 1.05, Math.max(0, Math.sin(t * 1.4))); schuessel(c, W - 250, G + 96, .72, -.4 + .45 * Math.sin(t * .25)); }
  }

  /* Startseite unten: der Asteroidengürtel als Ausblick. frei { x, y, b, h }: Fläche rechts neben den Karten, dort der Blickfang */
  const guertelFest = speicher((c, W, H, x, y, b, h) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#0b0a14'], [.22, '#1b0f24'], [.7, '#2a1322'], [1, '#130910']); c.fillRect(0, 0, W, H); const m = b > 0 ? x + b * .5 : W * .8, n = y + h * .46;
    c.fillStyle = rad(c, m, n, 520, [0, 'rgba(206,98,54,.36)'], [.5, 'rgba(128,48,78,.2)'], [1, 'rgba(60,20,60,0)']); c.fillRect(0, 0, W, H); sterne(c, W, H, 170, 900);
    /* ferner Teil des Gürtels: ein Band aus Staub und Brocken quer über die Seite */
    for (let i = 0; i < 260; i++) { const X = wirr(i + 31) * W, q = wirr(i + 77) + wirr(i + 143) - 1, r = .8 + 3.6 * wirr(i + 211) ** 3; c.fillStyle = `rgba(${170 + 50 * wirr(i)},${104 + 40 * wirr(i)},${88 + 30 * wirr(i)},${.22 + .4 * wirr(i + 5)})`; c.beginPath(); c.ellipse(X, H * .62 - X * .2 + q * 120 + 40, r * 1.3, r, wirr(i) * 3, 0, TAU); c.fill(); }
    c.fillStyle = lin(c, 0, 0, 0, 170, [0, '#0b0a14'], [1, 'rgba(11,10,20,0)']); c.fillRect(0, 0, W, 170);   /* weicher Übergang vom Mond */
    if (b < 240) return;
    /* Asteroid mit Bohrturm und kleiner Station */
    const r = Math.min(b * .42, h * .47), ax = x + b * .52, ay = y + h * .62; fels(c, ax, ay, r, 5, .3, .72);
    const oben = ay - r * .66, bx = ax - r * .2; c.strokeStyle = '#d9a27c'; c.lineWidth = 2; zug(c, [bx - 20, oben + 8], [bx, oben - 74], [bx + 20, oben + 8]); c.stroke(); [[-15, -12], [-10, -32], [-5, -52]].forEach(([d, e]) => { zug(c, [bx + d, oben + e], [bx - d, oben + e], [bx + d + 5, oben + e - 20]); c.stroke(); }); zug(c, [bx, oben - 74], [bx, oben + 16]); c.stroke();
    [[46, 24], [84, 16]].forEach(([d, q]) => { c.fillStyle = lin(c, bx + d - q, 0, bx + d + q, 0, [0, '#a97a72'], [1, '#3b2230']); c.strokeStyle = '#1a0d14'; c.lineWidth = 1.5; c.beginPath(); c.arc(bx + d, oben + 11 + d * .06, q, Math.PI, 0); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#ffc27a'; [-1, 0, 1].slice(q < 20 ? 1 : 0).forEach(k => c.fillRect(bx + d + k * 11 - 3, oben + d * .06 + 1, 6, 5)); });
    frachter(c, ax - r * .62, oben + 14, false, .42);
  });
  function guertel(c, W, H, t, { x, y, b, h }) {
    guertelFest(c, W, H, Math.round(x), Math.round(y), Math.round(b), Math.round(h));
    for (let i = 0; i < 9; i++) { const v = .3 + .7 * wirr(i + 40), X = (wirr(i) * (W + 200) + t * 7 * v) % (W + 200) - 100; fels(c, X, 40 + wirr(i + 7) * (H - 90), 5 + 17 * v * wirr(i + 3), i + 20, t * .08 * (wirr(i) - .5)); }
    if (b < 240) return;
    const r = Math.min(b * .42, h * .47); blink(c, x + b * .52 - r * .2, y + h * .62 - r * .66 - 77, t, '255,166,61'); rumpf(c, x + b * .8, y + 46 + 5 * Math.sin(t / 2.6), .74, F.labor, -.42 + .1 * Math.sin(t / 6), true); fels(c, x + b * .12, y + h * .2 + 4 * Math.sin(t / 3), 21, 3, t * .06);
  }

  /* ================= Kartenbilder der Startseite ================= */
  function wellen(c, x, y, a, f) { c.strokeStyle = f; c.lineWidth = 2.4; c.lineCap = 'round'; [16, 29, 42].forEach((r, i) => { c.globalAlpha = 1 - i * .27; c.beginPath(); c.arc(x, y, r, a - .55, a + .55); c.stroke(); }); c.globalAlpha = 1; }
  const KARTEN = {
    /* zwei Stationen funken zugleich, die Werft in der Mitte hört zu */
    funksprueche(c, W, H) {
      const y = H - 32, m = W / 2; himmel(c, W, H, 0); erde(c, W - 52, 34, 19); boden(c, W, H, y, lin(c, 0, y - 6, 0, H, [0, '#77869a'], [1, '#2b3442']));
      kuppel(c, 58, y + 3, 28, F.licht); kuppel(c, 100, y + 5, 16, F.licht); [[W - 92, 20], [W - 56, 30], [W - 20, 18]].forEach(([x, r]) => kuppel(c, x, y + 4, r, F.licht)); c.strokeStyle = F.rand; c.lineWidth = 2; [[58, 25], [W - 56, 26]].forEach(([x, h]) => { zug(c, [x, y - h], [x, y - h - 26]); c.stroke(); });
      wellen(c, 58, y - 54, -.25, F.orange); wellen(c, W - 56, y - 55, Math.PI + .25, '#7cc4ff'); c.fillStyle = F.orange; kreis(c, 58, y - 54, 4); c.fill(); c.fillStyle = '#7cc4ff'; kreis(c, W - 56, y - 55, 4); c.fill(); schuessel(c, m, y + 2, 1.12, 0);
    },
    /* Modul auf der Frachtwaage */
    tonne(c, W, H) {
      const y = H - 30, m = W / 2; himmel(c, W, H, 0); boden(c, W, H, y, lin(c, 0, y - 6, 0, H, [0, '#77869a'], [1, '#2b3442'])); c.strokeStyle = '#0a121c'; c.lineWidth = 1.5; c.fillStyle = lin(c, 0, y - 26, 0, y + 2, [0, '#a9b8ca'], [1, '#475569']); kasten(c, m - 104, y - 24, 164, 11, 3); c.fill(); c.stroke(); kasten(c, m - 84, y - 13, 124, 17, 3); c.fill(); c.stroke();
      rumpf(c, m - 22, y - 58, 1.24, F.labor); c.strokeStyle = '#8397b0'; c.lineWidth = 5; zug(c, [m + 92, y + 2], [m + 92, y - 60]); c.stroke(); c.fillStyle = '#0b131d'; c.strokeStyle = '#8397b0'; c.lineWidth = 2.5; kasten(c, m + 52, y - 104, 82, 46, 7); c.fill(); c.stroke(); c.textAlign = 'center'; c.fillStyle = F.orange; c.font = '700 23px Consolas, monospace'; c.fillText('51 t', m + 93, y - 73); c.textAlign = 'left';
    },
    /* treibendes Wrack im Scheinwerfer des Rovers */
    strandgut(c, W, H) {
      c.fillStyle = lin(c, 0, 0, W, H, [0, '#160c20'], [.6, '#32162a'], [1, '#170b14']); c.fillRect(0, 0, W, H); sterne(c, W, H, 60, 40); fels(c, W - 34, H - 10, 62, 9, .4); fels(c, 40, 26, 17, 12); fels(c, W * .66, 24, 9, 14);
      const x = 66, y = H - 44; c.fillStyle = lin(c, x, 0, W * .74, 0, [0, 'rgba(255,214,150,.42)'], [1, 'rgba(255,214,150,0)']); zug(c, [x + 24, y - 3], [W * .76, 8], [W * .76, H - 14]); c.closePath(); c.fill(); rumpf(c, W * .56, H * .46, 1.12, F.wohn, -.3, true);
      c.fillStyle = lin(c, 0, y - 18, 0, y + 18, [0, '#d9c4b6'], [1, '#5a3f43']); c.strokeStyle = '#170b14'; c.lineWidth = 1.5; kasten(c, x - 30, y - 16, 54, 30, 9); c.fill(); c.stroke(); c.fillStyle = '#23131c'; kasten(c, x - 2, y - 11, 19, 12, 4); c.fill(); c.fillStyle = '#ffe2a4'; kreis(c, x + 24, y - 2, 4.5); c.fill(); c.fillStyle = '#c2622e'; c.fillRect(x - 40, y - 7, 10, 5); c.fillRect(x - 40, y + 3, 10, 5);
    },
    /* Start vom Asteroiden, daneben die leeren Tanks */
    abflug(c, W, H) {
      c.fillStyle = lin(c, 0, 0, 0, H, [0, '#160c20'], [.7, '#4a1f30'], [1, '#6d2f2c']); c.fillRect(0, 0, W, H); sterne(c, W, H * .7, 60, 70); c.fillStyle = 'rgba(255,190,130,.9)'; kreis(c, W - 62, 38, 7); c.fill(); c.fillStyle = rad(c, W - 62, 38, 46, [0, 'rgba(255,180,120,.5)'], [1, 'rgba(255,180,120,0)']); kreis(c, W - 62, 38, 46); c.fill(); fels(c, W * .5, H + 128, W * .62, 6, .2, .5);
      const x = W * .56, y = 104; c.fillStyle = lin(c, 0, y, 0, H - 14, [0, 'rgba(255,214,150,.75)'], [1, 'rgba(255,150,80,0)']); zug(c, [x - 20, y], [x + 20, y], [x + 46, H - 14], [x - 46, H - 14]); c.fill(); frachter(c, x, y - 14, true, .66);
      [0, 1, 2].forEach(i => { const X = 56 + i * 36, Y = H - 74; c.fillStyle = 'rgba(16,8,14,.8)'; c.strokeStyle = '#d9a27c'; c.lineWidth = 1.8; kasten(c, X, Y, 26, 48, 6); c.fill(); c.stroke(); c.fillStyle = F.roh[i]; c.fillRect(X + 3, Y + 41, 20, 3.5); });
    },
  };
  const karte = key => (c, W, H) => { c.save(); KARTEN[key](c, W, H); c.restore(); };

  /* ================= Leute ================= */
  const LEUTE = {
    chefin: { haut: '#c98f68', haar: '#2b2019', kleid: '#28507f', weich: true, frisur: 'dutt', tracht: 'uniform' },
    lager: { haut: '#e9b58c', haar: '#7d6a58', kleid: '#7a5a2c', augen: '#56707e', gesicht: 'rund', alt: true, frisur: 'kurz', bart: 'voll', tracht: 'weste' },
    technik: { haut: '#8a5a3c', haar: '#1b1310', kleid: '#c2622e', weich: true, frisur: 'zopf', kopf: 'helm', deck: '#f2f4f6', tracht: 'uniform', besatz: '#dbe6f2' },
    funk: { haut: '#f0c9a4', haar: '#a8643a', kleid: '#3f6f5f', augen: '#5f7f55', frisur: 'kurz', kopf: 'funk', tracht: 'pulli' },
    pilot: { haut: '#e8b88f', haar: '#3a2a20', kleid: '#56437f', weich: true, frisur: 'lang', brille: true, tracht: 'uniform', besatz: '#c9b8f2' },
  };

  return { FARBEN, LEUTE, modul, bauteil, fremdteil, wrack: rumpf, fels, sterne, bergung, asteroid, station, frachter, werft, mond, guertel, karte };
})();
