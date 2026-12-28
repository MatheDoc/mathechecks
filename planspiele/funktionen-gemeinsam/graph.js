'use strict';
/* Koordinatensystem der Planspiele zu Funktionen, für das Diagramm rechts und die Läufe. Braucht kapitel.js.
   Graph.male(c, { x, y, b, h }, o) zeichnet und liefert { X, Y } (Umrechnung in Pixel). o: x: [von, bis], y: [von, bis], sx, sy (Gitter), xName, yName,
   kurven: [{ f, von, bis, farbe, breit, strich, name }], punkte: [{ x, y, farbe, name }], waag / senk: [{ y | x, farbe, name, strich, links }], hinter(c, X, Y): Flächen hinter dem Gitter, maus: Stelle des Zeigers in Pixeln, lies: Kurve, die am Zeiger abgelesen wird */
const Graph = (() => {
  const kurz = v => Kapitel.kurz(v), schritt = (spanne, n) => { const r = spanne / n, p = 10 ** Math.floor(Math.log10(r)); return [1, 2, 5, 10].map(k => k * p).find(k => k >= r); };
  function male(c, { x, y, b, h }, o) {
    const F = Kapitel.farben(), [x0, x1] = o.x, [y0, y1] = o.y, sx = o.sx || schritt(x1 - x0, 7), sy = o.sy || schritt(y1 - y0, Math.max(3, h / 34)), Z = v => kurz(+v.toFixed(6));
    c.save(); c.font = '600 12px system-ui'; const li = Math.max(...[y0, y1].map(v => c.measureText(Z(Math.trunc(v / sy) * sy)).width)) + 9, a = x + li, un = 20, ob = 18, B = b - li - 10, H = h - un - ob, X = v => a + (v - x0) / (x1 - x0) * B, Y = v => y + ob + (y1 - v) / (y1 - y0) * H;
    const linie = (p, q, f, w = 1, s) => { c.strokeStyle = f; c.lineWidth = w; c.setLineDash(s || []); c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); c.setLineDash([]); }, schrift = (t, px, py, f, an = 'left') => { c.fillStyle = f; c.textAlign = an; c.fillText(t, px, py); };
    /* Schrift auf dunklem Grund, damit Linien sie nicht durchstreichen */
    const schild = (t, px, py, f, an = 'left') => { const w = c.measureText(t).width; c.fillStyle = 'rgba(2,14,20,.78)'; c.fillRect(px - (an === 'right' ? w : 0) - 3, py - 12, w + 6, 16); schrift(t, px, py, f, an); };
    if (o.hinter) { c.save(); c.beginPath(); c.rect(a, y + ob, B, H); c.clip(); o.hinter(c, X, Y); c.restore(); }
    for (let i = Math.ceil(x0 / sx - 1e-9); i * sx <= x1 + 1e-9; i++) { linie([X(i * sx), y + ob], [X(i * sx), y + ob + H], 'rgba(255,255,255,.1)'); schrift(Z(i * sx), X(i * sx), y + h - 5, F.dim, 'center'); }
    for (let i = Math.ceil(y0 / sy - 1e-9); i * sy <= y1 + 1e-9; i++) { linie([a, Y(i * sy)], [a + B, Y(i * sy)], 'rgba(255,255,255,.1)'); schrift(Z(i * sy), a - 5, Y(i * sy) + 4, F.dim, 'right'); }
    linie([X(Math.max(0, x0)), y + ob], [X(Math.max(0, x0)), y + ob + H], F.text, 1.5); if (y0 <= 0 && y1 >= 0) linie([a, Y(0)], [a + B, Y(0)], F.text, 1.5);
    schrift(o.yName || '', x + 2, y + 11, F.text); schrift(o.xName || '', a + B, y + 11, F.text, 'right');
    c.save(); c.beginPath(); c.rect(a - 1, y + ob - 1, B + 2, H + 2); c.clip();
    (o.waag || []).forEach(w => linie([a, Y(w.y)], [a + B, Y(w.y)], w.farbe, 2, w.strich || [6, 4])); (o.senk || []).forEach(w => linie([X(w.x), y + ob], [X(w.x), y + ob + H], w.farbe, 2, w.strich || [5, 4]));
    (o.kurven || []).forEach(k => { const von = Math.max(x0, k.von == null ? x0 : k.von), bis = Math.min(x1, k.bis == null ? x1 : k.bis); if (bis < von) return; c.strokeStyle = k.farbe; c.lineWidth = k.breit || 2.5; c.setLineDash(k.strich || []); c.beginPath(); for (let i = 0; i <= 80; i++) { const v = von + (bis - von) * i / 80, w = Math.max(-1e5, Math.min(1e5, Y(k.f(v)))); i ? c.lineTo(X(v), w) : c.moveTo(X(v), w); } c.stroke(); c.setLineDash([]); });
    c.restore();
    (o.waag || []).forEach(w => w.name && schild(w.name, w.links ? a + 6 : a + B - 4, Y(w.y) - 5, w.farbe, w.links ? 'left' : 'right'));
    (o.senk || []).forEach(w => { if (!w.name) return; const re = X(w.x) > a + B * .7; schild(w.name, X(w.x) + (re ? -5 : 5), y + ob + 13 + 15 * (w.zeile || 0), w.farbe, re ? 'right' : 'left'); });
    (o.punkte || []).forEach(p => { c.fillStyle = p.farbe; c.beginPath(); c.arc(X(p.x), Y(p.y), p.r || 5, 0, 7); c.fill(); if (p.name) { const re = X(p.x) > a + B * .8; schild(p.name, X(p.x) + (re ? -10 : 10), Y(p.y) - 6, F.text, re ? 'right' : 'left'); } });
    /* Ablesen: nur auf ein Fünftel eines Kästchens genau */
    if (o.maus != null && o.maus > a && o.maus < a + B) { const v = x0 + (o.maus - a) / B * (x1 - x0), gx = Math.round(v / (sx / 5)) * sx / 5; linie([X(gx), y + ob], [X(gx), y + ob + H], F.text, 1, [2, 3]); const w = o.lies && o.lies(gx), t = `${(o.xKurz || 'x')} = ${Z(gx)}` + (w == null ? '' : `, ≈ ${Z(Math.round(w / (sy / 5)) * sy / 5)}`), br = c.measureText(t).width + 12, l = Math.min(X(gx) + 6, a + B - br); c.fillStyle = 'rgba(0,0,0,.8)'; c.fillRect(l, y + ob + H - 24, br, 20); schrift(t, l + 6, y + ob + H - 10, F.text); }
    c.restore(); return { X, Y };
  }
  return { male, schritt };
})();
