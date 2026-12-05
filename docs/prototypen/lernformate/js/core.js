/* Lernformate-Prototyp – Kern: Zustand, Helfer, Registrierung.
   Klassische Skripte (kein ES-Modul), damit index.html per Doppelklick läuft. */
(function () {
  'use strict';

  const KEY = 'lf-proto-v1';
  const LF = (window.LF = { formate: {}, reihenfolge: [], bausteine: {}, bausteinInfo: {} });

  const START = { xp: 120, streak: 3, heute: 1, ziel: 3, stufe: 0, erledigt: {}, regie: false, theme: 'dark' };
  let state;
  try {
    state = Object.assign({}, START, JSON.parse(localStorage.getItem(KEY) || '{}'));
  } catch (e) {
    state = Object.assign({}, START);
  }
  LF.state = state;
  LF.save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* privat */ } };
  LF.reset = () => { try { localStorage.removeItem(KEY); } catch (e) { /* privat */ } location.hash = ''; location.reload(); };

  /* Beispiel-Check, um den sich der Prototyp dreht */
  LF.check = { name: 'Extrempunkte bestimmen', bereich: 'Analysis · Kurvendiskussion' };
  LF.stufen = ['Neu', 'Angelegt', 'Gefestigt', 'Sicher', 'Abi-reif'];

  /* ── DOM-Helfer ── */
  LF.el = (html) => {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  LF.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  LF.typeset = (node) => {
    const mj = window.MathJax;
    if (!mj || !mj.startup || !mj.startup.promise) return;
    mj.startup.promise.then(() => mj.typesetPromise([node])).catch(() => {});
  };
  LF.mischen = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  /* ── Zahlen (deutsches Dezimalkomma) ── */
  LF.zahl = (s) => {
    const t = String(s).trim().replace(/\s/g, '').replace('−', '-').replace(',', '.');
    if (t === '' || !/^[-+]?\d*\.?\d+$/.test(t)) return NaN;
    return parseFloat(t);
  };
  LF.gleich = (eingabe, soll, tol) => Math.abs(LF.zahl(eingabe) - soll) <= (tol == null ? 1e-9 : tol);

  /* ── XP, Stufe, Toasts ── */
  LF.xpStufe = () => 1 + Math.floor(state.xp / 100);
  LF.toast = (html, art) => {
    const box = document.getElementById('toasts');
    const t = LF.el(`<div class="toast ${art || ''}">${html}</div>`);
    box.appendChild(t);
    setTimeout(() => t.classList.add('weg'), 1500);
    setTimeout(() => t.remove(), 2000);
  };
  LF.xp = (n) => {
    if (!n) return;
    const vorher = LF.xpStufe();
    state.xp += n;
    LF.save();
    LF.toast(`<b>+${n} XP</b>`, 'xp');
    document.querySelectorAll('[data-xp]').forEach((e) => { e.textContent = state.xp; });
    document.querySelectorAll('[data-xpstufe]').forEach((e) => { e.textContent = LF.xpStufe(); });
    if (LF.xpStufe() > vorher) setTimeout(() => LF.toast(`🎉 Stufe ${LF.xpStufe()} erreicht`, 'stufe'), 500);
  };

  /* ── Registrierung ── */
  LF.registriere = (def) => { LF.formate[def.id] = def; LF.reihenfolge.push(def.id); };
  LF.baustein = (key, info, fn) => { LF.bausteine[key] = fn; LF.bausteinInfo[key] = info; };

  /* ── Theme / Regie ── */
  LF.setTheme = (t) => {
    state.theme = t;
    document.documentElement.classList.toggle('light', t === 'light');
    LF.save();
  };
  LF.setRegie = (an) => {
    state.regie = an;
    document.documentElement.classList.toggle('regie', an);
    LF.save();
  };
  document.documentElement.classList.toggle('regie', !!state.regie);
})();
