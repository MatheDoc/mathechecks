// Nur Vorschau für die Designvarianten: Bildschirm wählen, Zustand der Aufgabe wählen,
// Alternativmodus (z. B. Tafel/Dunkel) umschalten, Formeln setzen. Keine Prüflogik.
// Klassisches Skript, damit es auch per Doppelklick (file://) läuft.

(function () {
  const root = document.documentElement;
  const q = new URLSearchParams(location.search);

  // Generische Regeln für Zustände und die Vorschauleiste
  const css = `
    [hidden] { display: none !important; }
    [data-state="offen"] .nur-richtig, [data-state="offen"] .nur-falsch, [data-state="offen"] .nur-geprueft,
    [data-state="richtig"] .nur-offen, [data-state="richtig"] .nur-falsch,
    [data-state="falsch"] .nur-offen, [data-state="falsch"] .nur-richtig { display: none !important; }
    .vorschau { position: fixed; left: 12px; bottom: 12px; z-index: 999; display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
      max-width: calc(100vw - 24px); padding: 6px 8px; border-radius: 8px; border: 1px dashed #8886; background: #fffffff0; color: #555;
      font: 500 12px/1 system-ui, sans-serif; box-shadow: 0 4px 16px #0002; }
    .vorschau b { font-weight: 600; color: #222; margin-right: 2px; }
    .vorschau .grp { display: inline-flex; gap: 2px; padding: 2px; border-radius: 6px; background: #eee; }
    .vorschau button { border: 0; background: transparent; padding: 5px 8px; border-radius: 4px; font: inherit; color: #555; cursor: pointer; }
    .vorschau button[aria-pressed="true"] { background: #fff; color: #111; box-shadow: 0 0 0 1px #ccc; }
    .vorschau a { color: #555; padding: 0 4px; }
    @media print { .vorschau { display: none; } }
    ${window.self !== window.top ? '.vorschau { display: none; }' : ''}`;
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

  function zeige(name) {
    document.querySelectorAll('[data-screen]').forEach((s) => { s.hidden = s.dataset.screen !== name; });
    document.querySelectorAll('[data-show]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.show === name));
    const p = new URLSearchParams(location.search); p.set('s', name);
    try { history.replaceState(null, '', '?' + p.toString()); } catch (e) {}
    window.scrollTo(0, 0);
  }

  function zustand(name) {
    document.body.dataset.state = name;   // auch Fußleiste u. Ä. außerhalb der Aufgabe
    const t = document.getElementById('task');
    if (!t) return;
    t.dataset.state = name;
    t.querySelectorAll('input[data-v-richtig]').forEach((i) => {
      i.value = name === 'offen' ? '' : i.dataset[name === 'richtig' ? 'vRichtig' : 'vFalsch'];
      i.classList.toggle('ist-falsch', name === 'falsch' && i.dataset.vFalsch !== i.dataset.vRichtig);
      i.classList.toggle('ist-richtig', name === 'richtig');
    });
    document.querySelectorAll('[data-zustand]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.zustand === name));
  }

  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-show]'); if (s) { e.preventDefault(); zeige(s.dataset.show); }
    const z = e.target.closest('[data-zustand]'); if (z) { e.preventDefault(); zustand(z.dataset.zustand); }
    const a = e.target.closest('[data-alt]');
    if (a) { root.classList.toggle('alt'); a.setAttribute('aria-pressed', root.classList.contains('alt')); }
  });

  if (q.has('alt')) root.classList.add('alt');
  document.querySelectorAll('[data-alt]').forEach((a) => a.setAttribute('aria-pressed', root.classList.contains('alt')));
  zeige(q.get('s') || 'lernbereich');
  zustand(q.get('state') || 'offen');

  window.addEventListener('load', () => {
    if (window.renderMathInElement) {
      renderMathInElement(document.body, {
        delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
        throwOnError: false,
      });
    }
  });
})();
