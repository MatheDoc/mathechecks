'use strict';
/* Formelblatt der Finanzspiele: Eine Formel steht da, umgestellt wird am Bildschirm. Man wählt selbst, was auf beiden Seiten geschehen soll, das Blatt führt es aus und kürzt.
   Es rät nichts und sagt nicht, ob ein Schritt hilft. Hat man eine Größe allein auf einer Seite, wird die Formel gemerkt und lässt sich für den Rest der Partie benutzen.
   Zum Rechnen trägt man alle übrigen Werte ein. Welche Zahl wohin gehört und welcher Zinsfaktor gilt, entscheidet man selbst.
   Blatt-Rechnung (tu, wert, frei) ist ohne Browser nutzbar, karte, rechner und aktionen brauchen kapitel.js. */
const Formelblatt = (() => {
  /* Terme: 'Kn' (Größe), Zahl oder [Art, …]: ['mal', a, b], ['bruch', a, b], ['hoch', a, b], ['wurzel', a, n], ['log', q, a], ['minus', a, b], ['plus', a, b] */
  const gleich = (a, b) => JSON.stringify(a) === JSON.stringify(b), hat = (t, v) => Array.isArray(t) ? t.slice(1).some(x => hat(x, v)) : t === v;
  const durch = (t, x) => gleich(t, x) ? 1 : t[0] === 'mal' && gleich(t[1], x) ? t[2] : t[0] === 'mal' && gleich(t[2], x) ? t[1] : t[0] === 'bruch' ? ['bruch', t[1], mal(t[2], x)] : ['bruch', t, x];
  const mal = (t, x) => t === 1 ? x : t[0] === 'bruch' && gleich(t[2], x) ? t[1] : t[0] === 'bruch' && t[2][0] === 'mal' && (gleich(t[2][1], x) || gleich(t[2][2], x)) ? ['bruch', t[1], durch(t[2], x)] : t[0] === 'bruch' ? ['bruch', mal(t[1], x), t[2]] : ['mal', t, x];
  const TUN = {
    durch, mal,
    minus: (t, x) => gleich(t, x) ? 0 : t[0] === 'plus' && gleich(t[2], x) ? t[1] : ['minus', t, x], plus: (t, x) => t === 0 ? x : t[0] === 'minus' && gleich(t[2], x) ? t[1] : ['plus', t, x],
    wurzel: (t, n) => t[0] === 'hoch' && gleich(t[2], n) ? t[1] : ['wurzel', t, n], log: (t, q) => t[0] === 'hoch' && gleich(t[1], q) ? t[2] : gleich(t, q) ? 1 : ['log', q, t],
  };
  /* ein Schritt auf beiden Seiten */
  const tu = (G, [art, x]) => G.map(t => TUN[art](t, x));
  /* Größe, die allein auf einer Seite steht und auf der anderen nicht vorkommt: [Größe, Term], sonst null */
  const frei = ([l, r]) => typeof l === 'string' && !hat(r, l) ? [l, r] : typeof r === 'string' && !hat(l, r) ? [r, l] : null;
  function wert(t, W) {
    if (typeof t === 'number') return t; if (typeof t === 'string') return W[t]; const [a, b] = t.slice(1).map(x => wert(x, W));
    return { mal: a * b, bruch: a / b, hoch: a ** b, wurzel: a ** (1 / b), log: Math.log(b) / Math.log(a), minus: a - b, plus: a + b }[t[0]];
  }

  /* ---------- Oberfläche ---------- */
  const FORMELN = {
    zinseszins: { name: 'Zinseszinsformel', groessen: ['Kn', 'K0', 'q', 'n'], start: ['Kn', ['mal', 'K0', ['hoch', 'q', 'n']]],
      schritte: [['durch', 'K0'], ['durch', ['hoch', 'q', 'n']], ['mal', 'K0'], ['minus', 'K0'], ['wurzel', 'n'], ['log', 'q']] },
  };
  const NAME = { Kn: '<i>K</i><sub><i>n</i></sub>', K0: '<i>K</i><sub>0</sub>', q: '<i>q</i>', n: '<i>n</i>' }, SAG = { Kn: 'K n', K0: 'K 0', q: 'q', n: 'n' }, STUFE = { minus: 1, plus: 1, mal: 2, bruch: 3, log: 3, wurzel: 3, hoch: 3 };
  /* Wurzelhaken, wächst mit der Höhe dessen, was unter der Wurzel steht */
  const HAKEN = '<svg class="wh" viewBox="0 0 12 24" preserveAspectRatio="none" aria-hidden="true"><path d="M.6 14.6L3.2 12.8L6.6 22.8L11.4 .75H12" /></svg>';
  const bogen = d => `<svg viewBox="0 0 6 24" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" /></svg>`;   /* Klammer, wächst ebenso */
  const zeige = t => typeof t === 'number' ? String(t) : typeof t === 'string' ? NAME[t] : ({ mal: (a, b) => `${kl(a, 2)}<span class="op">·</span>${kl(b, 2)}`, minus: (a, b) => `${zeige(a)}<span class="op">−</span>${kl(b, 2)}`, plus: (a, b) => `${zeige(a)}<span class="op">+</span>${zeige(b)}`, bruch: (a, b) => `<span class="fr"><span>${zeige(a)}</span><span>${zeige(b)}</span></span>`,
    hoch: (a, b) => `${kl(a, 4)}<sup>${zeige(b)}</sup>`, wurzel: (a, b) => `<span class="wu"><span class="wn">${zeige(b)}</span>${HAKEN}<span class="wi"><span>${zeige(a)}</span></span></span>`, log: (a, b) => `log<sub>${zeige(a)}</sub><span class="kla">${bogen('M5.4 .8Q.8 6 .8 12T5.4 23.2')}<span>${zeige(b)}</span>${bogen('M.6 .8Q5.2 6 5.2 12T.6 23.2')}</span>` })[t[0]](t[1], t[2]);
  const kl = (t, st) => Array.isArray(t) && STUFE[t[0]] < st ? `(${zeige(t)})` : zeige(t);
  const knopf = ([art, x]) => ({ durch: `: ${zeige(x)}`, mal: `· ${zeige(x)}`, minus: `− ${zeige(x)}`, plus: `+ ${zeige(x)}`, wurzel: `<span class="wu"><span class="wn">${zeige(x)}</span>${HAKEN}<span class="wi leer"></span></span>`, log: `log<sub>${zeige(x)}</sub>` })[art];
  const sag = ([art, x]) => ({ durch: 'durch ', mal: 'mal ', minus: 'minus ', plus: 'plus ', wurzel: 'Wurzel ziehen, Wurzelexponent ', log: 'Logarithmus zur Basis ' })[art] + (Array.isArray(x) ? 'q hoch n' : SAG[x]);
  let F = null; const TIEFE = 4;
  /* Zustand in Kapitel.S.fb: weg (Folge der Gleichungen), da (gemerkte Formeln), zeigt (gemerkte Größe, nach der die Formel gerade umgestellt steht) */
  const neu = art => { const f = FORMELN[art], g = frei(f.start); return { fb: { art, weg: [f.start], da: { [g[0]]: f.start } } }; };
  const st = () => Kapitel.S.fb, jetzt = () => st().weg[st().weg.length - 1];
  function innen() {
    F = FORMELN[st().art]; const { weg, da } = st(), G = jetzt(), f = frei(G), tief = weg.length > TIEFE;
    return `<div class="fkopf"><h3>${F.name}</h3><span class="sp"></span>${Object.keys(da).map(v => `<button data-act="fzeige" data-k="${v}" class="${f && f[0] === v ? 'an' : ''}" title="Gemerkte Formel für ${SAG[v]} benutzen">${NAME[v]} =</button>`).join('')}</div>
      <div class="gl" role="math"><span>${zeige(G[0])}<span class="op">=</span>${zeige(G[1])}</span></div>
      <div class="fschr"><span class="small dim">Umstellen, auf beiden Seiten:</span><span class="fkn">${F.schritte.map((s, i) => `<button data-act="fschritt" data-i="${i}" aria-label="${sag(s)}"${tief ? ' disabled' : ''}>${knopf(s)}</button>`).join('')}<button class="zur" data-act="fzurueck"${weg.length < 2 ? ' disabled' : ''} aria-label="Schritt zurück" title="Schritt zurück">↶</button></span></div>
      <div class="fein">${F.groessen.map(v => `<label><span class="gr">${NAME[v]} =</span>${Kapitel.rechenfeld('f' + v, `aria-label="Wert für ${SAG[v]}"`)}</label>`).join('')}</div><div class="faus" id="faus" role="status"></div>`;
  }
  const karte = () => `<div class="panel eng fblatt" id="fblatt">${innen()}</div>`;
  const ersetze = () => { const e = document.getElementById('fblatt'); if (e) { e.innerHTML = innen(); rechner(); } };
  /* Zahl oder kurzer Term, etwa 1+3/100 */
  const lies = v => { const t = Kapitel.feld('f' + v).trim(); return t ? Kern.rechne(t.replace(/[€\s\u00a0]/g, '')) : undefined; }, schreib = v => { const t = Kern.zahl(v, Math.abs(v) >= 100 ? 2 : 5); return t.includes(',') ? t.replace(/0+$/, '').replace(/,$/, '') : t; };
  /* art der Ausgabe: { v, w } Ergebnis oder { t } Hinweis */
  function ergebnis(G, W) {
    const g = F.groessen, leer = g.filter(v => W[v] === undefined), f = frei(G);
    if (leer.length === g.length) return { t: 'Werte eintragen, die gesuchte Größe leer lassen.' }; if (g.some(v => W[v] === null)) return { t: 'Ein Eintrag ist keine Zahl.' };
    if (!leer.length) return { t: 'Lass die gesuchte Größe leer.' }; if (leer.length > 1) return { t: `Es fehlen noch Werte: Leer bleibt nur die gesuchte Größe.` };
    if (!f || f[0] !== leer[0]) return { t: `Gesucht ist ${NAME[leer[0]]}. Danach ist die Formel noch nicht umgestellt.` };
    const w = wert(f[1], W); return isFinite(w) ? { v: f[0], w } : { t: 'Mit diesen Werten gibt es kein Ergebnis.' };
  }
  /* lange Gleichungen verkleinern, bis sie in den Kasten passen */
  function passe() { const k = document.querySelector('#fblatt .gl'), g = k && k.firstElementChild; if (!g) return; g.style.fontSize = ''; const f = Math.min((k.clientWidth - 14) / g.offsetWidth, (k.clientHeight - 8) / g.offsetHeight); if (f < 1) g.style.fontSize = Math.max(.5, f * .97) + 'em'; }
  function rechner() {
    const a = document.getElementById('faus'); if (!a) return; passe(); const e = ergebnis(jetzt(), Object.fromEntries(F.groessen.map(v => [v, lies(v)])));
    a.innerHTML = e.t ? `<span class="small dim">${st().weg.length > TIEFE ? 'So wird es nicht einfacher. Geh Schritte zurück.' : e.t}</span>` : `<span class="ferg">${NAME[e.v]} = ${schreib(e.w)}</span><span class="sp"></span>${document.getElementById('ein-0') ? knopfZiel('ein-0', 'Antwort', e.w) : ''}${knopfZiel('r-t', 'Rechner', e.w)}`;
  }
  const knopfZiel = (id, name, w) => `<button class="hin" data-act="fwert" data-ziel="${id}" data-v="${w}" title="Ergebnis übernehmen: ${name}">→ ${name}</button>`;
  const merk = () => { const f = frei(jetzt()); if (f && !st().da[f[0]]) st().da[f[0]] = f; };
  const aktionen = {
    fschritt: b => { st().weg.push(tu(jetzt(), F.schritte[+b.dataset.i])); merk(); ersetze(); }, fzurueck: () => { st().weg.pop(); ersetze(); },
    fzeige: b => { const G = st().da[b.dataset.k], s = F.start; st().weg = gleich(G, s) ? [s] : [s, G]; ersetze(); },
    /* Ergebnis in die Antwort (gerundet) oder an die Schreibstelle im Taschenrechner (genauer) */
    fwert: b => { const v = +b.dataset.v, f = document.getElementById(b.dataset.ziel), r = b.dataset.ziel === 'r-t'; if (!f) return; const t = v.toFixed(r ? 10 : Math.abs(v) >= 100 ? 2 : 5).replace(/\.?0+$/, '').replace('.', ',');
      if (!r) return Kapitel.setzeFeld(f, t); const a = f.selectionStart; Kapitel.setzeFeld(f, f.value.slice(0, a) + t + f.value.slice(f.selectionEnd), a + t.length); },
  };
  return { FORMELN, tu, frei, wert, neu, karte, rechner, aktionen };
})();
if (typeof module !== 'undefined') module.exports = Formelblatt;
