'use strict';
/* Gemeinsame Werkzeuge der Velotec-Kapitel: Rechnerkarte mit Gleichungslöser, Diagramm mit Ablesen.
   Braucht kapitel.js und kosten.js. Aufruf VeloWerkzeug(F) mit den Farben des Kapitels, dazu F.gitter (Gitterlinien) und F.grund (Kasten beim Ablesen). */
const VeloWerkzeug = F => {
  const K = Kapitel, { zahl } = Kern;
  /* knopf: Schaltflächen neben der Überschrift, etwa „K(x) übernehmen“. o.platz: Beispiel im leeren Rechenfeld; o.mitte: weiteres Werkzeug zwischen Taschenrechner und Gleichungslöser, dann ohne Feld für x;
     o.kurz: Gleichungslöser in einer Zeile, rechts nur eine Zahl */
  const rechnerkarte = (knopf, { platz = 'z. B. (80-65)*120', mitte = '', kurz = false } = {}) => {
    const VOR = ['', 'x', 'x²', 'x³'], ko = (s, g, danach) => `${K.rechenfeld(s + g, `class="ko" aria-label="${s === 'l' ? 'links' : 'rechts'}, ${g ? 'Zahl vor ' + VOR[g] : 'Zahl ohne x'}"`)}<span>${danach}</span>`, seite = (s, grade, ende) => grade.map(g => ko(s, g, g ? VOR[g] + '+' : ende)).join('');
    return `<div class="panel"><div class="row" style="justify-content:space-between"><h3>Rechner</h3>${knopf}</div>
        ${K.taschenrechner(platz, mitte ? { zeile: true } : { x: true })}${mitte}
        <div class="werk" style="margin-top:6px;padding-top:6px"><div class="gl ${kurz ? 'kurz' : ''}"><div class="gt"><span>Gleichung lösen</span><div class="werte" id="aus-g"></div></div>${kurz ? seite('l', [3, 2, 1, 0], '=') + K.rechenfeld('r0', 'class="ko" aria-label="rechts, Zahl ohne x"') : seite('l', [3, 2, 1, 0], '=') + seite('r', [3, 2, 1, 0], '')}</div></div></div>`;
  };
  /* Funktionsrechner: wertet nur aus. Mit x und Parameter kommt der Wert, mit einem von beiden der Term, der übrig bleibt. Gleichungen stellt man selbst auf und gibt
     ihre Koeffizienten in den Gleichungslöser ein. par: Name des Parameters oder ''. Der Knopf (data-act="fw") braucht im Kapitel die Aktion waehle. */
  const FUNKTIONEN = ['K', 'Ks', 'k', 'kv'], tief = v => zahl(v).replace(/\u00a0/g, '').replace(/[\d-]/g, z => z === '-' ? '₋' : '₀₁₂₃₄₅₆₇₈₉'[z]);
  /* Name der Funktion; u: Index für den Parameter, sub: wie ein Index geschrieben wird (HTML oder reiner Text) */
  const fname = (art, u, sub) => art === 'kv' ? 'k' + sub(u ? 'v,' + u : 'v') : art[0] + (u ? sub(u) : '') + (art === 'Ks' ? '′' : ''), inHtml = u => `<sub>${u}</sub>`, alsText = u => u.replace('v', 'ᵥ');
  const funktionsrechner = par => `<div class="werk" style="margin-top:6px;padding-top:6px"><div class="fw">${FUNKTIONEN.map((art, i) => `<button class="btn ghost klein" data-act="fw" data-k="${i}" aria-pressed="${(K.S.fw || 0) === i}">${fname(art, par, inHtml)}</button>`).join('')}<label>x = ${K.rechenfeld('fx', '')}</label>${par ? `<label>${par} = ${K.rechenfeld('f' + par, '')}</label>` : ''}</div>
        <div class="werte" id="aus-f"></div></div>`;
  /* Summe aus [Zahl, Variable] als Text, höchstens vier Nachkommastellen */
  const stellen = v => { const s = zahl(Math.abs(v), 4); return s.includes(',') ? s.replace(/0+$/, '').replace(/,$/, '') : s; };
  const summe = L => L.filter(([v]) => Math.abs(v) > 5e-5).map(([v, n], i) => (v < 0 ? i ? ' − ' : '−' : i ? ' + ' : '') + (n && n[0] !== '/' && Math.abs(Math.abs(v) - 1) < 1e-9 ? '' : stellen(v)) + n).join('') || '0';
  /* f(p): Kostenfunktion zum Parameterwert p */
  function rechneFunktion(par, f) {
    const art = FUNKTIONEN[K.S.fw || 0], lese = n => { const s = K.feld(n).trim(); return s ? Kern.rechne(s) : undefined; }, x = lese('fx'), p = par ? lese('f' + par) : 0, aus = K.el('aus-f'), text = (s, cl = 'small dim') => { aus.innerHTML = `<span class="${cl}">${s}</span>`; };
    document.querySelectorAll('.fw .btn').forEach((b, i) => b.setAttribute('aria-pressed', i === (K.S.fw || 0)));
    if (x === null || p === null) return text('Eingabe unvollständig');
    if (x === undefined && (p === undefined || !par)) return text(par ? `Trage x ein, ${par} oder beides.` : 'Trage x ein.');
    if (x === undefined) { const { a, b, c, d } = f(p); return text(`${fname(art, zahl(p), inHtml)}(x) = ${summe({ K: [[a, 'x³'], [-b, 'x²'], [c, 'x'], [d, '']], Ks: [[3 * a, 'x²'], [-2 * b, 'x'], [c, '']], k: [[a, 'x²'], [-b, 'x'], [c, ''], [d, '/x']], kv: [[a, 'x²'], [-b, 'x'], [c, '']] }[art])}`, 'term'); }
    const w = q => f(q)[art](x); if (!isFinite(w(0))) return text('für dieses x nicht definiert');
    if (p === undefined) return text(`${fname(art, par, inHtml)}(${stellen(x)}) = ${summe([[w(0), ''], [w(1) - w(0), par]])}`, 'term');
    aus.innerHTML = K.wertknopf(`${fname(art, par ? tief(p) : '', alsText)}(${zahl(x)})`, w(p));
  }
  const waehle = b => { K.S.fw = +b.dataset.k; };
  /* Gleichungslöser: links und rechts je ein Term bis Grad 3, leere Felder zählen 0. So lassen sich Koeffizienten abschreiben, ohne sie im Kopf zusammenzufassen; den Ansatz liefert er nicht. */
  function rechner() {
    const T = ['l', 'r'].flatMap(s => [3, 2, 1, 0].map(g => K.feld(s + g))), W = T.map(t => t.trim() ? Kern.rechne(t) : 0), D = [0, 1, 2, 3].map(i => W[i] - W[i + 4]), leer = T.every((t, i) => i % 4 === 3 || !t.trim()), text = t => `<span class="small dim">${t}</span>`;
    const L = leer || W.some(k => k == null) ? [] : Velotec.loese(...D);
    K.el('aus-g').innerHTML = leer ? K.el('r-r1') ? '' : text('x steht für das, was du suchst.') : W.some(k => k == null) ? text('Eingabe unvollständig') : L.length ? L.map((x, i) => K.wertknopf(L.length > 1 ? `x${'₁₂₃'[i]} ≈` : 'x ≈', x)).join('') : text('keine Lösung');
  }
  /* Term in den Rechner setzen, danach steht der Zeiger im Feld für x; name: wie Ergebnisse heißen, etwa K */
  function uebernimm(text, name) { K.S.fn = { text, name }; K.setzeFeld(K.el('r-t'), text); K.el('r-x').focus(); K.el('r-x').select(); }
  const schritt = v => { const p = 10 ** Math.floor(Math.log10(Math.max(v, 1e-6))), m = v / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
  /* Achsen mit Gitter; y in Tausend €, mit o.je in € je Stück */
  function achsen(x, W, H, o) {
    const L = o.L || 46, R = 14, T = 24, B = 26, X = v => L + (W - L - R) * v / o.xM, Y = v => T + (H - T - B) * (1 - (v - o.lo) / (o.hi - o.lo)), sy = schritt((o.hi - o.lo) / (o.ny || 4)), sx = schritt(o.xM / (o.nx || Math.min(5, (W - L - R) / 62)));
    x.font = '13px system-ui'; x.fillStyle = F.dim; x.strokeStyle = F.gitter; x.lineWidth = 1; x.textAlign = 'right';
    for (let v = Math.ceil(o.lo / sy) * sy; v <= o.hi + 1e-6; v += sy) { x.beginPath(); x.moveTo(L, Y(v)); x.lineTo(W - R, Y(v)); x.stroke(); x.fillText(o.je ? zahl(v, 0) : zahl(v / 1000, sy < 1000 ? 1 : 0), L - 6, Y(v) + 4); }
    x.textAlign = 'center'; for (let v = 0; v <= o.xM; v += sx) { x.beginPath(); x.moveTo(X(v), T); x.lineTo(X(v), H - B); x.stroke(); if (X(v) < W - 62) x.fillText(zahl(v), X(v), H - 8); }
    x.textAlign = 'left'; x.fillText(o.je ? '€ je Stück' : 'Tsd. €', 5, 14); x.textAlign = 'right'; x.fillText('Stück', W - 6, H - 8); return { X, Y, L, R, T, B };
  }
  const kurve = (x, A, f, xM, col, dash) => { x.strokeStyle = col; x.lineWidth = 2.5; x.setLineDash(dash || []); x.beginPath(); for (let i = 0; i <= 120; i++) x.lineTo(A.X(xM * i / 120), A.Y(f(xM * i / 120))); x.stroke(); x.setLineDash([]); };
  /* Ablesen mit Maus oder Finger: Linie an der Stelle, Punkte auf den Kurven, Werte in ganzen Tausend, mit je in ganzen € je Stück. Zum Schätzen, die Fragen verlangen genauere Werte. */
  function ablesen(x, A, W, H, xM, kurven, je) {
    const { maus } = K.S; if (maus == null) return; const st = schritt(xM / 100), v = Math.max(0, Math.min(xM, Math.round((maus - A.L) / (W - A.L - A.R) * xM / st) * st)), px = A.X(v);
    x.save(); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1; x.beginPath(); x.moveTo(px, A.T); x.lineTo(px, H - A.B); x.stroke();
    const z = [[`${zahl(v)} Stück`, F.text]]; kurven.forEach(([name, f, col]) => { const y = A.Y(f(v)); if (y >= A.T && y <= H - A.B) { x.fillStyle = col; x.beginPath(); x.arc(px, y, 4.5, 0, 7); x.fill(); } z.push([`${name}: ${je ? isFinite(f(v)) ? zahl(Math.round(f(v)), 0) + ' €' : '–' : zahl(Math.round(f(v) / 1000), 0) + ' Tsd. €'}`, col]); });
    x.font = '600 13px system-ui'; const w = Math.max(...z.map(l => x.measureText(l[0]).width)) + 16, h = z.length * 18 + 8, bx = px + 10 + w > W ? Math.max(A.L + 1, px - 10 - w) : px + 10, by = bx > px ? H - A.B - h - 6 : A.T;
    x.fillStyle = F.grund; x.fillRect(bx, by, w, h); x.textAlign = 'left'; z.forEach((l, i) => { x.fillStyle = l[1]; x.fillText(l[0], bx + 8, by + 18 + i * 18); }); x.restore();
  }
  return { rechnerkarte, rechner, funktionsrechner, rechneFunktion, waehle, uebernimm, schritt, achsen, kurve, ablesen };
};
