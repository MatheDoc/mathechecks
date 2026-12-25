'use strict';
/* Güter, Stationen und Schreibweisen des Außenpostens, ohne Oberfläche. Braucht kern.js und matrizen.js. */
const Posten = (() => {
  const { NB, zahl, tz } = Kern, { sum, spalte, mal, det3 } = Matrizen;
  const ROH = [{ n: 'Erz', lager: 'Erzlager', tun: 'einschmelzen' }, { n: 'Eis', lager: 'Eislager', tun: 'auftauen' }, { n: 'Silikat', lager: 'Silikatlager', tun: 'trocknen' }];
  /* von: Herkunft eines Pfeils im Diagramm („2 vom Träger“) */
  const TEILE = [{ e: 'Träger', m: 'Träger', von: 'vom Träger' }, { e: 'Zelle', m: 'Zellen', von: 'von der Zelle' }, { e: 'Paneel', m: 'Paneele', von: 'vom Paneel' }];
  const MODULE = [{ e: 'Wohnmodul', m: 'Wohnmodule', d: 'Wohnmodulen' }, { e: 'Labormodul', m: 'Labormodule', d: 'Labormodulen' }];
  /* Beim Abbau der Station (abflug) sind es vier Sorten; k: Kurzform für Tabellen und Aufzählungen */
  const MODULE4 = [...MODULE, { e: 'Solarmodul', m: 'Solarmodule', d: 'Solarmodulen' }, { e: 'Dockmodul', m: 'Dockmodule', d: 'Dockmodulen' }].map(x => ({ ...x, k: x.e.replace('modul', '') }));
  /* Auswahl der Stufe Mondwerft, in allen ihren Kapiteln dieselbe. Die Zahlenbereiche stehen in den Kapiteln. */
  const STATIONEN = [
    { key: 'farside', name: 'Observatorium Farside', kurz: 'Farside', unter: 'Eine Handvoll Module', text: 'Ein paar Leute und ein großes Teleskop auf der Rückseite des Mondes.' },
    { key: 'tycho', name: 'Basis Tycho', kurz: 'Tycho', unter: 'Ein bis zwei Dutzend Module', text: 'Forschungsbasis am Kraterrand. Es wird langsam eng.' },
    { key: 'kepler', name: 'Siedlung Kepler', kurz: 'Kepler', unter: 'Mehr als fünfzig Module', text: 'Die größte Siedlung auf dem Mond. Hier wird in Straßenzügen bestellt.' },
  ];
  /* Auswahl der Stufe Asteroidengürtel */
  const ASTEROIDEN = [
    { key: 'gaspra', name: 'Gaspra', kurz: 'Gaspra', unter: 'Kleiner Stützpunkt', text: 'Ein Brocken von knapp 20 Kilometern Länge. Hier kennt jeder jeden.' },
    { key: 'ida', name: 'Ida', kurz: 'Ida', unter: 'Mittlere Station', text: 'Gut 50 Kilometer lang und mit einem eigenen kleinen Mond.' },
    { key: 'vesta', name: 'Vesta', kurz: 'Vesta', unter: 'Große Station', text: 'Über 500 Kilometer Durchmesser. Einer der größten Körper im Gürtel.' },
  ];
  const mod = (n, j) => `${zahl(n)} ${n === 1 ? MODULE[j].e : MODULE[j].m}`, module = v => `${mod(v[0], 0)} und ${mod(v[1], 1)}`, teil = (n, k) => `${zahl(n)} ${n === 1 ? TEILE[k].e : TEILE[k].m}`;
  const t = x => zahl(x) + NB + 't';
  /* Zeile mal Spalte in TeX: 0·2 + 3·1 + 1·3; ohne die Summanden mit 0 */
  const zeile = (a, b) => a.map((x, i) => [x, b[i]]).filter(([x, y]) => x && y).map(([x, y]) => `${tz(x)}\\cdot ${tz(y)}`).join('+');
  /* Baupläne einer Partie: RZ (Rohstoffe je Bauteil), ZE (Bauteile je Modul) und RE = RZ·ZE. z: Zufall aus Kern.zufall */
  function welt(z) {
    for (;;) {
      const mat = (n, m, hi) => Array.from({ length: n }, () => Array.from({ length: m }, () => z.aus(0, hi))), RZ = mat(3, 3, 5), ZE = mat(3, 2, 3), nullen = RZ.flat().filter(x => !x).length;
      const gleich = (a, b) => a.join() === b.join();
      if (nullen < 2 || nullen > 3 || det3(RZ) === 0 || ZE.flat().filter(x => !x).length > 1 || ZE.some(r => !sum(r)) || [0, 1, 2].some(i => gleich(RZ[i], spalte(RZ, i)))) continue;
      if (gleich(spalte(ZE, 0), spalte(ZE, 1)) || gleich(ZE[0], ZE[1]) || gleich(ZE[1], ZE[2]) || gleich(ZE[0], ZE[2])) continue;
      const RE = mal(RZ, ZE); if (RE.flat().some(x => x < 2) || RE.some(r => r[0] === r[1])) continue;
      /* genug Stoff für die Fragen: Einträge über 1, ein Rohstoff mit mehreren Wegen in ein Modul, ein Bauteil in beiden Modulen */
      if (!ZE.flat().some(x => x > 1) || !ZE.some(r => r[0] && r[1]) || !RZ.some((r, i) => r.some((x, j) => x > 1 && x !== RZ[j][i])) || !RZ.some(r => [0, 1].some(j => r.filter((x, k) => x && ZE[k][j]).length > 1))) continue;
      return { RZ, ZE, RE };
    }
  }
  const cr = x => zahl(x) + NB + (x === 1 ? 'Credit' : 'Credits');
  return { ROH, TEILE, MODULE, MODULE4, STATIONEN, ASTEROIDEN, module, teil, t, zeile, cr, welt };
})();
