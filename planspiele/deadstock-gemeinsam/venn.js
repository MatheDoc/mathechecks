'use strict';
/* Venn-Diagramm von „Nasse Kartons“: das Blatt zum Eintragen (rechts) und der Zettel mit grauer Fläche (links).
   Das Blatt hat vier Felder F (nur Flecken), B (beides), L (nur Sohle), N (keins von beidem). Es addiert, was eingetragen ist, ergänzt nichts und bewertet nichts. Einträge stehen in Kapitel.S.r unter v-F, v-B, v-L, v-N.
   Venn.summen und lies sind ohne Browser nutzbar, karte, male, aktionen brauchen kapitel.js und lager.css. */
const Venn = (() => {
  const FELDER = ['F', 'B', 'L', 'N'], NAMEN = { F: 'nur Flecken', B: 'beides', L: 'nur Sohle lose', N: 'keins von beidem' };
  const SUMMEN = { flecken: ['F', 'B'], sohle: ['B', 'L'], alle: FELDER };
  /* „8 %“ und „8“ sind hier dasselbe, Terme wie 30-8 sind erlaubt; null bei leer oder ungültig */
  const lies = t => Kern.rechne(String(t || '').replace(/%/g, ''));
  /* Summe über die ausgefüllten Felder, null, wenn keins davon ausgefüllt ist */
  const summen = ein => Object.fromEntries(Object.entries(SUMMEN).map(([k, L]) => { const da = L.map(f => ein[f]).filter(v => v != null); return [k, da.length ? +da.reduce((a, b) => a + b, 0).toFixed(10) : null]; }));
  const ORT = { F: [84, 106], B: [169, 106], L: [254, 106], N: [292, 196] };
  const karte = () => `<div class="panel eng venn" id="venn"><div class="row"><h3>Venn-Diagramm</h3><span class="sp"></span><button class="leer" data-act="vennleer">leeren</button></div>
    <div class="vb"><svg viewBox="0 0 338 218" aria-hidden="true"><rect x="1" y="1" width="336" height="216" rx="8"/><circle cx="121" cy="106" r="76" class="f"/><circle cx="217" cy="106" r="76" class="l"/><text x="12" y="23" class="f">Flecken</text><text x="326" y="23" text-anchor="end" class="l">Sohle lose</text><text x="254" y="201" text-anchor="end">keins von beidem</text></svg>
      ${FELDER.map(f => `<span class="vf" style="left:${ORT[f][0] / 3.38}%;top:${ORT[f][1] / 2.18}%">${Kapitel.rechenfeld('v-' + f, `aria-label="${NAMEN[f]}"`)}</span>`).join('')}</div>
    <div class="dl vs"><span>im Kreis „Flecken“ zusammen</span><b id="vs-flecken"></b><span>im Kreis „Sohle lose“ zusammen</span><b id="vs-sohle"></b><span>alle Felder zusammen</span><b id="vs-alle"></b></div><p class="small dim" id="vennhinw"></p></div>`;
  function male() {
    if (!document.getElementById('venn')) return; const ein = {}, roh = {}; FELDER.forEach(f => { roh[f] = Kapitel.feld('v-' + f).trim(); ein[f] = lies(roh[f]); });
    Object.entries(summen(ein)).forEach(([k, v]) => { document.getElementById('vs-' + k).textContent = v == null ? '–' : Kapitel.kurz(v); }); const kaputt = FELDER.some(f => roh[f] && ein[f] == null), h = document.getElementById('vennhinw');
    h.textContent = kaputt ? 'Ein Eintrag ist keine Zahl.' : 'Prozent oder Paare, wie du willst. Das Blatt addiert nur.'; h.classList.toggle('loss', kaputt);
  }
  const aktionen = { vennleer: () => { FELDER.forEach(f => { delete Kapitel.S.r['v-' + f]; document.getElementById('r-v-' + f).value = ''; }); male(); } };
  /* Zettel: grau ist alles außerhalb des Kreises aus ('F' oder 'L') */
  const zettel = aus => `<svg class="vz" viewBox="0 0 260 122" role="img" aria-label="Venn-Diagramm mit den Kreisen „Flecken“ und „Sohle lose“. Grau ist alles außerhalb des Kreises „${aus === 'F' ? 'Flecken' : 'Sohle lose'}“."><rect x="1.500" y="1.500" width="257" height="119" rx="3" fill="#9a9994"/><circle cx="${aus === 'F' ? 97 : 163}" cy="61" r="53" fill="#f6f1e2"/><g fill="none" stroke="#23242d" stroke-width="2"><rect x="1.500" y="1.500" width="257" height="119" rx="3"/><circle cx="97" cy="61" r="53"/><circle cx="163" cy="61" r="53"/></g><g font-family="system-ui" font-size="13" font-weight="700" fill="#16171d" text-anchor="middle"><text x="78" y="65">Flecken</text><text x="183" y="58">Sohle</text><text x="183" y="73">lose</text></g></svg>`;
  return { FELDER, NAMEN, lies, summen, karte, male, aktionen, zettel };
})();
