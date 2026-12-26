'use strict';
/* Gezeichnetes der Stufe Online-Shop: ihre drei Sneaker, Personen, Kulisse und Auswahlkarte. Nach bilder.js laden, ergänzt DeadBilder.
   Ort ist der Shop im Handy und das Lager dahinter: Blau mit Rasterpunkten, Pakete, Klebeband. */
(() => {
  const { FARBEN: F, MODELLE, LEUTE, schuh, paket, klebeband, stift } = DeadBilder, { TINTE, FETT, lin, rad, kasten, speicher, raster, graffiti, herz } = stift, { wirr } = Kapitel;
  Object.assign(MODELLE, {
    /* Nova Lite: leichter Schuh aus Netz, durchscheinende Sohle */
    novalite: { form: 'halb', farben: ['#e6ff5a', '#a8ee3c', '#4fc06a'], innen: '#14432f', zunge: '#f6ffd0', ferse: '#ff3ea5', leiste: '#ffffff', kappe: '#d6ff52', schnur: '#ff3ea5', naht: 'rgba(20,80,50,.55)', heben: 3,
      muster(z) { z.gitter('rgba(20,110,60,.34)', 5); z.flaeche('M30-9L41-33L50-27L47-20L56-22L38-9Z', '#ff3ea5', .9); },
      sohle(z) { z.flaeche('M3-14C28-12 66-12 97-13.500C102-9 101-3 95 0L10 0C3-1 0-8 3-14Z', z.lin(-14, 0, '#eafcff', '#8fdcf0'), 1.5); z.farbe('rgba(255,255,255,.9)'); for (let i = 0; i < 9; i++) z.ellipse(13 + i * 9.6, -6.6, 3.1, 3); z.farbe('rgba(40,150,190,.45)'); for (let i = 0; i < 9; i++) z.ellipse(13 + i * 9.6, -6, 1.8, 1.6); } },
    /* Wave Pro: Bestseller mit Wellen in Sohle und Seite */
    wavepro: { form: 'halb', farben: ['#ffffff', '#dfe8ff', '#a9bdf5'], innen: '#142268', zunge: '#ffffff', ferse: '#2b50ff', leiste: '#2b50ff', kappe: '#eef3ff', schnur: '#19d3e6', naht: 'rgba(40,60,160,.5)', heben: 5,
      muster(z) { ['#19d3e6', '#2b50ff', '#142268'].forEach((f, i) => { const y = -25 + i * 5; z.flaeche(`M18 ${y + 4}C26 ${y - 8} 34 ${y - 8} 41 ${y}C48 ${y + 7} 56 ${y + 5} 68 ${y - 1}L68-8L18-8Z`, f, .7); }); },
      sohle(z) { let d = 'M1-17C8-19 16-16 26-15C46-13 72-13 98-15C103-10 101-5 97-2'; for (let i = 0; i < 6; i++) { const x = 97 - i * 15; d += `C${x - 3} 2 ${x - 9} 2 ${x - 11}-2C${x - 12}-4 ${x - 14}-4 ${x - 15}-2`; } z.flaeche(d + 'C2-5-1-11 1-17Z', z.lin(-17, 0, '#ffffff', '#c4d2ff'), 1.5); z.flaeche('M2-12C12-6 20-14 32-10C44-6 54-13 66-10C78-7 88-12 100-10C100-8 100-7 99-6C88-8 78-3 66-6C54-9 44-2 32-6C20-10 12-2 3-8Z', '#19d3e6', .6); } },
    /* Onyx High: schwarzes Leder, goldene Kanten, geschliffene Flächen */
    onyxhigh: { form: 'hoch', farben: ['#4b4a5e', '#262533', '#0f0e17'], innen: '#d9a83a', zunge: '#33313f', ferse: '#d9a83a', leiste: '#15141d', kappe: '#33313f', schnur: '#f2cf73', naht: 'rgba(242,207,115,.85)',
      muster(z) { [['M12-60L30-56L20-40Z', .16], ['M30-56L20-40L36-34Z', .06], ['M20-40L36-34L24-16Z', .13], ['M36-34L24-16L48-10Z', .05], ['M36-34L56-26L48-10Z', .17], ['M56-26L48-10L74-10Z', .08]].forEach(([d, a]) => z.flaeche(d, `rgba(205,200,255,${a})`, .5)); z.flaeche('M25-9L46-27L52-24L34-9Z', '#d9a83a', .8); },
      sohle(z) { z.flaeche('M5.500-12C35-10.500 70-10.500 98-12.500C101-8 99.500-2 94 0L11 0C5-.500 3.500-7 5.500-12Z', z.lin(-12, 0, '#2a2836', '#0c0b12'), 1.5); z.flaeche('M4.800-9.500C35-8 70-8 99.500-10L99.700-7.300C70-5.300 35-5.300 4.700-6.800Z', '#f2cf73', .5); },
      deko(z) { z.flaeche('M14-46L18-51L24-51L28-46L21-38Z', '#f2cf73', 1); z.flaeche('M18-46L21-51L24-46L21-38Z', '#fff3c4', .5); } },
  });

  /* Kulisse der Stufe: der Shop bei Nacht, unten Pakete */
  const versandFest = speicher((c, W, H) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#080b2b'], [.6, '#101a66'], [1, '#22127a']); c.fillRect(0, 0, W, H); raster(c, W * .55, 0, W * .45, H, 'rgba(255,62,165,.15)', 20, true); raster(c, 0, 0, W * .4, H * .7, 'rgba(46,230,214,.06)', 20);
    graffiti(c, 'KAUFEN', W * .5, H - 150, Math.min(W * .15, 180), ['', '', ''], { umriss: 'rgba(165,185,255,.15)', winkel: -.04 }); c.fillStyle = '#050720'; c.fillRect(0, H - 12, W, 12);
    let X = -10, i = 0; while (X < W + 10) { const b = 70 + 46 * wirr(i), q = Math.abs(2 * X / W - 1), n = Math.round(.7 + 2.4 * q ** 1.5 + .7 * wirr(i + 3)); let y = H - 6; for (let k = 0; k < n; k++) { const h = 30 + 22 * wirr(i * 7 + k); paket(c, X + 6 * (wirr(i + k * 3) - .5), y, b, h, ['#cf9a62', '#c28a52', '#dba974'][(i + k) % 3]); y -= h; } X += b + 8; i++; }
    c.fillStyle = lin(c, 0, H - 220, 0, H, [0, 'rgba(6,8,32,0)'], [.3, 'rgba(6,8,32,.4)'], [1, 'rgba(6,8,32,.62)']); c.fillRect(0, H - 220, W, 220);
  });
  const versand = (c, W, H) => versandFest(c, W, H);
  /* Auswahlkarte: der Sneaker als Angebot im Shop */
  function angebot(c, W, H, key) {
    const f = { novalite: ['#ff3ea5', '#7a1fa8'], wavepro: ['#ffe53b', '#ff8a45'], onyxhigh: ['#5f7dff', '#1a2fb8'] }[key]; c.fillStyle = lin(c, 0, 0, W, H, [0, f[0]], [1, f[1]]); c.fillRect(0, 0, W, H); raster(c, 0, 0, W, H, 'rgba(255,255,255,.3)', 15);
    c.fillStyle = 'rgba(10,8,40,.3)'; c.beginPath(); c.ellipse(W / 2, H - 19, W * .3, 7, 0, 0, 7); c.fill(); const hoch = key === 'onyxhigh'; schuh(c, W / 2, H - 20, Math.min(hoch ? 158 : 184, (H - 28) / (hoch ? .8 : .6)), key, { winkel: -.04 });
    c.fillStyle = '#fff'; c.beginPath(); c.arc(W - 26, 25, 15, 0, 7); c.fill(); herz(c, W - 26, 26, 8, F.pink);
  }

  /* Personen der Stufe. Shop-Managerin hier und Buchhalter (bilder.js) sind in beiden Kapiteln dieselben; die Fahrerin gehört nur zum Zoll. */
  Object.assign(LEUTE, {
    managerin: { haut: '#c98f68', haar: '#2a1a1c', kleid: '#d43d8a', weich: true, frisur: 'lang', schmuck: 'ohrringe', tracht: 'pulli' },
    fahrerin: { haut: '#efc6a2', haar: '#b8642f', kleid: '#2f7fb0', weich: true, frisur: 'zopf', kopf: 'kappe', deck: '#ff8a45', tracht: 'weste', augen: '#4f7a5f' },
    konkurrentin: { haut: '#f0c9a4', haar: '#e3c27a', kleid: '#1d1d28', weich: true, frisur: 'bob', tracht: 'blazer', schmuck: 'perlen', augen: '#4f7fa8' },
    spediteurin: { haut: '#8a5a3c', haar: '#1b1310', kleid: '#1f9a8c', weich: true, frisur: 'locken', tracht: 'latz' },
    beraterin: { haut: '#e8b88f', haar: '#8d8a94', kleid: '#2c3f7a', weich: true, alt: true, frisur: 'dutt', brille: true, tracht: 'blazer' },
    influencerin: { haut: '#e9b58c', haar: '#ff6fb8', kleid: '#6b4bd8', weich: true, frisur: 'welle', schmuck: 'ohrringe', tracht: 'pulli' },
    service: { haut: '#7a4b32', haar: '#15100e', kleid: '#e0a526', frisur: 'kurz', kopf: 'funk', bart: 'stoppeln', tracht: 'hemd' },
    /* Zurück an Absender: der Paketdienst hat zwei Gesichter, den Chef und den Boten */
    kartenfirma: { haut: '#e8b88f', haar: '#1d1720', kleid: '#d9a83a', weich: true, frisur: 'bob', schmuck: 'ohrringe', tracht: 'blazer' },
    paketdienst: { haut: '#efc6a2', haar: '#8c8279', kleid: '#5a3a1e', gesicht: 'kantig', alt: true, frisur: 'kurz', bart: 'schnurr', tracht: 'anzug', krawatte: '#ffb02e' },
    paketbote: { haut: '#8a5a3c', haar: '#15100e', kleid: '#7a4b22', frisur: 'seiten', kopf: 'kappe', deck: '#5a3a1e', bart: 'stoppeln', tracht: 'uniform', besatz: '#ffb02e' },
    putzer: { haut: '#d9a57c', haar: '#3a2a20', kleid: '#2f7f78', gesicht: 'rund', frisur: 'locken', bart: 'voll', tracht: 'latz' },
    kundin: { haut: '#f0c9a4', haar: '#a8432f', kleid: '#4f6fd0', weich: true, frisur: 'dutt', tracht: 'pulli', augen: '#5f7f55' },
  });

  /* ---------- Für die Läufe: (x, y) ist immer links unten ---------- */
  /* Zolltor: zwei Pfosten mit Schild, dazwischen eine Schranke; offen von 0 bis 1 */
  function zolltor(c, x, y, b, h, offen = 0) {
    const p = b * .12, s = h * .26; c.fillStyle = lin(c, 0, y - h, 0, y, [0, '#dfe5f5'], [1, '#7f8bb5']); [x, x + b - p].forEach(X => { kasten(c, X, y - h + s * .5, p, h - s * .5, 2); c.fill(); });
    c.fillStyle = '#17307a'; c.strokeStyle = '#ffffff'; c.lineWidth = 2; kasten(c, x - b * .08, y - h, b * 1.16, s, 3); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.font = `700 ${s * .68}px Bahnschrift, system-ui`; c.textAlign = 'center'; c.fillText('ZOLL', x + b / 2, y - h + s * .74);
    const l = b * .84; c.save(); c.translate(x + p / 2, y - h * .34); c.rotate(-1.25 * offen); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#fff' : '#ff4a4a'; c.fillRect(i * l / 6, -h * .028, l / 6 + .5, h * .056); } c.restore(); c.fillStyle = F.gelb; c.beginPath(); c.arc(x + p / 2, y - h * .34, h * .045, 0, 7); c.fill();
  }
  /* Lieferwagen, fährt nach rechts; dreh: Stellung der Räder */
  function lkw(c, x, y, b, dreh = 0) {
    const h = b * .5, r = b * .085; c.save(); c.lineWidth = 1.2; c.strokeStyle = TINTE; c.fillStyle = lin(c, 0, y - h, 0, y, [0, '#ffffff'], [1, '#b9c4ea']); kasten(c, x, y - h - r * .6, b * .68, h - r * .2, 3); c.fill(); c.stroke();
    klebeband(c, x + 1, y - h * .52, b * .68 - 2, b * .075, 'DS'); c.fillStyle = '#2b50ff'; c.beginPath(); c.moveTo(x + b * .7, y - r * .8); c.lineTo(x + b * .7, y - h * .86); c.lineTo(x + b * .86, y - h * .86); c.lineTo(x + b * .98, y - h * .46); c.lineTo(x + b, y - r * .8); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#bfeaff'; c.beginPath(); c.moveTo(x + b * .76, y - h * .48); c.lineTo(x + b * .76, y - h * .77); c.lineTo(x + b * .845, y - h * .77); c.lineTo(x + b * .925, y - h * .48); c.closePath(); c.fill();
    [.17, .5, .85].forEach(q => { const X = x + b * q, Y = y - r; c.fillStyle = '#0b0b14'; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); c.fillStyle = '#9aa5d6'; c.beginPath(); c.arc(X, Y, r * .5, 0, 7); c.fill(); c.strokeStyle = '#0b0b14'; c.beginPath(); c.moveTo(X - r * .5 * Math.cos(dreh), Y - r * .5 * Math.sin(dreh)); c.lineTo(X + r * .5 * Math.cos(dreh), Y + r * .5 * Math.sin(dreh)); c.stroke(); }); c.restore();
  }
  /* Stapel aus n flachen Kisten, wächst von unten; farbe(i) je Kiste, hohl: nur Umrisse */
  function kisten(c, x, y, spalten, g, n, farbe, hohl = false) {
    const h = g * .62; for (let i = 0; i < n; i++) { const X = x + (i % spalten) * g, Y = y - (Math.floor(i / spalten) + 1) * h, f = farbe(i); if (hohl) { c.strokeStyle = f; c.lineWidth = 1.3; c.strokeRect(X + 1.4, Y + 1.4, g - 2.8, h - 2.8); continue; } c.fillStyle = f; c.fillRect(X + .7, Y + .7, g - 1.4, h - 1.4); c.fillStyle = 'rgba(0,0,0,.24)'; c.fillRect(X + .7, Y + h * .34, g - 1.4, Math.max(1, h * .1)); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(X + g * .42, Y + .7, g * .16, h - 1.4); }
  }
  /* Haus eines Kunden, licht: Fenster hell */
  function haus(c, x, y, b, h, farbe, licht = true) {
    const w = h * .6; c.save(); c.lineWidth = 1.2; c.strokeStyle = TINTE; c.fillStyle = lin(c, 0, y - h, 0, y, [0, '#4a5ac0'], [1, '#232c74']); kasten(c, x, y - w, b, w, 1.5); c.fill(); c.stroke();
    c.fillStyle = farbe; c.beginPath(); c.moveTo(x - b * .08, y - w); c.lineTo(x + b / 2, y - h); c.lineTo(x + b * 1.08, y - w); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#0e133e'; c.fillRect(x + b * .14, y - w * .66, b * .28, w * .66); c.fillStyle = licht ? '#ffe9a0' : '#39437f'; c.fillRect(x + b * .56, y - w * .7, b * .28, w * .34); c.restore();
  }
  /* Regal mit n Fächern in Spalten, wächst von oben; farbe(i): Farbe des Pakets im Fach i, '' für ein leeres Fach */
  function regal(c, x, y, spalten, g, n, farbe) {
    const h = g * .72; for (let i = 0; i < n; i++) { const X = x + (i % spalten) * g, Y = y + Math.floor(i / spalten) * h, f = farbe(i); c.fillStyle = '#080c2c'; c.fillRect(X, Y, g, h); if (f) { c.fillStyle = f; c.fillRect(X + 3, Y + h * .22, g - 6, h * .78 - 2); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(X + g * .42, Y + h * .22, g * .16, h * .78 - 2); } c.strokeStyle = '#8b97d8'; c.lineWidth = 1.2; c.strokeRect(X, Y, g, h); }
  }
  Object.assign(DeadBilder, { versand, angebot, zolltor, lkw, kisten, haus, regal });
})();
