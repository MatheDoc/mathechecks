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
  const jahre = n => `${zahl(n)}${NB}${n === 1 ? 'Jahr' : 'Jahre'}`, jahren = n => `${zahl(n)}${NB}${n === 1 ? 'Jahr' : 'Jahren'}`;
  /* p in Prozent (3.25): im Text und als Zinsfaktor in Formeln */
  const kurz = (x, n) => { const t = zahl(x, n); return t.includes(',') ? t.replace(/0+$/, '').replace(/,$/, '') : t; }, pz = p => kurz(p, 2) + NB + '%', fak = p => +(1 + p / 100).toFixed(10), qt = p => tz(fak(p));
  return { ANPFIFF, jahre, jahren, pz, fak, qt, kurz };
})();
