'use strict';
/* Gleichungsumformer für lineare und, wenn das Kapitel es verlangt (stelle), quadratische Gleichungen mit Zahlen. Beide Seiten stellt man selbst auf, jeden Schritt („+14“, „−3t“, „:(−18)“) gibt man selbst ein, ausgeführt wird er links und rechts.
   Entscheiden muss der Mensch: auch ungünstige Schritte gehen, zurück geht immer. Stand in Kapitel.S.um: { v: Buchstabe, L: [{ l: [a, b], r: [a, b], op }], t: Meldung }, jede Seite [a, b] oder [a, b, c] für c·v² + a·v + b.
   Quadratisch: Zum Schluss wählt man pq-Formel, Wurzel oder Ausklammern (loese). Passt die Form nicht, sagt der Umformer, was stört. Beide Lösungen stehen dann in um.loes, die passende sucht man selbst aus.
   Rechnen (lies, wende, loese) geht ohne Browser. Braucht kern.js, fn.js, im Browser kapitel.js. */
const Umformer = (() => {
  const { r, kurz } = Fn, NULL = 1e-9; let QUAD = false;
  const stelle = quadratisch => { QUAD = !!quadratisch; }, qu = p => Math.abs(p[2] || 0) < NULL ? 0 : p[2], nullseite = p => p.every(x => Math.abs(x) < NULL);
  /* Term einlesen: an drei Stellen ausrechnen, dann ist klar, ob er linear ist; für quadratische an einer vierten prüfen */
  function lies(text, v) {
    const f = x => Kern.rechne(text, x, v), [p, q, s] = [f(0), f(1), f(2)]; if (p == null || q == null || s == null) return null;
    if (QUAD) { const c = (s - 2 * q + p) / 2, d = f(3); return d == null || Math.abs(9 * c + 3 * (q - p - c) + p - d) > 1e-6 * Math.max(1, Math.abs(d)) ? null : [r(q - p - c, 9), r(p, 9), r(c, 9)]; }
    return Math.abs(s - 2 * q + p) > 1e-6 * Math.max(1, Math.abs(q)) ? null : [r(q - p, 9), r(p, 9)];
  }
  const buchstabe = t => { const M = [...new Set(String(t).toLowerCase().replace(/pi/g, '').match(/[a-z]/g) || [])]; return M.length > 1 ? null : M[0] || ''; };
  /* Schritt auf eine Zeile anwenden: { z: neue Zeile, op } oder { t: Meldung } */
  function wende(zeile, text, v) {
    const s = String(text).replace(/[\s\u00a0]/g, '').replace(/−/g, '-').replace(/[·×]/g, '*').replace(/[:÷]/g, '/'), op = s[0]; if (!/^[-+*/]/.test(s) || s.length < 2) return { t: 'Beginne mit +, −, · oder :, zum Beispiel „+14“ oder „:3“.' };
    const k = lies(s.slice(1), v); if (!k) return { t: 'Diesen Schritt verstehe ich nicht. Zum Beispiel: „−3t“ oder „:(−18)“.' };
    const beide = f => ({ z: { l: f(zeile.l).map(x => r(x, 9)), r: f(zeile.r).map(x => r(x, 9)) }, op: { '+': '+', '-': '−', '*': '·', '/': ':' }[op] + ' ' + (k.filter(x => x).length > 1 || /^-/.test(s.slice(1)) ? `(${term(k, v)})` : /^\(/.test(s.slice(1)) && op !== '+' && k[k[2] ? 2 : k[0] ? 0 : 1] < 0 ? `(${term(k, v)})` : term(k, v)) });
    if (op === '+') return beide(p => p.map((x, i) => x + k[i])); if (op === '-') return beide(p => p.map((x, i) => x - k[i]));
    if (QUAD && op === '/' && (k[0] || k[2])) return { t: `Durch ${v} teilen ist gefährlich: Die Lösung ${v} = 0 geht verloren.` }; if (k[0] || k[2]) return { t: `Mit ${v} malnehmen oder durch ${v} teilen hilft hier nicht: Du kennst ${v} noch nicht.` }; if (!k[1]) return { t: op === '/' ? 'Durch 0 darf man nicht teilen.' : 'Mal 0 macht aus jeder Gleichung 0 = 0. Damit ist alles weg.' };
    return beide(p => p.map(x => op === '*' ? x * k[1] : x / k[1]));
  }
  const zahl = x => kurz(x, Math.abs(x) >= 1000 ? 2 : 4), term = ([a, b, c = 0], v) => [[c, v + '²'], [a, v], [b, '']].filter(([x]) => Math.abs(x) > NULL).map(([x, p], i) => (i ? x < 0 ? ' − ' : ' + ' : x < 0 ? '−' : '') + (p && Math.abs(Math.abs(x) - 1) < NULL ? '' : zahl(Math.abs(x))) + p).join('') || '0';
  /* gelöst: die Variable steht allein; leer: sie ist weggefallen */
  function ende({ l, r: R }) {
    if (qu(l) || qu(R)) return null;
    const allein = (p, q) => Math.abs(p[0] - 1) < NULL && Math.abs(p[1]) < NULL && Math.abs(q[0]) < NULL; if (allein(l, R)) return { wert: R[1] }; if (allein(R, l)) return { wert: l[1] };
    return Math.abs(l[0]) < NULL && Math.abs(R[0]) < NULL ? { wahr: Math.abs(l[1] - R[1]) < 1e-7 } : null;
  }
  /* Letzter Schritt einer quadratischen Gleichung, art: pq, wurzel oder klammer. { t: was noch stört } oder { info, werte: die Lösungen, die kleinere zuerst } */
  function loese({ l, r: R }, art, v) {
    const vor = c => Math.abs(c - 1) < NULL ? '' : `Vor ${v}² steht noch ${Math.abs(c + 1) < NULL ? 'ein Minus' : zahl(c)}. Teile erst dadurch.`, fertig = (info, W) => ({ info, werte: W.sort((p, q) => p - q).filter((x, i) => !i || Math.abs(x - W[i - 1]) > NULL) });
    if (art === 'wurzel') { const [p, q] = qu(l) ? [l, R] : [R, l]; if (qu(q) || Math.abs(p[0]) > NULL || Math.abs(q[0]) > NULL || Math.abs(p[1]) > NULL) return { t: `Dafür muss ${v}² allein auf einer Seite stehen und auf der anderen nur eine Zahl.` }; const c = q[1], m = vor(p[2]); return m ? { t: m } : c < 0 ? fertig('Aus einer negativen Zahl gibt es keine Wurzel.', []) : fertig(`${v} = ±√${zahl(c)}`, [-Math.sqrt(c), Math.sqrt(c)]); }
    const s = nullseite(R) ? l : nullseite(l) ? R : null; if (!s) return { t: 'Dafür muss auf einer Seite 0 stehen.' }; const [b, c, a] = s;
    if (art === 'klammer') return Math.abs(c) > NULL ? { t: `Ausklammern geht nur, wenn in jedem Summanden ein ${v} steckt. Hier stört ${zahl(c)}.` } : fertig(`${v} · (${term([a, b], v)}) = 0`, [0, r(-b / a, 9)]);
    const m = vor(a), D = b * b / 4 - c; return m ? { t: m } : fertig(`p = ${zahl(b)}, q = ${zahl(c)}${D < -NULL ? '. Unter der Wurzel steht eine negative Zahl.' : ''}`, D < -NULL ? [] : [-b / 2 - Math.sqrt(Math.max(0, D)), -b / 2 + Math.sqrt(Math.max(0, D))]);
  }
  const genau = x => Math.abs(x - +x.toFixed(Math.abs(x) >= 1000 ? 2 : 4)) < 1e-8;

  /* ---------- Oberfläche ---------- */
  const schreibe = (p, v) => term(p, v).replace(/[a-z]/g, m => `<i>${m}</i>`);
  function innen() {
    const { um } = Kapitel.S, f = Kapitel.rechenfeld, letzte = um.L[um.L.length - 1], e = letzte && ende(letzte);
    if (!um.L.length) return `<div class="um-ein">${f('ul', 'aria-label="linke Seite" placeholder="linke Seite" data-um="1"')}<b>=</b>${f('ur', 'aria-label="rechte Seite" placeholder="rechte Seite" data-um="1"')}<button class="btn ghost klein" data-act="umlos">Los</button></div><p class="small ${um.t ? 'loss' : 'dim'} um-t" role="status">${um.t || (QUAD ? 'Stelle eine Gleichung auf, zum Beispiel x² + 3x = 10.' : 'Stelle eine Gleichung auf, zum Beispiel 3t − 5 = 7.')}</p>`;
    const lang = z => QUAD && z.op.length > 8; let L = um.L.slice(-3); if (QUAD) while (L.length > 1 && L.length + L.filter(lang).length > (um.t ? 2 : 3)) L = L.slice(1);   /* quadratisch: lange Schritte bekommen eine eigene Zeile, höchstens drei Zeilen */
    const zeilen = L.map(z => `<span class="li">${schreibe(z.l, um.v)}</span><span>${[...z.l, ...z.r].every(genau) ? '=' : '≈'}</span><span>${schreibe(z.r, um.v)}</span><span class="op${lang(z) ? ' lang' : ''}">${z.op ? '| ' + z.op.replace(/[a-z]/g, m => `<i>${m}</i>`) : ''}</span>`).join('');
    const q = qu(letzte.l) || qu(letzte.r), wege = q ? `<div class="um-wege">${[['pq', 'pq-Formel'], ['wurzel', 'Wurzel ziehen'], ['klammer', 'Ausklammern']].map(([a, n]) => `<button class="btn ghost klein" data-act="umloese" data-art="${a}">${n}</button>`).join('')}</div>` : '';
    if (um.loes) return `<div class="um-z${QUAD ? ' q' : ''}">${zeilen}</div><p class="small um-t hell">${um.loes.info.replace(/(?<![A-Za-zäöüß])[a-z](?![a-zäöüß])/g, m => `<i>${m}</i>`)}</p>${um.loes.werte.length ? `<div class="werte">${um.loes.werte.map((w, i, L) => Kapitel.wertknopf(um.v + (L.length > 1 ? '₁₂'[i] : ''), w)).join('')}<span class="small dim">${um.loes.werte.length > 1 ? 'Welche passt?' : 'Anklicken übernimmt den Wert.'}</span></div>` : '<p class="small um-t hell">Es gibt keine Lösung.</p>'}`;
    const unten = e && e.wert != null ? `<div class="werte">${Kapitel.wertknopf(um.v, e.wert)}<span class="small dim">Anklicken übernimmt den Wert.</span></div>` : e ? `<p class="small um-t hell">${um.v} ist weggefallen. ${e.wahr ? 'Die Aussage stimmt immer: Jeder Wert ist eine Lösung.' : 'Die Aussage ist falsch: Es gibt keine Lösung.'}</p>`
      : `<div class="um-ein">${f('uo', `aria-label="Umformung auf beiden Seiten" placeholder="z. B. +14 oder :3" data-um="1"`)}<button class="btn ghost klein" data-act="umschritt">Umformen</button></div>${wege}<p class="small ${um.t ? 'loss' : 'dim'} um-t" role="status">${um.t || 'Der Schritt gilt immer für beide Seiten.'}</p>`;
    return `<div class="um-z${QUAD ? ' q' : ''}">${zeilen}</div>${unten}`;
  }
  const karte = () => `<div class="panel eng werk-um"><div class="um-kopf"><h3>Gleichung umformen</h3><button class="btn ghost klein" data-act="umzurueck" title="Letzten Schritt zurücknehmen" aria-label="Letzten Schritt zurücknehmen">↶</button><button class="btn ghost klein" data-act="umneu">Neu</button></div><div id="um" class="werk-innen">${innen()}</div></div>`;
  function zeig(fokus) { const d = Kapitel.el('um'); if (!d) return; d.innerHTML = innen(); const f = Kapitel.el(fokus) || d.querySelector('input'); if (f) f.focus({ preventScroll: true }); }
  const aktionen = {
    umlos() {
      const { S } = Kapitel, a = Kapitel.feld('ul'), b = Kapitel.feld('ur'), v = buchstabe(a + b); S.um.t = '';
      if (!a.trim() || !b.trim()) S.um.t = 'Fülle beide Seiten aus.'; else if (v === null) S.um.t = 'Nimm nur einen Buchstaben für die gesuchte Größe.'; else if (!v) S.um.t = 'Es fehlt ein Buchstabe für die gesuchte Größe, zum Beispiel t.';
      else { const l = lies(a, v), re = lies(b, v); if (!l || !re) S.um.t = 'Diese Gleichung verstehe ich nicht. Möglich sind Zahlen und Vielfache von ' + v + (QUAD ? ' und ' + v + '².' : '.'); else { S.um = { v, L: [{ l, r: re, op: '' }], t: '' }; S.r.uo = ''; } }
      zeig();
    },
    umschritt() { const { S } = Kapitel, um = S.um, z = um.L[um.L.length - 1], n = wende(z, Kapitel.feld('uo'), um.v); um.t = n.t || ''; if (n.z) { z.op = n.op; um.L.push({ ...n.z, op: '' }); S.r.uo = ''; } zeig('r-uo'); },
    umloese(b) { const { um } = Kapitel.S, n = loese(um.L[um.L.length - 1], b.dataset.art, um.v); um.t = n.t || ''; um.loes = n.t ? null : n; zeig('r-uo'); },
    umzurueck() { const { um } = Kapitel.S; if (um.loes) { um.loes = null; return zeig('r-uo'); } um.L.pop(); if (um.L.length) um.L[um.L.length - 1].op = ''; um.t = ''; zeig('r-uo'); },
    umneu() { Kapitel.S.um = neu(); Object.assign(Kapitel.S.r, { ul: '', ur: '', uo: '' }); zeig(); },
  };
  const neu = () => ({ v: 't', L: [], t: '' });
  if (typeof document !== 'undefined') document.addEventListener('keydown', e => { if (e.key !== 'Enter' || !e.target.dataset || !e.target.dataset.um) return; e.preventDefault(); if (e.target.id === 'r-ul' && !Kapitel.feld('ur').trim()) return Kapitel.el('r-ur').focus(); aktionen[e.target.id === 'r-uo' ? 'umschritt' : 'umlos'](); });
  return { stelle, lies, wende, loese, ende, term, buchstabe, karte, aktionen, neu };
})();
if (typeof module !== 'undefined') module.exports = Umformer;
