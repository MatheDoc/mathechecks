'use strict';
/* Gezeichnetes der Stufe Online-Shop: ihre drei Sneaker, Personen, Kulisse und Auswahlkarte. Nach bilder.js laden, ergänzt DeadBilder.
   Ort ist der Shop im Handy und das Lager dahinter: Blau mit Rasterpunkten, Pakete, Klebeband. */
(() => {
  const { FARBEN: F, MODELLE, LEUTE, schuh, paket, klebeband, band, stift } = DeadBilder, { TINTE, FETT, lin, rad, kasten, speicher, raster, graffiti, herz } = stift, { wirr } = Kapitel;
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

  /* Kulisse der Stufe: in der Auswahl der Versand in Betrieb, während der Fragen (Kapitel.S) das Lager bei Nacht */
  const stapel = (c, x0, x1, y, hoehe, i0) => { let X = x0, i = i0; while (X < x1) { const b = 70 + 40 * wirr(i), n = Math.round(hoehe((X - x0) / (x1 - x0)) + .7 * wirr(i + 3)); let Y = y; for (let k = 0; k < n; k++) { const h = 30 + 22 * wirr(i * 7 + k); paket(c, X + 6 * (wirr(i + k * 3) - .5), Y, b, h, ['#cf9a62', '#c28a52', '#dba974'][(i + k) % 3]); Y -= h; } X += b + 8; i++; } };
  const versandFest = speicher((c, W, H) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#0b0f3a'], [.55, '#16268c'], [1, '#3a1ea8']); c.fillRect(0, 0, W, H); raster(c, W * .55, 0, W * .45, H, 'rgba(255,62,165,.34)', 20, true); raster(c, 0, 0, W * .4, H * .7, 'rgba(46,230,214,.08)', 20); graffiti(c, 'KAUFEN', W * .5, H - 140, Math.min(W * .15, 180), ['', '', ''], { umriss: 'rgba(165,185,255,.24)', winkel: -.04 });
    c.fillStyle = lin(c, 0, H - 46, 0, H, [0, '#0a0e36'], [1, '#04061c']); c.fillRect(0, H - 46, W, 46); stapel(c, -10, W * .17, H - 10, q => 2.7 - 1.7 * q, 0); stapel(c, W * .87, W, H - 10, q => 1.2 + 1.6 * q, 22); c.fillStyle = 'rgba(6,8,32,.22)'; c.fillRect(0, H - 200, W, 200); c.fillStyle = '#1c2352'; for (let i = 0; i < 6; i++) c.fillRect(W * (.22 + i * .12), H - 48, 12, 40);
  });
  const lagerFest = speicher((c, W, H) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#070a26'], [.6, '#0d1550'], [1, '#1a1160']); c.fillRect(0, 0, W, H); raster(c, W * .6, 0, W * .4, H * .8, 'rgba(255,62,165,.09)', 20, true); const y = H - 92;
    /* ferne Regale, darin Pakete im Dunkeln */
    for (let r = 0, X = -20; X < W; r++) { const b = 150 + 40 * wirr(r), h = 118 + 34 * wirr(r + 4); c.fillStyle = '#0a103c'; c.fillRect(X, y - h, b, h); for (let e = 0; e * 34 < h - 20; e++) { const Y = y - e * 34 - 6; for (let q = X + 6, i = 0; q < X + b - 26; i++) { const w = 18 + 16 * wirr(r * 17 + e * 5 + i), k = 13 + 11 * wirr(r * 7 + e * 3 + i); if (wirr(r * 11 + e * 13 + i * 3) > .25) { c.fillStyle = `rgba(${120 + 30 * wirr(i)},${96 + 20 * wirr(i + r)},110,.42)`; c.fillRect(q, Y - k, w, k); c.fillStyle = 'rgba(230,220,255,.16)'; c.fillRect(q + w * .4, Y - k, w * .18, k); } q += w + 4; } c.fillStyle = 'rgba(130,150,240,.38)'; c.fillRect(X, Y, b, 2.4); } c.fillStyle = 'rgba(130,150,240,.3)'; c.fillRect(X, y - h - 6, 3, h + 6); c.fillRect(X + b - 3, y - h - 6, 3, h + 6); X += b + 26; }
    c.fillStyle = lin(c, 0, y, 0, H, [0, '#101850'], [1, '#050824']); c.fillRect(0, y, W, H - y); [.2, .5, .8].forEach(q => { c.fillStyle = lin(c, 0, 0, 0, y + 30, [0, 'rgba(150,180,255,.15)'], [1, 'rgba(150,180,255,0)']); c.beginPath(); c.moveTo(W * q - 18, 0); c.lineTo(W * q + 18, 0); c.lineTo(W * q + 170, y + 30); c.lineTo(W * q - 170, y + 30); c.fill(); });
  });
  /* Lieferdrohne mit Paket, Mitte (x, y) */
  function drohne(c, x, y, s, t) {
    c.save(); c.translate(x, y); c.scale(s, s); c.rotate(.07 + .03 * Math.sin(t * 1.3)); c.strokeStyle = 'rgba(220,228,255,.7)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-14, 8); c.lineTo(-10, 26); c.moveTo(14, 8); c.lineTo(10, 26); c.stroke(); paket(c, -23, 56, 46, 32); c.strokeStyle = '#e8ebff'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-44, -5); c.lineTo(44, -5); c.stroke();
    c.fillStyle = lin(c, 0, -14, 0, 10, [0, '#ffffff'], [1, '#8f9ad0']); c.strokeStyle = TINTE; c.lineWidth = 1.6; kasten(c, -21, -13, 42, 22, 10); c.fill(); c.stroke(); c.fillStyle = F.pink; kasten(c, -9, -5, 18, 7, 3.5); c.fill(); [-44, 44].forEach((d, i) => { c.fillStyle = '#39406e'; c.fillRect(d - 3, -15, 6, 11); c.fillStyle = `rgba(220,232,255,${.32 + .16 * Math.sin(t * 23 + i)})`; c.beginPath(); c.ellipse(d, -17, 25, 3.6, 0, 0, 7); c.fill(); }); c.fillStyle = Math.sin(t * 4) > 0 ? '#72ffb0' : '#1f6b46'; c.beginPath(); c.arc(0, 13, 2.4, 0, 7); c.fill(); c.restore();
  }
  /* Pakete auf dem Band: x Anfang, b Länge, T Oberkante, v Pixel je Sekunde, n Stück */
  function laufband(c, x, b, T, t, v, n, blass) { band(c, x, T, b, t * v / 40); c.save(); c.beginPath(); c.rect(x + 2, 0, b - 4, T + 2); c.clip(); c.globalAlpha = blass; for (let i = 0; i < n; i++) { const w = 48 + 26 * wirr(i + 5); paket(c, x - 90 + (t * v + i * (b + 160) / n) % (b + 160), T, w, 28 + 16 * wirr(i + 11), ['#cf9a62', '#c28a52', '#dba974'][i % 3]); } c.restore(); }
  function versand(c, W, H, t) {
    if (Kapitel.S) { lagerFest(c, W, H); laufband(c, -30, W + 60, H - 46, t, 15, 7, .62); c.fillStyle = 'rgba(7,10,38,.24)'; return c.fillRect(0, H - 110, W, 110); }
    versandFest(c, W, H); laufband(c, W * .18, W * .68, H - 62, t, 38, 7, 1); const X = (t * 44 + W * .62) % (W + 260) - 130; drohne(c, X, 66 + 12 * Math.sin(t * .9), 1.05, t);
    for (let i = 0; i < 7; i++) { const u = (t * .11 + i / 7) % 1; c.globalAlpha = .85 * Math.min(1, 5 * u, 2 * (1 - u)); herz(c, W * (.58 + .4 * wirr(i + 2)) + 14 * Math.sin(u * 7 + i * 2), H - 70 - (H - 90) * u, 7 + 4 * (i % 3), [F.pink, '#ffffff', F.gelb][i % 3]); } c.globalAlpha = 1;
  }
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
