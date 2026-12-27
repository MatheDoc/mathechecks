'use strict';
/* Diagramm über der Zeit und Rechner der Stufe Fabrik (Der Hype, Die letzte Auflage). Braucht kapitel.js, kosten.js und ../velotec-gemeinsam/werkzeug.js.
   Aufruf Zeitbild(F) mit den Farben des Kapitels, dazu F.gitter und F.grund. t in Monaten, senkrecht Stück pro Monat. */
const Zeitbild = F => {
  const K = Kapitel, { zahl } = Kern, { schritt, kurve } = VeloWerkzeug(F);
  /* o: xM, lo, hi, name (Beschriftung oben links), ny. Eine Gitterlinie je Monat, mit sx und sy (waagerechte Linien) andere Abstände; liegt 0 im Bild, ist die t-Achse hervorgehoben. */
  function achsen(x, W, H, o) {
    const L = 52, R = 14, T = 24, B = 26, X = v => L + (W - L - R) * v / o.xM, Y = v => T + (H - T - B) * (1 - (v - o.lo) / (o.hi - o.lo)), sy = o.sy || schritt((o.hi - o.lo) / (o.ny || 6)), strich = (a, b, c, d) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); };
    x.font = '13px system-ui'; x.fillStyle = F.dim; x.strokeStyle = F.gitter; x.lineWidth = 1; x.textAlign = 'right';
    for (let v = Math.ceil(o.lo / sy - 1e-9) * sy; v <= o.hi + 1e-6; v += sy) { strich(L, Y(v), W - R, Y(v)); x.fillText(zahl(Math.round(v), 0), L - 6, Y(v) + 4); }
    x.textAlign = 'center'; for (let v = 0; v <= o.xM + 1e-9; v += o.sx || 1) { strich(X(v), T, X(v), H - B); if (v % 2 === 0 && X(v) < W - 66) x.fillText(zahl(v), X(v), H - 8); }
    if (o.lo <= 0) { x.strokeStyle = F.achse; x.lineWidth = 1.6; strich(L, Y(0), W - R, Y(0)); }
    x.textAlign = 'left'; x.fillText(o.name, 5, 14); x.textAlign = 'right'; x.fillText('Monate', W - 6, H - 8); return { X, Y, L, R, T, B, o };
  }
  /* Ablesen mit Maus oder Finger, Zeit in Zehnteln, Höhe grob: zum Schätzen, nicht zum Rechnen */
  function ablesen(x, A, W, H, f, name, col) {
    const { maus } = K.S; if (maus == null) return; const { xM, lo, hi } = A.o, t = Math.max(0, Math.min(xM, Math.round((maus - A.L) / (W - A.L - A.R) * xM * 10) / 10)), px = A.X(t), py = A.Y(f(t)), st = schritt((hi - lo) / 60), z = [[`t = ${zahl(t, 1)}`, F.text], [`${name} ≈ ${zahl(Math.round(f(t) / st) * st + 0, 0)}`, col]];
    x.save(); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1; x.beginPath(); x.moveTo(px, A.T); x.lineTo(px, H - A.B); x.moveTo(A.L, py); x.lineTo(px, py); x.stroke(); x.fillStyle = col; x.beginPath(); x.arc(px, py, 4.5, 0, 7); x.fill();
    x.font = '600 13px system-ui'; const w = Math.max(...z.map(l => x.measureText(l[0]).width)) + 16, h = 44, bx = px + 12 + w > W ? px - 12 - w : px + 12, by = py > H / 2 ? A.T : H - A.B - h - 6;
    x.fillStyle = F.grund; x.fillRect(bx, by, w, h); x.textAlign = 'left'; z.forEach((l, i) => { x.fillStyle = l[1]; x.fillText(l[0], bx + 8, by + 18 + i * 18); }); x.restore();
  }
  /* Taschenrechner mit t und Gleichungslöser in einer Zeile. Den Ansatz und die Koeffizienten liefert er nicht. knopf: Schaltflächen neben der Überschrift */
  const rechnerkarte = knopf => `<div class="panel"><div class="row" style="justify-content:space-between"><h3>Rechner</h3>${knopf}</div>
        ${K.taschenrechner('z. B. 240*e^(-0,3*5)', { x: true })}
        <div class="werk" style="margin-top:6px;padding-top:6px"><span class="small">Gleichung lösen</span><div class="gz">${[['g2', 't² +', 'Zahl vor t²'], ['g1', 't +', 'Zahl vor t'], ['g0', '=', 'Zahl ohne t'], ['gr', '', 'rechte Seite']].map(([n, t, a]) => `${K.rechenfeld(n, `class="ko" aria-label="${a}"`)}<span>${t}</span>`).join('')}</div><div class="werte" id="aus-g"></div></div></div>`;
  function rechner() {
    const aus = K.el('aus-g'); if (!aus) return;
    const T = ['g2', 'g1', 'g0', 'gr'].map(n => K.feld(n)), W = T.map(t => t.trim() ? Kern.rechne(t) : 0), text = t => `<span class="small dim">${t}</span>`, leer = !T[0].trim() && !T[1].trim(), falsch = W.some(v => v == null), L = leer || falsch ? [] : Velotec.loese(0, W[0], W[1], W[2] - W[3]);
    aus.innerHTML = leer ? '' : falsch ? text('Eingabe unvollständig') : L.length ? L.map((v, i) => K.wertknopf(L.length > 1 ? `t${'₁₂'[i]} ≈` : 't ≈', v)).join('') : text('keine Lösung');
  }
  return { achsen, kurve, ablesen, rechnerkarte, rechner, uebernimm: VeloWerkzeug(F).uebernimm };
};
