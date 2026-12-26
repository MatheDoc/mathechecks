'use strict';
/* Alles Gezeichnete der Bude: die drei Räder, Kulissen, Kartenbilder, Schlange und Kassenlauf, dazu die Personen (../kapitel-baustein/leute.js).
   Schulfest: warmer Sommerabend. Oktoberfest: blaue Nacht. Las Vegas: Neon. Unbewegtes liegt in speicher(). Braucht kapitel.js. */
const BudeBilder = (() => {
  const TAU = 2 * Math.PI, { wirr } = Kapitel, { zahl, eur } = Kern;
  const F = { gold: '#ffc94d', pink: '#ff4f79', tuerkis: '#35e0d0', creme: '#fff3dc', dunkel: '#1a1330', gain: '#5fe39a', loss: '#ff7a8a', text: '#fff8ef', dim: '#a99dbd' }, BIRNEN = [F.gold, F.pink, F.tuerkis, F.creme];
  const lin = (c, x0, y0, x1, y1, ...st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; };
  const strahl = (c, x, y, r, ...st) => { const g = c.createRadialGradient(x, y, 0, x, y, r); st.forEach(([p, f]) => g.addColorStop(p, f)); return g; };
  const kreis = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); }, kasten = (c, x, y, b, h, r) => { c.beginPath(); c.roundRect(x, y, b, h, r); };
  const zug = (c, ...p) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); };
  const hexa = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
  const stern = (c, x, y, r) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } c.closePath(); };
  /* Unbewegtes einmal zeichnen und danach nur noch kopieren. Neu nur, wenn sich Größe, Auflösung oder Lage (p) ändern oder der Browser den Inhalt verwirft. */
  function speicher(male) {
    let key = '', bild = null;
    return (c, W, H, ...p) => {
      const f = Math.abs(c.getTransform().a) || 1, k = [W, H, f.toFixed(3), ...p].join();
      if (k !== key) { const l = document.createElement('canvas'); l.width = Math.ceil(W * f); l.height = Math.ceil(H * f); l.addEventListener('contextlost', () => { if (bild === l) key = ''; }); const x = l.getContext('2d'); x.scale(f, f); male(x, W, H, ...p); bild = l; key = k; }
      c.drawImage(bild, 0, 0, W, H);
    };
  }

  /* ================= Räder ================= */
  const ART = {
    konfetti: { niete: ['#fff3dc', '#ffdbe5'], trost: '#25b8ab', rand: '#e8386a', schrift: '#08302c', nabe: '#ff4f79' },
    disco: { niete: ['#2a1e5c', '#3b2b7e'], trost: '#ff5fd2', rand: '#aeb7cf', schrift: '#3a0630', nabe: '#d7def0' },
    loewe: { niete: ['#7d4420', '#935829'], trost: '#f3e3c0', rand: '#d9812b', schrift: '#4a2810', nabe: '#f0b04a' },
  };
  /* Felder: 0 Niete, 1 Trostpreis, 2 Hauptgewinn; der Hauptgewinn liegt auf Feld 0, die Trostpreise verteilt */
  const felder = (N, k, h = 1) => { const L = Array(N).fill(0);
    /* mehrere (oder keine) Hauptgewinnfelder: alle Gewinnfelder gleichmäßig verteilt, die Hauptgewinne gleichmäßig darunter */
    if (h !== 1) { const g = k + h; for (let j = 0; j < g; j++) L[Math.floor(j * N / g)] = Math.floor((j + 1) * h / g) > Math.floor(j * h / g) ? 2 : 1; return L; }
    L[0] = 2; for (let j = 0; j < k; j++) L[1 + Math.floor((j + .5) * (N - 1) / k)] = 1; return L; };
  /* r: { key, N, k, h } mit k Trostpreisen und h Hauptgewinnen (ohne Angabe 1); dreh in Umdrehungen, Zeiger oben; o.a, o.t: Beträge auf den Feldern, o.licht: wandernde Lämpchen */
  function rad(c, x, y, R, r, dreh = 0, o = {}) {
    const A = ART[r.key], w = TAU / r.N, q = R * .86; c.save(); c.translate(x, y); c.lineJoin = 'round';
    if (r.key === 'loewe') { c.fillStyle = '#a4561a'; for (let i = 0; i < 26; i++) { const a = i * TAU / 26; zug(c, [R * .93 * Math.cos(a - .16), R * .93 * Math.sin(a - .16)], [R * 1.1 * Math.cos(a), R * 1.1 * Math.sin(a)], [R * .93 * Math.cos(a + .16), R * .93 * Math.sin(a + .16)]); c.fill(); } }
    kreis(c, 0, 0, R); c.fillStyle = lin(c, -R, -R, R, R, [0, A.rand], [.5, A.rand], [1, '#2a1630']); c.fill(); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = Math.max(1, R / 70); c.stroke();
    c.save(); c.rotate(dreh * TAU);
    felder(r.N, r.k, r.h).forEach((art, i) => {
      const a = i * w - Math.PI / 2 - w / 2; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, q, a, a + w); c.closePath(); c.fillStyle = art === 2 ? F.gold : art ? A.trost : A.niete[i % 2]; c.fill(); c.strokeStyle = 'rgba(20,8,30,.5)'; c.stroke();
      if (!art) return; c.save(); c.rotate(i * w); c.textAlign = 'center'; const s = Math.min(R * .16, q * w * .34);
      if (art === 2) { c.fillStyle = '#c22a4e'; stern(c, 0, -q * .84, R * .085); c.fill(); }
      const text = art === 2 ? o.a : o.t; if (text != null && R > 60) { c.fillStyle = art === 2 ? '#4a2a00' : A.schrift; const t = eur(text); c.font = `800 ${s}px Bahnschrift, system-ui`; const m = c.measureText(t).width, platz = q * .62 * w * .9; if (m > platz) { c.rotate(-Math.PI / 2); c.textAlign = 'center'; c.fillText(t, q * (art === 2 ? .52 : .68), s * .36); } else c.fillText(t, 0, -q * (art === 2 ? .6 : .72)); }
      c.restore();
    });
    /* Nabe: Stern, Spiegelkugel oder Löwenkopf; der Löwe dreht sich nicht mit */
    const n = R * .2; if (r.key !== 'loewe') { kreis(c, 0, 0, n); c.fillStyle = strahl(c, -n * .4, -n * .4, n * 1.6, [0, '#ffffff'], [.4, A.nabe], [1, '#3a2350']); c.fill(); c.stroke(); }
    if (r.key === 'konfetti') { c.fillStyle = F.creme; stern(c, 0, 0, n * .7); c.fill(); }
    if (r.key === 'disco') { c.save(); kreis(c, 0, 0, n); c.clip(); c.strokeStyle = 'rgba(40,30,90,.55)'; c.lineWidth = Math.max(.6, R / 160); for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(-n, i * n * .3); c.lineTo(n, i * n * .3); c.moveTo(i * n * .3, -n); c.quadraticCurveTo(i * n * .42, 0, i * n * .3, n); c.stroke(); } c.restore(); }
    c.restore();
    if (r.key === 'loewe') {
      const m = R * .24; c.fillStyle = '#a4561a'; for (let i = 0; i < 14; i++) { const a = i * TAU / 14; kreis(c, m * .86 * Math.cos(a), m * .86 * Math.sin(a), m * .34); c.fill(); } kreis(c, 0, 0, m * .8); c.fillStyle = strahl(c, -m * .3, -m * .3, m * 1.4, [0, '#ffd98a'], [1, '#d98a30']); c.fill();
      c.fillStyle = '#2a1408'; kreis(c, -m * .3, -m * .16, m * .1); c.fill(); kreis(c, m * .3, -m * .16, m * .1); c.fill(); zug(c, [-m * .15, m * .1], [m * .15, m * .1], [0, m * .28]); c.closePath(); c.fill(); c.strokeStyle = '#2a1408'; c.lineWidth = Math.max(.8, R / 90); c.beginPath(); c.moveTo(-m * .3, m * .38); c.quadraticCurveTo(-m * .1, m * .55, 0, m * .28); c.quadraticCurveTo(m * .1, m * .55, m * .3, m * .38); c.stroke();
    }
    for (let i = 0; i < 24; i++) { const a = i * TAU / 24 + .13, an = (i + (o.licht || 0)) % 2; c.fillStyle = r.key === 'konfetti' ? BIRNEN[i % 4] : an ? '#fff' : F.gold; kreis(c, R * .93 * Math.cos(a), R * .93 * Math.sin(a), Math.max(1.1, R * .026)); c.fill(); }
    c.fillStyle = '#f0405f'; c.strokeStyle = '#fff'; c.lineWidth = Math.max(1, R / 60); zug(c, [0, -R * .78], [-R * .09, -R * 1.06], [R * .09, -R * 1.06]); c.closePath(); c.fill(); c.stroke(); c.restore();
  }
  /* Drehwinkel des Laufs: Das Rad läuft aus und bleibt auf einem Feld der Art des letzten Drehs stehen */
  const auslauf = (r, letzte, u) => { const L = felder(r.N, r.k, r.h), i = L.indexOf(letzte); return (9 - i / r.N) * (1 - (1 - u) ** 2); };

  /* Radbild der Auswahlkarte: Rad vor Lichtschein, Felder nur als Muster (die echten Zahlen zieht das Kapitel) */
  function radkarte(c, W, H, key) {
    const G = { konfetti: ['#ff8f7a', '#7a2f5e'], disco: ['#7a4fe0', '#1c1145'], loewe: ['#f0a03c', '#5a2414'] }[key]; c.fillStyle = strahl(c, W / 2, H * .5, W * .62, [0, G[0]], [1, G[1]]); c.fillRect(0, 0, W, H);
    for (let i = 0; i < 46; i++) { c.save(); c.translate(wirr(i + 3) * W, wirr(i + 90) * H); c.rotate(wirr(i) * 6); c.globalAlpha = .55; c.fillStyle = key === 'loewe' ? '#ffdf9a' : BIRNEN[i % 4]; if (key === 'konfetti') c.fillRect(-4, -2, 8, 4); else { kreis(c, 0, 0, key === 'disco' ? 1 + 5 * wirr(i + 7) : 1.6); c.globalAlpha = key === 'disco' ? .22 : .5; c.fill(); } c.restore(); }
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(W / 2, H - 5, 60, 6, 0, 0, TAU); c.fill(); c.fillStyle = '#3a2333'; zug(c, [W / 2 - 34, H - 4], [W / 2 - 5, H * .5], [W / 2 + 5, H * .5], [W / 2 + 34, H - 4], [W / 2 + 25, H - 4], [W / 2, H * .62], [W / 2 - 25, H - 4]); c.closePath(); c.fill();
    rad(c, W / 2, H * .49, H * .4, { key, N: 12, k: 3 });
  }

  /* ================= Bausteine der Kulissen ================= */
  /* Lichterkette von (x0, y0) nach (x1, y1) mit Durchhang; wimpel: Stoffdreiecke statt Birnen */
  function kette(c, x0, y0, x1, y1, sag, t, ph, wimpel) {
    const O = u => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + sag * 4 * u * (1 - u)], n = Math.max(4, Math.round(Math.abs(x1 - x0) / (wimpel ? 34 : 46))); c.strokeStyle = 'rgba(255,240,220,.3)'; c.lineWidth = 1; c.beginPath(); for (let j = 0; j <= 30; j++) c.lineTo(...O(j / 30)); c.stroke();
    for (let j = 0; j < n; j++) { const [x, y] = O((j + .5) / n), f = BIRNEN[(j + ph) % 4];
      if (wimpel) { const s = 2.5 * Math.sin(t * 1.4 + j * .8 + ph); c.fillStyle = f; zug(c, [x - 9, y], [x + 9, y], [x + s, y + 19]); c.closePath(); c.fill(); }
      else { const h = .6 + .4 * Math.sin(t * 2.2 + j * 1.9 + ph); c.fillStyle = hexa(f, .17 * h); kreis(c, x, y + 4, 11); c.fill(); c.fillStyle = hexa(f, .45 + .55 * h); kreis(c, x, y + 4, 3); c.fill(); } }
  }
  function baum(c, x, G, s, f) { c.fillStyle = '#2a1826'; c.fillRect(x - 5 * s, G - 60 * s, 10 * s, 60 * s); [[0, -112, 42], [-30, -84, 32], [30, -86, 34], [4, -76, 36]].forEach(([a, b, r]) => { kreis(c, x + a * s, G + b * s, r * s); c.fillStyle = lin(c, x - 40 * s, G - 150 * s, x + 40 * s, G - 40 * s, [0, f], [1, '#22182f']); c.fill(); }); }
  function mensch(c, x, G, s, i) { const kl = ['#ff7a5c', '#35b8c8', '#ffc94d', '#8f6fe0', '#5fbf7a', '#f06fa0'][i % 6], hz = ['#3a2418', '#7a4a24', '#1c1412', '#c98f4a'][i % 4], ht = ['#f0c9a4', '#c98f68', '#8a5a3c', '#e8b88f'][(i * 3 + 1) % 4], h = 46 * s * (.86 + .28 * wirr(i + 5)); c.fillStyle = '#2b2440'; kasten(c, x - 6 * s, G - h * .45, 5 * s, h * .45, 2 * s); c.fill(); kasten(c, x + 1 * s, G - h * .45, 5 * s, h * .45, 2 * s); c.fill(); c.fillStyle = kl; kasten(c, x - 8.5 * s, G - h * .84, 17 * s, h * .46, 6 * s); c.fill(); c.fillStyle = ht; kreis(c, x, G - h, 6.6 * s); c.fill(); c.fillStyle = hz; c.beginPath(); c.arc(x, G - h - 1 * s, 7 * s, Math.PI * .95, Math.PI * 2.05); c.fill(); }
  /* Bude mit gestreiftem Dach und Rad; (x, G) ist die Mitte am Boden, etwa 300·s breit */
  function bude(c, x, G, s, t, r = { key: 'konfetti', N: 12, k: 3 }) {
    c.save(); c.translate(x, G); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(0, 2, 170, 12, 0, 0, TAU); c.fill();
    c.fillStyle = lin(c, 0, -210, 0, 0, [0, '#6b2f4a'], [1, '#3a1b35']); c.fillRect(-138, -200, 276, 200); c.fillStyle = strahl(c, 0, -118, 170, [0, 'rgba(255,214,130,.9)'], [.6, 'rgba(255,150,90,.35)'], [1, 'rgba(255,120,80,0)']); c.fillRect(-138, -200, 276, 200);
    c.fillStyle = '#4a2338'; c.fillRect(-146, -204, 12, 204); c.fillRect(134, -204, 12, 204); rad(c, 0, -112, 72, r, t * .04, { licht: Math.floor(t * 2) });
    c.fillStyle = lin(c, 0, -46, 0, 0, [0, '#c24468'], [1, '#7a2446']); c.fillRect(-152, -40, 304, 40); c.fillStyle = '#ffe2b0'; c.fillRect(-156, -46, 312, 8);
    for (let i = 0; i < 10; i++) { const a = -160 + i * 32; c.fillStyle = i % 2 ? '#fff3dc' : '#e8386a'; zug(c, [a * .86, -246], [(a + 32) * .86, -246], [a + 32, -200], [a, -200]); c.closePath(); c.fill(); c.beginPath(); c.arc(a + 16, -200, 16, 0, Math.PI); c.fill(); }
    kasten(c, -88, -292, 176, 42, 8); c.fillStyle = '#2a1636'; c.fill(); c.strokeStyle = F.gold; c.lineWidth = 3; c.stroke(); c.fillStyle = F.gold; c.font = '800 27px Bahnschrift, system-ui'; c.textAlign = 'center'; c.fillText('DIE BUDE', 0, -261);
    for (let i = 0; i < 9; i++) { c.fillStyle = hexa(i % 2 ? F.gold : '#ffffff', .55 + .45 * Math.sin(t * 3 + i * 2)); kreis(c, -80 + i * 20, -292, 2.6); c.fill(); } c.restore();
  }
  function dosen(c, x, G, s) { for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) { const X = x + (i - (3 - r) / 2) * 21 * s, Y = G - (r + 1) * 25 * s; c.fillStyle = lin(c, X - 9 * s, 0, X + 9 * s, 0, [0, '#f4f6fb'], [.4, BIRNEN[(r + i) % 3]], [1, '#3a2350']); kasten(c, X - 9 * s, Y, 18 * s, 24 * s, 2 * s); c.fill(); } }

  /* ================= Schulfest ================= */
  /* xs: linker Rand der Schule; auf der Startseite steht sie rechts von der Bude, links ist es dunkler für den Text */
  const schulfestFest = speicher((c, W, H, G, xs = 0) => {
    c.fillStyle = lin(c, 0, 0, 0, G, [0, '#231d4a'], [.42, '#5d3568'], [.74, '#c25d62'], [.94, '#f5a45e'], [1, '#ffc478']); c.fillRect(0, 0, W, G + 1); c.fillStyle = strahl(c, W * .64, G - 8, 330, [0, 'rgba(255,236,170,.9)'], [.12, 'rgba(255,214,140,.5)'], [1, 'rgba(255,170,110,0)']); c.fillRect(0, 0, W, G);
    c.fillStyle = 'rgba(255,190,160,.16)'; for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(wirr(i + 2) * W, G * (.2 + .5 * wirr(i + 30)), 90 + 90 * wirr(i), 6 + 5 * wirr(i + 9), 0, 0, TAU); c.fill(); }
    c.fillStyle = '#5a3458'; c.beginPath(); c.moveTo(0, G); for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, G - 24 - 13 * Math.sin(x / 150) - 8 * Math.sin(x / 61)); c.lineTo(W + 20, G); c.fill();
    /* Schule: Hauptbau mit Uhr, zwei Flügel, erleuchtete Fenster */
    const x0 = xs || W * .04, b = xs ? 330 : Math.min(470, W * .34), h = 112, nf = Math.round(b / 42); c.fillStyle = lin(c, x0, 0, x0 + b, 0, [0, '#3a2447'], [1, '#6e4058']); c.fillRect(x0, G - h, b, h); c.fillRect(x0 + b * .36, G - h - 46, b * .28, 50); c.fillStyle = '#2b1a38'; zug(c, [x0 + b * .34, G - h - 44], [x0 + b * .5, G - h - 80], [x0 + b * .66, G - h - 44]); c.closePath(); c.fill(); c.fillRect(x0 - 5, G - h - 5, b * .36 + 5, 7); c.fillRect(x0 + b * .64, G - h - 5, b * .36 + 5, 7);
    for (let r = 0; r < 2; r++) for (let i = 0; i < nf; i++) { const X = x0 + 14 + i * (b - 24) / nf; c.fillStyle = wirr(i + r * 20) > .35 ? '#ffd98c' : '#4d3357'; c.fillRect(X, G - h + 16 + r * 42, 22, 25); c.fillStyle = 'rgba(40,20,50,.6)'; c.fillRect(X + 10, G - h + 16 + r * 42, 2, 25); }
    kreis(c, x0 + b * .5, G - h - 24, 13); c.fillStyle = '#ffeec8'; c.fill(); c.strokeStyle = '#2b1a38'; c.lineWidth = 2; c.stroke(); zug(c, [x0 + b * .5, G - h - 33], [x0 + b * .5, G - h - 24], [x0 + b * .5 + 7, G - h - 20]); c.stroke();
    if (xs) baum(c, xs - 8, G + 4, .9, '#6f5a4e'); else { baum(c, W * .42, G + 4, .95, '#6f5a4e'); baum(c, W * .975, G + 6, 1.25, '#7a5a48'); baum(c, W * .02, G + 6, 1.1, '#4f3a52'); }
    c.fillStyle = lin(c, 0, G, 0, H, [0, '#6b7a48'], [Math.min(.9, 60 / Math.max(61, H - G)), '#3c4a3c'], [1, '#1a1c30']); c.fillRect(0, G, W, H - G); for (let i = 0; i < 260; i++) { const X = wirr(i + 11) * W, Y = G + 8 + wirr(i + 60) * (H - G); c.strokeStyle = 'rgba(210,220,140,.16)'; c.lineWidth = 1; zug(c, [X, Y], [X + 2, Y - 6]); c.stroke(); }
    c.fillStyle = lin(c, 0, G, 0, G + 40, [0, 'rgba(255,190,110,.4)'], [1, 'rgba(255,190,110,0)']); c.fillRect(0, G, W, 40);
    if (xs) { c.fillStyle = lin(c, 0, 0, xs - 330, 0, [0, 'rgba(24,18,48,.78)'], [.7, 'rgba(24,18,48,.66)'], [1, 'rgba(24,18,48,0)']); c.fillRect(0, 0, W, G + 1); }
  });
  /* Während der Partie bewegt sich nur wenig: Wimpel und Lichter, oben bleibt es ruhig */
  function schulfest(c, W, H, t) {
    const partie = !!Kapitel.S, G = H - 74; schulfestFest(c, W, H, G); if (!partie) { kette(c, -10, 8, W * .55, 14, 26, t, 0, true); kette(c, W * .55, 14, W + 10, 4, 24, t, 2, true); }
    c.globalAlpha = partie ? .5 : 1; kette(c, W * .36, G - 86, W * .72, G - 96, 20, t, 1); kette(c, W * .72, G - 96, W * 1.02, G - 84, 20, t, 3); c.globalAlpha = 1; for (let i = 0; i < 9; i++) mensch(c, W * .46 + i * W * .055 + 5 * Math.sin(t * .3 + i), G + 16 + 10 * wirr(i), .9, i);
  }

  /* ================= Oktoberfest und Las Vegas (Startseite) ================= */
  const nachtFest = speicher((c, W, H) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#1a1c30'], [.14, '#0a1734'], [.7, '#17386a'], [1, '#160a28']); c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; for (let i = 0; i < 100; i++) { c.globalAlpha = .15 + .5 * wirr(i + 4); c.fillRect(wirr(i) * W, 40 + wirr(i + 300) * H * .7, 1.6, 1.6); } c.globalAlpha = 1;
    [[.0, 460, 210], [.36, 360, 170]].forEach(([u, b, h], k) => { const x = W * u, Y = H - 46; c.fillStyle = '#0b1530'; zug(c, [x, Y], [x, Y - h * .5], [x + b / 2, Y - h], [x + b, Y - h * .5], [x + b, Y]); c.closePath(); c.fill(); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? 'rgba(220,234,255,.32)' : 'rgba(60,120,220,.4)'; zug(c, [x + b / 2, Y - h], [x + i * b / 8, Y - h * .5], [x + (i + 1) * b / 8, Y - h * .5]); c.closePath(); c.fill(); } for (let i = 0; i * 44 < b - 50; i++) { c.fillStyle = `rgba(255,209,102,${.3 + .5 * wirr(i + k * 9)})`; c.fillRect(x + 22 + i * 44, Y - h * .34, 25, 24); } });
  });
  function oktoberfest(c, W, H, t, { x, y, b, h }) {
    nachtFest(c, W, H); if (b < 200) return; const R = Math.min(b * .4, h * .42), mx = x + b * .5, my = y + h * .46;
    c.fillStyle = strahl(c, mx, my, R * 1.6, [0, 'rgba(120,170,255,.28)'], [1, 'rgba(120,170,255,0)']); c.fillRect(mx - R * 1.6, my - R * 1.6, R * 3.2, R * 3.2); c.strokeStyle = '#8fb0e6'; c.lineWidth = 5; zug(c, [mx - R * .5, my + R * 1.3], [mx, my], [mx + R * .5, my + R * 1.3]); c.stroke(); c.lineWidth = 3; kreis(c, mx, my, R); c.stroke(); kreis(c, mx, my, R * .86); c.lineWidth = 1.5; c.stroke();
    for (let k = 0; k < 12; k++) { const a = t * .1 + k * TAU / 12, X = mx + R * Math.cos(a), Y = my + R * Math.sin(a); c.strokeStyle = 'rgba(160,190,240,.6)'; zug(c, [mx, my], [X, Y]); c.stroke(); c.fillStyle = BIRNEN[k % 4]; c.beginPath(); c.arc(X, Y + 5, 9, 0, Math.PI); c.fill(); c.fillRect(X - 9, Y + 2, 18, 3); }
    for (let k = 0; k < 48; k++) { const a = k * TAU / 48; c.fillStyle = hexa(k % 2 ? '#ffd166' : '#ffffff', .4 + .6 * (.5 + .5 * Math.sin(t * 3 + k))); kreis(c, mx + R * Math.cos(a), my + R * Math.sin(a), 1.9); c.fill(); }
  }
  const vegasFest = speicher((c, W, H) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#160a28'], [.45, '#3a0f4a'], [.8, '#8a1f5e'], [1, '#1a0a1e']); c.fillRect(0, 0, W, H); const G = H - 38;
    for (let i = 0; i < 30; i++) { const b = 40 + 50 * wirr(i + 8), x = i * W / 30 - 10, h = 60 + 190 * wirr(i + 40) * (.5 + .5 * Math.sin(i)); c.fillStyle = '#1a0a2a'; c.fillRect(x, G - h, b, h); for (let r = 0; r * 13 < h - 16; r++) for (let k = 0; k * 11 < b - 12; k++) if (wirr(i * 97 + r * 13 + k) > .5) { c.fillStyle = hexa(['#ffd166', '#ff5fd2', '#5fe0ff'][i % 3], .55); c.fillRect(x + 6 + k * 11, G - h + 8 + r * 13, 5, 6); } } c.fillStyle = '#12071a'; c.fillRect(0, G, W, H - G);
  });
  function vegas(c, W, H, t, { x, y, b, h }) {
    vegasFest(c, W, H); if (b < 200) return; const mx = x + b / 2, my = y + h * .42, n = .8 + .2 * Math.sin(t * 2.3), B = Math.min(b * .86, 310); c.fillStyle = '#2a1236'; c.fillRect(mx - 70, my, 8, h * .62); c.fillRect(mx + 62, my, 8, h * .62);
    c.fillStyle = strahl(c, mx, my, B * .8, [0, `rgba(255,95,210,${.32 * n})`], [1, 'rgba(255,95,210,0)']); c.fillRect(mx - B, my - B * .8, 2 * B, B * 1.6); kasten(c, mx - B / 2, my - 62, B, 124, 40); c.fillStyle = '#1c0a2c'; c.fill(); c.save(); c.shadowColor = '#ff5fd2'; c.shadowBlur = 16 * n; c.strokeStyle = '#ff8fe0'; c.lineWidth = 4; c.stroke(); c.shadowColor = '#5fe0ff'; c.fillStyle = '#c6f5ff'; c.textAlign = 'center'; c.font = `800 ${B * .15}px Bahnschrift, system-ui`; c.fillText('LAS VEGAS', mx, my + 4); c.shadowColor = F.gold; c.fillStyle = F.gold; c.font = `700 ${B * .065}px Bahnschrift, system-ui`; c.fillText('★  KASINO  ★', mx, my + 36); c.restore();
    for (let i = 0; i < 26; i++) { const a = i * TAU / 26; c.fillStyle = (i + Math.floor(t * 3)) % 2 ? '#fff' : F.gold; kreis(c, mx + (B / 2 + 12) * Math.cos(a), my + 78 * Math.sin(a), 2.8); c.fill(); }
  }
  /* Startseite, Stufe 1: Schulfest mit der Bude im Kopf, neben den Karten das Dosenwerfen */
  function schulhof(c, W, H, t, { G, x, frei }) {
    const s = Math.min(1, (G - 96) / 300, (W - x - 30) / 420); schulfestFest(c, W, H, G, Math.round(x + 480 * s)); kette(c, -10, -8, W * .5, -6, 9, t, 0, true); kette(c, W * .5, -6, W + 10, -8, 9, t, 2, true); if (s > .45) { bude(c, x + 175 * s, G + 6, s, t); for (let i = 0; i < 4; i++) mensch(c, x + (355 + i * 30) * s, G + 12, 1.15 * s, i + 2); }
    if (frei.b > 200) { const m = frei.x + frei.b / 2, Y = frei.y + frei.h * .78; kette(c, frei.x + 10, frei.y + 30, frei.x + frei.b - 10, frei.y + 24, 22, t, 1); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(m, Y + 56, 130, 12, 0, 0, TAU); c.fill(); c.fillStyle = lin(c, 0, Y, 0, Y + 54, [0, '#8a4a5a'], [1, '#4a2440']); c.fillRect(m - 104, Y, 208, 54); c.fillStyle = '#ffe2b0'; c.fillRect(m - 112, Y - 6, 224, 9); dosen(c, m, Y - 6, 1.15); c.fillStyle = F.creme; c.font = '800 18px Bahnschrift, system-ui'; c.textAlign = 'center'; c.fillText('DOSENWERFEN', m, Y + 34); }
    c.fillStyle = lin(c, 0, H - 90, 0, H, [0, 'rgba(26,28,48,0)'], [1, '#1a1c30']); c.fillRect(0, H - 90, W, 90);
  }

  /* ================= Oktoberfest im Kapitel: Preise, Bühnenrad, Kulisse ================= */
  const NACHT = '#050d1f', SONNE = '#ffd166', FESTLICHT = [SONNE, '#ffffff', '#4da3ff'];
  /* Preis mit Mittelpunkt (x, y), Höhe etwa 40·s; leer: nur der Umriss */
  function preisbild(c, x, y, s, key, leer) {
    c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; const L = leer ? 'rgba(190,215,255,.3)' : '#3a2413', fl = (col) => { if (!leer) { c.fillStyle = col; c.fill(); } c.stroke(); }; c.strokeStyle = L; c.lineWidth = 1.6;
    if (key === 'herz') {
      const h = r => { c.beginPath(); c.moveTo(0, 17 * r); c.bezierCurveTo(-26 * r, 0, -19 * r, -20 * r, -8 * r, -17 * r); c.quadraticCurveTo(-2 * r, -16 * r, 0, -10 * r); c.quadraticCurveTo(2 * r, -16 * r, 8 * r, -17 * r); c.bezierCurveTo(19 * r, -20 * r, 26 * r, 0, 0, 17 * r); c.closePath(); };
      h(1.08); fl('#9a5a2c'); if (!leer) { h(.8); c.strokeStyle = '#fff'; c.lineWidth = 2; c.setLineDash([.1, 3.6]); c.stroke(); c.setLineDash([]); c.strokeStyle = '#ff8fa3'; c.beginPath(); c.moveTo(-7, -2); c.quadraticCurveTo(-3, -7, 0, -2); c.quadraticCurveTo(3, 3, 7, -2); c.stroke(); }
    } else {
      const g = key === 'riese' ? '#8a5a34' : '#c98f55', hell = key === 'riese' ? '#c79a6b' : '#f0d3ab', kr = (a, b, r, col, ry) => { c.beginPath(); c.ellipse(a, b, r, ry || r, 0, 0, 7); fl(col); };
      kr(-7.5, -16, 4, g); kr(7.5, -16, 4, g); kr(-10, 5, 4, g, 6); kr(10, 5, 4, g, 6); kr(-6, 16, 5, g, 4); kr(6, 16, 5, g, 4); kr(0, 7, 10, g, 11); kr(0, -9, 10, g, 9);
      if (!leer) { c.lineWidth = 0; c.fillStyle = hell; c.beginPath(); c.ellipse(0, 8, 6, 7, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, -6, 4.6, 3.6, 0, 0, 7); c.fill(); c.fillStyle = '#22140a'; [[-3.8, -11, 1.3], [3.8, -11, 1.3], [0, -7.3, 1.5]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); });
        if (key === 'riese') { c.fillStyle = '#f0606a'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-8, -4); c.lineTo(-8, 4); c.closePath(); c.moveTo(0, 0); c.lineTo(8, -4); c.lineTo(8, 4); c.closePath(); c.fill(); c.beginPath(); c.arc(0, 0, 2.2, 0, 7); c.fill(); } }
    }
    c.restore();
  }
  /* Trefferfelder gleichmäßig verteilt */
  const treffer = h => { const L = Array(12).fill(false); for (let i = 0; i < h; i++) L[Math.floor(i * 12 / h)] = true; return L; };
  /* Bühnenrad; dreh in Umdrehungen, Zeiger oben */
  function buehnenrad(c, x, y, R, h, dreh, key, licht = 0) {
    c.save(); c.translate(x, y); c.fillStyle = 'rgba(0,0,0,.7)'; c.strokeStyle = 'rgba(255,209,102,.55)'; c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill(); c.stroke();
    const r = R * .89, W = Math.PI / 6; c.save(); c.rotate(dreh * 2 * Math.PI);
    treffer(h).forEach((t, i) => { const a = i * W - Math.PI / 2; c.fillStyle = t ? SONNE : i % 2 ? '#1d4f94' : '#dfeaff'; c.strokeStyle = 'rgba(0,0,0,.5)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, a, a + W); c.closePath(); c.fill(); c.stroke(); if (t) { c.save(); c.rotate(i * W + W / 2); preisbild(c, 0, -r * .72, R / 100, key); c.restore(); } });
    c.fillStyle = SONNE; c.beginPath(); c.arc(0, 0, R * .14, 0, 7); c.fill(); c.stroke(); c.restore();
    for (let k = 0; k < 24; k++) { c.fillStyle = (k + licht) % 2 ? '#fff' : SONNE; c.beginPath(); c.arc(R * .945 * Math.cos(k * W / 2), R * .945 * Math.sin(k * W / 2), Math.max(1.6, R * .02), 0, 7); c.fill(); }
    c.fillStyle = '#f0606a'; c.strokeStyle = '#fff'; c.beginPath(); c.moveTo(0, -R * .74); c.lineTo(-R * .08, -R * 1.02); c.lineTo(R * .08, -R * 1.02); c.closePath(); c.fill(); c.stroke(); c.restore();
  }
  /* Himmel, Festzelte, Riesenrad; die Lichterketten hängen nur über der Auswahl, während der Partie bleibt es oben ruhig */
  function festzelt(c, W, H, t) {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#050f26'); g.addColorStop(.62, '#0e2850'); g.addColorStop(1, '#34588c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#fff'; for (let i = 0; i < 110; i++) { c.globalAlpha = .2 + .6 * (.5 + .5 * Math.sin(t * (.5 + wirr(i + 900)) + i)); c.fillRect(wirr(i) * W, 30 + wirr(i + 500) * H * .7, 1.6, 1.6); } c.globalAlpha = 1;
    [[.05, 440, 160], [.42, 300, 120]].forEach(([u, w, h]) => { const x = W * u; c.fillStyle = NACHT; c.beginPath(); c.moveTo(x, H); c.lineTo(x, H - h * .5); c.lineTo(x + w * .5, H - h); c.lineTo(x + w, H - h * .5); c.lineTo(x + w, H); c.fill();
      for (let k = 0; k * 42 < w - 60; k++) { c.fillStyle = hexa('#ffd166', .25 + .5 * wirr(u * 100 + k)); c.fillRect(x + 20 + k * 42, H - h * .36, 23, 20); } });
    const mx = W * .83, my = H - 175, R = 145; c.strokeStyle = NACHT; c.lineWidth = 6; c.beginPath(); c.arc(mx, my, R, 0, 7); c.moveTo(mx - 64, H); c.lineTo(mx, my); c.lineTo(mx + 64, H); c.stroke(); c.lineWidth = 2;
    for (let k = 0; k < 12; k++) { const a = t * .1 + k * Math.PI / 6, x = mx + R * Math.cos(a), y = my + R * Math.sin(a); c.beginPath(); c.moveTo(mx, my); c.lineTo(x, y); c.stroke(); c.fillStyle = FESTLICHT[k % 3]; c.beginPath(); c.arc(x, y + 8, 5, 0, 7); c.fill(); }
    if (!Kapitel.S) [[0, 12, 14, 0], [14, -2, 20, 1.7]].forEach(([y0, y1, sag, ph], k) => { const n = Math.max(8, Math.round(W / 46)), O = u => [u * W, y0 + (y1 - y0) * u + sag * 4 * u * (1 - u)]; c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 1; c.beginPath(); for (let j = 0; j <= 40; j++) c.lineTo(...O(j / 40)); c.stroke();
      for (let j = 0; j <= n; j++) { const [x, y] = O((j + k * .5) / n), col = FESTLICHT[(j + k) % 3], hell = .6 + .4 * Math.sin(t * 2.2 + j * 1.9 + ph); c.fillStyle = hexa(col, .16 * hell); c.beginPath(); c.arc(x, y + 4, 11, 0, 7); c.fill(); c.fillStyle = hexa(col, .45 + .55 * hell); c.beginPath(); c.arc(x, y + 4, 3, 0, 7); c.fill(); } });
  }
  /* Drehwinkel nach jedem Dreh: Das Rad hält auf einem Gewinnfeld, wenn der Dreh gewinnt. Felder wechseln, damit es nicht immer dasselbe ist. */
  function winkel(folge, h) {
    const L = treffer(h), ja = [], nein = []; L.forEach((t, i) => (t ? ja : nein).push(i)); let w = 0; const out = [0];
    folge.forEach((t, i) => { const G = t ? ja : nein, f = G[(i * 5 + 3) % G.length], ziel = -(f + .5) / 12, d = ((ziel - w) % 1 + 1) % 1; w += d < .25 ? d + 1 : d; out.push(w); }); return out;
  }
  function stelle(folge, w, u) { const t = folge.length * Math.pow(u, 1.35), i = Math.min(folge.length, Math.floor(t)), r = t - i, q = 1 - Math.pow(1 - Math.min(1, r / .8), 2); return { i, dreh: i < folge.length ? w[i] + (w[i + 1] - w[i]) * q : w[i], h: folge.slice(0, i).filter(Boolean).length }; }

  /* ================= Karten der sechs Kapitel ================= */
  const nacht = (c, W, H, a, b) => { c.fillStyle = strahl(c, W / 2, H * .45, W * .65, [0, a], [1, b]); c.fillRect(0, 0, W, H); };
  const KARTE = {
    erbe(c, W, H) { nacht(c, W, H, '#f09a5c', '#4a2350'); rad(c, W * .4, H * .54, 66, { key: 'konfetti', N: 12, k: 3 }, .04); c.save(); c.translate(W * .74, H * .5); c.rotate(.08); c.fillStyle = '#e8c98f'; kasten(c, -50, -34, 100, 68, 6); c.fill(); kreis(c, -38, 0, 5); c.fillStyle = '#4a2350'; c.fill(); c.fillStyle = '#4a2a14'; c.textAlign = 'center'; c.font = '600 12.5px system-ui'; c.fillText('Hauptgewinn', 7, -8); c.font = '800 28px Bahnschrift, system-ui'; c.fillText('? €', 6, 22); c.restore(); },
    plakat(c, W, H) { nacht(c, W, H, '#e06a78', '#33204f'); c.save(); c.translate(W / 2, H / 2); c.rotate(-.04); c.fillStyle = F.creme; c.fillRect(-88, -70, 176, 140); c.fillStyle = '#e8386a'; c.fillRect(-88, -70, 176, 34); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 20px Bahnschrift, system-ui'; c.fillText('VERSPROCHEN!', 0, -46); c.fillStyle = '#33204f'; c.font = '800 42px Bahnschrift, system-ui'; c.fillText('75 %', 0, 10); c.font = '600 15px system-ui'; c.fillText('gehen zurück an euch', 0, 34); for (let i = 0; i < 5; i++) { c.fillStyle = i < 3 ? F.gold : '#d8c4b4'; stern(c, -44 + i * 22, 52, 9); c.fill(); } c.restore(); },
    abendshow(c, W, H) { nacht(c, W, H, '#2f62b0', '#081430'); [[.2, .42], [.8, .58]].forEach(([a, b]) => { c.fillStyle = 'rgba(255,240,190,.2)'; zug(c, [W * a, 0], [W * b - 70, H], [W * b + 70, H]); c.closePath(); c.fill(); }); c.fillStyle = '#5a2a1a'; c.fillRect(0, H - 22, W, 22); rad(c, W * .38, H * .5, 60, { key: 'disco', N: 12, k: 2 }, .1); for (let i = 0; i < 3; i++) baer(c, W * .63 + i * 42, H - 46, 1.05); },
    sendung(c, W, H) { nacht(c, W, H, '#3f6fa8', '#101c3c'); const x = W * .46, y = H * .5; c.fillStyle = '#1a2036'; zug(c, [x - 44, H], [x - 4, y + 20], [x + 4, y + 20], [x + 44, H], [x + 34, H], [x, y + 44], [x - 34, H]); c.closePath(); c.fill(); kasten(c, x - 62, y - 38, 108, 64, 8); c.fillStyle = lin(c, 0, y - 38, 0, y + 26, [0, '#5d6a8c'], [1, '#262e48']); c.fill(); kasten(c, x + 46, y - 24, 34, 36, 4); c.fill(); kreis(c, x + 82, y - 6, 17); c.fillStyle = '#8fd8ff'; c.fill(); [-34, 14].forEach(d => { kreis(c, x + d, y - 50, 18); c.fillStyle = '#39425f'; c.fill(); }); kasten(c, W - 86, 16, 66, 28, 6); c.fillStyle = '#f0304a'; c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 17px Bahnschrift, system-ui'; c.fillText('● LIVE', W - 53, 36); },
    gezinkt(c, W, H) { nacht(c, W, H, '#a8307c', '#1c0a2c'); rad(c, W * .4, H * .53, 62, { key: 'disco', N: 12, k: 0 }, .06); const x = W * .72, y = H * .52; c.lineWidth = 19; c.strokeStyle = '#e8304a'; c.beginPath(); c.arc(x, y, 28, Math.PI / 2, Math.PI * 1.5); c.stroke(); c.lineWidth = 19; zug(c, [x, y - 28], [x + 18, y - 28]); c.stroke(); zug(c, [x, y + 28], [x + 18, y + 28]); c.stroke(); c.strokeStyle = '#e6ebf5'; zug(c, [x + 18, y - 28], [x + 32, y - 28]); c.stroke(); zug(c, [x + 18, y + 28], [x + 32, y + 28]); c.stroke(); },
    kleingedruckt(c, W, H) { nacht(c, W, H, '#7a3aa0', '#160a28'); c.save(); c.translate(W * .45, H / 2); c.rotate(-.05); c.fillStyle = '#f6f0e4'; c.fillRect(-62, -72, 124, 144); c.fillStyle = '#4a3a5a'; c.fillRect(-48, -58, 70, 9); c.fillStyle = 'rgba(74,58,90,.45)'; for (let i = 0; i < 13; i++) c.fillRect(-48, -38 + i * 8, 60 + 36 * wirr(i), 2.5); c.restore(); const x = W * .62, y = H * .56; c.strokeStyle = '#d9b070'; c.lineWidth = 11; c.lineCap = 'round'; zug(c, [x + 26, y + 26], [x + 56, y + 56]); c.stroke(); kreis(c, x, y, 34); c.fillStyle = 'rgba(210,235,255,.5)'; c.fill(); c.lineWidth = 6; c.stroke(); c.lineCap = 'butt'; c.fillStyle = '#4a1a4a'; c.font = '800 24px Bahnschrift, system-ui'; c.textAlign = 'center'; c.fillText('§', x, y + 9); },
  };
  function baer(c, x, y, s) { const k = (a, b, r, f) => { kreis(c, x + a * s, y + b * s, r * s); c.fillStyle = f; c.fill(); }; [[-8, -20, 4.5], [8, -20, 4.5], [-11, 6, 5], [11, 6, 5], [-6, 18, 5.5], [6, 18, 5.5], [0, 6, 12], [0, -12, 11]].forEach(([a, b, r]) => k(a, b, r, '#c98f55')); k(0, -8, 5, '#f0d3ab'); k(0, 8, 7, '#f0d3ab'); k(-4, -14, 1.5, '#22140a'); k(4, -14, 1.5, '#22140a'); k(0, -10, 1.7, '#22140a'); }
  const karte = key => (c, W, H) => KARTE[key](c, W, H);

  /* ================= Läufe ================= */
  /* Schlange vor der Bude: n Leute auf der Breite b, höchstens zwei Reihen */
  function schlange(c, x, G, b, n) { const z = Math.ceil(n / 2), d = Math.min(34, b / Math.max(1, z)); for (let i = 0; i < n; i++) { const r = i % 2; mensch(c, x + 14 + Math.floor(i / 2) * d + r * d * .4, G - (1 - r) * 22, 1.25, i); } }
  /* Preisschild mit Betrag */
  function schild(c, x, y, text, unter) { kasten(c, x - 74, y - 30, 148, 60, 8); c.fillStyle = '#2a1636'; c.fill(); c.strokeStyle = F.gold; c.lineWidth = 2.5; c.stroke(); c.textAlign = 'center'; c.fillStyle = F.dim; c.font = '600 13px system-ui'; c.fillText(unter, x, y - 11); c.fillStyle = F.gold; c.font = '800 27px Bahnschrift, system-ui'; c.fillText(text, x, y + 19); }
  /* Kasse über die Spiele eines Tages. o: { X, Y, B, H, folge, betrag: [Niete, Trostpreis, Hauptgewinn], E Durchschnitt pro Spiel, u } */
  function kassenlauf(c, { X, Y, B, H, folge, betrag, E, u }) {
    const n = folge.length, S = [0]; folge.forEach(f => S.push(S[S.length - 1] + betrag[f])); const hi = Math.max(...S, n * E) * 1.08 + betrag[0], lo = Math.min(0, ...S, n * E) * 1.12 - betrag[0], x0 = X + 58, w = B - 70, y1 = Y + H - 24, px = i => x0 + w * i / n, py = v => Y + (y1 - Y) * (hi - v) / (hi - lo), st = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500].find(v => (hi - lo) / v <= 5) || 1000;
    c.font = '13px system-ui'; c.lineWidth = 1; for (let v = Math.ceil(lo / st) * st; v <= hi; v += st) { c.strokeStyle = v ? 'rgba(255,220,205,.12)' : 'rgba(255,220,205,.55)'; zug(c, [x0, py(v)], [x0 + w, py(v)]); c.stroke(); c.fillStyle = F.dim; c.textAlign = 'right'; c.fillText(eur(v), x0 - 7, py(v) + 4); }
    c.fillStyle = 'rgba(255,122,138,.09)'; c.fillRect(x0, py(0), w, y1 - py(0)); c.fillStyle = F.dim; c.textAlign = 'center'; for (let i = 0; i <= 4; i++) c.fillText(Math.round(n * i / 4), px(Math.round(n * i / 4)), Y + H - 7); c.textAlign = 'right';
    c.setLineDash([7, 6]); c.strokeStyle = F.tuerkis; c.lineWidth = 2; zug(c, [px(0), py(0)], [px(n), py(n * E)]); c.stroke(); c.setLineDash([]);
    const m = Math.min(n, Math.floor(u * n + 1e-9)); c.strokeStyle = F.gold; c.lineWidth = 2.6; c.lineJoin = 'round'; c.beginPath(); c.moveTo(px(0), py(0)); for (let i = 1; i <= m; i++) c.lineTo(px(i), py(S[i])); c.stroke(); for (let i = 1; i <= m; i++) if (folge[i - 1] === 2) { c.fillStyle = F.loss; kreis(c, px(i), py(S[i]), 3.6); c.fill(); }
    kreis(c, px(m), py(S[m]), 5); c.fillStyle = F.gold; c.fill(); return { gespielt: m, kasse: S[m], haupt: folge.slice(0, m).filter(f => f === 2).length };
  }
  /* Legende zum Kassenlauf, eine Zeile */
  function legende(c, x, y) { c.font = '13px system-ui'; c.textAlign = 'left'; [['Kasse', F.gold, 0], ['im Schnitt zu erwarten', F.tuerkis, 1], ['Hauptgewinn', F.loss, 2]].reduce((X, [t, f, a]) => { c.strokeStyle = c.fillStyle = f; c.lineWidth = 2.5; if (a === 2) { kreis(c, X + 6, y - 4, 4); c.fill(); } else { c.setLineDash(a ? [6, 4] : []); zug(c, [X, y - 4], [X + 20, y - 4]); c.stroke(); c.setLineDash([]); } const d = a === 2 ? 16 : 27; c.fillStyle = F.dim; c.fillText(t, X + d, y); return X + d + c.measureText(t).width + 22; }, x); }
  /* Plakat der Sponsorin, Mitte (x, y). anteil: [Zeile darüber, Zahl, Zeile darunter], q: versprochene Rückzahlung als Text */
  function plakat(c, x, y, b, h, { anteil, q }, dreh = 0) {
    c.save(); c.translate(x, y); c.rotate(dreh); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-b / 2 + 4, -h / 2 + 5, b, h); c.fillStyle = F.creme; c.fillRect(-b / 2, -h / 2, b, h); const k = Math.round(h * .23); c.fillStyle = '#c42a56'; c.fillRect(-b / 2, -h / 2, b, k);
    c.textAlign = 'center'; c.fillStyle = '#fff'; c.font = `800 ${Math.min(17, k * .66)}px Bahnschrift, system-ui`; c.fillText('GETRÄNKE BRANDT VERSPRICHT', 0, -h / 2 + k * .73); c.fillStyle = 'rgba(51,32,79,.25)'; c.fillRect(-1, -h / 2 + k + 9, 2, h - k - 18);
    [anteil, ['mindestens', q, 'der Einsätze zurück']].forEach(([oben, gross, unten], i) => { const X = (i - .5) * b / 2, Y = -h / 2 + k; c.fillStyle = '#33204f'; c.font = '600 14px system-ui'; c.fillText(oben, X, Y + 18); c.fillText(unten, X, h / 2 - 9); c.font = `800 ${Math.min(38, h * .3)}px Bahnschrift, system-ui`; c.fillText(gross, X, Y + (h - k) / 2 + h * .115); });
    c.restore();
  }
  /* Ausgezahltes über die Spiele eines Tages, dazu als Geraden, was das Plakat verspricht und was das eigene Rad im Schnitt auszahlt. o: { X, Y, B, H, folge: Auszahlung je Spiel, soll und E pro Spiel, u } */
  function auszahlungslauf(c, { X, Y, B, H, folge, soll, E, u }) {
    const n = folge.length, S = [0]; folge.forEach(f => S.push(S[S.length - 1] + f)); const hi = Math.max(S[n], n * E, n * soll) * 1.07, x0 = X + 66, w = B - 78, y1 = Y + H - 24, px = i => x0 + w * i / n, py = v => y1 - (y1 - Y) * v / hi, st = [10, 20, 25, 50, 100, 200, 250, 500, 1000].find(v => hi / v <= 5) || 2000;
    c.font = '13px system-ui'; c.lineWidth = 1; for (let v = 0; v <= hi; v += st) { c.strokeStyle = v ? 'rgba(255,220,205,.12)' : 'rgba(255,220,205,.55)'; zug(c, [x0, py(v)], [x0 + w, py(v)]); c.stroke(); c.fillStyle = F.dim; c.textAlign = 'right'; c.fillText(eur(v), x0 - 7, py(v) + 4); }
    c.fillStyle = F.dim; c.textAlign = 'center'; for (let i = 0; i < 4; i++) c.fillText(Math.round(n * i / 4), px(Math.round(n * i / 4)), Y + H - 7); c.textAlign = 'right'; c.fillText(n + ' Spiele', x0 + w, Y + H - 7);
    [[soll, F.pink, [9, 6]], [E, F.tuerkis, [3, 5]]].forEach(([m, f, d]) => { c.setLineDash(d); c.strokeStyle = f; c.lineWidth = 2; zug(c, [px(0), py(0)], [px(n), py(n * m)]); c.stroke(); }); c.setLineDash([]);
    const m = Math.min(n, Math.floor(u * n + 1e-9)); c.strokeStyle = F.gold; c.lineWidth = 2.6; c.lineJoin = 'round'; c.beginPath(); c.moveTo(px(0), py(0)); for (let i = 1; i <= m; i++) c.lineTo(px(i), py(S[i])); c.stroke(); kreis(c, px(m), py(S[m]), 5); c.fillStyle = F.gold; c.fill();
    c.textAlign = 'left'; [['ausgezahlt', F.gold, []], ['vom Plakat versprochen', F.pink, [9, 6]], ['im Schnitt mit deinen Preisen', F.tuerkis, [3, 5]]].reduce((x, [t, f, d]) => { c.setLineDash(d); c.strokeStyle = f; c.lineWidth = 2.5; zug(c, [x, Y - 15], [x + 24, Y - 15]); c.stroke(); c.setLineDash([]); c.fillStyle = F.dim; c.fillText(t, x + 30, Y - 11); return x + 48 + c.measureText(t).width; }, x0);
    return { gespielt: m, summe: S[m] };
  }
  function stempel(c, x, y, text, f) { c.save(); c.translate(x, y); c.rotate(-.09); c.font = '800 19px Bahnschrift, system-ui'; const b = c.measureText(text).width + 26; kasten(c, -b / 2, -18, b, 36, 6); c.fillStyle = 'rgba(18,15,38,.85)'; c.fill(); c.strokeStyle = f; c.lineWidth = 3; c.stroke(); c.fillStyle = f; c.textAlign = 'center'; c.fillText(text, 0, 7); c.restore(); }

  /* ================= Leute ================= */
  const LEUTE = {
    krause: { haut: '#e3a77e', haar: '#b9b2ac', kleid: '#8c2f3f', augen: '#56707e', gesicht: 'rund', alt: true, frisur: 'kranz', bart: 'schnurr', tracht: 'anzug', krawatte: '#ffc94d' },
    kasse: { haut: '#f0c9a4', haar: '#a8562e', kleid: '#2f8f88', augen: '#5f7f55', weich: true, frisur: 'lang', tracht: 'pulli' },
    kind: { haut: '#c98f68', haar: '#2b1a12', kleid: '#e0a02c', gesicht: 'rund', weich: true, frisur: 'locken', tracht: 'pulli' },
    lehrer: { haut: '#e8b88f', haar: '#4a3526', kleid: '#4f6fa8', gesicht: 'kantig', frisur: 'scheitel', bart: 'stoppeln', brille: true, tracht: 'hemd' },
    wartin: { haut: '#eebf9a', haar: '#8d8178', kleid: '#6b3a78', augen: '#4f7488', weich: true, alt: true, frisur: 'bob', tracht: 'blazer', schmuck: 'perlen' },
    brandt: { haut: '#d9a27a', haar: '#5a2c1c', kleid: '#2f6f8f', augen: '#4f6b3e', gesicht: 'oval', weich: true, frisur: 'welle', tracht: 'blazer', schmuck: 'ohrringe' },
    sprecherin: { haut: '#8a5a3c', haar: '#1b1310', kleid: '#c2405e', weich: true, frisur: 'dutt', tracht: 'bluse', schmuck: 'ohrringe' },
  };

  /* Personen am Oktoberfest */
  const FESTLEUTE = {
    wirt: { haut: '#e9b58c', haar: '#8a8178', kleid: '#2f5d3a', augen: '#56707e', gesicht: 'rund', alt: true, frisur: 'kranz', bart: 'voll', tracht: 'hemd' },
    liefer: { haut: '#b97f58', haar: '#2b2019', kleid: '#2f5f9e', gesicht: 'kantig', frisur: 'seiten', bart: 'stoppeln', kopf: 'kappe', deck: '#d9482f', tracht: 'hemd' },
    kellner: { haut: '#f0c9a4', haar: '#b9813f', kleid: '#b8405a', augen: '#4f7488', weich: true, frisur: 'dutt', tracht: 'bluse' },
    mod: { haut: '#8a5a3c', haar: '#1b1310', kleid: '#5a3d8f', frisur: 'scheitel', tracht: 'anzug', krawatte: '#ffd24a' },
    kasse: { haut: '#e8b88f', haar: '#5a3a22', kleid: '#4f7f8f', augen: '#5b7a4a', weich: true, frisur: 'bob', brille: true, tracht: 'bluse' },
    zeitung: { haut: '#c98f68', haar: '#1c1412', kleid: '#d98a3a', augen: '#4a3a24', weich: true, frisur: 'locken', tracht: 'pulli' },
    regie: { haut: '#f0c9a4', haar: '#a33d2a', kleid: '#23364f', augen: '#4f7a5a', gesicht: 'kantig', weich: true, frisur: 'bob', kopf: 'funk', tracht: 'blazer' },
  };

  const trostfarbe = key => ART[key].trost;

  return { trostfarbe, plakat, auszahlungslauf, FARBEN: F, LEUTE, FESTLEUTE, rad, auslauf, radkarte, schulfest, schulhof, oktoberfest, vegas, karte, schlange, schild, kassenlauf, legende, stempel, preisbild, buehnenrad, festzelt, winkel, stelle };
})();
