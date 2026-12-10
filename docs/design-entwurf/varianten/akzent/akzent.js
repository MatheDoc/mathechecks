// Variante „C mit Akzenten“ – gemeinsamer Rahmen für alle Seiten des Prototyps.
// Setzt Kopfzeile, Check-Reiter, Werkzeugleiste mit Beiblatt und Vorschauleiste ein,
// schaltet die Vergleichs-Einstellungen (Modus, Hintergrund, Karten) und setzt Formeln.
// Prüflogik nur als Attrappe.
// Klassisches Skript, läuft auch per Doppelklick (file://).
//
// <body data-modul="training" data-register data-beiblatt="rechner">

(function () {
  const root = document.documentElement;
  const body = document.body;
  const q = new URLSearchParams(location.search);

  // ─── Vergleichs-Einstellungen: Modus, Hintergrund, Karten (gemerkt, gelten in allen Seiten) ───
  const EIN = {
    modus: [['hell', 'Hell'], ['dunkel', 'Dunkel'], ['tafel', 'Tafel']],
    hg: [['grau', 'Grau'], ['warm', 'Warm'], ['lila', 'Lila']],
    karten: [['mit', 'mit'], ['ohne', 'ohne']],
  };
  const hole = (k) => q.get(k) || localStorage.getItem('akzent-' + k) || EIN[k][0][0];
  function wendeAn() {
    const m = hole('modus'), h = hole('hg'), c = hole('karten');
    root.classList.toggle('dunkel', m === 'dunkel'); root.classList.toggle('tafel', m === 'tafel');
    root.classList.toggle('hg-warm', h === 'warm'); root.classList.toggle('hg-lila', h === 'lila');
    root.classList.toggle('ohne-karten', c === 'ohne');
    document.querySelectorAll('.vorschau [data-ein]').forEach((b) => b.setAttribute('aria-pressed', hole(b.dataset.ein) === b.dataset.wert));
  }
  function setze(k, w) { q.delete(k); localStorage.setItem('akzent-' + k, w); wendeAn(); }
  wendeAn();
  addEventListener('storage', (e) => { if (e.key && e.key.startsWith('akzent-')) wendeAn(); });

  const PLAYER = body.dataset.rahmen === 'player';
  const MODULE = [
    ['index', 'Lernbereich', '§', 'Einstieg'],
    ['bibliothek', 'Alle Module', '▦', ''],
    ['skript', 'Skript', '¶', 'Nachschlagen'],
    ['video', 'Video', '▶', 'Je Check'],
    ['warmup', 'Warm-up', '☼', ''],
    ['training', 'Training', '✎', ''],
    ['test', 'Test', '☑', ''],
    ['recall', 'Recall', '?', ''],
    ['feynman', 'Feynman', '“', ''],
  ];
  const CHECKS = ['Mittlere Änderungsrate', 'Polynome ableiten', 'f und f′ auswerten', 'Graphen deuten', 'Aus f′ folgern',
    'Einfache Extrempunkte', 'Einfache Monotonie', 'Komplizierte Extremfälle', 'Einfache Wendestellen'];

  const ICON = {
    tipps: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    beispiel: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    ki: '<path d="m14 4 1.5 3.5L19 9l-3.5 1.5L14 14l-1.5-3.5L9 9l3.5-1.5Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M9.94 14.06 4 20"/>',
    notizen: '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',
    rechner: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8"/><path d="M16 14v4"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
    stift: '<path d="M21.17 6.81a1 1 0 0 0-3.98-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.63l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>',
    vollbild: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

  // ─── Beiblatt-Inhalte (Werkzeuge) ───
  const BEIBLATT = {
    tipps: ['Tipps zu Check 6', `
      <p class="tipp"><b>1.</b> Erst $f'(x)=0$ lösen: Das sind die Kandidaten.</p>
      <p class="tipp"><b>2.</b> Kandidaten in $f^{\\prime\\prime}$ einsetzen. Minus heißt Hochpunkt, Plus Tiefpunkt.</p>
      <p class="tipp"><b>3.</b> Den $y$-Wert mit $f$ ausrechnen, nicht mit $f'$.</p>`],
    beispiel: ['Beispiel', `
      <p>$f(x) = x^3 - 3x + 2$</p>
      <p style="margin-top:6px">$f'(x) = 3(x-1)(x+1)$, Kandidaten $-1$ und $1$.</p>
      <p style="margin-top:6px">$f^{\\prime\\prime}(-1) = -6 &lt; 0$: Hochpunkt $H(-1\\,|\\,4)$</p>
      <p style="margin-top:6px">$f^{\\prime\\prime}(1) = 6 &gt; 0$: Tiefpunkt $T(1\\,|\\,0)$</p>`],
    ki: ['KI-Hilfe', `<p class="tipp">Frag mich, wenn du nicht weiterkommst. Ich verrate nicht gleich die Lösung, sondern den nächsten Schritt.</p>
      <div class="schreibblatt" style="padding-left:18px;margin-top:10px"><textarea style="min-height:96px" placeholder="Deine Frage …"></textarea></div>`],
    notizen: ['Notizen', '<textarea class="notiz-feld" placeholder="Schmierzettel …"></textarea>'],
    rechner: ['Taschenrechner', `
      <div class="rechner-display"><small>3·1^2 − 12·1 + 9</small><b>0</b></div>
      <div class="rechner-tasten">${['x²', '√', '(', ')', '÷', '7', '8', '9', 'DEL', '×', '4', '5', '6', 'AC', '−', '1', '2', '3', 'Ans', '+', '0', ',', '(−)', 'x', '=']
        .map((t) => `<button class="${'÷×−+'.includes(t) ? 'op' : t === '=' ? 'gl' : ''}">${t}</button>`).join('')}</div>`],
  };

  // ─── Kopfzeile ───
  const modul = body.dataset.modul || 'index';
  const mAkt = MODULE.find((m) => m[0] === modul) || MODULE[0];
  const farbe = (k) => `var(--m-${{ index: 'start', bibliothek: 'start' }[k] || k})`;
  const menue = MODULE.map(([k, n, s, g]) => `${g ? `<p>${g}</p>` : ''}<a href="${k}.html"${k === modul ? ' aria-current="page"' : ''}><span class="punkt" style="--m:${farbe(k)}"></span>${n}</a>`).join('');
  if (!PLAYER) body.insertAdjacentHTML('afterbegin', `
    <header class="kopf">
      <a class="marke-k" href="index.html"><span class="marke-icon">M</span><div><b>MatheChecks</b><small>Analysis</small></div></a>
      <div class="wahl"><button aria-haspopup="true"><span class="punkt" style="--m:var(--marke)"></span><span class="t">Differentialrechnung ganzrationaler Funktionen</span><span class="pf">▾</span></button></div>
      <div class="wahl"><button aria-haspopup="true" data-menue><span class="punkt"></span><span class="t">${mAkt[1]}</span><span class="pf">▾</span></button>
        <div class="wahl-menue" hidden>${menue}</div></div>
      <span class="platz"></span>
      <span class="xp" title="Erfahrungspunkte">212 XP</span>
      <button class="rund" data-modus title="Hell / Dunkel / Tafel">◐</button>
    </header>`);

  // ─── Registerreiter je Check ───
  if (body.hasAttribute('data-register')) {
    const akt = Number(body.dataset.check || 6);
    const reiter = CHECKS.map((c, i) => `<a href="#"${i + 1 === akt ? ' aria-current="true"' : ''}>${i < 5 ? '<span class="ok">✓</span>' : ''}${i + 1}. ${c}</a>`).join('');
    document.querySelector('.kopf').insertAdjacentHTML('afterend', `<nav class="register" aria-label="Checks">${reiter}</nav>`);
  }

  // ─── Werkzeugleiste ───
  const b = (k, t) => `<button data-werkzeug="${k}" title="${t}" aria-label="${t}" aria-pressed="false">${svg(k)}</button>`;
  if (!PLAYER) body.insertAdjacentHTML('beforeend', `<aside class="rail" aria-label="Werkzeuge">
    ${b('tipps', 'Tipps')}${b('beispiel', 'Beispiel')}${b('ki', 'KI-Hilfe')}${b('notizen', 'Notizen')}<hr>
    ${b('rechner', 'Taschenrechner')}${b('stift', 'Stift')}${b('vollbild', 'Vollbild')}</aside>`);

  const beiblatt = document.getElementById('beiblatt');
  function oeffne(k) {
    document.querySelectorAll('[data-werkzeug]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.werkzeug === k));
    if (!beiblatt) return;
    if (!k || !BEIBLATT[k]) { beiblatt.hidden = true; body.classList.remove('mit-beiblatt'); meldeWerkzeug(null); return; }
    meldeWerkzeug(k);
    beiblatt.innerHTML = `<div class="beiblatt-griff" title="Breite ziehen" aria-hidden="true"></div><div class="beiblatt-kopf"><h3>${BEIBLATT[k][0]}</h3><button data-zu aria-label="Schließen">✕</button></div>${BEIBLATT[k][1]}`;
    beiblatt.hidden = false; body.classList.add('mit-beiblatt');
    MC.formeln(beiblatt);
  }
  // Im Player führt der Player die Werkzeugleiste: offenes Werkzeug melden
  const meldeWerkzeug = (k) => { if (window.parent !== window) window.parent.postMessage({ werkzeugOffen: k || null }, '*'); };

  // Breite des Beiblatts ziehen (wie auf der Plattform), wird gemerkt
  const gespeichert = Number(localStorage.getItem('heft-beiblatt-w'));
  if (gespeichert) root.style.setProperty('--beiblatt-w', gespeichert + 'px');
  document.addEventListener('pointerdown', (e) => {
    const g = e.target.closest('.beiblatt-griff'); if (!g) return;
    e.preventDefault(); body.classList.add('zieht');
    const rechts = beiblatt.getBoundingClientRect().right;
    const zug = (ev) => {
      const w = Math.max(240, Math.min(720, rechts - ev.clientX));
      root.style.setProperty('--beiblatt-w', w + 'px'); localStorage.setItem('heft-beiblatt-w', Math.round(w));
    };
    const los = () => { body.classList.remove('zieht'); removeEventListener('pointermove', zug); removeEventListener('pointerup', los); };
    addEventListener('pointermove', zug); addEventListener('pointerup', los);
  });

  // ─── Vorschauleiste ───
  const seiten = MODULE.map(([k, n]) => `<a href="${k}.html"${k === modul ? ' aria-current="page"' : ''}>${n}</a>`).join('')
    + '<a href="lernen.html">Player</a>';
  const extra = body.dataset.vorschau ? `<span class="grp">${body.dataset.vorschau}</span>` : '';
  const schalter = Object.entries(EIN).map(([k, ws]) => `<span class="grp"><i>${{ modus: 'Modus', hg: 'Hintergrund', karten: 'Karten' }[k]}</i>${ws.map(([w, n]) => `<button data-ein="${k}" data-wert="${w}">${n}</button>`).join('')}</span>`).join('');
  body.insertAdjacentHTML('beforeend', `<div class="vorschau"><b data-vorschau-zu title="Ein-/ausklappen">C+Akzente ◂</b>${PLAYER ? '' : `<span class="grp">${seiten}</span>`}${extra}
    ${schalter}<a href="../../vergleich.html">Vergleich</a></div>`);
  wendeAn();
  if (window.self !== window.top) document.querySelector('.vorschau').hidden = true;
  if (window.innerWidth < 700) { const v = document.querySelector('.vorschau'); v.classList.add('zu'); v.querySelector('b').textContent = 'C+Akzente ▸'; }

  // ─── Im Player (Lernformat): kein eigener Rahmen, Werkzeuge kommen vom Player ───
  const IM_PLAYER = q.has('im-player');
  if (IM_PLAYER) {
    body.classList.add('im-player');
    document.querySelectorAll('.kopf, .register, .rail, .vorschau').forEach((el) => el.remove());
  }
  window.addEventListener('message', (e) => {
    if (e.data && 'werkzeug' in e.data) oeffne(e.data.werkzeug);
    if (e.data && e.data.einstellungen) wendeAn();
  });

  // ─── Klicks ───
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-modus]')) {
      const ms = EIN.modus.map((x) => x[0]);
      setze('modus', ms[(ms.indexOf(hole('modus')) + 1) % ms.length]);
    }
    const ein = e.target.closest('[data-ein]');
    if (ein) setze(ein.dataset.ein, ein.dataset.wert);
    const mb = e.target.closest('[data-menue]');
    const menu = document.querySelector('.wahl-menue');
    if (menu) { if (mb) { menu.hidden = !menu.hidden; } else if (!e.target.closest('.wahl-menue')) { menu.hidden = true; } }
    const w = e.target.closest('[data-werkzeug]');
    if (w && !PLAYER) { const an = w.getAttribute('aria-pressed') === 'true'; oeffne(an ? null : w.dataset.werkzeug); }
    if (e.target.closest('[data-zu]')) oeffne(null);
    const v = e.target.closest('.verdeckt:not(.auf)');
    if (v) { v.classList.add('auf'); }
    if (e.target.closest('a[href="#"]')) e.preventDefault();
    const vz = e.target.closest('[data-vorschau-zu]');
    if (vz) { const v = vz.parentElement; v.classList.toggle('zu'); vz.textContent = 'C+Akzente ' + (v.classList.contains('zu') ? '▸' : '◂'); }
  });

  // ─── Hilfen für die Seiten ───
  window.MC = {
    formeln(el) {
      if (window.renderMathInElement) {
        renderMathInElement(el || body, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
      }
    },
    // Felder prüfen: <span class="feld"><input data-loesung="1"></span>; Hinweise .hinweis[data-fuer=zeilen-id]
    pruefe(bereich) {
      let alle = true;
      bereich.querySelectorAll('.feld input[data-loesung]').forEach((i) => {
        const ok = i.value.trim().replace(',', '.') === i.dataset.loesung;
        const f = i.closest('.feld');
        f.classList.remove('richtig', 'falsch', 'loesung');
        void f.offsetWidth; // Animation neu starten
        f.classList.add(ok ? 'richtig' : 'falsch');
        if (!ok) alle = false;
      });
      bereich.querySelectorAll('.zeile').forEach((z) => {
        const h = z.querySelector('.hinweis');
        if (h) h.hidden = !z.querySelector('.feld.falsch');
      });
      return alle;
    },
    loesung(bereich) {
      bereich.querySelectorAll('.feld input[data-loesung]').forEach((i) => {
        i.value = i.dataset.loesung.replace('.', ',');
        i.closest('.feld').classList.remove('falsch', 'richtig');
        i.closest('.feld').classList.add('loesung');
        i.disabled = true;
      });
      bereich.querySelectorAll('.hinweis').forEach((h) => { h.hidden = true; });
    },
    // Modul meldet „fertig“ an das Format (nur im Player wirksam)
    fertig(wert) { if (window.parent !== window) window.parent.postMessage({ fertig: body.dataset.modul, wert }, '*'); },
    fortschritt(anteil) { if (window.parent !== window) window.parent.postMessage({ fortschritt: body.dataset.modul, anteil }, '*'); },
    // Für den Player: Modus weiterschalten (gilt über localStorage auch im Modul)
    naechsterModus() { const ms = EIN.modus.map((x) => x[0]); setze('modus', ms[(ms.indexOf(hole('modus')) + 1) % ms.length]); },
    zuruecksetzen(bereich) {
      bereich.querySelectorAll('.feld').forEach((f) => f.classList.remove('richtig', 'falsch', 'loesung'));
      bereich.querySelectorAll('.feld input').forEach((i) => { i.disabled = false; });
      bereich.querySelectorAll('.hinweis').forEach((h) => { h.hidden = true; });
    },
  };

  window.addEventListener('load', () => {
    MC.formeln();
    if (body.dataset.beiblatt) oeffne(body.dataset.beiblatt);
  });
})();
