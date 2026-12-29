'use strict';
/* Mondspiele, ohne Browser: Personen und die Auswahl beider Stufen. */
const Team = (() => {
  const LEUTE = { nova: 'Nova', kasimir: 'Trainer Kasimir', lindqvist: 'Dr. Lindqvist', rudi: 'Rudi, Kommentator', juno: 'Juno' };
  const STIEFEL = [
    { key: 'frosch', name: 'Frosch', unter: 'Kurze Sprünge, um 25 Meter', text: 'Breite Sohlen, sanfter Absprung. Damit fangen hier alle an.' },
    { key: 'kaenguru', name: 'Känguru', unter: 'Weite Sprünge, um 50 Meter', text: 'Zwei starke Federn. Die Stiefel der meisten Profis.' },
    { key: 'floh', name: 'Floh', unter: 'Riesensprünge, um 100 Meter', text: 'Klein, aber gewaltig. Auf der Erde sind sie verboten.' },
  ];
  const BUGGYS = [
    { key: 'kaefer', name: 'Käfer', unter: 'Klein und wendig', text: 'Zwei Sitze, vier Räder, null Stauraum. Passt fast überall durch.' },
    { key: 'fuchs', name: 'Wüstenfuchs', unter: 'Breit und schnell', text: 'Lange Federn, großer Motor. Der Liebling der Marsfans.' },
    { key: 'mammut', name: 'Mammut', unter: 'So groß wie ein Haus', text: 'Sechs Räder und ein eigenes Treppenhaus. Fliegt trotzdem.' },
  ];
  return { LEUTE, STIEFEL, BUGGYS };
})();
