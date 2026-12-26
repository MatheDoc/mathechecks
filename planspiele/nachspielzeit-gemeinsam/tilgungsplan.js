'use strict';
/* Tilgungsplan am Bildschirm für die Kapitel der Stufe „Das zweite Leben“. Er trägt nur ein, was schon herausgefunden wurde; der Rest bleibt „?“.
   Was in die Antwortfelder getippt wird, steht gleich an seiner Stelle im Plan. Bekannte Werte lassen sich antippen und landen im Taschenrechner.
   Braucht kapitel.js. */
const Tilgungsplan = (() => {
  const SPALTEN = ['Restschuld Jahresanfang', 'Zinsen', 'Tilgung', 'Annuität', 'Restschuld Jahresende'];
  /* geld ohne €, immer mit Cent */
  const geld = v => Kern.zahl(v, 2);
  /* o: titel, unter, zeilen (je Jahr fünf Werte), da(j, i) Wert bekannt?, ziel: Zellen der Antwortfelder als [Jahr, Spalte], 'summe' für die Summe der Zinsen; summe (Wert oder null).
     ab: Nummer der ersten Zeile; flecken: fund(j, i), der Plan ist Papier, Unbekanntes liegt unter Kaffee, und was selbst gerechnet wurde (fund), steht in blauer Tinte da */
  function karte({ titel, unter, zeilen, da, ziel = [], summe, ab = 1, flecken }) {
    const nr = (j, i) => ziel.findIndex(z => z[0] === j && z[1] === i), offen = n => `<span class="tpein" id="tp-${n}" data-n="${n}">?</span>`;
    const zelle = (v, j, i) => { const n = nr(j, i); return `<td class="${n >= 0 ? 'jetzt' : ''}">${n >= 0 ? offen(n) : da(j, i) ? `<button data-act="planwert" data-v="${v}" title="In den Taschenrechner einsetzen"${flecken && flecken(j, i) ? ' class="tinte"' : ''}>${geld(v)}</button>` : flecken ? `<span class="fleck f${(3 * j + 2 * i) % 5}" role="img" aria-label="unter einem Kaffeefleck"></span>` : '<span class="dim">?</span>'}</td>`; };
    return `<div class="panel eng tplan ${flecken ? 'papier' : ''}"><h3>${titel}</h3><p class="small">${unter}</p><table><tr><th>Jahr</th>${SPALTEN.map(s => `<th>${s}</th>`).join('')}</tr>${zeilen.map((z, j) => `<tr><td>${j + ab}</td>${z.map((v, i) => zelle(v, j, i)).join('')}</tr>`).join('')}
      ${summe === undefined ? '' : `<tr class="su"><td colspan="2">Zinsen zusammen</td><td class="${summe === null ? 'jetzt' : ''}">${summe === null ? offen(0) : geld(summe)}</td><td colspan="3"></td></tr>`}</table><p class="small dim">In Euro. Antippen setzt einen Wert in den Taschenrechner.</p></div>`;
  }
  /* getippte Antwort in den Plan spiegeln */
  const spiegel = () => document.querySelectorAll('.tpein').forEach(e => { const f = document.getElementById('ein-' + e.dataset.n), t = f && f.value.trim(); e.textContent = t || '?'; e.classList.toggle('voll', !!t); });
  const aktionen = { planwert: b => { const f = document.getElementById('r-t'); if (!f) return; const t = (+b.dataset.v).toFixed(2).replace(/\.?0+$/, '').replace('.', ','), a = f.selectionStart; Kapitel.setzeFeld(f, f.value.slice(0, a) + t + f.value.slice(f.selectionEnd), a + t.length); } };
  document.addEventListener('input', e => { if (/^ein-/.test(e.target.id)) spiegel(); });
  return { karte, spiegel, aktionen };
})();
