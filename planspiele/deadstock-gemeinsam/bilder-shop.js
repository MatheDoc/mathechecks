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
  Object.assign(DeadBilder, { versand, angebot });
})();
