/* Startseite (_includes/home.html): Thema suchen, dann eine von vier Antworten zur eigenen Lage.
   Ein ganzes Thema klappt bei Verstehen, Üben und Prüfen die Liste seiner Checks auf, ein einzelner Check führt
   direkt ins Modul. Die Wahl steht in der Adresse (?thema=<lernbereich>[:<nr>]&lage=…), damit „Zurück“ sie wiederfindet.
   „Weiter“: zuletzt geöffnete Stelle, gemerkt in ui/check-stage.js. „Meine Checks“: aktive Auswahl des Kontos. */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const LERNBEREICHE = JSON.parse($('startDaten').textContent);
const deute = StartSuche(LERNBEREICHE);
const esc = t => String(t).replace(/[&<>"]/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]));
const symbol = i => `<i class="fa-solid ${i}" aria-hidden="true"></i>`;
const EINSTIEG = { video: 'Erklärvideo', warmup: 'Warm-Up: Schritt für Schritt', skript: 'Erklärung im Skript' };
const FRAGE = { verstehen: 'Was verstehst du noch nicht?', ueben: 'Was willst du üben?', pruefen: 'Was willst du prüfen?' };
const seite = $('start'), feld = $('startFeld'), box = $('startTreffer'), listbox = $('startListe'), hinweis = $('startHinweis'), bereich = $('startLage');
const breit = matchMedia('(min-width: 700px)');
let liste = [], aktiv = -1, wahl = null, lage = null, offen = null;

const ziel = (lb, check, m) => `/lernbereiche/${lb.gebiet}/${lb.slug}/${{ verstehen: check.start, ueben: 'training', pruefen: 'test' }[m]}.html#check-${check.nr}`;

/* ── Suchfeld ── */
function klappe(auf) {
  box.hidden = !auf;
  feld.setAttribute('aria-expanded', String(auf && liste.length > 0));
  if (auf && aktiv >= 0) feld.setAttribute('aria-activedescendant', `startT${aktiv}`); else feld.removeAttribute('aria-activedescendant');
}
function suche() {
  const text = feld.value.trim(), erg = deute(text);
  $('startLeeren').hidden = !feld.value;
  lage = erg.lage;
  liste = erg.liste;
  aktiv = liste.length ? 0 : -1;
  const alle = '<a href="/material.html">Alle Lernbereiche</a>';
  hinweis.hidden = liste.length > 0 && !erg.unsicher;
  hinweis.innerHTML = hinweis.hidden ? '' : liste.length ? `Dazu haben wir kein eigenes Thema. Das kommt am nächsten, sonst sieh nach, was es gibt: ${alle}`
    : erg.sucht ? `Dazu haben wir nichts gefunden. Versuch ein anderes Wort oder sieh nach, was es gibt: ${alle}`
      : `Um welches Thema geht es? Schreib es dazu oder such es dir aus: ${alle}`;
  listbox.innerHTML = liste.map((e, i) => `<div class="start-t" role="option" id="startT${i}" data-i="${i}" aria-selected="${i === 0}">${symbol(e.lb.icon)}<span><b>${esc(e.check ? e.check.name : e.lb.name)}</b><small>${e.check ? `Check ${e.check.nr} in ${esc(e.lb.name)}` : `Ganzes Thema, ${e.lb.checks.length} Checks`}</small></span></div>`).join('');
  box.scrollTop = 0;
  klappe(text.length > 1);
}
function markiere(i) {
  aktiv = (i + liste.length) % liste.length;
  [...listbox.children].forEach((t, k) => t.setAttribute('aria-selected', String(k === aktiv)));
  listbox.children[aktiv].scrollIntoView({ block: 'nearest' });
  feld.setAttribute('aria-activedescendant', `startT${aktiv}`);
}

/* ── Wahl und Lage ── */
function waehle({ lb, check }) {
  wahl = { lb, check: check || (lb.checks.length === 1 ? lb.checks[0] : null) };
  offen = !wahl.check && FRAGE[lage] ? lage : null;
  feld.value = check ? check.name : lb.name;
  $('startLeeren').hidden = false;
  klappe(false);
  feld.blur();
  zeichne();
}
function merkeAdresse() {
  const teile = wahl ? [`thema=${wahl.lb.slug}${wahl.check ? `:${wahl.check.nr}` : ''}`] : [];
  if (wahl && (offen || lage)) teile.push(`lage=${offen || lage}`);
  history.replaceState(null, '', location.pathname + (teile.length ? `?${teile.join('&')}` : ''));
}
function zeichne() {
  bereich.hidden = !wahl;
  $('startBeispiele').hidden = Boolean(wahl);
  seite.classList.toggle('ist-gewaehlt', Boolean(wahl));
  merkeAdresse();
  if (!wahl) return;
  const { lb, check } = wahl;
  const nurVideos = lb.checks.every(c => c.start === 'video');
  const stoff = `${lb.slug}:${check ? check.nr : `1-${lb.checks.at(-1).nr}`}`;
  const antworten = [
    ['verstehen', 'fa-lightbulb', 'Ich verstehe es noch nicht', check ? EINSTIEG[check.start] : nurVideos ? 'Kurze Erklärvideos' : 'Kurz erklärt, Check für Check'],
    ['ueben', 'fa-dumbbell', 'Ich will üben', 'Aufgaben mit Tipps und Lösungen'],
    ['pruefen', 'fa-bullseye', 'Ich will mich prüfen', 'Test mit 10 Fragen'],
    ['spielen', 'fa-gamepad', 'Ich will eine Herausforderung', 'Spiele mit Fragen aus diesem Thema']
  ];
  const karte = ([k, i, titel, text]) => {
    const innen = `${symbol(i)}<span><b>${titel}</b><small>${text}</small></span>`;
    const href = k === 'spielen' ? `/spielhalle/?stoff=${stoff}` : check && ziel(lb, check, k);
    const passt = !offen && k === lage ? ' ist-passend' : '';
    return href ? `<a class="start-a${passt}" href="${href}">${innen}${symbol('fa-arrow-right')}</a>`
      : `<button type="button" class="start-a${passt}" data-lage="${k}" aria-expanded="${offen === k}">${innen}${symbol(offen === k ? 'fa-chevron-up' : 'fa-chevron-down')}</button>`;
  };
  const checks = m => `<div class="start-checks"><h3>${FRAGE[m]}</h3><div>${lb.checks.map(c => `<a href="${ziel(lb, c, m)}"><b>${c.nr}</b>${esc(c.name)}</a>`).join('')}</div></div>`;
  /* Checks schmal direkt unter ihrer Antwort, zweispaltig unter deren Zeile */
  const nach = offen ? antworten.findIndex(a => a[0] === offen) : -1;
  const stelle = nach < 0 ? -1 : breit.matches ? nach - nach % 2 + 1 : nach;
  bereich.innerHTML = `<h2>Wo stehst du gerade?</h2><p class="start-lage__ort">${check ? `${esc(check.name)}, Check ${check.nr} in ${esc(lb.name)}` : esc(lb.name)}</p><div class="start-antworten">${antworten.map((a, i) => karte(a) + (i === stelle ? checks(offen) : '')).join('')}</div>`;
}
function vonVorn() {
  wahl = lage = offen = null;
  feld.value = '';
  $('startLeeren').hidden = true;
  klappe(false);
  zeichne();
  feld.focus();
}

feld.addEventListener('input', () => { if (wahl) { wahl = offen = null; zeichne(); } suche(); });
feld.addEventListener('focus', () => { if (wahl) feld.select(); });
feld.addEventListener('keydown', e => {
  if (e.key === 'Escape') klappe(false);
  else if (box.hidden || !liste.length) return;
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); markiere(aktiv + (e.key === 'ArrowDown' ? 1 : -1)); }
  else if (e.key === 'Enter') { e.preventDefault(); waehle(liste[aktiv]); }
});
listbox.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') e.preventDefault(); });
listbox.addEventListener('click', e => { const t = e.target.closest('.start-t'); if (t) waehle(liste[t.dataset.i]); });
document.addEventListener('pointerdown', e => { if (!e.target.closest('#startSuche')) klappe(false); });
$('startLeeren').addEventListener('click', vonVorn);
$('startBeispiele').addEventListener('click', e => {
  const chip = e.target.closest('[data-thema]');
  if (!chip) return;
  lage = null;
  waehle({ lb: LERNBEREICHE.find(l => l.slug === chip.dataset.thema) });
});
bereich.addEventListener('click', e => {
  const knopf = e.target.closest('[data-lage]');
  if (!knopf) return;
  lage = knopf.dataset.lage;
  offen = offen === lage ? null : lage;
  if (!offen) lage = null;
  zeichne();
  bereich.querySelector(`[data-lage="${knopf.dataset.lage}"]`).focus({ preventScroll: true });
  bereich.querySelector('.start-checks')?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});
breit.addEventListener('change', () => { if (offen) zeichne(); });

/* ── Wiederkommen ── */
const angemeldet = !document.documentElement.classList.contains('gast');
let zuletzt = null;
try { zuletzt = JSON.parse(localStorage.getItem('mathechecks-zuletzt')); } catch { /* dann ohne „Weiter“ */ }
if (/^\/lernbereiche\/[\w/.-]+#check-\d+$/.test(zuletzt?.url || '') && zuletzt.text) {
  $('startWeiter').href = zuletzt.url;
  $('startWeiter').querySelector('small').textContent = zuletzt.text;
  $('startWeiter').hidden = false;
}
$('startMeine').hidden = !angemeldet;
$('startZurueck').hidden = !angemeldet && $('startWeiter').hidden;

/* Begrüßung nach Tageszeit; der Name steht in der gespeicherten Anmeldung und ist deshalb sofort da */
function begruesse() {
  let nutzer = null;
  try { nutzer = JSON.parse(localStorage.getItem(window.MatheChecksSupabase?.authStorageKey))?.user; } catch { /* dann ohne Namen */ }
  const daten = nutzer?.user_metadata || {};
  const name = [daten.display_name, daten.full_name, String(nutzer?.email || '').split('@')[0]].map(n => String(n || '').trim()).find(Boolean)?.split(/\s+/)[0] || '';
  const jetzt = new Date(), h = jetzt.getHours();
  const texte = h >= 4 && h < 12 ? ['Grüß dich, {name}!', 'Guten Morgen, {name}.', 'Was steht heute an, {name}?']
    : h >= 12 && h < 18 ? ['Eine Runde Mathe checken, {name}?', 'Guten Tag, {name}.', 'Zeit für den nächsten Schritt, {name}.']
      : h >= 18 && h < 23 ? ['Guten Abend, {name}.', 'Mathe am Abend, {name}?', 'Heute Abend Mathe checken, {name}?']
        : ['Die Nachteule ist unterwegs.', 'Nachts Mathe checken, {name}? Respekt.', 'Spätschicht, {name}?'];
  const text = texte[jetzt.getDate() % texte.length];
  $('startGruss').textContent = name ? text.replace('{name}', () => name) : text.replace(', {name}', '');
  $('startDatum').textContent = jetzt.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
}

/* Streak: aufeinanderfolgende aktive Tage; zählt, wenn der letzte aktive Tag heute oder gestern ist */
async function ladeStreak(db) {
  const { data, error } = await db.rpc('get_user_activity_overview');
  const letzter = String(data?.lastActivityDate || '').slice(0, 10);
  if (error || !letzter) return;
  const tag = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const gestern = new Date();
  gestern.setDate(gestern.getDate() - 1);
  const heute = letzter === tag(new Date());
  if (!heute && letzter !== tag(gestern)) return;
  const aktiv = new Set((data.activityMap?.days || []).filter(e => Number(e?.count) > 0).map(e => String(e.date).slice(0, 10)));
  let n = 0;
  for (const z = new Date(`${letzter}T00:00:00`); aktiv.has(tag(z)); z.setDate(z.getDate() - 1)) n++;
  if (String(data.longestStreak?.endDate || '').slice(0, 10) === letzter) n = Math.max(n, Number(data.longestStreak.length) || 0);
  if (!n) return;
  const tage = n === 1 ? 'Tag' : 'Tage', el = $('startStreak');
  el.innerHTML = `${symbol('fa-fire')} ${n}<span class="visually-hidden"> ${tage} in Folge aktiv${heute ? '' : ', heute noch offen'}</span>`;
  el.title = `${n}\u00a0${tage} in Folge aktiv${heute ? '' : ', heute noch offen'}`;
  el.classList.toggle('ist-offen', !heute);
  el.hidden = false;
}

async function ladeMeine() {
  const { getCurrentAuthState, getSupabaseClient } = await import("/assets/js/platform/supabase-client.js?v=20261221-blatt");
  if (!(await getCurrentAuthState())?.user) return;
  const db = await getSupabaseClient();
  ladeStreak(db).catch(() => {});
  const hole = async anfrage => { const { data, error } = await anfrage; if (error) throw error; return data || []; };
  const [session] = await hole(db.from('learning_sessions').select('id, name, target_date').eq('status', 'active').order('started_at', { ascending: false }).limit(1));
  const [lbs, aus] = session ? await Promise.all([
    hole(db.from('session_lernbereiche').select('lernbereich_slug').eq('session_id', session.id)),
    hole(db.from('session_check_exclusions').select('check_id').eq('session_id', session.id))
  ]) : [[], []];
  const gewaehlt = new Set(lbs.map(z => z.lernbereich_slug)), ohne = new Set(aus.map(z => z.check_id));
  const n = LERNBEREICHE.filter(l => gewaehlt.has(l.slug)).flatMap(l => l.checks).filter(c => !ohne.has(c.id)).length;
  const [name, text] = $('startMeine').querySelectorAll('b, small');
  if (!n) { text.textContent = 'Stell dir deinen Stoff zusammen'; return; }
  const termin = session.target_date ? new Date(`${session.target_date.slice(0, 10)}T23:59:59`) : null;
  const tag = termin && termin >= new Date() ? `, ${termin.toLocaleDateString('de-DE', { day: 'numeric', month: 'long' }).replace(' ', '\u00a0')}` : '';
  name.textContent = session.name?.trim() || 'Meine Checks';
  text.textContent = `${n} ${n === 1 ? 'Check' : 'Checks'}${tag}`;
}
if (angemeldet) begruesse();
if (angemeldet) ladeMeine().catch(f => console.warn('MatheChecks: Meine Checks konnte nicht geladen werden.', f));

/* ── Wahl aus der Adresse ── */
const p = new URLSearchParams(location.search), [slug, nr] = (p.get('thema') || '').split(':');
const lb = LERNBEREICHE.find(l => l.slug === slug);
if (lb) {
  lage = ['verstehen', 'ueben', 'pruefen', 'spielen'].includes(p.get('lage')) ? p.get('lage') : null;
  waehle({ lb, check: lb.checks.find(c => c.nr === Number(nr)) });
}
})();
