'use strict';
/* Alles Gezeichnete von Deadstock: Sneaker, Kartons, Scanner, Kulissen der drei Stufen, Kartenbilder und die Personen (../kapitel-baustein/leute.js).
   Flohmarkt: warme Lampen am Abend. Online-Shop: blaues Lager. Prüfzentrum: Violett mit UV-Licht. Unbewegtes liegt in speicher(). Braucht kapitel.js. */
const DeadBilder = (() => {
  const TAU = 2 * Math.PI, { wirr } = Kapitel;
  const FARBEN = { echt: '#5fe39a', falsch: '#ff6b7d', uv: '#b98cff', orange: '#ff8a45', karton: '#c98f58', nacht: '#05020c' }, F = FARBEN;
  const lin = (c, x0, y0, x1, y1, ...st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; };
  const rad = (c, x, y, r, ...st) => { const g = c.createRadialGradient(x, y, 0, x, y, r); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; };
  const kreis = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); }, zug = (c, ...p) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); }, kasten = (c, x, y, b, h, r = 0) => { c.beginPath(); c.roundRect(x, y, b, h, r); };
  /* Unbewegtes einmal zeichnen und danach nur noch kopieren. Neu nur, wenn sich Größe, Auflösung oder Lage (p) ändern oder der Browser den Inhalt verwirft. */
  function speicher(male) {
    let key = '', bild = null;
    return (c, W, H, ...p) => {
      const f = Math.abs(c.getTransform().a) || 1, k = [W, H, f.toFixed(3), ...p].join();
      if (k !== key) { const l = document.createElement('canvas'); l.width = Math.ceil(W * f); l.height = Math.ceil(H * f); l.addEventListener('contextlost', () => { if (bild === l) key = ''; }); const x = l.getContext('2d'); x.scale(f, f); male(x, W, H, ...p); bild = l; key = k; }
      c.drawImage(bild, 0, 0, W, H);
    };
  }

  /* ================= Sneaker: Zeichenfläche 100 breit, Sohle auf y = 0, Spitze rechts ================= */
  const MODELLE = {
    mondfahrer: { schaft: -46, sohle: 15, leder: ['#f4f7fb', '#aab6c8', '#6d7a90'], kappe: '#d5dde9', streif: '#5cc8ff', gummi: ['#ffffff', '#9fb0c8'], schnur: '#5cc8ff', polster: true },
    goldrausch: { schaft: -64, sohle: 9, leder: ['#4a2a20', '#2a1614', '#160a0c'], kappe: '#3a201a', streif: '#ffd24a', gummi: ['#fff1cf', '#c9a766'], schnur: '#ffe9a8' },
    nullserie: { schaft: -42, sohle: 9, leder: ['#fffdf6', '#ddd2c0', '#a89880'], kappe: '#efe6d6', streif: '#ff5a3c', gummi: ['#dff3ff', '#8ec4dd'], schnur: '#ff5a3c', muster: true },
    gassen: { schaft: -42, sohle: 9, leder: ['#e8674e', '#b23c32', '#6f1f22'], kappe: '#f3e7d8', streif: '#fff2e2', gummi: ['#fffaf0', '#cbbfae'], schnur: '#fff' },
    blau: { schaft: -44, sohle: 11, leder: ['#5aa9ff', '#2c66c4', '#173a7a'], kappe: '#dbe9ff', streif: '#ffd24a', gummi: ['#fff', '#b9c7dc'], schnur: '#fff' },
    gruen: { schaft: -60, sohle: 9, leder: ['#5fd6a0', '#268a66', '#124a3a'], kappe: '#e6f5ec', streif: '#0d2f26', gummi: ['#fff', '#b9d2c6'], schnur: '#fff' },
  };
  /* (x, y) Mitte der Sohle unten, b Breite */
  function schuh(c, x, y, b, art, o = {}) {
    const m = MODELLE[art], s = b / 100, S = m.schaft, d = -m.sohle; c.save(); c.translate(x, y); c.rotate(o.winkel || 0); c.scale(o.links ? -s : s, s); c.translate(-50, 0); c.lineJoin = c.lineCap = 'round'; c.lineWidth = 1.6; c.strokeStyle = '#0c0614';
    const oben = () => { c.beginPath(); c.moveTo(6, d); c.bezierCurveTo(2, d - 10, 7, S + 14, 7, S + 3); c.quadraticCurveTo(8, S - 3, 14, S - 1); c.quadraticCurveTo(24, S + 5, 34, S + 1); c.bezierCurveTo(40, S * .72, 50, S * .5 - 4, 63, d - 17); c.bezierCurveTo(78, d - 18, 95, d - 14, 96, d); c.closePath(); };
    oben(); c.fillStyle = lin(c, 0, S, 30, 0, [0, m.leder[0]], [.55, m.leder[1]], [1, m.leder[2]]); c.fill(); c.save(); oben(); c.clip();
    c.fillStyle = m.kappe; c.beginPath(); c.moveTo(74, d + 1); c.quadraticCurveTo(72, d - 12, 80, d - 20); c.lineTo(100, d - 20); c.lineTo(100, d + 1); c.fill(); c.strokeStyle = 'rgba(0,0,0,.28)'; c.stroke();
    c.fillStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.moveTo(4, d); c.lineTo(5, d - 15); c.quadraticCurveTo(20, d - 17, 23, d); c.fill();
    if (m.polster) { c.strokeStyle = 'rgba(70,88,120,.55)'; c.lineWidth = 2; [.35, .6, .85].forEach(q => { c.beginPath(); c.moveTo(2, S * q); c.quadraticCurveTo(24, S * q + 5, 44, S * q); c.stroke(); }); }
    if (m.muster) { c.setLineDash([2.4, 2.4]); c.strokeStyle = 'rgba(90,60,40,.75)'; c.lineWidth = 1; zug(c, [10, d - 4], [70, d - 4], [70, d - 20]); c.stroke(); zug(c, [12, S + 9], [34, S + 9], [58, d - 20]); c.stroke(); c.setLineDash([]); }
    c.fillStyle = m.streif; c.beginPath(); c.moveTo(24, d - 5); c.quadraticCurveTo(44, d - 7, 60, d - 21); c.lineTo(66, d - 17); c.quadraticCurveTo(48, d - 1, 27, d + 1); c.closePath(); c.fill(); c.restore();
    c.strokeStyle = '#0c0614'; c.lineWidth = 1.6; oben(); c.stroke();
    c.strokeStyle = m.schnur; c.lineWidth = 2.3; for (let i = 0; i < 4; i++) { const q = i / 3.4, X = 37 + 21 * q, Y = S * .82 + (d - 20 - S * .82) * q; zug(c, [X - 5, Y + 4], [X + 3, Y - 1]); c.stroke(); }
    c.strokeStyle = '#0c0614'; c.lineWidth = 1.6; c.fillStyle = lin(c, 0, d, 0, 0, [0, m.gummi[0]], [1, m.gummi[1]]); c.beginPath(); c.moveTo(4, d); c.lineTo(97, d); c.quadraticCurveTo(100, d * .4, 93, 0); c.lineTo(9, 0); c.quadraticCurveTo(2, -1, 4, d); c.fill(); c.stroke(); if (m.sohle > 10) { c.fillStyle = 'rgba(60,80,110,.4)'; for (let i = 0; i < 7; i++) c.fillRect(14 + i * 12, d * .55, 6, 3); }
    c.restore();
  }
  /* kleiner Schuh in einer Farbe, für Stapel mit vielen Paaren; (x, y) links unten */
  function schuhchen(c, x, y, b, farbe) { const s = b / 10; c.fillStyle = farbe; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 6.4 * s); c.lineTo(x + 3.6 * s, y - 6.4 * s); c.quadraticCurveTo(x + 5 * s, y - 3.6 * s, x + 9 * s, y - 3 * s); c.quadraticCurveTo(x + 10 * s, y - 2 * s, x + 10 * s, y); c.closePath(); c.fill(); }
  function karton(c, x, y, b, h, f = F.karton, o = {}) {
    c.fillStyle = lin(c, x, y - h, x, y, [0, f], [1, '#4d2f22']); c.strokeStyle = 'rgba(12,6,16,.7)'; c.lineWidth = 1.2; kasten(c, x, y - h, b, h, 1.5); c.fill(); c.stroke(); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x, y - h + h * .28, b, 1.6); if (o.etikett !== false) { c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(x + b * .62, y - h * .55, b * .24, h * .28); }
  }
  /* Scannerbogen: Mitte x, Boden y, Höhe h; alarm 0 bis 1 */
  function bogen(c, x, y, h, alarm = 0, t = 0, strahl = null) {
    const b = h * .86, r = 10; c.save(); c.fillStyle = lin(c, x - b / 2, 0, x + b / 2, 0, [0, '#8e7ab4'], [.5, '#4c3a72'], [1, '#2a1c48']); c.strokeStyle = '#0c0614'; c.lineWidth = 1.5; c.beginPath(); c.roundRect(x - b / 2, y - h, b, h, [r, r, 0, 0]); c.roundRect(x - b / 2 + h * .15, y - h * .82, b - h * .3, h * .82, [6, 6, 0, 0]); c.fill('evenodd'); c.stroke();
    c.fillStyle = 'rgba(120,70,220,.22)'; c.fillRect(x - b / 2 + h * .15, y - h * .82, b - h * .3, h * .82); const farbe = alarm > .02 ? '255,107,125' : '185,140,255', sx = strahl == null ? x + Math.sin(t * 2.1) * (b / 2 - h * .2) : strahl;
    c.fillStyle = lin(c, sx - 12, 0, sx + 12, 0, [0, `rgba(${farbe},0)`], [.5, `rgba(${farbe},.75)`], [1, `rgba(${farbe},0)`]); c.fillRect(sx - 12, y - h * .82, 24, h * .82);
    c.fillStyle = alarm > .02 ? F.falsch : '#4b3a6a'; if (alarm > .02) { c.shadowColor = F.falsch; c.shadowBlur = 22 * alarm; } kreis(c, x, y - h - 5, h * .055 + 2); c.fill(); c.restore();
  }
  const band = (c, x, y, b, t = 0) => { c.fillStyle = '#1a1030'; kasten(c, x, y, b, 14, 7); c.fill(); c.strokeStyle = 'rgba(200,170,255,.45)'; c.lineWidth = 1.2; c.stroke(); c.save(); kasten(c, x, y, b, 14, 7); c.clip(); c.strokeStyle = 'rgba(200,170,255,.28)'; for (let X = x - 20 + (t * 40) % 20; X < x + b; X += 20) { zug(c, [X, y + 14], [X + 8, y]); c.stroke(); } c.restore(); };
  const roehre = (c, x, y, b, hell = 1) => { c.save(); c.shadowColor = F.uv; c.shadowBlur = 26 * hell; c.fillStyle = `rgba(222,200,255,${.55 + .4 * hell})`; kasten(c, x, y, b, 5, 3); c.fill(); c.restore(); };
  /* Regal mit Schuhkartons */
  function regal(c, x, y, b, h, i0, FARBE, licht = 1) {
    const n = Math.max(1, Math.round(h / 44)), fach = h / n; c.save(); c.globalAlpha = licht; for (let r = 0; r < n; r++) { const Y = y + (r + 1) * fach; let X = x + 4, i = i0 + r * 17; while (X < x + b - 26) { const w = 24 + 16 * wirr(i), hh = 11 + 5 * wirr(i + 3), k = 1 + Math.floor(wirr(i + 9) * 2.6); if (wirr(i + 5) > .14) for (let q = 0; q < k && (q + 1) * hh < fach - 6; q++) karton(c, X, Y - 3 - q * hh, Math.min(w, x + b - 4 - X), hh, FARBE[Math.floor(wirr(i + q + 11) * FARBE.length)]); X += w + 3; i++; } c.fillStyle = '#0c0716'; c.fillRect(x, Y - 3, b, 4); } c.fillRect(x - 2, y, 4, h); c.fillRect(x + b - 2, y, 4, h); c.restore();
  }
  const boden = (c, W, y, H, farbe) => { c.strokeStyle = farbe; c.lineWidth = 1; for (let i = -14; i <= 14; i++) { zug(c, [W / 2 + i * 46, y], [W / 2 + i * 210, H]); c.stroke(); } for (let i = 1; i < 6; i++) { const Y = y + (H - y) * (i / 6) ** 1.7; zug(c, [0, Y], [W, Y]); c.stroke(); } };

  /* ================= Kulissen ================= */
  /* Prüfzentrum während des Kapitels: dunkel, Regale am Rand, UV-Röhren, ein wandernder Scannerstrahl */
  const zentrumFest = speicher((c, W, H) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#1a0b33'], [.55, '#0d0620'], [1, '#05020c']); c.fillRect(0, 0, W, H); const y = H - 70; c.fillStyle = rad(c, W / 2, 30, W * .6, [0, 'rgba(150,95,255,.28)'], [1, 'rgba(90,40,170,0)']); c.fillRect(0, 0, W, H);
    const K = ['#5b3a78', '#7a4a5e', '#3f3a78', '#8a5a4a']; regal(c, -20, 90, W * .16, y - 90, 3, K, .6); regal(c, W * .85, 90, W * .17, y - 90, 40, K, .6); c.fillStyle = '#080312'; c.fillRect(0, y, W, H - y); boden(c, W, y, H, 'rgba(170,120,255,.16)');
  });
  function zentrum(c, W, H, t) { zentrumFest(c, W, H); for (let i = 0; i < 4; i++) roehre(c, W * (.1 + i * .22), 3, W * .13, i === 2 ? .7 + .3 * Math.sin(t * 9) * (Math.sin(t * .7) > .8) : .9); const X = W / 2 + Math.sin(t * .35) * W * .46; c.fillStyle = lin(c, X - 40, 0, X + 40, 0, [0, 'rgba(185,140,255,0)'], [.5, 'rgba(185,140,255,.16)'], [1, 'rgba(185,140,255,0)']); c.fillRect(X - 40, 0, 80, H); }

  /* Startseite, Stufe 1: Flohmarkt am Abend. G: Tischkante, x: linker Rand des freien Platzes neben dem Text */
  const marktFest = speicher((c, W, H, G, x) => {
    c.fillStyle = lin(c, 0, 0, 0, G, [0, '#0b1230'], [.55, '#3a2350'], [1, '#a4523f']); c.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(255,255,255,${.15 + .5 * wirr(i)})`; c.fillRect(wirr(i + 90) * W, wirr(i + 300) * G * .5, 1.3, 1.3); }
    c.fillStyle = '#170d26'; for (let i = 0; i < 26; i++) { const X = i * W / 24 - 20, h = 50 + 90 * wirr(i + 7); c.fillRect(X, G - h, W / 24 + 2, h + 10); c.fillStyle = 'rgba(255,205,130,.4)'; for (let j = 0; j < 4; j++) if (wirr(i * 5 + j) > .6) c.fillRect(X + 8 + (j % 2) * 18, G - h + 12 + j * 15, 5, 7); c.fillStyle = '#170d26'; }
    /* Pflaster unter dem Text und den Karten */
    c.fillStyle = lin(c, 0, G, 0, H, [0, '#3a2030'], [.25, '#241425'], [1, '#0b0a1c']); c.fillRect(0, G, W, H - G); c.strokeStyle = 'rgba(0,0,0,.25)'; for (let r = 0; r < 14; r++) { const Y = G + 8 + r * r * 3.1 + r * 8; for (let i = 0; i < W / 60 + 2; i++) { c.beginPath(); c.ellipse(i * 60 + (r % 2) * 30, Y, 29, 5 + r, 0, 0, TAU); c.stroke(); } }
    /* Stand: Dach, Pfosten, Tisch, Ware */
    const b = Math.min(560, W - x - 20), dach = G - 210, T = G - 34; c.fillStyle = rad(c, x + b / 2, T - 60, b * .62, [0, 'rgba(255,190,110,.42)'], [1, 'rgba(255,170,90,0)']); c.fillRect(0, 0, W, H); c.strokeStyle = '#1d1016'; c.lineWidth = 6; [x + 14, x + b - 14].forEach(X => { zug(c, [X, dach + 20], [X, G + 34]); c.stroke(); });
    const n = 10, q = b / n; for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? '#f3e3cf' : '#e2603f'; zug(c, [x + 24 + i * (b - 48) / n, dach - 26], [x + 24 + (i + 1) * (b - 48) / n, dach - 26], [x + (i + 1) * q, dach + 22], [x + i * q, dach + 22]); c.fill(); c.beginPath(); c.arc(x + (i + .5) * q, dach + 22, q / 2, 0, Math.PI); c.fill(); }
    c.fillStyle = lin(c, 0, dach - 26, 0, dach + 40, [0, 'rgba(20,8,20,.45)'], [1, 'rgba(20,8,20,0)']); c.fillRect(x, dach - 26, b, 66); c.fillStyle = lin(c, 0, T, 0, G + 40, [0, '#7d3a34'], [1, '#33161f']); kasten(c, x - 6, T, b + 12, 72, 3); c.fill(); c.fillStyle = '#c98f58'; c.fillRect(x - 10, T - 5, b + 20, 9); c.fillStyle = 'rgba(0,0,0,.22)'; for (let i = 0; i < 12; i++) c.fillRect(x + 20 + i * b / 12, T + 8, 3, 60);
    karton(c, x + 30, T - 5, 84, 28, '#c98f58'); karton(c, x + 36, T - 33, 74, 25, '#5b7fae'); schuh(c, x + 73, T - 58, 88, 'gassen'); schuh(c, x + b * .4, T - 5, 116, 'blau'); karton(c, x + b * .55, T - 5, 92, 30, '#a5566a'); schuh(c, x + b * .55 + 46, T - 35, 104, 'gruen', { links: true }); schuh(c, x + b * .87, T - 5, 104, 'mondfahrer', { links: true });
    c.save(); c.translate(x + b * .27, T - 18); c.rotate(-.06); c.fillStyle = '#fff3dc'; kasten(c, -24, -20, 48, 32, 3); c.fill(); c.fillStyle = '#8a2f22'; c.font = '800 13px Bahnschrift, system-ui'; c.textAlign = 'center'; c.fillText('ALLES', 0, -7); c.fillText('ECHT!', 0, 7); c.restore();
  });
  function markt(c, W, H, t, { G, x }) {
    marktFest(c, W, H, G, x); const b = Math.min(560, W - x - 20), y = G - 172; c.strokeStyle = 'rgba(20,8,14,.8)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x + 14, y); c.quadraticCurveTo(x + b / 2, y + 40, x + b - 14, y); c.stroke();
    for (let i = 1; i < 10; i++) { const u = i / 10, X = x + 14 + (b - 28) * u, Y = y + 80 * u * (1 - u) + 6, h = .75 + .25 * Math.sin(t * 1.7 + i * 2.1); c.fillStyle = rad(c, X, Y, 20, [0, `rgba(255,214,130,${.6 * h})`], [1, 'rgba(255,190,90,0)']); kreis(c, X, Y, 20); c.fill(); c.fillStyle = '#fff0c4'; kreis(c, X, Y, 3.6); c.fill(); }
  }
  /* Stufe 2: Lager des Online-Shops. frei { x, y, b, h }: Fläche rechts neben den Karten */
  const shopFest = speicher((c, W, H, x, y, b, h) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#0b0a1c'], [.2, '#0b1a38'], [.8, '#0a1530'], [1, '#0d0722']); c.fillRect(0, 0, W, H); regal(c, W * .02, 90, W * .3, H - 150, 5, ['#3c5f94', '#54739e', '#6a5a7a', '#8a6a55'], .33); regal(c, W * .35, 90, W * .28, H - 150, 70, ['#3c5f94', '#54739e', '#6a5a7a'], .26);
    c.fillStyle = lin(c, 0, 0, 0, 160, [0, '#0b0a1c'], [1, 'rgba(11,10,28,0)']); c.fillRect(0, 0, W, 160); if (b < 200) return; const m = x + b / 2, T = y + h * .82; c.fillStyle = rad(c, m, y + h * .4, b * .8, [0, 'rgba(80,170,255,.3)'], [1, 'rgba(40,90,200,0)']); c.fillRect(0, 0, W, H);
    /* Packtisch mit Bildschirm und Paketen */
    const g = Math.min(1, b / 380); c.save(); c.translate(m, T); c.scale(g, g); c.fillStyle = '#25344f'; c.fillRect(-170, 0, 340, 12); c.fillRect(-150, 12, 12, 60); c.fillRect(138, 12, 12, 60); c.fillStyle = '#131d30'; c.fillRect(-46, -16, 60, 16); c.fillRect(-22, -40, 12, 30); c.fillStyle = '#1b2a45'; c.strokeStyle = '#6fa8e6'; c.lineWidth = 2; kasten(c, -120, -170, 208, 132, 8); c.fill(); c.stroke();
    c.fillStyle = '#e9f3ff'; kasten(c, -110, -160, 188, 112, 4); c.fill(); c.fillStyle = '#2b6fd0'; c.fillRect(-110, -160, 188, 17); [['blau', 0], ['gassen', 1], ['gruen', 2]].forEach(([a, i]) => { c.fillStyle = '#cfe0f5'; kasten(c, -102 + i * 60, -134, 52, 48, 3); c.fill(); schuh(c, -76 + i * 60, -94, 44, a); c.fillStyle = '#ff8a45'; kasten(c, -94 + i * 60, -76, 36, 11, 5); c.fill(); });
    [[100, 58, 40], [104, 48, 34]].reduce((Y, [X, w, k]) => { karton(c, X, Y, w, k, '#cf9a62'); c.fillStyle = 'rgba(255,236,200,.6)'; c.fillRect(X + w / 2 - 4, Y - k, 8, k); return Y - k; }, 0); c.restore();
  });
  function shop(c, W, H, t, { x, y, b, h }) { shopFest(c, W, H, ...[x, y, b, h].map(Math.round)); if (b < 200) return; const g = Math.min(1, b / 380), m = x + b / 2, T = y + h * .82; for (let i = 0; i < 3; i++) { c.fillStyle = `rgba(95,227,154,${.35 + .6 * (Math.sin(t * 2 - i) > .2)})`; kreis(c, m + (54 + i * 9) * g, T - 151.5 * g, 2.6 * g); c.fill(); } }
  /* Stufe 3: Prüfzentrum mit Scanner und Band */
  const laborFest = speicher((c, W, H) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#0d0722'], [.3, '#1b0c36'], [1, '#07030f']); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, W * .78, H * .45, W * .4, [0, 'rgba(150,95,255,.34)'], [1, 'rgba(90,40,170,0)']); c.fillRect(0, 0, W, H); regal(c, W * .02, 80, W * .26, H - 150, 90, ['#5b3a78', '#7a4a5e', '#3f3a78'], .35); boden(c, W, H - 70, H, 'rgba(170,120,255,.2)');
  });
  function labor(c, W, H, t, { x, y, b, h }) {
    laborFest(c, W, H); if (b < 200) return; [.08, .56].forEach(q => roehre(c, x + b * q, 34, b * .36, .9)); const m = x + b / 2, T = y + h * .78, u = (t * .16) % 1, X = x + 10 + (b - 20) * u, i = Math.floor(t * .16) % 3, g = Math.min(150, h * .5, b * .42);
    band(c, x, T, b, t); schuh(c, X, T, g * .62, ['mondfahrer', 'goldrausch', 'nullserie'][i]); bogen(c, m, T, g, i === 1 ? Math.max(0, 1 - Math.abs(X - m - 20) / 60) : 0, t); c.fillStyle = '#24173f'; [x + 24, x + b - 36].forEach(q => c.fillRect(q, T + 14, 12, 50));
  }

  /* ================= Kartenbilder der Startseite ================= */
  const grund = (c, W, H, a, b) => { c.fillStyle = lin(c, 0, 0, 0, H, [0, a], [1, b]); c.fillRect(0, 0, W, H); }, schild = (c, x, y, r, f, z) => { c.fillStyle = f; kreis(c, x, y, r); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = r * .24; c.lineCap = c.lineJoin = 'round'; if (z === 'ja') zug(c, [x - r * .42, y], [x - r * .1, y + r * .34], [x + r * .46, y - r * .34]); else zug(c, [x - r * .34, y - r * .34], [x + r * .34, y + r * .34], [x, y], [x + r * .34, y - r * .34], [x - r * .34, y + r * .34]); c.stroke(); };
  const KARTEN = {
    /* acht Paare, alle mit Haken, dahinter der Rest im Schatten */
    acht(c, W, H) { grund(c, W, H, '#3a2350', '#a4523f'); c.fillStyle = '#7d3a34'; c.fillRect(0, H - 26, W, 26); c.fillStyle = '#c98f58'; c.fillRect(0, H - 30, W, 7); const A = ['gassen', 'blau', 'gruen', 'mondfahrer']; for (let i = 0; i < 8; i++) { const r = Math.floor(i / 4), X = W * (.14 + .24 * (i % 4)) + (r ? 0 : 10), Y = r ? H - 30 : H - 98; if (!r) { c.fillStyle = '#5a2c33'; c.fillRect(X - 40, Y, 80, 5); } schuh(c, X, Y, W * .17, A[(i + r) % 4]); schild(c, X + W * .06, Y - 46, 9, '#2fae70', 'ja'); } },
    /* Regen auf Kartons, die Liste verläuft */
    kartons(c, W, H) { grund(c, W, H, '#101a30', '#2c4a5a'); const y = H - 18; c.fillStyle = '#0d1826'; c.fillRect(0, y, W, 18); [[.1, 84, 42, 0], [.13, 74, 36, 42], [.37, 90, 44, 0], [.41, 70, 34, 44]].forEach(([X, b, h, o]) => karton(c, W * X, y - o, b, h, '#94694a')); c.save(); c.translate(W * .8, H * .5); c.rotate(.12); c.fillStyle = '#efe9da'; kasten(c, -38, -52, 76, 104, 3); c.fill(); c.strokeStyle = '#4b6fa5'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.globalAlpha = 1 - i * .13; c.beginPath(); c.moveTo(-28, -38 + i * 15); c.quadraticCurveTo(0, -38 + i * 15 + i * 2.4, 26 - 6 * wirr(i), -38 + i * 15); c.stroke(); } c.restore(); c.globalAlpha = .28; c.fillStyle = '#4b6fa5'; c.beginPath(); c.ellipse(W * .8, H * .72, 26, 12, .2, 0, TAU); c.fill(); c.globalAlpha = 1; c.strokeStyle = 'rgba(190,220,255,.45)'; c.lineWidth = 1.4; for (let i = 0; i < 70; i++) { const X = wirr(i) * W, Y = wirr(i + 50) * H; zug(c, [X, Y], [X - 4, Y + 13]); c.stroke(); } },
    /* Schranke vor dem Container */
    zoll(c, W, H) { grund(c, W, H, '#0b1a38', '#2a5a8a'); const y = H - 22; c.fillStyle = '#0c1626'; c.fillRect(0, y, W, 22); c.fillStyle = lin(c, 0, y - 88, 0, y, [0, '#e2603f'], [1, '#8a2f28']); kasten(c, W * .34, y - 88, W * .56, 86, 3); c.fill(); c.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 0; i < 16; i++) c.fillRect(W * .355 + i * W * .034, y - 82, W * .012, 74); schild(c, W * .62, y - 45, 20, '#8a1f2c', 'nein'); c.fillStyle = '#c8d4e4'; kasten(c, W * .1, y - 64, 24, 64, 3); c.fill(); c.save(); c.translate(W * .1 + 12, y - 54); c.rotate(-.1); const l = W * .66; for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff' : '#ff5a4a'; c.fillRect(i * l / 8, -5, l / 8 + .5, 10); } c.restore(); c.fillStyle = '#ffd24a'; kreis(c, W * .1 + 12, y - 70, 6); c.fill(); },
    /* Paket mit Pfeil zurück */
    absender(c, W, H) { grund(c, W, H, '#0d1f46', '#1a4676'); const y = H - 24, m = W * .5; c.fillStyle = '#0b1730'; c.fillRect(0, y, W, 24); karton(c, m - 66, y, 132, 78, '#cf9a62', { etikett: false }); c.fillStyle = 'rgba(255,236,200,.55)'; c.fillRect(m - 9, y - 78, 18, 78); c.fillStyle = '#fff'; kasten(c, m + 18, y - 40, 40, 26, 2); c.fill(); c.fillStyle = '#233'; for (let i = 0; i < 9; i++) c.fillRect(m + 22 + i * 3.7, y - 36, 1 + 2 * wirr(i), 13); c.strokeStyle = F.orange; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.arc(m, y - 62, 72, -.35, Math.PI + .35, true); c.stroke(); c.fillStyle = F.orange; const a = Math.PI + .35, X = m + 72 * Math.cos(a), Y = y - 62 + 72 * Math.sin(a); zug(c, [X - 15, Y - 5], [X + 15, Y - 9], [X + 4, Y + 17]); c.fill(); },
    /* Sneaker im Scanner, Alarm */
    scanner(c, W, H) { grund(c, W, H, '#2a1150', '#0c0520'); const y = H - 32; roehre(c, W * .08, 10, W * .3); roehre(c, W * .62, 10, W * .3); band(c, 14, y, W - 28); schuh(c, W * .17, y, 66, 'goldrausch'); schuh(c, W * .83, y, 66, 'mondfahrer'); c.fillStyle = rad(c, W / 2, y - 60, 120, [0, 'rgba(255,107,125,.35)'], [1, 'rgba(255,107,125,0)']); c.fillRect(0, 0, W, H); schuh(c, W / 2, y, 72, 'nullserie'); bogen(c, W / 2, y, 108, 1, 0, W / 2 + 14); c.strokeStyle = F.falsch; c.lineWidth = 2.5; [-1, 1].forEach(s => [22, 32].forEach(r => { c.beginPath(); c.arc(W / 2, y - 113, r, s > 0 ? -.5 : Math.PI - .5, s > 0 ? .5 : Math.PI + .5); c.stroke(); })); },
    /* Lupe über einer krummen Naht */
    naht(c, W, H) { grund(c, W, H, '#241046', '#0c0520'); schuh(c, W * .45, H - 16, W * .56, 'goldrausch'); const x = W * .66, y = H * .46, r = 42; c.strokeStyle = '#c9b8e6'; c.lineWidth = 11; c.lineCap = 'round'; zug(c, [x + 32, y + 32], [x + 62, y + 62]); c.stroke(); c.save(); kreis(c, x, y, r); c.fillStyle = '#4a2a20'; c.fill(); c.clip(); c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(x - r, y - r, 2 * r, r * .8); c.strokeStyle = '#ffe9a8'; c.lineWidth = 4; for (let i = -4; i < 5; i++) { const X = x + i * 11, Y = y + 9 * Math.sin(i * 1.3) + (i > 1 ? 8 : 0); zug(c, [X - 3, Y + 1], [X + 4, Y - 3 + 3 * Math.sin(i * 2)]); c.stroke(); } c.restore(); c.strokeStyle = '#e7dcf7'; c.lineWidth = 6; kreis(c, x, y, r); c.stroke(); },
  };
  const karte = key => (c, W, H) => { c.save(); KARTEN[key](c, W, H); c.restore(); };
  /* Auswahlkarte Prüfzentrum: der Sneaker auf dem Band unter UV-Licht */
  function vitrine(c, W, H, key) { grund(c, W, H, '#2a1150', '#0c0520'); c.fillStyle = rad(c, W / 2, H * .55, W * .45, [0, 'rgba(185,140,255,.4)'], [1, 'rgba(185,140,255,0)']); c.fillRect(0, 0, W, H); roehre(c, W * .3, 9, W * .4); band(c, 24, H - 30, W - 48); schuh(c, W / 2, H - 30, key === 'goldrausch' ? 150 : 168, key); }

  /* ================= Leute ================= */
  const LEUTE = {
    sammlerin: { haut: '#e8b88f', haar: '#c8c2cc', kleid: '#8a4f7a', weich: true, alt: true, frisur: 'bob', tracht: 'bluse', schmuck: 'perlen', brille: true },
    fremder: { haut: '#d9a57c', haar: '#2a211c', kleid: '#3a3f4a', gesicht: 'kantig', frisur: 'seiten', kopf: 'kappe', deck: '#23262e', bart: 'voll', tracht: 'pulli' },
    lager: { haut: '#8a5a3c', haar: '#1b1310', kleid: '#c2622e', weich: true, frisur: 'locken', tracht: 'weste' },
    verkauf: { haut: '#f0c9a4', haar: '#a8432f', kleid: '#2f7f78', weich: true, frisur: 'welle', tracht: 'hemd', augen: '#5f7f55' },
    vers: { haut: '#eac09c', haar: '#8c8279', kleid: '#39465c', gesicht: 'rund', frisur: 'kranz', alt: true, brille: true, tracht: 'anzug', krawatte: '#7a2f3f' },
    buch: { haut: '#c98f68', haar: '#241a16', kleid: '#5f6f3f', frisur: 'scheitel', brille: true, bart: 'schnurr', tracht: 'hemd' },
    vertreter: { haut: '#f0c9a4', haar: '#caa25a', kleid: '#2458b0', gesicht: 'kantig', frisur: 'scheitel', tracht: 'anzug', krawatte: '#ffb02e', augen: '#4f7fa8' },
    labor: { haut: '#d9a57c', haar: '#1d1720', kleid: '#e8edf4', weich: true, frisur: 'dutt', brille: true, tracht: 'blazer' },
    einkauf: { haut: '#e9b58c', haar: '#5a3426', kleid: '#8f2f45', weich: true, frisur: 'lang', schmuck: 'ohrringe', tracht: 'blazer' },
    anwalt: { haut: '#7a4b32', haar: '#15100e', kleid: '#20242e', weich: true, frisur: 'bob', tracht: 'blazer' },
    nord: { haut: '#efc6a2', haar: '#e4dfd6', kleid: '#2f5570', gesicht: 'rund', alt: true, frisur: 'kurz', bart: 'voll', tracht: 'pulli', augen: '#56707e' },
    hafen: { haut: '#c98f68', haar: '#3a2a20', kleid: '#2f6f8f', weich: true, frisur: 'zopf', kopf: 'helm', deck: '#ffd24a', tracht: 'weste' },
    rico: { haut: '#dba67c', haar: '#1c1512', kleid: '#b8862e', gesicht: 'kantig', frisur: 'locken', bart: 'stoppeln schnurr', tracht: 'hemd' },
  };
  return { FARBEN, LEUTE, schuh, schuhchen, karton, bogen, band, zentrum, markt, shop, labor, vitrine, karte };
})();
