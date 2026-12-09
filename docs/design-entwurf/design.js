// Nur Darstellung: Hell/Dunkel, Kopfzeile und Werkzeugleiste einsetzen, Formeln setzen.
// Keine Prüflogik.

const ICON = {
  tipps: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  beispiel: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  ki: '<path d="M9.94 14.06 4 20"/><path d="m14 4 1.5 3.5L19 9l-3.5 1.5L14 14l-1.5-3.5L9 9l3.5-1.5Z"/><path d="M5 3v4"/><path d="M3 5h4"/>',
  notizen: '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',
  rechner: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8"/><path d="M16 14v4"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
  stift: '<path d="M21.17 6.81a1 1 0 0 0-3.98-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.63l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>',
  vollbild: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  mond: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sonne: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  menu: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
  haken: '<path d="M20 6 9 17l-5-5"/>',
  kreuz: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  pfeil: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  zurueck: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  kreis: '<circle cx="12" cy="12" r="9"/>',
  halb: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',
  voll: '<circle cx="12" cy="12" r="9" fill="currentColor"/><path d="m8 12 3 3 5-6" stroke="var(--bg)"/>',
};

// Klassisches Skript (kein Modul), damit es auch per Doppelklick (file://) läuft.
function icon(name, extra = '') {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${ICON[name]}</svg>`;
}

// Theme
const root = document.documentElement;
const params = new URLSearchParams(location.search);
if (params.has('light') || (!params.has('dark') && localStorage.getItem('mc-entwurf-theme') === 'light')) root.classList.add('light');

function themeButton() {
  const light = root.classList.contains('light');
  return `<button class="icon-btn" data-theme-toggle title="${light ? 'Dunkel' : 'Hell'}" aria-label="Hell/Dunkel">${icon(light ? 'mond' : 'sonne')}</button>`;
}

// Kopfzeile: <body data-crumbs="Analysis|Extremstellen|Training">
function topbar() {
  const crumbs = (document.body.dataset.crumbs || '').split('|').filter(Boolean);
  const items = crumbs.map((c, i) => {
    const last = i === crumbs.length - 1;
    return `${i ? '<span class="sep">/</span>' : ''}<button class="crumb"${last ? ' aria-current="page"' : ''}>${c}${i ? icon('chevron') : ''}</button>`;
  }).join('');
  return `<header class="topbar">
    <a class="brand" href="index.html"><span class="brand-mark">M</span><span>MatheChecks</span></a>
    <nav class="crumbs" aria-label="Pfad">${items}</nav>
    <span class="spacer"></span>
    ${themeButton()}
    <button class="icon-btn" aria-label="Menü">${icon('menu')}</button>
    <span class="avatar" aria-label="Konto">SF</span>
  </header>`;
}

function rail() {
  const pressed = document.body.dataset.railPressed || '';
  const b = (k, t, dis) => `<button class="icon-btn" title="${t}" aria-label="${t}" aria-pressed="${k === pressed}"${dis ? ' aria-disabled="true"' : ''}>${icon(k)}</button>`;
  return `<aside class="rail" aria-label="Werkzeuge">
    ${b('tipps', 'Tipps zum Check')}${b('beispiel', 'Beispiel zum Check')}${b('ki', 'KI-Hilfe')}${b('notizen', 'Notizen')}
    <div class="rail-sep"></div>
    ${b('rechner', 'Taschenrechner')}${b('stift', 'Stift')}${b('vollbild', 'Vollbild')}
  </aside>`;
}

if (document.body.dataset.crumbs !== undefined) document.body.insertAdjacentHTML('afterbegin', topbar());
if (document.body.hasAttribute('data-rail')) document.body.insertAdjacentHTML('beforeend', rail());

// Platzhalter <i data-icon="haken"></i> ersetzen
document.querySelectorAll('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon); });

document.addEventListener('click', e => {
  const t = e.target.closest('[data-theme-toggle]');
  if (!t) return;
  root.classList.toggle('light');
  localStorage.setItem('mc-entwurf-theme', root.classList.contains('light') ? 'light' : 'dark');
  t.outerHTML = themeButton();
});

// Vorschau-Zustände: <div class="segmented" data-states="target"> mit data-state-Buttons
document.querySelectorAll('[data-states]').forEach(group => {
  const target = document.getElementById(group.dataset.states);
  group.addEventListener('click', e => {
    const btn = e.target.closest('[data-state]');
    if (!btn) return;
    group.querySelectorAll('[data-state]').forEach(b => b.setAttribute('aria-pressed', b === btn));
    target.dataset.state = btn.dataset.state;
  });
});

// ?state=falsch wählt einen Vorschau-Zustand
if (params.get('state')) document.querySelector(`[data-state="${params.get('state')}"]`)?.click();

// Formeln (KaTeX, falls online)
window.addEventListener('load', () => {
  if (window.renderMathInElement) {
    renderMathInElement(document.body, {
      delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
      throwOnError: false,
    });
  }
});
