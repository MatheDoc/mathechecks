'use strict';
/* Zeichenhelfer für die Läufe von Nachspielzeit: Text, Strecken, Legende und Säulen Jahr für Jahr. Braucht kapitel.js, rechts bleiben 330 px frei. */
const NachLauf = (() => {
  let farben; const F = () => farben || (farben = Kapitel.farben());
  const text = (x, t, X, Y, f = F().text, font = '14px system-ui', a = 'left') => { x.textAlign = a; x.fillStyle = f; x.font = font; x.fillText(t, X, Y); };
  const strecke = (x, X0, Y0, X1, Y1, f, b = 2, strich = []) => { x.strokeStyle = f; x.lineWidth = b; x.setLineDash(strich); x.beginPath(); x.moveTo(X0, Y0); x.lineTo(X1, Y1); x.stroke(); x.setLineDash([]); };
  /* o: stand(j), grund, n, max, jahr (0 bis n), farbe(j), linie { w, t, f }, blass(j), blassText */
  function saeulen(x, W, H, o) {
    const l = 8, r = W - 330, u = H - 26, h = u - 22, w = (r - l) / (o.n + 1), Y = v => u - h * v / o.max, bis = Math.floor(o.jahr);
    x.clearRect(0, 0, W, H); strecke(x, l, u, r, u, 'rgba(200,240,230,.4)', 1.5);
    for (let j = 0; j <= o.n; j++) {
      const X = l + j * w + w * .14, b = w * .72; text(x, String(j), X + b / 2, H - 8, j <= bis ? F().text : F().dim, `${j <= bis ? 600 : 400} 13px system-ui`, 'center');
      if (j > Math.ceil(o.jahr)) { x.fillStyle = 'rgba(200,240,230,.05)'; x.fillRect(X, u - 5, b, 5); continue; }
      const q = j <= o.jahr ? 1 : o.jahr - bis, v = o.stand(j), g = Math.min(v, o.grund); if (j && j > o.jahr && q <= 0) continue;
      const ganz = (v - g) * (j <= o.jahr ? 1 : q); x.globalAlpha = j <= o.jahr ? 1 : .25 + .75 * q; x.fillStyle = 'rgba(159,240,222,.4)'; x.fillRect(X, Y(g), b, u - Y(g)); x.fillStyle = o.farbe(j); x.fillRect(X, Y(g + ganz), b, Y(g) - Y(g + ganz)); x.globalAlpha = 1;
    }
    /* blasse Vergleichslinie */
    x.strokeStyle = 'rgba(242,251,248,.75)'; x.lineWidth = 2; x.setLineDash([2, 5]); x.beginPath(); for (let j = 0; j <= Math.min(o.n, bis); j++) { const X = l + (j + .5) * w; j ? x.lineTo(X, Y(o.blass(j))) : x.moveTo(X, Y(o.blass(j))); } x.stroke(); x.setLineDash([]);
    const L = o.linie; strecke(x, l, Y(L.w), r + 6, Y(L.w), L.f, 2, [9, 6]); text(x, L.t, l + 4, Y(L.w) - 7, L.f, '600 14px system-ui');
  }
  /* Legende neben den Säulen; Einträge [Farbe, Text, gestrichelt] */
  const legende = (x, X, Y, E) => E.forEach(([f, t, strich], i) => { const y = Y + i * 21; if (strich) strecke(x, X, y - 5, X + 16, y - 5, f, 2.5, [3, 4]); else { x.fillStyle = f; x.fillRect(X, y - 11, 14, 12); } text(x, t, X + 23, y, F().dim, '13.5px system-ui'); });
  return { text, strecke, saeulen, legende };
})();
