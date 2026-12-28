'use strict';
/* Unter Null, ohne Browser: Personen und die Auswahl beider Stufen. Zu jeder Kapsel gehört ein U-Boot (boot). */
const Crew = (() => {
  const LEUTE = { brandt: 'Kapitänin Brandt', sina: 'Sina, Sonar', mats: 'Mats, Kran und Kapsel', okafor: 'Dr. Okafor' };
  const BOOTE = [
    { key: 'seepferd', name: 'Seepferd', unter: 'Küste, um 100 Meter', text: 'Zwei Plätze, große Scheiben. Eigentlich nur für Riffe gedacht.', die: 'die Seepferd', Die: 'Die Seepferd', der: 'der Seepferd' },
    { key: 'nautika', name: 'Nautika', unter: 'Kontinentalhang, um 700 Meter', text: 'Das Forschungsboot der Universität, fünf Leute an Bord.', die: 'die Nautika', Die: 'Die Nautika', der: 'der Nautika' },
    { key: 'leviathan', name: 'Leviathan', unter: 'Tiefsee, um 4 000 Meter', text: 'Ein stählerner Riese für den tiefsten Grund.', die: 'die Leviathan', Die: 'Die Leviathan', der: 'der Leviathan' },
  ];
  const KAPSELN = [
    { key: 'boje', name: 'Boje', unter: 'Küste, für die Seepferd', text: 'Rund, leicht und wendig. Zwei passen hinein, wenn sie sich mögen.', boot: 0 },
    { key: 'glocke', name: 'Glocke', unter: 'Kontinentalhang, für die Nautika', text: 'Die klassische Taucherglocke, nur mit Heizung und Funk.', boot: 1 },
    { key: 'lot', name: 'Lot', unter: 'Tiefsee, für die Leviathan', text: 'Schwer wie ein Lastwagen und dafür gebaut, sehr schnell zu sinken.', boot: 2 },
  ].map(k => ({ ...k, boot: BOOTE[k.boot] }));
  return { LEUTE, BOOTE, KAPSELN };
})();
