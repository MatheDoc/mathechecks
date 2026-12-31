/* Suche der Startseite (_includes/home.html): läuft ganz im Browser über Lernbereiche und Checks
   (Name, Kompetenz, Schülerwörter), verzeiht Tippfehler und liest aus Stichwörtern die Lage heraus
   („ich will … üben“). Neue Schülerwörter: WOERTER ergänzen, Schlüssel <lernbereich> oder <lernbereich>/<nr>.
   StartSuche(lernbereiche) → deute(text) → { lage, sucht, unsicher, liste: [{ lb, check }] } */
window.StartSuche = function (lernbereiche) {
'use strict';
const WOERTER = {
  'differentialrechnung-ganzrationaler-funktionen': 'kurvendiskussion ableitung ableiten ableitungen polynome polynom steigung extrempunkte hochpunkt tiefpunkt wendepunkt',
  'differentialrechnung-ganzrationaler-funktionen/4': 'tangentengleichung',
  'differentialrechnung-ganzrationaler-funktionen/7': 'extremstellen hochpunkt tiefpunkt maximum minimum',
  'differentialrechnung-ganzrationaler-funktionen/10': 'wendepunkt wendestelle',
  'differentialrechnung-ganzrationaler-funktionen/15': 'steckbriefaufgabe rekonstruktion funktionsgleichung',
  'quadratische-funktionen': 'parabel parabeln',
  'quadratische-funktionen/5': 'pq mitternachtsformel quadratische gleichung lösen',
  'quadratische-funktionen/9': 'scheitelpunkt scheitelform faktorisieren',
  'quadratische-funktionen/12': 'extremwertaufgabe optimieren',
  'lineare-funktionen': 'gerade geraden steigung',
  'lineare-funktionen/8': 'schnittpunkt',
  'lineare-gleichungssysteme': 'lgs gauß gauss gauß-algorithmus gauß-jordan gleichungssystem',
  'lineare-gleichungssysteme/4': 'rang lösbarkeit',
  'matrizenrechnung': 'matrix matrizen',
  'matrizenrechnung/3': 'matrixmultiplikation matrizenmultiplikation matrix matrizen multiplizieren malnehmen',
  'mehrstufige-produktionsprozesse': 'verflechtung stücklisten rohstoffe zwischenprodukte endprodukte',
  'binomialverteilung': 'bernoulli bernoulliformel bernoullikette',
  'binomialverteilung/3': 'höchstens mindestens kumulierte wahrscheinlichkeit',
  'binomialverteilung/7': 'erwartungswert standardabweichung sigma',
  'binomialverteilung/9': 'sigmaumgebung sigmaregeln',
  'bedingte-wahrscheinlichkeiten': 'vierfeldertafel satz von bayes unabhängigkeit',
  'mehrstufige-zufallsexperimente': 'baumdiagramm pfadregeln',
  'zufallsgroessen': 'zufallsvariable wahrscheinlichkeitsverteilung',
  'zufallsexperimente-und-wahrscheinlichkeiten': 'laplace ergebnismenge wahrscheinlichkeitsrechnung',
  'hypothesentests': 'signifikanztest signifikanzniveau fehler 1. art 2. art nullhypothese',
  'ganzrationale-oekonomische-funktionen': 'erlös kosten gewinn gewinnfunktion erlösfunktion monopol polypol cournot',
  'ganzrationale-oekonomische-funktionen/4': 'break-even gewinnschwelle gewinngrenze gewinnmaximum',
  'ertragsgesetzliche-kostenfunktionen': 'betriebsoptimum betriebsminimum grenzkosten stückkosten ertragsgesetz',
  'marktgleichgewicht-grundlagen': 'angebot nachfrage gleichgewichtspreis',
  'marktgleichgewicht-vertiefung': 'konsumentenrente produzentenrente',
  'produktlebenszyklus': 'absatz e-funktion',
  'regression': 'ausgleichsgerade regressionsgerade bestimmtheitsmaß',
  'zinseszinsrechnung': 'zinsen zins zinseszins kapital sparen',
  'rentenrechnung': 'rente rentenendwert rentenbarwert ratensparen',
  'tilgungsrechnung': 'kredit darlehen annuität tilgung tilgungsplan'
};
const LAGEN = [
  ['blatt', /^(arbeitsbl\S*|übungsbl\S*|blatt|blätter|ausdruck\S*|drucken|pdf)$/],
  ['verstehen', /^(versteh\w*|verstanden|erklär\w*|kapier\w*|ahnung|lernen|video\w*|anfänger\w*|neu|grundlagen)$/],
  ['unsicher', /^(unsicher\w*|warm-?up\w*|aufwärm\w*|anleitung)$/],
  ['ueben', /^(üb(en|e|ung|ungen|ungsaufgaben?)|aufgaben?|train\w*|beispielaufgaben?)$/],
  ['pruefen', /^(tests?|prüf\w*|testen|\w*klausur\w*|klassenarbeit|abi|abitur|selbsttest)$/],
  // Wörter ohne eigene Antwort: gelten nicht als Thema
  [null, /^(spiel\w*|challenge\w*|herausforder\w*|quiz|schwer\w*)$/]
];
const FUELL = new Set('ich du wir habe hab hat haben brauche brauch bräuchte will möchte möcht kann nicht nichts gar garnicht überhaupt noch mal einmal mich mir mein meine zu zum zur für fuer mit bei beim das der die den dem des ein eine einen einer und oder im in ist sind wie was man bitte hilfe thema mathe gut kein keine keinen zwei auf von über es geht nochmal'.split(' '));

const klar = t => t.toLowerCase().replace(/wkt/g, 'wahrscheinlichkeit').replace(/mgg/g, 'marktgleichgewicht').replace(/\bkr\b/g, 'konsumentenrente').replace(/\bpr\b/g, 'produzentenrente')
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const worte = t => klar(t).split(/[^a-z0-9σ²']+/).filter(Boolean);
// Schreibweisen mit und ohne Bindestrich: „Break-even“, „Vier-Felder-Tafel“
const index = t => [...worte(t), ...t.split(/\s+/).filter(w => w.includes('-')).map(w => worte(w).join(''))];

const EINTRAEGE = lernbereiche.flatMap(lb => [
  { lb, check: null, felder: [[index(lb.name), 3], [index(WOERTER[lb.slug] || ''), 2.6], [index(lb.gebietName), 2]] },
  ...lb.checks.map(check => ({ lb, check, felder: [[index(check.name), 2.5], [index(WOERTER[lb.slug + '/' + check.nr] || ''), 2.7], [index(check.kann), 1], [index(lb.name), .5]] }))
]);

function abstand(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return 99;
  let vv = [], v = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const z = [i];
    for (let j = 1; j <= b.length; j++) {
      z[j] = Math.min(v[j] + 1, z[j - 1] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) z[j] = Math.min(z[j], vv[j - 2] + 1);
    }
    vv = v; v = z;
  }
  return v[b.length];
}
function guete(s, w) {
  if (s === w) return 5;
  if (w.startsWith(s)) return 3 + s.length / w.length;
  if (s.length > 4 && w.length > 4 && s.startsWith(w)) return 3;
  if (s.length > 3 && w.includes(s)) return 2;
  const max = s.length > 8 ? 2 : s.length > 4 ? 1 : 0;
  if (!max) return 0;
  return Math.min(abstand(s, w, max), abstand(s, w.slice(0, s.length), max)) <= max ? 1.8 : 0;
}
function deute(text) {
  let lage = null;
  const rest = [];
  for (const roh of text.toLowerCase().split(/[^a-zäöüß0-9σ²'-]+/).filter(Boolean)) {
    const l = LAGEN.find(([, muster]) => muster.test(roh));
    if (l) { if (l[0] && (!lage || lage === 'verstehen' || l[0] === 'blatt')) lage = l[0]; continue; }
    if (!FUELL.has(roh) && /[^'-]/.test(roh)) rest.push(roh);
  }
  // „prüfen, ob ich es verstanden habe“: jede andere Lage geht vor „verstehen“, „Arbeitsblatt zum Üben“: das Blatt vor allem
  const teile = rest.flatMap(r => r.includes('-') ? [worte(r).join('')] : worte(r));
  const alle = EINTRAEGE.map(e => {
    let summe = 0, treffer = 0, stark = false;
    for (const s of teile) {
      const p = Math.max(0, ...e.felder.flatMap(([ws, g]) => ws.map(w => guete(s, w) * g)));
      if (p) { treffer++; summe += p; }
      stark ||= e.felder.some(([ws, g]) => g > 1 && ws.some(w => guete(s, w)));
    }
    return { ...e, treffer, stark, punkte: summe + (e.check ? 0 : .5) };
  }).filter(e => e.treffer);
  const meist = Math.max(0, ...alle.map(e => e.treffer));
  const beste = Math.max(0, ...alle.map(e => e.punkte));
  const liste = alle.filter(e => e.treffer === meist && e.punkte >= beste * .3).sort((a, b) => b.punkte - a.punkte).slice(0, 12);
  /* unsicher: Die Wörter kommen nur in Kompetenztexten vor, es gibt kein eigenes Thema dazu (z. B. „Vektoren“) */
  return { lage, sucht: teile.length > 0, unsicher: liste.length > 0 && !liste.some(e => e.stark), liste };
}
return deute;
};
