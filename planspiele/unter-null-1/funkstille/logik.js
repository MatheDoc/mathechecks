'use strict';
/* Funkstille, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, fn.js und crew.js. Höhen in m zum Meeresspiegel (darunter negativ), t in Minuten.
   Sonde s(t) = ms·t + bs, hängt am Kran, bs > 0. Boot f(t) = m·t + b aus zwei Ortungen (t1 | h1), (t2 | h2); Grund bei −G nach T Minuten. Das Flugzeug braucht w Minuten: Notruf spätestens in Minute N.
   Danach treibt das Boot mit c km/h in unbekannter Richtung. Geplant war die Suche nach z1 Stunden; jetzt sind es u Stunden bis jetzt und S km Anfahrt mit V km/h, zusammen z2. Ein Suchboot schafft A0 km²: B Boote. */
const Funkstille = (() => {
  const { NB, GROSS, tz } = Kern, { r, kurz, mit, kl, lin, ein, rund, frage, stufeGanz, mitte, weit, tabelle, mische } = Fn;
  const FAELLE = { flotte: ['spaeter', 'frueher'] };
  const ZAHLEN = {
    seepferd: { v: [1.5, 2, 2.5, 3, 3.5], G: [90, 150, 1], b: [12, 28, 1], c: [.4, .5, .6, .7], A0: [1, 1.5, 2] },
    nautika: { v: [12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24], G: [560, 880, 1], b: [90, 190, 1], c: [1.2, 1.3, 1.4, 1.6, 1.7], A0: [8, 10, 12] },
    leviathan: { v: [70, 75, 80, 85, 90, 95, 105, 110], G: [3300, 4700, 10], b: [500, 1000, 10], c: [2.2, 2.3, 2.4, 2.6, 2.7], A0: [20, 25, 30] },
  };
  const met = x => mit(x, 'm'), min = x => mit(x, 'min'), std = x => mit(x, x === 1 ? 'Stunde' : 'Stunden'), qkm = (x, n = 1) => mit(x, 'km²', n), kmh = x => mit(x, 'km/h'), PI = Math.PI;

  /* vier Sonarspuren mit ungleichen Zeitabständen; art '': gleichmäßig, 'gleich': gleiche Schritte trotz ungleicher Zeiten, 'stockt': ein Wert passt nicht */
  function spuren(z, D) {
    const n = z.aus(1, 3), nr = mische(z, [0, 1, 2, 3]).slice(0, n);
    return [0, 1, 2, 3].map(i => {
      const t = z.einer([[0, 2, 6, 8], [0, 4, 6, 12], [0, 2, 8, 12], [0, 4, 10, 12], [0, 6, 8, 14]]), v = z.einer(D.v), h0 = -z.aus(...D.b), art = nr.includes(i) ? '' : z.einer(['gleich', 'stockt']);
      const weg = art === 'gleich' ? [0, 1, 2, 3].map(k => k * v * t[1]) : t.map((x, k) => v * (x + (art === 'stockt' && k === 2 ? (t[3] - t[2]) * .5 : 0)));
      return { nr: i + 1, t, h: weg.map(w => r(h0 - w)), v, art };
    });
  }
  /* sechs Größen zum Suchgebiet: wie wachsen sie mit der Zeit? */
  const GROESSEN = {
    linear: [['Radius', 'vom Mittelpunkt zum Rand', 'r = c·t'], ['Durchmesser', 'einmal quer hindurch', 'd = 2c·t'], ['Umfang', 'einmal außen herum', 'U = 2πc·t']],
    quadratisch: [['Kreisfläche', 'das ganze Suchgebiet', 'A = πc²·t²'], ['Kartenfläche', 'kleinste quadratische Karte, auf die es passt', 'A = 4c²·t²']],
    fest: [['Tempo', 'der Strömung', 'c bleibt gleich']],
  };
  function partie(key, seed, wunsch, letzte) {
    const f = Kern.fall(FAELLE, seed, wunsch, letzte), D = ZAHLEN[key], boot = Crew.BOOTE.find(b => b.key === key), spaeter = f.flotte === 'spaeter';
    return Fn.ziehe(seed, z => {
      const v = z.einer(D.v), m = -v, b = -z.aus(...D.b), G = z.aus(...D.G), T = (-G - b) / m, w = z.aus(4, 9), N = Math.floor(T - w); if (T < 26 || T > 52 || !mitte(T)) return null;
      const t1 = z.aus(3, 5), t2 = z.aus(8, 12), h1 = r(m * t1 + b), h2 = r(m * t2 + b), prop = Math.floor(G * t2 / -h2 - w); if (!weit(prop, N, .14, 3) || prop < 3) return null;
      const vs = z.einer(D.v.filter(x => x !== v)), bs = z.aus(5, 12), ts = z.einer([[4, 10, 14], [6, 10, 18], [4, 12, 16], [6, 14, 18]]), hs = ts.map(t => r(bs - vs * t)); if (hs[0] >= 0) return null;
      const P = z.aus(Math.max(4, Math.round(G / 25)), Math.round(G / 12));
      const c = z.einer(D.c), A0 = z.einer(D.A0), z1 = z.aus(spaeter ? 4 : 8, spaeter ? 7 : 11) / 2, u = z.aus(1, 3) / 2, V = z.aus(4, 9) * 5, weg = z.aus(2, 10) / 2, S = r(V * weg), z2 = u + weg; if (S !== Math.round(S) || (spaeter ? z2 < z1 + 1 : z2 > z1 - 1)) return null;
      const A1 = PI * (c * z1) ** 2, A2 = PI * (c * z2) ** 2, n = A2 / A0, B = Math.ceil(n), matsB = Math.ceil(A1 * z2 / z1 / A0); if (B < 4 || B > 28 || !mitte(n) || !weit(matsB, B, .16, 2)) return null;
      const gr = mische(z, [...GROESSEN.linear.map(x => ['linear', x]), ...GROESSEN.quadratisch.map(x => ['quadratisch', x]), ['fest', GROESSEN.fest[0]]]).map(([art, [name, text, formel]], i) => ({ nr: i + 1, art, name, text, formel }));
      return { ...f, boot, v, m, b, G, T, w, N, t1, t2, h1, h2, prop, ms: -vs, bs, ts, hs, P, c, A0, z1, u, V, S, z2, A1, A2, n, B, matsB, gr, spur: spuren(z, D), frageArt: z.einer(['linear', 'quadratisch']) };
    });
  }
  const tiefe = (s, t) => r(s.m * t + s.b), flaeche = (s, t) => PI * (s.c * t) ** 2;

  function fragen(s) {
    const { ms, bs, ts, hs, P, c, z1, A1, gr, spur, frageArt, boot } = s, glatt = spur.filter(x => !x.art).map(x => x.nr), Q = gr.filter(x => x.art === frageArt).map(x => x.nr), d = (P - 1) * 10;
    return [
      frage({ id: 'sonde', wer: 'sina', einheit: 'm', soll: r(hs[0] - hs[1]), betrag: true, bekannt: [[hs[0], 'die Höhe bei der ersten Messung'], [hs[1], 'die Höhe bei der zweiten Messung'], [-hs[1], 'die Tiefe bei der zweiten Messung'], [-ms, 'der Weg in einer einzigen Minute'], [r(-hs[0] - hs[1]), 'die Summe der beiden Tiefen']],
        frage: 'Wir lassen am Kran eine Messsonde hinunter, sie sinkt gleichmäßig. Um wie viele Meter ist sie zwischen den ersten beiden Messungen gesunken?', tipp: 'Gesucht ist der Unterschied zwischen den beiden Höhen.', weg: `$${tz(hs[0])}-(${tz(hs[1])})=${tz(r(hs[0] - hs[1]))}$`, merke: `In ${min(ts[1] - ts[0])} sinkt die Sonde ${met(r(hs[0] - hs[1]))}` }),
      frage({ id: 'spuren', wer: 'brandt', wert: GROSS, antippen: true, dinge: ['Spur', 'Spuren'], tol: 0, soll: glatt, frage: 'Ein Boot ohne Antrieb sinkt gleichmäßig, ein Wal nicht. Welche der vier Sonarspuren können von einem Boot stammen?',
        tipp: 'Teile für jedes Stück die Änderung der Höhe durch die Zeit. Bei einem linearen Zusammenhang kommt überall dasselbe heraus. Achtung, die Zeitabstände sind verschieden.',
        weg: spur.map(x => `Spur${NB}${x.nr}: ${[1, 2, 3].map(i => `$${rund(r((x.h[i] - x.h[i - 1]) / (x.t[i] - x.t[i - 1])), 1).replace(/^=/, '')}$`).join('; ')} Meter je Minute, ${x.art ? 'kein Boot' : 'gleichmäßig'}.`).join('<br>'), merke: `Gleichmäßig ${glatt.length === 1 ? 'sinkt nur Spur' : 'sinken die Spuren'} ${Kern.und(glatt)}` }),
      frage({ id: 'gleichung', wer: 'sina', wert: GROSS, felder: ['m =', 'b ='], soll: [ms, bs], bekannt: [[[bs, ms], 'die beiden Zahlen, aber vertauscht'], [[-ms, bs], 'die richtigen Zahlen, aber die Sonde würde steigen'], [[ms, hs[0]], 'die richtige Steigung, aber die erste Messung statt des Startwerts'], [[ms, -bs], 'fast alles richtig. Prüfe, ob die Sonde über oder unter Wasser gestartet ist'], [[r(hs[1] - hs[0]), bs], 'der Weg zwischen zwei Messungen und der Startwert']],
        frage: 'Zurück zur Sonde. Ich will ihre Höhe für jeden Zeitpunkt $t$ in Minuten kennen. Wie lautet die Gleichung $s(t)=m\\cdot t+b$?', tipp: '$m$ sagt, um wie viele Meter sich die Höhe in einer Minute ändert. Sinkt etwas, ist $m$ negativ. Für $b$ setzt du eine Messung ein.',
        weg: `$m=\\frac{${tz(hs[1])}-(${tz(hs[0])})}{${ts[1]}-${ts[0]}}=${tz(ms)}$. Einsetzen: $${tz(hs[0])}=${ein(ms, 0, ts[0])}+b$, also $b=${bs}$. Damit ist $s(t)=${lin(ms, bs)}$. Der Kran hält die Sonde am Anfang ${met(bs)} über dem Wasser.`, merke: `Sonde: $s(t)=${lin(ms, bs)}$` }),
      frage({ id: 'druck', wer: 'mats', einheit: 'm', soll: d, bekannt: [[P * 10, 'die Tiefe, wenn man den Luftdruck an der Oberfläche vergisst'], [r(.1 * P + 1), 'der Druck, wenn man die Zahl für die Tiefe einsetzt'], [(P + 1) * 10, 'die Tiefe, wenn man das 1 bar dazuzählt']],
        frage: `Deine Gleichung sagt, wie schnell die Sonde sinkt. Ich muss am Kran aber wissen, wann Schluss ist, sonst zerdrückt sie das Wasser. Oben herrscht 1${NB}bar Druck, je 10${NB}m Tiefe kommt 1${NB}bar dazu. Mehr als ${mit(P, 'bar')} hält die Sonde nicht aus. In welcher Tiefe ist das erreicht?`, tipp: `Für die Tiefe $x$ in Metern gilt $p(x)=0{,}1x+1$. Setze ${P} gleich und forme um.`, weg: `$0{,}1x+1=${P}$, also $0{,}1x=${P - 1}$ und $x=${tz(d)}$`, merke: `${mit(P, 'bar')} herrschen in ${met(d)} Tiefe` }),
      /* ---------- Das Boot ist vom Sonar verschwunden ---------- */
      frage({ zwei: true, id: 'radius', wer: 'sina', einheit: 'km', soll: r(c * z1), bekannt: [[r(2 * c * z1), 'der Durchmesser'], [r(c), 'der Weg in einer Stunde']], frage: `${boot.Die} treibt mit ${kmh(c)}, wir wissen nur nicht, wohin. Wie viele Kilometer kann sie nach ${std(z1)} höchstens entfernt sein?`, tipp: 'Das Tempo bleibt gleich. Der Weg wächst also linear mit der Zeit.', weg: `$r=${tz(c)}\\cdot ${tz(z1)}=${tz(r(c * z1))}$`, merke: `Nach ${std(z1)}: Radius ${mit(r(c * z1), 'km')}` }),
      frage({ zwei: true, id: 'wachstum', wer: 'brandt', wert: GROSS, antippen: true, dinge: ['Größe', 'Größen'], tol: 0, soll: Q, frage: `Das Suchgebiet ist ein Kreis, der immer größer wird. Welche dieser Größen wachsen ${frageArt} mit der Zeit?`, tipp: `Überlege, was bei doppelter Zeit passiert. Der Radius wird doppelt so groß. Was sich mit ihm verdoppelt, wächst linear. Was viermal so groß wird, wächst quadratisch.`,
        weg: gr.map(x => `${x.name}: ${x.art === 'fest' ? 'bleibt gleich, wächst also gar nicht' : `${x.formel}, ${x.art}`}.`).join('<br>'), merke: `${frageArt === 'linear' ? 'Linear' : 'Quadratisch'} wachsen: ${Kern.und(gr.filter(x => x.art === frageArt).map(x => x.name))}` }),
      frage({ zwei: true, id: 'riff', wer: 'sina', einheit: 'h', soll: z1 + 2, bekannt: [[r(c * c * (z1 + 2)), 'Weg mal Tempo statt Weg durch Tempo'], [r(1 / (z1 + 2)), 'Tempo durch Weg statt Weg durch Tempo'], [2, 'die Zeit nach dem geplanten Beginn der Suche']], frage: `Auf der Seekarte ist ein Riff, ${mit(r(c * (z1 + 2)), 'km')} von der letzten Position entfernt. Nach wie vielen Stunden könnte ${boot.die} frühestens dort sein?`, tipp: 'Die Strömung schafft in jeder Stunde gleich viele Kilometer. Wie oft passen sie in die Entfernung?', weg: `$${tz(c)}t=${tz(r(c * (z1 + 2)))}$, also $t=${tz(z1 + 2)}$`, merke: `Riff: frühestens nach ${std(z1 + 2)}` }),
      frage({ zwei: true, id: 'flaeche', wer: 'mats', einheit: 'km²', nk: 1, tol: Math.max(.06, .002 * A1), soll: A1, bekannt: [[2 * PI * c * z1, 'der Umfang'], [PI * c * z1, 'der Wert ohne das Quadrat'], [(c * z1) ** 2, 'der Wert ohne π'], [4 * A1, 'die Fläche mit dem Durchmesser statt mit dem Radius']], frage: `Dann rechne ich mal mit dem alten Plan. Wie viele Quadratkilometer hätten wir nach ${std(z1)} absuchen müssen?`, tipp: 'Die Fläche eines Kreises ist $A=\\pi r^2$. Im Taschenrechner schreibst du „pi“.', weg: `$A=\\pi\\cdot ${tz(r(c * z1))}^2\\approx ${tz(A1, 1)}$`, merke: `Nach ${std(z1)}: ${qkm(A1)}` }),
    ];
  }

  const T1 = x => +x.toFixed(1);
  const E1 = {
    id: 'notruf', soll: s => s.N, rat: s => s.prop, schlecht: s => s.prop, werte: (s, x) => ({ x, da: x + s.w, stufe: stufeGanz(x, s.N, -1) }), fehler: s => ({ Mats: s.prop, 'Flugzeit vergessen': Math.floor(s.T), 'aufgerundet': s.N + 1 }),
    bericht(s, e) {
      const { m, b, G, T, w, N, boot } = s, rest = T - e.da, h = tiefe(s, e.da);
      return { kopf: e.stufe === 'gut' ? 'Flugzeug da, Boot noch auf dem Schirm.' : rest < 0 ? e.stufe === 'brauchbar' ? 'Ein paar Sekunden zu spät.' : 'Das Boot ist schon am Grund.' : e.stufe === 'brauchbar' ? 'Rechtzeitig, mit etwas Leerlauf.' : 'Viel zu früh gerufen.',
        wahl: `Der Notruf geht in Minute ${e.x} raus, das Flugzeug ist in Minute ${e.da} da.${e.x === s.prop ? ` Das war der Vorschlag von Mats. Er hat so gerechnet, als wäre ${boot.die} an der Oberfläche losgesunken.` : ''}`,
        satz: rest < 0 ? `${boot.Die} liegt da schon seit ${min(T1(-rest))} zwischen den Felsen. ${e.stufe === 'brauchbar' ? 'Sina hat die letzte Position zum Glück noch notiert.' : 'Das Flugzeug wirft seine Bojen auf gut Glück ab.'}` : e.stufe === 'gut' ? `Das Boot ist in dem Moment bei ${met(T1(h))}. Bis zum Grund bleibt weniger als eine Minute.` : `Das Flugzeug kreist noch ${min(T1(rest))}, bis das Boot unten ist. ${e.stufe === 'brauchbar' ? 'Das verkraftet der Tank.' : 'Dafür reicht der Treibstoff nicht, es muss vorher umkehren.'}`,
        titel: 'Wann muss der Notruf raus?', spalten: ['', 'Notruf', 'Flugzeug da', 'Boot dann bei'], zeilen: tabelle([[e.x, 'deine Wahl'], [N, 'passt'], [s.prop, 'Mats']], x => [`Minute${NB}${x}`, `Minute${NB}${x + w}`, x + w > T ? 'am Grund' : met(T1(tiefe(s, x + w)))]),
        rechnung: `Aus den Ortungen: $f(t)=${lin(m, b)}$. Grund: $${lin(m, b)}=-${tz(G)}$, also $t${rund(T, 2)}$. Minus ${w} Minuten Flug: $${tz(T - w, 2)}$, abgerundet Minute ${N}.` };
    },
  };
  const E2 = {
    id: 'boote', soll: s => s.B, rat: s => s.matsB, schlecht: s => s.matsB, werte: (s, x) => ({ x, stufe: stufeGanz(x, s.B, 1), schafft: x * s.A0 }), fehler: s => ({ Mats: s.matsB, 'alter Plan': Math.ceil(s.A1 / s.A0), 'Zeit bis jetzt vergessen': Math.ceil(flaeche(s, s.S / s.V) / s.A0), 'Umfang statt Fläche': Math.ceil(2 * PI * s.c * s.z2 / s.A0) }),
    bericht(s, e) {
      const { A2, B, A0, c, u, S, V, z2, boot } = s, fehlt = A2 - e.schafft, ant = Math.min(100, Math.round(100 * e.schafft / A2));
      return { kopf: e.stufe === 'gut' ? 'Gefunden!' : fehlt > 0 ? e.stufe === 'brauchbar' ? 'Fast alles abgesucht.' : 'Zu viele weiße Flecken.' : e.stufe === 'brauchbar' ? 'Gefunden, mit etwas Gedränge.' : 'Gefunden, aber viel zu viele Boote.', wahl: `Du schickst ${mit(e.x, e.x === 1 ? 'Suchboot' : 'Suchboote')} los.${e.x === s.matsB && e.stufe !== 'gut' ? ' Das war der Vorschlag von Mats. Er hat die Fläche so wachsen lassen wie die Zeit. Sie wächst aber quadratisch.' : ''}`,
        satz: fehlt > 0 ? `Sie schaffen ${ant}${NB}% des Gebiets. ${boot.Die} ${e.stufe === 'brauchbar' ? 'liegt zum Glück im abgesuchten Teil.' : 'bleibt verschwunden, bis Sina ein leises Klopfen hört. Glück gehabt.'}` : e.stufe === 'daneben' ? `${mit(B, 'Boote')} hätten gereicht. Der Hafen fragt, wer heute die Fähren begleitet.` : `Kein Winkel bleibt offen. Um 4${NB}Uhr meldet das letzte Boot: Klopfzeichen von unten.`,
        titel: 'Wie viele Boote braucht ihr?', spalten: ['', 'Boote', 'schaffen', 'Suchgebiet'], zeilen: tabelle([[e.x, 'deine Wahl'], [B, 'passt'], [s.matsB, 'Mats']], x => [String(x), qkm(x * A0), qkm(A2)]),
        rechnung: `Zeit: $${tz(u)}+\\frac{${S}}{${V}}=${tz(z2)}$ Stunden. Radius: $${tz(c)}\\cdot ${tz(z2)}=${tz(r(c * z2))}$. Fläche: $\\pi\\cdot ${tz(r(c * z2))}^2\\approx ${tz(A2, 1)}$. Geteilt durch ${kurz(A0)}: $${tz(s.n, 2)}$, aufgerundet ${B}.` };
    },
  };
  return { LEUTE: Crew.LEUTE, FAELLE, OBJEKTE: Crew.BOOTE, partie, fragen, rueckmeldung: Fn.rueckmeldung, tiefe, flaeche, met, min, std, qkm, kmh, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Funkstille;
