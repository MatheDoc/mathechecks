'use strict';
/* Stufen und Kapitel von „Unter Null“ (docs/plattform/unter-null-kapitelplan.md). Der key eines Kapitels ist zugleich sein Ordner und ändert sich nie: Daran hängt der gespeicherte Stand. */
const LF = n => 'analysis__lineare-funktionen__' + String(n).padStart(2, '0');
const SPIEL = Spiel({
  key: 'unter-null-1', marke: 'Unter <i>Null</i>', titel: 'Unter <i>Null</i>', gebiet: 'Lineare Funktionen', guthaben: 500,
  text: 'Ein U-Boot meldet sich nicht mehr. Du sitzt im Leitstand des Rettungsschiffs und siehst nur, was Sonar, Tiefenmesser und Funk hergeben. Die Meeresoberfläche ist deine Null. Sag der Crew, was wann zu tun ist.',
  stufen: [
    { name: 'Der Abstieg', thema: 'Was gleichmäßig sinkt, lässt sich vorhersagen.', kapitel: [
      { key: 'funkstille', title: 'Funkstille', kurz: 'Das Boot sinkt und schweigt. Wann erreicht es den Grund, und wie groß wird das Suchgebiet?', checks: [LF(1), LF(4), LF(5), LF(6), LF(9)] },
      { key: 'luft', title: 'Die Luft wird knapp', kurz: 'Der Vorrat sinkt. Wie viel darf die Besatzung verbrauchen, bis alle draußen sind?', checks: [LF(3), LF(5), LF(7), LF(9), LF(10)] },
    ] },
    { name: 'Der Grund', thema: 'Zwei Geraden, ein Treffpunkt. Und dann wieder hinauf.', kapitel: [
      { key: 'rendezvous', title: 'Das Rendezvous', kurz: 'Kapsel und Boot müssen zur selben Zeit in derselben Tiefe sein. Wann geht es los?', checks: [LF(2), LF(5), LF(7), LF(8), LF(10)] },
      { key: 'auftauchen', title: 'Auftauchen', kurz: 'Zu schnell ist gefährlich, zu langsam reicht die Luft nicht. Welches Tempo passt?', checks: [LF(5), LF(8), LF(9), LF(10)] },
    ] },
  ],
  /* Texte der Links ins Training */
  checks: {
    [LF(1)]: 'Lineare Funktionen 1: Lineare Zusammenhänge erkennen',
    [LF(2)]: 'Lineare Funktionen 2: Graphen zuordnen',
    [LF(3)]: 'Lineare Funktionen 3: Gleichung aus dem Graphen',
    [LF(4)]: 'Lineare Funktionen 4: Wertetabelle und Gleichung',
    [LF(5)]: 'Lineare Funktionen 5: Gleichung aus zwei Punkten',
    [LF(6)]: 'Lineare Funktionen 6: Funktionswerte und Punktprobe',
    [LF(7)]: 'Lineare Funktionen 7: Nullstellen und Vorzeichen',
    [LF(8)]: 'Lineare Funktionen 8: Schnittpunkte und Lage',
    [LF(9)]: 'Lineare Funktionen 9: Sachsituation modellieren',
    [LF(10)]: 'Lineare Funktionen 10: Sachsituationen vergleichen',
  },
});
