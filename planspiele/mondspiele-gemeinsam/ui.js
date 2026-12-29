'use strict';
/* Kleine Helfer der Kapitelseiten der „Mondspiele“: Formeln in den Karten links und das Diagramm mit eigener Parabel. Braucht buehne.js, umformer.js, graph.js und bilder.js. */
const MondUI = (() => {
  const EIGEN = '#7fe3f2', FUSS = 'x ist die Entfernung vom Absprung, dazu die Höhe über dem Boden, beides in m.', kursiv = (t, v = 'x') => t.replace(new RegExp(v, 'g'), `<i>${v}</i>`), zeile = (links, term, v) => `<p class="formel">${links} = ${kursiv(term, v)}</p>`;
  /* f(v) = c·v² + a·v + b aus den Koeffizienten [a, b, c] */
  const formel = (f, p, v = 'x') => zeile(`<i>${f}</i>(<i>${v}</i>)`, Umformer.term(p, v), v);
  const boden = farbe => (c, X, Y) => { c.fillStyle = farbe; c.fillRect(0, Y(0), 3000, 900); }, MOND = boden('rgba(170,165,205,.28)'), MARS = boden('rgba(217,119,74,.3)');
  const diagramm = (titel, legende, { vari = 'x', xName = vari + ' in m', yName = 'Höhe in m', hinter = MOND, thema, platz = 'z. B. 25+80^0,5', eigen = 'quad', ...o }) => ({ titel, legende, thema, eigen, vari, hoehe: 174, platz, male: (c, W, H, e, maus) => Graph.male(c, { x: 6, y: 4, b: W - 12, h: H - 8 }, { xName, yName, hinter, maus, xKurz: vari, lies: e, ...o, kurven: [...o.kurven || [], ...e ? [{ f: e, farbe: EIGEN }] : []] }) });
  /* Zeichenfläche eines Laufs vorbereiten; X und Y rechnen Meter in Pixel um */
  function flaeche(c, W, H, [x0, x1], [y0, y1]) { c.clearRect(0, 0, W, H); c.save(); c.beginPath(); c.roundRect(0, 0, W, H, 10); c.clip(); return { X: a => (a - x0) / (x1 - x0) * W, Y: a => (y1 - a) / (y1 - y0) * H }; }
  function spur(c, X, Y, f, von, bis, farbe) { c.strokeStyle = farbe; c.lineWidth = 3; c.setLineDash([2, 7]); c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 90; i++) { const v = von + (bis - von) * i / 90; c.lineTo(X(v), Y(f(v))); } c.stroke(); c.setLineDash([]); }
  const wort = (c, t, x, y, farbe = '#f6f4ff') => { c.font = '600 13px system-ui'; c.textAlign = 'center'; c.fillStyle = farbe; c.fillText(t, x, y); };
  return { EIGEN, FUSS, MOND, MARS, kursiv, zeile, formel, diagramm, flaeche, spur, wort, absatz: t => `<p style="margin-top:8px">${t}</p>` };
})();
