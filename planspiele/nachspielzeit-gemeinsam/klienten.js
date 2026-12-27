'use strict';
/* Gemeinsames von Nachspielzeit ohne Oberfläche: wen man je Stufe betreut und wie Beträge, Sätze und Jahre geschrieben werden. Braucht kern.js.
   Innerhalb einer Stufe stehen in jedem Kapitel dieselben drei zur Wahl. Der key hängt am gespeicherten Ergebnis und ändert sich nie. Die Zahlenbereiche stehen im Kapitel. */
const Klienten = (() => {
  const { NB, zahl, tz } = Kern;
  /* von: Wer zahlt; geld: wie die Zahlung heißt; ziel: wofür am Karriereende Geld da sein soll; wunsch: was stattdessen lockt */
  const ANPFIFF = [
    { key: 'mika', name: 'Mika', unter: 'E-Sportler · rund 100 000 € Handgeld'.replace('100 000 €', `100${NB}000${NB}€`), text: 'Spielt schneller, als andere gucken können. Mit Anfang 30 ist damit meistens Schluss.',
      von: 'Das neue Team', geld: 'Handgeld', ziel: 'einen eigenen Computerladen', wunsch: 'Der Gaming-Raum mit Lichtshow' },
    { key: 'dario', name: 'Dario', unter: 'Rapper · rund 250 000 € Vorschuss'.replace('250 000 €', `250${NB}000${NB}€`), text: 'Zwei Hits und ein Vertrag beim Label. Wie viele Hits noch kommen, weiß niemand.',
      von: 'Das Label', geld: 'Vorschuss', ziel: 'ein eigenes Tonstudio', wunsch: 'Die Goldkette mit eigenem Logo' },
    { key: 'leni', name: 'Leni', unter: 'Fußballerin · rund 700 000 € Handgeld'.replace('700 000 €', `700${NB}000${NB}€`), text: 'Trifft aus jeder Lage. Die Knie halten so etwas nicht ewig aus.',
      von: 'Der neue Verein', geld: 'Handgeld', ziel: 'eine eigene Fußballschule', wunsch: 'Der Sportwagen' },
  ];
  /* wer: Name im Gespräch; laden, der: „eröffnet ein Café“, „das Café“; ding: was dort schon auf Kredit steht („für die Siebträgermaschine“) */
  const euro = t => t.replace(/ (?=\d{3}|€)/g, NB), LEBEN = [
    { key: 'cafe', name: 'Das Café', unter: euro('Juna, früher Skaterin · Kredit rund 60 000 €'), text: 'Hat sich beim Skaten fast alles einmal gebrochen. Jetzt soll höchstens noch Geschirr zu Bruch gehen.', wer: 'juna', person: 'Juna', laden: 'ein Café', der: 'das Café', ding: 'die Siebträgermaschine' },
    { key: 'fitness', name: 'Das Fitnessstudio', unter: euro('Bo, früher Boxer · Kredit rund 300 000 €'), text: 'Zwölf Runden waren nie ein Problem. Ein Kredit hat ein paar Runden mehr.', wer: 'bo', person: 'Bo', laden: 'ein Fitnessstudio', der: 'das Fitnessstudio', ding: 'die Laufbänder' },
    { key: 'hotel', name: 'Das Hotel', unter: euro('Viktor, früher Rockstar · Kredit rund 3 000 000 €'), text: 'Hat auf Tour so manches Hotelzimmer zerlegt. Jetzt kauft er lieber gleich das ganze Haus.', wer: 'viktor', person: 'Viktor', laden: 'ein Hotel', der: 'das Hotel', ding: 'den Aufzug' },
  ];
  /* Stufe Abpfiff: die Karriere läuft noch, für danach soll etwas da sein. zahlt: woher das Geld kommt; danach: was dann geplant ist */
  const ABPFIFF = [
    { key: 'mila', name: 'Mila', unter: euro('Turnerin · Ziel rund 150 000 €'), text: 'Landet seit Jahren auf einem Balken, der zehn Zentimeter breit ist. Auf dem Konto darf es etwas mehr Spielraum sein.' },
    { key: 'rudi', name: 'Rudi', unter: euro('Schlagersänger · Ziel rund 550 000 €'), text: 'Singt seit Jahren vom ewigen Sommer. Für die Zeit danach ist noch nichts zurückgelegt.' },
    { key: 'henk', name: 'Henk', unter: euro('Torwart · Ziel rund 2 000 000 €'), text: 'Hat fast alles gehalten. Nur das Geld ist immer durchgerutscht.' },
  ];
  const jahre = n => `${zahl(n)}${NB}${n === 1 ? 'Jahr' : 'Jahre'}`, jahren = n => `${zahl(n)}${NB}${n === 1 ? 'Jahr' : 'Jahren'}`;
  /* p in Prozent (3.25): im Text und als Zinsfaktor in Formeln */
  const kurz = (x, n) => { const t = zahl(x, n); return t.includes(',') ? t.replace(/0+$/, '').replace(/,$/, '') : t; }, pz = p => kurz(p, 2) + NB + '%', fak = p => +(1 + p / 100).toFixed(10), qt = p => tz(fak(p));
  /* Namensschild der Beraterin: „Henks Beraterin“ */
  const nenne = (wer, s) => wer === 'beraterin' && `${s.laden ? s.laden.person : s.wer.name}s Beraterin`;
  return { nenne, ANPFIFF, ABPFIFF, LEBEN, jahre, jahren, pz, fak, qt, kurz };
})();
