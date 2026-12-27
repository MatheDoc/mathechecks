'use strict';
/* Gemeinsames von Nachtschalter ohne Oberfläche: Kundschaft je Stufe, Wertung, Fragen, Berichtstabellen. Braucht kern.js und aus ../nachspielzeit-gemeinsam/ klienten.js und renten.js.
   Innerhalb einer Stufe stehen in jedem Kapitel dieselben drei zur Wahl. Der key hängt am gespeicherten Ergebnis und ändert sich nie. */
const Bank = (() => {
  const { NB, zahl, eur, KLEIN } = Kern, { kurz } = Klienten, { cent } = Renten, euro = t => t.replace(/ (?=\d{3}|€)/g, NB);
  /* der, den, dem: wie die Kundschaft im Satz heißt; ihr: besitzanzeigend; sanierung: wofür gespart wird; bett: wo geschlafen wird */
  const HALLE = [
    { key: 'baron', name: 'Der Baron', unter: euro('Vampir · Guthaben rund 1 200 €'), text: 'Schläft gern lange und bei geschlossenem Deckel. Seine Gruft ist feucht, das Dach ist undicht.', der: 'der Baron', den: 'den Baron', dem: 'dem Baron', er: 'er', ihr: 'sein', sanierung: 'die neue Gruft', bett: 'Sarg' },
    { key: 'koenigin', name: 'Die Königin', unter: euro('Mumie · Guthaben rund 12 000 €'), text: 'Hat schon einmal 3000 Jahre am Stück geschlafen. Ihre Pyramide hat seitdem ein paar Risse.'.replace('3000', '3' + NB + '000'), der: 'die Königin', den: 'die Königin', dem: 'der Königin', er: 'sie', ihr: 'ihr', sanierung: 'die Pyramide', bett: 'Sarkophag' },
    { key: 'drache', name: 'Der Drache', unter: euro('Drache · Guthaben rund 480 000 €'), text: 'Lag bisher auf seinem Gold. Bequem war das nie, und Zinsen gab es auch keine.', der: 'der Drache', den: 'den Drachen', dem: 'dem Drachen', er: 'er', ihr: 'sein', sanierung: 'die größere Höhle', bett: 'Goldhaufen' },
  ];
  const KURHAUS = [
    { key: 'gespenst', name: 'Das Schlossgespenst', unter: euro('spart rund 1 200 € im Jahr'), text: 'Rasselt seit 1159 jede Nacht mit den Ketten. Langsam geht es auf die Schultern.', der: 'das Schlossgespenst', den: 'das Schlossgespenst', dem: 'dem Schlossgespenst', er: 'es' },
    { key: 'werwolf', name: 'Der Werwolf', unter: euro('spart rund 6 000 € im Jahr'), text: 'Hat Dienst bei jedem Vollmond, auch an Feiertagen. Jetzt möchte er einmal durchschlafen.', der: 'der Werwolf', den: 'den Werwolf', dem: 'dem Werwolf', er: 'er' },
    { key: 'hexe', name: 'Die Hexe', unter: euro('spart rund 30 000 € im Jahr'), text: 'Verdient gut mit Kräutertees. Der Besen soll endlich in den Keller.', der: 'die Hexe', den: 'die Hexe', dem: 'der Hexe', er: 'sie' },
  ];
  /* wer: Person im Gespräch; ort: wofür das Kredit ist */
  const KELLER = [
    { key: 'bahn', name: 'Die Geisterbahn', unter: euro('Der Schausteller · Kredit rund 60 000 €'), text: 'Die Wagen quietschen, und das ist nicht Teil der Vorstellung.', wer: 'schausteller', der: 'der Schausteller', den: 'den Schausteller', dem: 'dem Schausteller', er: 'er', ort: 'die Geisterbahn' },
    { key: 'schiff', name: 'Das Geisterschiff', unter: euro('Die Kapitänin · Kredit rund 600 000 €'), text: 'Segelt seit 300 Jahren ohne Hafen. Jetzt braucht es neue Segel, und zwar ohne Löcher.', wer: 'kapitaenin', der: 'die Kapitänin', den: 'die Kapitänin', dem: 'der Kapitänin', er: 'sie', ort: 'das Geisterschiff' },
    { key: 'schloss', name: 'Das Spukschloss', unter: euro('Die Gräfin · Kredit rund 6 000 000 €'), text: '66 Zimmer, und in jedem spukt es. Nur die Heizung spukt nicht mehr, sie ist ganz hin.', wer: 'graefin', der: 'die Gräfin', den: 'die Gräfin', dem: 'der Gräfin', er: 'sie', ort: 'das Spukschloss' },
  ];
  const PERSONAL = { ewig: 'Frau Ewig', moder: 'Herr Moder', phisto: 'M. Phisto', klamm: 'Frau Klamm' }, gross = t => t[0].toUpperCase() + t.slice(1);

  /* sehr gut und brauchbar: höchstens so weit neben der Lösung, als Anteil */
  const SEHR = .002, NOCH = .05, fern = (v, soll, um = 1.08 * NOCH) => Math.abs(v - soll) > um * Math.abs(soll), rund = (x, s) => Math.round(x / s) * s;
  const stufe = (v, soll, noch = NOCH) => { const d = Math.abs(v - soll); return d <= SEHR * soll + .01 ? 'gut' : d <= noch * soll + .01 ? 'brauchbar' : 'daneben'; };
  /* Annuität je 1 € Kredit; Restschuld nach k Jahren */
  const faktor = (q, n) => q ** n * (q - 1) / (q ** n - 1), rest = (K, q, A, k) => K * q ** k - A * (q ** k - 1) / (q - 1);

  /* ---------- Fragen ---------- */
  const JAHRE = { einheit: 'Jahre', tol: .06, hinweis: 'Auf eine Nachkommastelle gerundet genügt.' }, PROZENT = { einheit: '%', tol: .011, hinweis: 'Zwei Nachkommastellen genügen.' };
  /* bekannt: Paare [Wert, Name]. Fällt ein Fehlerwert zufällig mit der Lösung zusammen, gilt er als richtig und bekommt keine eigene Rückmeldung */
  const frage = o => { const f = { wert: KLEIN, einheit: '€', tol: 1, hinweis: '', ...o }; f.bekannt = (o.bekannt || []).map(([wert, name]) => ({ wert, name })).filter(b => [b.wert].flat().every(isFinite) && !(f.antippen ? false : Kern.stimmt(f, b.wert))); return f; };
  const schreibe = (v, f) => f.einheit === '€' ? eur(v) : kurz(v, 2) + NB + f.einheit;
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe, nah: (q, w, x) => q.einheit === '€' ? Math.max(Math.min(.6, q.tol), 2e-5 * Math.abs(x)) : q.einheit === '%' ? .011 : .06,
    knapp: (q, w) => Math.abs(w - q.soll) <= .01 * q.soll ? 'Das ist knapp daneben. Rechne mit ungerundeten Zwischenwerten.' : '' });

  /* ---------- Berichte ---------- */
  const d0 = v => eur(Math.round(v), 0), nahe = (v, w) => Math.abs(v - w) <= Math.max(.02, .0005 * Math.abs(w));
  /* L: [Wert, Name]; gleiche Werte in einer Zeile, der Größe nach. schreib(v): erste Spalte; mehr(v): Liste weiterer Spalten; dein, gut: hervorgehobene Namen */
  const tabelle = (L, schreib, mehr, dein, gut) => L.reduce((A, [v, t]) => { const g = A.find(o => Math.abs(o.v - v) < .006); if (g) g.t.push(t); else A.push({ v, t: [t] }); return A; }, []).sort((a, b) => a.v - b.v)
    .map(({ v, t }) => [t.join(', '), schreib(v), ...mehr(v), t.includes(dein) ? 'deine' : t.includes(gut) ? 'sgut' : '']);
  /* erster passender Grund aus [Wert, Text] */
  const grund = (x, L, sonst) => (L.find(([v]) => nahe(x, v)) || [0, sonst])[1];
  /* Gleichheitszeichen, wenn x auf den Cent aufgeht, sonst ungefähr */
  const gl = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6 ? '=' : '\\approx ';
  const rweg = t => `<span class="rweg">$${t}$</span>`;
  return { euro, HALLE, KURHAUS, KELLER, PERSONAL, gross, SEHR, NOCH, fern, rund, stufe, cent, faktor, rest, JAHRE, PROZENT, frage, rueckmeldung, d0, nahe, tabelle, grund, gl, rweg };
})();
