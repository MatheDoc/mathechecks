'use strict';
/* Bilder des Preiskampfs, auch für die Startseite des Spiels (../index.html). Braucht kapitel.js. */
const PreiskampfBilder = (() => {
  /* ================= Bilder: Anhänger, Kulisse ================= */
  /* Anhänger mit Radaufstandspunkt (x, y), Breite etwa 60·s */
  function anhaenger(c, x, y, s, key, col, linie = '#1a120a') {
    c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; c.fillStyle = col; c.strokeStyle = linie; c.lineWidth = 2;
    c.beginPath(); c.moveTo(26, -14); c.lineTo(38, -14); c.strokeStyle = col; c.stroke(); c.strokeStyle = linie;
    if (key === 'kolibri') { c.beginPath(); c.moveTo(-28, -12); c.lineTo(-24, -34); c.quadraticCurveTo(-6, -50, 12, -40); c.lineTo(28, -12); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = 'rgba(200,235,255,.85)'; c.beginPath(); c.moveTo(-4, -20); c.lineTo(-2, -39); c.quadraticCurveTo(6, -40, 11, -35); c.lineTo(20, -20); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = '#ff7a4a'; c.beginPath(); c.moveTo(-24, -32); c.lineTo(-24, -58); c.stroke(); c.fillStyle = '#ff7a4a'; c.beginPath(); c.moveTo(-24, -58); c.lineTo(-10, -53); c.lineTo(-24, -48); c.fill(); }
    else if (key === 'streuner') { c.beginPath(); c.roundRect(-28, -38, 56, 27, 5); c.fill(); c.stroke();
      c.fillStyle = '#1a120a'; c.beginPath(); c.roundRect(-8, -34, 28, 16, 4); c.fill();
      c.fillStyle = '#c98f55'; c.beginPath(); c.arc(6, -25, 6.5, 0, 7); c.fill(); c.beginPath(); c.moveTo(1, -29); c.lineTo(-1, -36); c.lineTo(5, -32); c.moveTo(11, -29); c.lineTo(13, -36); c.lineTo(7, -32); c.fill();
      c.fillStyle = '#1a120a'; [[3.5, -26], [8.5, -26], [6, -22.5]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 1.1, 0, 7); c.fill(); }); }
    else { c.beginPath(); c.roundRect(-32, -22, 62, 11, 3); c.fill(); c.stroke(); c.fillStyle = '#eee6da'; c.beginPath(); c.roundRect(-16, -48, 28, 26, 3); c.fill(); c.stroke();
      c.fillStyle = '#8fb7c9'; c.beginPath(); c.arc(-2, -33, 8, 0, 7); c.fill(); c.stroke(); c.lineWidth = 1.5; c.beginPath(); c.moveTo(-12, -44); c.lineTo(-6, -44); c.stroke(); }
    c.fillStyle = '#1a120a'; c.strokeStyle = '#d9cdbd'; c.lineWidth = 2; c.beginPath(); c.arc(0, -8, 8.5, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(0, -8, 2, 0, 7); c.stroke(); c.restore();
  }
  function kulisse(c, W, H, t, modell) {   /* modell: das gewählte, sonst alle drei im Wechsel */
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d0906'); g.addColorStop(.62, '#26170c'); g.addColorStop(1, '#62371a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const x0 = W * .04, w = Math.min(640, W * .46), n = 6, z = w / n, by = H - 124, sx = x0 + w * .8, dunkel = '#070403';
    for (let k = 0; k < 7; k++) { const u = (t * .05 + k / 7) % 1; c.fillStyle = `rgba(255,222,190,${(.13 * (1 - u)).toFixed(3)})`; c.beginPath(); c.arc(sx + 12 + u * 110 + Math.sin(t * .4 + k) * 7, H - 262 - u * 130, 9 + u * 34, 0, 7); c.fill(); }
    c.fillStyle = dunkel; c.fillRect(sx, H - 256, 24, 150); c.beginPath(); c.moveTo(x0, H); c.lineTo(x0, by); for (let i = 0; i < n; i++) { c.lineTo(x0 + (i + 1) * z, by - 46); c.lineTo(x0 + (i + 1) * z, by); } c.lineTo(x0 + w, H); c.fill();
    c.font = '800 24px Bahnschrift, "Arial Narrow", system-ui'; c.fillStyle = 'rgba(255,210,74,.8)'; c.fillText('V E L O T E C', x0 + 20, by + 34);
    for (let k = 0; k < 34; k++) { const q = Kapitel.wirr(k); if (q > .4) { c.fillStyle = `rgba(255,190,100,${(.1 + q * .35).toFixed(2)})`; c.fillRect(x0 + 18 + (k % 17) * 36, by + 52 + Math.floor(k / 17) * 32, 21, 16); } }
    const lx = W * .68, lw = W * .28; c.fillStyle = dunkel; c.fillRect(lx, H - 84, lw, 84); c.beginPath(); c.moveTo(lx - 8, H - 84); c.lineTo(lx + lw / 2, H - 112); c.lineTo(lx + lw + 8, H - 84); c.fill();
    const key = modell || ['kolibri', 'streuner', 'packesel'][Math.floor(t / 40) % 3], ax = (t * 34) % (W + 500) - 150; anhaenger(c, ax, H - 3, 1.15, key, 'rgba(255,200,144,.75)');
  }
  /* Karte: ein Modell auf dem Hallenboden */
  function karte(x, W, H, key, col) { x.fillStyle = 'rgba(255,200,140,.12)'; x.beginPath(); x.ellipse(W / 2, H - 14, 105, 9, 0, 0, 7); x.fill(); anhaenger(x, W / 2, H - 14, 2.6, key, col); }

  return { anhaenger, kulisse, karte };
})();
