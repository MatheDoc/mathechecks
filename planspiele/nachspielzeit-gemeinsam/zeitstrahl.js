'use strict';
/* Zeitstrahl, in allen Kapiteln gleich: eine Linie mit Jahreszahlen, der Ring ist heute, ein Punkt ist eine Zahlung (bei Krediten ein Strich). Er rechnet nichts.
   linie, raten: nur ansehen. karte („Zwei Verträge“): Tippt man auf ein Jahr, wird es zum Stichtag, und Bögen zeigen, wie viele Jahre jede Zahlung dorthin wandert; sie sagt nicht, welcher Stichtag passt.
   Beträge antippen setzt sie in den Taschenrechner. Braucht klienten.js, karte auch kapitel.js. */
const Zeitstrahl = (() => {
  const { zahl, NB } = Kern; let O = null;
  const weg = (von, bis) => { const d = Math.abs(bis - von); return d ? `${d}${NB}${d === 1 ? 'Jahr' : 'Jahre'} ${bis < von ? 'zurück' : 'vor'}` : 'schon da'; };
  function innen() {
    const { n, zahlungen: Z } = O, st = Kapitel.S.stichtag, da = st != null && st <= n, x = j => (j + .5) * 100 / (n + 1);
    const chip = z => { const l = z.j === 0 ? 'left:0' : z.j === n ? 'right:0' : `left:${x(z.j)}%;transform:translateX(-50%)`; return z.w == null ? `<span class="zst-z offen" style="${l}">?</span>` : `<button class="zst-z" style="${l}" data-act="zstwert" data-v="${z.w}" title="In den Taschenrechner einsetzen">${zahl(z.w)}${NB}€</button>`; };
    /* Bögen in einem Bild ohne festes Seitenverhältnis, Pfeilspitze als Dreieck darüber */
    const bogen = da ? Z.filter(z => z.j !== st).map(z => `<path d="M${x(z.j)} 0Q${(x(z.j) + x(st)) / 2} 38 ${x(st)} 2" />`).join('') : '';
    const worte = da ? Z.map(z => z.j === st ? '' : `<span style="${z.j < st ? 'left:0' : 'right:0'}">${weg(z.j, st)}</span>`).join('') : '';
    return `<div class="zst-ob">${Z.map(z => chip(z) + `<i style="left:${x(z.j)}%"></i>`).join('')}<b class="zl-h" style="left:${x(0)}%"></b></div><div class="zst-j">${Array.from({ length: n + 1 }, (_, j) => `<button data-act="stichtag" data-j="${j}" class="${da && j === st ? 'an' : ''}" aria-pressed="${da && j === st}" aria-label="Stichtag Jahr ${j}${j ? '' : ', heute'}">${j}</button>`).join('')}</div>
      <div class="zst-un">${da ? `<svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">${bogen}</svg><b style="left:${x(st)}%"></b><div class="zst-w">${worte}</div>` : '<p class="small dim">Tippe auf ein Jahr, um es zum Stichtag zu machen.</p>'}</div>`;
  }
  /* o: n letztes Jahr, zahlungen [{ j, w }], w null heißt unbekannt */
  const karte = o => { O = o; return `<div class="zst" id="zst">${innen()}</div>`; };
  /* o: n letztes Jahr; heute Lage des Rings (0); punkte: Jahre mit Zahlung; striche: ein Strich je Jahr; hell: [von, bis] hervorgehoben; oben: [[Jahr, Wort]] über der Linie, nur für Besonderes, mit drittem Wert eine Lage in % statt des Jahrs;
     unten: [[Jahr, Wort]] unter den Zahlen; lage(j): eigene Lage in %, dann nur die Zahlen aus zahlen; sagt: Beschreibung für Vorleseprogramme.
     Ab 15 Jahren steht nicht jede Zahl da, sondern Anfang, heute, Ende, alles aus oben und jedes fünfte Jahr. */
  function linie({ n, heute = 0, punkte = [], striche, hell, oben = [], unten = [], lage, zahlen, sagt = '' }) {
    const x = lage || (j => (j + .5) * 100 / (n + 1)), alle = Array.from({ length: n + 1 }, (_, j) => j), fest = zahlen || [...new Set([0, heute, n, ...oben.map(o => o[0])])], platz = (n + 1) / 13, eng = n > 20;
    const Z = zahlen || (n < 15 ? alle : alle.filter(j => fest.includes(j) || (j % 5 === 0 && fest.every(f => Math.abs(f - j) >= platz)))), wort = (kl, X, rand, w) => `<span class="${kl}${X < rand ? ' li' : X > 100 - rand ? ' re' : ''}"${X < rand || X > 100 - rand ? '' : ` style="left:${X}%"`}>${w}</span>`;
    return `<div class="zl${oben.length ? ' mo' : ''}${unten.length ? ' mu' : ''}${eng ? ' eng' : ''}" role="img" aria-label="Zeitstrahl: ${sagt || `Jahr 0 bis ${n}`}, heute ist Jahr ${heute}"><span class="zl-l" style="left:${x(0)}%;right:${100 - x(n)}%"></span>${hell ? `<span class="zl-l hell" style="left:${x(hell[0])}%;right:${100 - x(hell[1])}%"></span>` : ''}`
      + (striche ? alle.map(j => `<span class="zl-s" style="left:${x(j)}%"></span>`).join('') : '') + `<b class="zl-h" style="left:${x(heute)}%"></b>` + punkte.map(j => `<i style="left:${x(j)}%"></i>`).join('')
      + Z.map(j => `<span class="zl-z" style="left:${x(j)}%">${j}</span>`).join('') + oben.map(([j, w, X = x(j)]) => wort('zl-o', X, 10, w)).join('') + unten.map(([j, w]) => wort('zl-u', x(j), 25, w)).join('') + '</div>';
  }
  /* n gleiche Zahlungen, vor: am Jahresanfang (Jahr 0 bis n − 1), sonst am Jahresende (Jahr 1 bis n) */
  const raten = ({ n, vor }) => linie({ n, punkte: Array.from({ length: n }, (_, j) => j + (vor ? 0 : 1)), sagt: `${n} Zahlungen, ${vor ? `Jahr 0 bis ${n - 1}` : `Jahr 1 bis ${n}`}` });
  const einsetzen = b => { const f = document.getElementById('r-t'); if (!f) return; const t = b.dataset.v.replace('.', ','), a = f.selectionStart; Kapitel.setzeFeld(f, f.value.slice(0, a) + t + f.value.slice(f.selectionEnd), a + t.length); };
  const aktionen = { stichtag: b => { const S = Kapitel.S, j = +b.dataset.j; S.stichtag = S.stichtag === j ? null : j; document.getElementById('zst').innerHTML = innen(); document.querySelector(`#zst [data-j="${j}"]`).focus({ preventScroll: true }); }, zstwert: einsetzen };
  return { linie, karte, raten, aktionen };
})();
