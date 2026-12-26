'use strict';
/* Zeitstrahl: zeigt, wann welche Zahlung kommt. Tippt man auf ein Jahr, wird es zum Stichtag, und Bögen zeigen, wie viele Jahre jede Zahlung dorthin wandert.
   Er rechnet nichts und sagt nicht, welcher Stichtag passt. Beträge antippen setzt sie in den Taschenrechner. Braucht kapitel.js. */
const Zeitstrahl = (() => {
  const { zahl, NB } = Kern; let O = null;
  const weg = (von, bis) => { const d = Math.abs(bis - von); return d ? `${d}${NB}${d === 1 ? 'Jahr' : 'Jahre'} ${bis < von ? 'zurück' : 'vor'}` : 'schon da'; };
  function innen() {
    const { n, zahlungen: Z } = O, st = Kapitel.S.stichtag, da = st != null && st <= n, x = j => (j + .5) * 100 / (n + 1);
    const chip = z => { const l = z.j === 0 ? 'left:0' : z.j === n ? 'right:0' : `left:${x(z.j)}%;transform:translateX(-50%)`; return z.w == null ? `<span class="zst-z offen" style="${l}">?</span>` : `<button class="zst-z" style="${l}" data-act="zstwert" data-v="${z.w}" title="In den Taschenrechner einsetzen">${zahl(z.w)}${NB}€</button>`; };
    /* Bögen in einem Bild ohne festes Seitenverhältnis, Pfeilspitze als Dreieck darüber */
    const bogen = da ? Z.filter(z => z.j !== st).map(z => `<path d="M${x(z.j)} 0Q${(x(z.j) + x(st)) / 2} 38 ${x(st)} 2" />`).join('') : '';
    const worte = da ? Z.map(z => z.j === st ? '' : `<span style="${z.j < st ? 'left:0' : 'right:0'}">${weg(z.j, st)}</span>`).join('') : '';
    return `<div class="zst-ob">${Z.map(z => chip(z) + `<i style="left:${x(z.j)}%"></i>`).join('')}</div><div class="zst-j">${Array.from({ length: n + 1 }, (_, j) => `<button data-act="stichtag" data-j="${j}" class="${da && j === st ? 'an' : ''}" aria-pressed="${da && j === st}" aria-label="Stichtag Jahr ${j}">${j}</button>`).join('')}</div>
      <div class="zst-un">${da ? `<svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">${bogen}</svg><b style="left:${x(st)}%"></b><div class="zst-w">${worte}</div>` : '<p class="small dim">Jahr 0 ist heute. Tippe auf ein Jahr, um es zum Stichtag zu machen.</p>'}</div>`;
  }
  /* o: n letztes Jahr, zahlungen [{ j, w }], w null heißt unbekannt */
  const karte = o => { O = o; return `<div class="zst" id="zst">${innen()}</div>`; };
  /* Ratenleiste: n gleiche Zahlungen, vor: am Jahresanfang (Jahr 0 bis n − 1), sonst am Jahresende (Jahr 1 bis n). Antippen zeigt, wie lange eine Zahlung bis zum Ende liegt.
     Auch sie rechnet nichts. Gewählte Zahlung in Kapitel.S.rate. */
  /* heute: true zeigt stattdessen, wie weit eine Zahlung von heute entfernt ist (Barwert). Ab 15 Jahren steht nur Anfang und Ende da, ohne Antippen; satz ersetzt den Hinweis darunter. fehlt: Es sind Entnahmen. */
  let L = null;
  function leiste() {
    const { n, vor, heute, satz } = L, r = Kapitel.S.rate, zahlt = j => vor ? j < n : j > 0;
    if (n > 14) return `<div class="rl-j">${[0, 1, 2, 3, null, n - 2, n - 1, n].map(j => j == null ? '<span>…</span>' : `<span${zahlt(j) ? ' class="z"' : ''}><i></i>${j}</span>`).join('')}</div><div class="zst-un"><p class="small dim">${satz || '0 ist heute, jeder Punkt eine Zahlung.'}</p></div>`;
    const da = r != null && r <= n && zahlt(r), x = j => (j + .5) * 100 / (n + 1), z = heute ? 0 : n, d = Math.abs(z - r), wort = L.fehlt ? d ? `fehlt dort bis zum Ende ${Klienten.jahre(d)}` : 'fehlt erst ganz am Ende' : heute ? d ? `kommt in ${Klienten.jahren(d)}` : 'kommt schon heute' : d ? `liegt noch ${Klienten.jahre(d)} bis zum Ende` : 'kommt erst ganz am Ende';
    return `<div class="rl-j">${Array.from({ length: n + 1 }, (_, j) => zahlt(j) ? `<button data-act="rate" data-j="${j}" class="${da && j === r ? 'an' : ''}" aria-pressed="${da && j === r}" aria-label="Zahlung in Jahr ${j}"><i></i>${j}</button>` : `<span><i></i>${j}</span>`).join('')}</div>
      <div class="zst-un">${da ? `${d ? `<svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><path d="M${x(r)} 0Q${(x(r) + x(z)) / 2} 38 ${x(z)} 2" /></svg><b style="left:${x(z)}%"></b>` : ''}<div class="zst-w"><span style="${heute ? 'left' : 'right'}:0">${wort}</span></div>` : `<p class="small dim">0 ist heute, jeder Punkt eine Zahlung. Tippe einen an und sieh, ${heute ? 'wann sie kommt' : L.fehlt ? 'wie lange das Geld fehlt' : 'wie lange er liegt'}.</p>`}</div>`;
  }
  const raten = o => { L = o; return `<div class="zst" id="rl">${leiste()}</div>`; };
  const einsetzen = b => { const f = document.getElementById('r-t'); if (!f) return; const t = b.dataset.v.replace('.', ','), a = f.selectionStart; Kapitel.setzeFeld(f, f.value.slice(0, a) + t + f.value.slice(f.selectionEnd), a + t.length); };
  const aktionen = { rate: b => { const S = Kapitel.S, j = +b.dataset.j; S.rate = S.rate === j ? null : j; document.getElementById('rl').innerHTML = leiste(); document.querySelector(`#rl [data-j="${j}"]`).focus({ preventScroll: true }); }, stichtag: b => { const S = Kapitel.S, j = +b.dataset.j; S.stichtag = S.stichtag === j ? null : j; document.getElementById('zst').innerHTML = innen(); document.querySelector(`#zst [data-j="${j}"]`).focus({ preventScroll: true }); }, zstwert: einsetzen };
  return { karte, raten, aktionen };
})();
