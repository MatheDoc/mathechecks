'use strict';
/* Marktdiagramm der Stufe Konzern: waagerecht die Menge in Tausend Stück, senkrecht der Preis in € je Stück. Braucht kapitel.js, kosten.js und ../velotec-gemeinsam/werkzeug.js.
   Aufruf Marktbild(F) mit den Farben des Kapitels, dazu F.gitter, F.achse, F.grund, F.nachfrage, F.angebot. Rechnerkarte und Gleichungslöser kommen aus VeloWerkzeug. */
const Marktbild = F => {
  const K = Kapitel, { zahl } = Kern, W0 = VeloWerkzeug(F), { schritt } = W0;
  /* o: xM, hi, nx, ny */
  function achsen(x, W, H, o) {
    const L = 46, R = 14, T = 24, B = 26, X = v => L + (W - L - R) * v / o.xM, Y = v => T + (H - T - B) * (1 - v / o.hi), sx = schritt(o.xM / (o.nx || 6)), sy = schritt(o.hi / (o.ny || 6)), strich = (a, b, c, d) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); };
    x.font = '13px system-ui'; x.fillStyle = F.dim; x.strokeStyle = F.gitter; x.lineWidth = 1; x.textAlign = 'right'; for (let v = 0; v <= o.hi + 1e-6; v += sy) { strich(L, Y(v), W - R, Y(v)); x.fillText(zahl(v, 0), L - 6, Y(v) + 4); }
    x.textAlign = 'center'; for (let v = 0; v <= o.xM + 1e-6; v += sx) { strich(X(v), T, X(v), H - B); if (X(v) < W - 110) x.fillText(zahl(v), X(v), H - 8); }
    x.strokeStyle = F.achse; x.lineWidth = 1.6; strich(L, Y(0), W - R, Y(0)); strich(L, T, L, H - B); x.textAlign = 'left'; x.fillText('€ je Stück', 5, 14); x.textAlign = 'right'; x.fillText('Tausend Stück', W - 6, H - 8); return { X, Y, L, R, T, B, W, H, o };
  }
  const innen = (x, A, f) => { x.save(); x.beginPath(); x.rect(A.L, A.T, A.W - A.L - A.R, A.H - A.T - A.B); x.clip(); f(); x.restore(); };
  const kurve = (x, A, p, col, dash) => innen(x, A, () => W0.kurve(x, A, v => p.p(v), A.o.xM, col, dash));
  /* waagerechte Linie beim Preis P, von der Menge a bis b */
  const linie = (x, A, P, a, b, col, dick = 2, dash) => innen(x, A, () => { x.strokeStyle = col; x.lineWidth = dick; x.setLineDash(dash || []); x.beginPath(); x.moveTo(A.X(a), A.Y(P)); x.lineTo(A.X(b), A.Y(P)); x.stroke(); x.setLineDash([]); });
  /* Ablesen mit Maus oder Finger: Menge in Hundertsteln der Breite, Preise grob. kurven: [Name, Preis, Farbe] */
  function ablesen(x, A, kurven) {
    const { maus } = K.S; if (maus == null) return; const { W, H } = A, { xM, hi } = A.o, st = schritt(xM / 120), v = Math.max(0, Math.min(xM, Math.round((maus - A.L) / (W - A.L - A.R) * xM / st) * st)), px = A.X(v), sp = schritt(hi / 90), z = [[`${zahl(v, st < 1 ? 1 : 0)} Tausend Stück`, F.text]];
    x.save(); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1; x.beginPath(); x.moveTo(px, A.T); x.lineTo(px, H - A.B); x.stroke();
    kurven.forEach(([name, p, col]) => { const y = p.p(v), da = y >= 0 && y <= hi; if (da) { x.strokeStyle = col; x.globalAlpha = .5; x.beginPath(); x.moveTo(A.L, A.Y(y)); x.lineTo(px, A.Y(y)); x.stroke(); x.globalAlpha = 1; x.fillStyle = col; x.beginPath(); x.arc(px, A.Y(y), 4.5, 0, 7); x.fill(); } z.push([`${name}: ${da ? zahl(Math.round(y / sp) * sp, sp < 1 ? 1 : 0) + ' €' : '–'}`, col]); });
    x.font = '600 13px system-ui'; const w = Math.max(...z.map(l => x.measureText(l[0]).width)) + 16, h = z.length * 18 + 8, bx = px + 12 + w > W ? Math.max(A.L + 1, px - 12 - w) : px + 12, by = px < W / 2 ? A.T : H - A.B - h - 6;
    x.fillStyle = F.grund; x.fillRect(bx, by, w, h); x.textAlign = 'left'; z.forEach((l, i) => { x.fillStyle = l[1]; x.fillText(l[0], bx + 8, by + 18 + i * 18); }); x.restore();
  }
  const schild = (x, A, text, px, py, col) => { x.font = '600 13px system-ui'; const b = x.measureText(text).width + 12, l = Math.max(A.L + 2, Math.min(A.W - b - 14, px - b / 2)); x.fillStyle = F.grund; x.fillRect(l, py - 14, b, 19); x.fillStyle = col; x.textAlign = 'left'; x.fillText(text, l + 6, py); };
  /* Legende über dem Diagramm, dash: gestrichelt */
  const legende = L => `<div class="row small" style="gap:4px 14px;margin-top:4px">${L.map(([t, col, dash]) => `<span><i style="display:inline-block;width:20px;border-top:3px ${dash ? 'dashed' : 'solid'} ${col};vertical-align:middle;margin-right:6px"></i>${t}</span>`).join('')}</div>`;
  return { achsen, kurve, linie, ablesen, schild, legende, innen, rechnerkarte: W0.rechnerkarte, rechner: W0.rechner, uebernimm: W0.uebernimm };
};
