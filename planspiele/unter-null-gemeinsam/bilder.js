'use strict';
/* Alles Gezeichnete von „Unter Null“: Personen, U-Boote, Schiff, Flugzeug, Tiere, Kulisse der ersten Stufe, Startseite und Kartenbilder. Braucht kapitel.js. */
const Meer = (() => {
  const TAU = 2 * Math.PI, { wirr } = Kapitel, zw = (i, a, b) => a + (b - a) * wirr(i);
  const LEUTE = {
    brandt: { haut: '#e6b894', haar: '#b9bcc0', kleid: '#1f3550', weich: true, alt: true, gesicht: 'oval', frisur: 'dutt', tracht: 'uniform', besatz: '#e9c46a', augen: '#3f6f86' },
    sina: { haut: '#b9794f', haar: '#2a1a14', kleid: '#d9683c', weich: true, gesicht: 'rund', frisur: 'locken', tracht: 'pulli' },
    mats: { haut: '#eec09c', haar: '#b5652f', kleid: '#c9a227', gesicht: 'kantig', frisur: 'seiten', kopf: 'kappe', deck: '#17394a', bart: 'stoppeln', tracht: 'latz', augen: '#4c7a5a' },
    okafor: { haut: '#6b4128', haar: '#17100d', kleid: '#2f7f86', gesicht: 'oval', frisur: 'kurz', tracht: 'pulli', brille: true },
  };
  const lin = (c, x0, y0, x1, y1, ...st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; };
  const schein = (c, x, y, r, f, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, f); g.addColorStop(1, f + '00'); c.save(); c.globalAlpha *= a; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); };
  const kreis = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }, oval = (c, x, y, a, b, f, w = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, w, 0, TAU); c.fill(); };
  const form = (c, d, f, rand, b = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (rand) { c.strokeStyle = rand; c.lineWidth = b; c.lineJoin = c.lineCap = 'round'; c.stroke(p); } };
  const kasten = (c, x, y, b, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, b, h, r); c.fill(); };
  const bei = (c, x, y, g, w, male) => { c.save(); c.translate(x, y); c.rotate(w || 0); c.scale(g, g); male(); c.restore(); };

  /* ================= U-Boote, Mitte (0 | 0), Bug rechts, gut 200 lang ================= */
  const fenster = (c, x, y, r, an = 1) => { kreis(c, x, y, r + 2.5, 'rgba(6,20,28,.75)'); kreis(c, x, y, r, an ? '#ffe9a8' : '#29414c'); if (an) schein(c, x, y, r * 3.2, '#ffdf8a', .5); c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(x - r * .3, y - r * .3, r * .28, 0, TAU); c.fill(); };
  const schraube = (c, x, y, r) => { oval(c, x, y - r * .5, 3.4, r * .52, '#c9b27a'); oval(c, x, y + r * .5, 3.4, r * .52, '#a58c52'); kreis(c, x, y, 4, '#efe0b2'); };
  const kegel = (c, x, y, l, h, a = .5) => { c.fillStyle = lin(c, x, 0, x + l, 0, [0, `rgba(255,240,180,${a})`], [1, 'rgba(255,240,180,0)']); c.beginPath(); c.moveTo(x, y - 4); c.lineTo(x + l, y - h); c.lineTo(x + l, y + h); c.lineTo(x, y + 4); c.fill(); };
  const BOOT = {
    seepferd(c, an) {
      schraube(c, -88, 4, 22); form(c, 'M-84 0L-52 -14V20Z', '#d79a1c'); form(c, 'M-60 -30H30Q52 -28 56 0Q52 34 30 36H-60Q-76 20 -76 2Q-76 -18 -60 -30Z', lin(c, 0, -34, 0, 38, [0, '#ffe07a'], [.45, '#f8bd2c'], [1, '#a8660c']));
      kasten(c, -44, -48, 48, 20, 7, '#e8a820'); kasten(c, -14, -64, 5, 18, 2, '#c5d3d6'); form(c, 'M-70 46H52M-46 34V46M26 34V46', null, '#7f8f96', 6);
      kreis(c, 44, 2, 36, '#8a5a10'); const g = c.createRadialGradient(34, -10, 3, 44, 2, 33); g.addColorStop(0, '#f4ffff'); g.addColorStop(.4, an ? '#ffe9a8' : '#5f9aa8'); g.addColorStop(1, an ? '#4fa6b4' : '#1d4a58'); kreis(c, 44, 2, 32, g); oval(c, 36, 14, 8, 11, 'rgba(15,40,50,.7)'); kreis(c, 36, 0, 6, 'rgba(15,40,50,.7)'); form(c, 'M24 -16Q32 -26 46 -25', null, 'rgba(255,255,255,.85)', 3.5);
      form(c, 'M-60 4H6', null, 'rgba(120,64,4,.55)', 3);
    },
    nautika(c, an) {
      schraube(c, -112, 2, 24); form(c, 'M-112 0L-74 -40H-60L-66 0L-60 36H-74Z', '#c2461f'); form(c, 'M-98 0Q-70 -32 -20 -34H52Q96 -30 104 2Q96 32 52 36H-20Q-70 34 -98 0Z', lin(c, 0, -36, 0, 38, [0, '#ffffff'], [.42, '#e6eef0'], [1, '#7f98a2']));
      form(c, 'M-97 2H104Q96 32 52 36H-20Q-70 34 -97 2Z', lin(c, 0, 0, 0, 38, [0, '#ff8f45'], [1, '#a53a14'])); form(c, 'M-26 -33L-14 -62H26L38 -33Z', lin(c, 0, -62, 0, -33, [0, '#ffa15a'], [1, '#d5571f'])); form(c, 'M2 -62V-82M12 -62V-76H22', null, '#b8c9cf', 4);
      [-34, -2, 30].forEach(x => fenster(c, x, -12, 7.5, an)); fenster(c, 74, -6, 14, an); form(c, 'M70 40Q86 52 102 44', null, '#93a5ab', 4);
    },
    leviathan(c, an) {
      schraube(c, -138, 0, 26); form(c, 'M-140 0L-104 -48H-88L-94 0L-88 46H-104Z', '#26343d'); form(c, 'M-126 0Q-96 -38 -30 -42H66Q124 -36 136 0Q124 40 66 44H-30Q-96 40 -126 0Z', lin(c, 0, -44, 0, 46, [0, '#9db1ba'], [.4, '#5d727d'], [1, '#22313a']));
      form(c, 'M-34 -41L-24 -76H26L42 -41Z', lin(c, 0, -76, 0, -40, [0, '#8ba0aa'], [1, '#43565f'])); form(c, 'M-4 -76V-98M8 -76V-90', null, '#8ba0aa', 5); form(c, 'M-60 -41V43M-12 -42V44M40 -42V44', null, 'rgba(12,22,28,.5)', 2.5);
      for (let i = 0; i < 9; i++) { kreis(c, -84 + i * 20, -29, 1.8, 'rgba(230,245,250,.65)'); kreis(c, -84 + i * 20, 29, 1.8, 'rgba(10,20,26,.7)'); } [-84, -36, 14].forEach(x => fenster(c, x, -4, 6, an)); fenster(c, 72, -6, 9, an); fenster(c, 98, -4, 9, an); form(c, 'M52 14H118', null, '#e0793a', 6);
    },
  };
  /* o: licht (Scheinwerfer), an (Fenster hell), neig */
  const boot = (c, key, x, y, g = 1, { licht = 0, an = true, neig = 0 } = {}) => bei(c, x, y, g, neig, () => { if (licht) kegel(c, key === 'leviathan' ? 130 : key === 'nautika' ? 98 : 74, 0, 260, 70, licht); BOOT[key](c, an); });

  /* ================= Rettungskapseln, Mitte (0 | 0), gut 120 hoch, Seil nach oben ================= */
  const KAPSEL = {
    boje(c) { kreis(c, 0, 0, 50, lin(c, 0, -50, 0, 50, [0, '#ffc27a'], [.5, '#ff8a3d'], [1, '#a5400f'])); form(c, 'M-49 8Q0 26 49 8V20Q0 40 -45 20Z', '#fff4e4'); fenster(c, 0, -12, 17); form(c, 'M-16 -48V-58H16V-48', '#cfdde0', '#8fa3aa', 2); kreis(c, 0, -62, 5, '#ff5a4a'); },
    glocke(c) { form(c, 'M-24 -56H24Q46 -44 50 34H-50Q-46 -44 -24 -56Z', lin(c, -50, 0, 50, 0, [0, '#8a5a10'], [.35, '#ffd75e'], [1, '#b87a12'])); kasten(c, -56, 32, 112, 16, 5, '#dfe8ea'); fenster(c, -22, -8, 11); fenster(c, 22, -8, 11); form(c, 'M-46 48V60M46 48V60M-52 60H52', null, '#93a5ab', 5); form(c, 'M-12 -56Q0 -74 12 -56', null, '#dfe8ea', 5); },
    lot(c) { form(c, 'M-26 -62H26L36 -46V40L0 66L-36 40V-46Z', lin(c, -36, 0, 36, 0, [0, '#22313a'], [.35, '#9db1ba'], [1, '#37474f'])); form(c, 'M-36 -24H36M-36 18H36', null, '#e0793a', 6); fenster(c, 0, -4, 13); [-26, 26].forEach(x => { kreis(c, x, -38, 2.4, '#e6f5fa'); kreis(c, x, 32, 2.4, '#e6f5fa'); }); form(c, 'M-10 -62Q0 -78 10 -62', null, '#dfe8ea', 5); },
  };
  /* seil: Bildschirmhöhe, bis zu der das Seil reicht */
  const kapsel = (c, key, x, y, g = 1, { seil = null, neig = 0 } = {}) => { if (seil != null) { c.strokeStyle = 'rgba(235,245,248,.75)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, seil); c.lineTo(x, y - 60 * g); c.stroke(); } bei(c, x, y, g, neig, () => KAPSEL[key](c)); };
  const heli = (c, x, y, g = 1, t = 0, seil = 0) => bei(c, x, y, g, 0, () => { if (seil) form(c, `M-6 10V${seil / g}`, null, '#effcff', 1.6 / g); form(c, 'M34 -8Q26 -24 -6 -22Q-36 -18 -38 2Q-28 14 8 12L86 -4V-14Z', lin(c, 0, -24, 0, 14, [0, '#ffc27a'], [1, '#e8671f'])); kasten(c, -32, -13, 22, 14, 6, '#17394a'); kasten(c, -4, -14, 13, 12, 3, '#17394a'); form(c, 'M-26 20H22M-16 12V20M10 12V20', null, '#dfe8ea', 3); form(c, 'M84 -22V6', null, '#dfe8ea', 3); const b = 62 * Math.abs(Math.cos(t * 9)) + 8; form(c, `M${-b} -31H${b}M0 -31V-22`, null, 'rgba(225,240,245,.9)', 4); });
  /* x rechter Rand, y Unterkante, b Breite nach links, h Höhe */
  const wolke = (c, x, y, b, h) => { c.save(); c.translate(x, y); const r = Math.min(b * .3, Math.max(12, h * .32)), m = Math.max(2, Math.ceil(b / r) - 1), n = Math.max(1, Math.ceil(h / r) - 1); form(c, `M${-b * .5} -3L${-b * .62} 9H${-b * .5}L${-b * .58} 20`, null, '#ffe066', 2.5); c.beginPath(); c.rect(-b, -h, b, h); c.clip(); for (const [f, g] of [['#566b78', 1], ['rgba(160,184,196,.2)', .62]]) for (let k = g < 1 ? n - 1 : 0; k < n; k++) for (let q = 0; q <= m; q++) kreis(c, -b + r + q * (b - 2 * r) / m, -r * .7 - k * (h - r * 1.7) / Math.max(1, n - 1) - (q % 2 ? r * .35 : 0), r * g, f); c.restore(); };
  const bohrinsel = (c, x, y, h) => { const g = h / 100; bei(c, x, y, g, 0, () => { form(c, 'M-26 0L-20 -34M26 0L20 -34M-24 -10L20 -32M24 -10L-20 -32', null, '#d9b13a', 4); kasten(c, -34, -44, 68, 11, 2, '#c2461f'); kasten(c, -30, -56, 22, 12, 2, '#dfe8ea'); form(c, 'M0 -44L10 -98H16L26 -44M4 -62H22M7 -78H19M4 -62L19 -78M22 -62L7 -78', null, '#e6eef0', 2.5); kreis(c, 13, -99, 3, '#ff5a4a'); }); };

  const schiff = (c, x, y, g = 1) => bei(c, x, y, g, 0, () => {
    form(c, 'M-190 -34H176L214 -58Q196 6 172 26H-166Q-186 8 -190 -34Z', lin(c, 0, -58, 0, 26, [0, '#ff8a3d'], [.62, '#d9541c'], [.63, '#7d1f1a'], [1, '#4e1212'])); form(c, 'M-188 -20H190', null, 'rgba(255,255,255,.85)', 4);
    kasten(c, 20, -92, 112, 58, 5, '#f3f7f8'); kasten(c, 36, -128, 84, 40, 5, '#dfe8ea'); kasten(c, 42, -119, 78, 17, 3, '#17394a'); [30, 54, 78, 102].forEach(a => kasten(c, a, -76, 15, 13, 3, '#2a6378')); kasten(c, 74, -160, 6, 34, 1, '#c3d0d4'); form(c, 'M58 -152Q77 -170 96 -152', null, '#e8f0f2', 4); kreis(c, 77, -166, 4.500, '#ff5a4a');
    kasten(c, -128, -112, 14, 80, 2, '#f2b632'); form(c, 'M-121 -110L-214 -138M-121 -84L-204 -134', null, '#f2b632', 7); form(c, 'M-210 -137V-60', null, '#223', 2); kasten(c, -223, -60, 26, 24, 9, '#ffd24a'); kasten(c, -96, -56, 72, 22, 3, '#2d6a7d');
  });
  const flugzeug = (c, x, y, g = 1) => bei(c, x, y, g, 0, () => { form(c, 'M-62 -4L-78 -28H-62L-42 -6Z', '#d9541c'); form(c, 'M-70 0Q-40 -13 34 -12Q58 -10 66 2Q56 11 30 11H-30Q-58 9 -70 0Z', '#f5f8f9'); form(c, 'M-26 5L8 -14H26L10 5Z', '#d9541c'); kasten(c, 34, -7, 15, 7, 3, '#17394a'); oval(c, 27, -14, 2, 13, 'rgba(230,240,245,.8)'); });
  const fisch = (c, x, y, g, f) => bei(c, x, y, g, 0, () => { oval(c, 0, 0, 13, 6, f); form(c, 'M-10 0L-21 -7V7Z', f); });
  const qualle = (c, x, y, g, f, t) => bei(c, x, y, g, 0, () => { schein(c, 0, 0, 46, f, .55); c.globalAlpha *= .85; form(c, 'M-20 2Q-20 -22 0 -22Q20 -22 20 2Q10 -4 0 2Q-10 -4 -20 2Z', f); for (let i = -2; i <= 2; i++) form(c, `M${i * 7} 0q${5 * Math.sin(t * 1.3 + i)} 14 0 26q${-5 * Math.sin(t * 1.3 + i)} 12 0 20`, null, f, 1.8); });
  const angler = (c, x, y, g, t) => bei(c, x, y, g, 0, () => { form(c, 'M-44 -4Q-26 -40 14 -34Q46 -26 48 0Q36 10 50 20Q26 42 -8 34Q-34 28 -44 6L-68 24V-22Z', '#0b2630', '#1d5362', 2); form(c, 'M48 2L16 8L46 20', null, '#c9f5ee', 2.5); [22, 28, 34, 40].forEach(a => form(c, `M${a} 6l3 7l3 -7`, '#dffaf4')); kreis(c, 20, -12, 6, '#d8fff4'); kreis(c, 22, -12, 2.8, '#04141a'); form(c, 'M8 -34Q20 -72 58 -58', null, '#1d5362', 3); schein(c, 60, -54, 44, '#8dffe0', .75 + .2 * Math.sin(t * 2)); kreis(c, 60, -54, 5.5, '#eafff8'); });
  const wellen = (c, W, y, t, f, h = 5, l = 90) => { c.fillStyle = f[0] === '#' ? lin(c, 0, y + h, 0, y + 40, [0, f], [1, f + '00']) : f; c.beginPath(); c.moveTo(0, y + 40); for (let x = 0; x <= W + 12; x += 12) c.lineTo(x, y + h * Math.sin(x / l * TAU + t) + h * .5 * Math.sin(x / l * 3.7 - t * 1.4)); c.lineTo(W, y + 40); c.fill(); };
  const strahlen = (c, W, y, h, t, a = .12) => { for (let i = 0; i < 7; i++) { const x = W * (i + .5) / 7 + 30 * Math.sin(t * .12 + i * 2), b = zw(i, 30, 95); c.fillStyle = lin(c, 0, y, 0, y + h, [0, `rgba(200,255,250,${a * zw(i + 9, .5, 1.2)})`], [1, 'rgba(200,255,250,0)']); c.beginPath(); c.moveTo(x, y); c.lineTo(x + b, y); c.lineTo(x + b * 2.2 - 130, y + h); c.lineTo(x - 130 - b, y + h); c.fill(); } };
  const blasen = (c, W, y0, y1, n, t, f = 'rgba(215,255,252,.5)') => { c.strokeStyle = f; c.lineWidth = 1.4; for (let i = 0; i < n; i++) { const h = y1 - y0, y = y1 - (t * zw(i, 12, 34) + h * wirr(i + 50)) % h, x = W * wirr(i + 80) + 8 * Math.sin(t + i); c.beginPath(); c.arc(x, y, zw(i + 20, 1.5, 5), 0, TAU); c.stroke(); } };
  const grund = (c, W, y, h, f1, f2, k = 0) => { c.fillStyle = lin(c, 0, y - 30, 0, y + h, [0, f1], [1, f2]); c.beginPath(); c.moveTo(0, y + h); for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, y + 16 * Math.sin(x / 210 + k) + 7 * Math.sin(x / 47 + k * 2)); c.lineTo(W + 20, y + h); c.fill(); };

  /* Wal von der Seite, schwimmt nach rechts, Mitte (x | y), gut 260·g lang */
  const wal = (c, x, y, g, t, f1 = '#1d6a7c', f2 = '#0a3a4a', links = false) => bei(c, x, y + 6 * Math.sin(t * .5), g, 0, () => { if (links) c.scale(-1, 1); const s = 12 * Math.sin(t * 1.1); c.rotate(.03 * Math.sin(t * .5)); form(c, `M-92 2Q-122 ${4 + s * .5} -138 ${s}Q-160 ${-20 + s} -176 ${-14 + s}Q-162 ${2 + s} -160 ${6 + s}Q-170 ${18 + s} -168 ${26 + s}Q-150 ${22 + s} -136 ${11 + s}Q-112 22 -84 24Z`, f2); form(c, 'M-104 4Q-60 -44 34 -42Q112 -38 122 4Q104 36 40 40Q-40 40 -104 14Z', lin(c, 0, -42, 0, 40, [0, f1], [1, f2])); form(c, 'M120 6Q100 34 40 39Q0 40 -24 34Q40 26 120 6Z', 'rgba(210,240,240,.32)'); for (let i = 0; i < 5; i++) form(c, `M${108 - i * 9} ${14 + i * 2.6}Q${60 - i * 9} ${30 + i * 1.6} ${8 - i * 8} ${33 + i * .8}`, null, 'rgba(6,40,54,.3)', 1.2); form(c, `M28 26Q14 ${54 + s * .7} -14 ${62 + s}Q-6 40 4 28Z`, f2); kreis(c, 90, -2, 3.2, '#04202b'); kreis(c, 91, -3, 1, '#e6ffff'); });
  /* Schwarm: Fische, die gemeinsam ziehen und ausweichen */
  const schwarm = (c, W, y, t, n, f, v = 22) => { const X = (t * v + W * .3) % (W + 420) - 210; for (let i = 0; i < n; i++) { const a = wirr(i + 3) - .5, b = wirr(i + 90) - .5, d = 14 * Math.sin(t * .7 + a * 5); fisch(c, X + a * 190 * (1 - Math.abs(b) * .6), y + b * 76 + d, zw(i, .42, .72), f); } };
  /* Tang, unten verwurzelt */
  const tang = (c, x, y, h, t, f) => { c.lineCap = 'round'; for (let k = 0; k < 4; k++) { const H = h * zw(x + k, .6, 1), X = x + (k - 1.5) * 9, P = q => [X + (5 + 15 * q) * Math.sin(t * .55 + q * 2.6 + k + x) * q, y - H * q]; c.strokeStyle = f; c.lineWidth = 4; c.beginPath(); c.moveTo(X, y); for (let i = 1; i <= 8; i++) c.lineTo(...P(i / 8)); c.stroke(); for (let i = 2; i < 8; i++) { const [a, b] = P(i / 8); oval(c, a + (i % 2 ? 7 : -7), b, 8, 3, f, i % 2 ? -.5 : .5); } } };
  const schildkroete = (c, x, y, g, t) => bei(c, x, y + 8 * Math.sin(t * .6), g, -.06 + .05 * Math.sin(t * .6), () => { const s = Math.sin(t * 1.3); form(c, `M12 6Q8 ${26 + 12 * s} -12 ${34 + 16 * s}Q-8 14 -4 6Z`, '#4f8f7a'); form(c, `M-24 5Q-32 ${12 + 5 * s} -44 ${12 + 6 * s}Q-36 2 -28 -1Z`, '#4f8f7a'); oval(c, 36, -4, 11, 7.500, '#6fae92'); kreis(c, 40, -6, 1.6, '#04202b'); form(c, 'M-32 4Q-22 -24 4 -24Q26 -22 30 2Q0 14 -32 4Z', lin(c, 0, -24, 0, 10, [0, '#4d8f86'], [1, '#1c4a4e'])); form(c, 'M-20 -8L-8 -18L6 -18L16 -6L4 3H-12ZM6 -18L12 -22M16 -6L28 -4M-20 -8L-29 -2', null, 'rgba(190,240,220,.45)', 1.6); form(c, `M16 5Q14 ${22 + 10 * s} 0 ${32 + 16 * s}Q0 16 4 7Z`, '#6fae92'); });
  /* Während der Fragen bleibt es ruhig: ein Riff im Halbdunkel (Leitstand), der Grund mit Rauchern (Tiefsee), das Freiwasser mit Manta (Aufstieg) */
  function riff(c, W, H, t) {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#0f6070'], [.45, '#08414f'], [1, '#03202c']); c.fillRect(0, 0, W, H); strahlen(c, W, 0, H * .8, t, .07); grund(c, W, H - 66, 90, '#0e4a55', '#04222c', 2); [[.3, 46], [.44, 30], [.66, 40]].forEach(([q, r], i) => { form(c, `M${W * q - r * 1.5} ${H}Q${W * q - r * 1.3} ${H - 40 - r} ${W * q - r * .3} ${H - 44 - r}Q${W * q + r} ${H - 40 - r * .8} ${W * q + r * 1.5} ${H}Z`, i % 2 ? '#083642' : '#0a3f4b'); }); [[.05, 150], [.26, 92], [.36, 70], [.61, 84], [.7, 112], [.95, 160]].forEach(([q, h]) => tang(c, W * q, H + 4, h, t, '#0c4f52')); schwarm(c, W, H - 160, t, 16, 'rgba(130,210,214,.28)', 9);
    const X = (t * 13 + W * .52) % (W + 260) - 130; schildkroete(c, X, H - 122, .84, t); blasen(c, W, H * .4, H, 9, t, 'rgba(200,250,250,.25)'); grund(c, W, H - 16, 40, '#0a3843', '#021821', 0); c.fillStyle = 'rgba(2,18,26,.2)'; c.fillRect(0, 0, W, H);
  }
  function raucher(c, W, H, t) {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#04202e'], [.5, '#03141d'], [1, '#01080d']); c.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) kreis(c, (W * wirr(i + 90) + 14 * Math.sin(t * .3 + i) + W) % W, (H * wirr(i + 7) + t * zw(i, 1, 3)) % H, zw(i, .7, 1.7), `rgba(140,255,225,${(.16 + .16 * Math.sin(t * zw(i, .5, 1.2) + i)).toFixed(2)})`);
    schein(c, W * .57, H - 40, 190, '#d9683c', .26); grund(c, W, H - 50, 70, '#123640', '#02090d', 1); [[.5, 58, 0], [.565, 88, 1], [.62, 48, 2]].forEach(([q, h, k]) => { const x = W * q, y = H - 34; for (let i = 0; i < 9; i++) { const u = (t * .085 + i / 9 + k * .3) % 1; kreis(c, x + 20 * u * Math.sin(u * 7 + k * 2 + t * .2) + 16 * u, y - h - 128 * u, 5 + 19 * u, `rgba(120,150,158,${(.2 * (1 - u)).toFixed(3)})`); } form(c, `M${x - 17} ${y + 8}L${x - 8} ${y - h * .55}L${x - 10} ${y - h}H${x + 8}L${x + 9} ${y - h * .5}L${x + 18} ${y + 8}Z`, lin(c, x - 14, 0, x + 14, 0, [0, '#2f4a50'], [1, '#0b1a20'])); oval(c, x - 1, y - h, 9, 2.6, '#ff9a5c'); schein(c, x, y - h, 26, '#ff9a5c', .4 + .12 * Math.sin(t * 1.4 + k)); }); qualle(c, W * .4 + 26 * Math.sin(t * .09), H - 118 + 12 * Math.sin(t * .4), .62, '#a9b8ff', t * .7); c.fillStyle = 'rgba(1,8,13,.18)'; c.fillRect(0, 0, W, H);
  }
  function freiwasser(c, W, H, t) {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#157482'], [.35, '#0b5061'], [1, '#031c29']); c.fillRect(0, 0, W, H); strahlen(c, W, 0, H * .9, t, .1); blasen(c, W, 0, H, 14, t, 'rgba(215,255,252,.25)'); schwarm(c, W, H - 70, t, 14, 'rgba(150,220,222,.24)', 7);
    /* Manta mit schlagenden Flügeln */
    const X = (t * 17 + W * .42) % (W + 360) - 180, s = Math.sin(t * .95), y = H - 132 + 10 * Math.sin(t * .4); bei(c, X, y, .92, -.05, () => { form(c, 'M-46 0Q-90 6 -132 -2', null, '#0a3f4e', 3); form(c, `M-46 0Q-24 -8 -10 ${-22 - 34 * s}Q0 ${-34 - 40 * s} 12 ${-38 - 44 * s}Q26 -14 46 -4Q44 8 22 9Q-14 12 -46 0Z`, '#0c4454'); form(c, `M-46 0Q-20 2 -6 ${16 + 26 * s}Q2 ${32 + 34 * s} 10 ${40 + 36 * s}Q30 16 48 0Q30 -10 6 -10Q-22 -8 -46 0Z`, lin(c, 0, -10, 0, 44, [0, '#1f7484'], [1, '#0b4252'])); form(c, 'M46 -3Q58 -6 62 0M46 3Q58 4 60 10', null, '#1f7484', 4); kreis(c, 38, 0, 1.8, '#eaffff'); }); c.fillStyle = 'rgba(2,24,34,.22)'; c.fillRect(0, 0, W, H);
  }

  /* Leitstand: durch die große Scheibe sieht man Himmel, Wasserlinie und das Meer darunter; unten das Pult */
  function leitstand(c, W, H, t) {
    if (Kapitel.S) return riff(c, W, H, t);
    const s = H * .3; c.fillStyle = lin(c, 0, 0, 0, s, [0, '#0c4458'], [1, '#3f9fac']); c.fillRect(0, 0, W, s + 16); schein(c, W * .82, s * .72, 190, '#ffe2a0', .75); kreis(c, W * .82, s * .72, 24, '#fff3cf');
    for (let i = 0; i < 5; i++) oval(c, (W * wirr(i + 3) + t * 3) % (W + 300) - 150, s * zw(i, .2, .62), zw(i + 7, 70, 150), 8, 'rgba(225,250,250,.13)');
    c.fillStyle = lin(c, 0, s, 0, H, [0, '#1a93a0'], [.4, '#0a5668'], [1, '#032331']); c.fillRect(0, s + 8, W, H); wellen(c, W, s + 4, t * .8, '#38b3b8', 5); wellen(c, W, s + 14, t * .6 + 2, '#1a93a0', 5, 130); strahlen(c, W, s + 30, H * .6, t);
    for (let i = 0; i < 16; i++) fisch(c, (W * wirr(i + 31) + t * zw(i, 10, 22)) % (W + 60) - 30, s + 60 + (H - s - 170) * wirr(i + 60) + 6 * Math.sin(t + i), zw(i, .6, 1.2), i % 3 ? 'rgba(3,48,62,.7)' : 'rgba(255,190,110,.55)'); blasen(c, W, s + 30, H - 60, 22, t); wal(c, (t * 17 + W * .66) % (W + 640) - 320, H - 128, .84, t); schwarm(c, W, H - 150, t + 9, 26, 'rgba(255,214,150,.5)', 34); { const X = (t * 30 + W * .1) % (W + 460) - 230; boot(c, 'seepferd', X, H - 116 + 7 * Math.sin(t * .8), .52, { licht: .4 }); [0, 1, 2, 3].forEach(i => { const u = (t * .8 + i / 4) % 1; c.strokeStyle = `rgba(215,255,252,${(.6 * (1 - u)).toFixed(2)})`; c.lineWidth = 1.3; c.beginPath(); c.arc(X - 50 - 34 * u, H - 116 - 22 * u, 2 + 3 * u, 0, TAU); c.stroke(); }); }
    [0, W / 3, W * 2 / 3, W].forEach(x => { c.fillStyle = '#04161e'; c.fillRect(x - 6, 0, 12, H); c.fillStyle = 'rgba(140,226,240,.2)'; c.fillRect(x - 6, 0, 1.5, H); });
    c.fillStyle = lin(c, 0, H - 52, 0, H, [0, '#0b2c39'], [1, '#03131a']); c.beginPath(); c.moveTo(0, H - 34); c.lineTo(W * .12, H - 52); c.lineTo(W * .88, H - 52); c.lineTo(W, H - 34); c.lineTo(W, H); c.lineTo(0, H); c.fill();
    for (let i = 0; i < 34; i++) { const an = Math.sin(t * zw(i, .6, 2) + i * 5) > -.2; kreis(c, W * (.13 + .74 * i / 33), H - 34 + 14 * (i % 2), 3, an ? ['#ffa552', '#6fe6b1', '#7fe3f2'][i % 3] : '#17414f'); }
  }

  /* Tiefsee: dunkel, Scheinwerferkegel von oben, leuchtende Tiere, Grund */
  function tiefsee(c, W, H, t) {
    if (Kapitel.S) return raucher(c, W, H, t);
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#06283a'], [.5, '#031621'], [1, '#01080d']); c.fillRect(0, 0, W, H);
    [[.2, .06], [.74, -.08]].forEach(([x, w], i) => { const X = W * x, d = Math.sin(t * .17 + i * 2) * 60; c.fillStyle = lin(c, 0, 0, 0, H * .8, [0, 'rgba(255,240,190,.17)'], [1, 'rgba(255,240,190,0)']); c.beginPath(); c.moveTo(X - 8, 0); c.lineTo(X + 8, 0); c.lineTo(X + d + 170 + W * w, H * .8); c.lineTo(X + d - 170 + W * w, H * .8); c.fill(); });
    for (let i = 0; i < 70; i++) kreis(c, (W * wirr(i + 90) + 14 * Math.sin(t * .3 + i) + W) % W, (H * wirr(i + 7) + t * zw(i, 1, 4)) % H, zw(i, .7, 2), `rgba(140,255,225,${(.25 + .3 * Math.sin(t * zw(i, .5, 1.5) + i)).toFixed(2)})`);
    { const X = W * .46 + W * .16 * Math.sin(t * .11), l = Math.cos(t * .11) < 0, Y = H - 128 + 6 * Math.sin(t * .6); c.save(); c.translate(X, Y); if (l) c.scale(-1, 1); boot(c, 'nautika', 0, 0, .56, { licht: .42, neig: .1 }); c.restore(); }
    grund(c, W, H - 46, 60, '#12333e', '#02090d', 1); /* Wrack auf dem Grund */ bei(c, W * .66, H - 34, 1, -.13, () => { form(c, 'M-96 -8Q-78 -44 -70 -46L64 -34L92 -44Q84 -2 60 10H-70Z', '#0c2129', '#1a3d48', 2); form(c, 'M-34 -42V-104L-20 -96M22 -38V-78', null, '#0c2129', 6); form(c, 'M-60 -28H-46M-30 -26H-16M0 -23H14M30 -21H44', null, '#020a0e', 9); }); schein(c, W * .66 + 30, H - 58, 30, '#8dffe0', .25 + .15 * Math.sin(t)); qualle(c, W * .06, H * .72 + 10 * Math.sin(t * .6), 1, '#ff9ad0', t); qualle(c, W * .5, H * .88 + 8 * Math.sin(t * .5 + 1), .7, '#a9b8ff', t); qualle(c, W * .3, H * .9 + 7 * Math.sin(t * .7 + 3), .55, '#8dffe0', t);
    angler(c, W * .9 - 30 * Math.sin(t * .1), H * .85, .95, t); blasen(c, W, 0, H - 40, 16, t, 'rgba(180,240,250,.3)');
  }
  /* Auf dem Weg nach oben: unten noch dunkel, oben die Wasserlinie und Morgenlicht */
  function aufstieg(c, W, H, t) {
    if (Kapitel.S) return freiwasser(c, W, H, t);
    const s = document.querySelector('.modelle') ? 34 : 66; /* Auswahl: Wasserlinie über der Überschrift */ c.fillStyle = lin(c, 0, 0, 0, s + 12, [0, '#0c3547'], [.6, '#1d5a6b'], [1, '#e9b06f']); c.fillRect(0, 0, W, s + 14); schein(c, W * .5, s + 4, 150, '#ffd9a0', .55); c.fillStyle = lin(c, 0, s, 0, H, [0, '#1b8f9b'], [.35, '#0a5a6c'], [.75, '#052c3d'], [1, '#021520']); c.fillRect(0, s + 8, W, H);
    wellen(c, W, s + 2, t * .8, '#45bcbd', 5); wellen(c, W, s + 12, t * .6 + 2, '#1b8f9b', 5, 130); strahlen(c, W, s + 26, H * .75, t, .2); for (let i = 0; i < 14; i++) fisch(c, (W * wirr(i + 31) + t * zw(i, 10, 22)) % (W + 60) - 30, s + 60 + (H - s - 100) * wirr(i + 60), zw(i, .6, 1.2), i % 3 ? 'rgba(3,48,62,.7)' : 'rgba(255,190,110,.6)'); blasen(c, W, s + 24, H, 50, t * 2); wal(c, W + 320 - (t * 19 + W * .75) % (W + 640), H - 118, .92, t, '#2a8494', '#0c4a5b', true); schwarm(c, W, H - 90, t, 24, 'rgba(255,214,150,.5)', 32);
  }
  /* Bild links im Lauf: Himmel, Wasserlinie, Meer bis zur Tiefe tief; liefert Y(Höhe). oben: größte Höhe über Wasser. Danach c.restore() */
  function szene(c, B, H, t, { tief, oben = 20, boden = false, schiffX = 98 }) {
    const o = 60, u = H - 24, Y = h => h >= 0 ? o - Math.min(1, h / oben) * 34 : o - h / tief * (u - o); c.save(); c.beginPath(); c.roundRect(0, 0, B, H, 10); c.clip();
    c.fillStyle = lin(c, 0, 0, 0, o, [0, '#1b6d80'], [1, '#8fd0c6']); c.fillRect(0, 0, B, o + 6); c.fillStyle = lin(c, 0, o, 0, H, [0, '#1b9aa5'], [.4, '#07485a'], [1, '#021018']); c.fillRect(0, o + 5, B, H); wellen(c, B, o, t, '#38b3b8', 3, 70); strahlen(c, B, o + 8, 120, t, .2); blasen(c, B, o + 10, H, 12, t * 2); if (schiffX) schiff(c, schiffX, o - 2, .3); if (boden) grund(c, B, H - 22, 40, '#6d5a3c', '#241c12', 1); return Y;
  }

  /* Startseite: von der Oberfläche in die Tiefe, rechts läuft der Tiefenmesser mit */
  function tiefe(c, W, H, t, { boden, links, stufen }) {
    const s = boden - 34; c.fillStyle = lin(c, 0, 0, 0, s, [0, '#0a4055'], [.7, '#2b8c9c'], [1, '#7cc9c4']); c.fillRect(0, 0, W, s + 10); schein(c, links + 60, s - 40, 210, '#ffe3a6', .7);
    c.fillStyle = lin(c, 0, s, 0, H, [0, '#1b9aa5'], [.16, '#0b6478'], [.45, '#063247'], [.75, '#031621'], [1, '#010a10']); c.fillRect(0, s + 10, W, H - s);
    wellen(c, W, s, t * .8, '#45bcbd', 6); schiff(c, links + (W - links) * .5, s - 2 + 3 * Math.sin(t * .8), Math.min(.95, (W - links) / 520)); wellen(c, W, s + 14, t * .6 + 2, '#1b9aa5', 6, 130); strahlen(c, W, s + 30, H * .34, t, .16); blasen(c, W, s + 40, H - 60, 46, t);
    for (let i = 0; i < 22; i++) fisch(c, (W * wirr(i + 31) + t * zw(i, 10, 24)) % (W + 60) - 30, s + 50 + (H - s) * .34 * wirr(i + 60), zw(i, .6, 1.3), i % 3 ? 'rgba(3,48,62,.7)' : 'rgba(255,190,110,.6)');
    for (let i = 0; i < 40; i++) { const y = H * zw(i + 5, .5, .97); kreis(c, W * wirr(i + 90) + 10 * Math.sin(t * .3 + i), y, zw(i, .8, 2.2), `rgba(140,255,225,${(.25 + .3 * Math.sin(t * zw(i, .5, 1.5) + i)).toFixed(2)})`); }
    const [a, b] = stufen.map(x => x.frei); grund(c, W, H - 40, 60, '#0c2b35', '#02090d', 1);
    if (a && a.b > 220) { const x = a.x + a.b * .48, y = a.y + a.h * .5 + 8 * Math.sin(t * .5); [0, 1, 2].forEach(i => { const u = (t * .3 + i / 3) % 1; c.strokeStyle = `rgba(150,240,250,${(.5 * (1 - u)).toFixed(2)})`; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y, 60 + 130 * u, 40 + 90 * u, 0, 0, TAU); c.stroke(); }); boot(c, 'nautika', x, y, Math.min(1, a.b / 330), { neig: .16, licht: .25 }); }
    if (b && b.b > 220) { qualle(c, b.x + b.b * .16, b.y + 50 + 9 * Math.sin(t * .7), 1.1, '#ff9ad0', t); qualle(c, b.x + b.b * .36, b.y + 10 + 9 * Math.sin(t * .6 + 2), .7, '#a9b8ff', t); angler(c, b.x + b.b * .5, b.y + b.h * .6 + 6 * Math.sin(t * .6), Math.min(1.5, b.b / 210), t); }
    const x = W - 13, G = Math.max(...stufen.map(q => q.frei.y + q.frei.h), s + 400), je = (G - s) / 8; c.font = '600 12px Consolas, monospace'; c.textAlign = 'right'; c.strokeStyle = c.fillStyle = 'rgba(225,252,255,.75)'; c.lineWidth = 1.5; for (let i = 0; i <= 40; i++) { const y = s + i * je / 5, g = i % 5 === 0; c.beginPath(); c.moveTo(W, y); c.lineTo(x + (g ? -6 : 3), y); c.stroke(); if (g) c.fillText(i ? '−' + (i / 5 * 500 >= 1000 ? (i / 5 * 500 / 1000 | 0) + '\u00a0' + String(i / 5 * 500 % 1000).padStart(3, '0') : i / 5 * 500) + '\u00a0m' : '0\u00a0m', x - 10, y + 4); }
  }

  /* Kartenbilder, gezeichnet in 360 × 170 und mittig in die Fläche eingepasst */
  const karte = (c, W, H, male) => { const g = Math.max(W / 360, H / 170); c.save(); c.beginPath(); c.rect(0, 0, W, H); c.clip(); c.translate(W / 2 - 180 * g, H / 2 - 85 * g); c.scale(g, g); male(); c.restore(); }, wasser = (c, o, u) => { c.fillStyle = lin(c, 0, 0, 0, 170, [0, o], [1, u]); c.fillRect(0, 0, 360, 170); };
  function auswahl(c, W, H, key) {
    karte(c, W, H, () => {
      if (key === 'boje') { wasser(c, '#3fbcc0', '#0c5f73'); strahlen(c, 360, 0, 170, 1, .3); grund(c, 360, 154, 40, '#d8bd84', '#7f6538', 2); fisch(c, 70, 60, 1.1, '#ffcf5a'); fisch(c, 98, 78, .8, '#ffcf5a'); fisch(c, 290, 110, 1, '#ff8fb3'); return kapsel(c, key, 180, 90, .98, { seil: 0 }); }
      if (key === 'glocke') { wasser(c, '#127f93', '#042c3d'); strahlen(c, 360, 0, 130, 2, .2); form(c, 'M360 170V84Q322 92 306 124Q270 132 246 170Z', '#04202c'); for (let i = 0; i < 8; i++) fisch(c, 24 + 80 * wirr(i), 30 + 40 * wirr(i + 9), .55, 'rgba(190,240,245,.6)'); return kapsel(c, key, 180, 92, .98, { seil: 0 }); }
      if (key === 'lot') { wasser(c, '#06283a', '#01080d'); for (let i = 0; i < 26; i++) kreis(c, 360 * wirr(i), 170 * wirr(i + 40), zw(i, .7, 1.8), 'rgba(140,255,225,.55)'); grund(c, 360, 158, 30, '#0d2a34', '#02090d', 0); angler(c, 70, 112, .55, 1); schein(c, 180, 90, 110, '#ffe9a8', .3); return kapsel(c, key, 188, 90, .92, { seil: 0 }); }
      if (key === 'seepferd') { wasser(c, '#46c6c6', '#0f7386'); strahlen(c, 360, 0, 170, 1, .3); grund(c, 360, 150, 40, '#e4c98d', '#8f7440', 2); [[40, '#ff7f6b'], [62, '#ffb35c'], [318, '#ff8fb3']].forEach(([x, f], i) => form(c, `M${x} 156q-14 -20 -8 -38M${x} 156q0 -26 4 -46M${x} 156q14 -14 16 -34`, null, f, 7 - i)); fisch(c, 292, 40, 1.1, '#ffcf5a'); fisch(c, 322, 58, .8, '#ffcf5a'); boot(c, key, 182, 84, .98); }
      else if (key === 'nautika') { wasser(c, '#127f93', '#042c3d'); strahlen(c, 360, 0, 130, 2, .2); form(c, 'M0 170V96Q34 90 52 120Q92 128 118 156L150 170Z', '#04202c'); for (let i = 0; i < 9; i++) fisch(c, 262 + 80 * wirr(i), 18 + 34 * wirr(i + 9), .55, 'rgba(190,240,245,.6)'); boot(c, key, 176, 88, .96, { licht: .4 }); }
      else { wasser(c, '#06283a', '#01080d'); for (let i = 0; i < 26; i++) kreis(c, 360 * wirr(i), 170 * wirr(i + 40), zw(i, .7, 1.8), 'rgba(140,255,225,.55)'); grund(c, 360, 156, 30, '#0d2a34', '#02090d', 0); qualle(c, 40, 42, .7, '#ff9ad0', 1); boot(c, key, 170, 88, .92, { licht: .55 }); }
    });
  }
  const KARTEN = {
    funkstille: c => { wasser(c, '#06323a', '#021419'); const x = 180, y = 88; [26, 52, 78, 104].forEach(r => { c.strokeStyle = 'rgba(111,230,177,.38)'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }); form(c, 'M40 88H320M180 0V170', null, 'rgba(111,230,177,.25)', 1.2); c.fillStyle = 'rgba(111,230,177,.2)'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 104, -.95, -.25); c.fill(); form(c, 'M180 88L280 60', null, '#8dffc9', 2.5); [[214, 40, .35], [224, 58, .5], [234, 76, .7], [244, 94, 1]].forEach(([a, b, q]) => { schein(c, a, b, 20, '#ffa552', q); kreis(c, a, b, 4.500, `rgba(255,200,130,${q})`); }); },
    luft: c => { wasser(c, '#0c4a5c', '#03202c'); c.lineCap = 'butt'; [[Math.PI, Math.PI * 1.25, '#ff8f8f'], [Math.PI * 1.27, Math.PI * 1.55, '#ffa552'], [Math.PI * 1.57, TAU, '#6fe6b1']].forEach(([a, b, f]) => { c.strokeStyle = f; c.lineWidth = 17; c.beginPath(); c.arc(180, 132, 88, a, b); c.stroke(); }); form(c, 'M180 132L122 84', null, '#effcff', 6); kreis(c, 180, 132, 11, '#effcff'); blasen(c, 360, 0, 170, 18, 3); },
    rendezvous: c => { wasser(c, '#042231', '#010b11'); kegel(c, 0, 0, 0, 0); form(c, 'M24 18L206 96M24 158L206 96', null, 'rgba(255,224,102,.55)', 2.5); schein(c, 92, 46, 50, '#ffa552', .7); kasten(c, 74, 26, 34, 38, 14, '#ffa552'); fenster(c, 91, 44, 7); boot(c, 'nautika', 274, 108, .52, { neig: -.12 }); schein(c, 206, 96, 36, '#ffe066', .8); kreis(c, 206, 96, 5, '#fff7cf'); },
    auftauchen: c => { c.fillStyle = lin(c, 0, 0, 0, 74, [0, '#2b8c9c'], [1, '#bfe6d6']); c.fillRect(0, 0, 360, 80); c.fillStyle = lin(c, 0, 74, 0, 170, [0, '#1b9aa5'], [1, '#063f52']); c.fillRect(0, 74, 360, 100); strahlen(c, 360, 80, 90, 1, .3); boot(c, 'nautika', 150, 88, .7, { neig: -.3 }); wellen(c, 360, 92, 1, 'rgba(56,179,184,.55)', 4); c.fillStyle = 'rgba(27,154,165,.55)'; c.fillRect(0, 130, 360, 40); bei(c, 288, 34, .8, 0, () => { form(c, 'M-24 -6Q-16 -20 8 -18Q28 -14 28 2Q20 12 -10 10L-60 -4V-12Z', '#ffa552'); form(c, 'M-44 -26H48M4 -26V-16', null, '#17394a', 3); kasten(c, 8, -12, 16, 10, 4, '#17394a'); }); },
  };
  return { LEUTE, lin, schein, kreis, oval, form, kasten, boot, schiff, flugzeug, fisch, blasen, strahlen, wellen, grund, kapsel, heli, wolke, bohrinsel, szene, leitstand, tiefsee, aufstieg, tiefe, auswahl, karten: Object.fromEntries(Object.entries(KARTEN).map(([k, f]) => [k, (c, W, H) => karte(c, W, H, () => f(c))])) };
})();
