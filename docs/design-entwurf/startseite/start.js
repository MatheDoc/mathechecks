{
const $ = id => document.getElementById(id);
const URL_ = 'https://www.mathechecks.de';
const esc = t => String(t).replace(/[&<>"]/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]));
const ICON = { analysis: 'chart-line', stochastik: 'dice', 'lineare-algebra': 'table-cells', finanzmathematik: 'euro-sign' };
const GEBIET = { analysis: 'Analysis', stochastik: 'Stochastik', 'lineare-algebra': 'Lineare Algebra', finanzmathematik: 'Finanzmathematik' };
const START = { video: 'Video', warmup: 'Warm-Up', skript: 'Skript' };
const BEISPIELE = [['Binomialverteilung', 'binomialverteilung'], ['Quadratische Funktionen', 'quadratische-funktionen'], ['Ableitungen', 'differentialrechnung-ganzrationaler-funktionen'], ['Zinseszins', 'zinseszinsrechnung'], ['Gleichungssysteme', 'lineare-gleichungssysteme']];
const feld = $('feld'), box = $('treffer');
let liste = [], aktiv = -1, wahl = null, lage = null, offen = null;

$('wege').innerHTML = [['house', 'Startseite', '/'], ['list-check', 'Meine Checks', '/meine-checks/'], ['layer-group', 'Lernbereiche', '/material.html'], ['gamepad', 'Spielhalle', '/spielhalle/'], ['chess-knight', 'Planspiele', '/planspiele/']]
  .map(([i, n, u], k) => `<a href="${URL_}${u}"${k ? '' : ' class="hier" aria-current="page"'}><i class="fa-solid fa-${i}" aria-hidden="true"></i>${n}</a>`).join('')
  + '<span class="g">Gebiete</span>' + Object.keys(GEBIET).map(g => `<a class="g" href="${URL_}/material.html"><i class="fa-solid fa-${ICON[g]}" aria-hidden="true"></i>${GEBIET[g]}</a>`).join('');
$('beispiele').innerHTML = BEISPIELE.map(([n, s]) => `<button type="button" class="chip" data-slug="${s}">${n}</button>`).join('') + `<a class="alle" href="${URL_}/material.html">Alle Lernbereiche</a>`;

const modul = (lb, m, nr) => `${URL_}/lernbereiche/${lb.gebiet}/${lb.slug}/${m}.html#check-${nr}`;

function zeigeTreffer() {
  const text = feld.value.trim();
  $('leeren').hidden = !feld.value;
  const erg = deute(text);
  lage = erg.lage;
  liste = erg.liste;
  aktiv = liste.length ? 0 : -1;
  box.innerHTML = liste.length
    ? liste.map((e, i) => `<div class="t" role="option" id="t${i}" data-i="${i}" aria-selected="${i === 0}"><i class="fa-solid fa-${ICON[e.lb.gebiet]}" aria-hidden="true"></i><span><b>${esc(e.check ? e.check.name : e.lb.name)}</b><small>${e.check ? `Check ${e.check.nr} in ${esc(e.lb.name)}` : `Ganzes Thema, ${e.lb.checks.length} Checks`}</small></span></div>`).join('')
    : `<div class="nichts">${erg.sucht ? 'Dazu haben wir nichts gefunden. Versuch ein anderes Wort oder sieh nach, was es gibt:' : 'Um welches Thema geht es? Schreib es dazu oder such es dir aus:'} <a href="${URL_}/material.html">Alle Lernbereiche</a></div>`;
  klappe(text.length > 1);
}
function klappe(auf) {
  box.hidden = !auf;
  feld.setAttribute('aria-expanded', auf);
  if (auf && aktiv >= 0) feld.setAttribute('aria-activedescendant', 't' + aktiv); else feld.removeAttribute('aria-activedescendant');
}
function markiere(i) {
  aktiv = (i + liste.length) % liste.length;
  box.querySelectorAll('.t').forEach((t, k) => t.setAttribute('aria-selected', k === aktiv));
  box.children[aktiv].scrollIntoView({ block: 'nearest' });
  feld.setAttribute('aria-activedescendant', 't' + aktiv);
}
function waehle(e) {
  wahl = { lb: e.lb, check: e.check };
  offen = !e.check && (lage === 'ueben' || lage === 'pruefen') ? lage : null;
  feld.value = e.check ? e.check.name : e.lb.name;
  $('leeren').hidden = false;
  klappe(false);
  feld.blur();
  zeichne();
}
function zeichne() {
  $('lage').hidden = !wahl;
  $('beispiele').hidden = !!wahl;
  document.body.classList.toggle('gewaehlt', !!wahl);
  if (!wahl) return;
  const { lb, check } = wahl, erster = check || lb.checks[0];
  const stoff = `${lb.slug}:${check ? check.nr : lb.checks.length > 1 ? '1-' + lb.checks.length : 1}`;
  const a = [
    ['verstehen', 'lightbulb', 'Ich verstehe es noch nicht', `${START[erster.start]}${check ? ' zum Einstieg' : `: ${esc(erster.name)}`}`, modul(lb, erster.start, erster.nr)],
    ['ueben', 'dumbbell', 'Ich will üben', 'Aufgaben mit Tipps und Lösungen', check && modul(lb, 'training', check.nr)],
    ['pruefen', 'bullseye', 'Ich will mich prüfen', 'Test mit 10 Fragen', check && modul(lb, 'test', check.nr)],
    ['spielen', 'gamepad', 'Ich will eine Herausforderung', 'Spiele mit Fragen aus diesem Thema', `${URL_}/spielhalle/?spiel=revier&stoff=${stoff}`]
  ];
  const teile = m => `<div class="teile"><h3>${m === 'ueben' ? 'Was willst du üben?' : 'Was willst du prüfen?'}</h3><div>${lb.checks.map(c => `<a href="${modul(lb, m === 'ueben' ? 'training' : 'test', c.nr)}"><b>${c.nr}</b>${esc(c.name)}</a>`).join('')}</div></div>`;
  const karte = ([k, i, t, u, ziel]) => {
    const innen = `<i class="fa-solid fa-${i}" aria-hidden="true"></i><span><b>${t}</b><small>${u}</small></span>`;
    const passt = !offen && k === lage ? ' passt' : '';
    return ziel ? `<a class="a${passt}" href="${ziel}">${innen}<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`
      : `<button type="button" class="a${passt}" data-lage="${k}" aria-expanded="${offen === k}">${innen}<i class="fa-solid fa-chevron-${offen === k ? 'up' : 'down'}" aria-hidden="true"></i></button>`;
  };
  // schmal: Teile direkt unter ihrer Antwort; breit: unter der Zeile mit Üben und Verstehen bzw. Prüfen und Herausforderung
  const breit = matchMedia('(min-width:600px)').matches;
  let html = '';
  a.forEach((x, i) => {
    html += karte(x);
    if (offen && (breit ? i % 2 === 1 && [a[i][0], a[i - 1][0]].includes(offen) : x[0] === offen)) html += teile(offen);
  });
  $('lage').innerHTML = `<h2>Wo stehst du gerade?</h2><p class="ort">${check ? `${esc(check.name)}, Check ${check.nr} in ${esc(lb.name)}` : esc(lb.name)}</p><div class="antworten">${html}</div>`;
}
function vonVorn(fokus) {
  wahl = lage = offen = null;
  feld.value = '';
  $('leeren').hidden = true;
  klappe(false);
  zeichne();
  if (fokus) feld.focus();
}

feld.addEventListener('input', () => { if (wahl) { wahl = offen = null; zeichne(); } zeigeTreffer(); });
feld.addEventListener('focus', () => { if (wahl) feld.select(); });
feld.addEventListener('keydown', e => {
  if (e.key === 'Escape') klappe(false);
  else if (box.hidden || !liste.length) return;
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); markiere(aktiv + (e.key === 'ArrowDown' ? 1 : -1)); }
  else if (e.key === 'Enter') { e.preventDefault(); waehle(liste[aktiv]); }
});
box.addEventListener('pointerdown', e => { if (e.target.closest('.t')) e.preventDefault(); });
box.addEventListener('click', e => { const t = e.target.closest('.t'); if (t) waehle(liste[t.dataset.i]); });
document.addEventListener('pointerdown', e => { if (!e.target.closest('.suche')) klappe(false); });
$('leeren').addEventListener('click', () => vonVorn(true));
$('beispiele').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { lage = null; waehle({ lb: LERNBEREICHE.find(l => l.slug === c.dataset.slug), check: null }); } });
$('lage').addEventListener('click', e => {
  const k = e.target.closest('[data-lage]');
  if (!k) return;
  offen = offen === k.dataset.lage ? null : k.dataset.lage;
  zeichne();
  $('lage').querySelector(`[data-lage="${k.dataset.lage}"]`).focus({ preventScroll: true });
  $('lage').querySelector('.teile')?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
});
matchMedia('(min-width:600px)').addEventListener('change', zeichne);
const ansicht = w => { document.body.classList.toggle('w', w); $('neu').setAttribute('aria-pressed', !w); $('wieder').setAttribute('aria-pressed', w); };
$('neu').addEventListener('click', () => { ansicht(false); vonVorn(); });
$('wieder').addEventListener('click', () => { ansicht(true); vonVorn(); });

const hot = window.claude?.hot;
hot?.snapshot(() => ({ text: feld.value, w: document.body.classList.contains('w') }));
hot?.ready?.(d => { if (d?.w) ansicht(true); if (d?.text) { feld.value = d.text; $('leeren').hidden = false; } });
}
