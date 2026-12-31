/* Startseite (_includes/home.html): Thema suchen oder über sein Gebiet wählen, dann eine von vier Antworten zur eigenen Lage.
   Vier Module, die ohne KI-Auswertung gehen: Video (sonst Skript), Warm-Up, Training, Test.
   Wer nach einem Arbeitsblatt sucht, bekommt es als zusätzliche Antwort über den vieren.
   Ein ganzes Thema klappt die Liste seiner Checks auf, ein einzelner Check führt
   direkt ins Modul. Die Wahl steht in der Adresse (?thema=<lernbereich>[:<nr>]&lage=…), damit „Zurück“ sie wiederfindet.
   Darüber nur die Begrüßung; „Weiter“ mit der zuletzt geöffneten Stelle steht auf Meine Checks. */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const LERNBEREICHE = JSON.parse($('startDaten').textContent);
const deute = StartSuche(LERNBEREICHE);
const esc = t => String(t).replace(/[&<>"]/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]));
const symbol = i => `<i class="fa-solid ${i}" aria-hidden="true"></i>`;
const EINSTIEG = { video: 'Kurzes Erklärvideo', skript: 'Erklärung im Skript' };
const FRAGE = { verstehen: 'Was verstehst du noch nicht?', unsicher: 'Wobei bist du noch unsicher?', ueben: 'Was willst du üben?', pruefen: 'Was willst du prüfen?', blatt: 'Welches Arbeitsblatt brauchst du?' };
const seite = $('start'), feld = $('startFeld'), box = $('startTreffer'), listbox = $('startListe'), hinweis = $('startHinweis'), bereich = $('startLage');
let liste = [], aktiv = -1, wahl = null, lage = null, offen = null, mitBlatt = false;

const ziel = (lb, check, m) => m === 'blatt' ? check.blatt : `/lernbereiche/${lb.gebiet}/${lb.slug}/${{ verstehen: check.start, unsicher: 'warmup', ueben: 'training', pruefen: 'test' }[m]}.html#check-${check.nr}`;

const zeigeGanz = el => el?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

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
  mitBlatt = lage === 'blatt' && (wahl.check ? [wahl.check] : lb.checks).some(c => c.blatt);
  if (lage === 'blatt' && !mitBlatt) lage = null;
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
  $('startGebiete').hidden = Boolean(wahl);
  seite.classList.toggle('ist-gewaehlt', Boolean(wahl));
  merkeAdresse();
  if (!wahl) return;
  const { lb, check } = wahl;
  const nurVideos = lb.checks.every(c => c.start === 'video'), nurSkript = lb.checks.every(c => c.start === 'skript');
  /* Je Antwort: Schlüssel, Icon, Satz, Zusatz, auf dem Handy stattdessen nur der Modulname */
  const antworten = [
    ...(mitBlatt ? [['blatt', 'fa-file-lines', 'Ich will ein Arbeitsblatt', 'Zum Ausdrucken, mit Lösungsblatt', 'Zum Ausdrucken']] : []),
    ['verstehen', 'fa-lightbulb', 'Ich verstehe es noch nicht', check ? EINSTIEG[check.start] : nurVideos ? 'Kurze Erklärvideos' : 'Kurz erklärt, Check für Check',
      (check ? check.start === 'video' : nurVideos) ? 'Video' : check || nurSkript ? 'Skript' : 'Video oder Skript'],
    ['unsicher', 'fa-fire', 'Ich bin noch unsicher', 'Warm-Up: Schritt für Schritt', 'Warm-Up'],
    ['ueben', 'fa-dumbbell', 'Ich will üben', 'Aufgaben mit Tipps und Lösungen', 'Training'],
    ['pruefen', 'fa-bullseye', 'Ich will mich prüfen', 'Test mit 10 Fragen', 'Test']
  ];
  const karte = ([k, i, titel, text, modul]) => {
    const innen = `${symbol(i)}<span><b>${titel}</b><small class="start-a__lang">${text}</small><small class="start-a__kurz">${modul}</small></span>`;
    const href = check && ziel(lb, check, k);
    const passt = (!offen && k === lage ? ' ist-passend' : '') + (k === 'blatt' ? ' start-a--breit' : '');
    return href ? `<a class="start-a${passt}" href="${href}">${innen}${symbol('fa-arrow-right')}</a>`
      : `<button type="button" class="start-a${passt}" data-lage="${k}" aria-expanded="${offen === k}">${innen}${symbol(offen === k ? 'fa-chevron-up' : 'fa-chevron-down')}</button>`;
  };
  const checks = m => `<div class="start-checks"><h3>${FRAGE[m]}</h3><div>${lb.checks.filter(c => ziel(lb, c, m)).map(c => `<a href="${ziel(lb, c, m)}"><b>${c.nr}</b>${esc(c.name)}</a>`).join('')}</div></div>`;
  /* Checks immer unter allen vier Antworten, damit beim Wechsel nichts springt */
  bereich.innerHTML = `<h2>Wo stehst du gerade?</h2><p class="start-lage__ort">${check ? `${esc(check.name)}, Check ${check.nr} in ${esc(lb.name)}` : esc(lb.name)}</p><div class="start-antworten">${antworten.map(karte).join('')}${offen ? checks(offen) : ''}</div>`;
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
/* Gebiete: höchstens eines ist offen, seine Lernbereiche stehen unter allen vier Knöpfen */
$('startGebiete').addEventListener('click', e => {
  const thema = e.target.closest('[data-thema]'), knopf = e.target.closest('[data-gebiet]'), themen = $('startThemen');
  if (thema) {
    lage = null;
    waehle({ lb: LERNBEREICHE.find(l => l.slug === thema.dataset.thema) });
  } else if (knopf) {
    const auf = knopf.getAttribute('aria-expanded') !== 'true';
    document.querySelectorAll('.start-gebiet').forEach(k => k.setAttribute('aria-expanded', String(auf && k === knopf)));
    themen.hidden = !auf;
    if (!auf) return;
    themen.innerHTML = `<div>${LERNBEREICHE.filter(l => l.gebiet === knopf.dataset.gebiet).map(l => `<button type="button" data-thema="${l.slug}">${esc(l.name)}</button>`).join('')}</div>`;
    zeigeGanz(themen);
  }
});
bereich.addEventListener('click', e => {
  const knopf = e.target.closest('[data-lage]');
  if (!knopf) return;
  lage = knopf.dataset.lage;
  offen = offen === lage ? null : lage;
  if (!offen) lage = null;
  zeichne();
  bereich.querySelector(`[data-lage="${knopf.dataset.lage}"]`).focus({ preventScroll: true });
  zeigeGanz(bereich.querySelector('.start-checks'));
});

/* ── Begrüßung ── */
const angemeldet = !document.documentElement.classList.contains('gast');
/* Begrüßungen, Vorrat zum Ergänzen. Nie als Frage, denn darunter steht schon „Wobei brauchst du Hilfe?“. Jeder Satz muss
   auch ohne „, {name}“ stimmen (Gäste). Zur Tageszeit passende und allgemeine wechseln sich ab, jeden Tag und zu jeder
   Tageszeit kommt eine andere. */
const GRUSS = {
  morgens: ['Guten Morgen, {name}.', 'Grüß dich, {name}!', 'Frisch ans Werk, {name}.', 'Guter Start in den Tag, {name}.', 'Ein guter Morgen für Mathe, {name}.'],
  tags: ['Guten Tag, {name}.', 'Grüß dich, {name}!', 'Eine Runde Mathe geht immer, {name}.', 'Ein guter Moment für Mathe, {name}.', 'Weiter geht’s mit Mathe, {name}.'],
  abends: ['Guten Abend, {name}.', 'Mathe am Abend, stark, {name}.', 'Noch eine Runde Mathe, {name}.', 'Ein guter Abend für Mathe, {name}.', 'Endspurt für heute, {name}.'],
  nachts: ['Die Nachteule ist unterwegs.', 'Mathe um diese Zeit, Respekt, {name}.', 'Nachtschicht, {name}. Respekt!', 'Eine letzte Runde Mathe, {name}.', 'Der Mond rechnet mit, {name}.'],
  immer: ['Hallo, {name}!', 'Zeit für eine Runde Mathe, {name}.', 'Lass uns Mathe checken, {name}.', 'Schön, dass du da bist, {name}.', 'Zeit für den nächsten Schritt, {name}.', 'Auf geht’s, {name}!', 'Ein Check nach dem anderen, {name}.', 'Dranbleiben lohnt sich, {name}.', 'Heute wird gecheckt, {name}.', 'Schritt für Schritt zum Ziel, {name}.', 'Mathe checken, los geht’s, {name}!']
};
function gruss(jetzt) {
  const h = jetzt.getHours(), zeit = h >= 4 && h < 12 ? 0 : h >= 12 && h < 18 ? 1 : h >= 18 && h < 23 ? 2 : 3;
  const nr = Math.round(Date.UTC(jetzt.getFullYear(), jetzt.getMonth(), jetzt.getDate()) / 864e5) + zeit, runde = Math.floor(nr / 2);
  const liste = nr % 2 ? GRUSS.immer : GRUSS[['morgens', 'tags', 'abends', 'nachts'][zeit]];
  return liste[runde % liste.length];
}

/* Der Name steht in der gespeicherten Anmeldung und ist deshalb sofort da */
function begruesse() {
  let nutzer = null;
  try { nutzer = JSON.parse(localStorage.getItem(window.MatheChecksSupabase?.authStorageKey))?.user; } catch { /* dann ohne Namen */ }
  const daten = nutzer?.user_metadata || {};
  const name = [daten.display_name, daten.full_name, String(nutzer?.email || '').split('@')[0]].map(n => String(n || '').trim()).find(Boolean)?.split(/\s+/)[0] || '';
  const text = gruss(new Date());
  $('startGruss').textContent = name ? text.replace('{name}', () => name) : text.replace(', {name}', '');
}

/* Streak: aufeinanderfolgende aktive Tage, gezeigt ab zwei; zählt, wenn der letzte aktive Tag heute oder gestern ist */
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
  if (n < 2) return;
  const el = $('startStreak');
  el.innerHTML = `${symbol('fa-fire')} ${n}\u00a0Tage in Folge aktiv${heute ? '' : ', heute noch offen'}`;
  el.classList.toggle('ist-offen', !heute);
}

async function ladeKonto() {
  const { getCurrentAuthState, getSupabaseClient } = await import("/assets/js/platform/supabase-client.js?v=20261221-blatt");
  if (!(await getCurrentAuthState())?.user) return;
  const db = await getSupabaseClient();
  await ladeStreak(db);
}
begruesse();
if (angemeldet) ladeKonto().catch(f => console.warn('MatheChecks: Der Streak konnte nicht geladen werden.', f));

/* ── Wahl aus der Adresse ── */
const p = new URLSearchParams(location.search), [slug, nr] = (p.get('thema') || '').split(':');
const lb = LERNBEREICHE.find(l => l.slug === slug);
if (lb) {
  lage = FRAGE[p.get('lage')] ? p.get('lage') : null;
  waehle({ lb, check: lb.checks.find(c => c.nr === Number(nr)) });
}
})();
