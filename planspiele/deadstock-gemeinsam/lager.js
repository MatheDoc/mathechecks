'use strict';
/* Lagerliste und Lagerfilter von „Nasse Kartons“. Ein Paar ist { n, gr, K, E, G }: Nummer, Größe, Originalkarton, Ersatzsenkel, Größe 42 oder größer.
   Der Filter zählt genau das, was man ihm vorgibt, und bewertet nichts. Seine Eingabe ist eine Liste von Zeichen in Kapitel.S.filter:
   K, E, G; s = und (Schnitt), u = oder (Vereinigung), n = nicht (gilt für den Buchstaben oder die Klammer danach), Klammern.
   Lager.lies, test, zaehle, schreibe sind ohne Browser nutzbar, liste, karte, male, aktionen brauchen kapitel.js und lager.css. */
const Lager = (() => {
  const HINWEIS = { leer: 'Tippe auf einen Buchstaben.', offen: 'Noch unvollständig.', zeichen: 'Dazwischen fehlt „und“ oder „oder“.', gemischt: '„und“ und „oder“ gemischt: Setze Klammern, damit klar ist, was zusammengehört.' };
  /* Ergebnis { b, fehler }: b ist der Ausdruck als Baum oder null, fehler ein Schlüssel aus HINWEIS */
  function lies(z) {
    let i = 0;
    const atom = () => { const c = z[i++]; if (c === 'n') return { t: 'n', x: atom() }; if (c === '(') { const x = ausdruck(); if (z[i++] !== ')') throw 'offen'; return { t: 'k', x }; } if ('KEG'.includes(c)) return { t: c }; throw 'offen'; };
    const ausdruck = () => { let x = atom(), op = null; while (z[i] === 's' || z[i] === 'u') { if (op && op !== z[i]) throw 'gemischt'; op = z[i++]; x = { t: op, x, y: atom() }; } if (i < z.length && z[i] !== ')') throw 'zeichen'; return x; };
    if (!z.length) return { b: null, fehler: 'leer' };
    try { const b = ausdruck(); if (i < z.length) throw 'offen'; return { b, fehler: '' }; } catch (e) { if (typeof e !== 'string') throw e; return { b: null, fehler: e }; }
  }
  const test = (b, p) => b.t === 'n' ? !test(b.x, p) : b.t === 'k' ? test(b.x, p) : b.t === 's' ? test(b.x, p) && test(b.y, p) : b.t === 'u' ? test(b.x, p) || test(b.y, p) : !!p[b.t];
  const zaehle = (b, L) => L.filter(p => test(b, p)).length;
  /* Mengenschreibweise; der Strich über einer Klammer ersetzt sie */
  const schreibe = b => b.t === 'n' ? `<span class="ov">${schreibe(b.x.t === 'k' ? b.x.x : b.x)}</span>` : b.t === 'k' ? `(${schreibe(b.x)})` : b.t === 's' || b.t === 'u' ? `${schreibe(b.x)} ${b.t === 's' ? '∩' : '∪'} ${schreibe(b.y)}` : b.t;
  const roh = z => z.map(c => ({ n: 'nicht ', s: ' ∩ ', u: ' ∪ ' }[c] || c)).join('');

  /* ---------- Lagerliste als Kacheln ---------- */
  const ZEICHEN = {
    K: '<svg viewBox="0 0 18 16" aria-hidden="true"><path d="M2 6h14v8.500H2z" fill="#d9803f"/><path d="M1 2.500h16V6H1z" fill="#ffb27a"/><path d="M7 9h4" stroke="#4a2510" stroke-width="1.600"/></svg>',
    E: '<svg viewBox="0 0 18 16" aria-hidden="true"><path d="M9 7C5 0 0 3 2 6s5 2 7 1c2 1 5 2 7-1S13 0 9 7M8.500 7 4 14M9.500 7 14 14" fill="none" stroke="#6fe3d8" stroke-width="2" stroke-linecap="round"/></svg>',
  };
  const sag = p => `Paar ${p.n}, Größe ${p.gr}, ${p.K && p.E ? 'mit Karton und Ersatzsenkeln' : p.K ? 'mit Karton' : p.E ? 'mit Ersatzsenkeln' : 'ohne Karton und Ersatzsenkel'}`;
  let paare = [];
  function liste(L) {
    paare = L; return `<div class="lager" id="lager">${L.map(p => Kapitel.kachel(p.n, `<small>Nr. ${p.n}</small><span class="z"><b>${p.gr}</b><i>${p.K ? ZEICHEN.K : ''}</i><i>${p.E ? ZEICHEN.E : ''}</i></span>`, sag(p))).join('')}</div>
      <p class="lagerleg"><span><b>42</b> Größe</span><span><i>${ZEICHEN.K}</i> Originalkarton</span><span><i>${ZEICHEN.E}</i> Ersatzsenkel</span></p>`;
  }

  /* ---------- Filter ---------- */
  const TASTEN = [[['K', '<b>K</b> Karton'], ['E', '<b>E</b> Ersatzsenkel'], ['G', '<b>G</b> ab Größe 42']], [['s', 'und <b>∩</b>'], ['u', 'oder <b>∪</b>'], ['n', 'nicht <b class="ov">&nbsp;&nbsp;</b>']], [['(', '<b>(</b>'], [')', '<b>)</b>'], ['<', 'löschen'], ['x', 'leeren']]];
  const karte = () => `<div class="panel eng filter" id="filter"><h3>Lagerfilter</h3><div class="ausdruck" id="ausdruck" role="status"></div>${TASTEN.map(R => `<div class="tasten" style="grid-template-columns:repeat(${R.length},minmax(0,1fr))">${R.map(([c, t]) => `<button data-act="filter" data-v="${c}"${c === '<' ? ' title="letztes Zeichen löschen"' : ''}>${t}</button>`).join('')}</div>`).join('')}<p class="aus" id="filteraus" role="status"></p></div>`;
  /* Ausdruck, Anzahl und Hervorhebung in der Liste auffrischen; läuft als rechner() nach jeder Eingabe und nach jedem neuen Bild */
  function male() {
    const a = document.getElementById('ausdruck'); if (!a) return; const z = Kapitel.S.filter, { b, fehler } = lies(z);
    a.innerHTML = b ? schreibe(b) : z.length ? roh(z) : '<span class="dim">leer</span>'; const o = document.getElementById('filteraus'); o.textContent = b ? `Der Filter zählt ${zaehle(b, paare)} von ${paare.length} Paaren.` : HINWEIS[fehler]; o.classList.toggle('hinweis', !b);
    document.querySelectorAll('#lager .kachel').forEach(k => { const da = b && test(b, paare.find(p => p.n === +k.dataset.n)); k.classList.toggle('treffer', !!da); k.classList.toggle('blass', !!b && !da); });
  }
  const aktionen = { filter: t => { const S = Kapitel.S, c = t.dataset.v; if (c === 'x') S.filter = []; else if (c === '<') S.filter = S.filter.slice(0, -1); else if (S.filter.length < 20) S.filter = [...S.filter, c]; male(); } };
  return { HINWEIS, ZEICHEN, lies, test, zaehle, schreibe, liste, karte, male, aktionen };
})();
