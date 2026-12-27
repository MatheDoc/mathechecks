'use strict';
/* Gezeichnetes der Stufe Prüfzentrum, das bilder.js nicht hat: Labortisch, Verkaufsregal, Ersatzkarton in Übergröße, Trainer der Basketball-Liga. Nach bilder.js laden, ergänzt DeadBilder.
   Sneaker, Kulisse (zentrum) und Auswahlkarte (vitrine) der Stufe stehen in bilder.js. */
(() => {
  const { FARBEN: F, LEUTE, schuh, stift } = DeadBilder, { TINTE, FETT, lin, rad, kreis, zug, kasten } = stift;
  /* liga, nicht trainer: So heißt der Fußballtrainer aus „Nasse Kartons“ */
  Object.assign(LEUTE, { liga: { haut: '#6f4630', haar: '#14100e', kleid: '#e0662a', gesicht: 'oval', frisur: 'kurz', bart: 'stoppeln', tracht: 'pulli' } });

  /* Labortisch mit UV-Lampe und Lupe, der Sneaker liegt darunter; (x, y) links unten, b Breite, an von 0 bis 1: Helligkeit der Lampe */
  function labortisch(c, x, y, b, art, an = 1) {
    const s = b / 180; c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; c.strokeStyle = TINTE; c.lineWidth = 2;
    c.fillStyle = rad(c, 84, -62, 92, [0, `rgba(185,140,255,${.5 * an})`], [1, 'rgba(185,140,255,0)']); c.fillRect(-20, -150, 210, 130);
    c.fillStyle = '#3b2a63'; [[12, 12], [156, 12]].forEach(([X, w]) => { c.fillRect(X, -30, w, 30); c.strokeRect(X, -30, w, 30); }); c.fillStyle = lin(c, 0, -42, 0, -28, [0, '#d9cdf0'], [1, '#8b79b5']); kasten(c, 0, -42, 180, 14, 4); c.fill(); c.stroke();
    /* Lampe am Gelenkarm */
    c.strokeStyle = '#8e7ab4'; c.lineWidth = 6; zug(c, [160, -44], [166, -100], [118, -130]); c.stroke(); c.fillStyle = '#8e7ab4'; kreis(c, 166, -100, 6); c.fill();
    c.strokeStyle = TINTE; c.lineWidth = 2; c.fillStyle = '#5a4588'; zug(c, [62, -118], [74, -136], [122, -136], [134, -118]); c.closePath(); c.fill(); c.stroke(); c.save(); c.shadowColor = F.uv; c.shadowBlur = 18 * an; c.fillStyle = `rgba(226,206,255,${.35 + .6 * an})`; kasten(c, 64, -119, 68, 6, 3); c.fill(); c.restore();
    c.fillStyle = `rgba(185,140,255,${.2 * an})`; zug(c, [66, -113], [130, -113], [158, -42], [22, -42]); c.closePath(); c.fill(); if (art) schuh(c, 86, -42, 92, art);
    /* Lupe */
    c.strokeStyle = '#c9b8e6'; c.lineWidth = 7; zug(c, [36, -60], [16, -42]); c.stroke(); kreis(c, 46, -71, 15); c.fillStyle = 'rgba(190,240,255,.22)'; c.fill(); c.lineWidth = 4; c.stroke(); c.restore();
  }
  /* Kasse mit Regalschild: hier wird ungeprüft verkauft; (x, y) links unten, b Breite */
  function kassentisch(c, x, y, b) {
    const s = b / 120; c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = TINTE; c.lineWidth = 2; c.lineJoin = 'round';
    c.fillStyle = lin(c, 0, -44, 0, 0, [0, '#7a3fb0'], [1, '#3a1c60']); kasten(c, 0, -44, 120, 44, 4); c.fill(); c.stroke(); c.fillStyle = F.pink; c.fillRect(1, -36, 118, 5); c.fillStyle = '#e7dcf7'; kasten(c, -5, -51, 130, 9, 3); c.fill(); c.stroke();
    c.fillStyle = '#2a2140'; kasten(c, 18, -72, 52, 21, 3); c.fill(); c.stroke(); c.save(); c.translate(44, -72); c.transform(1, 0, -.16, 1, 0, 0); c.fillStyle = '#4a3a72'; kasten(c, -24, -34, 48, 34, 4); c.fill(); c.stroke(); c.fillStyle = '#baf7d6'; kasten(c, -19, -29, 38, 20, 2); c.fill(); c.fillStyle = '#12482f'; c.font = `900 15px ${FETT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('€', 0, -18.5); c.restore();
    c.fillStyle = '#fff'; zug(c, [82, -51], [82, -80], [87, -76], [92, -80], [97, -76], [102, -80], [102, -51]); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#8a7fa0'; [-70, -64, -58].forEach(Y => c.fillRect(86, Y, 12, 2)); c.restore();
  }
  /* Ersatzkarton in Übergröße, Aufschrift XXL erst ab lesbarer Größe; art: da, übrig oder fehlt; (x, y) links unten */
  function ersatz(c, x, y, b, art) {
    const h = b * .62; c.lineWidth = Math.max(.7, b * .05);
    if (art === 'fehlt') { c.strokeStyle = F.falsch; c.setLineDash([b * .16, b * .12]); kasten(c, x, y - h, b, h, 1.5); c.stroke(); c.setLineDash([]); return; }
    c.fillStyle = art === 'da' ? F.echt : F.orange; kasten(c, x, y - h, b, h, 1.5); c.fill(); c.fillStyle = 'rgba(8,2,20,.28)'; c.fillRect(x, y - h * .68, b, Math.max(1, h * .08));
    if (b > 22) { c.fillStyle = TINTE; c.font = `900 ${h * .5}px ${FETT}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('XXL', x + b / 2, y - h * .12); }
  }
  Object.assign(DeadBilder, { labortisch, kassentisch, ersatz });
})();
