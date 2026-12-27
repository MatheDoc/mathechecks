'use strict';
/* Werkzeuge der Bude, ergänzen den Taschenrechner aus kapitel.js. Braucht kapitel.js, die Verteilungstabelle dazu glueck.js, Binomial-Rechner und Diagramm binomial.js.
   Verteilungstabelle: Der Schüler trägt Werte und Wahrscheinlichkeiten ein, sie liefert Summe, Erwartungswert und Standardabweichung. Dass ein Wert Einsatz minus Auszahlung ist, sagt sie nicht.
   Gleichungslöser: zwei Gleichungen mit den Unbekannten x und y; aufstellen muss sie der Schüler, auch was x und y bedeuten.
   Binomial-Rechner: n, p und beide Grenzen wählt der Schüler. Säulendiagramm: Rahmen und Säulen einer Verteilung. */
const BudeWerkzeug = (() => {
  const K = Kapitel, { zahl, ganz, NB } = Kern, SPALTEN = [0, 1, 2, 3];
  const zeile = (n, name, was) => `<span>${name}</span>${SPALTEN.map(i => K.rechenfeld(n + i, `aria-label="${was} ${i + 1}"`)).join('')}`;
  const tabelle = () => `<div class="panel"><h3>Verteilungstabelle</h3><div class="vt">${zeile('w', '<em>x<sub>i</sub></em>', 'Wert')}${zeile('p', '<em>P</em>(<em>X</em> = <em>x<sub>i</sub></em>)', 'Wahrscheinlichkeit')}</div><div class="vt-aus" id="vt-aus"></div></div>`;
  /* Ausgabe zu den eingetragenen Spalten; leere Spalten zählen nicht */
  function auswerten() {
    const voll = SPALTEN.filter(i => K.feld('w' + i).trim() || K.feld('p' + i).trim()), V = voll.map(i => [Kern.rechne(K.feld('w' + i)), Kern.rechne(K.feld('p' + i))]);
    if (!voll.length) return '<span class="dim">Trag die möglichen Werte und ihre Wahrscheinlichkeiten ein, gern als Bruch wie 3/8.</span>';
    if (V.some(([x, p]) => x == null || p == null)) return '<span class="dim">Eine Spalte ist noch unvollständig.</span>';
    if (V.some(([, p]) => p < 0 || p > 1)) return '<span class="loss">Eine Wahrscheinlichkeit liegt zwischen 0 und 1.</span>';
    const { summe, E, sd } = Glueck.kennzahlen(V);
    if (Math.abs(summe - 1) > 0.0015) return `<span class="loss">Die Wahrscheinlichkeiten ergeben zusammen ${K.kurz(summe)}, es muss aber 1 sein.</span>`;
    return `<span>Summe ${zahl(1)}</span>${K.wertknopf('E(X)', E)}${K.wertknopf('σ(X)', sd)}`;
  }

  /* Gleichungslöser: je Zeile Zahl vor x, Zahl vor y und rechte Seite, auch als Term; ein leeres Feld vor x oder y zählt 0 */
  const gleichungen = () => `<div class="panel"><h3>Zwei Gleichungen lösen</h3><div class="gs">${[1, 2].map(i => ['a', 'b', 'c'].map((s, j) => K.rechenfeld(`g${i}${s}`, `aria-label="Gleichung ${i}, ${['Zahl vor x', 'Zahl vor y', 'rechte Seite'][j]}"`) + ['<span><em>x</em> +</span>', '<span><em>y</em> =</span>', ''][j]).join('')).join('')}</div><div class="vt-aus" id="gs-aus"></div></div>`;
  function loesen() {
    const text = t => `<span class="dim">${t}</span>`, T = [1, 2].map(i => ['a', 'b', 'c'].map(s => K.feld(`g${i}${s}`).trim())); if (T.flat().every(t => !t)) return text('Trag zwei Gleichungen ein, Terme sind erlaubt.');
    const W = T.map(z => z.map((t, j) => t || j === 2 ? Kern.rechne(t) : 0)); if (T.some(z => !z[2] || !z[0] && !z[1]) || W.flat().some(v => v == null)) return text('Eine Gleichung ist noch unvollständig.');
    const [[a, b, c], [d, e, f]] = W, D = a * e - b * d; if (Math.abs(D) < 1e-9) return text('Dafür gibt es keine eindeutige Lösung.');
    return K.wertknopf('x', (c * e - b * f) / D) + K.wertknopf('y', (a * f - c * d) / D);
  }

  /* Binomial-Rechner; aus: Text, solange er außer Betrieb ist */
  const binomial = (aus = '') => { const f = (k, t, ph) => `<label for="r-${k}">${t}</label>${K.rechenfeld(k, `class="ko" placeholder="${ph}"`)}`;
    return `<h3>Binomial-Rechner</h3>${aus ? `<div class="kasten falsch" style="min-height:77px;margin-top:8px"><b class="t">Außer Betrieb</b>${aus}</div>` : `<div class="bin">${f('n', 'Drehs n', '')}${f('p', 'Chance p', 'z. B. 3/4')}${f('a', 'von', '')}${f('b', 'bis', '')}</div>`}<div class="aus" id="aus-b"></div>`; };
  function intervall() {
    const L = ['n', 'p', 'a', 'b'], W = L.map(k => Kern.rechne(K.feld(k))), [n, p, a, b] = W;
    return L.every(k => !K.feld(k).trim()) ? '' : W.some(x => x == null) ? 'Vier Angaben nötig' : !ganz(n) || n < 1 || n > 1000 ? 'n: ganze Zahl bis 1000' : p <= 0 || p >= 1 ? 'p liegt zwischen 0 und 1' : !ganz(a) || !ganz(b) ? 'Grenzen: ganze Zahlen' : a > b ? '„von“ ist größer als „bis“' : K.wertknopf(`P(${zahl(a)} ≤ X ≤ ${zahl(b)}) ≈`, Binomial.verteilung(n, p).zwischen(Math.max(0, a), b));
  }
  /* Rahmen eines Säulendiagramms: Bereich lo bis hi und Höhe max liefert bereich(), etwa vier σ um den Erwartungswert; achse: Beschriftung */
  function saeulen(x, o) {
    const { X0, Y0, W, H, lo, hi, max, achse } = o, F = K.farben(), L = 42, B = 40, T = 10, w = (W - L - 8) / (hi - lo + 1), X = k => X0 + L + (k - lo + .5) * w, Y = v => Y0 + T + (H - T - B) * (1 - v / max), sy = max > .5 ? .2 : max > .12 ? .05 : .02, sx = [1, 2, 5, 10].find(v => v * w >= 26);
    x.font = '13px system-ui'; x.fillStyle = F.dim; x.strokeStyle = 'rgba(190,215,255,.13)'; x.lineWidth = 1; x.textAlign = 'right'; for (let v = 0; v <= Math.min(1, max) + 1e-9; v += sy) { x.beginPath(); x.moveTo(X0 + L, Y(v)); x.lineTo(X0 + W - 6, Y(v)); x.stroke(); x.fillText(zahl(100 * v, 0) + NB + '%', X0 + L - 5, Y(v) + 4); }
    x.textAlign = 'center'; for (let k = Math.ceil(lo / sx) * sx; k <= hi; k += sx) x.fillText(k, X(k), Y(0) + 16); x.fillText(achse, X0 + L + (W - L) / 2, Y0 + H - 6);
    return { X, Y, w, saeule: (k, v, col) => { x.fillStyle = col; x.fillRect(X(k) - w * .41, Y(v), w * .82, Y(0) - Y(v)); } };
  }
  const bereich = (...V) => ({ lo: Math.max(0, Math.floor(Math.min(...V.map(v => v.mu - 3.8 * v.sd)))), hi: Math.ceil(Math.max(...V.map(v => v.mu + 4.2 * v.sd))), max: Math.max(...V.flatMap(v => v.pm)) * 1.12 });

  /* nach jeder Eingabe: die Werkzeuge, soweit sie auf dem Bildschirm sind */
  const rechner = () => { const t = K.el('vt-aus'), b = K.el('aus-b'), g = K.el('gs-aus'); if (g) g.innerHTML = loesen(); if (t) t.innerHTML = auswerten(); if (b && K.el('r-n')) b.innerHTML = intervall(); };
  /* Ein Ergebnis gehört nie in das Werkzeug, aus dem es kommt: War dessen Feld zuletzt benutzt, geht es in die Antwort, bei einer Entscheidung in den Taschenrechner.
     Ist nach Prozent gefragt, wird aus 0,5312 dabei 53,1. */
  K.app.addEventListener('click', e => {
    const b = e.target.closest('#vt-aus .wert, #gs-aus .wert, #aus-b .wert'); if (!b) return; const q = K.frageJetzt(), feld = q && K.el('ein-0');
    if (/^r-([wp]\d|g\d[abc]|[npab])$/.test(K.S.letzt)) K.S.letzt = feld ? 'ein-0' : 'r-t';
    if (feld && K.S.letzt === 'ein-0' && q.einheit === '%' && b.closest('#aus-b')) { e.stopPropagation(); K.setzeFeld(feld, K.kurz(Math.round(1000 * b.dataset.v) / 10)); }
  }, true);
  return { tabelle, gleichungen, binomial, saeulen, bereich, rechner };
})();
