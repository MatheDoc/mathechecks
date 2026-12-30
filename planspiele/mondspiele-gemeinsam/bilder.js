'use strict';
/* Alles Gezeichnete der „Mondspiele“: Personen, Nova im Anzug, Stiefel, Buggys, Korb, Roboter, Kulissen beider Stufen, Startseite und Kartenbilder. Braucht kapitel.js. */
const Mond = (() => {
  const TAU = 2 * Math.PI, { wirr } = Kapitel, zw = (i, a, b) => a + (b - a) * wirr(i);
  const LEUTE = {
    nova: { haut: '#8d5a3b', haar: '#2b1712', kleid: '#e8573f', weich: true, gesicht: 'oval', frisur: 'dutt', tracht: 'uniform', besatz: '#ffcf5c' },
    kasimir: { haut: '#e9bd98', haar: '#8d8f96', kleid: '#2f6f8f', alt: true, gesicht: 'kantig', frisur: 'seiten', kopf: 'kappe', deck: '#ffcf5c', bart: 'schnurr', tracht: 'pulli', augen: '#4a7391' },
    lindqvist: { haut: '#f0cdb2', haar: '#d9b26a', kleid: '#e9eef4', weich: true, gesicht: 'oval', frisur: 'bob', tracht: 'blazer', brille: true, augen: '#3f7a6a' },
    rudi: { haut: '#d99b74', haar: '#4a2c1a', kleid: '#8a4fc4', gesicht: 'rund', frisur: 'locken', kopf: 'funk', tracht: 'hemd' },
    juno: { haut: '#c68a5e', haar: '#1d1a2b', kleid: '#2fa39a', gesicht: 'kantig', frisur: 'zopf', tracht: 'uniform', besatz: '#7fe3f2' },
  };
  const lin = (c, x0, y0, x1, y1, ...st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; };
  const schein = (c, x, y, r, f, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, f); g.addColorStop(1, f + '00'); c.save(); c.globalAlpha *= a; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); };
  const kreis = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }, oval = (c, x, y, a, b, f, w = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, w, 0, TAU); c.fill(); };
  const form = (c, d, f, rand, b = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (rand) { c.strokeStyle = rand; c.lineWidth = b; c.lineJoin = c.lineCap = 'round'; c.stroke(p); } };
  const kasten = (c, x, y, b, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, b, h, r); c.fill(); };
  const bei = (c, x, y, g, w, male) => { c.save(); c.translate(x, y); c.rotate(w || 0); c.scale(g, g); male(); c.restore(); };

  /* ================= Himmel und Boden ================= */
  const sterne = (c, W, H, n, t = 0) => { for (let i = 0; i < n; i++) kreis(c, W * wirr(i + 3), H * wirr(i + 211), zw(i, .5, 1.6), `rgba(255,255,255,${(.35 + .4 * wirr(i + 77) + .2 * Math.sin(t * zw(i, .4, 1.6) + i)).toFixed(2)})`); };
  const erde = (c, x, y, r) => { schein(c, x, y, r * 2.1, '#6fb6ff', .4); c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); c.fillStyle = lin(c, x - r, y - r, x + r, y + r, [0, '#a4dcff'], [.45, '#2f7fd0'], [1, '#0c2a63']); c.fillRect(x - r, y - r, 2 * r, 2 * r);
    c.translate(x, y); c.scale(r / 50, r / 50); form(c, 'M-38 -22Q-24 -40 -6 -32Q2 -20 -10 -14Q-16 0 -26 -4Q-40 -8 -38 -22ZM-12 8Q2 2 8 14Q6 32 -4 40Q-14 26 -12 8ZM18 -30Q36 -30 44 -12Q40 6 28 2Q14 -12 18 -30Z', '#4fae74'); form(c, 'M-44 4Q-20 -4 4 4M-20 -40Q6 -48 26 -40M2 24Q24 16 46 24', null, 'rgba(255,255,255,.75)', 5); c.restore(); c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); const g = c.createRadialGradient(x - r * .5, y - r * .5, r * .5, x - r * .5, y - r * .5, r * 1.8); g.addColorStop(0, 'rgba(4,6,30,0)'); g.addColorStop(1, 'rgba(4,6,30,.85)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); };
  const huegel = (c, W, H, y, h, f1, f2, k = 0) => { c.fillStyle = lin(c, 0, y - h, 0, H, [0, f1], [1, f2]); c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 16; x += 16) c.lineTo(x, y - h * (.5 + .32 * Math.sin(x / 190 + k) + .18 * Math.sin(x / 67 + k * 3))); c.lineTo(W + 16, H); c.fill(); };
  const krater = (c, x, y, a, f = 'rgba(20,16,44,.5)') => { oval(c, x, y, a, a * .2, f); c.strokeStyle = 'rgba(240,238,255,.35)'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(x, y + 1, a, a * .2, 0, .1, Math.PI - .1); c.stroke(); };
  const mast = (c, x, y, g, w, t) => bei(c, x, y, g, 0, () => { form(c, 'M-6 0L0 -150L6 0M-4 -40L4 -70M4 -40L-4 -70M-3 -90L3 -120', null, '#7d78a8', 3); bei(c, 0, -158, 1, w, () => { c.fillStyle = lin(c, 0, 0, 0, 330, [0, 'rgba(235,232,255,.34)'], [1, 'rgba(235,232,255,0)']); c.beginPath(); c.moveTo(-20, 0); c.lineTo(20, 0); c.lineTo(100, 330); c.lineTo(-100, 330); c.fill(); }); kasten(c, -26, -174, 52, 24, 5, '#3a3568'); for (let i = 0; i < 4; i++) kreis(c, -17 + i * 11.500, -162, 4, '#fffbe6'); });
  /* Tribüne mit leuchtenden Helmen, untere linke Ecke (x | y) */
  function tribuene(c, x, y, b, h, t = 0) {
    form(c, `M${x} ${y}V${y - h * .35}L${x + b * .12} ${y - h}H${x + b}V${y}Z`, lin(c, 0, y - h, 0, y, [0, '#403a76'], [1, '#1c1840'])); const n = Math.floor(b / 11), m = Math.max(2, Math.floor(h / 11));
    for (let k = 0; k < m; k++) for (let i = 0; i < n; i++) { const X = x + 7 + i * 11 + (k % 2) * 5, Y = y - h + 8 + k * (h - 10) / m; if (X < x + b * .14 * (1 - (Y - y + h) / h * -.2) && Y < y - h * .4 || X > x + b - 5) continue; const j = i * 31 + k * 7; kreis(c, X, Y + 1.4 * Math.sin(t * zw(j, 1, 3) + j), 3, ['#ffcf5c', '#7fe3f2', '#ff8f9c', '#d5d1ee', '#b6a2ff'][Math.floor(wirr(j) * 5)] + (wirr(j + 5) > .3 ? 'dd' : '66')); }
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x, y - 3, b, 2);
  }

  /* ================= Nova im Raumanzug, Mitte (0 | 0), steht auf y = 46; o: haltung flug | steht | jubel | platsch, fackel ================= */
  const TON = { frosch: ['#6fd06a', '#2f7d3c'], kaenguru: ['#ff9a4d', '#b2521a'], floh: ['#e46bd0', '#8a2f86'] };
  function nova(c, key, x, y, g = 1, w = 0, { haltung = 'steht', fackel = false } = {}) {
    const [h, d] = TON[key], P = { flug: { b: ['M-4 14L10 26L-4 38', 'M4 14L22 18L18 34'], f: [[-6, 40, .2], [17, 37, .3]], a: ['M-8 -8L-26 -20', 'M10 -8L30 -22'] }, steht: { b: ['M-5 14L-7 38', 'M5 14L7 38'], f: [[-8, 41, 0], [9, 41, 0]], a: ['M-10 -8L-18 10', 'M10 -8L18 10'] }, jubel: { b: ['M-5 14L-10 38', 'M5 14L10 38'], f: [[-11, 41, 0], [12, 41, 0]], a: ['M-10 -8L-22 -30', 'M10 -8L22 -30'] }, platsch: { b: ['M-5 14L-20 24', 'M5 14L22 22'], f: [[-26, 24, 1.2], [28, 22, -1.2]], a: ['M-10 -6L-28 4', 'M10 -6L28 2'] } }[haltung];
    bei(c, x, y, g, w, () => {
      kasten(c, -21, -15, 14, 30, 5, '#a9a4cc'); P.b.forEach(p => { form(c, p, null, '#8e89b5', 13); form(c, p, null, '#f2f0fb', 10); }); P.f.forEach(([X, Y, r]) => bei(c, X, Y, 1, r, () => { kasten(c, -8, -6, 20, 11, 4, h); c.fillStyle = d; c.fillRect(-8, 3, 20, 3); }));
      kasten(c, -13, -17, 26, 34, 10, lin(c, -13, 0, 13, 0, [0, '#cfcbe6'], [.5, '#ffffff'], [1, '#d8d4ec'])); c.fillStyle = '#e8573f'; c.fillRect(-12, 2, 24, 5); kasten(c, -6, -9, 12, 8, 2, '#4a4488'); kreis(c, -2, -5, 1.6, '#72e6a6'); kreis(c, 3, -5, 1.6, '#ffcf5c');
      P.a.forEach(p => { form(c, p, null, '#8e89b5', 11); form(c, p, null, '#f2f0fb', 8.5); });
      if (fackel) { const [X, Y] = P.a[1].split('L')[1].split(' ').map(Number); fackelbild(c, X, Y, 1); }
      kreis(c, 0, -30, 16, '#f6f4ff'); kreis(c, 2, -30, 12.500, lin(c, -8, -42, 12, -18, [0, '#ffe9a8'], [.5, '#e59a2c'], [1, '#6a3410'])); form(c, 'M-5 -35Q-2 -40 4 -40', null, 'rgba(255,255,255,.9)', 2.5);
    });
  }
  const fackelbild = (c, x, y, g) => { schein(c, x, y - 12 * g, 44 * g, '#ffdf7a', .9); bei(c, x, y, g, 0, () => { form(c, 'M-4 -4H4L2 14H-2Z', '#c9c4ea'); kreis(c, 0, -12, 9, '#ffcf5c'); kreis(c, 0, -12, 5, '#fffbe6'); }); };

  /* ================= Stiefel, Sohle auf y = 60, gut 120 breit ================= */
  const STIEFEL = {
    frosch(c) { form(c, 'M-26 -60H16L18 6Q46 8 66 26Q74 40 62 50H-30Q-38 20 -26 -60Z', lin(c, 0, -60, 0, 50, [0, '#8be584'], [1, '#2f8d44']), '#1c4f2a', 3); form(c, 'M-40 48H50L76 40Q88 56 70 62H-36Q-50 58 -40 48Z', '#f2d24a', '#8f7414', 3); [[46, 38], [62, 40], [76, 48]].forEach(([x, y]) => kreis(c, x, y + 8, 9, '#f2d24a')); kasten(c, -32, -68, 54, 14, 7, '#d8f7d2'); kreis(c, 34, 14, 9, '#fff'); kreis(c, 36, 14, 4.500, '#1c2b1f'); kreis(c, 52, 22, 7, '#fff'); kreis(c, 54, 22, 3.500, '#1c2b1f'); form(c, 'M-22 -30H14M-22 -10H15', null, 'rgba(255,255,255,.7)', 5); },
    kaenguru(c) { form(c, 'M-26 -70H16L18 -10Q44 -8 60 8Q66 18 56 24H-30Q-36 -10 -26 -70Z', lin(c, 0, -70, 0, 24, [0, '#ffb36b'], [1, '#c65d1c']), '#6d2f0a', 3); [-14, 32].forEach(x => form(c, `M${x - 11} 26L${x + 11} 32L${x - 11} 39L${x + 11} 46L${x - 11} 53`, null, '#dcd8f2', 5)); kasten(c, -34, 54, 94, 9, 4, '#4a4488'); kasten(c, -32, -78, 54, 14, 7, '#ffe6cf'); form(c, 'M-22 -40H14M-22 -20H15', null, 'rgba(255,255,255,.75)', 5); },
    floh(c) { form(c, 'M-22 -38H14L16 4Q36 6 48 18Q54 28 44 34H-26Q-32 6 -22 -38Z', lin(c, 0, -38, 0, 34, [0, '#f49be4'], [1, '#93308f']), '#4a1147', 3); kasten(c, -28, -46, 48, 13, 6, '#ffe0fa'); kasten(c, -46, -24, 20, 44, 8, '#cfcbe6'); form(c, 'M-44 20H-28L-24 32H-48Z', '#6e69a0'); form(c, 'M-46 34L-36 66L-26 34Z', '#ffcf5c'); form(c, 'M-41 34L-36 52L-31 34Z', '#fffbe6'); schein(c, -36, 44, 40, '#ffcf5c', .7); kasten(c, -30, 34, 82, 8, 4, '#2f2b5c'); form(c, 'M20 14L30 2L32 16L42 6', null, '#fff2a8', 4); },
  };
  const stiefel = (c, key, x, y, g = 1, w = 0) => bei(c, x, y, g, w, () => STIEFEL[key](c));

  /* ================= Kulisse der ersten Stufe: Stadion bei Mondnacht ================= */
  /* Je Stufe zwei Bilder: in der Auswahl der Wettkampf, während der Fragen (Kapitel.S) eine weite, ruhige Landschaft */
  const RUHIG = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mondweite(c, W, H, t) {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#070614'], [.6, '#151235'], [1, '#2b2560']); c.fillRect(0, 0, W, H); sterne(c, W, H * .8, 120, t); const G = H - 92, x = W * .63; huegel(c, W, H, G + 4, 70, '#2f2a5c', '#1f1b45', 2);
    /* fern das Stadion, seine Scheinwerfer schwenken langsam */
    schein(c, x, G - 16, 150, '#b6a2ff', .3); [-34, 0, 34].forEach((d, i) => bei(c, x + d, G - 20, 1, .3 * (i - 1) + .16 * Math.sin(t * .22 + i * 2), () => { c.fillStyle = lin(c, 0, 0, 0, -150, [0, 'rgba(235,232,255,.3)'], [1, 'rgba(235,232,255,0)']); c.beginPath(); c.moveTo(-2, 0); c.lineTo(2, 0); c.lineTo(20, -150); c.lineTo(-20, -150); c.fill(); })); form(c, `M${x - 58} ${G + 2}L${x - 46} ${G - 20}H${x + 46}L${x + 58} ${G + 2}Z`, '#4b4680'); for (let i = 0; i < 26; i++) kreis(c, x - 42 + 84 * wirr(i + 3), G - 15 + 12 * wirr(i + 40), 1.3, ['#ffcf5c', '#7fe3f2', '#ff8f9c'][i % 3]);
    huegel(c, W, H, G + 34, 44, '#6b659f', '#3b3670', 4); huegel(c, W, H, H - 18, 26, '#8d87b6', '#4a4483', 2.4); [[.36, 34], [.55, 22], [.68, 40]].forEach(([a, r]) => krater(c, W * a, H - 12, r));
    /* Nova hüpft in großen Bögen nach Hause */
    const s = 118, n = Math.floor(t / 2.6 + W * .4 / s), u = RUHIG ? .4 : (t / 2.6 + W * .4 / s) % 1, X = ((n + u) * s) % (W + 240) - 120, h = 4 * u * (1 - u), Y = H - 58; oval(c, X, Y + 25, 14 - 5 * h, 2.6, 'rgba(20,16,44,.45)'); nova(c, 'kaenguru', X, Y - 34 * h, .56, .16 * (u - .5), { haltung: h > .28 ? 'flug' : 'steht' }); c.fillStyle = 'rgba(12,10,34,.2)'; c.fillRect(0, 0, W, H);
  }
  function stadion(c, W, H, t) {
    if (Kapitel.S) return mondweite(c, W, H, t);
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#090818'], [.6, '#1c1842'], [1, '#2b2560']); c.fillRect(0, 0, W, H); sterne(c, W, H * .75, 150, t); erde(c, W * .9, 104, 46);
    huegel(c, W, H, H * .8, 90, '#4b4680', '#2a2656', 1); [[.06, .16], [.34, .08], [.66, -.08], [.94, -.16]].forEach(([a, w], i) => mast(c, W * a, H - 62, .62, w + .2 * Math.sin(t * .4 + i * 1.7), t));
    tribuene(c, -20, H - 40, W * .3, 74, t); c.save(); c.translate(W, 0); c.scale(-1, 1); tribuene(c, -20, H - 40, W * .3, 74, t + 3); c.restore(); huegel(c, W, H, H - 22, 26, '#a8a3cb', '#5a5490', 2.4); [[.36, 40], [.52, 26], [.63, 48]].forEach(([a, r]) => krater(c, W * a, H - 14, r));
    /* Konfetti über den Tribünen, ein Trainingssprung quer durchs Bild mit Spur und Aufprall */
    for (let i = 0; i < 34; i++) { const u = (t * zw(i, .05, .1) + wirr(i)) % 1, l = i % 2; c.save(); c.translate(W * (l ? .73 + .27 * wirr(i + 9) : .27 * wirr(i + 9)) + 12 * Math.sin(u * 8 + i), H - 150 + 116 * u); c.rotate(u * 9 + i); c.globalAlpha = Math.min(1, 6 * u, 5 * (1 - u)); c.fillStyle = ['#ffcf5c', '#7fe3f2', '#ff8f9c', '#ffffff'][i % 4]; c.fillRect(-3, -1.6, 6, 3.2); c.restore(); } const T = 7, u = RUHIG ? .4 : t / T % 1, a = W * .32, b = W * .69, f = Math.min(1, u / .55), Y0 = H - 62, hoch = 60, P = q => [a + (b - a) * q, Y0 - hoch * 4 * q * (1 - q)];
    c.setLineDash([3, 9]); c.lineCap = 'round'; c.strokeStyle = `rgba(255,207,92,${u < .8 ? .75 : (3.75 * (1 - u)).toFixed(2)})`; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= 30; i++) { const [X, Y] = P(f * i / 30); i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); c.setLineDash([]); const [X, Y] = P(f); oval(c, X, H - 34, 20, 3.500, 'rgba(20,16,44,.4)'); nova(c, 'kaenguru', X, Y - 8 + (f < 1 ? 0 : 4), .72, f < 1 ? -.45 + .9 * f : 0, { haltung: f < 1 ? 'flug' : 'jubel' }); if (f === 1) staub(c, X, H - 34, (u - .55) / .2);
  }

  /* ================= Lauf: Bahn im Querschnitt. boden(x) liefert die Bodenhöhe zu x, Stadion links, Erde rechts ================= */
  function bahn(c, X, Y, { boden, h0, x1, t = 0, mars = false, x0 = 0 }) {
    const W = c.canvas.clientWidth, H = c.canvas.clientHeight; if (mars) { marshimmel(c, W, H); monde(c, W - 90, 40, .6); tafelberge(c, W, Y(0) + 6, H * .35, '#a4523a', 3); } else { c.fillStyle = lin(c, 0, 0, 0, H, [0, '#090818'], [1, '#2b2560']); c.fillRect(0, 0, W, H); sterne(c, W, H * .8, 90, t); erde(c, W - 70, 58, 24); }
    c.fillStyle = lin(c, 0, Y(0), 0, H, ...mars ? [[0, '#d9774a'], [1, '#6a2a1c']] : [[0, '#aaa5cd'], [1, '#4b4680']]); c.beginPath(); c.moveTo(0, H + 40); c.lineTo(0, Y(0)); c.lineTo(X(x0), Y(0)); for (let i = 0; i <= 400; i++) { const x = x0 + (x1 - x0) * i / 400; c.lineTo(X(x), Y(boden(x))); } c.lineTo(W + 9, H + 40); c.fill();
    if (h0) { const r = Math.min(30, X(0)); c.fillStyle = '#e8573f'; c.beginPath(); c.moveTo(X(0) - r, Y(0)); c.lineTo(X(0) + 3, Y(h0)); c.lineTo(X(0) + 3, Y(0)); c.fill(); }
  }
  /* ================= Mars: Himmel, zwei Monde, Tafelberge ================= */
  const marshimmel = (c, W, H) => { c.fillStyle = lin(c, 0, 0, 0, H, [0, '#1c0d1f'], [.5, '#5c2a33'], [1, '#c4683f']); c.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) kreis(c, W * wirr(i + 3), H * .4 * wirr(i + 211), zw(i, .5, 1.3), 'rgba(255,236,220,.55)'); };
  const monde = (c, x, y, g) => { [[0, 0, 26, '#e6d3c0'], [70, 34, 11, '#cbb4a4']].forEach(([a, b, r, f]) => { schein(c, x + a * g, y + b * g, r * g * 2, '#ffd9b8', .3); kreis(c, x + a * g, y + b * g, r * g, f); kreis(c, x + (a - r * .3) * g, y + (b + r * .2) * g, r * .22 * g, 'rgba(90,60,60,.35)'); kreis(c, x + (a + r * .35) * g, y + (b - r * .3) * g, r * .14 * g, 'rgba(90,60,60,.35)'); }); };
  const tafelberge = (c, W, y, h, f, k) => { c.fillStyle = f; for (let i = 0, x = -40; x < W; i++) { const b = zw(i * 5 + k, 90, 230), a = h * zw(i * 7 + k, .45, 1); c.beginPath(); c.moveTo(x, y); c.lineTo(x + b * .16, y - a * .55); c.lineTo(x + b * .2, y - a); c.lineTo(x + b * .78, y - a); c.lineTo(x + b * .84, y - a * .55); c.lineTo(x + b, y); c.fill(); x += b * zw(i * 3 + k, .9, 1.7); } };
  /* Arena unter Glas mit Fahnen */
  const kuppel = (c, x, y, g, t) => bei(c, x, y, g, 0, () => { c.fillStyle = lin(c, 0, -110, 0, 0, [0, 'rgba(150,226,240,.5)'], [1, 'rgba(150,226,240,.12)']); c.beginPath(); c.ellipse(0, 0, 170, 112, 0, Math.PI, 0); c.fill(); c.strokeStyle = 'rgba(214,246,255,.7)'; c.lineWidth = 2; c.stroke(); [60, 118].forEach(a => { c.beginPath(); c.ellipse(0, 0, a, 112, 0, Math.PI, 0); c.stroke(); }); tribuene(c, -110, 0, 220, 50, t); [-90, 0, 90].forEach((a, i) => { form(c, `M${a} -50V-86`, null, '#f3e3d6', 2.5); form(c, `M${a} -86Q${a + 12} ${-90 + 3 * Math.sin(t * 2 + i)} ${a + 24} -84V-70Q${a + 12} -76 ${a} -72Z`, ['#ffcf5c', '#e8573f', '#7fe3f2'][i]); }); });
  /* Auf dem Mars geht die Sonne bläulich unter */
  function marsweite(c, W, H, t) {
    const G = H - 96, x = W * .55; c.fillStyle = lin(c, 0, 0, 0, G, [0, '#1a0d1c'], [.5, '#4a2530'], [.85, '#8a5148'], [1, '#a98a86']); c.fillRect(0, 0, W, H); for (let i = 0; i < 50; i++) kreis(c, W * wirr(i + 3), H * .4 * wirr(i + 211), zw(i, .5, 1.2), 'rgba(255,236,220,.45)'); schein(c, x, G - 26, 190, '#a9d4ec', .6); kreis(c, x, G - 26, 12, '#eefaff'); tafelberge(c, W, G + 6, 92, '#5f2f33', 1); huegel(c, W, H, G + 24, 34, '#8a4636', '#56241f', 1.3); huegel(c, W, H, H - 28, 34, '#a85a3e', '#5a261d', 3); [[.4, 26], [.6, 36], [.72, 20]].forEach(([a, r]) => krater(c, W * a, H - 14, r, 'rgba(60,16,14,.45)'));
    const b = W + 320, X = (t * 26 + W * .46) % b - 160, w = .05 * Math.sin(X / 40), Y = H - 44 + 3 * Math.sin(X / 90); for (let i = 0; i < 8; i++) { const u = (t * .6 + i / 8) % 1; kreis(c, X - 24 - 84 * u, Y - 4 - 16 * u * (.5 + wirr(i)), 3 + 9 * u, `rgba(236,170,130,${(.26 * (1 - u)).toFixed(2)})`); } buggy(c, 'fuchs', X, Y, .6, w, { rad: t * 2.4 }); c.fillStyle = 'rgba(30,8,16,.24)'; c.fillRect(0, 0, W, H);
  }
  function mars(c, W, H, t) {
    if (Kapitel.S) return marsweite(c, W, H, t);
    marshimmel(c, W, H); monde(c, W * .87, 92, 1); tafelberge(c, W, H - 90, 150, '#8a4034', 1); huegel(c, W, H, H - 70, 60, '#b35a3c', '#7a3426', 1.3);
    /* Staubteufel wandert zwischen den Bergen */
    const sx = W * (.5 + .16 * Math.sin(t * .09)); for (let i = 0; i < 26; i++) { const q = i / 25, r = 5 + 30 * q ** 1.4; oval(c, sx + r * .7 * Math.sin(t * 3 - q * 9) + 12 * Math.sin(t * .8 + q * 3) * q, H - 84 - 96 * q, r, 4 + 5 * q, `rgba(240,180,140,${(.2 * (1 - q * .6)).toFixed(2)})`); }
    kuppel(c, W * .13, H - 56, 1, t); kuppel(c, W * .86, H - 60, .8, t + 4); huegel(c, W, H, H - 24, 26, '#e08a58', '#9a4630', 3); [[.34, 44], [.68, 52]].forEach(([a, r]) => krater(c, W * a, H - 14, r, 'rgba(70,20,16,.45)'));
    /* Rampe und Sprung: der Buggy fährt an, fliegt und landet im Staub */
    const l = W * .4, re = W * .62, Y = H - 26; form(c, `M${l - 74} ${Y}L${l} ${Y - 36}V${Y}Z`, '#7fe3f2'); form(c, `M${l - 74} ${Y}L${l} ${Y - 36}`, null, '#e8fbff', 3); for (let i = 0; i < 3; i++) form(c, `M${l - 58 + i * 20} ${Y}V${Y - 8 - i * 9.700}`, null, 'rgba(20,60,80,.45)', 3);
    const weg = W + 360, X = (t * 128 + W * .1) % weg - 180, f = (X - l) / (re - l), auf = X > l - 74 && X <= l ? (X - l + 74) / 74 : 0, h = f > 0 && f < 1 ? 36 * (1 - f) + 190 * f * (1 - f) : 36 * auf, w = auf ? -.45 : f > 0 && f < 1 ? -.45 + .8 * f : 0; for (let i = 0; i < 12; i++) { const u = (t * 1.3 + i / 12) % 1, d = X - 40 - 130 * u; if (h && d > l - 70 && d < re) continue; kreis(c, d, Y - 4 - 26 * u * (.4 + wirr(i)), 4 + 14 * u, `rgba(240,176,132,${(.4 * (1 - u)).toFixed(2)})`); } if (f >= 1 && f < 1.5) staub(c, re, Y, (f - 1) / .5); buggy(c, 'fuchs', X, Y - h, .9, w, { rad: t * 7 });
  }

  /* ================= Buggys von der Seite, Räder auf y = 0, Mitte x = 0, fahren nach rechts; stab: Staffelstab in der Hand ================= */
  const BUGGY = {
    kaefer: { r: 13, x: [-27, 27], male: c => { form(c, 'M-46 -16Q-44 -40 -20 -42H18Q42 -38 47 -16Z', '#f2c230', '#8a6410', 2.5); form(c, 'M-20 -42Q-14 -66 8 -66Q20 -62 24 -42', null, '#e9e6f5', 4); kreis(c, 40, -26, 4, '#fff7cf'); form(c, 'M-34 -30H-22M-34 -24H-22', null, '#8a6410', 2.5); } },
    fuchs: { r: 17, x: [-38, 40], male: c => { form(c, 'M-62 -22L-54 -44H-24L-16 -36H30L64 -28V-18H-60Z', '#e8573f', '#7c2417', 2.5); form(c, 'M-26 -44L-12 -70H14L30 -37', null, '#f3e3d6', 4); form(c, 'M-62 -44H-44V-58H-66Z', '#ffcf5c'); kreis(c, 58, -26, 4, '#fff7cf'); form(c, 'M-44 -30H20', null, '#ffcf5c', 3.5); } },
    mammut: { r: 20, x: [-52, 0, 52], male: c => { kasten(c, -78, -62, 156, 42, 10, '#5a8fd0'); kasten(c, -78, -34, 156, 14, 5, '#2f5a94'); kasten(c, -70, -102, 78, 42, 7, '#7fb0e8'); [-62, -38, -14].forEach(x => kasten(c, x, -94, 16, 15, 3, '#fff2c4')); form(c, 'M12 -62L20 -96H52L70 -62', null, '#e9e6f5', 4); kreis(c, 72, -46, 5, '#fff7cf'); form(c, 'M78 -40Q100 -38 96 -14', null, '#f4f0e4', 6); } },
  };
  const FAHRER = { kaefer: [2, -46], fuchs: [2, -48], mammut: [36, -66] };
  function buggy(c, key, x, y, g = 1, w = 0, { rad = 0, wer = 'nova', links = false, stab = false } = {}) {
    const B = BUGGY[key], [fx, fy] = FAHRER[key];
    bei(c, x, y, g, w, () => { if (links) c.scale(-1, 1); kasten(c, fx - 9, fy - 4, 18, 22, 7, '#f2f0fb'); kreis(c, fx, fy - 12, 11, '#f6f4ff'); kreis(c, fx + 2, fy - 12, 8, wer === 'nova' ? '#e59a2c' : '#2fa39a'); if (stab) { form(c, `M${fx + 6} ${fy + 2}L${fx + 20} ${fy - 14}`, null, '#f2f0fb', 5); form(c, `M${fx + 14} ${fy - 20}L${fx + 30} ${fy - 14}`, null, '#ffcf5c', 5); } B.male(c); B.x.forEach(a => { kreis(c, a, -B.r, B.r, '#241a22'); kreis(c, a, -B.r, B.r * .55, '#b9b4c9'); bei(c, a, -B.r, 1, rad, () => form(c, `M${-B.r * .5} 0H${B.r * .5}M0 ${-B.r * .5}V${B.r * .5}`, null, '#5d5670', 3)); }); });
  }
  /* Buggy von vorn: linke Kante l, rechte Kante re, Boden y, Dachkante d (Pixel); kaputt: Dach hängt schief */
  function vorn(c, key, l, re, y, d, kaputt = false) {
    const f = { kaefer: ['#f2c230', '#8a6410'], fuchs: ['#e8573f', '#7c2417'], mammut: ['#5a8fd0', '#2f5a94'] }[key], b = re - l, h = Math.min((y - d) * .62, b * .75), m = (l + re) / 2; kasten(c, l, y - h * .36, b * .2, h * .36, 4, '#241a22'); kasten(c, re - b * .2, y - h * .36, b * .2, h * .36, 4, '#241a22'); kasten(c, l + b * .04, y - h, b * .92, h * .78, Math.min(12, b * .1), f[0]); kasten(c, l + b * .14, y - h * .9, b * .72, h * .36, 5, '#1a1730'); const r = Math.min(b * .09, h * .15); kreis(c, m, y - h * .7, r * 1.25, '#f6f4ff'); kreis(c, m, y - h * .7, r * .9, '#e59a2c'); [l + b * .14, re - b * .14].forEach(x => kreis(c, x, y - h * .38, Math.min(b * .05, h * .09), '#fff7cf'));
    form(c, `M${l + b * .1} ${y - h}V${d + 4}M${re - b * .1} ${y - h}V${d + 4}`, null, '#d8d4ec', 3); bei(c, m, d, 1, kaputt ? .22 : 0, () => { kasten(c, -b / 2, 0, b, Math.max(5, b * .05), 3, f[1]); kasten(c, -b / 2, 0, b, 3, 2, '#ffcf5c'); });
  }
  /* ================= Korb, Ball, Roboter ================= */
  /* Mast mit Korb: Mitte des Rings bei (x | y), Boden bei u */
  const korb = (c, x, y, u, r = 13) => { form(c, `M${x + r + 9} ${u}V${y - 26}`, null, '#8f8abb', 5); kasten(c, x + r + 3, y - 32, 5, 34, 2, '#f2f0fb'); form(c, `M${x - r} ${y}L${x - r * .6} ${y + 22}M${x - r * .3} ${y}L${x - r * .1} ${y + 22}M${x + r * .4} ${y}L${x + r * .2} ${y + 22}M${x + r} ${y}L${x + r * .6} ${y + 22}M${x - r * .8} ${y + 9}H${x + r * .8}M${x - r * .66} ${y + 17}H${x + r * .66}`, null, 'rgba(255,255,255,.75)', 1.4); form(c, `M${x - r} ${y}H${x + r + 4}`, null, '#ff7a45', 4); };
  const ball = (c, x, y, r = 8, w = 0) => bei(c, x, y, r / 10, w, () => { schein(c, 0, 0, 24, '#ffb067', .5); kreis(c, 0, 0, 10, '#ff9440'); form(c, 'M-10 0H10M0 -10V10M-7 -7Q0 0 -7 7M7 -7Q0 0 7 7', null, '#7a3410', 1.500); });
  /* Roboter: steht auf u, Fingerspitzen bei y */
  const roboter = (c, x, y, u, g = 1, an = true) => { const k = Math.min(54 * g, (u - y) * .6), s = k / 54; form(c, `M${x - 9 * s} ${u - 34 * s}V${y + 7}M${x + 9 * s} ${u - 34 * s}V${y + 7}`, null, '#6d679f', 6 * s); form(c, `M${x - 9 * s} ${u - 34 * s}V${y + 7}M${x + 9 * s} ${u - 34 * s}V${y + 7}`, null, '#c9c4ea', 2.500 * s); [-9, 9].forEach(a => form(c, `M${x + a * s - 4} ${y + 1}V${y + 7}H${x + a * s + 4}V${y + 1}`, null, '#ff8f9c', 3)); bei(c, x, u, s, 0, () => { kasten(c, -15, -10, 30, 10, 4, '#2a2656'); kasten(c, -14, -36, 28, 28, 6, '#8a86b8'); kasten(c, -11, -54, 22, 17, 5, '#b9b4da'); [-5, 5].forEach(a => kreis(c, a, -45, 3, an ? '#ff5d5d' : '#72e6a6')); }); };

  /* Matte: Mitte (x | y), Breite b nach beiden Seiten */
  const matte = (c, x, y, b) => { kasten(c, x - b, y - 7, 2 * b, 9, 4, '#7fe3f2'); c.fillStyle = '#0a0919'; c.fillRect(x - 1.5, y - 7, 3, 9); };
  const staub = (c, x, y, u) => { if (u <= 0 || u >= 1) return; for (let i = 0; i < 16; i++) { const a = Math.PI * (1 + wirr(i)), v = zw(i + 9, 18, 62); kreis(c, x + v * u * Math.cos(a), y + v * u * Math.sin(a) + 34 * u * u, 3.500 * (1 - u) + 1, `rgba(214,209,238,${(.8 * (1 - u)).toFixed(2)})`); } };

  /* ================= Startseite: Nova springt vor der Erde über das Stadion ================= */
  function start(c, W, H, t, { boden, links, stufen }) {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#070614'], [.55, '#1a1640'], [1, '#2f2968']); c.fillRect(0, 0, W, H); sterne(c, W, H * .85, 220, t); const m = links + (W - links) * .5, r = Math.min(92, (W - links) * .2); erde(c, m + r * .3, boden * .5, r);
    huegel(c, W, H, H * .74, 110, '#3d3872', '#28244f', 1); const [a, d] = stufen.map(x => x.frei), g = d ? a.y + a.h * .86 : Math.max(H - 70, a ? a.y + a.h * .8 : 0); huegel(c, W, H, g - 6, 40, '#5f599a', '#383268', 2.2);
    const x0 = links + 30, b = W - x0 - 50, k = 4 * (boden * .52) / (b * b), P = x => boden * .86 - (b * b / 4 - (x - b / 2) ** 2) * k; c.strokeStyle = 'rgba(255,207,92,.7)'; c.lineWidth = 3; c.setLineDash([3, 10]); c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 60; i++) { const x = b * i / 60; i ? c.lineTo(x0 + x, P(x)) : c.moveTo(x0 + x, P(x)); } c.stroke(); c.setLineDash([]);
    const u = matchMedia('(prefers-reduced-motion: reduce)').matches ? .32 : t / 7 % 1; nova(c, 'kaenguru', x0 + b * u, P(b * u), .95, -.5 + 1.1 * u, { haltung: 'flug' });
    if (a && a.b > 220) { const y = a.y + a.h * .84; mast(c, a.x + a.b * .14, y, 1.05, .14, t); mast(c, a.x + a.b * .9, y, 1.05, -.14, t); tribuene(c, a.x + a.b * .2, y, a.b * .62, Math.min(110, a.h * .3), t); } if (!d) return [[.2, 60], [.44, 38], [.7, 74], [.9, 40]].forEach(([q, w]) => krater(c, W * q, H - 26, w));
    /* zweite Stufe: weiter unten taucht der Mars auf */
    const o = d.y - 86, h = H - o; [[.5, 40], [.7, 60], [.9, 34]].forEach(([q, w]) => krater(c, W * q, Math.min(o - 14, g + 22), w)); c.save(); c.beginPath(); c.moveTo(0, H); c.lineTo(0, o + 40); c.quadraticCurveTo(W / 2, o - 40, W, o + 40); c.lineTo(W, H); c.clip(); c.translate(0, o); marshimmel(c, W, h); monde(c, W * .9, 78, .8); const bo = d.y + d.h * .93 - o; tafelberge(c, W, bo + 4, 130, '#8a4034', 1); c.fillStyle = lin(c, 0, bo, 0, h, [0, '#d9774a'], [1, '#7a3426']); c.fillRect(0, bo, W, h); [[.12, 50], [.5, 36], [.93, 44]].forEach(([q, w]) => krater(c, W * q, bo + (h - bo) * .7, w, 'rgba(70,20,16,.45)')); c.restore(); c.strokeStyle = 'rgba(255,190,140,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, o + 40); c.quadraticCurveTo(W / 2, o - 40, W, o + 40); c.stroke();
    if (d.b > 220) { const y = d.y + d.h * .93, l = d.x + d.b * .24, re = d.x + d.b * .74, v = matchMedia('(prefers-reduced-motion: reduce)').matches ? .5 : t / 6 % 1; form(c, `M${l} ${y - 4}L${l + 26} ${y + 90}H${re - 26}L${re} ${y - 4}Z`, '#3a1512'); form(c, `M${l - 80} ${y}L${l} ${y - 34}V${y}Z`, '#7fe3f2'); const p = l + (re + 50 - l) * v; buggy(c, 'fuchs', p, y - 34 * (1 - v) - 4 * d.h * .42 * v * (1 - v), .8, -.45 + .8 * v, { rad: t * 5 }); }
  }

  /* Kartenbilder, gezeichnet in 360 × 170 und mittig in die Fläche eingepasst */
  const karte = (c, W, H, male) => { const g = Math.max(W / 360, H / 170); c.save(); c.beginPath(); c.rect(0, 0, W, H); c.clip(); c.translate(W / 2 - 180 * g, H / 2 - 85 * g); c.scale(g, g); male(); c.restore(); }, nacht = c => { c.fillStyle = lin(c, 0, 0, 0, 170, [0, '#0d0b24'], [1, '#3a3477']); c.fillRect(0, 0, 360, 170); sterne(c, 360, 130, 46); huegel(c, 360, 170, 152, 14, '#aaa5cd', '#5a5490', 1); };
  const bogen = (c, x, y, b, h, f) => { c.strokeStyle = f; c.lineWidth = 2.5; c.setLineDash([2, 7]); c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; c.lineTo(x + b * u, y - 4 * h * u * (1 - u)); } c.stroke(); c.setLineDash([]); };
  function auswahl(c, W, H, key) {
    if (BUGGY[key]) return karte(c, W, H, () => { rot(c); buggy(c, key, 176, 146, { kaefer: 1.25, fuchs: 1.15, mammut: 1 }[key]); });
    karte(c, W, H, () => { nacht(c); const [b, h] = { frosch: [90, 40], kaenguru: [170, 88], floh: [330, 215] }[key]; bogen(c, 196, 140, b, h, TON[key][0]); if (key === 'frosch') krater(c, 70, 158, 26); stiefel(c, key, 122, 84, 1); });
  }
  const rot = c => { marshimmel(c, 360, 170); monde(c, 296, 34, .7); tafelberge(c, 360, 142, 62, '#8a4034', 2); huegel(c, 360, 170, 148, 12, '#e08a58', '#9a4630', 1); };
  const KARTEN = {
    korb: c => { nacht(c); erde(c, 48, 40, 20); form(c, 'M74 98Q170 -56 291 66', null, 'rgba(255,207,92,.3)', 7); form(c, 'M74 98Q170 -56 291 66', null, '#ffcf5c', 2); korb(c, 292, 70, 150, 16); nova(c, 'kaenguru', 58, 116, .8, 0, { haltung: 'jubel' }); roboter(c, 214, 48, 150, 1.1); ball(c, 176, 21, 11, .4); },
    canyon: c => { rot(c); form(c, 'M118 142L136 170H252L268 142Z', '#3a1512'); form(c, 'M40 146L118 116V146Z', '#7fe3f2'); form(c, 'M118 112Q200 10 296 142', null, '#ffcf5c', 2); buggy(c, 'fuchs', 196, 88, .85, -.02); },
    doppel: c => { rot(c); form(c, 'M0 146L44 112V146ZM360 146L316 118V146Z', '#7fe3f2'); form(c, 'M44 108Q150 6 290 148', null, '#ffcf5c', 2); form(c, 'M316 114Q210 -8 76 148', null, '#7fe3f2', 2); buggy(c, 'fuchs', 118, 78, .62, -.3, { stab: true }); buggy(c, 'fuchs', 242, 82, .62, .3, { links: true, wer: 'juno' }); },
    riesensatz: c => { nacht(c); erde(c, 306, 44, 24); form(c, 'M26 146L62 118V146Z', '#e8573f'); oval(c, 290, 154, 62, 13, '#2a2656'); form(c, 'M62 116Q176 -20 291 146', null, 'rgba(255,207,92,.3)', 7); form(c, 'M62 116Q176 -20 291 146', null, '#ffcf5c', 2); matte(c, 292, 154, 30); nova(c, 'kaenguru', 160, 62, .72, .1, { haltung: 'flug' }); },
  };
  return { LEUTE, lin, schein, kreis, form, kasten, sterne, erde, krater, nova, fackel: fackelbild, stadion, mars, bahn, buggy, vorn, korb, ball, roboter, matte, staub, start, auswahl, karten: Object.fromEntries(Object.entries(KARTEN).map(([k, f]) => [k, (c, W, H) => karte(c, W, H, () => f(c))])) };
})();
