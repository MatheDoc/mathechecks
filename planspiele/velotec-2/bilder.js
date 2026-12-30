'use strict';
/* Alles Gezeichnete von Velotec, Spiel 2: „Blaue Stunde“. Dieselbe plastische Zeichenweise und derselbe Goldton wie in Spiel 1, aber Glas, Stahl und Lichter einer Großstadt.
   Die Firma ist gewachsen: Konzernzentrale (Startseite), Fertigungshalle (Stufe Fabrik), oberste Etage (Stufe Konzern), dazu die Helme.
   Braucht ../velotec-gemeinsam/bilder.js (Anhänger, Gespann, die alte Werkstatt). Unbewegtes liegt in speicher() oder stueck(). */
const VeloBilder2 = (() => {
  const { anhaenger, stift } = VeloBilder, { lin, rad, kreis, zug, wirr, speicher, gespann, bau, FAHR, ALLE, flaeche: puffer } = stift, TAU = 2 * Math.PI, SCHRIFT = '800 40px Bahnschrift, "Arial Narrow", system-ui', GOLD = '#ffd24a';
  const strich = (c, b, f, ...p) => { c.lineWidth = b; c.strokeStyle = f; zug(c, ...p); c.stroke(); };
  const flaeche = (c, f, ...p) => { c.fillStyle = f; zug(c, ...p); c.closePath(); c.fill(); };
  const schein = (c, x, y, rx, ry, f, a = 1) => { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(rx, ry); c.fillStyle = rad(c, 0, 0, 1, [0, f], [1, f.slice(0, 7) + '00']); kreis(c, 0, 0, 1); c.fill(); c.restore(); };
  /* Kleines Bild einmal zeichnen, danach kopieren: Kasten b × h, Nullpunkt bei (ox, oy), gesetzt auf (x, y) in Größe s */
  const stuecke = new Map();
  function stueck(c, name, x, y, s, [b, h, ox, oy], male) {
    const f = (Math.abs(c.getTransform().a) || 1) * s, key = name + f.toFixed(3);
    if (!stuecke.has(key)) { if (stuecke.size > 60) stuecke.clear(); const l = puffer(b * f, h * f, () => stuecke.delete(key)), z = l.getContext('2d'); z.scale(f, f); z.translate(ox, oy); male(z); stuecke.set(key, l); }
    c.drawImage(stuecke.get(key), x - ox * s, y - oy * s, b * s, h * s);
  }
  const wagen = (c, art, x, y, s) => stueck(c, 'w' + art, x, y, s, [100, 72, 50, 66], z => anhaenger(z, 0, 0, 1, art, .3));

  /* ================= Himmel und Stadt ================= */
  function himmel(c, W, G, gx) {
    c.fillStyle = lin(c, 0, 0, 0, G, [0, '#040814'], [.38, '#0b2140'], [.7, '#1f5273'], [.88, '#b8705c'], [1, '#ffb566']); c.fillRect(0, 0, W, G);
    schein(c, gx, G, W * .5, G * .62, '#ffb45c', .55);
    for (let k = 0; k < 130; k++) { c.fillStyle = `rgba(225,240,255,${(.15 + wirr(k) * .65).toFixed(2)})`; kreis(c, wirr(k + 100) * W, wirr(k + 200) * G * .55, wirr(k + 500) > .9 ? 1.3 : .65); c.fill(); }
    for (let k = 0; k < 24; k++) schein(c, wirr(k + 60) * W * 1.1, G * (.4 + wirr(k + 90) * .42), 130 + wirr(k) * 180, 5 + wirr(k + 30) * 9, k % 3 ? '#ff9d78' : '#0a1c36', k % 3 ? .2 : .5);
  }
  /* Eine Reihe Hochhäuser, Unterkante G */
  function stadt(c, x0, x1, G, h0, dh, farbe, licht, sd) {
    for (let x = x0, k = sd; x < x1; k++) {
      const b = 26 + wirr(k) * 44, h = h0 + wirr(k + 40) ** 2 * dh, y = G - h, art = wirr(k + 9);
      c.fillStyle = lin(c, x, 0, x + b, 0, [0, farbe[0]], [1, farbe[1]]);
      if (art > .72) { zug(c, [x, G], [x, y + 14], [x + b, y - 6], [x + b, G]); c.fill(); } else { c.fillRect(x, y, b, h); if (art < .3) { c.fillRect(x + b * .2, y - 9, b * .6, 9); c.fillRect(x + b / 2 - .7, y - 30, 1.4, 22); } }
      if (licht) for (let r = 0; r * 7 < h - 22; r++) for (let q = 0; q < Math.floor((b - 7) / 6); q++) if (wirr(k * 31 + r * 7 + q * 3) > .62) { c.fillStyle = wirr(k + r + q) > .3 ? `rgba(255,212,140,${(licht * (.3 + wirr(r + q * 9) * .7)).toFixed(2)})` : `rgba(170,225,255,${(licht * .7).toFixed(2)})`; c.fillRect(x + 4 + q * 6, y + 17 + r * 7, 3, 3.6); }
      x += b + (wirr(k + 77) > .7 ? 5 : 0);
    }
  }

  /* ================= Die Zentrale ================= */
  const TURM = { h: 252 };
  /* Glasturm, Mitte der Unterkante im Nullpunkt: helle Front, dunkle Seite */
  function turm(c) {
    const h = TURM.h, A = [-62, 0], B = [40, 0], C = [30, -h], D = [-50, -h - 14], E = [66, 0], F = [50, -h + 2], misch = (p, q, u) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u], P = (u, v) => misch(misch(A, B, u), misch(D, C, u), v), Q = (u, v) => misch(misch(B, E, u), misch(C, F, u), v);
    flaeche(c, lin(c, -60, -h, 40, 0, [0, '#8fd6ea'], [.28, '#2f7d9c'], [.62, '#1a4a68'], [1, '#d58a55']), A, B, C, D); flaeche(c, lin(c, 40, 0, 66, 0, [0, '#0f2d44'], [1, '#07182a']), B, E, F, C);
    const n = 25, m = 11;
    for (let r = 0; r < n; r++) for (let k = 0; k < m; k++) { const z = wirr(r * 17 + k * 5), u = k / m, v = (r + .16) / n, w = (r + .84) / n; if (z < .42) continue; const f = z > .9 ? '#fff3cf' : z > .62 ? '#ffc873' : '#bfe9f7'; c.globalAlpha = z > .62 ? .55 + wirr(r + k * 40) * .45 : .22; flaeche(c, f, P(u + .012, v), P(u + 1 / m - .012, v), P(u + 1 / m - .012, w), P(u + .012, w)); }
    for (let r = 0; r < n; r++) for (let k = 0; k < 4; k++) { const z = wirr(r * 23 + k * 7 + 300); if (z < .5) continue; c.globalAlpha = .2 + (z - .5) * .9; flaeche(c, '#ffbf68', Q(k / 4 + .04, (r + .2) / n), Q((k + 1) / 4 - .04, (r + .2) / n), Q((k + 1) / 4 - .04, (r + .8) / n), Q(k / 4 + .04, (r + .8) / n)); }
    c.globalAlpha = 1; for (let r = 1; r < n; r++) { strich(c, .7, 'rgba(6,20,36,.7)', P(0, r / n), P(1, r / n)); strich(c, .7, 'rgba(3,12,24,.8)', Q(0, r / n), Q(1, r / n)); }
    flaeche(c, 'rgba(230,250,255,.13)', P(.05, 0), P(.3, 0), P(.72, 1), P(.45, 1)); flaeche(c, 'rgba(230,250,255,.1)', P(.36, 0), P(.42, 0), P(.84, 1), P(.78, 1));   /* Himmel spiegelt sich im Glas */
    c.save(); c.shadowColor = '#ffc04a'; c.shadowBlur = 14; strich(c, 2.4, '#ffe49a', B, C); strich(c, 1.6, '#ffe49a', D, C, F); c.restore(); strich(c, 1, 'rgba(200,240,255,.8)', A, D);
    /* Eingang */
    c.fillStyle = '#07121f'; c.fillRect(-46, -20, 74, 20); c.fillStyle = lin(c, 0, -18, 0, 0, [0, '#ffe7ab'], [1, '#ffb34e']); for (let k = 0; k < 6; k++) c.fillRect(-43 + k * 11.8, -17, 10, 17); flaeche(c, '#dfe9f0', [-54, -20], [34, -20], [38, -24], [-50, -24]);
    /* Firmenzeichen und Antenne */
    c.save(); c.lineCap = c.lineJoin = 'round'; c.shadowColor = '#ffb52e'; c.shadowBlur = 16; strich(c, 11, '#c07a14', [-30, -h + 16], [-9, -h + 56], [10, -h + 20]); c.shadowBlur = 5; strich(c, 6.5, '#ffe9ac', [-30, -h + 16], [-9, -h + 56], [10, -h + 20]); c.restore();
    strich(c, 2.2, '#8fb4c6', [-14, -h - 9], [-14, -h - 40]); strich(c, 1.4, '#8fb4c6', [-20, -h - 20], [-8, -h - 20]);
  }
  /* Gläserne Fertigungshalle: linke untere Ecke im Nullpunkt, Breite b, Höhe 122. innen: Rückwand, sonst Dach und Rahmen */
  const HALLE = 122;
  function halleInnen(c, b) {
    c.fillStyle = lin(c, 0, -HALLE, 0, 0, [0, '#27475a'], [.35, '#7d9a98'], [.8, '#ffdc9c'], [.84, '#c0803e'], [1, '#7a4a26']); c.fillRect(0, -HALLE, b, HALLE);
    for (let k = 0; k * 34 < b; k++) { c.fillStyle = 'rgba(12,38,56,.35)'; c.fillRect(k * 34, -HALLE, 3, HALLE - 20); c.fillStyle = 'rgba(16,44,64,.22)'; if (wirr(k + 3) > .35) c.fillRect(k * 34 + 7, -58 - wirr(k) * 24, 22, 40 + wirr(k) * 24); }
    for (let x = 30; x < b; x += 58) { flaeche(c, lin(c, 0, -HALLE + 14, 0, -20, [0, 'rgba(255,250,225,.62)'], [1, 'rgba(255,235,180,0)']), [x - 9, -HALLE + 15], [x + 9, -HALLE + 15], [x + 34, -20], [x - 34, -20]); c.fillStyle = '#fffdf0'; c.fillRect(x - 11, -HALLE + 12, 22, 3); }
    c.fillStyle = '#12283a'; c.fillRect(0, -18, b, 11); c.fillStyle = '#6f8a9a'; c.fillRect(0, -18, b, 1.6);   /* Band */
  }
  function halleRahmen(c, b) {
    for (let x = 0; x <= b; x += 58) { c.fillStyle = '#0d2233'; c.fillRect(x - 1.5, -HALLE, 3, HALLE); c.fillStyle = 'rgba(190,232,250,.7)'; c.fillRect(x - 1.5, -HALLE, .8, HALLE); }
    c.fillStyle = 'rgba(13,34,51,.85)'; c.fillRect(0, -82, b, 1.4); c.fillStyle = 'rgba(220,245,255,.09)'; for (let x = 12; x < b; x += 116) { zug(c, [x, 0], [x + 30, 0], [x + 82, -HALLE], [x + 52, -HALLE]); c.fill(); }
    c.fillStyle = lin(c, 0, -HALLE - 13, 0, -HALLE + 2, [0, '#e8f3f8'], [.25, '#7d9db0'], [1, '#152d40']); c.beginPath(); c.roundRect(-8, -HALLE - 12, b + 20, 14, 4); c.fill(); c.fillStyle = '#ffe49a'; c.fillRect(-4, -HALLE + 2, b, 1.6); c.fillStyle = '#0c1d2c'; c.fillRect(0, -4, b, 4);
  }
  function schriftzug(c, x, y, g) {
    c.save(); c.font = SCHRIFT.replace('40', g); c.textAlign = 'left'; const L = [...'VELOTEC'], w = g * .86; c.strokeStyle = '#1d3a50'; c.lineWidth = 2;
    L.forEach((b, i) => { zug(c, [x + i * w + g * .28, y], [x + i * w + g * .28, y + 12]); c.stroke(); }); c.shadowColor = '#ffb52e'; [24, 9].forEach(q => { c.shadowBlur = q; L.forEach((b, i) => { c.fillStyle = i > 3 ? GOLD : '#fff8e2'; c.fillText(b, x + i * w, y); }); }); c.restore();
  }
  /* Roboterarm: Fuß (x, y), Werkzeug bei (px, py) */
  function roboter(c, x, y, s, px, py, farbe = '#ff9a2e') {
    const l1 = 40 * s, l2 = 38 * s, sx = x, sy = y - 16 * s; let dx = px - sx, dy = py - sy; const d = Math.min(Math.hypot(dx, dy), (l1 + l2) * .98), w = Math.atan2(dy, dx), k = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))), a = w - (dx > 0 ? k : -k), ex = sx + l1 * Math.cos(a), ey = sy + l1 * Math.sin(a), zx = sx + d * Math.cos(w), zy = sy + d * Math.sin(w);
    c.save(); c.lineCap = c.lineJoin = 'round'; flaeche(c, '#122636', [x - 14 * s, y], [x - 9 * s, y - 15 * s], [x + 9 * s, y - 15 * s], [x + 14 * s, y]);
    const arm = (b, p, q) => { strich(c, b * s, '#7a3a0c', p, q); strich(c, b * .72 * s, farbe, p, q); c.save(); c.translate(-b * .1 * s, -b * .16 * s); strich(c, b * .16 * s, '#ffe3b4', p, q); c.restore(); }, gelenk = (X, Y, r) => { c.fillStyle = '#14283a'; kreis(c, X, Y, r * s); c.fill(); c.fillStyle = '#9fc3d6'; kreis(c, X - r * .2 * s, Y - r * .2 * s, r * .42 * s); c.fill(); };
    arm(12, [sx, sy], [ex, ey]); arm(9, [ex, ey], [zx, zy]); gelenk(sx, sy, 8); gelenk(ex, ey, 6.4); strich(c, 4 * s, '#c9dbe6', [zx, zy], [zx, zy + 7 * s]); gelenk(zx, zy, 4); c.restore(); return [zx, zy + 9 * s];
  }
  function funken(c, x, y, s, t, n) {
    schein(c, x, y, 30 * s, 30 * s, '#dff4ff', .75 + .25 * Math.sin(t * 60)); const q = Math.floor(t * 18); c.lineCap = 'round';
    for (let i = 0; i < 14; i++) { const w = -Math.PI * (.05 + .9 * wirr(q * 3 + i + n * 50)), r = (8 + 24 * wirr(q + i * 7 + n)) * s, f = .35 + .4 * wirr(i + q); strich(c, 1.1 * s, i % 3 ? '#ffd98a' : '#ffffff', [x + r * f * Math.cos(w), y + r * f * Math.sin(w)], [x + r * Math.cos(w), y + r * Math.sin(w) + r * .18]); }
    c.fillStyle = '#fff'; kreis(c, x, y, 2.4 * s); c.fill();
  }
  /* Fließband mit Robotern: Band auf Höhe y, Bereich x0 bis x1, abst: Abstand der Anhänger. Takt: fahren, halten, schweißen */
  function linie(c, x0, x1, y, s, abst, t) {
    const takt = 4.2, u = t / takt, nr = Math.floor(u), p = Math.min(1, (u - nr) / .42), weg = (nr + p * p * (3 - 2 * p)) * abst, halt = u - nr > .46 && u - nr < .95, n = Math.ceil((x1 - x0) / abst) + 2;
    const robs = []; for (let k = 0; k * abst < x1 - x0 + abst; k++) robs.push(x0 + (k + .5) * abst);
    robs.forEach((X, k) => { const b = X - abst * .42, z = halt ? 1 : 0, tx = X - 12 * s + (z ? Math.sin(t * 2 + k) * 8 * s : -14 * s), ty = y - (z ? 47 + 2 * Math.sin(t * 5 + k) : 62) * s; roboter(c, b, y + 2 * s, s, tx, ty, k % 2 ? '#ffd24a' : '#ff9a2e'); });
    for (let k = -1; k < n; k++) { const X = x0 + (k - .5) * abst + weg % abst; if (X < x0 - 60 * s || X > x1 + 60 * s) continue; const i = ((k - nr) % 6 + 6) % 6; wagen(c, ALLE[i], X, y, s); }
    if (halt) robs.forEach((X, k) => { if ((nr + k) % 3 !== 1) funken(c, X - 12 * s + Math.sin(t * 2 + k) * 8 * s, y - 38 * s, s * .8, t, k); });
  }

  /* Autotransporter mit acht Anhängern, Aufstandspunkt hinten links */
  function transporter(c, x, y, s, a) {
    stueck(c, 'lkw', x, y, s, [360, 122, 10, 114], z => {
      schein(z, 160, 0, 175, 6, '#000000', .7);
      z.fillStyle = lin(z, 0, -22, 0, -10, [0, '#ffe08a'], [.4, GOLD], [1, '#9a6410']); z.beginPath(); z.roundRect(0, -21, 244, 9, 2); z.fill(); z.beginPath(); z.roundRect(4, -65, 248, 6, 2); z.fill(); [6, 84, 162, 238].forEach(q => { z.fillStyle = '#c08a1c'; z.fillRect(q, -62, 4, 43); strich(z, 1.6, '#e8b640', [q + 3, -60], [q + 40, -21]); });
      ALLE.forEach((m, i) => { if (i < 4) { anhaenger(z, 32 + i * 60, -21, .66, m); anhaenger(z, 32 + i * 60, -65, .66, ALLE[(i + 3) % 6]); } });
      /* Fahrerhaus */
      z.fillStyle = lin(z, 256, 0, 332, 0, [0, '#1f6f8c'], [.55, '#2f9ab8'], [1, '#15485e']); z.beginPath(); z.moveTo(258, -12); z.lineTo(258, -66); z.quadraticCurveTo(260, -76, 272, -76); z.lineTo(304, -74); z.quadraticCurveTo(318, -70, 324, -42); z.lineTo(330, -34); z.lineTo(330, -12); z.closePath(); z.fill();
      z.fillStyle = lin(z, 290, -66, 320, -40, [0, '#ffe6b0'], [.5, '#8fc7dc'], [1, '#17394c']); z.beginPath(); z.moveTo(288, -64); z.lineTo(306, -64); z.quadraticCurveTo(313, -58, 317, -42); z.lineTo(288, -42); z.closePath(); z.fill(); z.fillStyle = '#0e2230'; kreis(z, 299, -50, 5); z.fill(); z.fillRect(293, -46, 12, 5);
      z.fillStyle = 'rgba(255,255,255,.55)'; z.fillRect(262, -73, 40, 1.4); z.fillStyle = GOLD; z.fillRect(258, -34, 72, 3); z.font = SCHRIFT.replace('40', 12); z.fillStyle = '#fff'; z.fillText('VELOTEC', 262, -20); z.fillStyle = '#0c1a26'; z.fillRect(240, -14, 92, 6); z.fillStyle = '#fffbe0'; z.beginPath(); z.roundRect(324, -28, 6, 8, 2); z.fill(); z.fillStyle = '#ff4a38'; z.fillRect(-2, -20, 3, 7);
    });
    [26, 50, 196, 220, 274, 312].forEach(q => { const X = x + q * s, Y = y - 9 * s; c.fillStyle = '#090d12'; kreis(c, X, Y, 9.4 * s); c.fill(); c.fillStyle = '#a9bccb'; kreis(c, X, Y, 5 * s); c.fill(); c.fillStyle = '#1a2834'; for (let k = 0; k < 5; k++) { kreis(c, X + 3 * s * Math.cos(a + k * TAU / 5), Y + 3 * s * Math.sin(a + k * TAU / 5), 1 * s); c.fill(); } });
  }
  /* Drohne trägt einen Anhänger */
  function drohne(c, x, y, s, t, art, i) {
    c.save(); c.translate(x, y + Math.sin(t * 1.4 + i * 2) * 4); c.rotate(.04 + Math.sin(t + i) * .03); c.scale(s, s); c.lineCap = 'round'; strich(c, .7, 'rgba(210,235,250,.8)', [-13, 4], [-17, 21]); strich(c, .7, 'rgba(210,235,250,.8)', [13, 4], [14, 21]); wagen(c, art, 0, 50, .6);
    strich(c, 3, '#33536a', [-26, -4], [0, 0], [26, -4]); c.fillStyle = lin(c, 0, -6, 0, 6, [0, '#f2f8fc'], [1, '#6d8ba0']); c.beginPath(); c.roundRect(-13, -5, 26, 10, 5); c.fill(); c.fillStyle = GOLD; c.fillRect(-13, -.6, 26, 1.6);
    [-26, 26].forEach(q => { c.fillStyle = 'rgba(220,240,255,.35)'; c.beginPath(); c.ellipse(q, -8, 14, 1.8, 0, 0, TAU); c.fill(); c.fillStyle = '#cfe0ea'; c.beginPath(); c.ellipse(q + 7 * Math.sin(t * 30 + q), -8, 6, .9, 0, 0, TAU); c.fill(); c.fillStyle = '#1b3346'; c.fillRect(q - 1.6, -8, 3.2, 5); });
    if ((t * 1.2 + i * .4) % 1 < .3) { schein(c, 0, 6, 9, 9, '#ff5a44'); c.fillStyle = '#ff8a78'; kreis(c, 0, 6, 1.6); c.fill(); } c.restore();
  }
  /* Die alte Werkstatt aus Spiel 1 steht noch, unter einer Glashaube */
  function denkmal(c) {
    c.fillStyle = lin(c, 0, 0, 0, 8, [0, '#dbe8ef'], [1, '#55707f']); c.beginPath(); c.roundRect(-12, -5, 156, 6, 2); c.fill(); c.save(); c.translate(0, -5); c.scale(.22, .22); bau(c); c.restore();
    const h = () => { c.beginPath(); c.moveTo(-9, -5); c.lineTo(-9, -42); c.quadraticCurveTo(-6, -76, 66, -76); c.quadraticCurveTo(138, -76, 141, -42); c.lineTo(141, -5); }; h(); c.fillStyle = lin(c, -9, -76, 141, -5, [0, 'rgba(200,238,255,.26)'], [.4, 'rgba(200,238,255,.03)'], [1, 'rgba(200,238,255,.14)']); c.fill(); c.lineWidth = 1.3; c.strokeStyle = 'rgba(214,242,255,.85)'; c.stroke();
    c.lineWidth = 2.6; c.strokeStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(-3, -36); c.quadraticCurveTo(1, -60, 28, -68); c.stroke();
  }
  /* Lage: x linker Rand der Szene, der Turm steht bei x + 130, die Halle beginnt bei x + 216 */
  const campus = speicher((c, W, H, G, x) => {
    const tm = x + 130, hx = x + 216, hb = Math.max(200, W - hx + 40);
    himmel(c, W, G, tm + 110); stadt(c, tm + 20, W, G, 120, 150, ['#28486a', '#1d3a58'], .3, 700); stadt(c, -20, W, G, 46, 100, ['#2c4a68', '#1c3450'], .35, 0); stadt(c, -30, W, G, 26, 96, ['#132a42', '#0a1a2c'], .8, 300);
    c.fillStyle = lin(c, 0, G - 60, 0, G, [0, 'rgba(255,190,120,0)'], [1, 'rgba(255,190,120,.28)']); c.fillRect(0, G - 60, W, 60);
    const alles = z => { z.save(); z.translate(hx, G); halleInnen(z, hb); halleRahmen(z, hb); z.restore(); z.save(); z.translate(tm, G); turm(z); z.restore(); z.fillStyle = lin(z, 0, G - 104, 0, G - 88, [0, '#e4f4fb'], [.3, '#5f8aa0'], [1, '#17374c']); z.fillRect(tm + 54, G - 104, hx - tm - 50, 16); z.fillStyle = '#ffdf96'; z.fillRect(tm + 54, G - 100, hx - tm - 50, 7); };
    alles(c); schriftzug(c, hx + 34, G - HALLE - 24, 38);
    /* Platz: spiegelnder Stein mit Lichtbändern */
    c.fillStyle = lin(c, 0, G, 0, H, [0, '#1a3247'], [.3, '#0b1826'], [1, '#050a13']); c.fillRect(0, G, W, H - G); c.save(); c.beginPath(); c.rect(0, G, W, H - G); c.clip(); c.globalAlpha = .24; c.translate(0, 2 * G); c.scale(1, -1); alles(c); c.restore();
    c.fillStyle = lin(c, 0, G, 0, G + 230, [0, 'rgba(6,14,24,.1)'], [1, 'rgba(5,10,19,1)']); c.fillRect(0, G, W, H - G); for (let k = 0; k < 60; k++) { c.fillStyle = 'rgba(5,12,22,.4)'; c.fillRect(x - 60 + wirr(k) * (W - x + 60), G + 5 + wirr(k + 70) * 130, 40 + wirr(k + 9) * 90, 1.4); }
    for (let k = -3; k < 12; k++) flaeche(c, lin(c, 0, G, 0, G + 90, [0, 'rgba(255,214,120,.55)'], [1, 'rgba(255,214,120,0)']), [tm + k * 60, G + 2], [tm + k * 60 + 2, G + 2], [tm + k * 105 + 5, G + 90], [tm + k * 105, G + 90]);
    c.fillStyle = '#3b5a70'; c.fillRect(0, G - 1, W, 3); c.fillStyle = 'rgba(255,224,160,.6)'; c.fillRect(0, G - 1, W, 1);
    /* links dunkel, damit der Text lesbar bleibt */
    c.fillStyle = lin(c, 0, 0, x + 50, 0, [0, 'rgba(4,9,18,.92)'], [.74, 'rgba(4,9,18,.76)'], [1, 'rgba(4,9,18,0)']); c.fillRect(0, 0, x + 50, H);
    schein(c, x + 26, G - 26, 110, 60, '#ffc873', .3); c.save(); c.translate(x - 38, G); denkmal(c); c.restore();
  });
  const drinnen = speicher((c, b, H) => { c.translate(0, H); halleInnen(c, b); }), rahmen = speicher((c, b, H) => { c.translate(0, H - 6); halleRahmen(c, b); });
  function zentrale(c, W, H, t, { G, x }) {
    campus(c, W, H, G, x); const tm = x + 130, hx = x + 216, hb = Math.max(200, W - hx + 40);
    /* Suchscheinwerfer */
    c.save(); c.beginPath(); c.rect(x - 30, 0, W, G - HALLE - 12); c.clip(); c.globalCompositeOperation = 'lighter'; [[hx + 60, .32, 0], [hx + hb * .55, -.2, 2], [hx + hb * .8, .12, 4]].forEach(([X, w, p]) => { c.save(); c.translate(X, G - HALLE); c.rotate(w + Math.sin(t * .22 + p) * .38); flaeche(c, lin(c, 0, 0, 0, -G * 1.1, [0, 'rgba(190,228,255,.34)'], [1, 'rgba(190,228,255,0)']), [-3, 0], [3, 0], [46, -G * 1.2], [-46, -G * 1.2]); c.restore(); }); c.restore();
    /* Halle in Betrieb */
    c.save(); c.translate(hx, G); c.beginPath(); c.rect(0, -HALLE + 1, hb, HALLE - 5); c.clip(); c.save(); c.translate(0, -HALLE); drinnen(c, hb, HALLE); c.restore(); linie(c, 0, hb, -18, .84, 116, t); c.restore(); c.save(); c.translate(hx, G - HALLE - 14); c.beginPath(); c.rect(0, 0, hb, HALLE + 14); c.clip(); c.translate(0, 6); rahmen(c, hb, HALLE + 14); c.restore();
    schriftzugGlanz(c, hx + 34, G - HALLE - 24, t);
    /* Turm: Aufzug außen, Licht auf der Antenne */
    c.save(); c.translate(tm, G); const u = .5 - .5 * Math.cos(t * .35), ax = 40 - 10 * u, ay = -10 - u * (TURM.h - 26); schein(c, ax, ay, 15, 15, '#fff0b8', .8); c.fillStyle = '#fffbe6'; c.fillRect(ax - 3, ay - 5, 6, 10); if (t % 2 < 1) { schein(c, -14, -TURM.h - 41, 9, 9, '#ff5a44'); c.fillStyle = '#ff9a88'; kreis(c, -14, -TURM.h - 41, 1.8); c.fill(); } c.restore();
    /* Drohnen über der Halle */
    c.save(); c.beginPath(); c.rect(x + 160, 0, W, G); c.clip(); [[0, .4, 21, .72], [1, .37, 14, .56], [2, .44, 27, .62]].forEach(([i, h, v, s]) => { const weg = W - tm + 160; drohne(c, tm + 40 + (t * v + i * 210) % weg, G * h - 26, s, t, ['kolibri', 'streuner', 'packesel'][i], i); }); c.restore();
    /* Autotransporter, dahinter ein Gespann. Beide tauchen neben dem Text auf */
    const ab = x - 160, weg = W - ab + 700, d = t * 52 + 620, X = ab + d % weg, blende = q => Math.min(1, Math.max(0, (q - ab) / 130)), g = 1.02;
    const fahr = z => { z.save(); z.globalAlpha *= blende(X - 330); transporter(z, X - 330, G + 13, .92, d / 9); z.restore(); const Y = X - 460; z.save(); z.globalAlpha *= blende(Y); gespann(z, Y, G + 13, g, d / 20, { ...FAHR, jacke: '#e0a020', jackeDunkel: '#8a5a10', jackeLicht: '#fff0b8', helm: '#f4f8fb', helmStreif: '#2f7d9c' }, q => wagen(q, ALLE[Math.floor(d / weg) % 6], 0, 0, .95)); z.restore(); };
    c.save(); c.beginPath(); c.rect(0, G + 13, W, 90); c.clip(); c.globalAlpha = .2; c.translate(0, 2 * G + 28); c.scale(1, -1); fahr(c); c.restore();
    const L = X - 330 + 330 * .92; c.save(); c.globalAlpha = blende(X - 330); flaeche(c, lin(c, L, 0, L + 190, 0, [0, 'rgba(255,246,205,.5)'], [1, 'rgba(255,240,190,0)']), [L, G - 12], [L + 190, G - 22], [L + 190, G + 24], [L, G - 4]); c.restore(); fahr(c);
  }
  /* Startseite unter dem Platz: neben der ersten Stufe dreht sich eine Weltkugel aus Lichtpunkten mit den Lieferwegen, ganz unten liegt die Stadt */
  const LAND = [[-100, 47, 28, 17], [-92, 24, 11, 10], [-112, 63, 34, 9], [-60, -12, 17, 21], [-68, -38, 7, 16], [20, 12, 24, 20], [25, -14, 15, 20], [14, 50, 19, 11], [24, 64, 14, 8], [92, 52, 52, 19], [48, 28, 15, 13], [79, 21, 9, 13], [108, 28, 15, 15], [106, 6, 12, 10], [134, -25, 18, 11], [-42, 73, 14, 9]], GR = Math.PI / 180;
  const PUNKTE = Array.from({ length: 5200 }, (_, i) => { const y = 1 - 2 * (i + .5) / 5200, l = (i * 137.50776) % 360 - 180, b = Math.asin(y) / GR; return [l * GR, b * GR, LAND.some(([a, d, u, v]) => ((l - a) / u) ** 2 + ((b - d) / v) ** 2 < 1)]; }).filter(p => p[2]);
  const ZIELE = [[-74, 41], [-58, -34], [28, -26], [139, 36], [103, 1], [151, -34], [-118, 34]], SITZ = [9, 51];
  function globus(c, x, y, r, t) {
    const dreh = -.1 + t * .09, neig = .36, auf = (l, b, h = 1) => { const a = l + dreh, X = Math.cos(b) * Math.sin(a), Y = Math.sin(b), Z = Math.cos(b) * Math.cos(a); return [x + r * h * X, y - r * h * (Y * Math.cos(neig) - Z * Math.sin(neig)), Y * Math.sin(neig) + Z * Math.cos(neig)]; };
    schein(c, x, y, r * 1.7, r * 1.7, '#3fa9d6', .3); flaeche(c, lin(c, 0, y + r * 1.42, 0, y, [0, 'rgba(255,217,110,.4)'], [1, 'rgba(120,210,245,0)']), [x - r * .3, y + r * 1.42], [x + r * .3, y + r * 1.42], [x + r, y], [x - r, y]);
    [[.62, 0], [.46, 9]].forEach(([q, d], i) => { c.beginPath(); c.ellipse(x, y + r * 1.42 - d + 8, r * q, r * q * .16, 0, 0, TAU); c.fillStyle = i ? '#2c5a72' : '#122838'; c.fill(); c.strokeStyle = i ? GOLD : 'rgba(190,230,250,.55)'; c.lineWidth = 1.4; c.stroke(); });
    c.fillStyle = lin(c, x - r, y - r, x + r, y + r, [0, 'rgba(58,140,180,.42)'], [1, 'rgba(8,24,40,.72)']); kreis(c, x, y, r); c.fill(); c.strokeStyle = 'rgba(150,222,250,.5)'; c.lineWidth = 1.4; c.stroke();
    PUNKTE.forEach(([l, b]) => { const [X, Y, Z] = auf(l, b); if (Z < 0) return; c.fillStyle = `rgba(168,230,252,${(.2 + .75 * Z).toFixed(2)})`; const g = r * .0075 + r * .0075 * Z; c.fillRect(X - g, Y - g, 2 * g, 2 * g); });
    /* Lieferwege von der Zentrale in die Welt, auf jedem ist etwas unterwegs */
    const weg = ([l, b], q) => { const d = l - SITZ[0]; return auf((SITZ[0] + d * q) * GR, (SITZ[1] + (b - SITZ[1]) * q + 16 * Math.sin(q * Math.PI)) * GR, 1 + .26 * Math.sin(q * Math.PI)); }; c.lineCap = 'round';
    ZIELE.forEach((z, i) => { for (let k = 0; k < 24; k++) { const a = weg(z, k / 24), b = weg(z, (k + 1) / 24); if (a[2] < -.05) continue; strich(c, 1.5, `rgba(255,217,110,${Math.min(.75, .25 + a[2]).toFixed(2)})`, [a[0], a[1]], [b[0], b[1]]); } const p = weg(z, (t * .13 + i * .37) % 1), e = auf(z[0] * GR, z[1] * GR); if (e[2] > 0) { c.fillStyle = '#ffd96e'; kreis(c, e[0], e[1], r * .022); c.fill(); } if (p[2] > -.05) { schein(c, p[0], p[1], r * .1, r * .1, '#fff0b8', .9); c.fillStyle = '#ffffff'; kreis(c, p[0], p[1], r * .02); c.fill(); } });
    const s = auf(SITZ[0] * GR, SITZ[1] * GR); if (s[2] > 0) { schein(c, s[0], s[1], r * .2, r * .2, '#ffc845', .7); c.fillStyle = '#fff'; kreis(c, s[0], s[1], r * .034); c.fill(); }
  }
  const nachtstadt = speicher((c, W, H, Y) => { c.fillStyle = lin(c, 0, Y - 300, 0, Y, [0, 'rgba(18,42,68,0)'], [.7, 'rgba(24,58,88,.75)'], [1, 'rgba(120,96,92,.6)']); c.fillRect(0, Y - 300, W, 300); stadt(c, -20, W, Y, 60, 130, ['#1f4260', '#132c44'], .35, 500); stadt(c, -30, W, Y, 24, 84, ['#122a40', '#08172a'], .8, 340); });
  function start(c, W, H, t, { boden, links, stufen: [{ frei }] }) {
    zentrale(c, W, H, t, { G: boden, x: links }); nachtstadt(c, W, H, H);
    if (frei.b > 220) globus(c, frei.x + frei.b / 2 + 6, frei.y + frei.h * .52, Math.min(frei.b * .3, frei.h * .33), t);
  }
  /* Ein Lichtstreif läuft über die Leuchtschrift */
  function schriftzugGlanz(c, x, y, t) { const u = (t * .22) % 2; if (u > 1) return; c.save(); c.font = SCHRIFT.replace('40', 38); c.fillStyle = lin(c, x + u * 300 - 50, 0, x + u * 300, 0, [0, 'rgba(255,255,255,0)'], [.5, '#ffffff'], [1, 'rgba(255,255,255,0)']); [...'VELOTEC'].forEach((b, i) => c.fillText(b, x + i * 38 * .86, y)); c.restore(); }

  /* Während der Fragen steht links und rechts unten je ein beleuchteter Sockel [x, y, Größe], F: Bodenlinie */
  const ORTE = (W, F) => [[W / 2 - 520, F - 44, 2.3], [W / 2 + 510, F - 34, 1.7]];
  function sockel(c, [X, Y, s]) {
    flaeche(c, lin(c, 0, 18, 0, Y, [0, 'rgba(255,238,190,.34)'], [1, 'rgba(255,226,160,.05)']), [X - 12 * s, 18], [X + 12 * s, 18], [X + 48 * s, Y], [X - 48 * s, Y]);
    c.fillStyle = lin(c, X - 50 * s, 0, X + 50 * s, 0, [0, '#dff2fb'], [.3, '#6f98ac'], [1, '#16303f']); c.beginPath(); c.roundRect(X - 48 * s, Y, 96 * s, 56, 4); c.fill(); schein(c, X, Y, 46 * s, 7 * s, '#ffe9a8', .9);
  }
  function staub(c, O, t) { for (let k = 0; k < 14; k++) { const u = (wirr(k) + t * .01) % 1, [X, Y, s] = O[k % 2]; c.fillStyle = `rgba(255,248,220,${(.6 * Math.sin(u * Math.PI)).toFixed(2)})`; c.fillRect(X + (wirr(k + 20) - .5) * 80 * s, Y - u * 130, 1.5, 1.5); } }

  /* ================= Stufe Fabrik: in der Fertigungshalle. Geschlossen und bodennah, ohne Ausblick: Der weite Blick gehört dem Konzern ================= */
  /* Hochregal, linke untere Ecke (x, y), n Felder zu 74 */
  function regal(c, x, y, n, hoch, sd) {
    for (let r = 0; r < hoch; r++) for (let k = 0; k < n; k++) {
      const X = x + k * 74 + 6, Y = y - r * 56 - 6, w = wirr(sd + r * 11 + k * 3); c.fillStyle = 'rgba(4,9,13,.5)'; c.fillRect(X - 2, Y - 46, 66, 46);
      if (w > .72) wagen(c, ALLE[Math.floor(w * 60) % 6], X + 30, Y, .62);
      else if (w > .12) for (let i = 0, q = X + 2; i < 3; i++) { const b = 14 + wirr(sd + i + k * 5 + r) * 8, h = 14 + wirr(sd + i * 3 + k + r * 7) * 20; c.fillStyle = lin(c, q, 0, q + b, 0, ...[[[0, '#a8794c'], [1, '#6a4526']], [[0, '#8a9aa2'], [1, '#4c5b64']], [[0, '#c08a3a'], [1, '#7a5018']]][Math.floor(wirr(i + k + r + sd) * 3)]); c.fillRect(q, Y - h, b, h); c.fillStyle = 'rgba(255,240,205,.35)'; c.fillRect(q, Y - h, b, 1); q += b + 2; }
    }
    c.fillStyle = 'rgba(8,16,22,.42)'; c.fillRect(x, y - hoch * 56, n * 74, hoch * 56);
    for (let r = 0; r <= hoch; r++) { c.fillStyle = '#b4581e'; c.fillRect(x, y - r * 56 - 5, n * 74, 5); c.fillStyle = 'rgba(255,205,140,.45)'; c.fillRect(x, y - r * 56 - 5, n * 74, 1); }
    for (let k = 0; k <= n; k++) { c.fillStyle = lin(c, x + k * 74 - 3, 0, x + k * 74 + 3, 0, [0, '#4f7c92'], [1, '#1c3544']); c.fillRect(x + k * 74 - 3, y - hoch * 56 - 12, 6, hoch * 56 + 12); }
  }
  /* Rolltor mit Nummer */
  function tor(c, x, y, b, h, nr) {
    c.fillStyle = '#0d171e'; c.fillRect(x - 8, y - h - 8, b + 16, h + 8); c.fillStyle = lin(c, 0, y - h, 0, y, [0, '#53666f'], [1, '#7a7668']); c.fillRect(x, y - h, b, h); for (let q = y - h; q < y; q += 9) { c.fillStyle = 'rgba(8,16,22,.45)'; c.fillRect(x, q, b, 2); c.fillStyle = 'rgba(255,238,200,.16)'; c.fillRect(x, q + 2, b, 1); }
    c.font = SCHRIFT.replace('40', 84); c.textAlign = 'center'; c.fillStyle = 'rgba(255,210,74,.75)'; c.fillText(nr, x + b / 2, y - h / 2 + 30); c.textAlign = 'left'; for (let q = 0; q < h; q += 20) [x - 8, x + b].forEach(X => { c.fillStyle = q / 20 % 2 ? '#16110a' : '#d9a52c'; c.fillRect(X, y - h + q, 8, Math.min(20, h - q)); });
  }
  const werk = speicher((c, W, H, frage) => {
    const F = H - (frage ? 82 : 104), M = W / 2; c.fillStyle = lin(c, 0, 0, 0, F, [0, '#070d12'], [.45, '#14232c'], [1, '#3c4442']); c.fillRect(0, 0, W, F);
    for (let X = M % 22 - 22; X < W; X += 22) { c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(X, 0, 9, F); c.fillStyle = 'rgba(200,225,235,.04)'; c.fillRect(X + 9, 0, 2, F); }   /* Trapezblech */
    for (let k = -6; k <= 6; k++) { const n = Math.abs(k) % 2; if (n) tor(c, M + k * 300 - 85, F, 170, 178, k > 0 ? k + 1 : -k); else regal(c, M + k * 300 - 185, F, 5, 4, k * 40 + 300); }
    c.fillStyle = lin(c, 0, F - 260, 0, F, [0, 'rgba(7,14,19,0)'], [.25, 'rgba(7,14,19,.5)'], [1, 'rgba(7,14,19,.12)']); c.fillRect(0, F - 260, W, 260);
    /* Dachträger mit Glockenlampen */
    c.fillStyle = '#0a1319'; c.fillRect(0, 0, W, 14); c.fillStyle = '#2a3f49'; c.fillRect(0, 14, W, 7); c.fillStyle = 'rgba(255,225,160,.25)'; c.fillRect(0, 21, W, 1);
    for (let k = -5; k <= 5; k++) { const X = M + k * 190 + 95; c.fillStyle = '#0a1319'; c.fillRect(X - 1, 21, 2, 14); flaeche(c, '#33505c', [X - 6, 33], [X + 6, 33], [X + 21, 48], [X - 21, 48]); c.fillStyle = '#ffeebc'; c.beginPath(); c.ellipse(X, 48, 19, 3.4, 0, 0, TAU); c.fill(); schein(c, X, 54, 90, 60, '#ffc870', .32); schein(c, X, F - 30, 130, 120, '#ffb95c', .2); }
    /* Hallenboden mit gelben Fahrspuren */
    c.fillStyle = lin(c, 0, F, 0, H, [0, '#6d6353'], [.3, '#3a3831'], [1, '#12130f']); c.fillRect(0, F, W, H - F); for (let k = -5; k <= 5; k++) schein(c, M + k * 190 + 95, F + 16, 80, 12, '#ffd48a', .35); c.fillStyle = 'rgba(8,10,8,.6)'; c.fillRect(0, F - 2, W, 3);
    if (frage) { c.fillStyle = 'rgba(255,205,70,.7)'; c.fillRect(0, F + 17, W, 2.4); return; }
    c.fillStyle = lin(c, 0, F + 30, 0, F + 58, [0, '#c9c6ba'], [.12, '#4d5552'], [1, '#141a1a']); c.fillRect(0, F + 30, W, 28); c.fillStyle = GOLD; c.fillRect(0, F + 46, W, 3); for (let X = 0; X < W; X += 26) { c.fillStyle = '#12181a'; kreis(c, X, F + 38, 3); c.fill(); c.fillStyle = '#a9aca2'; kreis(c, X - .8, F + 37.2, 1.2); c.fill(); }
  });
  /* Hebebühne, Plattform auf Höhe y, Boden bei u */
  function buehne(c, x, y, u) {
    c.lineCap = 'round'; [[-46, 46], [46, -46]].forEach(([p, q]) => { strich(c, 7, '#6b4a10', [x + p, y + 8], [x + q, u - 7]); strich(c, 3.4, '#f0b936', [x + p, y + 7], [x + q, u - 8]); });
    c.fillStyle = '#1a2226'; c.fillRect(x - 74, u - 9, 148, 9); c.fillStyle = lin(c, 0, y, 0, y + 11, [0, '#ffe08a'], [.4, '#e0a020'], [1, '#6b4a10']); c.beginPath(); c.roundRect(x - 82, y, 164, 11, 3); c.fill();
  }
  /* Auswahl: Fertigungslinie am unteren Rand. Mit modell (Fragen): Das gewählte Modell steht auf der Hebebühne, rechts ruht ein Roboter, bewegt werden nur kleine Transportwagen hinten an der Wand */
  function fabrik(c, W, H, t, { modell } = {}) {
    werk(c, W, H, !!modell); if (!modell) return linie(c, -40, W + 60, H - 73, 1.75, 236, t);
    const F = H - 82, l = W / 2 - 530, r = W / 2 + 540, weg = Math.ceil(W / 340 + 1) * 340;
    for (let k = 0; k * 340 < weg; k++) { const X = (k * 340 + t * 9) % weg - 60; c.fillStyle = '#1c282d'; c.beginPath(); c.roundRect(X - 21, F + 2, 42, 6, 2); c.fill(); [-13, 13].forEach(q => { c.fillStyle = '#080b0c'; kreis(c, X + q, F + 9, 3); c.fill(); }); wagen(c, ALLE[k % 6], X - 1, F + 2, .46); if ((t + k * .7) % 2 < .5) { schein(c, X + 20, F + 1, 7, 7, '#ffb52e'); } }
    schein(c, l, H - 12, 96, 8, '#000000', .6); buehne(c, l, H - 52, H - 12); wagen(c, modell, l - 5, H - 51, 1.95); schein(c, r, H - 12, 60, 7, '#000000', .6); roboter(c, r, H - 12, 1.9, r - 62, H - 92);
  }

  /* ================= Helme: Blick nach rechts, Unterkante im Nullpunkt, etwa 64 breit, 44 hoch ================= */
  const HELM = { stadt: ['#7fe0e6', '#1f8a9c', '#0a3947'], kinder: ['#c4f07a', '#5cb03a', '#1d5628'], renn: ['#ff9a86', '#e2402f', '#6e1016'], gold: ['#fff6c8', '#f2b52c', '#8a5208'] };
  function helm(c, x, y, s, art) {
    const [h, m, d] = HELM[art], renn = art === 'renn' || art === 'gold'; c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = c.lineJoin = 'round'; schein(c, 0, 1, 40, 4, '#000000', .6);
    c.strokeStyle = art === 'stadt' ? '#8a5a34' : '#1a2430'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-12, -11); c.quadraticCurveTo(-2, 4, 5, 1); c.quadraticCurveTo(12, -1, 15, -12); c.stroke();   /* Riemen */
    const schale = () => { c.beginPath(); if (renn) { c.moveTo(-41, -17); c.quadraticCurveTo(-26, -42, 2, -44); c.quadraticCurveTo(27, -43, 33, -15); c.quadraticCurveTo(12, -11, 0, -11); c.quadraticCurveTo(-16, -9, -25, -8); c.quadraticCurveTo(-32, -10, -41, -17); } else { c.moveTo(-31, -10); c.quadraticCurveTo(-35, -43, 1, -44); c.quadraticCurveTo(31, -43, 32, -13); c.quadraticCurveTo(14, -14, 2, -10); c.quadraticCurveTo(-14, -6, -31, -10); } c.closePath(); };
    if (art === 'kinder') [[-29, -28, -.95], [-20, -38, -.6], [-7, -44, -.2], [7, -44, .15]].forEach(([a, b, w]) => { c.save(); c.translate(a, b); c.rotate(w); flaeche(c, lin(c, -5, 0, 5, 0, [0, '#ffd98a'], [1, '#f07a2c']), [-7, 4], [0, -10], [7, 4]); c.restore(); });   /* Dinozacken */
    c.fillStyle = lin(c, -14, -46, 12, -6, [0, h], [.45, m], [1, d]); schale(); c.fill(); c.save(); schale(); c.clip();
    c.fillStyle = 'rgba(4,14,24,.8)';
    if (renn) { [[-22, -23, 13, 3.4, -.5], [-5, -29, 14, 3.8, -.22], [13, -28, 10, 3.6, .42], [-12, -16, 12, 2.8, -.12], [9, -18, 11, 3, .08]].forEach(([a, b, p, q, w]) => { c.beginPath(); c.ellipse(a, b, p, q, w, 0, TAU); c.fill(); }); c.strokeStyle = art === 'gold' ? '#1a1204' : '#ffffff'; c.lineWidth = 2; c.beginPath(); c.moveTo(-38, -20); c.quadraticCurveTo(-14, -40, 12, -39); c.stroke(); }
    else if (art === 'stadt') { [-13, -1, 11].forEach((a, i) => { c.save(); c.translate(a, -31 + Math.abs(i - 1) * 2); c.rotate(-.3 + i * .3); c.beginPath(); c.roundRect(-2, -7, 4, 13, 2); c.fill(); c.restore(); }); c.fillStyle = '#f2e3c6'; c.beginPath(); c.moveTo(-34, -18); c.quadraticCurveTo(0, -13, 34, -20); c.lineTo(34, -16.5); c.quadraticCurveTo(0, -9.5, -34, -14.5); c.fill(); }
    else { c.fillStyle = '#e9f7b8'; c.beginPath(); c.ellipse(24, -14, 20, 9, -.12, 0, TAU); c.fill(); [[-18, -20, 3.6], [-8, -31, 2.8], [-23, -30, 2.2], [-4, -18, 2.4]].forEach(([a, b, r]) => { c.fillStyle = 'rgba(20,80,34,.5)'; kreis(c, a, b, r); c.fill(); }); }
    c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-8, -39, 15, 3, -.22, 0, TAU); c.fill(); c.strokeStyle = 'rgba(160,220,255,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(20, -40); c.quadraticCurveTo(31, -30, 32, -14); c.stroke(); c.restore();
    if (art === 'kinder') { c.fillStyle = '#fffbe6'; kreis(c, 15, -29, 6.2); c.fill(); c.fillStyle = '#1a120c'; kreis(c, 17, -29, 3.4); c.fill(); c.fillStyle = '#fff'; kreis(c, 15.6, -30.6, 1.3); c.fill(); c.strokeStyle = '#1d5628'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(14, -14); c.quadraticCurveTo(22, -10.5, 30, -15); c.stroke(); }
    else if (art === 'stadt') { c.fillStyle = lin(c, 26, -18, 42, -10, [0, m], [1, d]); c.beginPath(); c.moveTo(24, -17.5); c.quadraticCurveTo(36, -18, 43, -11.5); c.quadraticCurveTo(34, -13, 25, -12); c.closePath(); c.fill(); }
    if (art === 'gold') [[-30, -40, 1], [20, -48, 1.4], [36, -30, .9]].forEach(([a, b, r]) => { flaeche(c, '#fffbe6', [a, b - 6 * r], [a + 1.1 * r, b - 1.1 * r], [a + 6 * r, b], [a + 1.1 * r, b + 1.1 * r], [a, b + 6 * r], [a - 1.1 * r, b + 1.1 * r], [a - 6 * r, b], [a - 1.1 * r, b - 1.1 * r]); });
    c.restore();
  }

  /* ================= Stufe Konzern: oberste Etage über der Stadt ================= */
  const etage = speicher((c, W, H, modell) => {
    const F = H - 58, h = F - 90, M = W / 2; himmel(c, W, h, W * .62); stadt(c, -20, W, h + 40, 40, 90, ['#35597a', '#223f5e'], .4, 11); stadt(c, -10, W, h + 90, 70, 170, ['#1c3b58', '#10263c'], .8, 140);
    c.fillStyle = '#081523'; c.fillRect(0, h + 88, W, F - h); stadt(c, -30, W, F + 4, 26, 120, ['#0f2438', '#07121f'], 1, 420);
    c.fillStyle = lin(c, 0, 0, W, F, [0, 'rgba(200,236,255,.12)'], [.3, 'rgba(200,236,255,0)'], [.6, 'rgba(200,236,255,.08)'], [1, 'rgba(200,236,255,0)']); c.fillRect(0, 0, W, F);
    for (let k = -5; k <= 5; k++) { const X = M + k * 250 + 125; c.fillStyle = lin(c, X - 5, 0, X + 5, 0, [0, '#9fc6da'], [.35, '#28485c'], [1, '#081724']); c.fillRect(X - 5, 0, 10, F); }
    c.fillStyle = '#081320'; c.fillRect(0, 0, W, 16); c.fillStyle = '#ffe49a'; c.fillRect(0, 16, W, 2); c.fillStyle = lin(c, 0, 18, 0, 90, [0, 'rgba(255,220,140,.22)'], [1, 'rgba(255,220,140,0)']); c.fillRect(0, 18, W, 72);
    c.fillStyle = lin(c, 0, F, 0, H, [0, '#4b6a7e'], [.2, '#1d3447'], [1, '#08121d']); c.fillRect(0, F, W, H - F); c.fillStyle = 'rgba(255,228,160,.6)'; c.fillRect(0, F - 1, W, 1.6);
    if (modell) ORTE(W, F).forEach(o => sockel(c, o));
  });
  function konzern(c, W, H, t, { modell } = {}) {
    etage(c, W, H, !!modell); const F = H - 58, O = ORTE(W, F);
    /* Verkehr tief unten und ein Flugzeug */
    for (let k = 0; k < 46; k++) { const hin = k % 2, u = (wirr(k) + t * (.012 + .01 * wirr(k + 3))) % 1, X = (hin ? u : 1 - u) * W, Y = F - 12 - hin * 7 + Math.sin(X * .004) * 5; if (modell && O.some(([a, , s]) => Math.abs(X + 3 - a) < 48 * s + 5)) continue; c.fillStyle = hin ? 'rgba(255,240,200,.9)' : 'rgba(255,96,72,.9)'; c.fillRect(X, Y, 7, 1.8); }
    const fx = (t * 26) % (W + 200) - 100, fy = 96 - fx * .02; c.fillStyle = '#dceaf4'; c.fillRect(fx, fy, 9, 1.4); if (t % 1 < .25) schein(c, fx + 4, fy, 8, 8, '#ff6a50');
    if (!modell) return;
    O.forEach(([X, Y, s], i) => { const art = i ? 'gold' : modell; stueck(c, 'h' + art, X, Y - 2 + Math.sin(t * .8 + i) * 1.5, s * 1.02, [104, 66, 50, 60], z => helm(z, 0, 0, 1, art)); }); staub(c, O, t);
  }

  /* ================= Kartenbilder: Bühne mit Leuchtring ================= */
  function karte(c, W, H, art) {
    const M = W / 2, B = H * .86, R = H * .43, licht = { gold: '#ffc23a', kinder: '#9fe06a', renn: '#ff7a66', kupplung: '#7fc4ff', kunststoff: '#c79bff', falter: '#9fe06a', koenig: '#ffc23a' }[art] || '#5fd6ea';
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#07121f'], [.74, '#17405a'], [.745, '#0f2a3c'], [1, '#050c15']); c.fillRect(0, 0, W, H); for (let k = 0; k < 18; k++) { c.fillStyle = `rgba(150,215,245,${(.02 + wirr(k) * .06).toFixed(3)})`; c.fillRect(W * k / 18, 0, W / 18 - 2, H * .74); }
    schein(c, M, H * .48, R * 2.3, R * 1.9, licht, .5); c.save(); c.beginPath(); c.rect(0, 0, W, H * .8); c.clip(); c.fillStyle = 'rgba(5,14,26,.55)'; kreis(c, M, H * .48, R); c.fill(); c.shadowColor = licht; c.shadowBlur = 16; c.lineWidth = 3.4; c.strokeStyle = licht; c.stroke(); c.shadowBlur = 0; c.lineWidth = 1.2; c.strokeStyle = '#ffffff'; c.stroke(); c.restore();
    [[-.34, .3], [.34, -.3]].forEach(([q, w]) => { c.save(); c.translate(M + W * q, -4); c.rotate(w); flaeche(c, lin(c, 0, 0, 0, H, [0, 'rgba(255,246,214,.38)'], [1, 'rgba(255,240,190,0)']), [-4, 0], [4, 0], [34, H * 1.1], [-34, H * 1.1]); c.restore(); });
    c.fillStyle = lin(c, M - 90, 0, M + 90, 0, [0, '#2a4c61'], [.3, '#b9dcea'], [.6, '#4d7488'], [1, '#13293a']); c.beginPath(); c.ellipse(M, B + 5, W * .4, H * .085, 0, 0, TAU); c.fill(); c.fillStyle = lin(c, 0, B - 8, 0, B + 12, [0, '#2f5468'], [1, '#0d2130']); c.beginPath(); c.ellipse(M, B + 1, W * .4, H * .08, 0, 0, TAU); c.fill(); schein(c, M, B + 1, W * .32, H * .06, '#fff0c0', .5);
    const s = H / 158;
    if (art === 'premiere') { anhaenger(c, M - 6 * s, B + 3, 1.75 * s, 'pinguin', .3); for (let k = 0; k < 46; k++) { c.save(); c.translate(wirr(k + 7) * W, wirr(k + 30) * H * .8); c.rotate(wirr(k) * 6); c.fillStyle = [GOLD, '#ff7a5a', '#7fe0e6', '#ffffff', '#9fe06a'][k % 5]; c.globalAlpha = .9; c.fillRect(-2.6, -1.2, 5.2, 2.4); c.restore(); } }
    else if (art === 'kupplung') { [[-52, 0], [0, 0], [52, 0], [-26, -30], [26, -30], [0, -60]].forEach(([a, b]) => { c.save(); c.translate(M + a * s, B + b * s); c.scale(s, s); kupplung(c); c.restore(); }); }
    else if (art === 'kunststoff') kunststoff(c, M, B + 2, s); else if (!HELM[art]) anhaenger(c, M - 6 * s, B + 3, 1.75 * s, art, .3); else helm(c, M - (art === 'renn' || art === 'gold' ? -4 : 3) * s, B + 3, 2.15 * s, art);
  }
  /* Anhängerkupplung: Fangmaul mit Kugel, 50 breit, 28 hoch */
  function kupplung(c) {
    c.lineCap = c.lineJoin = 'round'; schein(c, 0, 0, 27, 3, '#000000', .6); const stahl = [[0, '#ffffff'], [.35, '#b7cbd8'], [.7, '#587284'], [1, '#c2d6e2']];
    c.fillStyle = lin(c, 0, -20, 0, -8, ...stahl); c.beginPath(); c.roundRect(-25, -19, 30, 11, 3); c.fill(); c.fillStyle = '#12283a'; [-19, -10].forEach(q => { kreis(c, q, -13.5, 2.1); c.fill(); });
    c.fillStyle = lin(c, 0, -27, 0, -6, [0, '#ffe79a'], [.45, GOLD], [1, '#a5680e']); c.beginPath(); c.moveTo(-2, -8); c.lineTo(-2, -20); c.quadraticCurveTo(2, -27, 13, -27); c.quadraticCurveTo(24, -26, 24, -14); c.lineTo(24, -8); c.lineTo(19, -8); c.quadraticCurveTo(19, -17, 12, -17); c.quadraticCurveTo(5, -17, 5, -8); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.65)'; c.beginPath(); c.ellipse(10, -24, 7, 1.4, -.1, 0, TAU); c.fill();
    c.fillStyle = rad(c, 10, -11, 9, [0, '#ffffff'], [.5, '#a9bfcc'], [1, '#3a5263']); kreis(c, 12, -8.5, 6); c.fill(); c.fillStyle = '#4b6474'; c.fillRect(9.5, -4, 5, 4);
  }
  /* Bunte Körner rieseln in einen Haufen, darauf die rohe Helmschale */
  function kunststoff(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s); const F = ['#ffd24a', '#ff7a5a', '#5fd6ea', '#c79bff', '#f4f8fb', '#7fe08a'], korn = (a, b, r, i) => { c.fillStyle = rad(c, a - r * .3, b - r * .4, r * 1.5, [0, '#ffffff'], [.35, F[i % 6]], [1, '#22304a']); c.beginPath(); c.ellipse(a, b, r * 1.15, r, wirr(i) * 3, 0, TAU); c.fill(); };
    for (let r = 8, i = 0; r >= 0; r--) for (let k = 0, n = 25 - Math.abs(r) * 2.4; k < n; k++, i++) korn((k - (n - 1) / 2) * 5.6 + (wirr(i) - .5) * 3, -2 - r * 3.7 + Math.abs(k - n / 2) * .25, 3 + wirr(i + 50) * .9, Math.floor(wirr(i + 9) * 60)); c.translate(0, -27); c.rotate(-.1); c.scale(1.45, 1.45); helm(c, 0, 6, 1, 'stadt'); c.restore();
    c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 22; i++) { const a = (i % 2 ? 1 : -1) * (58 + wirr(i) * 9), b = -20 - wirr(i + 4) * 105; korn(a, b, 2.5, Math.floor(wirr(i + 70) * 60)); } c.restore();
  }
  return { start, fabrik, konzern, karte, helm, transporter, roboter };
})();
