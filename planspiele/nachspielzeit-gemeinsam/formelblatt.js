'use strict';
/* Formelblatt der Finanzspiele: Eine Formel steht da, umgestellt wird am Bildschirm. Man wählt selbst, was auf beiden Seiten geschehen soll, das Blatt führt es aus und kürzt.
   Es rät nichts und sagt nicht, ob ein Schritt hilft. Hat man eine Größe allein auf einer Seite, wird die Formel gemerkt und lässt sich für den Rest der Partie benutzen.
   Zum Rechnen trägt man alle übrigen Werte ein. Welche Zahl wohin gehört und welcher Zinsfaktor gilt, entscheidet man selbst.
   Blatt-Rechnung (tu, wert, frei) ist ohne Browser nutzbar, karte, rechner und aktionen brauchen kapitel.js. */
const Formelblatt = (() => {
  /* Terme: 'Kn' (Größe), Zahl oder [Art, …]: ['mal', a, b], ['bruch', a, b], ['hoch', a, b], ['wurzel', a, n], ['log', q, a], ['minus', a, b], ['plus', a, b] */
  const gleich = (a, b) => JSON.stringify(a) === JSON.stringify(b), hat = (t, v) => Array.isArray(t) ? t.slice(1).some(x => hat(x, v)) : t === v;
  /* t geteilt durch x, falls x als Faktor darin steckt, sonst null */
  const nimm = (t, x) => { if (gleich(t, x)) return 1; if (t[0] === 'mal') for (const i of [1, 2]) { const r = nimm(t[i], x); if (r != null) return r === 1 ? t[3 - i] : i === 1 ? ['mal', r, t[2]] : ['mal', t[1], r]; } if (t[0] === 'bruch') { const r = nimm(t[1], x); if (r != null) return ['bruch', r, t[2]]; } return null; };
  const durch = (t, x) => { const r = nimm(t, x); return r != null ? r : t[0] === 'bruch' ? ['bruch', t[1], mal(t[2], x)] : ['bruch', t, x]; };
  const mal = (t, x) => { if (t === 1) return x; if (x === 1) return t; if ((t[0] === 'plus' || t[0] === 'minus') && t.slice(1).some(s => s[0] === 'bruch' && nimm(s[2], x) != null)) return [t[0], mal(t[1], x), mal(t[2], x)]; if (t[0] !== 'bruch') return ['mal', t, x]; const r = nimm(t[2], x); return r == null ? ['bruch', mal(t[1], x), t[2]] : r === 1 ? t[1] : ['bruch', t[1], r]; };
  const TUN = {
    durch, mal,
    minus: (t, x) => gleich(t, x) ? 0 : t[0] === 'plus' && gleich(t[2], x) ? t[1] : t[0] === 'plus' && gleich(t[1], x) ? t[2] : ['minus', t, x], plus: (t, x) => t === 0 ? x : t[0] === 'minus' && gleich(t[2], x) ? t[1] : ['plus', t, x],
    wurzel: (t, n) => t[0] === 'hoch' && gleich(t[2], n) ? t[1] : ['wurzel', t, n], log: (t, q) => t[0] === 'hoch' && gleich(t[1], q) ? t[2] : gleich(t, q) ? 1 : ['log', q, t],
  };
  const hatTerm = (t, x) => gleich(t, x) || (Array.isArray(t) && t.slice(1).some(s => hatTerm(s, x)));
  /* Summe aus Vorzeichen und Termen, ein positiver zuerst; null, wenn es keinen gibt. glieder zerlegt sie wieder, faktoren zerlegt ein Produkt */
  const summe = l => { const S = [...l].sort((a, b) => b[0] - a[0]); return !S.length || S[0][0] < 0 ? null : S.slice(1).reduce((t, [z, s]) => [z > 0 ? 'plus' : 'minus', t, s], S[0][1]); };
  const glieder = (t, z = 1) => t === 0 ? [] : t[0] === 'plus' || t[0] === 'minus' ? [...glieder(t[1], z), ...glieder(t[2], t[0] === 'plus' ? z : -z)] : [[z, t]], faktoren = t => t[0] === 'mal' ? [...faktoren(t[1]), ...faktoren(t[2])] : [t];
  const produkt = L => L.filter(f => f !== 1).reduce((a, b) => a == null ? b : ['mal', a, b], null) ?? 1;
  /* Vier Schritte, um nach n umzustellen, x ist q^n. Jeder tut nur, was auf dem Knopf steht, und gibt null, wenn er gerade nicht geht.
     aufloesen: Klammern mit x ausmultiplizieren, r·(x − 1) wird zu r·x − r. sortieren: alle Glieder mit x auf eine Seite, die übrigen auf die andere.
     ausklammern: x aus einer Summe, in der jedes Glied x als Faktor hat. klammer: durch die Klammer teilen, die neben x steht. */
  const aufloesen = (G, x) => {
    let da = false; const H = G.map(t => { const l = glieder(t).flatMap(([z, s]) => { const f = faktoren(s), i = f.findIndex(u => (u[0] === 'plus' || u[0] === 'minus') && hatTerm(u, x)); if (f.length < 2 || i < 0) return [[z, s]]; da = true; return glieder(f[i]).map(([y, u]) => [z * y, produkt([...f.slice(0, i), ...faktoren(u), ...f.slice(i + 1)])]); }); return l.length ? summe(l) : 0; });
    return da && !H.includes(null) ? H : null;
  };
  const rein = (t, x) => { const k = nimm(t, x); return k != null && !hatTerm(k, x) ? k : null; };
  const sortieren = (G, x) => {
    const [L, R] = G.map(t => glieder(t).map(([z, s]) => [z, s, hatTerm(s, x)])); if ([...L, ...R].some(([, s, m]) => m && rein(s, x) == null)) return null; const nur = (l, m) => l.every(g => g[2] === m); if ((nur(L, true) && nur(R, false)) || (nur(L, false) && nur(R, true))) return null;
    const teil = (l, m, f) => l.filter(g => g[2] === m).map(([z, s]) => [z * f, s]); for (const f of [1, -1]) { const a = summe([...teil(R, true, f), ...teil(L, true, -f)]), b = summe([...teil(L, false, f), ...teil(R, false, -f)]); if (a != null && b != null) return [b, a]; } return null;
  };
  const ausklammern = (G, x) => { for (const i of [0, 1]) { const l = glieder(G[i]).map(([z, s]) => [z, rein(s, x)]); if (l.length < 2 || l.some(g => g[1] == null)) continue; const k = summe(l); if (k != null) return G.map((t, j) => j === i ? ['mal', x, k] : t); } return null; };
  const klammer = (G, x) => { for (const t of G) { const k = nimm(t, x); if (k && (k[0] === 'minus' || k[0] === 'plus')) return G.map(s => durch(s, k)); } return null; };
  const SCHRITT = { aufloesen, sortieren, ausklammern, klammer }, NACH_N = x => Object.keys(SCHRITT).map(k => [k, x]);
  /* ein Schritt auf beiden Seiten */
  const tu = (G, [art, x]) => SCHRITT[art] ? SCHRITT[art](G, x) : G.map(t => TUN[art](t, x));
  /* Größe, die allein auf einer Seite steht und auf der anderen nicht vorkommt: [Größe, Term], sonst null */
  const frei = ([l, r]) => typeof l === 'string' && !hat(r, l) ? [l, r] : typeof r === 'string' && !hat(l, r) ? [r, l] : null;
  function wert(t, W) {
    if (typeof t === 'number') return t; if (typeof t === 'string') return W[t]; const [a, b] = t.slice(1).map(x => wert(x, W));
    return { mal: a * b, bruch: a / b, hoch: a ** b, wurzel: a ** (1 / b), log: Math.log(b) / Math.log(a), minus: a - b, plus: a + b }[t[0]];
  }

  /* ---------- Oberfläche ---------- */
  const Q = ['hoch', 'q', 'n'], Q1 = ['minus', 'q', 1], QN1 = ['minus', Q, 1];
  /* reiter: kurze Bezeichnung, wenn ein Kapitel mehrere Formeln hat; legende: was die Buchstaben heißen; loesbar: Größen, nach denen diese Schritte führen (sonst alle) */
  const FORMELN = {
    zinseszins: { name: 'Zinseszinsformel', groessen: ['Kn', 'K0', 'q', 'n'], start: ['Kn', ['mal', 'K0', ['hoch', 'q', 'n']]],
      schritte: [['durch', 'K0'], ['durch', ['hoch', 'q', 'n']], ['mal', 'K0'], ['minus', 'K0'], ['wurzel', 'n'], ['log', 'q']] },
    annuitaet: { name: 'Annuitätenformel', reiter: 'mit <i>K</i><sub>0</sub>', groessen: ['A', 'K0', 'q', 'n'], loesbar: ['A', 'K0'], legende: '<i>A</i> Annuität, <i>K</i><sub>0</sub> Kredit, <i>q</i> Zinsfaktor, <i>n</i> Jahre', start: ['A', ['bruch', ['mal', ['mal', 'K0', Q], Q1], QN1]],
      schritte: [['mal', QN1], ['durch', Q], ['durch', Q1], ['durch', 'K0'], ['minus', 'K0'], ['log', 'q']] },
    laufzeit: { name: 'Laufzeit', reiter: 'mit <i>T</i><sub>1</sub>', groessen: ['A', 'T1', 'q', 'n'], legende: '<i>A</i> Annuität, <i>T</i><sub>1</sub> erste Tilgung, <i>q</i> Zinsfaktor, <i>n</i> Jahre', start: ['A', ['mal', 'T1', Q]],
      schritte: [['durch', 'T1'], ['durch', Q], ['mal', 'T1'], ['minus', 'T1'], ['wurzel', 'n'], ['log', 'q']] },
  };
  /* Rentenendwert, Zahlung am Jahresende oder am Jahresanfang. tiefe: so viele Schritte braucht der längste sinnvolle Weg */
  const RENTE = (R, zaehler, mehr, reiter) => ({ name: 'Rentenendwert', reiter, paar: ['Endwert', reiter], tiefe: 4 + mehr.length, groessen: [R, 'r', 'q', 'n'], loesbar: [R, 'r', 'n'], legende: `${NAME[R]} Endwert, <i>r</i> Zahlung im Jahr, <i>q</i> Zinsfaktor, <i>n</i> Jahre`, start: [R, ['bruch', ['mal', zaehler, QN1], Q1]],
    schritte: [['mal', Q1], ['durch', QN1], ['durch', 'r'], ...mehr, ['plus', 1], ['log', 'q']] });
  /* Rentenbarwert. Der längste sinnvolle Weg (nach n) hat sieben Schritte, einer mehr ist als Umweg frei */
  const BARWERT = (R, zaehler, mehr, reiter) => ({ name: 'Rentenbarwert', reiter, paar: ['Barwert', reiter], tiefe: 8, groessen: [R, 'r', 'q', 'n'], loesbar: [R, 'r', 'n'], legende: `${NAME[R]} Barwert, <i>r</i> Zahlung im Jahr, <i>q</i> Zinsfaktor, <i>n</i> Jahre`, start: [R, ['bruch', ['mal', zaehler, QN1], ['mal', Q, Q1]]],
    schritte: [['mal', Q1], ['mal', Q], ['durch', QN1], ...mehr, ...NACH_N(Q), ['log', 'q']] });
  /* Kapitalaufbau (zeichen plus) und Kapitalabbau (minus). paar: zwei Schalter statt einer Reihe Reiter, [Richtung, Zahlungsweise] */
  const KAPITAL = (E, art, zaehler, mehr, paar) => { const R = ['bruch', ['mal', zaehler, QN1], Q1], K = ['mal', 'K0', Q], auf = art === 'plus'; return { name: 'Kapital', paar, tiefe: 8, bruch: R, groessen: [E, 'K0', 'r', 'q', 'n'], loesbar: [E, 'K0', 'r', 'n'], legende: `${NAME[E]} am Ende, <i>K</i><sub>0</sub> heute, <i>r</i> Zahlung im Jahr, <i>n</i> Jahre`, start: [E, [art, K, R]],
    schritte: [auf ? ['minus', R] : ['plus', R], auf ? ['minus', K] : ['minus', E], ['mal', Q1], ['durch', QN1], ['durch', Q], ...mehr, ...NACH_N(Q), ['log', 'q']] }; };
  /* Restschuld nach k Jahren, dieselbe Rechnung wie ein nachschüssiger Kapitalabbau. Hier nur nach RK, K0 und A */
  const REST = () => { const R = ['bruch', ['mal', 'A', QN1], Q1]; return { name: 'Restschuld', reiter: 'mit <i>RK</i><sub><i>k</i></sub>', namen: { n: '<i>k</i>' }, sagt: { n: 'k' }, tiefe: 6, groessen: ['RK', 'K0', 'A', 'q', 'n'], loesbar: ['RK', 'K0', 'A'], legende: '<i>K</i><sub>0</sub> heute, <i>A</i> Annuität, <i>RK</i><sub><i>k</i></sub> nach <i>k</i> Jahren', start: ['RK', ['minus', ['mal', 'K0', Q], R]],
    schritte: [['plus', R], ['minus', 'RK'], ['mal', Q1], ['durch', QN1], ['durch', Q]] }; };
  const NAME = { RK: '<i>RK</i><sub><i>k</i></sub>', En: '<i>E</i><sub><i>n</i></sub>', Ev: '<i class="quer">E</i><sub><i>n</i></sub>', R0: '<i>R</i><sub>0</sub>', Rq: '<i class="quer">R</i><sub>0</sub>', Rn: '<i>R</i><sub><i>n</i></sub>', Rv: '<i class="quer">R</i><sub><i>n</i></sub>', r: '<i>r</i>', Kn: '<i>K</i><sub><i>n</i></sub>', K0: '<i>K</i><sub>0</sub>', q: '<i>q</i>', n: '<i>n</i>', A: '<i>A</i>', T1: '<i>T</i><sub>1</sub>' }, SAG = { 1: '1', RK: 'R K k', En: 'E n', Ev: 'E n quer', R0: 'R 0', Rq: 'R 0 quer', r: 'r', Rn: 'R n', Rv: 'R n quer', A: 'A', T1: 'T 1', Kn: 'K n', K0: 'K 0', q: 'q', n: 'n' }, STUFE = { minus: 1, plus: 1, mal: 2, bruch: 3, log: 3, wurzel: 3, hoch: 3 };
  Object.assign(FORMELN, { restschuld: REST(), endwertNach: RENTE('Rn', 'r', [], 'nachschüssig'), endwertVor: RENTE('Rv', ['mal', 'r', 'q'], [['durch', 'q']], 'vorschüssig'),
    barwertNach: BARWERT('R0', 'r', [], 'nachschüssig'), barwertVor: BARWERT('Rq', ['mal', 'r', 'q'], [['durch', 'q']], 'vorschüssig'),
    aufNach: KAPITAL('En', 'plus', 'r', [], ['Aufbau', 'nachschüssig']), aufVor: KAPITAL('Ev', 'plus', ['mal', 'r', 'q'], [['durch', 'q']], ['Aufbau', 'vorschüssig']),
    abNach: KAPITAL('En', 'minus', 'r', [], ['Abbau', 'nachschüssig']), abVor: KAPITAL('Ev', 'minus', ['mal', 'r', 'q'], [['durch', 'q']], ['Abbau', 'vorschüssig']) });
  /* Wurzelhaken, wächst mit der Höhe dessen, was unter der Wurzel steht */
  const HAKEN = '<svg class="wh" viewBox="0 0 12 24" preserveAspectRatio="none" aria-hidden="true"><path d="M.6 14.6L3.2 12.8L6.6 22.8L11.4 .75H12" /></svg>';
  const bogen = d => `<svg viewBox="0 0 6 24" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" /></svg>`;   /* Klammer, wächst ebenso */
  /* namen: andere Buchstaben für eine Formel, etwa k statt n */
  const name_ = t => F && F.namen && F.namen[t] || NAME[t], sagName = t => F && F.sagt && F.sagt[t] || SAG[t];
  const zeige = t => typeof t === 'number' ? String(t) : typeof t === 'string' ? name_(t) : ({ mal: (a, b) => `${kl(a, 2)}<span class="op">·</span>${kl(b, 2)}`, minus: (a, b) => `${zeige(a)}<span class="op">−</span>${kl(b, 2)}`, plus: (a, b) => `${zeige(a)}<span class="op">+</span>${zeige(b)}`, bruch: (a, b) => `<span class="fr"><span>${zeige(a)}</span><span>${zeige(b)}</span></span>`,
    hoch: (a, b) => `${kl(a, 4)}<sup>${zeige(b)}</sup>`, wurzel: (a, b) => `<span class="wu"><span class="wn">${zeige(b)}</span>${HAKEN}<span class="wi"><span>${zeige(a)}</span></span></span>`, log: (a, b) => `log<sub>${zeige(a)}</sub><span class="kla">${bogen('M5.4 .8Q.8 6 .8 12T5.4 23.2')}<span>${zeige(b)}</span>${bogen('M.6 .8Q5.2 6 5.2 12T.6 23.2')}</span>` })[t[0]](t[1], t[2]);
  const kl = (t, st) => Array.isArray(t) && STUFE[t[0]] < st ? `(${zeige(t)})` : zeige(t);
  const knopf = ([art, x]) => x[0] === 'bruch' ? `${art === 'plus' ? '+' : '−'} Bruch` : ({ durch: `: ${kl(x, 2)}`, mal: `· ${kl(x, 2)}`, minus: `− ${zeige(x)}`, plus: `+ ${zeige(x)}`, wurzel: `<span class="wu"><span class="wn">${zeige(x)}</span>${HAKEN}<span class="wi leer"></span></span>`, log: `log<sub>${zeige(x)}</sub>`, aufloesen: 'Klammer auflösen', sortieren: `${zeige(x)} auf eine Seite`, ausklammern: `${zeige(x)} ausklammern`, klammer: ': ( … )' })[art];
  const sag = s => F.sagt ? sage(s).replace('hoch n', 'hoch k') : sage(s), sage = ([art, x]) => art === 'aufloesen' ? 'Klammern mit q hoch n auflösen' : art === 'sortieren' ? 'Alle Glieder mit q hoch n auf eine Seite bringen' : art === 'ausklammern' ? 'q hoch n ausklammern' : art === 'klammer' ? 'durch die Klammer neben q hoch n' : ({ durch: 'durch ', mal: 'mal ', minus: 'minus ', plus: 'plus ', wurzel: 'Wurzel ziehen, Wurzelexponent ', log: 'Logarithmus zur Basis ' })[art] + (x[0] === 'bruch' ? 'den Bruch' : gleich(x, ['mal', 'K0', Q]) ? 'K 0 mal q hoch n' : gleich(x, Q) ? 'q hoch n' : gleich(x, Q1) ? 'Klammer q minus 1' : gleich(x, QN1) ? 'Klammer q hoch n minus 1' : sagName(x));
  let F = null; const TIEFE = 4;
  /* Zustand in Kapitel.S.fb: art (gewählte Formel) und je Formel in alle: weg (Folge der Gleichungen), da (gemerkte Formeln), zeigt (gemerkte Größe, nach der die Formel gerade umgestellt steht) */
  const neu = (...arten) => ({ fb: { art: arten[0], alle: Object.fromEntries(arten.map(a => [a, { weg: [FORMELN[a].start], da: { [frei(FORMELN[a].start)[0]]: FORMELN[a].start } }])) } });
  const st = () => Kapitel.S.fb.alle[Kapitel.S.fb.art], jetzt = () => st().weg[st().weg.length - 1];
  function innen() {
    const { art, alle } = Kapitel.S.fb, arten = Object.keys(alle); F = FORMELN[art]; const paar = F.paar && new Set(arten.map(a => FORMELN[a].paar[0])).size > 1, { weg, da } = st(), G = jetzt(), f = frei(G), tief = weg.length > (F.tiefe || TIEFE);
    /* Schalter: die andere Hälfte des Paars bleibt stehen */
    const schalter = i => `<span class="fpaar">${[...new Set(arten.map(a => FORMELN[a].paar[i]))].map(w => { const k = arten.find(a => FORMELN[a].paar[i] === w && FORMELN[a].paar[1 - i] === F.paar[1 - i]); return `<button data-act="fart" data-k="${k}" class="reiter ${k === art ? 'an' : ''}" aria-pressed="${k === art}">${w}</button>`; }).join('')}</span>`;
    return `${paar ? `<div class="fkopf">${schalter(0)}<span class="sp"></span>${schalter(1)}</div>` : ''}<div class="fkopf">${paar ? `<span class="small dim">Umgestellt nach:</span>` : arten.length > 1 ? `${F.tiefe ? '' : '<h3>Formel</h3>'}${arten.map(a => `<button data-act="fart" data-k="${a}" class="reiter ${a === art ? 'an' : ''}" aria-pressed="${a === art}">${FORMELN[a].reiter}</button>`).join('')}` : `<h3>${F.name}</h3>`}<span class="sp"></span>${Object.keys(da).map(v => `<button data-act="fzeige" data-k="${v}" class="${f && f[0] === v ? 'an' : ''}" title="Gemerkte Formel für ${sagName(v)} benutzen">${name_(v)} =</button>`).join('')}</div>
      <div class="gl" role="math"><span>${zeige(G[0])}<span class="op">=</span>${zeige(G[1])}</span></div>
      ${F.legende ? `<p class="flegende">${F.legende}</p>` : ''}<div class="fschr"><span class="small dim">${F.schritte.some(s => SCHRITT[s[0]]) ? 'Umstellen, Schritt für Schritt:' : 'Umstellen, auf beiden Seiten:'}</span><span class="fkn${F.name === 'Rentenbarwert' || paar ? ' viele' : ''}">${F.schritte.map((s, i) => `<button data-act="fschritt" data-i="${i}" aria-label="${sag(s)}"${SCHRITT[s[0]] ? ` title="${sag(s)}"` : ''}${tief || !tu(G, s) ? ' disabled' : ''}>${knopf(s)}</button>`).join('')}<button class="zur" data-act="fzurueck"${weg.length < 2 ? ' disabled' : ''} aria-label="Schritt zurück" title="Schritt zurück">↶</button></span></div>
      <div class="fein">${F.groessen.map(v => `<label><span class="gr">${name_(v)} =</span>${Kapitel.rechenfeld('f' + v, `aria-label="Wert für ${sagName(v)}"`)}</label>`).join('')}</div><div class="faus" id="faus" role="status"></div>`;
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
    if (F.loesbar && !F.loesbar.includes(leer[0])) return { t: `Nach ${name_(leer[0])} lässt sich diese Formel hier nicht umstellen.` };
    if (!f || f[0] !== leer[0]) return { t: `Gesucht ist ${name_(leer[0])}. Danach ist die Formel noch nicht umgestellt.` };
    const w = wert(f[1], W); return isFinite(w) ? { v: f[0], w } : { t: 'Mit diesen Werten gibt es kein Ergebnis.' };
  }
  /* lange Gleichungen verkleinern, bis sie in den Kasten passen */
  function passe() { const k = document.querySelector('#fblatt .gl'), g = k && k.firstElementChild; if (!g) return; g.style.fontSize = ''; const f = Math.min((k.clientWidth - 14) / g.offsetWidth, (k.clientHeight - 8) / g.offsetHeight); if (f < 1) g.style.fontSize = Math.max(.25, f * .97) + 'em'; }
  function rechner() {
    const a = document.getElementById('faus'); if (!a) return; passe(); const e = ergebnis(jetzt(), Object.fromEntries(F.groessen.map(v => [v, lies(v)])));
    a.innerHTML = e.t ? `<span class="small dim">${st().weg.length > (F.tiefe || TIEFE) && !frei(jetzt()) ? 'So wird es nicht einfacher. Geh Schritte zurück.' : e.t}</span>` : `<span class="ferg">${name_(e.v)} = ${schreib(e.w)}</span><span class="sp"></span>${document.getElementById('ein-0') ? knopfZiel('ein-0', 'Antwort', e.w) : ''}${knopfZiel('r-t', 'Rechner', e.w)}`;
  }
  const knopfZiel = (id, name, w) => `<button class="hin" data-act="fwert" data-ziel="${id}" data-v="${w}" title="Ergebnis übernehmen: ${name}">→ ${name}</button>`;
  const merk = () => { const f = frei(jetzt()); if (f && !st().da[f[0]]) st().da[f[0]] = f; };
  const aktionen = {
    fart: b => { Kapitel.S.fb.art = b.dataset.k; ersetze(); },
    fschritt: b => { st().weg.push(tu(jetzt(), F.schritte[+b.dataset.i])); merk(); ersetze(); }, fzurueck: () => { st().weg.pop(); ersetze(); },
    fzeige: b => { const G = st().da[b.dataset.k], s = F.start; st().weg = gleich(G, s) ? [s] : [s, G]; ersetze(); },
    /* Ergebnis in die Antwort (gerundet) oder an die Schreibstelle im Taschenrechner (genauer) */
    fwert: b => { const v = +b.dataset.v, f = document.getElementById(b.dataset.ziel), r = b.dataset.ziel === 'r-t'; if (!f) return; const t = v.toFixed(r ? 10 : Math.abs(v) >= 100 ? 2 : 5).replace(/\.?0+$/, '').replace('.', ',');
      if (!r) return Kapitel.setzeFeld(f, t); const a = f.selectionStart; Kapitel.setzeFeld(f, f.value.slice(0, a) + t + f.value.slice(f.selectionEnd), a + t.length); },
  };
  return { FORMELN, tu, frei, wert, neu, karte, rechner, aktionen };
})();
if (typeof module !== 'undefined') module.exports = Formelblatt;
