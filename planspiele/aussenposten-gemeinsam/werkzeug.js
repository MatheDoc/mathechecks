'use strict';
/* Gemeinsame Werkzeuge der Außenposten-Kapitel: Verflechtungsdiagramm, Matrizen mit Klammern, Matrizenrechner zum Anklicken.
   Braucht kapitel.js, matrizen.js und posten.js. Aufruf const W = PostenWerkzeug({ … }) mit
     matrizen()  { RZ, ZE, … }: die gegebenen Matrizen, wie sie im Moment zu sehen sind; null ist eine Lücke, sie erscheint als „?“
     ausfall()   true, solange der Rechner außer Betrieb ist
     ops         Operationen aus Matrizen.OPS, eigene: Matrizen zum Selbstausfüllen aus Matrizen.EIGENE
     brueche     true: Kommazahlen in Matrizen als Bruch schreiben (nötig mit der Inversen)
   Das Kapitel übernimmt W.neu() in seinen Stand, W.aktionen in seine Knöpfe und ruft in male() W.male() auf. */
const PostenWerkzeug = ({ matrizen, ausfall = () => false, ops = ['mal'], eigene = ['v2', 'v3'], brueche = false }) => {
  const K = Kapitel, { zahl } = Kern, { esc } = K, { OPS, EIGENE, luecke, bruch } = Matrizen, { ROH, TEILE, MODULE } = Posten;
  const eintrag = x => { const q = brueche && !Number.isInteger(x) && bruch(x); return q ? `${zahl(q[0])}/${q[1]}` : zahl(x); };

  /* ================= Verflechtungsdiagramm ================= */
  /* Antippen eines Kastens hebt die Pfeile hervor, die zu ihm führen oder von ihm ausgehen. */
  /* namen: Kästen je Spalte, zwei oder drei. Ein Eintrag null ist ein Pfeil mit „?“. */
  function diagramm(RZ, ZE, namen = [ROH.map(r => r.n), TEILE.map(p => p.e), MODULE.map(m => m.e)]) {
    const H = 184, X = [[6, 58], [160, 58], [292, 92]], Y = namen.map(L => L.length > 2 ? [24, 92, 160] : [58, 126]); let p = '', w = '', k = '';
    [RZ, ZE].forEach((M, e) => M.forEach((r, i) => r.forEach((v, j) => { if (v === 0) return; const x0 = X[e][0] + X[e][1], x1 = X[e + 1][0] - 3, y0 = Y[e][i], y1 = Y[e + 1][j], f = .25, x = x0 + f * (x1 - x0), y = y0 + f * (y1 - y0), d = `data-a="${e}-${i}" data-b="${e + 1}-${j}"`;
      p += `<g class="weg" ${d}><line class="pf" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" marker-end="url(#pfeil)"/></g>`; w += `<g class="weg" ${d}><circle class="pk" cx="${x}" cy="${y}" r="8"/><text class="pw" x="${x}" y="${y + 4.5}" text-anchor="middle">${v == null ? '?' : v}</text></g>`; })));
    namen.forEach((L, e) => L.forEach((n, i) => { k += `<g class="kn" data-kn="${e}-${i}"><rect x="${X[e][0]}" y="${Y[e][i] - 14}" width="${X[e][1]}" height="28" rx="7"/><text x="${X[e][0] + X[e][1] / 2}" y="${Y[e][i] + 4.5}" text-anchor="middle">${n}</text></g>`; }));
    return `<svg class="goz" viewBox="0 0 390 ${H}" role="img" aria-label="Verflechtungsdiagramm: Rohstoffe, Bauteile, Module"><defs><marker id="pfeil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>${p}${w}${k}</svg>`;
  }
  function zeigeWege(kn) { const g = K.app.querySelector('.goz'); if (!g) return; g.classList.toggle('wahl', !!kn); g.querySelectorAll('.weg').forEach(w => w.classList.toggle('an', w.dataset.a === kn || w.dataset.b === kn)); }
  ['pointerover', 'pointerdown'].forEach(n => K.app.addEventListener(n, e => { const k = e.target.closest && e.target.closest('[data-kn]'); if (k) zeigeWege(k.dataset.kn); else if (n === 'pointerdown' || e.pointerType === 'mouse') zeigeWege(''); }));

  /* ================= Matrix mit Klammern ================= */
  /* o.zeilen, o.spalten: Köpfe, dann steht o.name in der Ecke. o.neu: Nummer einer Spalte, die hervorgehoben wird. */
  function matHtml(M, o = {}) {
    const zn = M.length, sn = M[0].length; let h = `<span class="mat" style="grid-template-columns:${o.zeilen ? 'auto ' : ''}repeat(${sn}, auto)">`;
    if (o.spalten) h += `<i class="nm">${o.name}</i>` + o.spalten.map(x => `<i>${x}</i>`).join('');
    M.forEach((r, i) => { if (o.zeilen) h += `<i class="zl">${o.zeilen[i]}</i>`; h += r.map((x, j) => `<b class="${[j ? '' : 'l', j === sn - 1 ? 'r' : '', i ? '' : 'o', i === zn - 1 ? 'u' : '', x == null ? 'lk' : '', j === o.neu ? 'neu' : ''].join(' ')}">${x == null ? '?' : eintrag(x)}</b>`).join(''); });
    return h + '</span>';
  }
  /* Karte mit Diagramm und Matrizen, die ein Klick in den Rechner legt. L: { k: Kennung aus matrizen(), zeilen, spalten: Köpfe, neu } */
  const plankarte = (titel, bild, L, fuss) => { const M = matrizen(); return `<div class="panel" style="padding:12px 14px"><h3>${titel}</h3><div style="margin-top:7px">${bild}</div>
        <div class="mats">${L.map(({ k, ...o }) => `<button data-act="mr" data-k="${k}" title="In den Matrizenrechner">${matHtml(M[k], { name: k, ...o })}</button>`).join('')}</div>
        <p class="small dim" style="margin-top:5px;line-height:1.35">${fuss}</p></div>`; };
  /* Karte „Baupläne“: Diagramm und darunter RZ und ZE, ein Klick legt sie in den Rechner. p: { RZ, ZE } für das Diagramm, immer vollständig; neu: gerade ergänzte Spalte von ZE */
  function bauplaene(p, neu) {
    const teile = TEILE.map(x => x.e);
    return plankarte('Baupläne', diagramm(p.RZ, p.ZE), [{ k: 'RZ', zeilen: ROH.map(r => r.n), spalten: teile }, { k: 'ZE', zeilen: teile, spalten: ['Wohnm.', 'Laborm.'], neu }], 'Je Stück: Rohstoffe in Tonnen, Bauteile als Anzahl.');
  }
  /* Karte mit Matrizenrechner und Taschenrechner */
  const rechnerkarte = () => `<div class="panel" style="padding:12px 14px"><div id="mr"></div><div class="werk">${K.taschenrechner('z. B. 12*7-30', { zeile: true })}</div></div>`;

  /* ================= Matrizenrechner ================= */
  /* Plätze werden angeklickt statt getippt. Der Rechner prüft nur, ob die Formate passen, nicht, ob das Produkt sinnvoll ist. Stand in Kapitel.S.mr:
     op: Operation. je Platz (a, b) die Kennung dessen, was darin liegt, und in va, vb der Text eigener Felder. aus: letztes Ergebnis { name, M }, erg: die letzten drei. */
  const neu = () => ({ mr: { op: ops[0], a: '', b: '', va: [], vb: [], aus: null, hinweis: '', erg: [] } });
  const stand = () => K.S.mr, op = () => OPS[stand().op], wertVon = k => matrizen()[k] || (stand().erg.find(e => e.name === k) || {}).M;
  function male() {
    const el = K.el('mr'), m = stand(); if (!el) return;
    if (ausfall()) { el.innerHTML = '<h3>Matrizenrechner</h3><div class="kasten falsch" style="margin-top:8px;min-height:113px"><b class="t">Außer Betrieb</b>Der Matrizenrechner startet neu. Bis dahin helfen das Diagramm und der Taschenrechner. Tippe im Diagramm auf einen Kasten, um seine Pfeile zu sehen.</div>'; return; }
    const mehrere = ops.length > 1, wahl = mehrere ? `<span class="ops" role="group" aria-label="Rechenart">${ops.map(o => `<button data-act="mrop" data-k="${o}" class="${o === m.op ? 'an' : ''}" aria-pressed="${o === m.op}" title="${{ mal: 'Mal', plus: 'Plus', minus: 'Minus', inv: 'Inverse', lgs: 'Gleichungssystem lösen: links die Matrix, rechts die Spalte' }[o]}">${OPS[o].knopf || OPS[o].zeichen}</button>`).join('')}</span>` : `<span class="op">${op().zeichen}</span>`;
    const slot = p => { const k = m[p], E = EIGENE[k]; return !k ? '<span class="slot">leer</span>' : E ? `<span class="slot voll"><span class="vek${E.spalten > 1 ? ' quer' : ''}" style="grid-template-columns:repeat(${E.spalten}, auto)">${m['v' + p].map((x, i) => `<input type="text" id="v${p}-${i}" value="${esc(x)}" aria-label="${E.spalten > 1 ? 'Spalte' : 'Zeile'} ${(E.spalten > 1 ? i : Math.floor(i / E.spalten)) + 1}" autocomplete="off">`).join('')}</span></span>` : `<button class="slot voll" data-act="mrweg" data-k="${p}" title="Herausnehmen">${matHtml(wertVon(k))}<em class="kurz">${k}</em></button>`; };
    /* Lösung eines Gleichungssystems, neutral: freie Unbekannte bleiben stehen */
    const xi = i => `x<sub>${i + 1}</sub>`, loesung = L => L.map((x, i) => `<span>${xi(i)} ${x ? '= ' + ((x.c || !x.f.length ? eintrag(x.c) : '') + x.f.map(([k, f]) => `${f < 0 ? ' − ' : ' + '}${Math.abs(f) === 1 ? '' : eintrag(Math.abs(f)) + '·'}${xi(k)}`).join('')).replace(/^ \+ /, '').replace(/^ − /, '−') : 'beliebig'}</span>`).join('');
    const chip = (k, x, titel = '') => `<button class="chip" data-act="mr" data-k="${k}"${titel ? ` title="${titel}"` : ''}>${x}</button>`;
    /* oben die Rechnung, unten was herauskam: bei Zeilen und Spalten die Zahlen, sonst das Format. Eine einzelne Zahl (Zeile mal Spalte) ist ein Knopf wie im Taschenrechner und lässt sich in die Antwort einsetzen. Alles in einer Zeile: Reicht die Breite nicht, zeigen ältere Spalten nur ihr Format. */
    const ergChip = (e, lang) => { if (e.L) return `<button class="wert" data-act="mrzeig" data-k="${e.name}" title="Lösung noch einmal zeigen"><small>${e.name}</small>Lösung</button>`; if (e.M.length === 1 && e.M[0].length === 1) return K.wertknopf(e.name, e.M[0][0]); const reihe = e.M.length === 1, sp = lang && (reihe || e.M[0].length === 1), zeilen = e.M.map(r => r.map(v => eintrag(v)).join('   ')).join('\n'); return `<button class="wert${sp ? ' lang' : ''}" data-act="mr" data-k="${e.name}" title="${e.name} =\n${zeilen}"><small>${e.name}</small>${sp ? `(${e.M.flat().map(x => eintrag(x)).join(' | ')})` : reihe ? `${e.M[0].length}er-Zeile` : e.M[0].length === 1 ? `${e.M.length}er-Spalte` : `${e.M.length}×${e.M[0].length}-Matrix`}</button>`; };
    const plaetze = op().plaetze, lk = lueckig(), hinweis = lk ? `In ${lk} fehlt noch eine Spalte.` : m.hinweis;
    el.innerHTML = `<div class="chips kopf">${eigene.length > 2 ? '' : '<h3>Matrizen</h3>'}${Object.keys(matrizen()).map(k => chip(k, `<em>${k}</em>`)).join('')}${eigene.map(k => chip(k, EIGENE[k].knopf, EIGENE[k].titel)).join('')}${plaetze.some(p => m[p]) ? '<button class="chip dim" data-act="mrleer" aria-label="Plätze leeren">✕</button>' : ''}</div>
      ${m.erg.length ? `<div class="chips erg" aria-label="Ergebnisse"></div>` : ''}
      <div class="mr">${plaetze.map(slot).join(wahl)}${plaetze.length > 1 ? '' : wahl}<button class="btn" data-act="mrlos" aria-label="Ausrechnen">=</button>${hinweis ? `<span class="hinw">${hinweis}</span>` : m.aus ? `<span class="aus${m.aus.L ? ' lgs' : ''}">${m.aus.L ? loesung(m.aus.L) : matHtml(m.aus.M)}</span>` : ''}</div>`;
    /* Reicht der Platz neben der Rechnung nicht, schrumpfen bei einer Matrix als Ergebnis die Plätze auf ihre Namen. Hilft das nicht, steht das Ergebnis nur oben als Knopf. */
    const r = el.querySelector('.mr'), a = r.querySelector('.aus'); r.classList.toggle('knapp', r.scrollWidth > r.clientWidth && (a ? m.aus.L || m.aus.M.length > 1 : brueche)); if (a && r.scrollWidth > r.clientWidth) { a.className = 'small dim'; a.textContent = 'Ergebnis oben'; }
    const z = el.querySelector('.erg'); if (z) for (let kurz = 0; kurz <= m.erg.length; kurz++) { z.innerHTML = m.erg.map((e, i) => ergChip(e, i >= kurz)).join(''); if (z.scrollWidth <= z.clientWidth) break; }
  }
  /* Name der ersten eingelegten Matrix mit Lücken, sonst undefined */
  const lueckig = () => op().plaetze.map(p => stand()[p]).find(k => k && !EIGENE[k] && luecke(wertVon(k)));
  const leere = P => { const m = stand(); P.forEach(p => { m[p] = ''; }); m.aus = null; m.hinweis = ''; male(); };
  /* in den ersten freien Platz; sind alle belegt, beginnt eine neue Rechnung */
  function waehle(k) {
    if (ausfall()) return; const m = stand(), P = op().plaetze; if (P.every(p => m[p])) P.forEach(p => { m[p] = ''; });
    const p = P.find(x => !m[x]), E = EIGENE[k]; m[p] = k; if (E) m['v' + p] = Array(E.zeilen * E.spalten).fill(''); m.aus = null; m.hinweis = ''; male(); const f = E && K.el(`v${p}-0`); if (f) f.focus();
  }
  /* Ergebnisse heißen wie ihre Rechnung, etwa RZ·ZE oder ZE·(8 | 14). So bleibt erkennbar, woher sie kommen; die Bedeutung nennt der Rechner nicht. */
  function rechne() {
    const m = stand(), { plaetze, name, rechne: los } = op(), eigen = p => m['v' + p].map(x => Kern.rechne(x)), zusammengesetzt = n => { const s = n.replace(/\([^()]*\)/g, ''); return op() === OPS.mal || op() === OPS.inv ? /[·+−]/.test(s) : op() === OPS.minus && /[+−]/.test(s); };
    const hol = p => { const E = EIGENE[m[p]]; if (!E) return wertVon(m[p]); const W = eigen(p); return W.some(x => x == null) ? null : Array.from({ length: E.zeilen }, (_, i) => W.slice(i * E.spalten, (i + 1) * E.spalten)); };
    const heisst = p => EIGENE[m[p]] ? `(${eigen(p).map(x => zahl(x)).join(' | ')})` : zusammengesetzt(m[p]) ? `(${m[p]})` : m[p];
    m.aus = null; m.hinweis = ''; if (lueckig()) return male();
    if (plaetze.some(p => !m[p])) m.hinweis = plaetze.length > 1 ? 'Fülle beide Plätze.' : 'Fülle den Platz.';
    else { const W = plaetze.map(hol); if (W.some(x => !x)) m.hinweis = 'In einem Feld fehlt eine Zahl.'; else { const e = los(...W); if (e.fehler) m.hinweis = e.fehler; else { m.aus = { name: name(...plaetze.map(heisst)), ...e }; if (!m.erg.some(x => x.name === m.aus.name)) m.erg.push(m.aus); if (m.erg.length > 3) m.erg.shift(); } } }
    male(); if (/^v[ab]-/.test(K.S.letzt)) K.S.letzt = '';   /* ein Ergebnisknopf soll nicht die Eingabe überschreiben, aus der er stammt */
  }
  K.app.addEventListener('input', e => { const { id, value } = e.target; if (/^v[ab]-/.test(id)) stand()[id.slice(0, 2)][+id.slice(3)] = value; });
  K.app.addEventListener('keydown', e => { if (e.key === 'Enter' && /^v[ab]-/.test(e.target.id)) { e.preventDefault(); rechne(); } });
  const aktionen = { mrop: b => { if (ausfall()) return; const m = stand(); m.op = b.dataset.k; m.aus = null; m.hinweis = ''; male(); }, mr: b => waehle(b.dataset.k), mrweg: b => leere([b.dataset.k]), mrleer: () => leere(op().plaetze), mrlos: rechne,
    mrzeig: b => { const m = stand(); m.op = 'lgs'; m.a = m.b = ''; m.hinweis = ''; m.aus = m.erg.find(e => e.name === b.dataset.k); male(); } };

  return { diagramm, matHtml, plankarte, bauplaene, rechnerkarte, neu, male, aktionen };
};
