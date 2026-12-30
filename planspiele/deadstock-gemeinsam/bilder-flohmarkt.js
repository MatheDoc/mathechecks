'use strict';
/* Gezeichnetes der Stufe Flohmarkt: ihre drei Sneaker, Personen, Kulisse und Auswahlkarte. Nach bilder.js laden, ergänzt DeadBilder.
   Ort ist das Oberdeck eines Parkhauses: Beton, Graffiti, Fahrbahnmarkierung, Ricos Transporter. Kein Marktstand, keine Lichterkette. */
(() => {
  const { FARBEN: F, MODELLE, LEUTE, schuh, karton, blaster, stift } = DeadBilder, { TINTE, FETT, BOX, lin, rad, kreis, zug, kasten, speicher, raster, graffiti, beton, stapelei } = stift, { wirr } = Kapitel;
  Object.assign(MODELLE, {
    /* Block Low: flacher Klassiker, große Farbflächen */
    block: { form: 'halb', farben: ['#fff8e6', '#f3e6c8', '#d8c49a'], innen: '#6b2f1c', zunge: '#fff8e6', ferse: '#e4482e', leiste: '#2f5fd0', kappe: '#ffc02e', schnur: '#ffffff', naht: 'rgba(80,50,20,.55)', streif: '#2f5fd0', gummi: ['#fffaf0', '#d9ccb0'],
      muster(z) { z.flaeche('M22-8L24-24C32-31 40-34 46-31L58-8Z', '#2f5fd0', .9); z.flaeche('M56-8L52-22C58-26 66-27 74-24L73-8Z', '#fff8e6', .9); } },
    /* City Runner: Laufschuh mit Keilsohle und schrägen Streifen */
    runner: { form: 'halb', farben: ['#4a5568', '#323b4d', '#1e2432'], innen: '#0f131c', zunge: '#ff8a45', ferse: '#ff8a45', leiste: '#aab4c8', kappe: '#aab4c8', schnur: '#ffd9b8', naht: 'rgba(255,190,140,.65)', heben: 4,
      muster(z) { z.farbe('rgba(255,255,255,.13)'); for (let i = 0; i < 12; i++) for (let j = 0; j < 5; j++) z.punkt(24 + i * 4 + (j % 2) * 2, -12 - j * 3.4, .7); ['M27-10L45-31L50-28L34-10Z', 'M39-10L54-26L59-24L46-10Z'].forEach(d => z.flaeche(d, '#f2f5fa', .7)); },
      sohle(z) { z.flaeche('M0-19C6-20 14-17 26-15C46-13 70-13 98-14.500C102-9 100-3 95 0L9 0C2-1-2-10 0-19Z', z.lin(-19, 0, '#ffffff', '#c9d1df'), 1.5); z.flaeche('M0-14C16-10 34-9 60-9C44-6 18-6 1-9Z', '#ff8a45', .7); z.flaeche('M5-3.500H99C98-1.500 97 0 95 0H9C7 0 6-1.500 5-3.500Z', '#1e2432'); } },
    /* Retro High: Basketballschuh der Achtziger, Riemen am Knöchel */
    retro: { form: 'hoch', farben: ['#ffffff', '#eceaf2', '#c3bfd2'], innen: '#3a1026', zunge: '#ffffff', ferse: '#d8264e', leiste: '#d8264e', kappe: '#ffffff', schnur: '#ffe53b', naht: 'rgba(70,40,80,.5)', streif: '#2bb8a8', gummi: ['#ffffff', '#cfc9da'],
      muster(z) { z.flaeche('M24-8C28-26 40-34 62-27C58-18 52-12 50-8Z', '#d8264e', .9); z.flaeche('M35-8C39-19 47-25 61-22C57-15 53-11 51-8Z', '#2bb8a8', .8); },
      deko(z) { z.flaeche('M7-57C16-52 27-52 37-57L39.500-50C28-45 16-45 8-49Z', '#2bb8a8', 1.2); z.flaeche('M27-53.500L35-56L37-50L29-47.500Z', '#ffe53b', .9); z.farbe('#d8264e'); z.punkt(17, -61, 2.6, .8); } },
  });

  /* Ricos Transporter von der Seite, Heck links offen; (x, y) links unten, b Breite */
  function transporter(c, x, y, b) {
    const s = b / 300; c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.strokeStyle = TINTE; c.lineWidth = 3;
    c.fillStyle = lin(c, 0, -150, 0, 0, [0, '#e9e4d8'], [1, '#a39c8e']); c.beginPath(); c.moveTo(6, -22); c.lineTo(6, -138); c.quadraticCurveTo(6, -150, 20, -150); c.lineTo(196, -150); c.quadraticCurveTo(216, -150, 230, -128); c.lineTo(252, -88); c.lineTo(286, -76); c.quadraticCurveTo(296, -72, 296, -58); c.lineTo(296, -22); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#1b2230'; zug(c, [190, -136], [206, -136], [236, -88], [190, -88]); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#0d0e14'; kasten(c, 18, -134, 84, 108, 4); c.fill(); c.stroke();
    karton(c, 24, -28, 72, 24, BOX[0]); karton(c, 28, -52, 64, 24, BOX[1]); karton(c, 24, -76, 70, 24, BOX[4]); graffiti(c, 'RICO', 146, -64, 38, ['#fff36b', '#ff3ea5', '#2ee6d6'], { winkel: -.08 });
    c.fillStyle = '#6d6a64'; c.fillRect(4, -26, 294, 10); [66, 238].forEach(X => { c.fillStyle = '#0b0b10'; kreis(c, X, -16, 24); c.fill(); c.fillStyle = '#9ba1b0'; kreis(c, X, -16, 11); c.fill(); }); c.fillStyle = '#ffd98a'; kasten(c, 284, -62, 11, 15, 3); c.fill(); c.restore();
  }
  /* Skater, rollt nach rechts; (x, y) Boden, hoch: Höhe des Sprungs von 0 bis 1 */
  function skater(c, x, y, s, t, hoch = 0) {
    const h = 34 * hoch, w = .5 * hoch * (1 - hoch) * 4 * .5, stoss = Math.max(0, Math.sin(t * 1.4)) * (hoch ? 0 : 1); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(0, 1, 30 - 10 * hoch, 3.4, 0, 0, 7); c.fill(); c.translate(0, -h); c.lineCap = c.lineJoin = 'round';
    c.save(); c.rotate(-w * .6); c.strokeStyle = F.pink; c.lineWidth = 3.6; c.beginPath(); c.moveTo(-28, -13); c.quadraticCurveTo(-23, -9, -17, -9); c.lineTo(17, -9); c.quadraticCurveTo(23, -9, 28, -13); c.stroke(); c.fillStyle = F.gelb; [-16, 16].forEach(d => { kreis(c, d, -4, 3.6); c.fill(); }); c.restore();
    const knie = 3 + 5 * hoch + 2 * stoss, hy = -40 + knie, glied = (f, b, ...p) => { c.strokeStyle = f; c.lineWidth = b; zug(c, ...p); c.stroke(); }; glied('#2c3a5e', 8, [-3, hy], [-15, hy + 12], [-13, -14]); glied('#36476f', 8, [3, hy], [13, hy + 12], [11, -14]); c.fillStyle = '#ffffff'; kasten(c, -19, -15, 13, 5, 2); c.fill(); kasten(c, 6, -15, 13, 5, 2); c.fill();
    const lehn = .1 + .06 * stoss; c.translate(0, hy); c.rotate(lehn); glied('#1b8f86', 6.5, [-4, -24], [-17, -17 - 8 * hoch], [-27, -20 - 14 * hoch]); c.fillStyle = lin(c, -9, 0, 9, 0, [0, '#1f9a90'], [1, '#2ee6d6']); kasten(c, -9, -30, 18, 33, 7); c.fill(); glied('#2ab8ac', 6.5, [5, -24], [17, -16 - 6 * hoch], [25, -20 - 10 * hoch]); c.fillStyle = '#c98f68'; kreis(c, -28, -21 - 14 * hoch, 3.2); c.fill(); kreis(c, 26, -21 - 10 * hoch, 3.2); c.fill(); kreis(c, 1, -39, 8); c.fill(); c.fillStyle = F.gelb; c.beginPath(); c.arc(1, -41, 8.4, Math.PI * .98, .05); c.closePath(); c.fill(); kasten(c, 5, -43, 12, 3, 1.5); c.fill(); c.restore();
  }
  /* Kulisse der Stufe in der Auswahl: Oberdeck mit Transporter, Ware und Musik */
  const deckFest = speicher((c, W, H) => {
    beton(c, W, H, '#3c3f4d', '#191a22'); raster(c, W * .56, 0, W * .44, H * .6, 'rgba(255,62,165,.13)', 18, true); c.fillStyle = rad(c, W * .5, H - 120, W * .5, [0, 'rgba(255,120,60,.26)'], [1, 'rgba(255,62,165,0)']); c.fillRect(0, 0, W, H); graffiti(c, 'ALLES ECHT', W * .5, H - 128, Math.min(W * .13, 170), ['', '', ''], { umriss: 'rgba(255,177,59,.3)', winkel: -.04 });
    const y = H - 66; c.fillStyle = lin(c, 0, y, 0, H, [0, '#30323e'], [1, '#14151c']); c.fillRect(0, y, W, 66); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(0, y, W, 4); c.fillStyle = 'rgba(255,255,255,.26)'; for (let X = -40; X < W; X += 210) { zug(c, [X + 40, y + 4], [X + 48, y + 4], [X + 10, H], [X, H]); c.fill(); }
    transporter(c, -34, H - 22, 270); stapelei(c, 250, W * .42, H - 24, 44, () => .9, 9); stapelei(c, W * .62, W + 10, H - 24, 46, q => .7 + 2.2 * q ** 1.6, 12); c.fillStyle = lin(c, 0, H - 200, 0, H, [0, 'rgba(12,13,18,0)'], [1, 'rgba(12,13,18,.3)']); c.fillRect(0, H - 200, W, 200);
  });
  /* Während der Fragen: Blick über die Brüstung auf die Stadt bei Nacht */
  const dachFest = speicher((c, W, H, y) => {
    c.fillStyle = lin(c, 0, 0, 0, y, [0, '#12131c'], [.55, '#23202f'], [1, '#5a3546']); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, W * .55, y, W * .4, [0, 'rgba(255,140,80,.32)'], [1, 'rgba(255,90,120,0)']); c.fillRect(0, 0, W, H);
    [['#31283a', 60, 150, 0], ['#201b2a', 34, 104, 60]].forEach(([f, h0, h1, i0], e) => { for (let X = -10, i = i0; X < W + 10; i++) { const b = 38 + 58 * wirr(i), h = h0 + (h1 - h0) * wirr(i + 7); c.fillStyle = f; c.fillRect(X, y - h, b, h); if (wirr(i + 3) > .7) c.fillRect(X + b * .4, y - h - 16, 2.5, 16); c.fillStyle = e ? 'rgba(255,196,120,.62)' : 'rgba(255,190,130,.24)'; for (let Y = y - h + 9; Y < y - 8; Y += 12) for (let q = X + 7; q < X + b - 8; q += 11) if (wirr(i * 31 + Math.floor(q) * 3 + Math.floor(Y - y) * 7) > .74) c.fillRect(q, Y, 4.5, 5.5); X += b + 3; } });
    const m = H - y; c.fillStyle = lin(c, 0, y, 0, y + m * .56, [0, '#4b4d5b'], [1, '#262833']); c.fillRect(0, y, W, m * .56); c.fillStyle = '#666979'; c.fillRect(0, y - 5, W, 7); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; for (let X = 60; X < W; X += 230) { zug(c, [X, y + 2], [X, y + m * .56]); c.stroke(); } graffiti(c, 'EBENE 5', W * .37, y + m * .43, 34, ['', '', ''], { umriss: 'rgba(255,177,59,.38)' });
    c.fillStyle = lin(c, 0, y + m * .56, 0, H, [0, '#262731'], [1, '#121319']); c.fillRect(0, y + m * .56, W, m); c.fillStyle = 'rgba(255,255,255,.16)'; for (let X = -40; X < W; X += 210) { zug(c, [X + 40, y + m * .58], [X + 47, y + m * .58], [X + 16, H], [X + 7, H]); c.fill(); } c.fillStyle = 'rgba(14,14,20,.3)'; c.fillRect(0, 0, W, H);
  });
  function deck(c, W, H, t) {
    if (Kapitel.S) { const y = H - 116; dachFest(c, W, H, y); for (let i = 0; i < 3; i++) { c.fillStyle = `rgba(255,90,80,${(.3 + .4 * Math.sin(t * 1.4 + i * 2)).toFixed(2)})`; kreis(c, W * (.44 + .1 * i), y - 96 - 22 * wirr(i), 2.2); c.fill(); } const X = (t * 34 + W * .44) % (W + 500) - 120; return skater(c, X, H - 22, .92, t); }
    deckFest(c, W, H); const y = H - 66;
    /* Scheinwerfer eines Wagens auf der Rampe streifen über die Wand */
    const u = (t + 5) % 13 / 7; if (u < 1) { const X = -200 + (W + 400) * u, a = .2 * Math.sin(u * Math.PI); [-60, 60].forEach(d => { c.fillStyle = rad(c, X + d, y - 60, 170, [0, `rgba(255,240,200,${a})`], [1, 'rgba(255,240,200,0)']); c.fillRect(X + d - 170, y - 230, 340, 230); }); }
    blaster(c, W * .52, H - 26, .72, t); for (let i = 0; i < 4; i++) { const q = (t * .34 + i / 4) % 1; c.globalAlpha = Math.min(1, 4 * q) * (1 - q); c.fillStyle = [F.gelb, F.pink, F.tuerkis, '#ffffff'][i]; c.font = `900 ${20 + 6 * wirr(i)}px system-ui`; c.textAlign = 'center'; c.fillText(i % 2 ? '♪' : '♫', W * .52 + 70 * (wirr(i + 4) - .5) + 12 * Math.sin(q * 6 + i), H - 112 - 74 * q); } c.globalAlpha = 1;
    /* Warnblinker am Transporter */
    if (t % 1.1 < .55) [[-30, H - 66], [226, H - 58]].forEach(([X, Y]) => { c.fillStyle = rad(c, X, Y, 46, [0, 'rgba(255,170,50,.85)'], [.2, 'rgba(255,150,40,.4)'], [1, 'rgba(255,150,40,0)']); c.fillRect(X - 46, Y - 46, 92, 92); });
    const weg = W + 400, X = (t * 92) % weg - 160, q = (X - W * .4) / (W * .13), hoch = q > 0 && q < 1 ? 4 * q * (1 - q) : 0; skater(c, X, H - 8, 1.18, t, hoch);
  }
  /* Auswahlkarte: der Sneaker auf seinem Karton vor der Betonwand */
  function decke(c, W, H, key) {
    beton(c, W, H, '#6b6e7e', '#3a3c49'); raster(c, 0, 0, W, H, 'rgba(255,62,165,.45)', 15, true); c.fillStyle = rad(c, W / 2, H * .5, W * .4, [0, 'rgba(255,236,190,.35)'], [1, 'rgba(255,236,190,0)']); c.fillRect(0, 0, W, H);
    c.fillStyle = '#1d1e27'; c.fillRect(0, H - 16, W, 16); const b = Math.min(196, W - 40), hoch = key === 'retro'; karton(c, W / 2 - b / 2, H - 7, b, 30, { block: BOX[1], runner: BOX[0], retro: BOX[4] }[key], { marke: 'RICO' }); schuh(c, W / 2, H - 37, Math.min(hoch ? 140 : 166, (H - 45) / (hoch ? .8 : .6)), key);
  }
  /* ================= Leute der Stufe ================= */
  Object.assign(LEUTE, {
    schuster: { haut: '#c98f68', haar: '#6f6a72', kleid: '#7a4a2c', weich: true, alt: true, frisur: 'dutt', tracht: 'latz', brille: '#c9a24a' },
    nebenan: { haut: '#f0c9a4', haar: '#b5532c', kleid: '#2f7f78', weich: true, gesicht: 'rund', frisur: 'locken', tracht: 'pulli', schmuck: 'ohrringe', augen: '#5f7f55' },
    stamm: { haut: '#8a5a3c', haar: '#1b1310', kleid: '#d8264e', weich: true, frisur: 'bob', tracht: 'pulli' },
    blog: { haut: '#eac09c', haar: '#e58ab8', kleid: '#5a4bd0', weich: true, frisur: 'lang', tracht: 'hemd', schmuck: 'ohrringe', augen: '#4f7fa8' },
    markt: { haut: '#e8b88f', haar: '#3a2a20', kleid: '#39465c', weich: true, gesicht: 'kantig', frisur: 'welle', tracht: 'blazer', schmuck: 'perlen' },
  });

  /* ================= Der Anteil im Verlauf (Acht von acht): Werkzeug und beide Läufe ================= */
  const schrift = (c, t, x, y, f, font = '13px system-ui', a = 'left') => { c.textAlign = a; c.fillStyle = f; c.font = font; c.fillText(t, x, y); };
  /* Achsen in der Fläche (x, y, b, h). oben: Anteil am oberen Rand; marken: Anteile mit Aufschrift; schritte: Anzahlen mit Aufschrift; n: Anzahl am rechten Rand. Ergebnis: Umrechnung in Punkte. */
  function achsen(c, { x, y, b, h, n, oben = 1, marken, schritte = [], name }) {
    const X = k => x + b * k / n, Y = q => y + h * (1 - q / oben); c.lineWidth = 1;
    marken.forEach(q => { c.strokeStyle = q ? 'rgba(220,225,245,.14)' : 'rgba(220,225,245,.5)'; zug(c, [x, Y(q)], [x + b, Y(q)]); c.stroke(); schrift(c, Math.round(100 * q) + '\u00a0%', x - 7, Y(q) + 4, '#a2a5b6', '12px system-ui', 'right'); });
    schritte.forEach(k => { c.strokeStyle = 'rgba(220,225,245,.5)'; zug(c, [X(k), y + h], [X(k), y + h + 4]); c.stroke(); schrift(c, String(k), X(k), y + h + 17, '#a2a5b6', '12px system-ui', 'center'); }); if (name) schrift(c, name, x + b, y + h + 17, '#a2a5b6', '12px system-ui', 'right');
    return { X, Y };
  }
  /* Kurve des bisherigen Anteils: L ist die Folge aus 0 und 1, gezeichnet bis zum Paar bis. ab: erst ab diesem Paar. Was oben hinausläuft, wird abgeschnitten. */
  function kurve(c, A, { X, Y }, L, { bis = L.length, ab = 1, farbe, dick = 2.5, punkt = true, strich = [] }) {
    let summe = 0; const P = []; for (let i = 0; i < Math.min(bis, L.length); i++) { summe += L[i]; if (i + 1 >= ab) P.push([X(i + 1), Y(summe / (i + 1))]); } if (!P.length) return null;
    c.save(); c.beginPath(); c.rect(A.x - 6, A.y - 6, A.b + 14, A.h + 12); c.clip(); c.lineWidth = dick; c.strokeStyle = c.fillStyle = farbe; c.lineJoin = c.lineCap = 'round'; c.setLineDash(strich); zug(c, ...P); c.stroke(); const [x, y] = P[P.length - 1]; if (punkt) { kreis(c, x, y, dick * 1.7); c.fill(); } c.restore(); return { x, y: Math.max(A.y, y), q: summe / Math.min(bis, L.length) };
  }
  /* waagerechte Grenze mit Aufschrift */
  function grenzlinie(c, A, { Y }, q, farbe, text = '', rechts = true) { c.save(); c.strokeStyle = farbe; c.lineWidth = 2; c.setLineDash([7, 5]); zug(c, [A.x, Y(q)], [A.x + A.b, Y(q)]); c.stroke(); c.restore(); if (text) schrift(c, text, rechts ? A.x + A.b : A.x + 6, Y(q) - 6, farbe, '600 13px system-ui', rechts ? 'right' : 'left'); }
  /* Siegel „Geprüfter Händler“ als Aufkleber; weg: entwertet */
  function siegel(c, x, y, r, weg) {
    c.save(); c.translate(x, y); c.rotate(-.1); if (weg) c.globalAlpha = .55; c.fillStyle = weg ? '#6b6e7e' : F.gelb; c.beginPath(); for (let i = 0; i < 48; i++) { const w = i * Math.PI / 24, q = r * (i % 2 ? .92 : 1); c.lineTo(q * Math.cos(w), q * Math.sin(w)); } c.closePath(); c.fill(); c.strokeStyle = c.fillStyle = TINTE; c.lineWidth = r * .035; kreis(c, 0, 0, r * .8); c.stroke();
    c.textAlign = 'center'; c.font = `900 ${r * .27}px ${FETT}`; c.fillText('GEPRÜFTER', 0, -r * .02); c.fillText('HÄNDLER', 0, r * .27); c.lineWidth = r * .09; c.lineCap = c.lineJoin = 'round'; zug(c, [-r * .2, -r * .45], [-r * .05, -r * .3], [r * .22, -r * .6]); c.stroke(); c.restore();
    if (weg) { c.strokeStyle = F.falsch; c.lineWidth = r * .11; c.lineCap = 'round'; zug(c, [x - r * .8, y + r * .62], [x + r * .8, y - r * .62]); c.stroke(); }
  }
  Object.assign(DeadBilder, { transporter, deck, decke, schrift, achsen, kurve, grenzlinie, siegel });

  /* ================= Nasse Kartons: Personen, Regen und Bilder für beide Läufe ================= */
  Object.assign(LEUTE, {
    mia: { haut: '#d9a57c', haar: '#2a1c16', kleid: '#ff8a45', weich: true, frisur: 'zopf', kopf: 'kappe', deck: '#2f5fd0', tracht: 'pulli' },
    ben: { haut: '#8a5a3c', haar: '#17110e', kleid: '#2f7f78', gesicht: 'rund', frisur: 'kurz', tracht: 'pulli' },
    los: { haut: '#eac09c', haar: '#d8b26a', kleid: '#7a4fb0', weich: true, alt: true, frisur: 'welle', tracht: 'bluse', brille: '#d8264e', augen: '#4f7fa8' },
    trainer: { haut: '#e8b88f', haar: '#8c8279', kleid: '#2f6fb0', gesicht: 'kantig', alt: true, frisur: 'seiten', kopf: 'kappe', deck: '#1f4f86', bart: 'stoppeln', tracht: 'weste' },
  });
  /* Regen vor der Kulisse: Pfützen auf dem Oberdeck, Tropfen darüber */
  function regen(c, W, H, t) {
    c.fillStyle = 'rgba(8,12,24,.28)'; c.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) { const x = W * (.12 + .19 * i), y = H - 14 - 26 * wirr(i + 4), r = 46 + 50 * wirr(i); c.fillStyle = 'rgba(140,175,215,.17)'; c.beginPath(); c.ellipse(x, y, r, r * .15, 0, 0, 7); c.fill(); const q = (t * .7 + wirr(i + 9)) % 1; c.strokeStyle = `rgba(190,215,245,${.4 * (1 - q)})`; c.lineWidth = 1; c.beginPath(); c.ellipse(x - r * .2, y, r * .5 * q, r * .075 * q, 0, 0, 7); c.stroke(); }
    c.strokeStyle = 'rgba(175,205,240,.2)'; c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i < 90; i++) { const x = wirr(i) * (W + 60), y = (wirr(i + 200) * H + t * (520 + 240 * wirr(i + 400))) % (H + 30) - 20; c.moveTo(x, y); c.lineTo(x - 4, y + 17); } c.stroke();
  }
  /* Garage mit undichtem Dach und aufgeweichten Kartons; (x, y) links unten, b Breite, h Höhe, u bewegt die Tropfen */
  function garage(c, x, y, b, h, u) {
    c.save(); c.lineJoin = 'round'; c.fillStyle = lin(c, 0, y - h, 0, y, [0, '#7d8090'], [1, '#4d505f']); kasten(c, x, y - h, b, h, 4); c.fill(); c.strokeStyle = TINTE; c.lineWidth = 2; c.stroke(); const X = x + b * .1, B = b * .8, Y = y - h * .8; c.fillStyle = '#12131a'; c.fillRect(X, Y, B, h * .8); c.strokeRect(X, Y, B, h * .8);
    c.fillStyle = '#5f6272'; for (let i = 0; i < 3; i++) c.fillRect(X, Y + i * 7, B, 5); [[.04, 0, .5, 0], [.5, 0, .46, 1], [.12, 1, .46, 4]].forEach(([p, r, w, f]) => { c.save(); c.translate(X + B * p, y - 2 - r * h * .16); c.rotate(r ? -.05 : 0); karton(c, 0, 0, B * w, h * .16, BOX[f]); c.fillStyle = 'rgba(20,30,60,.35)'; c.fillRect(0, -h * .07, B * w, h * .07); c.restore(); });
    c.strokeStyle = '#7fc4ff'; c.lineWidth = 2; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { const q = (u * 9 + wirr(i + 2)) % 1, tx = X + B * (.14 + .18 * i), ty = Y + 24 + (h * .8 - 34) * q; zug(c, [tx, ty], [tx, ty + 7]); c.stroke(); } c.restore();
  }
  /* Werkbank der Schuhmacherin mit Leisten, Kleber und Hammer; (x, y) links unten, b Breite */
  function werkbank(c, x, y, b, art) {
    const s = b / 130; c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = TINTE; c.lineWidth = 2; c.lineJoin = c.lineCap = 'round'; c.fillStyle = '#6e452a'; [[10, 11], [109, 11]].forEach(([X, w]) => { c.fillRect(X, -34, w, 34); c.strokeRect(X, -34, w, 34); }); c.fillStyle = lin(c, 0, -46, 0, -32, [0, '#c98a55'], [1, '#8a5630']); kasten(c, 0, -46, 130, 13, 3); c.fill(); c.stroke(); schuh(c, 52, -46, 66, art);
    c.fillStyle = '#ffe53b'; zug(c, [98, -46], [95, -66], [109, -66], [106, -46]); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#d8264e'; kasten(c, 99, -73, 6, 7, 1); c.fill(); c.stroke(); c.strokeStyle = '#c98a55'; c.lineWidth = 4; zug(c, [116, -48], [122, -72]); c.stroke(); c.fillStyle = '#aab4c8'; c.strokeStyle = TINTE; c.lineWidth = 1.5; kasten(c, 113, -79, 17, 8, 2); c.fill(); c.stroke(); c.restore();
  }
  /* Sporttasche als Umriss mit Henkeln, darin ist Platz für Schuhe; (x, y) links oben */
  function tasche(c, x, y, b, h) {
    c.save(); c.lineJoin = c.lineCap = 'round'; c.strokeStyle = '#1f4f86'; c.lineWidth = 9; c.beginPath(); c.moveTo(x + b * .3, y + 6); c.quadraticCurveTo(x + b * .33, y - 24, x + b * .5, y - 24); c.quadraticCurveTo(x + b * .67, y - 24, x + b * .7, y + 6); c.stroke();
    c.fillStyle = lin(c, 0, y, 0, y + h, [0, '#2b5f98'], [1, '#17365c']); kasten(c, x, y, b, h, 16); c.fill(); c.strokeStyle = TINTE; c.lineWidth = 2; c.stroke(); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(x + 14, y + 7, b - 28, 2); c.fillStyle = F.gelb; kasten(c, x + b * .5 - 8, y + 4, 16, 8, 2); c.fill(); c.restore();
  }
  /* kleine Zeichen wie in der Lagerliste; (x, y) links oben, g Breite */
  function kartonzeichen(c, x, y, g) { c.fillStyle = '#d9803f'; c.fillRect(x + g * .06, y + g * .28, g * .88, g * .52); c.fillStyle = '#ffb27a'; c.fillRect(x, y + g * .08, g, g * .22); }
  function senkelzeichen(c, x, y, g) { c.save(); c.translate(x, y); c.scale(g / 18, g / 18); c.strokeStyle = '#6fe3d8'; c.lineWidth = 2.2; c.lineCap = 'round'; c.stroke(new Path2D('M9 7C5 0 0 3 2 6s5 2 7 1c2 1 5 2 7-1S13 0 9 7M8.500 7 4 14M9.500 7 14 14')); c.restore(); }
  Object.assign(DeadBilder, { regen, garage, werkbank, tasche, kartonzeichen, senkelzeichen });
})();
