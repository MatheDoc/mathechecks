'use strict';
/* Alles Gezeichnete von Nachspielzeit: Arena bei Nacht, leere Tribüne am Morgen, Laden an der Straßenecke, Kartenbilder, Zielbilder und die Personen (../kapitel-baustein/leute.js).
   Erkennungszeichen ist die LED-Bande mit Laufschrift. Unbewegtes liegt in speicher(). Braucht kapitel.js. */
const NachBilder = (() => {
  const TAU = 2 * Math.PI, { wirr } = Kapitel;
  const F = { licht: '#e4fff7', eis: '#9ff0de', apricot: '#ffb067', gruen: '#7ee08a', rot: '#ff7d8f', nacht: '#03110f', tinte: '#02100d', led: '#ffb067', blass: 'rgba(200,240,230,.45)' };
  const lin = (c, x0, y0, x1, y1, ...st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; }, rad = (c, x, y, r, ...st) => { const g = c.createRadialGradient(x, y, 0, x, y, r); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; };
  const kreis = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); }, zug = (c, ...p) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); }, kasten = (c, x, y, b, h, r = 0) => { c.beginPath(); c.roundRect(x, y, b, h, r); }, voll = (c, f) => { c.fillStyle = f; c.fill(); }, flaeche = (c, f, x, y, b, h) => { c.fillStyle = f; c.fillRect(x, y, b, h); };
  /* Unbewegtes einmal zeichnen und danach nur noch kopieren. Neu nur, wenn sich Größe, Auflösung oder Lage (p) ändern oder der Browser den Inhalt verwirft. */
  function speicher(male) {
    let key = '', bild = null;
    return (c, W, H, ...p) => {
      const f = Math.abs(c.getTransform().a) || 1, k = [W, H, f.toFixed(3), ...p].join();
      if (k !== key) { const l = document.createElement('canvas'); l.width = Math.ceil(W * f); l.height = Math.ceil(H * f); l.addEventListener('contextlost', () => { if (bild === l) key = ''; }); const x = l.getContext('2d'); x.scale(f, f); male(x, W, H, ...p); bild = l; key = k; }
      c.drawImage(bild, 0, 0, W, H);
    };
  }

  /* ================= LED-Anzeige ================= */
  const MUSTER = new Map();
  /* Text als Punktraster mit n Zeilen: Liste von [Spalte, Zeile] und Breite */
  function punkte(text, n) {
    const k = text + n; if (MUSTER.has(k)) return MUSTER.get(k); const l = document.createElement('canvas'), x = l.getContext('2d', { willReadFrequently: true }), schrift = `700 ${n * 1.3}px "Arial Narrow", Arial, sans-serif`; x.font = schrift; l.width = Math.ceil(x.measureText(text).width) + 2; l.height = n; x.font = schrift; x.fillStyle = '#fff'; x.textBaseline = 'alphabetic'; x.fillText(text, 1, n - 1);
    const d = x.getImageData(0, 0, l.width, n).data, P = []; for (let i = 0; i < l.width; i++) for (let j = 0; j < n; j++) if (d[4 * (j * l.width + i) + 3] > 110) P.push([i, j]); const m = { P, b: l.width }; MUSTER.set(k, m); return m;
  }
  /* (x, y) links oben, w Punktabstand */
  function led(c, text, x, y, n, w, farbe) { const { P, b } = punkte(text, n); c.fillStyle = farbe; c.beginPath(); P.forEach(([i, j]) => c.rect(x + i * w, y + j * w, w * .78, w * .78)); c.fill(); return b * w; }
  /* Laufschrift: der Streifen wird einmal gezeichnet und dann verschoben */
  const STREIFEN = new Map();
  function bande(c, x, y, b, h, text, t, farbe = F.led) {
    const n = 11, w = (h - 8) / n, f = Math.abs(c.getTransform().a) || 1, k = [text, h, f, farbe].join(); let l = STREIFEN.get(k);
    if (!l) { const { b: m } = punkte(text, n); l = document.createElement('canvas'); l.width = Math.ceil(m * w * f); l.height = Math.ceil(n * w * f); l.addEventListener('contextlost', () => STREIFEN.delete(k)); const q = l.getContext('2d'); q.scale(f, f); led(q, text, 0, 0, n, w, farbe); if (STREIFEN.size > 12) STREIFEN.clear(); STREIFEN.set(k, l); }
    c.save(); flaeche(c, '#010706', x, y, b, h); c.beginPath(); c.rect(x, y, b, h); c.clip(); const m = l.width / f; for (let X = x - (t * 26) % m; X < x + b; X += m) c.drawImage(l, X, y + 4, m, l.height / f); c.restore(); flaeche(c, 'rgba(160,240,222,.5)', x, y, b, 1); flaeche(c, 'rgba(160,240,222,.25)', x, y + h - 1, b, 1);
  }

  /* ================= Arena ================= */
  /* Flutlichtmast: Fuß (x, y), Höhe h; gibt die Mitte der Lampen zurück */
  function mast(c, x, y, h, neig = 0) {
    const b = h * .3, k = b * .62, X = x + neig, Y = y - h; c.strokeStyle = '#0a2723'; c.lineWidth = Math.max(2, h * .022); zug(c, [x - h * .05, y], [X, Y + k], [x + h * .05, y]); c.stroke(); c.lineWidth = Math.max(1, h * .008); for (let i = 1; i < 7; i++) { const q = i / 7, s = h * .05 * (1 - q); zug(c, [x - s + neig * q, y - (h - k) * q], [x + s + neig * q, y - (h - k) * (q + .1)]); c.stroke(); }
    c.fillStyle = rad(c, X, Y + k / 2, b * 1.9, [0, 'rgba(210,255,244,.5)'], [.3, 'rgba(160,240,222,.16)'], [1, 'rgba(160,240,222,0)']); c.fillRect(X - 2 * b, Y - 2 * b, 4 * b, 4 * b); kasten(c, X - b / 2, Y, b, k, 2); voll(c, '#07201c'); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { kreis(c, X - b * .4 + i * b * .2, Y + k * (.2 + j * .3), b * .078); voll(c, F.licht); } return [X, Y + k / 2];
  }
  const kegel = (c, x, y, zx, zy, b, a) => { c.fillStyle = lin(c, x, y, zx, zy, [0, `rgba(200,255,243,${a})`], [1, 'rgba(200,255,243,0)']); zug(c, [x - 4, y], [x + 4, y], [zx + b, zy], [zx - b, zy]); c.fill(); };
  /* Ränge voller Leute zwischen y0 und y1, zur Mitte hin gesenkt */
  function raenge(c, W, y0, y1, tief, i0 = 0) { const n = Math.round((y1 - y0) / 7); for (let r = 0; r < n; r++) { const q = r / n, y = y0 + (y1 - y0) * q; for (let X = -4 + 3 * wirr(r + i0); X < W; X += 6.5) { const u = 2 * X / W - 1, k = wirr(X * 1.7 + r * 91 + i0); c.fillStyle = k > .985 ? 'rgba(255,176,103,.8)' : `rgba(${k > .5 ? '120,205,188' : '60,130,118'},${.1 + .28 * q * k})`; c.fillRect(X, y + tief * (1 - u * u) * (1 - q * .4) + 2 * k, 3.4, 4); } } }
  /* Bühne: Mitte x, Boden y, Breite b */
  function buehne(c, x, y, b) {
    const h = b * .42; c.fillStyle = rad(c, x, y - h * .5, b, [0, 'rgba(170,245,228,.3)'], [1, 'rgba(170,245,228,0)']); c.fillRect(x - b, y - b, 2 * b, 1.3 * b); kasten(c, x - b * .34, y - h, b * .68, h * .8, 3); voll(c, lin(c, 0, y - h, 0, y, [0, '#d9fff5'], [1, '#54b9a6'])); c.fillStyle = 'rgba(4,40,35,.55)'; for (let i = 0; i < 12; i++) { const k = .2 + .6 * Math.abs(Math.sin(i * 1.9)); c.fillRect(x - b * .3 + i * b * .05, y - h * (.28 + k * .55), b * .033, h * k * .55); }
    [-1, 1].forEach(s => { kasten(c, x + s * b * .43 - b * .05, y - h * .9, b * .1, h * .9, 2); voll(c, '#041613'); for (let i = 0; i < 4; i++) { kreis(c, x + s * b * .43, y - h * (.78 - i * .21), b * .033); voll(c, '#0f3a34'); } }); kasten(c, x - b * .52, y - h * .1, b * 1.04, h * .15, 2); voll(c, '#06201c'); flaeche(c, F.eis, x - b * .52, y - h * .1, b * 1.04, 1.5);
  }
  const nachthimmel = (c, W, H) => { c.fillStyle = lin(c, 0, 0, 0, H, [0, '#021512'], [.55, '#0a3f3a'], [1, '#0d5a50']); c.fillRect(0, 0, W, H); };

  /* Vertragszimmer während des Kapitels: Fensterfront über der Arena, davor der Tisch */
  const zimmerFest = speicher((c, W, H) => {
    nachthimmel(c, W, H); raenge(c, W, H * .4, H * .74, 60, 3); buehne(c, W / 2, H * .78, W * .3); [[.72, .5], [.95, .56]].forEach(([q, h]) => mast(c, W * q, H * .72, H * h)); c.fillStyle = 'rgba(2,16,13,.32)'; c.fillRect(0, 0, W, H);
    /* Fensterrahmen, Spiegelung, Tisch mit Vertrag */
    c.fillStyle = '#020d0b'; [0, .25, .5, .75, 1].forEach(q => c.fillRect(W * q - 5, 0, 10, H)); c.fillRect(0, 0, W, 9); c.fillStyle = 'rgba(200,255,243,.035)'; [.08, .56].forEach(q => { zug(c, [W * q, 0], [W * (q + .1), 0], [W * (q - .12), H], [W * (q - .22), H]); c.fill(); });
    const y = H - 66; c.fillStyle = lin(c, 0, y, 0, H, [0, '#0c2f2a'], [.08, '#061a17'], [1, '#020b09']); c.fillRect(0, y, W, H - y); flaeche(c, 'rgba(170,245,228,.4)', 0, y, W, 1.5); [[W * .04, -.12], [W * .93, .1]].forEach(([x, w]) => { c.save(); c.translate(x, H - 26); c.transform(1, 0, -.5, .5, 0, 0); c.rotate(w); for (let i = 2; i >= 0; i--) { kasten(c, -44 + i * 5, -40 - i * 4, 88, 96, 2); voll(c, ['#eaf6f2', '#c9ddd7', '#a9c3bc'][i]); } c.strokeStyle = 'rgba(12,33,29,.45)'; c.lineWidth = 3; for (let i = 0; i < 7; i++) { zug(c, [-32, -26 + i * 9], [i === 6 ? 0 : 30 - 12 * wirr(i), -26 + i * 9]); c.stroke(); } c.restore(); });
  });
  function blitze(c, W, y0, y1, t, n = 9) { for (let i = 0; i < n; i++) { const u = (t * .55 + wirr(i) * 7) % 1, k = Math.floor(t * .55 + wirr(i) * 7), a = u < .12 ? 1 - u / .12 : 0; if (!a) continue; const X = wirr(k * 13 + i) * W, Y = y0 + wirr(k * 7 + i * 3) * (y1 - y0); c.fillStyle = rad(c, X, Y, 15, [0, `rgba(255,255,255,${a})`], [1, 'rgba(255,255,255,0)']); c.fillRect(X - 15, Y - 15, 30, 30); } }
  const SPRUCH = 'ERST RECHNEN, DANN UNTERSCHREIBEN   +++   ZINSEN BRINGEN ZINSEN   +++   KEIN VERTRAG OHNE KLEINGEDRUCKTES   +++   ';
  function zimmer(c, W, H, t) { zimmerFest(c, W, H); blitze(c, W, H * .42, H * .72, t); [[.72, .3], [.95, .7]].forEach(([q, z], i) => kegel(c, W * q, H * (i ? .2 : .26), W * (z + .16 * Math.sin(t * .4 + i * 2)), H * .86, 90, .13)); bande(c, 0, H - 84, W, 18, SPRUCH, t); }

  /* ================= Startseite ================= */
  /* Stufe 1. G: Bodenkante des Platzes neben dem Text, x: linker Rand dort, frei: Fläche rechts neben den Karten */
  const anpfiffFest = speicher((c, W, H, G, x) => {
    nachthimmel(c, W, G); const b = W - x, m = x + b * .5; raenge(c, W, G * .42, G, 34, 1); buehne(c, m, G - 6, Math.min(420, b * .7)); mast(c, x + 34, G, G * .78); mast(c, W - 44, G, G * .62); c.fillStyle = lin(c, 0, 0, x + 60, 0, [0, 'rgba(2,16,13,.82)'], [.8, 'rgba(2,16,13,.6)'], [1, 'rgba(2,16,13,0)']); c.fillRect(0, 0, x + 60, G);
    /* Rasen mit Streifen */
    c.fillStyle = lin(c, 0, G, 0, H, [0, '#1d6b4b'], [1, '#06281f']); c.fillRect(0, G, W, H - G); c.fillStyle = 'rgba(180,255,220,.06)'; for (let i = -8; i < 9; i += 2) { zug(c, [W / 2 + i * W * .07, G], [W / 2 + (i + 1) * W * .07, G], [W / 2 + (i + 1) * W * .17, H], [W / 2 + i * W * .17, H]); c.fill(); } c.strokeStyle = 'rgba(235,255,248,.35)'; c.lineWidth = 3; c.beginPath(); c.ellipse(W * .8, G + (H - G) * .62, W * .2, (H - G) * .34, 0, 0, TAU); c.stroke();
  });
  /* die Tafel, die sonst die Nachspielzeit anzeigt */
  function tafel(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-.03 + .012 * Math.sin(t * .9)); c.fillStyle = '#0b1f1c'; c.fillRect(-9, 74, 18, 60); kasten(c, -132, -84, 264, 160, 20); voll(c, lin(c, 0, -84, 0, 76, [0, '#24453f'], [1, '#0a1d1a'])); c.strokeStyle = '#a7eedd'; c.lineWidth = 3; c.stroke(); kasten(c, -116, -68, 232, 128, 8); voll(c, '#010706'); const { b } = punkte('34+50', 17), w = 208 / b; c.shadowColor = F.led; c.shadowBlur = 12; led(c, '34+50', -104, -44 - 0, 17, w, F.led); c.shadowBlur = 0; c.fillStyle = F.eis; c.font = '700 15px Bahnschrift, "Arial Narrow", system-ui'; c.textAlign = 'center'; c.fillText('NACHSPIELZEIT IN JAHREN', 0, 49); c.restore(); }
  function anpfiff(c, W, H, t, { G, x, frei: r }) {
    anpfiffFest(c, W, H, G, x); const b = W - x; blitze(c, W, G * .45, G * .8, t, 7); [[x + 34, .22], [W - 44, .43]].forEach(([X, y], i) => kegel(c, X, G * y + 6, x + b * (.5 + .22 * Math.sin(t * .45 + i * 2.4)), G, 60, .16)); bande(c, 0, G - 8, W, 20, SPRUCH, t); if (r.b > 230) tafel(c, r.x + r.b * .5, r.y + r.h * .42, Math.min(1.35, r.b / 300), t);
  }
  /* Stufe 2: leere Tribüne am Morgen */
  const sitz = (c, x, y, b, f) => { c.fillStyle = 'rgba(8,24,30,.35)'; c.beginPath(); c.ellipse(x + b * .5, y + b * .12, b * .55, b * .12, 0, 0, TAU); c.fill(); kasten(c, x, y - b * .95, b, b * .72, b * .16); voll(c, lin(c, 0, y - b, 0, y, [0, f], [1, 'rgba(20,50,58,.9)'])); kasten(c, x + b * .04, y - b * .28, b * .92, b * .26, b * .1); voll(c, f); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x + b * .14, y - b * .9, b * .72, 1.5); };
  const abpfiffFest = speicher((c, W, H) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#6d8f96'], [.3, '#4d7079'], [1, '#17323a']); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, W * .84, 30, W * .4, [0, 'rgba(255,214,176,.6)'], [1, 'rgba(255,214,176,0)']); c.fillRect(0, 0, W, H);
    for (let r = 0; r < 9; r++) { const q = r / 8, b = 20 + 26 * q, y = 72 + (H - 60) * q ** 1.25; flaeche(c, `rgba(18,46,54,${.35 + .4 * q})`, 0, y, W, b * .4); for (let i = -1; i * b * 1.25 < W; i++) { const k = wirr(r * 57 + i); sitz(c, i * b * 1.25 + (r % 2) * b * .5, y, b, k > .94 ? '#d9e6e6' : '#3f8f8a'); } }
    c.fillStyle = 'rgba(12,34,41,.3)'; c.fillRect(0, 0, W, H); c.fillStyle = lin(c, 0, 0, 0, 66, [0, 'rgba(6,24,30,.75)'], [1, 'rgba(6,24,30,0)']); c.fillRect(0, 0, W, 66);
  });
  function abpfiff(c, W, H, t) { abpfiffFest(c, W, H); for (let i = 0; i < 3; i++) { const X = ((t * 9 + i * W * .4) % (W * 1.4)) - W * .2; c.fillStyle = rad(c, X, H * (.3 + .25 * i), 260, [0, 'rgba(225,240,240,.13)'], [1, 'rgba(225,240,240,0)']); c.fillRect(X - 260, 0, 520, H); } for (let i = 0; i < 12; i++) { const u = (t * .05 + wirr(i)) % 1; c.save(); c.translate(wirr(i + 9) * W + 30 * Math.sin(u * 9 + i), u * H); c.rotate(u * 12 + i); flaeche(c, ['#ffb067', '#e4fff7', '#ff7d8f'][i % 3], -3, -2, 7, 4); c.restore(); } }
  /* Stufe 3: Straßenecke mit eigenem Laden, in der Lücke unter den Karten und an den Rändern */
  function laden(c, x, y, b, o = {}) {
    const h = b * .74, f = o.f || '#1c6a60', m = o.m || '#ffb067'; c.save(); c.translate(x, y); kasten(c, -b / 2, -h, b, h, 3); voll(c, lin(c, 0, -h, 0, 0, [0, f], [1, '#0d342f'])); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 1; for (let i = 1; i < 9; i++) { zug(c, [-b / 2, -h + i * h / 9], [b / 2, -h + i * h / 9]); c.globalAlpha = .4; c.stroke(); } c.globalAlpha = 1;
    kasten(c, -b * .44, -h * .92, b * .88, h * .19, 3); voll(c, '#06201c'); c.fillStyle = m; c.font = `800 ${h * .125}px Bahnschrift, "Arial Narrow", system-ui`; c.textAlign = 'center'; c.fillText(o.text || 'CAFÉ', 0, -h * .785);
    kasten(c, -b * .44, -h * .52, b * .54, h * .42, 2); voll(c, lin(c, 0, -h * .52, 0, 0, [0, '#fff0cf'], [1, '#e9a75f'])); kasten(c, b * .17, -h * .52, b * .27, h * .52, 2); voll(c, '#fff0cf'); c.strokeStyle = '#06201c'; c.lineWidth = b * .013; c.stroke(); kreis(c, b * .39, -h * .25, b * .014); voll(c, '#06201c'); if (o.innen) o.innen(c, b, h); else { c.fillStyle = '#7a4a2a'; [[-.36, .2], [-.24, .26], [-.1, .17]].forEach(([X, q]) => { kasten(c, b * X, -h * .1 - h * q, b * .08, h * q, 2); c.fill(); }); }
    const n = 8, w = b * .96 / n; for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? '#f4fbf8' : m; c.beginPath(); c.moveTo(-b * .48 + i * w, -h * .66); c.lineTo(-b * .48 + (i + 1) * w, -h * .66); c.lineTo(-b * .48 + (i + 1) * w, -h * .53); c.arc(-b * .48 + (i + .5) * w, -h * .53, w / 2, 0, Math.PI); c.closePath(); c.fill(); } c.restore();
  }

  /* ================= Zielbilder: Laden für Computer, Tonstudio, Fußballschule. u: wie viel davon bezahlt ist (0 bis 1), der Rest bleibt Umriss ================= */
  const ZIEL = {
    mika(c, b) { const h = b * .62; flaeche(c, '#1c6a60', -b / 2, -h, b, h); flaeche(c, '#06201c', -b * .44, -h * .92, b * .88, h * .2); led(c, 'MIKA', -b * .2, -h * .895, 9, b * .0135, F.led); flaeche(c, '#bdf5e6', -b * .44, -h * .64, b * .58, h * .54); flaeche(c, '#ffe2ad', b * .2, -h * .64, b * .24, h * .64); [-.36, -.18, 0].forEach((q, i) => { kasten(c, b * q - b * .03, -h * .42, b * .15, h * .2, 2); voll(c, '#06201c'); flaeche(c, ['#ff7d8f', '#ffb067', '#54b9a6'][i], b * q - b * .018, -h * .39, b * .126, h * .14); flaeche(c, '#06201c', b * q + b * .03, -h * .22, b * .03, h * .08); }); flaeche(c, '#0d3b35', -b * .44, -h * .16, b * .58, h * .06); },
    dario(c, b) { const h = b * .62; flaeche(c, '#5a2f3a', -b / 2, -h, b, h); for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) flaeche(c, (i + j) % 2 ? '#6d3c48' : '#4b2630', -b / 2 + i * b / 12, -h + j * h * .12, b / 12, h * .12); flaeche(c, '#0b2622', -b * .46, -h * .22, b * .92, h * .22); c.fillStyle = '#9ff0de'; for (let i = 0; i < 15; i++) c.fillRect(-b * .41 + i * b * .057, -h * (.07 + .09 * wirr(i + 2)), b * .03, h * .022); [-.36, .36].forEach(q => { kasten(c, b * q - b * .07, -h * .56, b * .14, h * .33, 3); voll(c, '#06100f'); kreis(c, b * q, -h * .34, b * .048); voll(c, '#38564f'); kreis(c, b * q, -h * .48, b * .026); voll(c, '#38564f'); }); mikro(c, 0, -h * .22, h * .64); },
    leni(c, b) { const h = b * .62; flaeche(c, '#3b8fa0', -b / 2, -h, b, h * .62); flaeche(c, '#2f9a63', -b / 2, -h * .4, b, h * .4); c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 4; i++) c.fillRect(-b / 2 + i * b / 4, -h * .4, b / 8, h * .4); flaeche(c, '#f4fbf8', -b * .48, -h * .82, b * .34, h * .46); flaeche(c, '#ffb067', -b * .5, -h * .9, b * .38, h * .1); flaeche(c, '#0d3b35', -b * .4, -h * .62, b * .07, h * .26); flaeche(c, '#7fd6e0', -b * .29, -h * .66, b * .1, h * .12); c.strokeStyle = '#fff'; c.lineWidth = b * .016; c.strokeRect(b * .06, -h * .62, b * .34, h * .34); c.lineWidth = 1; c.globalAlpha = .5; for (let i = 1; i < 8; i++) { zug(c, [b * (.06 + i * .0425), -h * .62], [b * (.06 + i * .0425), -h * .28]); c.stroke(); } for (let i = 1; i < 5; i++) { zug(c, [b * .06, -h * (.62 - i * .068)], [b * .4, -h * (.62 - i * .068)]); c.stroke(); } c.globalAlpha = 1; ball(c, b * .02, -h * .1, b * .06); },
  };
  /* Läden der Stufe 3, Breite b, Boden y = 0, ebenso hoch wie die Zielbilder */
  Object.assign(ZIEL, {
    cafe(c, b) { laden(c, 0, 0, b * .83, { text: 'CAFÉ JUNA', f: '#2f7f86', m: '#ff9a7a' }); [-1, 1].forEach(s => { flaeche(c, '#7a4a2a', s * b * .47 - b * .03, -b * .05, b * .06, b * .05); kreis(c, s * b * .47, -b * .09, b * .05); voll(c, '#4fae7c'); }); },
    fitness(c, b) {
      laden(c, 0, 0, b * .83, { text: 'BOS FITNESS', f: '#3f5f94', m: '#7fd0ff', innen(c, b, h) { kasten(c, -b * .43, -h * .5, b * .52, h * .38, 1); voll(c, '#dff2ff'); c.lineCap = 'round'; c.strokeStyle = '#1d3350'; c.lineWidth = b * .018; zug(c, [-b * .4, -h * .14], [-b * .24, -h * .17], [-b * .22, -h * .38]); c.stroke(); c.strokeStyle = '#d9574a'; c.lineWidth = b * .026; zug(c, [-b * .32, -h * .37], [-b * .325, -h * .27], [-b * .29, -h * .18]); c.stroke(); zug(c, [-b * .325, -h * .27], [-b * .37, -h * .21]); c.stroke(); zug(c, [-b * .32, -h * .35], [-b * .275, -h * .31]); c.stroke(); kreis(c, -b * .315, -h * .435, b * .023); voll(c, '#d9574a'); c.fillStyle = '#1d3350'; c.fillRect(-b * .15, -h * .3, b * .19, h * .025); [-.15, .02].forEach(q => { kasten(c, b * q, -h * .36, b * .025, h * .145, 2); c.fill(); }); c.fillRect(-b * .12, -h * .15, b * .13, h * .03); } });
      [-1, 1].forEach(s => { kasten(c, s * b * .47 - b * .025, -b * .16, b * .05, b * .16, 3); voll(c, '#243a5c'); }); },
    hotel(c, b) {
      const h = b * .62; kasten(c, -b * .4, -h * .84, b * .8, h * .84, 3); voll(c, lin(c, 0, -h, 0, 0, [0, '#c98a72'], [1, '#8a4f45'])); flaeche(c, '#f3e2d2', -b * .43, -h * .86, b * .86, h * .045); flaeche(c, '#12303a', -b * .24, -h * .99, b * .48, h * .13); c.fillStyle = '#ffd9a0'; c.font = `800 ${h * .092}px Bahnschrift, "Arial Narrow", system-ui`; c.textAlign = 'center'; c.fillText('HOTEL VIKTOR', 0, -h * .888);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { const x = -b * .355 + i * b * .108; kasten(c, x, -h * (.765 - r * .165), b * .062, h * .105, 1); voll(c, wirr(r * 7 + i + 2) > .35 ? '#fff0cf' : '#3d5a66'); flaeche(c, '#f3e2d2', x - b * .006, -h * (.655 - r * .165), b * .074, h * .014); }
      flaeche(c, '#f3e2d2', -b * .4, -h * .29, b * .8, h * .02); [-.3, .3].forEach(q => { kasten(c, b * q - b * .07, -h * .22, b * .14, h * .16, 2); voll(c, '#fff0cf'); }); kasten(c, -b * .07, -h * .22, b * .14, h * .22, 2); voll(c, '#fff0cf'); c.strokeStyle = '#12303a'; c.lineWidth = b * .01; zug(c, [0, -h * .22], [0, 0]); c.stroke(); c.fillStyle = '#d9574a'; zug(c, [-b * .13, -h * .21], [b * .13, -h * .21], [b * .1, -h * .3], [-b * .1, -h * .3]); c.fill(); flaeche(c, '#d9574a', -b * .05, -h * .02, b * .1, h * .02); },
  });
  function ziel(c, x, y, b, key, u = 1) {
    const h = b * .62; c.save(); c.translate(x, y); c.save(); c.globalAlpha = .2; c.filter = 'grayscale(1)'; ZIEL[key](c, b); c.restore(); if (u > 0) { c.save(); c.beginPath(); c.rect(-b / 2 - 2, -h * Math.min(1, u), b + 4, h * Math.min(1, u) + 2); c.clip(); ZIEL[key](c, b); c.restore(); }
    c.strokeStyle = u >= 1 ? F.apricot : 'rgba(200,240,230,.5)'; c.lineWidth = 2; c.strokeRect(-b / 2, -h, b, h); if (u > 0 && u < 1) flaeche(c, F.apricot, -b / 2, -h * u - 1, b, 2); c.restore();
  }

  /* ================= Dinge ================= */
  function ball(c, x, y, r, w = 0) { c.save(); c.translate(x, y); c.rotate(w); kreis(c, 0, 0, r); voll(c, '#f7fdfb'); c.save(); c.clip(); c.fillStyle = '#0d2f2a'; const f = (X, Y, q, a) => { c.beginPath(); for (let i = 0; i < 5; i++) c.lineTo(X + q * Math.cos(a + i * TAU / 5), Y + q * Math.sin(a + i * TAU / 5)); c.fill(); }; f(0, 0, r * .36, -Math.PI / 2); c.strokeStyle = '#0d2f2a'; c.lineWidth = r * .06; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; zug(c, [r * .36 * Math.cos(a), r * .36 * Math.sin(a)], [r * .68 * Math.cos(a), r * .68 * Math.sin(a)]); c.stroke(); f(r * .98 * Math.cos(a), r * .98 * Math.sin(a), r * .36, a + Math.PI); } c.fillStyle = rad(c, -r * .3, -r * .4, r * 1.5, [0, 'rgba(255,255,255,0)'], [.6, 'rgba(0,30,25,.1)'], [1, 'rgba(0,30,25,.6)']); c.fillRect(-r, -r, 2 * r, 2 * r); c.restore(); c.restore(); }
  function mikro(c, x, y, h) { const r = h * .17; c.save(); c.translate(x, y); c.strokeStyle = '#a9c9c2'; c.lineWidth = h * .035; zug(c, [0, 0], [0, -h * .5]); c.stroke(); c.beginPath(); c.arc(0, -h * .72, r * 1.35, .1, Math.PI - .1); c.stroke(); kasten(c, -r, -h, 2 * r, h * .46, r); voll(c, lin(c, -r, 0, r, 0, [0, '#f2fbf8'], [.5, '#a9c9c2'], [1, '#4b6f68'])); c.fillStyle = 'rgba(6,32,28,.55)'; for (let i = 0; i < 5; i++) c.fillRect(-r * .8, -h * .94 + i * h * .055, r * 1.6, h * .02); flaeche(c, F.apricot, -r, -h * .63, 2 * r, h * .035); c.restore(); }
  function bildschirm(c, x, y, b, t = 0) { const h = b * .56; c.save(); c.translate(x, y); flaeche(c, '#0a1d1a', -b * .05, -b * .14, b * .1, b * .14); kasten(c, -b * .2, -b * .03, b * .4, b * .03, 2); voll(c, '#0a1d1a'); kasten(c, -b / 2, -b * .12 - h, b, h, 5); voll(c, '#051412'); c.save(); kasten(c, -b * .475, -b * .1 - h, b * .95, h - b * .04, 3); c.clip(); c.fillStyle = lin(c, 0, -h - b * .1, 0, 0, [0, '#164f58'], [1, '#ff9a68']); c.fillRect(-b / 2, -b * .12 - h, b, h); c.fillStyle = '#0b2f33'; zug(c, [-b / 2, -b * .16], [-b * .3, -b * .4], [-b * .12, -b * .25], [b * .08, -b * .46], [b * .3, -b * .22], [b / 2, -b * .36], [b / 2, 0], [-b / 2, 0]); c.fill(); c.strokeStyle = F.licht; c.lineWidth = 2; kreis(c, b * .1, -b * .36, b * .05); c.stroke(); zug(c, [b * .02, -b * .36], [b * .18, -b * .36], [b * .1, -b * .36], [b * .1, -b * .44], [b * .1, -b * .28]); c.stroke(); flaeche(c, F.gruen, -b * .43, -b * .61, b * .24, b * .025); c.restore(); c.restore(); }
  const blattP = (c, x, y, b, h, w = 0, zeilen = 6) => { c.save(); c.translate(x, y); c.rotate(w); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 12; c.shadowOffsetY = 5; kasten(c, -b / 2, -h / 2, b, h, 2); voll(c, '#f2f8f6'); c.shadowColor = 'transparent'; c.strokeStyle = 'rgba(12,45,40,.42)'; c.lineWidth = Math.max(1.5, h * .022); for (let i = 0; i < zeilen; i++) { const Y = -h * .34 + i * h * .62 / zeilen; zug(c, [-b * .38, Y], [b * (.38 - .22 * wirr(i + b)), Y]); c.stroke(); } c.restore(); };
  const schein = (c, x, y, b, w = 0, f = '#6fbf9f') => { const h = b * .48; c.save(); c.translate(x, y); c.rotate(w); kasten(c, -b / 2, -h / 2, b, h, 2); voll(c, f); c.strokeStyle = 'rgba(4,35,30,.55)'; c.lineWidth = 1; c.stroke(); kreis(c, 0, 0, h * .3); voll(c, 'rgba(255,255,255,.45)'); c.fillStyle = 'rgba(4,35,30,.7)'; c.font = `800 ${h * .42}px system-ui`; c.textAlign = 'center'; c.fillText('€', 0, h * .15); c.restore(); };
  const sack = (c, x, y, b, f = '#d9e9e4') => { c.beginPath(); c.moveTo(x - b * .16, y - b * .8); c.bezierCurveTo(x - b * .75, y - b * .35, x - b * .6, y, x, y); c.bezierCurveTo(x + b * .6, y, x + b * .75, y - b * .35, x + b * .16, y - b * .8); c.lineTo(x + b * .24, y - b); c.lineTo(x - b * .24, y - b); c.closePath(); voll(c, lin(c, x - b / 2, 0, x + b / 2, 0, [0, f], [1, '#5f8d83'])); c.strokeStyle = F.apricot; c.lineWidth = b * .06; zug(c, [x - b * .2, y - b * .8], [x + b * .2, y - b * .8]); c.stroke(); c.fillStyle = '#0c3a33'; c.font = `800 ${b * .46}px system-ui`; c.textAlign = 'center'; c.fillText('€', x, y - b * .2); };

  /* ================= Karten ================= */
  const nacht = (c, W, H) => { nachthimmel(c, W, H); raenge(c, W, H * .3, H * .8, 14, 5); }, morgen = (c, W, H) => { c.fillStyle = lin(c, 0, 0, 0, H, [0, '#a9c4c4'], [1, '#3b626b']); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, W * .85, 0, W * .6, [0, 'rgba(255,208,160,.75)'], [1, 'rgba(255,208,160,0)']); c.fillRect(0, 0, W, H); }, tag = (c, W, H) => { c.fillStyle = lin(c, 0, 0, 0, H, [0, '#3f9298'], [.8, '#8fd0c4'], [1, '#d9ecd9']); c.fillRect(0, 0, W, H); flaeche(c, '#1b4a4b', 0, H - 16, W, 16); };
  const KARTEN = {
    /* Koffer voller Geld vor der Arena, daneben der Vertrag */
    handgeld(c, W, H) { nacht(c, W, H); const [X, Y] = mast(c, W * .9, H - 14, H * .8); kegel(c, X, Y, W * .4, H, 70, .22); flaeche(c, '#051b18', 0, H - 22, W, 22); const x = W * .44, y = H - 14, b = W * .4; c.save(); c.translate(x, y - b * .3); kasten(c, -b / 2, -b * .42, b, b * .4, 5); voll(c, '#7a3f2a'); kasten(c, -b * .45, -b * .38, b * .9, b * .34, 3); voll(c, '#2b1712'); c.restore(); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) schein(c, x - b * .34 + i * b * .225, y - b * .36 + j * 9, b * .24, (wirr(i + j * 4) - .5) * .2, j ? '#8ad4b4' : '#6fbf9f'); kasten(c, x - b / 2, y - b * .3, b, b * .3, 5); voll(c, lin(c, 0, y - b * .3, 0, y, [0, '#b3643f'], [1, '#6a3320'])); flaeche(c, '#ffd9a0', x - b * .3, y - b * .24, b * .07, b * .07); flaeche(c, '#ffd9a0', x + b * .23, y - b * .24, b * .07, b * .07); blattP(c, W * .15, H * .55, 54, 74, -.14); },
    /* zwei Verträge nebeneinander */
    vertraege(c, W, H) { nacht(c, W, H); [mast(c, W * .07, H, H * .8), mast(c, W * .93, H, H * .8)].forEach(([X, Y]) => kegel(c, X, Y, W / 2, H, 90, .18)); blattP(c, W * .34, H * .52, 84, 112, -.09); blattP(c, W * .66, H * .52, 84, 112, .09); ['A', 'B'].forEach((q, i) => { kreis(c, W * (.34 + .32 * i), H * .78, 15); voll(c, i ? '#ff7d8f' : '#ffb067'); c.fillStyle = F.tinte; c.font = '800 18px Bahnschrift, system-ui'; c.textAlign = 'center'; c.fillText(q, W * (.34 + .32 * i), H * .78 + 6); }); },
    /* jedes Jahr ein Sack mehr */
    laeuft(c, W, H) { morgen(c, W, H); flaeche(c, '#24474f', 0, H - 16, W, 16); for (let i = 0; i < 6; i++) sack(c, W * (.1 + .16 * i), H - 12, 22 + 11 * i); },
    /* Liegestuhl auf der leeren Tribüne */
    rente34(c, W, H) { morgen(c, W, H); for (let r = 0; r < 3; r++) for (let i = -1; i < 12; i++) sitz(c, i * 38 + (r % 2) * 18, 62 + r * 42, 30, '#3f8f8a'); c.fillStyle = 'rgba(20,50,58,.35)'; c.fillRect(0, 0, W, H); const x = W * .5, y = H - 14; c.strokeStyle = '#6a3a22'; c.lineWidth = 6; c.lineCap = 'round'; zug(c, [x - 62, y], [x + 34, y - 74]); c.stroke(); zug(c, [x + 46, y], [x - 34, y - 48]); c.stroke(); c.strokeStyle = '#ffb067'; c.lineWidth = 11; c.beginPath(); c.moveTo(x - 56, y - 34); c.quadraticCurveTo(x - 6, y - 20, x + 46, y - 92); c.stroke(); c.strokeStyle = '#f4fbf8'; c.lineWidth = 3; c.stroke(); kreis(c, W * .86, 34, 17); voll(c, '#ffe2b8'); },
    /* Sanduhr mit Münzen */
    reichen(c, W, H) { morgen(c, W, H); flaeche(c, '#24474f', 0, H - 16, W, 16); const x = W / 2, y = H - 14, h = H - 34, b = 48; c.fillStyle = 'rgba(235,255,250,.35)'; c.beginPath(); c.moveTo(x - b, y - h); c.lineTo(x + b, y - h); c.bezierCurveTo(x + b, y - h * .62, x + 5, y - h * .58, x + 5, y - h / 2); c.bezierCurveTo(x + 5, y - h * .42, x + b, y - h * .38, x + b, y); c.lineTo(x - b, y); c.bezierCurveTo(x - b, y - h * .38, x - 5, y - h * .42, x - 5, y - h / 2); c.bezierCurveTo(x - 5, y - h * .58, x - b, y - h * .62, x - b, y - h); c.closePath(); c.fill(); c.save(); c.clip(); c.fillStyle = F.apricot; zug(c, [x - b, y - h * .78], [x + b, y - h * .74], [x + b, y - h * .5], [x - b, y - h * .5]); c.fill(); zug(c, [x, y - h * .3], [x + b * 1.2, y], [x - b * 1.2, y]); c.fill(); c.fillRect(x - 1.5, y - h * .5, 3, h * .4); c.restore(); [y - h - 6, y - 2].forEach(Y => { kasten(c, x - b - 10, Y, 2 * b + 20, 9, 4); voll(c, '#6a3a22'); }); [[-.3, 60], [.3, 42]].forEach(([q, r]) => sack(c, x + W * q, y, r)); },
    /* Band vor der Ladentür */
    eroeffnung(c, W, H) { tag(c, W, H); laden(c, W / 2, H - 14, H * 1.12); c.strokeStyle = F.rot; c.lineWidth = 9; c.beginPath(); c.moveTo(W * .12, H - 46); c.quadraticCurveTo(W / 2, H - 28, W * .88, H - 46); c.stroke(); [-1, 1].forEach(s => { c.beginPath(); c.ellipse(W / 2 + s * 15, H - 42, 16, 8, s * .5, 0, TAU); voll(c, F.rot); }); kreis(c, W / 2, H - 38, 7); voll(c, '#c9485c'); },
    /* Tilgungsplan mit Flecken und Tasse */
    kaffee(c, W, H) { c.fillStyle = lin(c, 0, 0, W, H, [0, '#2d6a68'], [1, '#143c3e']); c.fillRect(0, 0, W, H); c.save(); c.translate(W * .42, H * .54); c.rotate(-.06); kasten(c, -100, -66, 200, 132, 3); voll(c, '#f4faf7'); c.fillStyle = '#1c6a60'; c.fillRect(-100, -66, 200, 20); c.strokeStyle = 'rgba(12,45,40,.3)'; c.lineWidth = 1; for (let i = 1; i < 6; i++) { zug(c, [-100, -46 + i * 19], [100, -46 + i * 19]); c.stroke(); } for (let i = 1; i < 5; i++) { zug(c, [-100 + i * 40, -66], [-100 + i * 40, 66]); c.stroke(); } c.fillStyle = 'rgba(12,45,40,.6)'; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) c.fillRect(-93 + i * 40, -40 + j * 19, 18 + 9 * wirr(i * 5 + j), 5); c.fillStyle = 'rgba(112,62,28,.82)'; [[14, -4, 24], [34, 8, 15], [-46, 26, 17], [58, 36, 9], [-22, 40, 6]].forEach(([x, y, r]) => { kreis(c, x, y, r); c.fill(); }); c.restore(); const x = W * .84, y = H * .5; kreis(c, x, y, 40); voll(c, '#dcebe6'); kreis(c, x, y, 27); voll(c, '#fff'); kreis(c, x, y, 22); voll(c, '#5a3018'); c.strokeStyle = '#fff'; c.lineWidth = 7; c.beginPath(); c.arc(x + 32, y, 10, -1.3, 1.3); c.stroke(); },
    /* Kalender mit rotem Kreis, dahinter der Laden */
    verlaengerung(c, W, H) { tag(c, W, H); c.save(); c.globalAlpha = .55; laden(c, W * .76, H - 14, H * .9, { text: 'HOTEL', f: '#2b5f86' }); c.restore(); c.save(); c.translate(W * .33, H * .54); c.rotate(-.05); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 12; kasten(c, -66, -60, 132, 120, 6); voll(c, '#f7fcfa'); c.shadowColor = 'transparent'; kasten(c, -66, -60, 132, 28, 6); voll(c, F.rot); c.fillStyle = 'rgba(12,45,40,.45)'; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) c.fillRect(-55 + i * 20, -21 + j * 20, 11, 9); c.strokeStyle = '#d43a52'; c.lineWidth = 4; c.beginPath(); c.ellipse(29, 24, 17, 14, -.2, 0, TAU); c.stroke(); c.restore(); },
    /* Sonne und Regen über demselben Laden */
    jahre(c, W, H) { tag(c, W, H); c.fillStyle = lin(c, W * .46, 0, W * .58, 0, [0, 'rgba(18,44,54,0)'], [1, 'rgba(18,44,54,.72)']); c.fillRect(W * .46, 0, W, H); kreis(c, W * .16, 40, 22); voll(c, '#ffe08a'); c.fillStyle = '#89a5a8'; [[.78, 36, 22], [.86, 32, 27], [.93, 38, 20]].forEach(([q, y, r]) => { kreis(c, W * q, y, r); c.fill(); }); laden(c, W / 2, H - 14, H * .98, { text: 'FITNESS', f: '#3c5a8a' }); c.strokeStyle = 'rgba(210,235,240,.65)'; c.lineWidth = 1.6; for (let i = 0; i < 26; i++) { const X = W * (.68 + .32 * wirr(i)), Y = 52 + (H - 70) * wirr(i + 40); zug(c, [X, Y], [X - 4, Y + 11]); c.stroke(); } },
  };
  const karte = key => (c, W, H) => { c.save(); KARTEN[key](c, W, H); c.restore(); };
  /* Auswahlkarten: Ding des Berufs im Flutlicht */
  function auftritt(c, W, H, key) {
    c.save(); nacht(c, W, H); const [X, Y] = mast(c, W * .1, H, H * .86), [X2, Y2] = mast(c, W * .9, H, H * .86); kegel(c, X, Y, W * .55, H, 80, .26); kegel(c, X2, Y2, W * .45, H, 80, .26); flaeche(c, key === 'leni' ? '#1d6b4b' : '#051b18', 0, H - 24, W, 24); flaeche(c, 'rgba(200,255,243,.5)', 0, H - 24, W, 1.5);
    if (key === 'mika') { bildschirm(c, W / 2, H - 16, H * .98); kasten(c, W / 2 - 58, H - 15, 92, 9, 3); voll(c, '#12463f'); for (let i = 0; i < 11; i++) flaeche(c, ['#ff7d8f', '#ffb067', '#7ee08a', '#9ff0de'][i % 4], W / 2 - 54 + i * 8, H - 13, 5, 4); kasten(c, W / 2 + 44, H - 16, 13, 10, 5); voll(c, '#e4fff7'); }
    else if (key === 'dario') { mikro(c, W / 2, H - 10, H * .82); c.strokeStyle = '#ffcf7a'; c.lineWidth = 5; c.setLineDash([.1, 7]); c.lineCap = 'round'; c.beginPath(); c.moveTo(W / 2 - 30, H * .44); c.quadraticCurveTo(W / 2 - 46, H * .82, W / 2 + 2, H * .84); c.quadraticCurveTo(W / 2 + 48, H * .82, W / 2 + 30, H * .44); c.stroke(); c.setLineDash([]); kreis(c, W / 2 + 2, H * .86, 11); voll(c, '#ffcf7a'); c.fillStyle = '#7a4a10'; c.font = '800 14px system-ui'; c.textAlign = 'center'; c.fillText('D', W / 2 + 2, H * .86 + 5); }
    else { c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 4; c.strokeRect(W * .24, H * .24, W * .52, H * .62); c.lineWidth = 1; c.globalAlpha = .35; for (let i = 1; i < 14; i++) { zug(c, [W * (.24 + i * .0371), H * .24], [W * (.24 + i * .0371), H * .86]); c.stroke(); } for (let i = 1; i < 8; i++) { zug(c, [W * .24, H * (.24 + i * .0775)], [W * .76, H * (.24 + i * .0775)]); c.stroke(); } c.globalAlpha = 1; c.fillStyle = 'rgba(0,20,16,.4)'; c.beginPath(); c.ellipse(W / 2, H - 13, 42, 7, 0, 0, TAU); c.fill(); ball(c, W / 2, H - 50, 38, .3); }
    c.restore();
  }

  /* Auswahlkarten der Stufe 2: Ding des Berufs im Morgenlicht */
  function morgenbild(c, W, H, key) {
    c.save(); morgen(c, W, H); for (let r = 0; r < 2; r++) for (let i = -1; i * 34 < W; i++) sitz(c, i * 34 + (r % 2) * 16, 30 + r * 30, 25, '#5d9a98'); c.fillStyle = 'rgba(190,215,216,.35)'; c.fillRect(0, 0, W, H); flaeche(c, '#24474f', 0, H - 18, W, 18); const x = W / 2, y = H - 18;
    if (key === 'mila') { /* Stufenbarren mit Medaille */
      c.lineCap = 'round'; c.strokeStyle = '#16343c'; c.lineWidth = 6; [[-92, .5], [-34, .5], [26, .82], [92, .82]].forEach(([d, h]) => { zug(c, [x + d, y], [x + d, y - H * h]); c.stroke(); }); c.strokeStyle = '#ffe6c8'; c.lineWidth = 7; zug(c, [x - 98, y - H * .5], [x - 28, y - H * .5]); c.stroke(); zug(c, [x + 20, y - H * .82], [x + 98, y - H * .82]); c.stroke();
      c.strokeStyle = '#d9574a'; c.lineWidth = 7; zug(c, [x + 48, y - H * .82], [x + 60, y - H * .42], [x + 72, y - H * .82]); c.stroke(); kreis(c, x + 60, y - H * .34, 17); voll(c, '#ffcf7a'); kreis(c, x + 60, y - H * .34, 12); voll(c, '#f0b04a'); c.fillStyle = '#5a3410'; c.font = '800 16px system-ui'; c.textAlign = 'center'; c.fillText('1', x + 60, y - H * .34 + 6); kasten(c, x - 112, y - 9, 224, 9, 3); voll(c, '#2f7f86'); }
    else if (key === 'rudi') { /* Mikrofon, Herzen und Rose */
      const herz = (X, Y, r, f) => { c.beginPath(); c.moveTo(X, Y + r); c.bezierCurveTo(X - r * 1.9, Y - r * .3, X - r * .9, Y - r * 1.5, X, Y - r * .45); c.bezierCurveTo(X + r * .9, Y - r * 1.5, X + r * 1.9, Y - r * .3, X, Y + r); voll(c, f); };
      [[-92, .62, 15], [-58, .36, 10], [62, .42, 12], [98, .66, 17], [-116, .3, 8], [118, .28, 9]].forEach(([d, h, r], i) => herz(x + d, H * h, r, i % 2 ? '#ff9d92' : '#e2556a')); mikro(c, x, y + 4, H * .84); c.strokeStyle = '#2f7a52'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 46, y - 4); c.quadraticCurveTo(x - 8, y - 16, x + 34, y - 8); c.stroke(); kreis(c, x + 42, y - 9, 10); voll(c, '#d43a52'); c.strokeStyle = '#8f1f35'; c.lineWidth = 1.6; c.beginPath(); c.arc(x + 42, y - 9, 5.5, 0, 4.6); c.stroke(); }
    else { /* Handschuhe vor dem Tornetz */
      c.strokeStyle = '#f7fbfa'; c.lineWidth = 5; c.strokeRect(x - 110, H * .16, 220, y - H * .16 + 3); c.lineWidth = 1; c.globalAlpha = .5; for (let i = 1; i < 18; i++) { zug(c, [x - 110 + i * 12.2, H * .16], [x - 110 + i * 12.2, y]); c.stroke(); } for (let i = 1; i < 9; i++) { const Y = H * .16 + i * (y - H * .16) / 9; zug(c, [x - 110, Y], [x + 110, Y]); c.stroke(); } c.globalAlpha = 1;
      const hs = s => { c.save(); c.translate(x + s * 40, y - 4); c.scale(s * H / 150, H / 150); c.rotate(.1); c.fillStyle = '#e2664a'; [[-23, 40, 0], [-11, 48, 0], [1, 47, 0], [13, 39, 0]].forEach(([X, h]) => { kasten(c, X, -46 - h, 11, h + 12, 5.5); c.fill(); }); c.save(); c.translate(-24, -34); c.rotate(-.65); kasten(c, -6, -32, 12, 38, 6); c.fill(); c.restore(); kasten(c, -25, -58, 50, 42, 10); c.fill(); kasten(c, -17, -51, 34, 26, 7); voll(c, '#f7fbfa'); kasten(c, -23, -18, 46, 16, 4); voll(c, '#16343c'); c.restore(); }; hs(-1); hs(1); }
    c.restore();
  }
  /* Kulisse während der Kapitel der Stufe 2 */
  const SPRUCH2 = 'DANKE FÜR DIE SCHÖNE ZEIT   +++   JEDES JAHR EIN BISSCHEN   +++   BITTE DIE SITZE HOCHKLAPPEN   +++   ';
  function tribuene(c, W, H, t) { abpfiff(c, W, H, t); bande(c, 0, H - 18, W, 18, SPRUCH2, t); }

  /* Auswahlkarten der Stufe 3: der Laden bei Tag */
  function geschaeft(c, W, H, key) { c.save(); tag(c, W, H); c.fillStyle = 'rgba(255,255,255,.5)'; [[.1, 34, 16], [.16, 28, 21], [.22, 35, 14], [.82, 44, 14], [.88, 37, 20], [.94, 45, 13]].forEach(([q, y, r]) => { kreis(c, W * q, y, r); c.fill(); }); c.save(); c.translate(W / 2, H - 14); ZIEL[key](c, (H - 24) / .64); c.restore(); c.restore(); }
  /* Kulisse während der Kapitel der Stufe 3: die Ladenstraße am frühen Abend. Dunkel und ruhig, nur Fenster, Laternen und die Lichterkette leuchten. */
  const HAUS = [['#3d6474', '#2a4b5a'], ['#6b5560', '#4b3c49'], ['#4c6f6c', '#334f50'], ['#7a6555', '#55473f'], ['#465a7a', '#303f59'], ['#5f7470', '#435552']], MARKISE = ['#c9785a', '#4f9a94', '#c99a55', '#7f6f9f'];
  function fenster(c, x, y, b, h, an) {
    flaeche(c, 'rgba(226,236,232,.3)', x - 2.5, y - 2.5, b + 5, h + 5); flaeche(c, an ? lin(c, 0, y, 0, y + h, [0, '#ffd996'], [1, '#e79b56']) : lin(c, 0, y, b * .4, y + h, [0, '#4f7a8c'], [1, '#1c3644']), x, y, b, h);
    flaeche(c, an ? 'rgba(96,52,28,.6)' : 'rgba(226,236,232,.28)', x + b / 2 - .8, y, 1.6, h); flaeche(c, an ? 'rgba(96,52,28,.6)' : 'rgba(226,236,232,.28)', x, y + h * .34, b, 1.6); flaeche(c, 'rgba(232,240,236,.42)', x - 4, y + h + 2.5, b + 8, 3);
  }
  /* ein Stadthaus mit Laden im Erdgeschoss: X linke Kante, G Boden, b Breite, h Höhe bis zur Traufe */
  function haus(c, X, G, b, h, i) {
    const [oben, unten] = HAUS[i % HAUS.length], eg = 92, dach = i % 3, m = MARKISE[i % MARKISE.length], n = Math.max(2, Math.round((b - 24) / 44)), s = (b - 20) / n, y0 = G - h;
    c.fillStyle = lin(c, 0, y0 - 50, 0, y0, [0, '#20333f'], [1, '#2f4754']); c.beginPath();
    if (dach === 0) { c.moveTo(X, y0); c.lineTo(X + b / 2, y0 - 56); c.lineTo(X + b, y0); } else if (dach === 1) { c.moveTo(X, y0); c.lineTo(X + 14, y0 - 40); c.lineTo(X + b - 14, y0 - 40); c.lineTo(X + b, y0); } else { [[0, 0], [0, -14], [.18, -14], [.18, -28], [.34, -28], [.34, -44], [.66, -44], [.66, -28], [.82, -28], [.82, -14], [1, -14], [1, 0]].forEach(([q, d], z) => z ? c.lineTo(X + q * b, y0 + d) : c.moveTo(X, y0)); }
    c.closePath(); if (dach !== 1) c.fillStyle = oben; c.fill(); flaeche(c, lin(c, 0, y0, 0, G, [0, oben], [1, unten]), X, y0, b, h);
    if (dach === 1) [.3, .7].forEach(q => fenster(c, X + b * q - 8, y0 - 30, 16, 20, wirr(i * 5 + q * 10) > .6)); else { kreis(c, X + b / 2, y0 - 22, 8); voll(c, 'rgba(226,236,232,.3)'); kreis(c, X + b / 2, y0 - 22, 5.5); voll(c, wirr(i + 40) > .5 ? '#f0b66c' : '#1f3b49'); }
    flaeche(c, 'rgba(232,240,236,.34)', X - 3, y0 - 2, b + 6, 5); flaeche(c, 'rgba(0,0,0,.16)', X, y0 + 3, b, 5); flaeche(c, lin(c, X, 0, X + b, 0, [0, 'rgba(255,255,255,.06)'], [.5, 'rgba(255,255,255,0)'], [1, 'rgba(0,0,0,.2)']), X, y0, b, h);
    for (let v = 0; y0 + 24 + v * 66 + 42 < G - eg - 8; v++) for (let u = 0; u < n; u++) fenster(c, X + 10 + u * s + (s - 22) / 2, y0 + 24 + v * 66, 22, 38, wirr(i * 37 + u * 11 + v * 5) > .68);
    /* Laden: Gesims, Schild, Schaufenster, Tür, Markise */
    flaeche(c, '#152a34', X + 5, G - eg, b - 10, eg); flaeche(c, 'rgba(232,240,236,.36)', X, G - eg - 4, b, 4); const l = X + 13, sb = b - 60, tuer = X + b - 39;
    flaeche(c, lin(c, 0, G - 62, 0, G - 10, [0, '#ffe0a6'], [1, '#d98a4c']), l, G - 62, sb, 50); flaeche(c, 'rgba(70,36,20,.5)', l + sb / 2 - 1, G - 62, 2, 50); c.fillStyle = 'rgba(92,48,26,.55)'; for (let q = 0; q * 17 < sb - 18; q++) { const hh = 9 + 17 * wirr(i * 9 + q); kasten(c, l + 6 + q * 17, G - 12 - hh, 10, hh, 3); c.fill(); }
    flaeche(c, '#e9b06d', tuer, G - 62, 26, 62); flaeche(c, '#22404c', tuer + 3, G - 22, 20, 22); kreis(c, tuer + 21, G - 30, 1.6); voll(c, '#22404c');
    const k = Math.round((b - 14) / 14), w = (b - 14) / k; for (let q = 0; q < k; q++) { c.fillStyle = q % 2 ? '#e4dccb' : m; const x = X + 7 + q * w; c.beginPath(); c.moveTo(x + (q < k / 2 ? 2 : -2), G - 80); c.lineTo(x + w, G - 80); c.lineTo(x + w, G - 62); c.arc(x + w / 2, G - 62, w / 2, 0, Math.PI); c.closePath(); c.fill(); } flaeche(c, 'rgba(0,0,0,.18)', X + 7, G - 66, b - 14, 4);
  }
  function baum(c, x, G, r) { c.strokeStyle = '#2b2a28'; c.lineWidth = 5; zug(c, [x, G], [x, G - r * 1.7]); c.stroke(); [[0, 2.35, 1], [-.62, 1.95, .72], [.62, 2, .74], [.1, 2.9, .7]].forEach(([X, Y, q]) => { kreis(c, x + X * r, G - Y * r, q * r); voll(c, rad(c, x + (X - .25) * r, G - (Y + .3) * r, q * r * 1.3, [0, '#5f8f74'], [1, '#274d47'])); }); }
  /* Laternen stehen in gleichen Abständen, zwischen ihnen hängt die Lichterkette */
  const laternen = W => { const n = Math.max(3, Math.round(W / 330)); return Array.from({ length: n + 1 }, (_, i) => W * i / n + (i ? i === n ? -20 : 0 : 20)); };
  function haeuserzeile(c, W, G, hoch) { for (let i = 0, X = -36; X < W; i++) { const b = 136 + 44 * wirr(i + 4); haus(c, X, G, b, hoch * (.72 + .28 * wirr(i + 9)), i); X += b + (i % 4 === 2 ? 58 : 1); if (i % 4 === 2) baum(c, X - 30, G, 25); } }
  function strassenbild(c, W, H, hoch, schleier) {
    const G = H - 58; c.fillStyle = lin(c, 0, 0, 0, G, [0, '#16394f'], [.45, '#3f7488'], [.8, '#c08f7c'], [1, '#e2ab7e']); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, W * .7, G * .82, W * .5, [0, 'rgba(255,206,150,.5)'], [1, 'rgba(255,206,150,0)']); c.fillRect(0, 0, W, H);
    /* Stadt im Dunst, zwei Ebenen, hinten mit Kirchturm */
    [['rgba(64,104,124,.55)', .3, 74, 3], ['rgba(40,76,96,.7)', .12, 98, 50]].forEach(([f, q, br, z], e) => { c.fillStyle = f; for (let i = 0, X = -20; X < W; i++) { const b = br * (.6 + .8 * wirr(i + z)), h = hoch * (.92 + q + .22 * wirr(i + z + 7)); c.fillRect(X, G - h, b + 1, h); if (i % 3 === e) { zug(c, [X, G - h], [X + b / 2, G - h - 22], [X + b, G - h]); c.fill(); } X += b; } if (!e) { const X = W * .23, h = hoch * 1.5; c.fillRect(X, G - h, 30, h); zug(c, [X - 4, G - h], [X + 15, G - h - 78], [X + 34, G - h]); c.fill(); } });
    c.fillStyle = lin(c, 0, G - hoch * 1.3, 0, G - hoch * .5, [0, 'rgba(226,178,144,0)'], [1, 'rgba(226,178,144,.3)']); c.fillRect(0, 0, W, G); haeuserzeile(c, W, G, hoch);
    /* Gehweg und Pflaster mit dem Licht aus den Läden */
    flaeche(c, lin(c, 0, G, 0, G + 16, [0, '#9a9288'], [1, '#6d6f70']), 0, G, W, 16); flaeche(c, lin(c, 0, G + 16, 0, H, [0, '#33454e'], [1, '#1b2a33']), 0, G + 16, W, H - G); flaeche(c, 'rgba(236,240,236,.35)', 0, G + 15, W, 2);
    laternen(W).forEach(x => { c.strokeStyle = '#13232c'; c.lineWidth = 4; zug(c, [x, G + 10], [x, G - 128]); c.stroke(); flaeche(c, '#13232c', x - 5, G - 4, 10, 14); kasten(c, x - 8, G - 146, 16, 20, 4); voll(c, '#ffe6b4'); flaeche(c, '#13232c', x - 10, G - 149, 20, 4); c.fillStyle = rad(c, x, G + 26, 90, [0, 'rgba(255,200,130,.22)'], [1, 'rgba(255,200,130,0)']); c.fillRect(x - 90, G + 4, 180, 54); });
    /* Schleier: Der Hintergrund bleibt hinter den Karten zurück */
    c.fillStyle = `rgba(8,30,42,${schleier})`; c.fillRect(0, 0, W, H); c.fillStyle = lin(c, 0, 0, 0, 90, [0, 'rgba(5,24,32,.75)'], [1, 'rgba(5,24,32,0)']); c.fillRect(0, 0, W, 90);
    laternen(W).forEach(x => { c.fillStyle = rad(c, x, G - 136, 70, [0, 'rgba(255,214,150,.4)'], [1, 'rgba(255,214,150,0)']); c.fillRect(x - 70, G - 206, 140, 140); });
  }
  /* Startseite: dieselbe Straße, in der Lücke unter den Karten (y, h) der eigene Laden */
  const strasseFest = speicher((c, W, H, y, h) => { strassenbild(c, W, H, Math.min(430, (H - 58) * .62), .3); if (H - y - h > 150) laden(c, W * .5, H - 46, 190, { text: 'NEU ERÖFFNET' }); });
  function strasse(c, W, H, t, { y, h }) { strasseFest(c, W, H, Math.round(y), Math.round(h)); lichterkette(c, W, H, t); }
  const eckeFest = speicher((c, W, H) => strassenbild(c, W, H, Math.min(430, (H - 58) * .56), .42));
  function lichterkette(c, W, H, t) {
    const L = laternen(W), y = H - 58 - 126; L.slice(1).forEach((b, i) => { const a = L[i], P = q => [a + (b - a) * q, y + 4 * 30 * q * (1 - q)]; c.strokeStyle = 'rgba(12,26,34,.8)'; c.lineWidth = 1.4; zug(c, ...Array.from({ length: 21 }, (_, j) => P(j / 20))); c.stroke();
      for (let j = 1; j < 12; j++) { const [x, Y] = P(j / 12), h = .62 + .2 * Math.sin(t * .8 + 2.1 * j + i); c.fillStyle = `rgba(255,206,130,${.2 * h})`; kreis(c, x, Y + 5, 8); c.fill(); c.fillStyle = `rgba(255,226,170,${h})`; kreis(c, x, Y + 5, 2.6); c.fill(); } });
  }
  const SPRUCH3 = 'HEUTE KEINE AUTOGRAMME   +++   ERST DIE ZINSEN, DANN DIE TILGUNG   +++   NEU ERÖFFNET   +++   ';
  function ecke(c, W, H, t) { eckeFest(c, W, H); lichterkette(c, W, H, t); bande(c, 0, H - 18, W, 18, SPRUCH3, t); }

  /* ================= Leute ================= */
  const LEUTE = {
    beraterin: { haut: '#d9a57c', haar: '#e6e2dc', kleid: '#0f5f58', weich: true, alt: true, frisur: 'bob', tracht: 'blazer', schmuck: 'ohrringe', augen: '#4d6f66' },
    bank: { haut: '#efc6a2', haar: '#6b4a32', kleid: '#2f4c63', gesicht: 'rund', frisur: 'scheitel', brille: true, tracht: 'anzug', krawatte: '#c9584a' },
    verhandler: { haut: '#f2d3b8', haar: '#2a1d18', kleid: '#3a3f46', gesicht: 'kantig', frisur: 'scheitel', bart: 'voll', tracht: 'anzug', krawatte: '#d9a23a' },
    mika: { haut: '#f0cba8', haar: '#d9793a', kleid: '#e0576b', frisur: 'kurz', kopf: 'funk', tracht: 'pulli', augen: '#4f8f7a' },
    dario: { haut: '#8a5a3c', haar: '#17100d', kleid: '#d9a23a', gesicht: 'kantig', frisur: 'locken', bart: 'stoppeln', tracht: 'hemd' },
    leni: { haut: '#e8b88f', haar: '#8a5a30', kleid: '#2f8f7a', weich: true, frisur: 'zopf', tracht: 'uniform', besatz: '#f2fbf8', augen: '#5a7f9a' },
    ralle: { haut: '#e3a881', haar: '#4a3426', kleid: '#c9652e', gesicht: 'rund', alt: true, frisur: 'kranz', bart: 'schnurr', tracht: 'hemd' },
    praktikantin: { haut: '#6f452e', haar: '#1a1210', kleid: '#e6b04a', weich: true, frisur: 'locken', brille: '#e8503f', tracht: 'bluse' },
    mutter: { haut: '#ddab84', haar: '#7a3f2c', kleid: '#6f5a94', weich: true, alt: true, frisur: 'welle', tracht: 'bluse', schmuck: 'perlen' },
    mila: { haut: '#f0c9a6', haar: '#5a3422', kleid: '#c2445a', weich: true, frisur: 'dutt', tracht: 'uniform', besatz: '#ffe6c8', augen: '#4f7f6a' },
    rudi: { haut: '#e8b48c', haar: '#d8b36a', kleid: '#2f7f86', alt: true, frisur: 'scheitel', tracht: 'blazer', augen: '#4a7fa8' },
    henk: { haut: '#a8714a', haar: '#241812', kleid: '#e2664a', gesicht: 'kantig', frisur: 'kurz', bart: 'stoppeln', tracht: 'uniform', besatz: '#f7fbfa' },
    juna: { haut: '#c98f68', haar: '#2f7f86', kleid: '#ff9a7a', weich: true, frisur: 'bob', tracht: 'latz', schmuck: 'ohrringe', augen: '#3f6b55' },
    bo: { haut: '#6b4530', haar: '#15100d', kleid: '#3f5f94', gesicht: 'kantig', frisur: 'kurz', bart: 'voll', tracht: 'pulli' },
    viktor: { haut: '#e6b795', haar: '#a7a39c', kleid: '#2b2f3a', gesicht: 'kantig', alt: true, frisur: 'lang', bart: 'stoppeln', tracht: 'blazer', augen: '#4f7f94' },
  };
  return { FARBEN: F, LEUTE, ecke, geschaeft, zimmer, tribuene, morgenbild, anpfiff, abpfiff, strasse, bande, karte, auftritt, ziel, led };
})();
