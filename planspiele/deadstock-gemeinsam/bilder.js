'use strict';
/* Alles Gezeichnete von Deadstock: Sneaker, Kartons, Scanner, Kulissen der drei Stufen, Kartenbilder und die Personen (../kapitel-baustein/leute.js).
   Streetwear statt Jahrmarkt, damit nichts an die Bude erinnert. Flohmarkt: Parkdeck, Betonwand mit Graffiti. Online-Shop: Handy vor Rasterpunkten. Prüfzentrum: Violett mit UV-Licht, Schuhkartons am Boden. Unbewegtes liegt in speicher(). Braucht kapitel.js.
   Hier stehen das Gemeinsame, die Startseite und das Prüfzentrum. Sneaker, Personen und Kulissen der beiden anderen Stufen: bilder-flohmarkt.js und bilder-shop.js, die Startseite lädt beide. */
const DeadBilder = (() => {
  const TAU = 2 * Math.PI, { wirr } = Kapitel;
  const FARBEN = { echt: '#5fe39a', falsch: '#ff6b7d', uv: '#b98cff', orange: '#ff8a45', gelb: '#ffe53b', pink: '#ff3ea5', tuerkis: '#2ee6d6', karton: '#d9803f', nacht: '#05020c' }, F = FARBEN;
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
  /* Halbschuh und hoher Schuh: Körper, Zunge, Kragen, Ferse, Schnürleiste; naht: gestrichelte Linien, loch: Schnürung von oben nach unten */
  const FORM = {
    halb: { hoehe: 56, koerper: 'M8-11C5-20 6.5-30 5-39C4.5-44 9-46 13-43.5C19-40 28-39 36-43C41-37 52-29 66-26C82-24.5 96-22 96.5-11Z', zunge: 'M30-36L37-51C39-55 47-54 47.5-49L52-33Z', kragen: 'M5-39C4.5-44 9-46 13-43.500C19-40 28-39 36-43L38.5-39.500C29-34 17-34.5 6-36.500Z', ferse: 'M8-11C5.5-20 6.5-28 5.8-35C15-32 22-24 24-11Z', leiste: 'M36-43C41-37 52-29 66-26L63-20.500C51-23.5 40-30 31-38.500Z', kappe: 'M75-11C74-18 77-24 81-25C92-23 96.5-19 96.5-11Z', naht: ['M26-13C25-24 18-31 8-34', 'M33-36C41-29 51-22 62-18.5', 'M72.5-12C71.5-18 74-23 77.5-24.5'], loch: [[37.5, -38.5], [44, -33], [51.5, -28.3], [59.5, -24.6]], ab: [3.6, -5.2] },
    hoch: { hoehe: 80, koerper: 'M9-11C6-24 10-44 8-62C7.5-67 12-69 16-67C22-64 28-64 34-67C37-55 42-40 53-31C58-27.5 63-26.5 68-26C84-24.5 96-22 96.5-11Z', zunge: 'M28-58L36-76C38-79 45-78 45-73L51-36Z', kragen: 'M8-62C7.5-67 12-69 16-67C22-64 28-64 34-67L35.5-60C27-57 17-57 8.6-59Z', ferse: 'M9-11C6.5-22 9.5-34 9.3-46C17-42 24-28 25-11Z', leiste: 'M34-67C37-55 42-40 53-31C58-27.5 63-26.5 68-26L64-20C51-22 38-36 29.5-60.500Z', kappe: 'M76-11C75-18 78-24 82-24.800C92-23 96.5-19 96.5-11Z', naht: ['M27-13C26-28 19-42 11-46', 'M31-55C38-37 49-23 62-18', 'M73.5-12C72.5-18 75-23 78.5-24.5'], loch: [[34, -58], [37.5, -49.5], [42, -41], [48, -33.5], [56, -27.8]], ab: [4.4, -4] },
  };
  const FLACH = 'M5.5-12C35-10.5 70-10.5 98-12.500C101-8 99.5-2 94 0L11 0C5-.5 3.5-7 5.5-12Z', TINTE = '#0c0614';
  /* flaeche: Farben von oben nach unten; muster(m) füllt den Körper, deko(m) liegt über allem. Die Schlüssel hängen am gespeicherten Ergebnis, die Namen stehen in ware.js. */
  const MODELLE = {
    /* Turbo Max: klobiger Laufschuh, Netzgewebe, Flammen, Auspuff an der Ferse */
    mondfahrer: { form: 'halb', farben: ['#ffffff', '#c3cddb', '#8b98ad'], innen: '#27324a', zunge: '#eef3fa', ferse: '#2f7bff', leiste: '#8f9db3', kappe: '#dfe6ef', schnur: '#ff6a2b', naht: 'rgba(40,55,85,.55)', heben: 5,
      muster(z) { z.farbe('rgba(60,80,115,.35)'); for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) z.punkt(60 + i * 4 + (j % 2) * 2, -13 - j * 3.2, .7); z.flaeche('M22-11C25-17 31-17 34-22C35-18 39-17 43-21C44-17 49-15 55-19C54-15 60-13 66-14L64-10L22-10Z', '#ff6a2b', 1); z.flaeche('M28-10C31-14 35-13 38-17C39-13 45-13 50-15C50-12 55-11 58-11L57-9L28-9Z', '#ffd23b'); },
      sohle(z) { z.flaeche('M2-17C6-21 14-18 24-16C40-13 58-13 72-15.500C84-18 95-18 99.5-15C103-9 101-3 94-1L10 0C2 0-1-9 2-17Z', z.lin(-18, 0, '#ffffff', '#cfd8e6'), 1.5); z.flaeche('M1-9C16-6 30-11 46-8C62-5 80-10 101-8C100-3 98-1 94-1L10 0C4 0 1-4 1-9Z', '#2f7bff'); z.flaeche('M2-4.500C30-2 66-3 99-4.500C98-2 96-1 94-1L10 0C6 0 3-2 2-4.500Z', '#1d2740'); z.farbe('#ffffff'); [[13, -12.5], [22, -11.5], [31, -10.5]].forEach(([x, y]) => z.punkt(x, y, 2)); z.farbe('#ff6a2b'); [[13, -12.5], [22, -11.5], [31, -10.5]].forEach(([x, y]) => z.punkt(x, y, 1.2)); },
      deko(z) { z.flaeche('M-5-29L8-31L8-24.500L-5-23Z', z.lin(-31, -23, '#f4f7fb', '#7d8aa0'), 1.2); z.flaeche('M-6.5-29.500L-3.5-29.800L-3.5-22.700L-6.5-22.500Z', '#3a455a', .8); } },
    /* Viper High: hoher Schuh mit Schuppen, Zacken an der Ferse, Zähne über der Sohle */
    goldrausch: { form: 'hoch', farben: ['#1fae9b', '#0f6f70', '#0a3f4d'], innen: '#ff8f2b', zunge: '#ffb23f', ferse: '#0a4350', leiste: '#0b3b48', kappe: '#ffb23f', schnur: '#ffe9a8', naht: 'rgba(255,214,120,.85)',
      hinten(z) { [[8, -60, 7], [8.5, -49, 8], [8, -38, 8], [7, -27, 7]].forEach(([x, y, r]) => z.flaeche(`M${x + 3} ${y - r * .6}L${x - r} ${y - r * .75}L${x + 3} ${y + r * .55}Z`, '#ffb23f', 1.2)); },
      muster(z) { for (let r = 0; r < 11; r++) for (let i = 0; i < 9; i++) z.bogen(12 + i * 8 + (r % 2) * 4, -64 + r * 5.2, 4, 'rgba(180,255,232,.42)', 'rgba(3,38,46,.24)'); },
      sohle(z) { z.flaeche(FLACH, z.lin(-12, 0, '#123c48', '#061d26'), 1.5); let d = 'M7-12.3'; for (let i = 0; i < 13; i++) d += `L${10.5 + i * 7}-5L${14 + i * 7}-12.3`; z.flaeche(d + 'Z', '#fff6df', .7); z.flaeche('M6-2.600H97C96-1 95 0 94 0H11C8 0 7-1 6-2.600Z', '#ffb23f'); },
      deko(z) { z.farbe('#ffe53b'); z.ellipse(20, -40, 4.2, 3.2); z.flaeche('M20-43.200C18.8-41 18.8-39 20-36.800C21.2-39 21.2-41 20-43.200Z', TINTE); } },
    /* Aloha Low: Sohle aus Toastbrot, Käse läuft darüber, Ananasmuster, Schinken an der Spitze, Blätter an der Ferse, Kirsche */
    nullserie: { form: 'halb', farben: ['#ffd84a', '#f7b02c', '#e08a1a'], innen: '#7a3f12', zunge: '#ff9fb0', ferse: '#ffc93c', leiste: '#fff0b8', kappe: '#ff9fb0', schnur: '#fff8e2', naht: 'rgba(140,70,10,.55)', heben: 2,
      hinten(z) { ['M9-38C-1-44-5-54-4-60C4-56 10-50 12-42Z', 'M10-40C4-50 5-60 9-66C15-59 17-50 15-41Z', 'M7-35C-3-36-9-42-11-48C-3-49 5-46 10-39Z'].forEach((d, i) => z.flaeche(d, ['#2fa84f', '#57cf5e', '#1f8743'][i], 1.2)); },
      muster(z) { z.gitter('rgba(150,80,10,.55)', 7); },
      sohle(z) { z.flaeche('M4-14C30-12.5 70-12.5 98-14.500C104-11 102-3 96 0C70 1 30 1 9 0C1-2 0-10 4-14Z', '#a65f22', 1.5); z.flaeche('M7-10.500C35-9.5 70-9.5 97-11C100-8 98-4 94-3C70-2 35-2 11-3C5-4 4-8 7-10.500Z', z.lin(-11, -3, '#ffe2a6', '#eebb68')); z.farbe('rgba(166,95,34,.45)'); for (let i = 0; i < 20; i++) z.punkt(10 + i * 4.4, -5 - 3.5 * wirr(i + 4), .5 + .5 * wirr(i)); },
      deko(z) { z.flaeche('M22-16C40-14 60-14 76-16L77-12C75-10 72-10 71-13C68-13 68-5 64.5-5C61-5 62-12 58-12C54-12 55-8 51.5-8C48-8 49-12 45-12C41-12 42-3 38-3C34-3 35-12 31-12C28-12 28-9 25.5-9C23-9 22-12 22-16Z', z.lin(-16, -3, '#fff07a', '#ffd22e'), 1.1); z.flaeche('M47-43C50-49 54-51 58-52L58.5-50.500C54-49 51-47 49-42Z', '#2fa84f'); z.farbe('#e8203f'); z.punkt(48, -41, 4.2, 1); z.farbe('rgba(255,255,255,.85)'); z.punkt(46.6, -42.5, 1.1); } },
    gassen: { form: 'halb', farben: ['#ff6a5a', '#d63c3c', '#8f2230'], innen: '#3a0f18', zunge: '#ffd9cf', ferse: '#fff6ea', leiste: '#fff6ea', kappe: '#fff6ea', schnur: '#ffffff', naht: 'rgba(70,10,20,.5)', streif: '#ffe53b', gummi: ['#fffaf0', '#cbbfae'] },
    blau: { form: 'halb', farben: ['#5aa9ff', '#2c66e0', '#173a8a'], innen: '#0c1c44', zunge: '#dbe9ff', ferse: '#ff3ea5', leiste: '#dbe9ff', kappe: '#1c479f', schnur: '#ffffff', naht: 'rgba(255,255,255,.55)', streif: '#ff3ea5', gummi: ['#ffffff', '#b9c7dc'] },
    gruen: { form: 'hoch', farben: ['#b78bff', '#7c46e0', '#45209a'], innen: '#1c0c44', zunge: '#e9dcff', ferse: '#2ee6d6', leiste: '#241052', kappe: '#f2ebff', schnur: '#2ee6d6', naht: 'rgba(255,255,255,.5)', streif: '#2ee6d6', gummi: ['#ffffff', '#c9bfe0'] },
  };
  const pfade = new Map(), pfad = d => { if (!pfade.has(d)) pfade.set(d, new Path2D(d)); return pfade.get(d); };
  function maleSchuh(c, art) {
    const m = MODELLE[art], f = FORM[m.form]; c.lineJoin = c.lineCap = 'round';
    const z = {
      farbe(q) { c.fillStyle = q; }, lin: (a, b, ...q) => lin(c, 0, a, 0, b, [0, q[0]], [1, q[1]]),
      flaeche(d, q, rand) { c.fillStyle = q; c.fill(pfad(d)); if (rand) { c.strokeStyle = TINTE; c.lineWidth = rand; c.stroke(pfad(d)); } },
      punkt(x, y, r, rand) { kreis(c, x, y, r); c.fill(); if (rand) { c.strokeStyle = TINTE; c.lineWidth = rand; c.stroke(); } }, ellipse(x, y, a, b) { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); c.fill(); },
      bogen(x, y, r, q, fuell) { c.beginPath(); c.arc(x, y, r, 0, Math.PI); c.fillStyle = fuell; c.fill(); c.strokeStyle = q; c.lineWidth = .8; c.stroke(); },
      gitter(q, w) { c.strokeStyle = q; c.lineWidth = 1; for (let i = -10; i < 26; i++) { zug(c, [i * w, 0], [i * w + 45, -60]); c.stroke(); zug(c, [i * w, -60], [i * w + 45, 0]); c.stroke(); } c.fillStyle = q; for (let i = 0; i < 15; i++) for (let j = 0; j < 7; j++) { kreis(c, i * w + 3.5 * (j % 2), -9 - j * 4.7, .55); c.fill(); } },
    };
    c.save(); c.translate(0, -(m.heben || 0)); if (m.hinten) m.hinten(z);
    z.flaeche(f.zunge, m.zunge, 1.5); const K = pfad(f.koerper); c.fillStyle = lin(c, 10, -f.hoehe, 45, 0, [0, m.farben[0]], [.55, m.farben[1]], [1, m.farben[2]]); c.fill(K); c.save(); c.clip(K); if (m.muster) m.muster(z);
    if (m.streif) { z.flaeche('M24-11L36-30L43-26L35-11Z', m.streif, .8); z.flaeche('M40-11L48-24L54-20.500L49-11Z', m.streif, .8); }
    z.flaeche(f.ferse, m.ferse, .9); z.flaeche(f.kappe, m.kappe, .9); if (!m.muster) { c.fillStyle = 'rgba(0,0,0,.28)'; [[84, -20], [88, -18.5], [84.5, -16.5], [89, -15]].forEach(([x, y]) => { kreis(c, x, y, .7); c.fill(); }); }
    c.fillStyle = lin(c, 0, -22, 0, -10, [0, 'rgba(10,4,20,0)'], [1, 'rgba(10,4,20,.3)']); c.fillRect(0, -22, 100, 14); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.6; c.stroke(pfad(f === FORM.halb ? 'M68-23.500C78-22.5 86-21 91-17' : 'M70-23.500C79-22.5 86-21 91-17')); c.restore();
    z.flaeche(f.leiste, m.leiste, .9); z.flaeche(f.kragen, m.innen, .9); c.strokeStyle = m.naht; c.lineWidth = .7; c.setLineDash([1.8, 1.4]); f.naht.forEach(d => c.stroke(pfad(d))); c.setLineDash([]); c.strokeStyle = TINTE; c.lineWidth = 1.6; c.stroke(K);
    /* Schnürsenkel: dunkle Kante unter jedem Band, Ösen, oben eine Schleife */
    const [dx, dy] = f.ab, L = f.loch, seil = (b, q) => { c.strokeStyle = q; c.lineWidth = b; L.forEach(([x, y], i) => { zug(c, [x - 1.2, y + 1.6], [x + dx + 1.8, y + dy]); c.stroke(); if (i) { zug(c, [x - 1, y + 1.2], [L[i - 1][0] + dx, L[i - 1][1] + dy + 1.5]); c.stroke(); } }); const [x, y] = [L[0][0] + dx, L[0][1] + dy]; [[-9, 3, -8, 9], [8, -4, 11, 4]].forEach(([a, b1, a2, b2]) => { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + a, y + b1 - 3, x + a2, y + b2); c.quadraticCurveTo(x + a2 * .4, y + b2 * .9, x, y); c.stroke(); }); };
    seil(3, TINTE); seil(1.7, m.schnur); c.fillStyle = TINTE; L.forEach(([x, y]) => { kreis(c, x - 1.2, y + 1.6, 1); c.fill(); }); c.restore();
    if (m.sohle) m.sohle(z); else { z.flaeche(FLACH, z.lin(-12, 0, ...m.gummi), 1.5); z.flaeche('M6-3H97C96-1 95 0 94 0H11C8 0 7-1 6-3Z', m.streif); c.strokeStyle = 'rgba(30,20,50,.35)'; c.lineWidth = .8; c.stroke(pfad('M6-9C36-7.5 70-7.5 98.5-9.5')); for (let i = 0; i < 5; i++) { zug(c, [83 + i * 3, -8], [83 + i * 3, -4.5]); c.stroke(); } }
    if (m.deko) { c.save(); c.translate(0, -(m.heben || 0)); m.deko(z); c.restore(); }
  }
  /* (x, y) Mitte der Sohle unten, b Breite. Jeder Schuh wird je Größe einmal gezeichnet und danach kopiert: im Lauf fahren viele zugleich. */
  const fertig = new Map();
  function schuh(c, x, y, b, art, o = {}) {
    const s = b / 100, q = c.getTransform(), f = Math.max(.1, Math.hypot(q.a, q.b)) * s, key = art + f.toFixed(3); let l = fertig.get(key);
    if (!l) { if (fertig.size > 60) fertig.clear(); l = document.createElement('canvas'); l.width = Math.ceil(130 * f); l.height = Math.ceil(98 * f); l.addEventListener('contextlost', () => fertig.delete(key)); const k = l.getContext('2d'); k.scale(f, f); k.translate(15, 94); maleSchuh(k, art); fertig.set(key, l); }
    c.save(); c.translate(x, y); c.rotate(o.winkel || 0); c.scale(o.links ? -s : s, s); c.drawImage(l, -65, -94, l.width / f, l.height / f); c.restore();
  }
  /* kleiner Schuh in einer Farbe, für Stapel mit vielen Paaren; (x, y) links unten */
  function schuhchen(c, x, y, b, farbe) { const s = b / 10; c.fillStyle = farbe; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 6.4 * s); c.lineTo(x + 3.6 * s, y - 6.4 * s); c.quadraticCurveTo(x + 5 * s, y - 3.6 * s, x + 9 * s, y - 3 * s); c.quadraticCurveTo(x + 10 * s, y - 2 * s, x + 10 * s, y); c.closePath(); c.fill(); }
  /* Versandpaket */
  function paket(c, x, y, b, h, f = '#cf9a62', o = {}) {
    c.fillStyle = lin(c, x, y - h, x, y, [0, f], [1, '#6d4527']); c.strokeStyle = 'rgba(12,6,16,.7)'; c.lineWidth = 1.2; kasten(c, x, y - h, b, h, 1.5); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,236,200,.6)'; c.fillRect(x + b * .43, y - h, b * .14, h); if (o.etikett !== false) { c.fillStyle = '#fff'; c.fillRect(x + b * .64, y - h * .5, b * .26, h * .3); }
  }
  /* Schuhkarton von der Stirnseite: überstehender Deckel, Etikett mit Schuh. offen: Deckel lehnt dahinter, Seidenpapier, darauf der Schuh `offen` */
  function karton(c, x, y, b, h, f = F.karton, o = {}) {
    const d = h * .3, u = Math.max(1, b * .025); c.save(); c.strokeStyle = TINTE; c.lineWidth = 1.2; c.lineJoin = 'round';
    if (o.offen) { c.save(); c.translate(x + b * .93, y - h * .4); c.rotate(.3); c.fillStyle = f; kasten(c, -2, -h * 1.05, d, h * 1.4, 2); c.fill(); c.fillStyle = 'rgba(0,0,0,.25)'; c.fill(); c.stroke(); c.restore(); }
    c.fillStyle = f; kasten(c, x, y - h, b, h, 1.5); c.fill(); c.fillStyle = lin(c, 0, y - h, 0, y, [0, 'rgba(0,0,0,.12)'], [1, 'rgba(8,2,20,.5)']); c.fill(); c.stroke();
    if (o.offen) { c.fillStyle = '#f3f0fa'; c.beginPath(); c.moveTo(x + 2, y - h + 2); for (let i = 0; i <= 8; i++) c.lineTo(x + 2 + (b - 4) * i / 8, y - h - (i % 2 ? h * .24 : h * .06)); c.lineTo(x + b - 2, y - h + 2); c.fill(); c.stroke(); schuh(c, x + b / 2, y - h, b * .8, o.offen); }
    else { c.fillStyle = f; kasten(c, x - u, y - h, b + 2 * u, d, 1.5); c.fill(); c.fillStyle = 'rgba(255,255,255,.16)'; c.fill(); c.stroke(); }
    const e = Math.min(b * .34, h * .8), eh = h * .42, ex = x + b - e - b * .08, ey = y - h * .55; if (o.etikett !== false) { c.fillStyle = '#f7f3ea'; c.fillRect(ex, ey, e, eh); schuhchen(c, ex + e * .16, ey + eh * .72, e * .66, TINTE); }
    if (b > 46) { c.fillStyle = 'rgba(255,255,255,.85)'; c.font = `900 ${h * .3}px Bahnschrift, "Arial Black", system-ui`; c.textAlign = 'left'; c.fillText(o.marke || 'DS', x + b * .1, y - h * .2); } c.restore();
  }
  /* Kartonstapel auf dem Boden von x0 bis x1; hoehe(q) für q von 0 bis 1 gibt die Zahl der Lagen */
  const BOX = ['#ff7a2f', '#2f6bff', '#ff3ea5', '#f1ead9', '#1fb7a6', '#7c46e0'], ALLE = ['mondfahrer', 'gassen', 'goldrausch', 'blau', 'nullserie', 'gruen'];
  function stapelei(c, x0, x1, y, g, hoehe, i0 = 0) {
    let X = x0, i = i0; while (X < x1) { const b = g * (1.7 + .5 * wirr(i)), n = Math.round(hoehe((X + b / 2 - x0) / (x1 - x0)) + wirr(i + 3) * .8); for (let k = 0; k < n; k++) { const oben = k === n - 1, offen = oben && wirr(i + 7) > .62 ? ALLE[i % 6] : null; karton(c, X + (wirr(i * 3 + k) - .5) * g * .16, y - k * g * .72, b, g * .72, BOX[Math.floor(wirr(i * 5 + k * 11) * 6)], { offen }); if (oben && !offen && wirr(i + 13) > .5) schuh(c, X + b / 2, y - n * g * .72, b * .72, ALLE[(i + 2) % 6], { links: i % 2 }); } X += b + g * .16; i++; }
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
  const boden = (c, W, y, H, farbe) => { c.strokeStyle = farbe; c.lineWidth = 1; for (let i = -14; i <= 14; i++) { zug(c, [W / 2 + i * 46, y], [W / 2 + i * 210, H]); c.stroke(); } for (let i = 1; i < 6; i++) { const Y = y + (H - y) * (i / 6) ** 1.7; zug(c, [0, Y], [W, Y]); c.stroke(); } };

  /* ================= Straße: Sprühschrift, Rasterpunkte, Klebeband ================= */
  const FETT = 'Impact, "Arial Black", Bahnschrift, system-ui';
  /* Schriftzug aus versetzten, gekippten Buchstaben: dunkle Kontur, farbiger Rand, Verlauf, Glanz und Farbnasen. Mitte x, Grundlinie y */
  function graffiti(c, text, x, y, g, [f1, f2, rand], o = {}) {
    c.save(); c.translate(x, y); c.rotate(o.winkel || 0); c.font = `900 ${g}px ${FETT}`; c.textAlign = 'center'; c.lineJoin = 'round'; const B = [...text], w = B.map(q => c.measureText(q).width * .97 + g * .02), ges = w.reduce((a, q) => a + q, 0); let X = -ges / 2;
    const P = B.map((q, i) => { const p = [q, X + w[i] / 2, (wirr(i + 21) - .5) * g * .14, (wirr(i + 5) - .5) * .2]; X += w[i]; return p; }), alle = tun => P.forEach(([q, a, b, r]) => { c.save(); c.translate(a, b); c.rotate(r); tun(q); c.restore(); });
    if (!o.umriss) { c.fillStyle = f2; P.forEach(([q, a, b], i) => { if (q !== ' ' && wirr(i + 40) > .45) { const l = g * (.12 + .3 * wirr(i + 60)), v = a + g * (wirr(i + 70) - .5) * .3; kasten(c, v, b - g * .1, g * .035, l + g * .1, 3); c.fill(); kreis(c, v + g * .0175, b + l, g * .032); c.fill(); } }); }
    c.save(); c.translate(g * .06, g * .07); alle(q => { c.strokeStyle = o.umriss || TINTE; c.lineWidth = g * (o.umriss ? .03 : .3); if (!o.umriss) c.strokeText(q, 0, 0); }); c.restore();
    if (o.umriss) alle(q => { c.strokeStyle = o.umriss; c.lineWidth = g * .035; c.strokeText(q, 0, 0); }); else { alle(q => { c.strokeStyle = rand; c.lineWidth = g * .24; c.strokeText(q, 0, 0); }); alle(q => { c.strokeStyle = TINTE; c.lineWidth = g * .1; c.strokeText(q, 0, 0); c.fillStyle = lin(c, 0, -g * .8, 0, 0, [0, f1], [1, f2]); c.fillText(q, 0, 0); }); P.forEach(([q, a, b], i) => { if (q === ' ') return; c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(a - g * .12, b - g * .66, g * .05, g * .022, -.5, 0, TAU); c.fill(); }); }
    c.restore();
  }
  /* Rasterpunkte wie im Druck, von links oben kräftig nach rechts unten fein (oder umgekehrt) */
  function raster(c, x, y, b, h, farbe, w = 14, um = false) { c.fillStyle = farbe; c.beginPath(); for (let j = 0; j * w * .5 < h; j++) for (let i = 0; i * w < b; i++) { const X = i * w + (j % 2) * w / 2, Y = j * w * .5, q = (X / b + Y / h) / 2, r = w * .34 * (um ? q : 1 - q); if (r > .5) { c.moveTo(x + X + r, y + Y); c.arc(x + X, y + Y, r, 0, TAU); } } c.fill(); }
  function klebeband(c, x, y, b, h, text, winkel = 0, f = F.gelb) { c.save(); c.translate(x, y); c.rotate(winkel); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 3, b, h); c.fillStyle = f; c.fillRect(0, 0, b, h); c.beginPath(); c.rect(0, 0, b, h); c.clip(); c.fillStyle = TINTE; c.font = `900 ${h * .72}px Bahnschrift, "Arial Black", system-ui`; c.textAlign = 'left'; const w = c.measureText(text).width + h * 2.4; for (let X = 8; X < b; X += w) { c.fillText(text, X, h * .77); for (let k = 0; k < 2; k++) { zug(c, [X + w - h * (1.9 - k * .7), h], [X + w - h * (1.5 - k * .7), 0], [X + w - h * (1.15 - k * .7), 0], [X + w - h * (1.55 - k * .7), h]); c.fill(); } } c.restore(); }
  function aufkleber(c, x, y, r, f, text, w = 0) { c.save(); c.translate(x, y); c.rotate(w); c.fillStyle = '#fff'; kreis(c, 0, 0, r * 1.12); c.fill(); c.fillStyle = f; kreis(c, 0, 0, r); c.fill(); c.fillStyle = TINTE; c.font = `900 ${r * .62}px ${FETT}`; c.textAlign = 'center'; c.fillText(text, 0, r * .22); c.restore(); }
  /* Betonwand aus Platten mit Ankerlöchern */
  function beton(c, W, H, hell, dunkel) { c.fillStyle = lin(c, 0, 0, 0, H, [0, dunkel], [1, hell]); c.fillRect(0, 0, W, H); for (let i = 0; i < W * H / 900; i++) { c.fillStyle = `rgba(${wirr(i) > .5 ? '255,255,255' : '0,0,0'},${.03 + .05 * wirr(i + 9)})`; const r = 1 + 2 * wirr(i + 2); c.fillRect(wirr(i + 1) * W, wirr(i + 4000) * H, r, r); } const p = 230; for (let X = 0; X < W; X += p) for (let Y = H % 156 - 156; Y < H; Y += 156) { c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 2; c.strokeRect(X, Y, p, 156); c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 1; c.strokeRect(X + 2, Y + 2, p - 4, 152); c.fillStyle = 'rgba(0,0,0,.42)'; [[22, 24], [p - 22, 24], [22, 132], [p - 22, 132]].forEach(([a, b]) => { kreis(c, X + a, Y + b, 3.4); c.fill(); }); } }

  /* ================= Kulissen ================= */
  /* Prüfzentrum: dunkel, UV-Röhren, ein wandernder Scannerstrahl. In der Auswahl läuft vorn das Band durch den Scannerbogen, während der Fragen (Kapitel.S) steht nur Ware am Boden */
  const zentrumFest = speicher((c, W, H, partie) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#1a0b33'], [.55, '#0d0620'], [1, '#05020c']); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, W / 2, 30, W * .6, [0, 'rgba(150,95,255,.28)'], [1, 'rgba(90,40,170,0)']); c.fillRect(0, 0, W, H); raster(c, W * .62, 0, W * .38, H * .5, 'rgba(185,140,255,.05)', 18, true);
    if (partie) {
      /* Blick den Gang hinunter: Regale mit Kartons links und rechts, am Ende ein Tor im Licht */
      const m = W * .5, y = H - 118; c.fillStyle = '#0a0418'; c.fillRect(0, y, W, H - y); c.fillStyle = rad(c, m, y - 6, 330, [0, 'rgba(170,115,255,.42)'], [1, 'rgba(110,60,200,0)']); c.fillRect(m - 330, y - 200, 660, 400); c.fillStyle = lin(c, 0, y - 62, 0, y, [0, '#d9c2ff'], [1, '#8d5ae0']); kasten(c, m - 40, y - 62, 80, 62, [5, 5, 0, 0]); c.fill(); c.fillStyle = 'rgba(40,16,80,.55)'; for (let i = 1; i < 6; i++) c.fillRect(m - 40, y - 62 + i * 10, 80, 2);
      [-1, 1].forEach(q => { for (let r = 5; r >= 0; r--) { const f = 1 / (1 + r * .55), x = m + q * (70 + 590 * f * .95), b = 170 * f, h = 300 * f, u = y + 118 * f; c.fillStyle = `rgb(${18 + r * 5},${9 + r * 3},${38 + r * 9})`; c.fillRect(x - b / 2, u - h, b, h); for (let e = 0; e < 4; e++) { const Y = u - h * (.06 + e * .235), n = 3; for (let k = 0; k < n; k++) { if (wirr(r * 17 + e * 5 + k + (q + 1) * 40) < .16) continue; c.globalAlpha = .34 + .1 * f; c.fillStyle = BOX[Math.floor(wirr(r * 13 + e * 7 + k * 3 + q) * 6)]; const w = b / n - 4 * f; c.fillRect(x - b / 2 + 2 * f + k * b / n, Y - h * .15, w, h * .15); c.globalAlpha = 1; } c.fillStyle = 'rgba(170,130,240,.4)'; c.fillRect(x - b / 2, Y, b, 2.4 * f); } } });
      c.fillStyle = lin(c, 0, y, 0, H, [0, 'rgba(170,115,255,.35)'], [1, 'rgba(170,115,255,.04)']); zug(c, [m - 40, y], [m + 40, y], [m + 190, H], [m - 190, H]); c.fill(); c.fillStyle = 'rgba(10,4,24,.3)'; c.fillRect(0, 0, W, H); return;
    }
    graffiti(c, 'ECHT?', W * .5, H - 150, Math.min(W * .16, 190), ['', '', ''], { umriss: 'rgba(185,140,255,.16)', winkel: -.05 }); c.fillStyle = lin(c, 0, H - 210, 0, H, [0, 'rgba(120,70,220,0)'], [1, 'rgba(120,70,220,.34)']); c.fillRect(0, H - 210, W, 210);
    stapelei(c, -10, W * .2, H - 6, 46, q => 3.3 - 2 * q, 5); stapelei(c, W * .84, W + 10, H - 6, 46, q => 1.2 + 2.2 * q, 11); c.fillStyle = 'rgba(12,4,28,.28)'; c.fillRect(0, H - 220, W, 220); c.fillStyle = '#24173f'; for (let i = 0; i < 6; i++) c.fillRect(W * (.23 + i * .115), H - 44, 12, 44);
  });
  function zentrum(c, W, H, t) {
    const partie = !!Kapitel.S; zentrumFest(c, W, H, partie); if (!partie) for (let i = 0; i < 4; i++) roehre(c, W * (.1 + i * .22), 3, W * .13, i === 2 ? .7 + .3 * Math.sin(t * 9) * (Math.sin(t * .7) > .8) : .9);
    else { const u = t * .045 % 1.6; if (u < 1) for (let q = -1; q < 2; q += 2) { const f = .25 + .75 * (1 - u); c.fillStyle = `rgba(200,160,255,${(.4 * Math.sin(u * Math.PI)).toFixed(2)})`; c.fillRect(W * .5 + q * (70 + 440 * f) - 1.5, H - 118 + 118 * f - 280 * f, 3 * f, 280 * f); } }
    if (!partie) {
      /* Band mit Schuhen durch den Bogen; der zweite von dreien löst Alarm aus */
      const x = W * .2, b = W * .64, T = H - 58, m = W * .6, A = ['mondfahrer', 'nullserie', 'goldrausch', 'blau'], n = 4; let alarm = 0; band(c, x, T, b, t); c.save(); c.beginPath(); c.rect(x, 0, b, H); c.clip();
      for (let i = 0; i < n; i++) { const X = x - 60 + (t * 40 + i * (b + 120) / n) % (b + 120); schuh(c, X, T, 82, A[i], { links: false }); if (i === 1) alarm = Math.max(alarm, 1 - Math.abs(X - m - 12) / 70); } c.restore();
      if (alarm > 0) { c.fillStyle = rad(c, m, T - 100, 200, [0, `rgba(255,80,110,${(.4 * alarm).toFixed(2)})`], [1, 'rgba(255,80,110,0)']); c.fillRect(m - 200, T - 300, 400, 360); } bogen(c, m, T, 112, alarm, t);
    }
    const X = W / 2 + Math.sin(t * (partie ? .22 : .35)) * W * .46, a = partie ? .1 : .18; c.fillStyle = lin(c, X - 40, 0, X + 40, 0, [0, 'rgba(185,140,255,0)'], [.5, `rgba(185,140,255,${a})`], [1, 'rgba(185,140,255,0)']); c.fillRect(X - 40, 0, 80, H);
  }

  /* Startseite, Stufe 1: Verkauf auf dem Parkdeck. G: Bodenkante, x: linker Rand des freien Platzes neben dem Text, frei: Fläche rechts neben den Karten */
  const marktFest = speicher((c, W, H, G, x, fx, fy, fb, fh) => {
    beton(c, W, G, '#3b3d48', '#1d1e27'); const b = Math.min(590, W - x - 16), m = x + b / 2; c.save(); c.globalAlpha = .5; c.fillStyle = rad(c, m, G - 120, b * .7, [0, 'rgba(255,62,165,.55)'], [1, 'rgba(255,62,165,0)']); c.fillRect(0, 0, W, G); c.restore();
    graffiti(c, 'ALLES ECHT', m, G - 92, Math.min(112, b * .2), ['#fff36b', '#ff3ea5', '#2ee6d6'], { winkel: -.045 }); aufkleber(c, x + b - 14, G - 104, 24, F.tuerkis, '100 %', -.3);
    c.fillStyle = lin(c, 0, 0, 0, G, [0, 'rgba(12,12,20,.75)'], [.5, 'rgba(12,12,20,.12)'], [1, 'rgba(12,12,20,.25)']); c.fillRect(0, 0, W, G); c.fillStyle = lin(c, 0, 0, x + 30, 0, [0, 'rgba(16,16,24,.72)'], [.85, 'rgba(16,16,24,.6)'], [1, 'rgba(16,16,24,0)']); c.fillRect(0, 0, x + 30, G);
    /* Asphalt mit Parkbuchten */
    c.fillStyle = lin(c, 0, G, 0, H, [0, '#2a2b35'], [.4, '#191a22'], [1, '#101017']); c.fillRect(0, G, W, H - G); for (let i = 0; i < W * (H - G) / 500; i++) { c.fillStyle = `rgba(255,255,255,${.02 + .05 * wirr(i)})`; c.fillRect(wirr(i + 50) * W, G + wirr(i + 9000) * (H - G), 1.5, 1.5); } if (fb > 200) { c.save(); c.beginPath(); c.rect(0, G + 34, W, H - G - 34); c.clip(); c.fillStyle = 'rgba(240,240,250,.3)'; for (let X = fx - 30; X < W + 200; X += 190) { zug(c, [X + 90, G], [X + 99, G], [X + 9, H], [X, H]); c.fill(); } c.fillStyle = 'rgba(240,240,250,.34)'; c.font = `900 46px ${FETT}`; c.textAlign = 'center'; c.translate(fx + 130, G + 100); c.transform(1, 0, -.22, .8, 0, 0); c.fillText('EBENE 5', 0, 0); c.restore(); } c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, G, W, 5);
    /* Paletten mit Ware */
    const T = G + 6; for (let i = 0; i < 3; i++) { const X = x + i * (b / 3) + 4, w = b / 3 - 8; c.fillStyle = '#b98a55'; c.strokeStyle = TINTE; c.lineWidth = 1.2; [[0, 7], [21, 7]].forEach(([Y, h]) => { c.fillRect(X, T + Y, w, h); c.strokeRect(X, T + Y, w, h); }); c.fillStyle = '#7d5630'; [0, .44, .88].forEach(q => { c.fillRect(X + w * q, T + 7, w * .12, 14); c.strokeRect(X + w * q, T + 7, w * .12, 14); }); }
    const q = b / 590; karton(c, x + 16 * q, T, 92 * q, 32 * q, BOX[1]); karton(c, x + 22 * q, T - 32 * q, 84 * q, 30 * q, BOX[0]); schuh(c, x + 64 * q, T - 62 * q, 92 * q, 'block'); schuh(c, x + 158 * q, T, 100 * q, 'runner', { links: true }); karton(c, x + 228 * q, T, 104 * q, 36 * q, BOX[2], { offen: 'gassen' }); schuh(c, x + 384 * q, T, 104 * q, 'retro'); karton(c, x + 446 * q, T, 104 * q, 34 * q, BOX[4]); schuh(c, x + 500 * q, T - 34 * q, 104 * q, 'blau', { links: true });
    /* Skateboard auf dem Asphalt */
    if (fb > 200) { const X = fx + fb * .72, Y = fy + fh - 30, s = Math.min(1.3, fb / 330); c.save(); c.translate(X, Y); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(0, 13, 78, 6, 0, 0, TAU); c.fill(); c.strokeStyle = TINTE; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(-72, -11); c.quadraticCurveTo(-60, -2, -48, -2); c.lineTo(48, -2); c.quadraticCurveTo(60, -2, 72, -11); c.stroke(); c.strokeStyle = F.pink; c.lineWidth = 6; c.stroke(); [-42, 42].forEach(u => { c.fillStyle = '#c8ccd8'; c.fillRect(u - 5, 1, 10, 5); c.fillStyle = F.gelb; kreis(c, u, 8, 6); c.fill(); c.strokeStyle = TINTE; c.lineWidth = 1.5; c.stroke(); c.fillStyle = TINTE; kreis(c, u, 8, 1.8); c.fill(); }); c.restore(); }
  });
  /* Ghettoblaster, die Boxen schlagen im Takt; (X, B) Mitte unten */
  function blaster(c, X, B, s, t) {
    const p = Math.max(0, Math.sin(t * 6.2)) ** 6; c.save(); c.translate(X, B); c.scale(s, s); c.lineJoin = 'round'; c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(0, 2, 118, 8, 0, 0, TAU); c.fill(); c.strokeStyle = '#8b90a3'; c.lineWidth = 7; c.beginPath(); c.moveTo(-78, -98); c.lineTo(-78, -118); c.lineTo(78, -118); c.lineTo(78, -98); c.stroke(); c.fillStyle = lin(c, 0, -100, 0, 0, [0, '#4a4e60'], [1, '#20222e']); c.strokeStyle = TINTE; c.lineWidth = 3; kasten(c, -110, -100, 220, 100, 8); c.fill(); c.stroke();
      [-70, 70].forEach(u => { [[31, '#11121a'], [26, F.pink], [22, '#1b1c26'], [9 + 3 * p, F.gelb]].forEach(([a, f]) => { c.fillStyle = f; kreis(c, u, -42, a + (a === 22 ? p : 0)); c.fill(); }); }); c.fillStyle = '#c8ccd8'; kasten(c, -32, -66, 64, 40, 4); c.fill(); c.fillStyle = '#14151d'; kasten(c, -26, -58, 52, 24, 3); c.fill(); c.fillStyle = '#fff'; [-12, 12].forEach(u => { c.save(); c.translate(u, -46); c.rotate(t * 1.6); for (let k = 0; k < 3; k++) { c.rotate(TAU / 3); c.fillRect(-1.5, 2, 3, 5); } c.restore(); }); for (let k = 0; k < 9; k++) { const h = 4 + 14 * Math.abs(Math.sin(t * 5 + k * 1.7)); c.fillStyle = k < 6 ? F.tuerkis : F.pink; c.fillRect(-31 + k * 7, -74 - h, 5, h); } c.fillStyle = F.gelb; for (let k = 0; k < 4; k++) { kasten(c, -30 + k * 16, -18, 12, 8, 2); c.fill(); } c.restore();
  }
  function markt(c, W, H, t, { G, x, frei: r }) {
    marktFest(c, W, H, G, x, ...[r.x, r.y, r.b, r.h].map(Math.round)); const b = Math.min(590, W - x - 16), Y = u => 16 + 74 * u * (1 - u);
    /* Schuhe am Kabel */
    c.strokeStyle = '#05050a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x - 30, 8); c.quadraticCurveTo(x + b / 2, 60, W + 10, 6); c.stroke(); [[.12, 'blau'], [.42, 'gassen']].forEach(([u, art], i) => { const X = x + b * u, w = .1 * Math.sin(t * 1.1 + i * 2); c.save(); c.translate(X, Y(u)); c.rotate(w); c.strokeStyle = '#fff'; c.lineWidth = 1.5; zug(c, [-7, 20], [0, 0], [8, 26]); c.stroke(); schuh(c, -9, 40, 44, art, { winkel: 1.1 }); schuh(c, 12, 46, 44, art, { winkel: 1.25, links: false }); c.restore(); });
    if (r.b > 200) blaster(c, r.x + r.b * .4, r.y + r.h - 66, Math.min(1.25, r.b / 330), t);
  }
  /* Stufe 2: Der Shop im Handy. frei { x, y, b, h }: Fläche rechts neben den Karten */
  const shopFest = speicher((c, W, H, x, y, b, h) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#0d1240'], [.6, '#1a2fb8'], [1, '#3b1fc4']); c.fillRect(0, 0, W, H); raster(c, W * .5, 0, W * .5, H, 'rgba(255,62,165,.5)', 20, true); raster(c, 0, 0, W * .4, H * .8, 'rgba(46,230,214,.1)', 20); c.fillStyle = lin(c, 0, 0, W * .62, 0, [0, 'rgba(8,10,40,.62)'], [.8, 'rgba(8,10,40,.35)'], [1, 'rgba(8,10,40,0)']); c.fillRect(0, 0, W, H); if (b < 200) return;
    const s = Math.min(h / 330, b / 330), m = x + b * .46, u = y + h / 2; c.save(); c.translate(m, u); c.scale(s, s); [[108, 158, 92, 60], [118, 98, 74, 48]].forEach(([X, Y, w, k]) => paket(c, X - 10, Y, w, k)); c.rotate(-.07); c.fillStyle = 'rgba(0,0,0,.35)'; kasten(c, -78, -154, 172, 322, 24); c.fill(); c.fillStyle = '#0b0b12'; c.strokeStyle = '#e8ebff'; c.lineWidth = 3; kasten(c, -86, -162, 172, 322, 24); c.fill(); c.stroke();
    kasten(c, -77, -152, 154, 302, 16); c.fillStyle = '#ffffff'; c.fill(); c.save(); c.clip(); c.fillStyle = TINTE; c.fillRect(-77, -152, 154, 40); c.fillStyle = F.gelb; c.font = `900 19px ${FETT}`; c.textAlign = 'left'; c.fillText('DEADSTOCK', -66, -121); c.fillStyle = F.pink; c.fillRect(-77, -112, 154, 124); raster(c, -77, -112, 154, 124, 'rgba(255,229,59,.75)', 12); schuh(c, 2, -14, 138, 'wavepro', { winkel: -.1 });
    c.fillStyle = TINTE; c.font = '900 15px Bahnschrift, system-ui'; c.fillText('Wave Pro', -66, 34); c.font = '600 12px system-ui'; c.fillStyle = '#5a5a70'; c.fillText('Größe 42 · geprüft', -66, 50); c.fillStyle = TINTE; kasten(c, -66, 60, 132, 27, 5); c.fill(); c.fillStyle = F.gelb; c.font = '900 13px Bahnschrift, system-ui'; c.textAlign = 'center'; c.fillText('KAUFEN', 0, 78); [['novalite', '#ffd9ee', -66], ['onyxhigh', '#e6dcff', 3]].forEach(([a, f, X]) => { c.fillStyle = f; kasten(c, X, 97, 63, 46, 5); c.fill(); schuh(c, X + 31, 138, a === 'onyxhigh' ? 44 : 50, a); }); c.restore(); c.fillStyle = '#0b0b12'; kasten(c, -26, -156, 52, 11, 6); c.fill(); c.restore();
  });
  const herz = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.moveTo(x, y + r * .9); c.bezierCurveTo(x - r * 1.7, y - r * .2, x - r * .8, y - r * 1.3, x, y - r * .4); c.bezierCurveTo(x + r * .8, y - r * 1.3, x + r * 1.7, y - r * .2, x, y + r * .9); c.fill(); };
  function shop(c, W, H, t, { x, y, b, h }) { shopFest(c, W, H, ...[x, y, b, h].map(Math.round)); if (b < 200) return; const s = Math.min(h / 330, b / 330), m = x + b * .46 + 120 * s; for (let i = 0; i < 5; i++) { const u = (t * .17 + i / 5) % 1; c.globalAlpha = Math.min(1, 5 * u, 3 * (1 - u)); herz(c, m + Math.sin(u * 7 + i * 2) * 14 * s + (i % 2) * 24 * s, y + h * (.62 - .56 * u), (9 + 4 * (i % 3)) * s, [F.pink, '#ffffff', F.gelb][i % 3]); } c.globalAlpha = 1; }
  /* Stufe 3: Prüfzentrum mit Scanner und Band, am Boden Kartons */
  const laborFest = speicher((c, W, H, x, y, b, h) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#1d0b3c'], [.4, '#190a34'], [1, '#07030f']); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, W * .78, H * .45, W * .4, [0, 'rgba(150,95,255,.42)'], [1, 'rgba(90,40,170,0)']); c.fillRect(0, 0, W, H); if (b >= 200) { graffiti(c, 'FAKE?', x + b / 2, y + h * .4, Math.min(150, b * .36), ['', '', ''], { umriss: 'rgba(255,62,165,.4)', winkel: -.08 }); klebeband(c, x - 30, y + h * .93, b + 80, 20, 'BITTE NICHT DRÄNGELN', -.03); }
    if (H - y - h > 90) stapelei(c, -10, W + 10, H - 4, 46, q => 1 + 1.2 * Math.abs(2 * q - 1), 5);
  });
  function labor(c, W, H, t, { x, y, b, h }) {
    laborFest(c, W, H, ...[x, y, b, h].map(Math.round)); if (b < 200) return; [.08, .56].forEach(q => roehre(c, x + b * q, 34, b * .36, .9)); const m = x + b / 2, T = y + h * .78, u = (t * .16) % 1, X = x + 40 + (b - 80) * u, i = Math.floor(t * .16) % 3, g = Math.min(150, h * .5, b * .42);
    band(c, x, T, b, t); c.save(); c.globalAlpha = Math.min(1, 12 * u, 12 * (1 - u)); schuh(c, X, T, g * .62, ['mondfahrer', 'goldrausch', 'nullserie'][i]); c.restore(); bogen(c, m, T, g, i === 1 ? Math.max(0, 1 - Math.abs(X - m - 20) / 60) : 0, t); c.fillStyle = '#24173f'; [x + 24, x + b - 36].forEach(q => c.fillRect(q, T + 14, 12, 50));
  }

  /* ================= Kartenbilder der Startseite ================= */
  const grund = (c, W, H, a, b) => { c.fillStyle = lin(c, 0, 0, 0, H, [0, a], [1, b]); c.fillRect(0, 0, W, H); }, schild = (c, x, y, r, f, z) => { c.fillStyle = f; kreis(c, x, y, r); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = r * .24; c.lineCap = c.lineJoin = 'round'; if (z === 'ja') zug(c, [x - r * .42, y], [x - r * .1, y + r * .34], [x + r * .46, y - r * .34]); else zug(c, [x - r * .34, y - r * .34], [x + r * .34, y + r * .34], [x, y], [x + r * .34, y - r * .34], [x - r * .34, y + r * .34]); c.stroke(); };
  const KARTEN = {
    /* acht geprüfte Paare. Ob sie echt sind, bleibt offen: Der Zettel kann auch acht Fälschungen melden. */
    acht(c, W, H) { beton(c, W, H, '#5a5d6c', '#2c2e3a'); raster(c, 0, 0, W, H, 'rgba(255,62,165,.5)', 16, true); c.fillStyle = '#b98a55'; c.fillRect(0, H - 30, W, 9); c.fillStyle = '#1b1c25'; c.fillRect(0, H - 21, W, 21); const A = ['block', 'runner', 'retro']; for (let i = 0; i < 8; i++) { const r = Math.floor(i / 4), X = W * (.14 + .24 * (i % 4)) + (r ? 0 : 10), Y = r ? H - 30 : H - 98; if (!r) { c.fillStyle = '#b98a55'; c.fillRect(X - 40, Y, 80, 5); } schuh(c, X, Y, W * .17, A[i % 3]); } aufkleber(c, W - 25, 23, 17, F.gelb, '8/8', .16); },
    /* Regen auf Kartons, die Liste verläuft */
    kartons(c, W, H) { grund(c, W, H, '#101a30', '#2c4a5a'); const y = H - 18; c.fillStyle = '#0d1826'; c.fillRect(0, y, W, 18); [[.1, 84, 42, 0], [.13, 74, 36, 42], [.37, 90, 44, 0], [.41, 70, 34, 44]].forEach(([X, b, h, o]) => karton(c, W * X, y - o, b, h, BOX[(b + h) % 6])); c.save(); c.translate(W * .8, H * .5); c.rotate(.12); c.fillStyle = '#efe9da'; kasten(c, -38, -52, 76, 104, 3); c.fill(); c.strokeStyle = '#4b6fa5'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.globalAlpha = 1 - i * .13; c.beginPath(); c.moveTo(-28, -38 + i * 15); c.quadraticCurveTo(0, -38 + i * 15 + i * 2.4, 26 - 6 * wirr(i), -38 + i * 15); c.stroke(); } c.restore(); c.globalAlpha = .28; c.fillStyle = '#4b6fa5'; c.beginPath(); c.ellipse(W * .8, H * .72, 26, 12, .2, 0, TAU); c.fill(); c.globalAlpha = 1; c.strokeStyle = 'rgba(190,220,255,.45)'; c.lineWidth = 1.4; for (let i = 0; i < 70; i++) { const X = wirr(i) * W, Y = wirr(i + 50) * H; zug(c, [X, Y], [X - 4, Y + 13]); c.stroke(); } },
    /* Schranke vor dem Container */
    zoll(c, W, H) { grund(c, W, H, '#0b1a38', '#2a5a8a'); const y = H - 22; c.fillStyle = '#0c1626'; c.fillRect(0, y, W, 22); c.fillStyle = lin(c, 0, y - 88, 0, y, [0, '#e2603f'], [1, '#8a2f28']); kasten(c, W * .34, y - 88, W * .56, 86, 3); c.fill(); c.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 0; i < 16; i++) c.fillRect(W * .355 + i * W * .034, y - 82, W * .012, 74); schild(c, W * .62, y - 45, 20, '#8a1f2c', 'nein'); c.fillStyle = '#c8d4e4'; kasten(c, W * .1, y - 64, 24, 64, 3); c.fill(); c.save(); c.translate(W * .1 + 12, y - 54); c.rotate(-.1); const l = W * .66; for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff' : '#ff5a4a'; c.fillRect(i * l / 8, -5, l / 8 + .5, 10); } c.restore(); c.fillStyle = '#ffd24a'; kreis(c, W * .1 + 12, y - 70, 6); c.fill(); },
    /* Paket mit Pfeil zurück */
    absender(c, W, H) { grund(c, W, H, '#0d1f46', '#1a4676'); const y = H - 24, m = W * .5; c.fillStyle = '#0b1730'; c.fillRect(0, y, W, 24); paket(c, m - 66, y, 132, 78, '#cf9a62', { etikett: false }); c.fillStyle = '#fff'; kasten(c, m + 18, y - 40, 40, 26, 2); c.fill(); c.fillStyle = '#233'; for (let i = 0; i < 9; i++) c.fillRect(m + 22 + i * 3.7, y - 36, 1 + 2 * wirr(i), 13); c.strokeStyle = F.orange; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.arc(m, y - 62, 72, -.35, Math.PI + .35, true); c.stroke(); c.fillStyle = F.orange; const a = Math.PI + .35, X = m + 72 * Math.cos(a), Y = y - 62 + 72 * Math.sin(a); zug(c, [X - 15, Y - 5], [X + 15, Y - 9], [X + 4, Y + 17]); c.fill(); },
    /* Sneaker im Scanner, Alarm */
    scanner(c, W, H) { grund(c, W, H, '#2a1150', '#0c0520'); const y = H - 32; roehre(c, W * .08, 10, W * .3); roehre(c, W * .62, 10, W * .3); band(c, 14, y, W - 28); schuh(c, W * .17, y, 66, 'goldrausch'); schuh(c, W * .83, y, 66, 'mondfahrer'); c.fillStyle = rad(c, W / 2, y - 60, 120, [0, 'rgba(255,107,125,.35)'], [1, 'rgba(255,107,125,0)']); c.fillRect(0, 0, W, H); schuh(c, W / 2, y, 72, 'nullserie'); bogen(c, W / 2, y, 108, 1, 0, W / 2 + 14); c.strokeStyle = F.falsch; c.lineWidth = 2.5; [-1, 1].forEach(s => [22, 32].forEach(r => { c.beginPath(); c.arc(W / 2, y - 113, r, s > 0 ? -.5 : Math.PI - .5, s > 0 ? .5 : Math.PI + .5); c.stroke(); })); },
    /* Lupe über einer krummen Naht */
    naht(c, W, H) { grund(c, W, H, '#241046', '#0c0520'); schuh(c, W * .42, H - 12, Math.min(W * .5, (H - 22) / .8), 'goldrausch'); const x = W * .66, y = H * .46, r = 42; c.strokeStyle = '#c9b8e6'; c.lineWidth = 11; c.lineCap = 'round'; zug(c, [x + 32, y + 32], [x + 62, y + 62]); c.stroke(); c.save(); kreis(c, x, y, r); c.fillStyle = '#0f6f70'; c.fill(); c.clip(); c.fillStyle = 'rgba(255,255,255,.09)'; c.fillRect(x - r, y - r, 2 * r, r * .8); c.strokeStyle = '#ffe9a8'; c.lineWidth = 4; for (let i = -4; i < 5; i++) { const X = x + i * 11, Y = y + 9 * Math.sin(i * 1.3) + (i > 1 ? 8 : 0); zug(c, [X - 3, Y + 1], [X + 4, Y - 3 + 3 * Math.sin(i * 2)]); c.stroke(); } c.restore(); c.strokeStyle = '#e7dcf7'; c.lineWidth = 6; kreis(c, x, y, r); c.stroke(); },
  };
  const karte = key => (c, W, H) => { c.save(); KARTEN[key](c, W, H); c.restore(); };
  /* Auswahlkarte Prüfzentrum: der Sneaker auf dem Band unter UV-Licht */
  function vitrine(c, W, H, key) { grund(c, W, H, '#2a1150', '#0c0520'); c.fillStyle = rad(c, W / 2, H * .55, W * .45, [0, 'rgba(185,140,255,.4)'], [1, 'rgba(185,140,255,0)']); c.fillRect(0, 0, W, H); roehre(c, W * .3, 9, W * .4); band(c, 24, H - 30, W - 48); raster(c, W * .5, 0, W * .5, H, 'rgba(255,62,165,.28)', 14, true); schuh(c, W / 2, H - 30, key === 'goldrausch' ? 158 : 182, key); }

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
  /* stift: Werkzeug für bilder-flohmarkt.js und bilder-shop.js. Sie tragen ihre Sneaker in MODELLE und ihre Personen in LEUTE ein. */
  const stift = { TAU, TINTE, FETT, BOX, lin, rad, kreis, zug, kasten, speicher, raster, graffiti, aufkleber, beton, stapelei, grund, schild, herz };
  return { FARBEN, LEUTE, MODELLE, stift, schuh, schuhchen, karton, paket, klebeband, bogen, band, blaster, zentrum, markt, shop, labor, vitrine, karte };
})();
