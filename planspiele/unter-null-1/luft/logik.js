'use strict';
/* Die Luft wird knapp, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, fn.js und crew.js. Luftvorrat in % des vollen Tanks, t in Stunden seit dem Ausfall der Frischluft.
   l(t) = −a·t + b steht im Diagramm. Jetzt ist Stunde t0 mit L0 %. Die Kapsel dockt in Stunde A an, das Umsteigen dauert w: T = A + w. Dann sollen noch R % da sein. Der Regler darf höchstens auf rate stehen.
   Danach zwei Messungen (t3 | p3), (t4 | p4) mit l2(t) = −m2·t + b2. leck: Normalbetrieb m2, Ruhebetrieb q (langsamer), spätester Wechsel X. tank: Ruhebetrieb m2, Normalbetrieb q (schneller), frühester Wechsel X. */
const Luft = (() => {
  const { NB, GROSS, tz } = Kern, { r, kurz, mit, lin, ein, rund, frage, stufeGanz, mitte, weit, tabelle } = Fn;
  const FAELLE = { lage: ['leck', 'tank'] };
  const ZAHLEN = {
    seepferd: { sx: 2, a: [2.5, 5], T: [26, 38], w: [1, 1] }, nautika: { sx: 5, a: [1, 2.2], T: [42, 66], w: [2, 3] }, leviathan: { sx: 10, a: [.5, 1.1], T: [90, 140], w: [4, 6] },
  };
  const pro = x => mit(x, '%'), std = x => mit(x, x === 1 ? 'Stunde' : 'Stunden'), jeStd = x => `${pro(x)} je Stunde`;
  function partie(key, seed, wunsch, letzte) {
    const f = Kern.fall(FAELLE, seed, wunsch, letzte), D = ZAHLEN[key], boot = Crew.BOOTE.find(b => b.key === key), leck = f.lage === 'leck';
    return Fn.ziehe(seed, z => {
      const b = z.aus(8, 10) * 10, tg = z.aus(2, 5) * D.sx, pg = b - 10 * z.aus(1, 4), a = r((b - pg) / tg); if (a !== r(a, 2) || a < D.a[0] || a > D.a[1]) return null;
      const t0 = tg + z.aus(1, D.sx * 2), L0 = r(b - a * t0); if (L0 < 45 || L0 > 78 || t0 % D.sx === 0 || L0 !== r(L0, 1)) return null;
      const T = z.aus(...D.T), w = z.aus(...D.w), A = T - w, R = z.aus(8, 15), roh = (L0 - R) / (T - t0), N = Math.floor(roh * 100), rate = N / 100, mats = (b - R) / T; if (T - t0 < 10 || roh > .88 * a || roh < .4 * a || !mitte(roh * 100) || !weit(mats, roh, .12)) return null;
      const pw = z.aus(3, 7) * 5, tw = r((b - pw) / a); if (tw !== r(tw, 1) || tw <= t0) return null;
      const d = z.aus(12, 19) * 5, c = r(z.aus(5, 60) / 10 * (D.sx > 5 ? .5 : 1)), te = d / c, tl = b / a; if (te < t0 + 1 || te > tl * .9 || te < tl * .45) return null;
      /* nach dem Ereignis */
      const t3 = t0 + z.aus(1, Math.ceil(D.sx / 2)), t4 = t3 + z.aus(2, D.sx + 1), vor = L0 - roh * (t3 - t0), p3 = Math.round(vor + (leck ? -z.aus(0, 4) : z.aus(5, 14))), st = D.sx > 5 ? 20 : 10;
      const m2 = r(z.aus(2, 60) / st), q = r(z.aus(2, 60) / st), p4 = r(p3 - m2 * (t4 - t3)), b2 = r(p3 + m2 * t3), l2T = r(b2 - m2 * T); if (leck ? q > .6 * m2 || m2 < roh || m2 > 2.2 * a : m2 > .6 * q || q < .8 * a || q > 1.8 * a || m2 > roh) return null;
      const x = (b2 - R - q * T) / (m2 - q), X = leck ? Math.floor(x) : Math.ceil(x), mats2 = leck ? (b2 - R) / m2 : T - (p4 - R) / q, M2 = leck ? Math.floor(mats2) : Math.ceil(mats2);
      if (x < t4 + 2 || x > T - 3 || !mitte(x) || mats2 < t4 + 1 || mats2 > T - 1 || !weit(M2, X, .1, 2) || (leck ? l2T > R - 3 || Math.abs(l2T) < .5 || l2T < -70 : l2T < R + 5)) return null;
      return { ...f, boot, sx: D.sx, a, b, tg, pg, t0, L0, T, w, A, R, roh, N, rate, mats: Math.floor(mats * 100) / 100, pw, tw, c, d, te, tl, t3, t4, p3, p4, m2, q, b2, l2T, x, X, M2 };
    });
  }
  const l1 = (s, t) => r(s.b - s.a * t), l2 = (s, t) => r(s.b2 - s.m2 * t);
  /* Verlauf nach der Entscheidung */
  const nach1 = (s, x, t) => t <= s.t0 ? l1(s, t) : s.L0 - x * (t - s.t0), nach2 = (s, x, t) => t <= x ? l2(s, t) : l2(s, x) - s.q * (t - x);

  function fragen(s) {
    const { a, b, tg, pg, pw, tw, c, d, te, tl, t3, t4, p3, p4, m2, b2, T, l2T, R } = s, leck = s.lage === 'leck', D3 = r(p3 - p4);
    return [
      frage({ id: 'anfang', wer: 'okafor', einheit: '%', soll: b, bekannt: [[pg, 'der Vorrat beim zweiten Punkt'], [tg, 'eine Uhrzeit auf der waagerechten Achse']], frage: 'Hier Okafor. Unsere Frischluft ist ausgefallen, der Vorrat sinkt seitdem gleichmäßig. Ihr seht die Kurve auf dem Schirm. Wie voll war der Tank, als es anfing?', tipp: 'Angefangen hat es bei $t=0$. Lies dort die Höhe des Graphen ab.', weg: `Der Graph schneidet die senkrechte Achse bei $${b}$.`, merke: `Zu Beginn: ${pro(b)} Luft` }),
      frage({ id: 'gleichung', wer: 'brandt', wert: GROSS, felder: ['m =', 'b ='], soll: [-a, b], bekannt: [[[b, -a], 'die beiden Zahlen, aber vertauscht'], [[a, b], 'fast alles richtig. Prüfe, ob der Vorrat steigt oder sinkt'], [[r(-1 / a), b], 'der richtige Startwert, aber Zeit durch Luft statt Luft durch Zeit'], [[pg - b, b], 'der Startwert und der gesamte Verlust']], frage: 'Mit einer Kurve allein kann ich nicht planen. Wie lautet die Gleichung $l(t)=m\\cdot t+b$ für den Luftvorrat?', tipp: '$b$ kennst du schon. Für $m$ nimmst du die beiden markierten Punkte: Um wie viel ändert sich der Vorrat, und in wie vielen Stunden?',
        weg: `$m=\\frac{${pg}-${b}}{${tg}-0}=${tz(-a)}$ und $b=${b}$, also $l(t)=${lin(-a, b)}$.`, merke: `Luft: $l(t)=${lin(-a, b)}$` }),
      frage({ id: 'warnung', wer: 'okafor', einheit: 'h', soll: tw, bekannt: [[r(b - a * pw), 'der Vorrat, wenn man die Prozentzahl als Zeit einsetzt'], [r(pw / a), 'die Zeit, in der so viel Luft verbraucht wird'], [r(tw - s.t0), 'die Zeit von jetzt an. Gezählt wird ab dem Ausfall']], frage: `Bei ${pro(pw)} schlägt hier unten der Alarm an. Ich will die anderen vorwarnen. In welcher Stunde ist das, wenn wir so weiteratmen?`, tipp: `Setze die Gleichung gleich ${pw} und forme nach $t$ um.`, weg: `$${lin(-a, b)}=${pw}$, also $${lin(-a, 0)}=${pw - b}$ und $t=${tz(tw)}$`, merke: `Alarm bei ${pro(pw)}: Stunde ${kurz(tw)}` }),
      frage({ id: 'akku', wer: 'mats', wert: GROSS, einheit: 'h', nk: 1, soll: tl - te, bekannt: [[te, 'der Zeitpunkt, zu dem der Akku leer ist'], [tl, 'der Zeitpunkt, zu dem die Luft verbraucht ist'], [b - d, 'der Unterschied am Anfang']], frage: `Im Dunkeln umsteigen? Bloß nicht. Der Bordcomputer meldet für den Akku $e(t)=${lin(-c, d)}$, auch in Prozent und mit derselben Uhr. Wie viele Stunden früher als die Luft ist er leer, wenn alles so weiterläuft?`, tipp: 'Gesucht sind zwei Nullstellen: Wann ist $e(t)=0$, wann ist $l(t)=0$? Dann der Unterschied.',
        weg: `Akku: $${lin(-c, d)}=0$, also $t${rund(te, 2)}$. Luft: $${lin(-a, b)}=0$, also $t${rund(tl, 2)}$. Unterschied: $${tz(tl - te, 1)}$ Stunden.`, merke: `Der Akku ist ${mit(tl - te, 'h', 1)} früher leer als die Luft` }),
      /* ---------- Leck oder Ersatztank ---------- */
      frage({ zwei: true, id: 'tempo', wer: 'okafor', einheit: '% je Stunde', soll: m2, betrag: true, bekannt: [[D3, 'der Verlust zwischen den beiden Messungen'], [a, 'der Verbrauch ganz am Anfang'], [r((t4 - t3) / D3), 'Zeit durch Luft statt Luft durch Zeit']], frage: `Ich habe zweimal gemessen: ${pro(p3)} in Stunde ${t3}, ${pro(p4)} in Stunde ${t4}. Wie viel verlieren wir jetzt in jeder Stunde?`, tipp: 'Teile den Verlust durch die Zeit, die zwischen den Messungen liegt.', weg: `$\\frac{${tz(p3)}-${tz(p4)}}{${t4}-${t3}}=\\frac{${tz(D3)}}{${t4 - t3}}=${tz(m2)}$`, merke: `Jetzt sinkt der Vorrat um ${jeStd(m2)}` }),
      frage({ zwei: true, id: 'neu', wer: 'brandt', wert: GROSS, felder: ['m =', 'b ='], soll: [-m2, b2], bekannt: [[[-m2, p3], 'die richtige Steigung, aber eine Messung statt des Achsenabschnitts. In Stunde 0 galt sie nicht'], [[-m2, p4], 'die richtige Steigung, aber eine Messung statt des Achsenabschnitts. In Stunde 0 galt sie nicht'], [[-m2, b], 'die richtige Steigung, aber der alte Startwert'], [[m2, b2], 'fast alles richtig. Prüfe, ob der Vorrat steigt oder sinkt']], frage: 'Dann ist die alte Gleichung wertlos. Wie lautet die neue, $n(t)=m\\cdot t+b$? Die Uhr läuft weiter wie bisher.', tipp: 'Die Steigung hast du. Setze eine Messung ein und forme nach $b$ um. Dass $b$ nie wirklich gemessen wurde, macht nichts.',
        weg: `$m=${tz(-m2)}$. Einsetzen: $${tz(p3)}=${ein(-m2, 0, t3)}+b$, also $b=${tz(b2)}$. Damit ist $n(t)=${lin(-m2, b2)}$.`, merke: `Neu: $n(t)=${lin(-m2, b2)}$` }),
      frage({ zwei: true, id: 'schicht', wer: 'okafor', einheit: '%', soll: r(4 * m2), betrag: true, bekannt: [[m2, 'der Verlust in einer einzigen Stunde'], [r(p4 - 4 * m2), 'der Vorrat danach, nicht der Verlust'], [r(m2 / 4), 'geteilt statt malgenommen']], frage: 'Wir wechseln uns am Telefon ab, jede Schicht dauert 4 Stunden. Wie viel Prozent Luft verbrauchen wir zurzeit in einer Schicht?', tipp: 'Du weißt, wie viel in einer Stunde verloren geht. In jeder weiteren Stunde ist es genauso viel.', weg: `$4\\cdot ${tz(m2)}=${tz(r(4 * m2))}$`, merke: `Eine Schicht (4 h) kostet ${pro(r(4 * m2))}` }),
      frage({ zwei: true, id: 'ende', wer: 'mats', einheit: '%', soll: l2T, bekannt: [[r(b - a * T), 'der Wert mit der alten Gleichung'], [r(m2 * T), 'der Verlust, nicht der Rest'], [-l2T, 'die richtige Zahl mit falschem Vorzeichen']], frage: `In Stunde ${T} sind alle umgestiegen. Was zeigt deine neue Gleichung für diesen Zeitpunkt an, wenn sich nichts mehr ändert?`, tipp: leck ? 'Setze die Stunde ein. Kommt etwas Negatives heraus, ist die Luft schon vorher verbraucht.' : 'Setze die Stunde in die neue Gleichung ein.', weg: `$n(${T})=${ein(-m2, b2, T)}=${tz(l2T)}$.${l2T < 0 ? ' Negativ heißt: Die Luft ist vorher weg.' : ''}`, merke: l2T < R ? `Ohne Wechsel reicht die Luft nicht: $n(${T})=${tz(l2T)}$` : `Ohne Wechsel noch ${pro(l2T)} in Stunde ${T}` }),
    ];
  }
  const H = x => Math.round(x * 100);
  const E1 = {
    id: 'regler', soll: s => s.rate, rat: s => s.mats, schlecht: s => s.mats, werte: (s, x) => ({ x, rest: s.L0 - x * (s.T - s.t0), stufe: stufeGanz(H(x), s.N, -1) }), fehler: s => ({ Mats: s.mats, 'Umsteigen vergessen': Math.floor(100 * (s.L0 - s.R) / (s.A - s.t0)) / 100, 'Reserve vergessen': Math.floor(100 * s.L0 / (s.T - s.t0)) / 100 }),
    bericht(s, e) {
      const { L0, R, T, t0, A, w, b, a, N } = s, leer = t0 + L0 / e.x, rest = e.rest;
      return { kopf: e.stufe === 'gut' ? 'Genau richtig eingestellt.' : H(e.x) > N ? e.stufe === 'brauchbar' ? 'Eine Spur zu hoch.' : rest < 0 ? 'Die Luft ist zu früh weg.' : 'Die Reserve ist angebrochen.' : e.stufe === 'brauchbar' ? 'Es reicht, mit etwas Luft nach oben.' : 'Unnötig streng.',
        wahl: `Der Regler steht auf ${jeStd(e.x)}.${e.x === s.mats ? ' Das war der Vorschlag von Mats. Er hat so gerechnet, als wäre noch der ganze Anfangsvorrat da.' : ''}`,
        satz: rest < 0 ? `Laut Vorausrechnung ist der Tank schon in Stunde ${kurz(leer, 1)} leer. Dr. Okafor schaut lange auf die Zahl und dreht den Regler dann selbst herunter.` : H(e.x) > N ? `Voraussichtlich bleiben am Ende ${pro(+rest.toFixed(1))} statt ${pro(R)}. ${e.stufe === 'brauchbar' ? 'Das merkt niemand.' : 'Dr. Okafor dreht den Regler lieber noch ein Stück zurück.'}` : e.stufe === 'gut' ? `Voraussichtlich stehen noch ${pro(+rest.toFixed(1))} auf der Anzeige, wenn alle umgestiegen sind.` : `Voraussichtlich sind am Ende noch ${pro(+rest.toFixed(1))} übrig. ${e.stufe === 'brauchbar' ? 'Lieber so als andersherum.' : 'Dafür hat jetzt die ganze Crew Kopfschmerzen, und das wäre nicht nötig.'}`,
        titel: 'Wie viel Luft darf es sein?', spalten: ['', '% je Stunde', `Rest in Stunde ${T}`], zeilen: tabelle([[e.x, 'deine Wahl'], [s.rate, 'passt'], [s.mats, 'Mats']], x => [kurz(x), pro(+(L0 - x * (T - t0)).toFixed(1))]),
        rechnung: `Jetzt: $l(${t0})=${ein(-a, b, t0)}=${tz(L0)}$. Ende: Stunde $${A}+${w}=${T}$. Erlaubt: $\\frac{${tz(L0)}-${R}}{${T}-${t0}}\\approx ${tz(s.roh, 3)}$, abgerundet $${tz(s.rate)}$.` };
    },
  };
  const E2 = {
    id: 'wechsel', soll: s => s.X, rat: s => s.M2, schlecht: s => s.M2, werte: (s, x) => ({ x, rest: nach2(s, x, s.T), stufe: stufeGanz(x, s.X, s.lage === 'leck' ? -1 : 1) }), fehler: s => ({ Mats: s.M2, 'Reserve vergessen': s.lage === 'leck' ? Math.floor((s.b2 - s.q * s.T) / (s.m2 - s.q)) : Math.ceil((s.b2 - s.q * s.T) / (s.m2 - s.q)) }),
    bericht(s, e) {
      const { b2, m2, q, R, T, X, x } = s, leck = s.lage === 'leck', rest = e.rest, b3 = r(R + q * T), knapp = leck ? e.x > X : e.x < X;
      return { kopf: e.stufe === 'gut' ? 'Alle umgestiegen, die Luft reicht.' : knapp ? e.stufe === 'brauchbar' ? 'Es reicht, mit Zittern.' : rest < 0 ? 'Die Luft ist zu früh weg.' : 'Die Reserve ist angebrochen.' : e.stufe === 'brauchbar' ? 'Es reicht, mit etwas Vorsprung.' : 'Viel zu vorsichtig.',
        wahl: `Ab Stunde ${e.x} gilt der ${leck ? 'Ruhebetrieb' : 'Normalbetrieb'}.${e.x === s.M2 ? ` Das war der Vorschlag von Mats. ${leck ? 'Er hat weggelassen, dass auch im Ruhebetrieb Luft verbraucht wird.' : 'Er hat weggelassen, dass auch die Stunden im Ruhebetrieb Luft kosten.'}` : ''}`,
        satz: rest < 0 ? `Zum Schluss atmet die Crew aus den Notflaschen. Alle kommen heraus, aber niemand macht Witze.` : knapp ? `In Stunde ${T} stehen noch ${pro(+rest.toFixed(1))} auf der Anzeige, geplant waren ${pro(R)}.` : e.stufe === 'gut' ? `In Stunde ${T} klettert Dr. Okafor als Letzte in die Kapsel. Auf der Anzeige stehen ${pro(+rest.toFixed(1))}.` : `In Stunde ${T} sind noch ${pro(+rest.toFixed(1))} übrig. ${e.stufe === 'brauchbar' ? 'Ein bisschen Frieren hat noch niemandem geschadet.' : 'So lange hätte niemand im Kalten liegen müssen.'}`,
        titel: 'Wann wird umgeschaltet?', spalten: ['', 'Umschalten', 'Luft dann', `Rest in Stunde ${T}`], zeilen: tabelle([[e.x, 'deine Wahl'], [X, 'passt'], [s.M2, 'Mats']], y => [`Stunde${NB}${y}`, pro(+l2(s, y).toFixed(1)), pro(+nach2(s, y, T).toFixed(1))]),
        rechnung: `Die Gerade durch $(${T}\\,|\\,${R})$ mit Steigung $${tz(-q)}$ ist $${lin(-q, b3)}$. Gleichsetzen: $${lin(-m2, b2)}=${lin(-q, b3)}$, also $t\\approx ${tz(x, 2)}$, ${leck ? 'abgerundet' : 'aufgerundet'} Stunde ${X}.` };
    },
  };
  return { LEUTE: Crew.LEUTE, FAELLE, OBJEKTE: Crew.BOOTE, partie, fragen, rueckmeldung: Fn.rueckmeldung, l1, l2, nach1, nach2, pro, std, jeStd, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Luft;
