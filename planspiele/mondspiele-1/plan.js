'use strict';
/* Stufen und Kapitel der „Mondspiele“ (docs/plattform/mondspiele-kapitelplan.md). Der key eines Kapitels ist zugleich sein Ordner und ändert sich nie: Daran hängt der gespeicherte Stand. */
const QF = n => 'analysis__quadratische-funktionen__' + String(n).padStart(2, '0');
const SPIEL = Spiel({
  key: 'mondspiele-1', marke: 'Mond<i>spiele</i>', titel: 'Mond<i>spiele</i>', gebiet: 'Quadratische Funktionen', guthaben: 500,
  text: 'Olympia 2084 findet auf dem Mond statt. Hier wiegst du nur ein Sechstel, jeder Sprung wird riesig, und weil es keine Luft gibt, ist jede Flugbahn genau eine Parabel. Du sorgst dafür, dass Matten, Bälle und Buggys dort landen, wo sie hingehören.',
  stufen: [
    { name: 'Das Stadion', thema: 'Wer die Parabel kennt, weiß, wo der Sprung endet.', kapitel: [
      { key: 'riesensatz', title: 'Der Riesensatz', kurz: 'Nova springt weiter als je zuvor. Wo muss die Matte liegen, und wo greift sie im Flug die Fackel?', checks: [QF(1), QF(5), QF(6), QF(7), QF(8), QF(9)] },
      { key: 'korb', title: 'Der hohe Korb', kurz: 'Basketball auf dem Mond: Wie hoch muss der Ball steigen, und wie kommt er am Blockroboter vorbei?', checks: [QF(2), QF(7), QF(9), QF(10), QF(11)] },
    ] },
    { name: 'Der Mars', thema: 'Neuer Planet, neue Parabeln. Hier wird das Finale gefahren.', kapitel: [
      { key: 'canyon', title: 'Der Canyonsprung', kurz: 'Erst unter dem Felsbogen durch, dann über den Canyon. Wie hoch darf das Dach sein, und welches Tempo passt?', checks: [QF(1), QF(4), QF(5), QF(6), QF(9), QF(11)] },
      { key: 'doppel', title: 'Das Doppel', kurz: 'Zwei Buggys, zwei Flugbahnen, ein Staffelstab. Wo treffen sie sich, und wo passt das längste Banner hin?', checks: [QF(7), QF(8), QF(9), QF(10), QF(12)] },
    ] },
  ],
  /* Texte der Links ins Training */
  checks: {
    [QF(1)]: 'Quadratische Funktionen 1: Quadratische Zusammenhänge erkennen',
    [QF(2)]: 'Quadratische Funktionen 2: Graphen zuordnen',
    [QF(4)]: 'Quadratische Funktionen 4: Wertetabelle und Gleichung',
    [QF(5)]: 'Quadratische Funktionen 5: Nullstellen mit der pq-Formel',
    [QF(6)]: 'Quadratische Funktionen 6: Nullstellen ohne pq-Formel',
    [QF(7)]: 'Quadratische Funktionen 7: Funktionswerte und Punktprobe',
    [QF(8)]: 'Quadratische Funktionen 8: Schnittpunkte',
    [QF(9)]: 'Quadratische Funktionen 9: Scheitelpunktform und faktorisierte Form',
    [QF(10)]: 'Quadratische Funktionen 10: Gleichung aufstellen',
    [QF(11)]: 'Quadratische Funktionen 11: Bögen und Flugbahnen',
    [QF(12)]: 'Quadratische Funktionen 12: Optimierung',
  },
});
