'use strict';
/* Gemeinsame Oberfläche der Planspiel-Kapitel. Aufruf Kapitel.starte({ … }), alle Angaben stehen in README.md. Braucht kern.js, leute.js und kapitel.css,
   in einem Planspiel dazu spiel.js. Kapitel.S ist der Stand der laufenden Partie, auf der Auswahl null. */
window.MathJax = { tex: { inlineMath: [['$', '$']] }, options: { enableMenu: false } };
const Kapitel = (() => {
  const { NB, zahl, STUFEN, GROSS, liste } = Kern, Q = new URLSearchParams(location.search), RUHIG = matchMedia('(prefers-reduced-motion: reduce)').matches, FAST = Q.has('fast') || RUHIG;
  document.body.insertAdjacentHTML('afterbegin', '<div class="narrow">Das Spiel ist für einen breiten Bildschirm gebaut (Laptop, Tablet quer).</div><canvas id="kulisse" aria-hidden="true"></canvas><div id="app"></div>');
  const el = id => document.getElementById(id), app = el('app'), esc = x => String(x == null ? '' : x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let k = null, S = null, ABLAUF = [], raf = 0, letzter = '';

  /* ================= Speicher: je Kapitel ein Schlüssel im Browser mit dem letzten Fall. Ergebnisse führt das Planspiel (k.spiel, spiel.js);
     ein Prototyp ohne Planspiel hat dieselben vier Angaben für sich allein, das beste Ergebnis je Auswahl steht dann im selben Schlüssel. ================= */
  const lies = () => { try { return JSON.parse(localStorage.getItem(k.schluessel)) || {}; } catch (e) { return {}; } }, merke = d => { try { localStorage.setItem(k.schluessel, JSON.stringify(d)); } catch (e) { /* ohne Speicher gilt der Stand bis zum Neuladen */ } };
  const ALLEIN = {
    sockel: () => k.guthaben, je: () => lies().best || {}, weiter: () => null,
    melde: l => { const d = lies(), b = d.best || {}; merke({ ...d, best: { ...b, [l.wahl]: b[l.wahl] == null ? l.punkte : Math.max(b[l.wahl], l.punkte) } }); },
  };
  /* bestes Ergebnis des Kapitels über die ganze Auswahl, null vor dem ersten Abschluss */
  const bestes = () => { const L = Object.values(k.spiel.je()); return L.length ? Math.max(...L) : null; };

  /* ================= Helfer, auch für das Kapitel ================= */
  const farben = () => { const c = getComputedStyle(document.documentElement); return Object.fromEntries(['gain', 'loss', 'akzent', 'dim', 'text'].map(n => [n, c.getPropertyValue('--' + n).trim()])); };
  const wirr = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };   /* feste Zufallszahl zu i, für Sterne und Fenster */
  const anteil = (u, a, b) => Math.max(0, Math.min(1, (u - a) / (b - a)));   /* wie weit u zwischen a und b ist, 0 bis 1 */
  const set = (id, t, cl) => { const e = el(id); e.textContent = t; e.className = cl || ''; };
  function fit(c) { const r = devicePixelRatio || 1; c.width = c.clientWidth * r; c.height = c.clientHeight * r; const x = c.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); return x; }
  const { pkt } = Kern;
  /* einer nach dem anderen, sonst setzen zwei Aufträge dieselbe Formel doppelt. Deshalb unten auch tex-chtml: tex-mml-chtml liest seine fertigen Formeln noch einmal ein. */
  const satz = e => { if (window.MathJax && MathJax.typesetPromise) MathJax.startup.promise = MathJax.startup.promise.then(() => MathJax.typesetPromise([e])).catch(() => {}); };
  /* MathJax bricht Formeln im Fließtext nicht um. Lange werden deshalb vor = und ≈ geteilt, sehr lange auch vor +; Klammern bleiben zusammen. Ein Satzzeichen bleibt an der Formel. */
  const umbrechbar = html => html.replace(/\$([^$]+)\$([.,;:]?)/g, (_, f, zeichen) => {
    const T = ['']; let tiefe = 0;
    if (f.length < 24) T[0] = f; else for (const s of f.match(/\\(?:[a-zA-Z]+|.)|./g)) {
      if (/^([({]|\\begin)$/.test(s)) tiefe++; if (/^([)}]|\\end)$/.test(s)) tiefe--; const lang = T[T.length - 1].length;
      if (!tiefe && lang && /^(=|\\approx)$/.test(s)) T.push(s); else if (!tiefe && lang > 45 && s === '+') T.push('{}+'); else T[T.length - 1] += s;
    }
    const ende = T.pop(); return T.map(x => `$${x}$ `).join('') + (zeichen ? `<span style="white-space:nowrap">$${ende}$${zeichen}</span>` : `$${ende}$`); });
  /* was: Nummer der Frage oder Kennung der Entscheidung */
  const akt = () => ABLAUF[S.nr], ab = was => S.nr >= ABLAUF.findIndex(a => a.was === was), geloest = i => S.log.some(l => l.was === S.F[i]);
  const frageJetzt = () => akt().typ === 'frage' ? S.F[akt().was] : null;

  /* ================= Leute (leute.js): Der Ausdruck folgt der Antwort und verrät nichts, bevor geantwortet ist. ================= */
  /* Name über der Sprechblase; nenne(wer, s) im Kapitel macht ihn von der Partie abhängig („Henks Beraterin“) */
  const nenne = wer => k.nenne && S && S.s && k.nenne(wer, S.s) || k.logik.LEUTE[wer];
  const rede = (wer, text, laune) => `<div class="person frisch"><div>${Leute.kopf(k.leute[wer], nenne(wer), laune)}${pfeile()}</div><div class="rede"><b class="wer">${nenne(wer)}</b>${text}</div></div>`;

  /* ================= Kulisse ================= */
  const kul = el('kulisse'), kx = kul.getContext('2d'); let KW = 0, KH = 0, kLetzt = 0, malt = null, kLeer = true;
  /* Mit der Klasse lang (Startseite) ist die Kulisse so hoch wie die Seite */
  const khoch = () => kul.classList.contains('lang') ? kul.clientHeight : innerHeight, maleKulisse = ms => { if (khoch() !== KH) return passe(); const r = devicePixelRatio || 1; kx.setTransform(r, 0, 0, r, 0, 0); malt(kx, KW, KH, ms / 1000); kLeer = false; };
  /* Lange Startseite: Muss der Streifen von y0 bis y1 neu gezeichnet werden? Außerhalb des Bildschirms bleibt das letzte Bild stehen. */
  const sichtbar = (y0, y1) => kLeer || (y1 > scrollY - 150 && y0 < scrollY + innerHeight + 150);
  function passe() { const r = devicePixelRatio || 1; KW = innerWidth; KH = khoch(); kul.width = KW * r; kul.height = KH * r; kLeer = true; maleKulisse(performance.now()); if (S && S.zeichne) S.zeichne(); }
  /* Der Browser kann den Grafikspeicher jederzeit verwerfen: Dann sind alle Zeichenflächen leer und ihr Maßstab weg. Danach alles neu zeichnen, ohne Eingaben zu verlieren. */
  let stehend = null, frist = 0;
  document.addEventListener('contextrestored', () => { clearTimeout(frist); frist = setTimeout(() => { if (!malt) return; passe(); if (stehend) stehend(); else if (k && (!S || S.fertig)) render(); }, 250); }, true);
  /* Hintergrund setzen und bewegen, auch für die Startseite des Spiels; bilder() zeichnet dort die stehenden Bilder neu */
  function kulisse(male, bilder = null) {
    const erste = !malt; malt = male; stehend = bilder; passe(); if (!erste) return;
    addEventListener('resize', passe); if (!RUHIG) requestAnimationFrame(function weiter(now) { if (now - kLetzt > 50) { kLetzt = now; maleKulisse(now); } requestAnimationFrame(weiter); });
  }

  /* ================= Gerüst ================= */
  const summe = () => S.log.reduce((a, l) => a + l.punkte, 0), stand = () => k.spiel.sockel() + summe();
  function render() {
    cancelAnimationFrame(raf); raf = 0; const key = S ? S.nr + '' : 'home'; app.classList.toggle('neu', key !== letzter); if (key !== letzter) scrollTo(0, 0); letzter = key;
    if (S) S.maus = S.zeichne = null;
    if (S && S.blick != null) rueckblick(); else ({ home, frage, entscheidung, lauf, bilanz })[S ? akt().typ : 'home'](); satz(app);
  }
  function topbar() {
    const { typ } = akt(), t = k.texte, punkte = ABLAUF.map((a, i) => { if (a.typ !== 'frage' && a.typ !== 'entscheidung') return ''; const l = S.log.find(v => v.nr === i); return `<i class="${a.typ === 'frage' ? '' : 'e'} ${l ? l.wie : ''} ${i === S.nr || (typ === 'lauf' && i === S.nr - 1) ? 'jetzt' : ''}"></i>`; }).join('');
    return `<div class="top"><span class="brand">${t.marke}</span><span class="schritte" title="Fragen und Entscheidungen">${punkte}</span><span class="dim small">${t.kapitel} · ${typ === 'bilanz' ? 'Bilanz' : t.teil(S.s)}</span><span class="sp"></span>${punktestand()}<button class="quit" data-act="ende" title="Beenden" aria-label="Beenden">✕</button></div>`;
  }
  /* Erster Durchgang: Er zählt auf jeden Fall, also gleich der Stand im Spiel. Danach zählt nur ein besseres Ergebnis, also der Durchgang neben dem bisher besten. */
  function punktestand() {
    const erster = S.bisher == null, v = erster ? stand() : summe();
    return `<span class="punkte ${v < 0 ? 'minus' : ''}">${erster ? 'Punkte' : `Bisher bestes Ergebnis ${pkt(S.bisher)} · dieser Durchgang`} <b>${erster ? zahl(v, 0) : pkt(v)}</b></span>`;
  }
  function buche(eintrag) {
    S.log.push({ nr: S.nr, ...eintrag });
    if (!RUHIG && eintrag.punkte && !S.still) { const d = document.createElement('div'); d.className = 'plus ' + (eintrag.punkte > 0 ? 'gain' : 'loss'); d.textContent = pkt(eintrag.punkte); document.body.append(d); setTimeout(() => d.remove(), 1300); }
  }
  function buero(mitte) { app.innerHTML = topbar() + `<div class="buero"><div class="stack">${k.links(S.s)}</div><div class="panel mitte">${mitte}</div><div class="stack">${k.rechts(S.s)}</div></div>`; S.zeichne = k.male; k.male(); rechner(); }
  /* Liste aus { t, wichtig }, die jüngste Zeile oben */
  const notizblock = L => `<h3>Dein Notizblock</h3>${L.length ? `<ul class="notiz">${L.slice().reverse().map(n => `<li class="${n.wichtig ? 'wichtig' : ''}">${n.t}</li>`).join('')}</ul>` : '<p class="small dim" style="margin-top:6px">Hier sammelt sich, was du herausfindest.</p>'}`;

  /* ================= Rechner: Felder mit id r-…, ihr Text bleibt in S.r ================= */
  const feld = n => S.r[n] || '', rechenfeld = (n, attr) => `<input type="text" id="r-${n}" value="${esc(feld(n))}" autocomplete="off" ${attr}>`;
  const kurz = v => { const t = zahl(v, Math.abs(v) >= 1000 ? 2 : 4); return t.includes(',') ? t.replace(/0+$/, '').replace(/,$/, '') : t; };
  /* Taschenrechner. „=“ oder Enter merkt das Ergebnis; die letzten drei stehen als Knöpfe darunter und heißen wie ihre Rechnung.
     o.antwort: Knopf „→ Antwort“, der das Ergebnis gerundet ins Antwortfeld setzt; o.zeile: Ergebnis neben statt unter dem Feld; o.x: Feld für x, sobald die Rechnung ein x enthält */
  /* der Platzhalter heißt x, mit der Angabe variable des Kapitels anders (t) */
  const vari = () => k.variable || 'x', hatX = t => t.toLowerCase().includes(vari()), rechne = (t, x) => Kern.rechne(t, x, vari());
  const taschenrechner = (platz, o = {}) => { const oben = rechenfeld('t', `aria-label="Rechnung" placeholder="${platz}"`) + '<button class="btn ghost klein" data-act="merke" title="Ausrechnen und Ergebnis merken (Enter)" aria-label="Ausrechnen und merken">=</button>', aus = '<div class="aus" id="aus-t"></div>';
    return `${o.antwort ? '<button class="btn ghost uebern" id="uebern" data-act="uebernimm" style="display:none"></button>' : ''}<div class="tr">${oben}${o.zeile ? aus : ''}</div>${o.zeile ? '' : `<div class="tr zwei">${o.x ? `<label class="small" id="r-fuer">für ${vari()} = ${rechenfeld('x', '')}</label>` : ''}${aus}</div>`}<div class="werte" id="merk"></div>`; };
  /* Zahl zum Anklicken: Sie landet im zuletzt benutzten Feld, im Rechner ungerundet */
  const wertknopf = (name, v) => `<button class="wert" data-act="wert" data-v="${v}" title="${esc(name)}: in das zuletzt benutzte Feld einsetzen"><small>${esc(name)}</small>${kurz(v)}</button>`;
  const alsText = (v, n) => { const t = v.toFixed(n).replace('.', ','); return t.includes(',') ? t.replace(/0+$/, '').replace(/,$/, '') : t; }, imTerm = v => v < 0 ? `(${alsText(v, 10)})` : alsText(v, 10);
  const maleMerk = () => { const e = el('merk'); if (e) e.innerHTML = S.merk.map(m => wertknopf(m.bloss ? 'Zahl' : m.name, m.v)).join('') || '<span class="small dim">„=“ merkt Ergebnis oder Zahl.</span>'; };
  const setzeFeld = (f, t, stelle = t.length) => { f.value = t; f.dispatchEvent(new Event('input', { bubbles: true })); f.focus(); f.setSelectionRange(stelle, stelle); };
  /* fn { text, name }: der zuletzt übernommene Term, damit das Ergebnis K(520) heißt */
  function merkeErgebnis() {
    const t = feld('t').trim(), mitX = hatX(t), x = el('r-x') ? Kern.parse(feld('x')) : null, v = rechne(t, x); if (mitX && x == null && el('r-x')) return el('r-x').focus(); if (v == null) return;
    const name = S.fn && S.fn.text === t ? `${S.fn.name}(${zahl(x, Number.isInteger(x) ? 0 : 2)})` : mitX ? t.replace(new RegExp(vari(), 'gi'), `(${kurz(x)})`) : t;
    /* eine Zahl ohne Rechnung wird auch gemerkt, aber nicht doppelt, wenn sie schon als Ergebnis dasteht */
    const bloss = /^\(?-?[\d.,\s\u00a0]+\)?$/.test(t); if (!bloss || !S.merk.some(m => kurz(m.v) === kurz(v))) { S.merk = S.merk.filter(m => m.name !== name).concat({ name, v, bloss }).slice(-3); maleMerk(); }
    /* wie am Taschenrechner: Ein Rechenzeichen rechnet mit dem Ergebnis weiter, eine Ziffer beginnt neu */
    const f = el('r-t'); f.focus(); f.select(); S.frisch = v;
  }
  function setzeWert(b) {
    const v = +b.dataset.v, z = el(S.letzt), eigen = b.closest('.werk'), f = z && !(eigen && eigen.contains(z)) ? z : el('r-t'); if (!f) return;   /* nie in das Werkzeug, das es gerade berechnet hat */
    if (!/^r-/.test(f.id)) return setzeFeld(f, alsText(v, 2)); if (f.id === 'r-x') return setzeFeld(f, alsText(v, 10));
    const a = f.selectionStart, t = imTerm(v); setzeFeld(f, f.value.slice(0, a) + t + f.value.slice(f.selectionEnd), a + t.length);
  }
  /* Antwortfeld für „→ Antwort“: das zuletzt gewählte, wenn es leer ist, sonst das erste leere */
  function antwortfeld() { const L = [...app.querySelectorAll('[id^=ein-]')], leer = L.filter(f => !f.value.trim()), z = L.find(f => f.id === S.einZiel); return leer.includes(z) ? z : leer[0] || z || L[0]; }
  function maleUebern(v = rechne(feld('t'), el('r-x') ? Kern.parse(feld('x')) : null)) {
    const b = el('uebern'), f = b && antwortfeld(); if (!b) return; b.style.display = v == null || !f ? 'none' : ''; if (v == null || !f) return;
    const l = app.querySelectorAll('[id^=ein-]').length > 1 && app.querySelector(`label[for=${f.id}]`), n = l ? l.textContent : 'Antwort'; b.dataset.v = v; b.textContent = '→ ' + n; b.title = `Ergebnis übernehmen: ${n}`;
  }
  const uebernimm = b => { const v = +b.dataset.v, f = antwortfeld(); if (f) setzeFeld(f, alsText(v, Math.abs(v) >= 100 ? 2 : 4)); };
  function rechner() {
    const a = el('aus-t'), fx = el('r-fuer'), t = feld('t'), mitX = hatX(t); if (!a) return; if (fx) fx.style.display = mitX ? '' : 'none';
    const x = fx ? Kern.parse(feld('x')) : null, v = rechne(t, x); a.textContent = !t.trim() ? '' : v != null ? '= ' + kurz(v) : fx && mitX && x == null ? `Welchen Wert hat ${vari()}?` : 'unvollständig';
    maleMerk(); maleUebern(v); if (k.rechner) k.rechner();
  }

  /* ================= Auswahl ================= */
  function home() {
    const b = k.spiel.je(), hoch = bestes(), sockel = k.spiel.sockel(), t = k.texte;
    app.innerHTML = `<div class="hero">${k.spiel.zurueck || ''}<div class="sub">${t.start.ueber}</div><h1>${t.start.titel}</h1><p>${t.start.text}</p></div>
      <div class="modelle">${k.auswahl.map(m => `<button class="modell" data-act="start" data-k="${m.key}"><canvas data-bild="${m.key}"></canvas><h2>${m.name}</h2><p class="hell">${m.unter}</p><p style="margin-top:6px">${m.text}</p>${b[m.key] != null ? `<span class="best">Bestes Ergebnis: ${pkt(b[m.key])} Punkte</span>` : ''}</button>`).join('')}</div>
      <p class="dim" style="margin-top:18px">${hoch != null ? `Dein Stand: <b class="hell">${zahl(sockel + hoch, 0)} Punkte</b>. Von diesem Kapitel zählt dein bestes Ergebnis, bisher ${pkt(hoch)}. ` : sockel === k.guthaben ? `Du startest mit ${zahl(sockel)} Punkten. ` : `Dein Stand: <b class="hell">${zahl(sockel, 0)} Punkte</b>. `}${t.start.hilfe || 'Rechner sind eingebaut, ein Zettel hilft.'} Jede Partie bringt neue Zahlen.</p>`;
    app.querySelectorAll('[data-bild]').forEach(c => k.bild(fit(c), c.clientWidth, c.clientHeight, k.auswahl.find(m => m.key === c.dataset.bild)));
  }
  function start(key, seed, wunsch = {}) {
    const d = lies(), s = k.logik.partie(key, seed || Math.floor(Math.random() * 2e9) + 1, wunsch, d.letzte || ''), eigen = k.neu ? k.neu(s) : {};
    merke({ ...d, letzte: Object.keys(k.logik.FAELLE).map(n => s[n]).join() });
    S = { s, key, bisher: bestes(), F: k.logik.fragen(s), nr: 0, log: [], ein: [], tipp: false, fehler: '', falsch: '', notiz: [], gelesen: [], versuche: {}, blick: null, e: {}, offen: null, r: {}, merk: [], fn: null, frisch: null, letzt: '', wahl: [], maus: null, zeichne: null, ...eigen };
  }

  /* ================= Fragen ================= */
  const einheit = q => q.feld != null ? q.feld : q.einheit;
  const wertText = q => q.antippen ? `{${liste(q.soll).join('; ')}}` : k.wertText ? k.wertText(q) : q.felder ? Kern.und(q.soll.map((x, i) => `${zahl(x)} ${q.felder[i]}`)) : zahl(liste(q.soll)[0]) + (einheit(q) ? NB + einheit(q) : '');
  const eingabe = (felder, eh) => !felder ? `<input type="text" class="gross" id="ein-0" aria-label="Deine Antwort" value="${esc(S.ein[0])}" autocomplete="off"><span class="hell">${eh}</span>`
    : `<div class="felder">${felder.map((n, i) => `<div><label for="ein-${i}">${n}</label><span class="f"><input type="text" class="gross" id="ein-${i}" value="${esc(S.ein[i])}" autocomplete="off">${eh ? `<span class="hell">${eh}</span>` : ''}</span></div>`).join('')}</div>`;
  /* Antwort durch Antippen (q.antippen): Das Kapitel zeichnet links Kacheln mit kachel(nummer, inhalt, vorlesetext). Anklickbar sind sie nur, solange so eine Frage offen ist; die Auswahl liegt in S.wahl. */
  const tippbar = () => { const q = frageJetzt(); return !!q && !!q.antippen && !S.log.some(v => v.nr === S.nr) && !!el('wahl'); };
  const kachel = (n, inhalt, name, klasse = '') => `<button class="kachel ${klasse}" data-act="tippe" data-n="${n}" aria-label="${esc(name)}">${inhalt}</button>`;
  function maleWahl() {
    const an = tippbar(), q = frageJetzt(), zeig = !!q && !!q.antippen; app.querySelectorAll('.kachel').forEach(b => { const da = zeig && S.wahl.includes(+b.dataset.n); b.disabled = !an; b.classList.toggle('gewaehlt', da); if (zeig) b.setAttribute('aria-pressed', da); });
    if (an) el('wahl').textContent = S.wahl.length ? [...S.wahl].sort((a, b) => a - b).join('; ') : 'noch nichts angetippt';
  }
  function tippe(b) { if (!tippbar()) return; const n = +b.dataset.n; S.wahl = S.wahl.includes(n) ? S.wahl.filter(x => x !== n) : [...S.wahl, n]; el('meldung').textContent = ''; maleWahl(); }
  /* Eine neue Lage kommt vor der Frage oder Entscheidung auf einem eigenen Bild: In der Mitte spricht immer nur eine Person. Danach steht sie links. */
  function meldung() {
    const { was } = akt(), m = !S.gelesen.includes(was) && k.meldung(was, S.s); if (!m) return false;
    buero(`${rede(...m)}<div class="antwort"><button class="btn" data-act="gelesen" id="weiter">Verstanden</button></div>`); el('weiter').focus({ preventScroll: true }); return true;
  }
  /* Blättern (blaettern: true im Kapitel): Pfeile unter dem Bild der Person führen zu den früheren Karten der Mitte und zurück, nur zum Ansehen.
     Eine Phase reicht von Bericht zu Bericht, weiter zurück geht es nicht. S.blick ist die angesehene Karte, null die aktuelle; die Seitenspalten bleiben auf dem heutigen Stand. */
  function karten() {
    let a = S.nr; while (a && ABLAUF[a - 1].typ !== 'lauf') a--;
    return ABLAUF.slice(a, S.nr + 1).flatMap(({ was }, d) => { const nr = a + d, m = k.meldung(was, S.s); return [...m ? [{ nr, m }] : [], ...!m || nr < S.nr || S.gelesen.includes(was) ? [{ nr }] : []]; });
  }
  const sprecher = ({ nr, m }) => nenne(m ? m[0] : ABLAUF[nr].typ === 'frage' ? S.F[ABLAUF[nr].was].wer : ABLAUF[nr].e.stelle(S.s).rede[0]);
  function pfeile() {
    if (!k.blaettern) return ''; const L = karten(), i = S.blick == null ? L.length - 1 : S.blick; if (L.length < 2) return '';
    const knopf = (z, zeichen, wort) => `<button data-act="blaettere" data-z="${z}"${L[z] ? ` aria-label="${wort}: ${sprecher(L[z])}" title="${wort}: ${sprecher(L[z])}"` : ' style="visibility:hidden" tabindex="-1" aria-hidden="true"'}>${zeichen}</button>`;
    return `<div class="blaettern">${knopf(i - 1, '←', 'Karte davor')}${knopf(i + 1, '→', 'Karte danach')}</div>`;
  }
  function rueckblick() {
    const { nr, m } = karten()[S.blick], q = m ? null : S.F[ABLAUF[nr].was], l = q && S.log.find(v => v.nr === nr), V = (S.versuche[nr] || []).slice(-3), kauf = l && l.wie === 'kauf';
    buero(`${m ? rede(...m) : rede(q.wer, q.frage)}${m ? '' : `<div class="antwort breit">${V.length ? `<p class="hell">${V.length > 1 ? 'Deine falschen Versuche' : 'Dein falscher Versuch'}: ${V.join('; ')}</p>` : ''}
      <div class="kasten ${kauf ? '' : 'richtig'}"><b class="t">${kauf ? `Lösung der ${k.texte.kauf.wer}` : 'Richtig'} · ${pkt(l.punkte)} Punkte</b><b>${wertText(q)}</b><details style="margin-top:4px"><summary>Rechenweg ansehen</summary>${umbrechbar(q.weg)}</details></div></div>`}`);
  }
  function blaettere(b) {
    const z = +b.dataset.z, vor = z > (S.blick == null ? Infinity : S.blick); S.blick = z >= karten().length - 1 ? null : z; render(); if (S.blick == null) return;
    const P = [...app.querySelectorAll('.blaettern button')], f = P[vor ? 1 : 0]; (f.style.visibility ? P[vor ? 0 : 1] : f).focus({ preventScroll: true });
  }
  function frage() {
    if (meldung()) return;
    const q = frageJetzt(), { tipp: T, kauf: B } = k.texte, l = S.log.find(v => v.nr === S.nr), wert = S.tipp ? q.wert / 2 : q.wert;
    const tipp = S.tipp && !(l && l.wie === 'kauf') ? `<div class="kasten"><b class="t">${T.von}</b>${q.tipp}</div>` : '', wtr = '<div class="row" style="margin-top:14px"><button class="btn" data-act="weiter" id="weiter">Weiter</button></div>';
    let unten;
    if (l) unten = l.wie === 'kauf' ? `<div class="kasten"><b class="t">Die ${B.wer} · ${pkt(l.punkte)} Punkte</b><p>${umbrechbar(q.weg)}</p><p style="margin-top:6px">Antwort: <b>${wertText(q)}</b></p></div>${wtr}`
      : `<div class="kasten richtig"><b class="t">Stimmt · ${pkt(l.punkte)} Punkte</b><b>${wertText(q)}</b><details style="margin-top:4px"><summary>Rechenweg ansehen</summary>${umbrechbar(q.weg)}</details></div>${wtr}`;
    else unten = `<div class="row"${q.felder ? ' style="align-items:end"' : ''}>${q.antippen ? '<span class="wahl" id="wahl" role="status"></span>' : eingabe(q.felder, q.felder ? '' : einheit(q))}<button class="btn" data-act="antwort">Antworten</button><span class="gain small"${q.felder ? ' style="padding-bottom:10px"' : ''}>+${wert}</span></div>
      ${q.hinweis ? `<p class="small dim" style="margin-top:4px">${q.hinweis}</p>` : ''}<p class="meldung" id="meldung" role="status"></p>
      ${S.fehler ? `<div class="kasten falsch" role="status"><b class="t">${esc(S.falsch)}</b>${S.fehler}</div>` : ''}${tipp}
      <div class="row" style="margin-top:14px">${S.tipp ? `<button class="btn ghost" data-act="kauf">${B.wer} beauftragen <span class="loss">−${q.wert}</span></button><span class="small dim">Sie liefert Lösung und Rechenweg.</span>` : `<button class="btn ghost" data-act="tipp">${T.knopf}</button><span class="small dim">Ein Tipp. Danach gibt es noch +${q.wert / 2}.</span>`}</div>`;
    buero(`${rede(q.wer, q.frage, l ? l.wie === 'kauf' ? 'neutral' : 'erfreut' : S.fehler ? 'besorgt' : 'neutral')}<div class="antwort ${q.felder || l ? 'breit' : ''}">${unten}</div>`);
    maleWahl(); (el(l ? 'weiter' : 'ein-0') || app.querySelector('[data-act=antwort]')).focus({ preventScroll: true }); S.letzt = '';
  }
  /* n Felder lesen. Ein leeres Feld oder ein Hinweis von pruefe (Text oder '') zählt nicht als Versuch. */
  function liesEingabe(n, pruefe, leer) {
    const v = Array.from({ length: n }, (_, i) => Kern.parse(S.ein[i])), m = v.some(x => x == null) ? leer || (n > 1 ? 'Fülle alle Felder mit einer Zahl.' : 'Trage eine Zahl ein.') : pruefe ? pruefe(v) : '';
    if (m) { el('meldung').textContent = m; return null; } return v;
  }
  function antworte() {
    const q = frageJetzt(); if (q.antippen && !S.wahl.length) { el('meldung').textContent = `Tippe links die ${q.dinge[1]} an, die passen.`; return; }
    const v = q.antippen ? [...S.wahl] : liesEingabe(liste(q.soll).length, k.pruefeAntwort && (w => k.pruefeAntwort(q, w))); if (!v) return;
    if (Kern.stimmt(q, v)) return loese(q, S.tipp ? 'tipp' : 'allein');
    (S.versuche[S.nr] = S.versuche[S.nr] || []).push(q.antippen ? `{${v.join('; ')}}` : q.felder ? q.felder.map((f, i) => `${f} ${kurz(v[i])}`).join(', ') : kurz(v[0]) + (einheit(q) ? NB + einheit(q) : ''));
    S.falsch = v.length > 1 || q.antippen ? 'Noch nicht richtig' : `${S.ein[0].trim()} stimmt nicht`; S.fehler = k.logik.rueckmeldung(q, v); S.tipp = true; if (v.length < 2) S.ein = []; render();
  }
  function bucheFrage(q, wie) { buche({ wie, punkte: Kern.punkteFrage(q.wert, wie), was: q, art: 'frage' }); S.notiz.push(q); }
  function loese(q, wie) { if (q.antippen) S.wahl = [...liste(q.soll)]; bucheFrage(q, wie); render(); }
  function naechster() { S.nr++; S.ein = []; S.wahl = []; S.tipp = false; S.fehler = ''; }

  /* ================= Entscheidungen, Läufe, Bericht ================= */
  function entscheidung() {
    if (meldung()) return;
    const o = akt().e.stelle(S.s);
    buero(`${rede(...o.rede)}<div style="margin-top:20px"><p class="auftrag">${o.auftrag}</p><p style="margin:9px 0 14px 16px">${o.ziel}</p>
      <div class="row" style="margin-left:16px${o.felder ? ';align-items:end' : ''}">${eingabe(o.felder, o.einheit)}<button class="btn" data-act="los">${o.knopf}</button></div><p class="meldung" id="meldung" role="status" style="margin-left:16px"></p>
      <p class="small dim" style="margin-left:16px">Bis zu +${STUFEN.gut} Punkte, nie Abzug. Es gilt der erste Versuch.</p></div>`);
    el('ein-0').focus({ preventScroll: true }); S.letzt = '';
  }
  function los() { const { e } = akt(), o = e.stelle(S.s), v = liesEingabe(o.felder ? o.felder.length : 1, w => e.pruefe(S.s, w), o.leer); if (!v) return; entschieden(v); naechster(); render(); }
  /* Die Punkte werden erst nach dem Lauf angezeigt (verbucht in zeigeBericht), damit er spannend bleibt */
  function entschieden(v) { const { e } = akt(), w = S.e[e.id] = e.werte(S.s, liste(v)); S.offen = { nr: S.nr, art: e.id, wie: w.stufe, punkte: STUFEN[w.stufe], text: e.text(S.s, w) }; }
  function lauf() {
    const { e } = akt(), w = S.e[e.id], L = e.lauf(S.s, w); let u = FAST || S.log.some(l => l.art === e.id) ? 1 : 0, t0 = 0;
    app.innerHTML = topbar() + `<div class="stack">${L.zaehler ? `<div class="zaehler">${L.zaehler.map((x, i) => `<div><span class="small dim">${x}</span><b id="z${i + 1}"></b></div>`).join('')}</div>` : ''}<div class="panel"><canvas id="lauf" style="height:${L.hoehe}px"></canvas></div><div class="panel" id="bericht"><p class="dim">${L.warten}</p></div></div>`;
    const c = el('lauf'), zeichne = S.zeichne = () => L.male(u, fit(c), c.clientWidth, c.clientHeight), ende = () => { raf = 0; u = 1; zeichne(); zeigeBericht(L, w.stufe); };
    if (u) return ende();
    zeichne(); raf = requestAnimationFrame(function tick(now) { if (!t0) t0 = now; u = Math.min(1, (now - t0) / 1000 / L.dauer); if (u >= 1) return ende(); zeichne(); raf = requestAnimationFrame(tick); });
  }
  const WORT = { gut: 'Sehr gut', brauchbar: 'Brauchbar', daneben: 'Daneben' };
  /* drei Spalten: Entscheidung, Szenario, Mathematik. Die Tabelle vergleicht die Möglichkeiten; der letzte Eintrag jeder Zeile ist ihre Klasse (deine, sgut, sschlecht oder eine eigene). */
  function zeigeBericht(L, stufe) {
    if (S.offen) { const o = S.offen; S.offen = null; buche(o); app.querySelector('.top').outerHTML = topbar(); }
    const b = L.bericht, d = el('bericht');
    d.innerHTML = `<div class="row"><span class="stempel ${stufe}">${WORT[stufe]} · ${pkt(STUFEN[stufe])}</span><h2>${b.kopf}</h2><span class="sp"></span><button class="btn" data-act="weiter" id="weiter">Weiter</button></div>
      <div class="bericht"><div><h3>Deine Entscheidung</h3><p>${b.wahl}</p></div><div><h3>${L.titel}</h3><p>${b.satz}</p></div>
      <div><h3>${b.titel}</h3><table>${b.spalten ? `<tr>${b.spalten.map(x => `<th>${x}</th>`).join('')}</tr>` : ''}${b.zeilen.map(z => `<tr class="${z[z.length - 1]}">${z.slice(0, -1).map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table><p>${umbrechbar(b.rechnung)}</p></div></div>`;
    satz(d); el('weiter').focus({ preventScroll: true });
  }

  /* ================= Bilanz ================= */
  function bilanz() {
    const su = summe(), max = S.F.reduce((a, q) => a + q.wert, 0) + ABLAUF.filter(a => a.typ === 'entscheidung').length * STUFEN.gut, kauf = S.log.filter(l => l.wie === 'kauf').length, B = k.bilanz(S.s), wer = k.texte.kauf.wer, R = k.spiel;
    if (!S.fertig) { S.fertig = true; if (!S.still) R.melde({ punkte: su, max, wahl: S.key }); }
    const hoch = bestes(), naechstes = R.weiter(), heim = R.start ? `<a class="btn ${naechstes ? 'ghost' : ''}" href="${R.start}"${naechstes ? '' : ' id="weiter"'}>Zur Übersicht</a>` : '';
    const ueben = R.lernen && S.log.some(l => ['tipp', 'kauf', 'daneben'].includes(l.wie)) ? `<p class="small ueben">Ohne Spiel drumherum üben: ${R.lernen}</p>` : '', art = { allein: 'allein', tipp: 'mit Tipp', kauf: wer }, farbe = v => v > 0 ? 'gain' : v < 0 ? 'loss' : 'dim';
    app.innerHTML = topbar() + `<div class="panel frisch" style="max-width:1020px;margin:0 auto"><div class="row"><div><h3>Kapitel geschafft</h3><h2 style="font-size:28px;margin-top:3px">${B.titel}</h2></div><span class="sp"></span>${B.bild ? '<canvas id="ding" style="width:130px;height:80px"></canvas>' : ''}</div>
      <div style="display:grid;grid-template-columns:1.45fr 1fr;gap:26px;margin-top:8px"><table class="bilanz">${S.log.map(l => `<tr>${l.art === 'frage' ? `<td>${k.logik.LEUTE[l.was.wer]}: ${l.was.merke}</td>` : `<td class="hell"><b>${l.text}</b></td>`}<td class="small dim" style="white-space:nowrap">${art[l.wie] || WORT[l.wie].toLowerCase()}</td><td class="n ${farbe(l.punkte)}">${pkt(l.punkte)}</td></tr>`).join('')}<tr class="summe"><td>Kapitel</td><td></td><td class="n">${pkt(su)}</td></tr></table>
      <div class="stack"><div><p class="dim">Von ${max} möglichen Punkten</p><p id="ergebnis" class="${su < 0 ? 'loss' : ''}" style="font:800 44px/1.1 Bahnschrift,system-ui${su < 0 ? '' : ';color:var(--akzent)'}">${pkt(su)}</p><p style="margin-top:4px">Dein Stand: <b class="hell">${zahl(R.sockel() + (hoch || 0), 0)}</b>${S.still ? '. Dieser Durchgang zählt nicht, er begann an einer Sprungmarke.' : hoch > su ? `, denn es zählt dein bestes Ergebnis (${pkt(hoch)}).` : '.'}</p></div>
        ${kauf ? `<p>${kauf === 1 ? 'Eine Lösung kam' : `${kauf} Lösungen kamen`} von der ${wer}. Im nächsten Durchgang kannst du dir die Punkte zurückholen.</p>` : ''}${B.saetze.map(x => `<p>${x}</p>`).join('')}
        ${ueben}${naechstes || heim ? `<div class="row">${naechstes ? `<a class="btn" href="${naechstes.url}" id="weiter">Weiter: ${naechstes.title}</a>` : ''}${heim}</div>` : ''}
        <div class="row"><button class="btn ${heim ? 'ghost klein' : ''}" data-act="heim">${B.knopf}</button><button class="btn ghost ${heim ? 'klein' : ''}" data-act="start" data-k="${S.key}">Noch einmal: ${B.name}</button></div></div></div></div>`;
    if (B.bild) { const c = el('ding'); B.bild(fit(c), c.clientWidth, c.clientHeight); }
  }

  /* ================= Eingaben ================= */
  const wunsch = () => Object.fromEntries(Object.keys(k.logik.FAELLE).map(n => [n, Q.get(n)]));
  const AKTION = {
    start: b => { start(b.dataset.k, +Q.get('seed') || 0, wunsch()); render(); }, heim: () => { S = null; render(); },
    ende: () => { if (S.fertig || confirm('Kapitel abbrechen? Dieser Durchgang zählt dann nicht.')) { S = null; render(); } },
    gelesen: () => { S.gelesen.push(akt().was); render(); }, blaettere, antwort: antworte, tipp: () => { S.tipp = true; render(); }, kauf: () => loese(frageJetzt(), 'kauf'), los, merke: merkeErgebnis, wert: setzeWert, uebernimm, tippe, weiter: () => { naechster(); render(); },
  };
  app.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; const f = AKTION[b.dataset.act] || k.aktionen[b.dataset.act]; f(b); });
  app.addEventListener('input', e => { if (!S) return; const { id, value } = e.target; S.letzt = id; S.frisch = null; if (/^ein-/.test(id)) { S.ein[+id.slice(4)] = value; el('meldung').textContent = ''; maleUebern(); } else if (/^r-/.test(id)) { S.r[id.slice(2)] = value; rechner(); } });
  app.addEventListener('focusin', e => { if (!S || !e.target.matches('input[type=text]')) return; S.letzt = e.target.id; if (/^ein-/.test(S.letzt)) { S.einZiel = S.letzt; maleUebern(); } });
  app.addEventListener('beforeinput', e => { if (!S || S.frisch == null || e.target.id !== 'r-t' || !/^[-+*/^:·×÷−]$/.test(e.data || '')) return; const f = e.target; if (f.selectionEnd - f.selectionStart < f.value.length) return; e.preventDefault(); setzeFeld(f, imTerm(S.frisch) + e.data); });
  /* ^ ist auf deutschen Tastaturen eine tote Taste und würde das markierte Ergebnis überschreiben: vorher das Ergebnis einsetzen, das ^ kommt dahinter */
  app.addEventListener('keydown', e => { const f = e.target; if (S && S.frisch != null && f.id === 'r-t' && e.key === 'Dead' && f.selectionEnd - f.selectionStart === f.value.length) setzeFeld(f, imTerm(S.frisch)); });
  app.addEventListener('keydown', e => { if (e.key === 'Enter' && S && /^r-[tx]$/.test(e.target.id)) { e.preventDefault(); return merkeErgebnis(); } if (e.key !== 'Enter' || !S || !/^ein-/.test(e.target.id)) return; e.preventDefault(); const leer = [...app.querySelectorAll('[id^=ein-]')].find(f => !f.value.trim()); if (leer && leer !== e.target) return leer.focus(); akt().typ === 'frage' ? antworte() : los(); });
  /* Ablesen mit Maus oder Finger: S.maus ist die Stelle im Diagramm (#bild) oder im Lauf (#lauf), sonst null */
  const zeige = e => { if (!S || !S.zeichne) return; const c = e.target, da = c.id === 'bild' || c.id === 'lauf'; if (!da && S.maus == null) return; S.maus = da && e.type !== 'pointerout' ? e.clientX - c.getBoundingClientRect().left : null; if (!raf) S.zeichne(); };
  ['pointermove', 'pointerdown', 'pointerout'].forEach(t => app.addEventListener(t, zeige));

  /* ================= Start ================= */
  /* Zum Prüfen: ?seed=7&wahl=…&lage=… legt die Partie fest, #schritt=n springt hinein. Davor wird richtig geantwortet, mit &falsch gekauft und schlecht entschieden.
     &gelesen überspringt die Meldung vor dem Schritt, &fast lässt die Animation weg. */
  function springe(ziel) {
    const schlecht = Q.has('falsch'); start(Q.get('wahl') || k.auswahl[1].key, +Q.get('seed') || 7, wunsch()); S.still = true;
    while (S.nr < Math.min(ziel, ABLAUF.length - 1)) { const a = akt(); if (a.typ === 'frage') bucheFrage(frageJetzt(), schlecht ? 'kauf' : a.was === 4 ? 'tipp' : 'allein'); else if (a.typ === 'entscheidung') entschieden(a.e[schlecht ? 'schlecht' : 'beste'](S.s)); else { buche(S.offen); S.offen = null; } naechster(); }
    if (Q.has('gelesen')) S.gelesen.push(akt().was);
  }
  function starte(kapitel) {
    k = { aktionen: {}, meldung: () => null, spiel: ALLEIN, ...kapitel, texte: { ...(kapitel.spiel || {}).texte, ...kapitel.texte } }; S = null; letzter = '';
    if (k.spiel !== ALLEIN) { k.schluessel = k.spiel.schluessel; k.guthaben = k.spiel.guthaben; k.texte.start = { ueber: k.spiel.ueber, ...k.texte.start }; }
    ABLAUF = k.ablauf.flatMap(a => typeof a === 'number' ? [{ typ: 'frage', was: a }] : [{ typ: 'entscheidung', was: a.id, e: a }, { typ: 'lauf', e: a }]).concat({ typ: 'bilanz' });
    document.head.append(Object.assign(document.createElement('script'), { src: 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js', async: true }));
    const h = /schritt=(\d+)/.exec(location.hash), los = () => { if (h) springe(+h[1]); kulisse(k.kulisse); render(); };
    if (h || !k.spiel.pruefeSchloss) los(); else k.spiel.pruefeSchloss(los);
    if (k.spiel.beiAenderung) k.spiel.beiAenderung(() => { if (malt && (!S || S.fertig)) render(); });
  }

  return { starte, start, render, get S() { return S; }, get schritt() { return akt(); }, get kapitel() { return k; }, kulisse, sichtbar, app, el, esc, farben, wirr, anteil, set, fit, ab, geloest, frageJetzt, notizblock, feld, rechenfeld, taschenrechner, wertknopf, setzeWert, kachel, setzeFeld, kurz };
})();
