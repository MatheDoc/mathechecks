'use strict';
/* Gemeinsame Werkzeuge der Velotec-Kapitel: Rechnerkarte mit Gleichungslöser, Diagramm mit Ablesen.
   Braucht kapitel.js und kosten.js. Aufruf VeloWerkzeug(F) mit den Farben des Kapitels, dazu F.gitter (Gitterlinien) und F.grund (Kasten beim Ablesen). */
const VeloWerkzeug = F => {
  const K = Kapitel, { zahl } = Kern;
  /* knopf: Schaltflächen neben der Überschrift, etwa „K(x) übernehmen“ */
  const rechnerkarte = knopf => `<div class="panel"><div class="row" style="justify-content:space-between"><h3>Rechner</h3>${knopf}</div>
        ${K.taschenrechner('z. B. (80-65)*120', { x: true })}
        <div class="werk"><span class="small">Gleichung lösen</span><div class="gl">${[['a', 'x³ +'], ['b', 'x² +'], ['c', 'x +'], ['d', '= 0']].map(([k, t]) => `${K.rechenfeld(k, `class="ko" aria-label="Zahl vor ${t}"`)}<span>${t}</span>`).join('')}</div><div class="aus" id="aus-g"></div></div></div>`;
  function rechner() {
    const L = ['a', 'b', 'c', 'd'], W = L.map(k => K.feld(k).trim() ? Kern.rechne(K.feld(k)) : 0), leer = L.slice(0, 3).every(k => !K.feld(k).trim());
    K.el('aus-g').textContent = leer ? '' : W.some(k => k == null) ? 'Eingabe unvollständig' : (L => L.length ? L.map((x, i) => (L.length > 1 ? `x${'₁₂₃'[i]}` : 'x') + ' ≈ ' + K.kurz(x)).join('   ') : 'keine Lösung')(Velotec.loese(...W));
  }
  /* Term in den Rechner setzen, danach steht der Zeiger im Feld für x */
  function uebernimm(text) { K.S.r.t = text; const f = K.el('r-t'); f.value = text; f.dispatchEvent(new Event('input', { bubbles: true })); K.el('r-x').focus(); }
  const schritt = v => { const p = 10 ** Math.floor(Math.log10(Math.max(v, 1e-6))), m = v / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
  /* Achsen mit Gitter; y in Tausend € */
  function achsen(x, W, H, o) {
    const L = o.L || 46, R = 14, T = 24, B = 26, X = v => L + (W - L - R) * v / o.xM, Y = v => T + (H - T - B) * (1 - (v - o.lo) / (o.hi - o.lo)), sy = schritt((o.hi - o.lo) / (o.ny || 4)), sx = schritt(o.xM / (o.nx || Math.min(5, (W - L - R) / 62)));
    x.font = '13px system-ui'; x.fillStyle = F.dim; x.strokeStyle = F.gitter; x.lineWidth = 1; x.textAlign = 'right';
    for (let v = Math.ceil(o.lo / sy) * sy; v <= o.hi + 1e-6; v += sy) { x.beginPath(); x.moveTo(L, Y(v)); x.lineTo(W - R, Y(v)); x.stroke(); x.fillText(zahl(v / 1000, sy < 1000 ? 1 : 0), L - 6, Y(v) + 4); }
    x.textAlign = 'center'; for (let v = 0; v <= o.xM; v += sx) { x.beginPath(); x.moveTo(X(v), T); x.lineTo(X(v), H - B); x.stroke(); if (X(v) < W - 62) x.fillText(zahl(v), X(v), H - 8); }
    x.textAlign = 'left'; x.fillText('Tsd. €', 5, 14); x.textAlign = 'right'; x.fillText('Stück', W - 6, H - 8); return { X, Y, L, R, T, B };
  }
  const kurve = (x, A, f, xM, col, dash) => { x.strokeStyle = col; x.lineWidth = 2.5; x.setLineDash(dash || []); x.beginPath(); for (let i = 0; i <= 120; i++) x.lineTo(A.X(xM * i / 120), A.Y(f(xM * i / 120))); x.stroke(); x.setLineDash([]); };
  /* Ablesen mit Maus oder Finger: Linie an der Stelle, Punkte auf den Kurven, Werte in ganzen Tausend. Zum Schätzen, die Fragen verlangen genauere Werte. */
  function ablesen(x, A, W, H, xM, kurven) {
    const { maus } = K.S; if (maus == null) return; const st = schritt(xM / 100), v = Math.max(0, Math.min(xM, Math.round((maus - A.L) / (W - A.L - A.R) * xM / st) * st)), px = A.X(v);
    x.save(); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1; x.beginPath(); x.moveTo(px, A.T); x.lineTo(px, H - A.B); x.stroke();
    const z = [[`${zahl(v)} Stück`, F.text]]; kurven.forEach(([name, f, col]) => { const y = A.Y(f(v)); if (y >= A.T && y <= H - A.B) { x.fillStyle = col; x.beginPath(); x.arc(px, y, 4.5, 0, 7); x.fill(); } z.push([`${name}: ${zahl(Math.round(f(v) / 1000), 0)} Tsd. €`, col]); });
    x.font = '600 13px system-ui'; const w = Math.max(...z.map(l => x.measureText(l[0]).width)) + 16, h = z.length * 18 + 8, bx = px + 10 + w > W ? Math.max(A.L + 1, px - 10 - w) : px + 10, by = bx > px ? H - A.B - h - 6 : A.T;
    x.fillStyle = F.grund; x.fillRect(bx, by, w, h); x.textAlign = 'left'; z.forEach((l, i) => { x.fillStyle = l[1]; x.fillText(l[0], bx + 8, by + 18 + i * 18); }); x.restore();
  }
  return { rechnerkarte, rechner, uebernimm, schritt, achsen, kurve, ablesen };
};
