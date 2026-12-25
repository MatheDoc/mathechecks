'use strict';
/* Baum- und Tafelblatt von Deadstock. Man trägt ein, was man weiß; das Blatt ergänzt Gegenwahrscheinlichkeiten, Produkte und Randsummen.
   Es bildet nie einen Quotienten: Eine bedingte Wahrscheinlichkeit gegen die Baumrichtung rechnet man selbst. Fehlt für einen Wert eine Division, bleibt sein Feld leer.
   Blatt.loese ist ohne Browser nutzbar, Blatt.karte und Blatt.rechner brauchen kapitel.js. Eingaben stehen in K.S.r unter blattart-feld. */
const Blatt = (() => {
  const EPS = 1e-6, da = x => x != null;
  /* „8 %“ und „0,08“ sind dasselbe, auch Terme wie 1-0,85 sind erlaubt */
  const lies = t => { const u = String(t || '').trim(); if (!u) return null; const v = Kern.rechne(u.replace(/%$/, '')); return v == null ? null : /%$/.test(u) ? v / 100 : v; };

  /* Baum: aeste[i] Äste auf Stufe 1 (p0, p1, …), danach je zwei (q00, q01 …), Pfadenden e00 …, Randsummen s0 und s1 */
  function baum(ein, n) {
    const w = { ...ein }, gruppen = [Array.from({ length: n }, (_, i) => 'p' + i), ...Array.from({ length: n }, (_, i) => [`q${i}0`, `q${i}1`])]; let fehler = '';
    if (Object.values(ein).some(v => da(v) && (v < 0 || v > 1))) fehler = 'Am Baum stehen Zahlen von 0 bis 1, etwa 0,08 oder 8 %.';
    for (const g of gruppen) { const offen = g.filter(k => !da(ein[k])), summe = g.reduce((a, k) => a + (ein[k] || 0), 0); if (!offen.length && Math.abs(summe - 1) > EPS || summe > 1 + EPS) fehler = fehler || 'Die Äste, die von einem Punkt ausgehen, ergeben zusammen 1.'; else if (offen.length === 1) w[offen[0]] = Math.max(0, +(1 - summe).toFixed(10)); }
    if (fehler) return { w: { ...ein }, fehler };
    for (let i = 0; i < n; i++) for (const j of [0, 1]) if (da(w['p' + i]) && da(w[`q${i}${j}`])) w[`e${i}${j}`] = w['p' + i] * w[`q${i}${j}`];
    for (const j of [0, 1]) { const L = Array.from({ length: n }, (_, i) => w[`e${i}${j}`]); if (L.every(da)) w['s' + j] = L.reduce((a, b) => a + b, 0); }
    return { w, fehler };
  }
  /* Tafel: Felder t00 … t22, Zeile und Spalte 2 sind die Summen. Nur Plus und Minus. */
  const LINIEN = [0, 1, 2].flatMap(i => [[`t${i}0`, `t${i}1`, `t${i}2`], [`t0${i}`, `t1${i}`, `t2${i}`]]);
  function tafel(ein) {
    const w = { ...ein }; let neu = true;
    while (neu) { neu = false; for (const [a, b, s] of LINIEN) { const f = [a, b, s].filter(k => !da(w[k])); if (f.length !== 1) continue; w[f[0]] = +(f[0] === s ? w[a] + w[b] : w[s] - w[f[0] === a ? b : a]).toFixed(10); neu = true; } }
    const max = Math.max(1, ...Object.values(w).filter(da).map(Math.abs)), schief = LINIEN.some(([a, b, s]) => da(w[a]) && da(w[b]) && da(w[s]) && Math.abs(w[a] + w[b] - w[s]) > EPS * max) || Object.values(w).some(v => da(v) && v < -EPS);
    return schief ? { w: { ...ein }, fehler: 'Diese Zahlen passen nicht zusammen.' } : { w, fehler: '' };
  }
  const ARTEN = { baum: 'Baum', quellen: 'Baum mit drei Quellen', tafel: 'Vier-Felder-Tafel' };
  const FELDER = { baum: ['p0', 'p1', 'q00', 'q01', 'q10', 'q11'], quellen: ['p0', 'p1', 'p2', 'q00', 'q01', 'q10', 'q11', 'q20', 'q21'], tafel: LINIEN.flat().filter((k, i, L) => L.indexOf(k) === i) };
  const loese = (art, ein) => art === 'tafel' ? tafel(ein) : baum(ein, art === 'quellen' ? 3 : 2);

  /* ---------- Oberfläche ---------- */
  const text = v => { const t = Kern.zahl(v, Math.abs(v) >= 100 ? 2 : 6); return t.includes(',') ? t.replace(/0+$/, '').replace(/,$/, '') : t; }, strich = t => `<span class="quer">${t}</span>`;
  /* Feld: Eingabe, oder an derselben Stelle der ergänzte Wert als Knopf, der ihn ins zuletzt benutzte Feld setzt */
  const feld = (art, k, name, stil = '') => `<span class="bf" style="${stil}">${Kapitel.rechenfeld(`${art}-${k}`, `aria-label="${name}"`)}<button class="bw" data-act="wert" data-f="${art}-${k}" data-name="${name}" hidden></button></span>`, wert = (art, k, name, stil = '') => `<span class="bf" style="${stil}"><button class="bw" data-act="wert" data-f="${art}-${k}" data-name="${name}" hidden></button></span>`;
  const F = ['F', strich('F')], A = ['A', strich('A')], E = ['E', strich('E')], sag = t => t.replace(/<[^>]*>/g, '') + (t.includes('<') ? ' quer' : '');
  function baumHtml(art) {
    const drei = art === 'quellen', eins = drei ? ['Nord', 'Hafen', 'Rico'] : F, zwei = drei ? E : A, h = drei ? 34 : 45, H = 2 * eins.length * h, mitte = i => (2 * i + 1) * h, y = (i, j) => (2 * i + j + .5) * h, X = drei ? [4, 44, 120, 176, 254] : [4, 44, 112, 172, 250];
    const strecken = eins.map((_, i) => `<path d="M${X[0]} ${H / 2}L${X[2]} ${mitte(i)}${[0, 1].map(j => `M${X[2] + (drei ? 38 : 16)} ${mitte(i)}L${X[4]} ${y(i, j)}`).join('')}"/>`).join('');
    const knoten = eins.map((n, i) => `<b class="kn" style="left:${X[2]}px;top:${mitte(i)}px">${n}</b>` + feld(art, 'p' + i, `Ast ${sag(n)}`, `left:${X[1]}px;top:${H / 2 + (mitte(i) - H / 2) * .72}px`) + [0, 1].map(j => feld(art, `q${i}${j}`, `Ast ${sag(n)}, dann ${sag(zwei[j])}`, `left:${X[3]}px;top:${y(i, j)}px`) + `<b class="kn" style="left:${X[4]}px;top:${y(i, j)}px">${zwei[j]}</b>` + wert(art, `e${i}${j}`, `Pfad ${sag(n)}, ${sag(zwei[j])}`, `left:${X[4] + 26}px;top:${y(i, j)}px;width:92px`)).join('')).join('');
    return `<div class="baum" style="height:${H}px"><svg width="100%" height="${H}" aria-hidden="true">${strecken}</svg>${knoten}</div><div class="rand"><span class="small dim">Pfade addiert</span>${[0, 1].map(j => `<b>${zwei[j]}</b>${wert(art, 's' + j, 'Summe ' + sag(zwei[j]))}`).join('')}</div>`;
  }
  const tafelHtml = () => { const S = [...F, 'Σ'], Z = [...A, 'Σ']; return `<table class="tafel"><tr><th></th>${S.map(x => `<th>${x}</th>`).join('')}</tr>${Z.map((z, i) => `<tr><th>${z}</th>${S.map((s, j) => `<td>${feld('tafel', `t${i}${j}`, `Zeile ${sag(z)}, Spalte ${sag(s)}`)}</td>`).join('')}</tr>`).join('')}</table>`; };
  function karte(arten) {
    const art = arten.includes(Kapitel.S.blatt) ? Kapitel.S.blatt : arten[0];
    return `<div class="panel blatt" id="blatt" data-art="${art}"><div class="reiter">${arten.map(a => `<button data-act="blatt" data-k="${a}" class="${a === art ? 'an' : ''}" aria-pressed="${a === art}">${ARTEN[a]}</button>`).join('')}<span class="sp"></span><button class="leer" data-act="blattleer">leeren</button></div>${art === 'tafel' ? tafelHtml() : baumHtml(art)}<p class="hinw small" id="blatthinw"></p></div>`;
  }
  const ZEILE = { baum: 'F: gefälscht, A: Alarm (es piept). Ergänzt werden Gegenwahrscheinlichkeiten, Produkte und Summen. Teilen musst du selbst.', quellen: 'Welches Ereignis E ist, legst du fest. Teilen musst du selbst.', tafel: 'F: gefälscht, A: Alarm (es piept). Mit Anteilen oder Anzahlen. Ergänzt werden nur Summen, teilen musst du selbst.' };
  /* nach jeder Eingabe: ergänzte Werte zeigen, Eingabefelder dahinter verstecken. Das Feld, in dem man gerade steht, bleibt. */
  function rechner() {
    const b = document.getElementById('blatt'); if (!b) return; const { art } = b.dataset, ein = {}, roh = {}; FELDER[art].forEach(k => { roh[k] = Kapitel.feld(`${art}-${k}`).trim(); ein[k] = lies(roh[k]); });
    const { w, fehler } = loese(art, ein), kaputt = FELDER[art].some(k => roh[k] && ein[k] == null);
    b.querySelectorAll('.bw').forEach(x => { const k = x.dataset.f.slice(art.length + 1), i = x.previousElementSibling, zeig = da(w[k]) && !roh[k] && i !== document.activeElement; x.hidden = !zeig; if (i) i.style.visibility = zeig ? 'hidden' : ''; if (zeig) { x.textContent = text(w[k]); x.dataset.v = +w[k].toFixed(12); x.title = `${x.dataset.name}: in das zuletzt benutzte Feld einsetzen`; } });
    const h = document.getElementById('blatthinw'); h.textContent = fehler || (kaputt ? 'Ein Eintrag ist keine Zahl.' : ZEILE[art]); h.classList.toggle('loss', !!(fehler || kaputt));
  }
  const aktionen = { blatt: b => { Kapitel.S.blatt = b.dataset.k; ersetze(); }, blattleer: () => { const { art } = document.getElementById('blatt').dataset; FELDER[art].forEach(k => delete Kapitel.S.r[`${art}-${k}`]); ersetze(); } };
  let arten = [];
  const ersetze = () => { document.getElementById('blatt').outerHTML = karte(arten); rechner(); };
  if (typeof document !== 'undefined') document.addEventListener('focusout', e => { if (e.target.closest && e.target.closest('#blatt')) setTimeout(rechner, 0); });
  return { lies, loese, FELDER, rechner, aktionen, karte: L => karte(arten = L) };
})();
