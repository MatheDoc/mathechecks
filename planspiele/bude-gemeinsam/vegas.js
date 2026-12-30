'use strict';
/* Las Vegas im Kapitel, ergänzt bilder.js: die drei Räder, Personen, das Werkzeug „Zwei Histogramme übereinander“ und der Lauf vieler Probeläufe.
   Braucht kapitel.js, binomial.js, testen.js und vegas.css. */
const BudeVegas = (() => {
  const TAU = 2 * Math.PI, { wirr } = Kapitel, { zahl } = Kern;
  /* ehrlich und gezinkt: Säulen; fehler1: ehrliches Rad steht still, fehler2: gezinktes Rad läuft weiter (Farben wie im Widget des Skripts: rot und orange) */
  const F = { ehrlich: '#5fc8ff', gezinkt: '#c792ff', fehler1: '#ff5468', fehler2: '#ffa03c', gold: '#ffcf5c', text: '#fff6fd', dim: '#b79fc0' }, NEON = ['#ffcf5c', '#ff5fd2', '#5fe0ff'];
  const kreis = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); }, zug = (c, ...p) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); };

  /* ================= Räder: 20 Felder, die Trefferfelder gleichmäßig verteilt ================= */
  const ART = {
    comet: { feld: ['#26305e', '#38457f'], treffer: '#eaf2ff', rand: '#a9b8d8', nabe: '#dfe9ff', schein: ['#5f78d8', '#141033'] },
    mustang: { feld: ['#6a2418', '#8a3422'], treffer: '#ffcf5c', rand: '#d8843a', nabe: '#ffd98a', schein: ['#e0703a', '#3a0f22'] },
    queen: { feld: ['#114c40', '#1a6655'], treffer: '#ff7ac4', rand: '#e0b050', nabe: '#ffd0ea', schein: ['#2fae88', '#0f2030'] },
  };
  /* Zeichen auf Trefferfeld und Nabe, Mitte (0, 0), Höhe etwa 2·s */
  function zeichen(c, key, s, f) {
    c.fillStyle = c.strokeStyle = f; c.lineCap = c.lineJoin = 'round';
    if (key === 'comet') { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = (i % 2 ? .3 : .68) * s; c.lineTo(-s * .28 + q * Math.cos(a), s * .28 + q * Math.sin(a)); } c.closePath(); c.fill(); c.lineWidth = s * .15; [[.18, -.12, .9, -.84], [.36, .2, .98, -.36], [-.14, -.32, .42, -.94]].forEach(([a, b, d, e]) => { zug(c, [a * s, b * s], [d * s, e * s]); c.stroke(); }); }
    else if (key === 'mustang') { c.lineWidth = s * .36; c.beginPath(); c.arc(0, -s * .1, s * .62, Math.PI * .8, Math.PI * 2.2); c.lineTo(s * .4, s * .72); c.moveTo(-s * .5, s * .27); c.lineTo(-s * .4, s * .72); c.stroke(); }   /* Hufeisen */
    else { c.lineWidth = s * .4; zug(c, [0, s * .85], [0, -s * .6]); c.stroke(); c.lineWidth = s * .26; c.beginPath(); c.moveTo(0, s * .3); c.lineTo(-s * .58, s * .3); c.lineTo(-s * .58, -s * .22); c.moveTo(0, s * .06); c.lineTo(s * .58, s * .06); c.lineTo(s * .58, -s * .42); c.stroke(); }   /* Kaktus */
  }
  /* m: Eintrag aus Testen.RAEDER, dreh in Umdrehungen, Zeiger oben. o.licht: wandernde Lämpchen, o.aus: steht still */
  function rad(c, x, y, R, m, dreh = 0, o = {}) {
    const A = ART[m.key], w = TAU / 20, r = R * .87, klein = R < 34; c.save(); c.translate(x, y); if (o.aus) c.globalAlpha *= .38;
    kreis(c, 0, 0, R); c.fillStyle = A.rand; c.fill(); c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = Math.max(.8, R / 70); c.stroke(); c.save(); c.rotate(dreh * TAU);
    for (let i = 0; i < 20; i++) { const a = i * w - Math.PI / 2 - w / 2, t = i % (20 / m.treffer) === 0; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, a, a + w); c.closePath(); c.fillStyle = t ? A.treffer : A.feld[i % 2]; c.fill(); if (!klein) { c.stroke(); if (t) { c.save(); c.rotate(i * w); c.translate(0, -r * .8); zeichen(c, m.key, R * .085, '#2a1230'); c.restore(); } } }
    kreis(c, 0, 0, R * .24); c.fillStyle = A.nabe; c.fill(); if (!klein) c.stroke(); c.restore(); if (!klein) { zeichen(c, m.key, R * .15, '#2a1230'); for (let i = 0; i < 24; i++) { const a = i * TAU / 24 + .13; c.fillStyle = (i + (o.licht || 0)) % 2 ? '#fff' : F.gold; kreis(c, R * .935 * Math.cos(a), R * .935 * Math.sin(a), Math.max(1.2, R * .022)); c.fill(); } }
    c.fillStyle = '#ff5fd2'; c.strokeStyle = '#fff'; c.lineWidth = Math.max(.6, R / 60); zug(c, [0, -R * .76], [-R * .1, -R * 1.07], [R * .1, -R * 1.07]); c.closePath(); c.fill(); if (!klein) c.stroke(); c.restore();
  }
  /* Bild der Auswahlkarte */
  function radkarte(c, W, H, m) {
    const g = c.createRadialGradient(W / 2, H * .5, 0, W / 2, H * .5, W * .62), S = ART[m.key].schein; g.addColorStop(0, S[0]); g.addColorStop(1, S[1]); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { c.globalAlpha = .15 + .5 * wirr(i + 7); c.fillStyle = NEON[i % 3]; kreis(c, wirr(i + 3) * W, wirr(i + 90) * H, 1 + 1.4 * wirr(i)); c.fill(); } c.globalAlpha = 1;
    c.fillStyle = '#1c0a2a'; zug(c, [W / 2 - 40, H], [W / 2 - 7, H * .5], [W / 2 + 7, H * .5], [W / 2 + 40, H]); c.closePath(); c.fill(); rad(c, W / 2, H * .5, H * .41, m);
  }

  /* ================= Werkzeug „Zwei Histogramme übereinander“ =================
     Oben das ehrliche, darunter das gezinkte Rad auf derselben Achse, dazwischen gilt dieselbe Grenze. Es zeigt keine Wahrscheinlichkeiten, die liefert nur der Binomial-Rechner.
     Unter dem Zeiger wandert die Grenze probeweise mit. */
  /* Bereich der Trefferzahlen, in dem alle Verteilungen gut zu sehen sind */
  const bereich = (...V) => ({ lo: Math.max(0, Math.floor(Math.min(...V.map(v => v.mu - 3.6 * v.sd)))), hi: Math.min(V[0].n, Math.ceil(Math.max(...V.map(v => v.mu + 3.8 * v.sd)))) });
  function achse(c, { x0, w, lo, hi, y }) { const st = [1, 2, 5, 10, 20, 50].find(v => v * w >= 30) || 100; c.font = '13px system-ui'; c.fillStyle = F.dim; c.textAlign = 'center'; for (let k = Math.ceil(lo / st) * st; k <= hi; k += st) c.fillText(k, x0 + (k - lo + .5) * w, y); }
  /* gestrichelte Grenze zwischen den Säulen; der Text steht auf der Seite, auf der stillgelegt wird, wenn dort Platz ist */
  function grenzlinie(c, { x, y0, y1, text, re, links, rechts }) { c.save(); c.strokeStyle = F.gold; c.lineWidth = 2; c.setLineDash([6, 4]); zug(c, [x, y0], [x, y1]); c.stroke(); c.setLineDash([]); c.font = '700 13px system-ui'; const b = c.measureText(text).width + 12, l = re ? x + b > rechts : x - b >= links, X = l ? x - b : x; c.fillStyle = F.gold; c.beginPath(); c.roundRect(X, y0 - 1, b, 19, 4); c.fill(); c.fillStyle = '#22102c'; c.textAlign = 'left'; c.fillText(text, X + 6, y0 + 13); c.restore(); }
  /* o: { B, H, ehrlich, gezinkt (null, solange unbekannt), k (null: noch keine Grenze, dann bleiben die Säulen ohne Fehlerfarbe), re, maus } */
  function zweiHistogramme(c, o) {
    const { B, H, ehrlich, gezinkt, re } = o, V = [ehrlich, gezinkt].filter(Boolean), { lo, hi } = bereich(...V), x0 = 8, w = (B - 16) / (hi - lo + 1), unten = H - 34, hoch = (unten - 24) / 2;
    const k = o.maus == null ? o.k : Math.max(lo, Math.min(hi, lo + Math.floor((o.maus - x0) / w)));
    [[ehrlich, 'ehrliches Rad', F.ehrlich, F.fehler1], [gezinkt, 'gezinktes Rad', F.gezinkt, F.fehler2]].forEach(([v, name, f, fehler], i) => {
      const y1 = 22 + (i + 1) * hoch + i * 2; c.strokeStyle = 'rgba(255,190,240,.35)'; c.lineWidth = 1; zug(c, [x0, y1 + .5], [B - 8, y1 + .5]); c.stroke();
      if (v) { const max = Math.max(...v.pm) * 1.1; for (let j = lo; j <= hi; j++) { const h = v.genau(j) / max * (hoch - 6); c.fillStyle = k != null && Testen.trifft(j, k, re) === !i ? fehler : f; c.fillRect(x0 + (j - lo) * w + w * .09, y1 - h, w * .82, h); } }
      else { c.fillStyle = 'rgba(199,146,255,.12)'; c.fillRect(x0, y1 - hoch + 8, B - 16, hoch - 9); c.fillStyle = F.dim; c.textAlign = 'center'; c.font = '14px system-ui'; c.fillText('gezinktes Rad: Trefferchance unbekannt', B / 2, y1 - hoch / 2 + 9); }
      if (v) { c.font = '600 13px system-ui'; const b = c.measureText(name).width, L = v.mu > (lo + hi) / 2; c.fillStyle = f; c.textAlign = 'left'; c.fillText(name, L ? x0 + 2 : B - 10 - b, y1 - hoch + 30); }
    });
    if (k != null) grenzlinie(c, { x: x0 + (re ? k - lo : k - lo + 1) * w, y0: 2, y1: gezinkt ? unten : 22 + hoch, text: `${re ? 'still ab' : 'still bis'} ${k}`, re, links: 0, rechts: B });
    achse(c, { x0, w, lo, hi, y: H - 19 }); c.fillText('Treffer im Probelauf', B / 2, H - 4);
  }

  /* ================= Lauf: viele Probeläufe zugleich ================= */
  /* Wand aus kleinen Rädern, n je Reihe. stand(i): steht Rad i am Ende still? */
  function radwand(c, { X, Y, n, zahl: anz, R, m, dreh, aus }) { const d = 2 * R + 8; for (let i = 0; i < anz; i++) { const x = X + R + 2 + (i % n) * d, y = Y + R + 4 + Math.floor(i / n) * d, a = aus && aus(i); rad(c, x, y, R, m, (aus ? 0 : dreh * (1 + .25 * wirr(i))) + wirr(i + 9), { aus: a }); if (a) { c.strokeStyle = F.fehler1; c.lineWidth = 3; c.lineCap = 'round'; zug(c, [x - R * .6, y - R * .6], [x + R * .6, y + R * .6]); c.stroke(); zug(c, [x + R * .6, y - R * .6], [x - R * .6, y + R * .6]); c.stroke(); } } }
  /* Jeder Punkt ist ein Rad und wandert mit seiner Trefferzahl nach rechts. o: { X, Y, B, H, lo, hi, stand: Trefferzahlen, farbe(x), v: Verteilung als Schatten oder null } */
  function punkte(c, { X, Y, B, H, lo, hi, stand, farbe, v }) {
    const w = B / (hi - lo + 1), r = Math.min(w * .44, H / 16), hoch = {}, voll = {}; stand.forEach(x => { voll[x] = (voll[x] || 0) + 1; });
    if (v) { const max = Math.max(...v.pm); c.fillStyle = 'rgba(255,255,255,.1)'; for (let k = lo; k <= hi; k++) { const h = v.genau(k) / max * (H - 8); c.fillRect(X + (k - lo) * w + w * .06, Y + H - h, w * .88, h); } }
    stand.forEach(x => { if (x < lo || x > hi) return; const j = hoch[x] = (hoch[x] || 0) + 1, dy = Math.min(2 * r, (H - 2 * r) / Math.max(1, voll[x] - 1)); c.fillStyle = farbe(x); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 1; kreis(c, X + (x - lo + .5) * w, Y + H - r - (j - 1) * dy, r); c.fill(); c.stroke(); });
    c.strokeStyle = 'rgba(255,190,240,.35)'; zug(c, [X, Y + H + .5], [X + B, Y + H + .5]); c.stroke(); return { w };
  }

  /* ================= Leute ================= */
  const LEUTE = {
    direktorin: { haut: '#d9a27a', haar: '#1f1614', kleid: '#8a1f4e', augen: '#4a3a24', weich: true, frisur: 'bob', tracht: 'blazer', schmuck: 'perlen ohrringe' },
    sicherheit: { haut: '#8a5a3c', haar: '#1b1310', kleid: '#2a2f45', gesicht: 'kantig', frisur: 'kurz', bart: 'stoppeln', tracht: 'anzug', krawatte: '#5f6f9a' },
    croupier: { haut: '#f0c9a4', haar: '#6a3a1e', kleid: '#1f6b5a', augen: '#5b7a4a', frisur: 'scheitel', bart: 'schnurr', tracht: 'weste' },
    aufsicht: { haut: '#eebf9a', haar: '#a9a29c', kleid: '#3f5878', augen: '#4f7488', weich: true, alt: true, frisur: 'dutt', brille: true, tracht: 'blazer' },
    technik: { haut: '#c98f68', haar: '#1c1412', kleid: '#d07a2c', augen: '#3a2a1a', weich: true, frisur: 'locken', tracht: 'latz' },
    versicherung: { haut: '#f0cdb0', haar: '#7a5a3a', kleid: '#4c5a50', augen: '#4a5a4a', gesicht: 'oval', frisur: 'scheitel', brille: '#2a2a2a', tracht: 'anzug', krawatte: '#b08a3a' },
    gast: { haut: '#e9b58c', haar: '#cfc8c0', kleid: '#b0563a', augen: '#56707e', gesicht: 'rund', alt: true, frisur: 'kranz', bart: 'voll', tracht: 'hemd' },
  };
  return { FARBEN: F, LEUTE, rad, radkarte, zweiHistogramme, bereich, achse, grenzlinie, radwand, punkte };
})();
