'use strict';
/* Gemeinsames von Deadstock ohne Oberfläche: die Sneaker je Stufe und Schreibweisen. Braucht kern.js.
   Innerhalb einer Stufe stehen in jedem Kapitel dieselben drei zur Wahl. Der key hängt am gespeicherten Ergebnis und ändert sich nie, auch wenn der Name wechselt (bis 2026-12-26 hießen sie Mondfahrer, Goldrausch und Nullserie). Die Zahlenbereiche stehen im Kapitel. */
const Ware = (() => {
  const { NB, zahl, tz } = Kern;
  const FLOHMARKT = [
    { key: 'block', name: 'Block Low', unter: 'Rund 30 € je Paar', text: 'Flacher Klassiker mit Farbblöcken. Günstig und auf jedem Flohmarkt zu finden.' },
    { key: 'runner', name: 'City Runner', unter: 'Rund 60 € je Paar', text: 'Leichter Laufschuh mit Keilsohle. Läuft immer gut, in jeder Hinsicht.' },
    { key: 'retro', name: 'Retro High', unter: 'Rund 120 € je Paar', text: 'Hoher Basketballschuh im Stil der Achtziger. Selten, und oft nachgemacht.' },
  ];
  const ONLINESHOP = [
    { key: 'novalite', name: 'Nova Lite', unter: 'Rund 50 € je Paar', text: 'Federleicht und knallig. Wird in großen Mengen bestellt.' },
    { key: 'wavepro', name: 'Wave Pro', unter: 'Rund 120 € je Paar', text: 'Laufschuh mit Wellensohle. Der Bestseller im Shop.' },
    { key: 'onyxhigh', name: 'Onyx High', unter: 'Rund 300 € je Paar', text: 'Schwarz mit goldenen Kanten. Teuer, dafür wenige Bestellungen.' },
  ];
  const PRUEFZENTRUM = [
    { key: 'mondfahrer', name: 'Turbo Max', unter: 'Rund 200 € je Paar', text: 'Silberner Laufschuh mit Flammen und dicker Sohle. Trägt jeder, kommt in großen Lieferungen.' },
    { key: 'goldrausch', name: 'Viper High', unter: 'Rund 600 € je Paar', text: 'Hoher Schaft im Schlangenlook. Wird gesammelt und gern gefälscht.' },
    { key: 'nullserie', name: 'Aloha Low', unter: 'Rund 2 000 € je Paar'.replace(' 000', NB + '000'), text: 'Limitierte Sommer-Edition im Ananas-Look. Nur wenige Paare, jedes ein Vermögen wert.' },
  ];
  const paare = n => `${zahl(n)}${NB}${n === 1 ? 'Paar' : 'Paare'}`, faelsch = n => `${zahl(n)}${NB}${n === 1 ? 'Fälschung' : 'Fälschungen'}`;
  /* p ist eine Wahrscheinlichkeit: Prozent im Text, Prozent und Dezimalzahl in Formeln */
  const pz = (p, n) => zahl(100 * p, n != null ? n : Math.abs(100 * p - Math.round(100 * p)) < 1e-6 ? 0 : 1) + NB + '%', pt = (p, n = 1) => `${tz(100 * p, n)}\\,\\%`, dz = (p, n = 6) => tz(p, n);
  return { FLOHMARKT, ONLINESHOP, PRUEFZENTRUM, paare, faelsch, pz, pt, dz };
})();
