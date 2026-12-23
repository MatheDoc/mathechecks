'use strict';
/* Bilder zu „Das Patent“, auch für die Startseite des Spiels (../index.html). */
const PatentBilder = (() => {
  const linie = a => `rgba(170,215,255,${a})`;
  /* ================= Bilder: Anhänger, Leute auf der Straße, Kulisse ================= */
  function rad(c, x, y, r, a, n) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); const w = c.lineWidth; c.lineWidth = w / 2.5; c.beginPath(); for (let k = 0; k < n; k++) { const q = a + k * 2 * Math.PI / n; c.moveTo(x, y); c.lineTo(x + r * Math.cos(q), y + r * Math.sin(q)); } c.stroke(); c.lineWidth = w; }
  /* Anhänger wie in einer technischen Zeichnung, Radaufstandspunkt (x, y), Breite etwa 60·s; rechts die Deichsel */
  function anhaenger(c, x, y, s, key, col, strich = '#04122b', a = 0, reifen = '#cfe4fb', dick = 1.8) {
    c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; c.fillStyle = col; c.strokeStyle = strich; c.lineWidth = dick;
    if (key === 'frosch') {   /* Bootsrumpf mit Froschaugen, Paddel */
      c.beginPath(); c.moveTo(28, -16); c.lineTo(43, -13); c.strokeStyle = col; c.lineWidth = dick + .8; c.stroke(); c.strokeStyle = strich; c.lineWidth = dick;
      c.strokeStyle = col; c.lineWidth = dick + .8; c.beginPath(); c.moveTo(-30, -48); c.lineTo(-2, -32); c.stroke(); c.strokeStyle = strich; c.lineWidth = dick; c.beginPath(); c.ellipse(-33, -50, 7, 3.6, .5, 0, 7); c.fill(); c.stroke();
      [6, 22].forEach(q => { c.beginPath(); c.arc(q, -38, 6.5, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(q + 1, -39, 1.6, 0, 7); c.stroke(); });
      c.beginPath(); c.moveTo(-36, -34); c.lineTo(38, -34); c.quadraticCurveTo(32, -11, 14, -11); c.lineTo(-24, -11); c.quadraticCurveTo(-34, -14, -36, -34); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(-34, -27); c.lineTo(35, -27); c.stroke();
    } else if (key === 'barista') {   /* Tresen mit Markise und Tasse */
      c.beginPath(); c.moveTo(28, -14); c.lineTo(42, -14); c.strokeStyle = col; c.lineWidth = dick + .8; c.stroke(); c.strokeStyle = strich; c.lineWidth = dick;
      c.fillRect(-28, -28, 56, 16); c.strokeRect(-28, -28, 56, 16); c.strokeStyle = col; c.beginPath(); c.moveTo(-25, -29); c.lineTo(-25, -50); c.moveTo(25, -29); c.lineTo(25, -50); c.moveTo(6, -36); c.quadraticCurveTo(12, -33, 5, -30); c.stroke(); c.strokeStyle = strich;
      c.beginPath(); c.moveTo(-26, -58); c.lineTo(26, -58); c.lineTo(33, -46); for (let i = 0; i < 5; i++) c.arc(26.4 - i * 13.2, -46, 6.6, 0, Math.PI); c.closePath(); c.fill(); c.stroke(); c.beginPath(); [-13, 0, 13].forEach(q => { c.moveTo(q * .8, -58); c.lineTo(q, -46); }); c.stroke();
      c.beginPath(); c.moveTo(-6, -37); c.lineTo(7, -37); c.lineTo(5, -28); c.lineTo(-4, -28); c.closePath(); c.fill(); c.stroke();
    } else {   /* Tropfenform mit Tür, Fenster und Mond */
      c.beginPath(); c.moveTo(28, -13); c.lineTo(42, -13); c.strokeStyle = col; c.lineWidth = dick + .8; c.stroke(); c.strokeStyle = strich; c.lineWidth = dick;
      c.beginPath(); c.moveTo(-34, -12); c.quadraticCurveTo(-30, -36, -4, -46); c.quadraticCurveTo(30, -52, 30, -20); c.lineTo(29, -12); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.roundRect(2, -39, 17, 25, 4); c.stroke(); c.fillStyle = reifen === '#cfe4fb' ? '#eaf6ff' : col; c.beginPath(); c.arc(10.5, -30, 5, 0, 7); c.fill(); c.stroke();
      c.beginPath(); c.arc(-13, -28, 5, .6, 4.9); c.quadraticCurveTo(-14, -27, -9, -25); c.fill(); c.stroke();
    }
    c.fillStyle = reifen === '#cfe4fb' ? '#04122b' : col; c.strokeStyle = reifen; c.lineWidth = dick; rad(c, -1, -8, 8, a, 6); c.restore();
  }
  /* Ein Mensch, 46·s hoch, geht nach rechts; ph: Schrittphase */
  function mensch(c, x, y, s, col, ph) {
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = c.fillStyle = col; c.lineCap = c.lineJoin = 'round'; c.lineWidth = 4; const q = 7 * Math.sin(ph);
    c.beginPath(); c.moveTo(q, 0); c.lineTo(0, -17); c.lineTo(-q, 0); c.stroke(); c.lineWidth = 8; c.beginPath(); c.moveTo(0, -19); c.lineTo(1, -31); c.stroke();
    c.lineWidth = 3; c.beginPath(); c.moveTo(1, -31); c.lineTo(-9, -21); c.stroke(); c.beginPath(); c.arc(2, -41, 5.5, 0, 7); c.fill(); c.restore();
  }
  function zahnrad(c, x, y, r, n, a) {
    const z = Math.min(9, r * .16), p = 2 * Math.PI / n; c.beginPath();
    for (let k = 0; k < n; k++) [[-.25, r + z], [.25, r + z], [.34, r - z], [.66, r - z]].forEach(([u, q]) => c.lineTo(x + q * Math.cos(a + (k + u) * p), y + q * Math.sin(a + (k + u) * p)));
    c.closePath(); c.moveTo(x + r * .62, y); c.arc(x, y, r * .62, 0, 7); c.moveTo(x + r * .16, y); c.arc(x, y, r * .16, 0, 7);
    for (let k = 0; k < 6; k++) { const w = a + k * Math.PI / 3; c.moveTo(x + r * .16 * Math.cos(w), y + r * .16 * Math.sin(w)); c.lineTo(x + r * .62 * Math.cos(w), y + r * .62 * Math.sin(w)); } c.stroke();
  }
  /* Blaupause: Getriebe und das gewählte Modell als technische Zeichnung */
  function kulisse(c, W, H, t, modell) {   /* modell: das gewählte, sonst alle drei im Wechsel */
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#040d1f'); g.addColorStop(.62, '#0a2148'); g.addColorStop(1, '#1c4c88'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    [[100, .075], [20, .03]].forEach(([d, al]) => { c.strokeStyle = linie(al); c.lineWidth = 1; c.beginPath(); for (let x = (W / 2) % d; x < W; x += d) { c.moveTo(x, 0); c.lineTo(x, H); } for (let y = H % d; y < H; y += d) { c.moveTo(0, y); c.lineTo(W, y); } c.stroke(); });
    c.strokeStyle = linie(.42); c.fillStyle = linie(.5); c.lineWidth = 1.5; c.font = '12px Consolas, ui-monospace, monospace';
    const N = [26, 15, 11], r = N.map(k => k * 3.7), gx = W * .8, gy = H - 150, a1 = t * .1; zahnrad(c, gx, gy, r[0], N[0], a1);
    [[1, -2.55], [2, -.62]].forEach(([i, th]) => { const d = r[0] + r[i]; zahnrad(c, gx + d * Math.cos(th), gy + d * Math.sin(th), r[i], N[i], th + Math.PI + ((th - a1) * N[0] - Math.PI) / N[i]); });
    c.setLineDash([14, 5, 3, 5]); c.strokeStyle = linie(.28); c.beginPath(); c.moveTo(gx - r[0] - 40, gy); c.lineTo(gx + r[0] + 40, gy); c.moveTo(gx, gy - r[0] - 40); c.lineTo(gx, H); c.stroke(); c.setLineDash([]);
    const key = modell || ['frosch', 'sieben', 'barista'][Math.floor(t / 40) % 3], x = W * .17, y = H - 44;
    anhaenger(c, x, y, 2.7, key, 'rgba(24,62,114,.45)', linie(.34), t * .25, linie(.34), .6);
    c.strokeStyle = linie(.35); c.beginPath(); c.moveTo(x - 190, y + 1); c.lineTo(x + 230, y + 1); c.moveTo(x - 92, y + 18); c.lineTo(x + 114, y + 18); [-92, 114].forEach(d => { c.moveTo(x + d, y + 12); c.lineTo(x + d, y + 24); }); c.stroke();
    c.fillText('V E L O T E C   ·   PATENT', x - 100, y + 34);
  }
  /* Karte: ein Modell als technische Zeichnung */
  function karte(x, W, H, key, col) { x.strokeStyle = linie(.35); x.lineWidth = 1; x.beginPath(); x.moveTo(W / 2 - 120, H - 13); x.lineTo(W / 2 + 130, H - 13); x.stroke(); anhaenger(x, W / 2 - 4, H - 14, 2.6, key, col); }

  return { linie, anhaenger, mensch, kulisse, karte };
})();
