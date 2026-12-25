'use strict';
/* Gemeinsames von Deadstock ohne Oberfläche: die Sneaker je Stufe und Schreibweisen. Braucht kern.js.
   Innerhalb einer Stufe stehen in jedem Kapitel dieselben drei zur Wahl. Der key hängt am gespeicherten Ergebnis und ändert sich nie. Die Zahlenbereiche stehen im Kapitel. */
const Ware = (() => {
  const { NB, zahl, tz } = Kern;
  const PRUEFZENTRUM = [
    { key: 'mondfahrer', name: 'Mondfahrer', unter: 'Rund 200 € je Paar', text: 'Silbern, wuchtig, nie auf dem Mond gewesen. Kommt in großen Lieferungen.' },
    { key: 'goldrausch', name: 'Goldrausch', unter: 'Rund 600 € je Paar', text: 'Hoher Schaft, goldener Streifen. Wird gesammelt und gern gefälscht.' },
    { key: 'nullserie', name: 'Nullserie', unter: 'Rund 2 000 € je Paar'.replace(' 000', NB + '000'), text: 'Die Muster aus der Zeit vor dem Verkaufsstart. Jedes Paar ist selten.' },
  ];
  const paare = n => `${zahl(n)}${NB}${n === 1 ? 'Paar' : 'Paare'}`, faelsch = n => `${zahl(n)}${NB}${n === 1 ? 'Fälschung' : 'Fälschungen'}`;
  /* p ist eine Wahrscheinlichkeit: Prozent im Text, Prozent und Dezimalzahl in Formeln */
  const pz = (p, n) => zahl(100 * p, n != null ? n : Math.abs(100 * p - Math.round(100 * p)) < 1e-6 ? 0 : 1) + NB + '%', pt = (p, n = 1) => `${tz(100 * p, n)}\\,\\%`, dz = (p, n = 6) => tz(p, n);
  return { PRUEFZENTRUM, paare, faelsch, pz, pt, dz };
})();
