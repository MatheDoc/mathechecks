'use strict';
/* Der hohe Korb, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, fn.js und team.js. x ist die Entfernung von Nova, Höhen über dem Boden, alles in m. Der Korb hängt bei K in Höhe Hk.
   Probewurf p(x) = −k·(x − S)² + T, Abwurf in Höhe 2. Zweiter Wurf: höchster Punkt (S2 | T2), Faktor −k2. Entscheidung 1: Abwurf in Höhe h, höchster Punkt v vor dem Korb, also bei S3, gesucht ist seine Höhe G.
   Übungswurf g(x) = −k5·x² + b5·x + 2, Roboter zum Üben bei xq mit Reichweite hq. Entscheidung 2: Roboter bei xr mit Reichweite hr, gesucht ist die Steigung B in y = a·x² + B·x + 2 durch (xr | hr) und (K | Hk). */
const Korb = (() => {
  const { NB, GROSS, tz } = Kern, { r, kurz, mit, lin, ein, einq, quad, scheitel, rund, frage, weit, tabelle, mische, teil } = Fn;
  const FAELLE = { abwurf: ['boden', 'podest'], roboter: ['nah', 'korb'] };
  const ZAHLEN = {
    frosch: { k: [.04, .05, .08], K: [16, 28], Hk: [7, 11], h: [3, 4], e: 1, d: 2 },
    kaenguru: { k: [.02, .025, .03], K: [36, 60], Hk: [13, 21], h: [4, 7], e: 1, d: 5 },
    floh: { k: [.01, .0125, .015], K: [80, 120], Hk: [26, 40], h: [7, 14], e: 2, d: 10 },
  };
  const met = x => mit(x, 'm'), rau = (x, n) => Math.abs(x - +x.toFixed(n)) > 1e-9, T1 = x => +x.toFixed(1), T2 = x => +x.toFixed(2);
  /* drei Würfe mit gleicher Öffnung, jeder in einer anderen Form der Gleichung */
  function wuerfe(z, Z) {
    const k = z.einer(Z.k), g = Z.d, d = z.aus(3, 6) * g, e = r(2 + k * d * d), n = z.aus(6, 11) * g, xn = n / 2, yn = r(k * n * n / 4), xb = z.aus(2, 5) * g, c = z.aus(3, 6) * (g > 4 ? g / 2.5 : 1), b = r(2 * k * xb), yb = r(c + k * xb * xb);
    if (rau(e, 1) || rau(b, 2) || c < .2 * Math.max(e, yn, yb) || [[d, xn], [d, xb], [xn, xb]].some(([p, q]) => Math.abs(p - q) < .9 * g) || [[e, yn], [e, yb], [yn, yb]].some(([p, q]) => Math.abs(p - q) < .1 * Math.max(e, yn, yb))) return null;
    const W = [{ art: 'scheitel', a: -k, b: r(2 * k * d), c: 2, sx: d, sy: e, tex: `y=${scheitel(-k, d, e)}`, grund: `höchster Punkt bei $(${tz(d)}\\,|\\,${tz(e)})$` }, { art: 'faktor', a: -k, b: r(k * n), c: 0, sx: xn, sy: yn, tex: `y=${tz(-k)}x\\cdot(x-${tz(n)})`, grund: `Höhe 0 bei $x=0$ und $x=${tz(n)}$` }, { art: 'normal', a: -k, b, c, sx: xb, sy: yb, tex: `y=${quad(-k, b, c)}`, grund: `Abwurf in der Höhe ${met(c)}` }];
    const A = mische(z, W).map((w, i) => ({ ...w, name: 'ABC'[i] })), G = mische(z, A); return { wuerfe: A.map(w => ({ ...w, nr: G.indexOf(w) + 1 })), gleichungen: G.map(w => w.tex) };
  }
  function partie(key, seed, wunsch, letzte) {
    const f = Kern.fall(FAELLE, seed, wunsch, letzte), Z = ZAHLEN[key], stiefel = Team.STIEFEL.find(m => m.key === key), podest = f.abwurf === 'podest', nah = f.roboter === 'nah';
    return Fn.ziehe(seed, w => {
      const K = w.aus(...Z.K), Hk = w.aus(...Z.Hk);
      const eins = teil(() => { const k = w.einer(Z.k), S = w.aus(Math.ceil(.35 * K), Math.floor(.6 * K)), T = r(2 + k * S * S), y3 = r(T - k * (K - S) ** 2); if (rau(T, 1) || rau(y3, 1) || y3 < 1 || T < .7 * Hk || T > 2 * Hk || Math.abs(y3 - Hk) < 1) return null; return { k, S, T, y3 }; }); if (!eins) return null;
      const zwei = teil(() => { const k2 = w.einer(Z.k), S2 = w.aus(Math.ceil(.3 * K), Math.floor(.65 * K)), T_2 = r(2 + k2 * S2 * S2); if (k2 === eins.k || S2 === eins.S || rau(T_2, 1) || T_2 > 2 * Hk || T_2 < .6 * Hk) return null; return { k2, S2, T2: T_2 }; }); if (!zwei) return null;
      const drei = teil(() => { const h = podest ? w.aus(...Z.h) : 2, v = w.aus(Math.ceil(.26 * K), Math.floor(.4 * K)), S3 = K - v, a1 = r((Hk - h) / (S3 * S3 - v * v), 12), G = Hk + a1 * v * v, rh = Hk + (h - Hk) / (S3 * S3) * v * v; if (Hk - h < .4 * Hk || G > 2.2 * Hk || !weit(rh, Hk, .07)) return null; return { h, v, S3, a1, G }; }); if (!drei) return null;
      const vier = teil(() => { const k5 = w.einer(Z.k), b5 = w.aus(9, 16) / 10, x1 = w.aus(1, 3) * Z.d, x2 = 2 * x1, g = x => r(-k5 * x * x + b5 * x + 2), xq = w.aus(Math.ceil(.12 * K), Math.floor(.5 * K)), hq = w.aus(Math.ceil(.35 * Hk), Math.floor(.9 * Hk)), ab = r(g(xq) - hq); if (b5 / k5 > 1.6 * K || b5 / k5 < .7 * K || rau(g(x1), 2) || rau(g(x2), 2) || rau(ab, 1) || ab < 1 || ab > .7 * Hk || [x1, x2].includes(xq)) return null; return { k5, b5, x1, x2, y1: g(x1), y2: g(x2), xq, hq, ab, gq: g(xq) }; }); if (!vier) return null;
      const fuenf = teil(() => { const xr = nah ? w.aus(Math.ceil(.14 * K), Math.floor(.26 * K)) : w.aus(Math.ceil(.7 * K), Math.floor(.84 * K)), hr = nah ? w.aus(Math.ceil(.4 * Hk), Math.floor(.9 * Hk)) : w.aus(Hk + 2, Math.floor(1.7 * Hk)), s1 = r((hr - 2) / xr, 9), s2 = r((Hk - 2) / K, 9); if (s1 <= s2 + .03 || xr === vier.xq) return null;
      const a2 = r((s2 - s1) / (K - xr), 12), B = s1 - a2 * xr, gipfel = 2 - B * B / (4 * a2); if (B > 2.6 || B < .5 || 2 * a2 * K + B > -.15 || gipfel > 2.6 * Hk || !weit(s1, B, .08) || E2.werte({ K, s2, xr, hr }, T2(s1)).stufe !== 'daneben') return null; return { xr, hr, s1, s2, a2, B, gipfel }; }); if (!fuenf) return null;
      const d = teil(() => wuerfe(w, Z)); if (!d) return null;
      return { ...f, stiefel, K, Hk, ...eins, ...zwei, ...drei, ...vier, ...fuenf, ...d };
    });
  }
  /* Würfe zu den beiden Entscheidungen: Höhe an der Stelle x beim höchsten Punkt G oder bei der Abwurfsteigung B */
  const wurf1 = (s, G, x) => (s.h - G) / (s.S3 * s.S3) * (x - s.S3) ** 2 + G, wurf2 = (s, B, x) => (s.s2 - B) / s.K * x * x + B * x + 2;

  function fragen(s) {
    const { K, Hk, k, S, T, y3, k2, S2, T2: H2, k5, b5, x1, x2, y1, y2, xq, hq, ab, gq, wuerfe: W } = s, u1 = r(y1 - 2), u2 = r(y2 - 2);
    return [
      frage({ id: 'oben', wer: 'kasimir', einheit: 'm', soll: S, bekannt: [[T, 'die größte Höhe, nicht die Entfernung'], [2 * S, 'die Entfernung, in der der Ball wieder so hoch ist wie beim Abwurf'], [-S, 'der Wert mit falschem Vorzeichen']],
        frage: 'Links steht die Flugbahn von Novas Probewurf. Nach wie vielen Metern ist der Ball am höchsten?', tipp: 'Die Gleichung steht in Scheitelpunktform. In der Klammer steht $x$ minus die Entfernung des höchsten Punkts.', weg: `Der Scheitelpunkt von $p(x)=${scheitel(-k, S, T)}$ ist $(${S}\\,|\\,${tz(T)})$. Also nach ${met(S)}.`, merke: `Probewurf: höchster Punkt nach ${met(S)}, ${met(T)} hoch` }),
      frage({ id: 'wuerfe', wer: 'rudi', wert: GROSS, felder: ['Wurf A', 'Wurf B', 'Wurf C'], soll: W.map(w => w.nr), hinweis: 'Trage die Nummern der Gleichungen ein.',
        frage: 'Kasimir, der Zeugwart und ich haben auch mal geworfen! Rechts siehst du unsere drei Bahnen, links die Gleichungen. Welche Gleichung gehört zu welchem Wurf?', tipp: 'Jede Form verrät etwas anderes: die Scheitelpunktform den höchsten Punkt, die faktorisierte Form die Stellen mit Höhe 0, die Normalform die Höhe beim Abwurf.',
        weg: W.map(w => `Wurf ${w.name}: ${w.grund}, also Gleichung${NB}${w.nr}.`).join('<br>'), merke: 'Gleichungen: ' + W.map(w => `${w.name} hat Nr.${NB}${w.nr}`).join(', ') }),
      frage({ id: 'amkorb', wer: 'lindqvist', einheit: 'm', soll: y3, bekannt: [[r(Math.abs(y3 - Hk)), 'der Abstand zum Korb, nicht die Höhe des Balls'], [r(T - k * (K - S)), 'der Wert, wenn man das Quadrat vergisst'], [r(T + k * (K - S) ** 2), 'der Wert ohne das Minuszeichen vor der Klammer']],
        frage: `Zurück zu Novas Probewurf. Der Korb hängt ${met(K)} weit weg. Wie hoch ist der Ball, wenn er dort ankommt?`, tipp: `Setze ${K} für $x$ ein. Erst die Klammer, dann quadrieren, dann malnehmen.`, weg: `$p(${K})=${tz(-k)}\\cdot(${K}-${S})^2+${tz(T)}=${tz(-k)}\\cdot ${K - S}^2+${tz(T)}=${tz(y3)}$. Der Korb hängt ${met(Hk)} hoch, der Probewurf geht also ${y3 > Hk ? 'darüber' : 'darunter durch'}.`, merke: `Probewurf am Korb: ${met(y3)} hoch` }),
      frage({ id: 'faktor', wer: 'kasimir', wert: GROSS, soll: -k2, bekannt: [[k2, 'fast richtig. Prüfe das Vorzeichen, die Bahn ist nach unten geöffnet'], [r(-(H2 - 2) / S2), 'durch die Entfernung geteilt statt durch ihr Quadrat'], [r(-H2 / (S2 * S2)), 'der Wert, wenn der Ball am Boden starten würde']],
        frage: `Beim zweiten Versuch wirft sie wieder aus ${met(2)} Höhe. Der höchste Punkt liegt diesmal nach ${met(S2)}, in ${met(H2)} Höhe. Wie groß ist $a$ in $y=a\\cdot(x-${S2})^2+${tz(H2)}$?`, tipp: `Den Abwurf kennst du: Bei $x=0$ ist der Ball ${met(2)} hoch. Setze beides ein und löse nach $a$ auf.`,
        weg: `$a\\cdot(0-${S2})^2+${tz(H2)}=2$, also $${S2 * S2}\\cdot a=${tz(r(2 - H2))}$ und $a=${tz(-k2)}$.`.replace(/\$(\d)(\d{3})\\cdot/, '$$$1\\,$2\\cdot'), merke: `Zweiter Wurf: $y=${scheitel(-k2, S2, H2)}$` }),
      /* ---------- Der Roboter ---------- */
      frage({ zwei: true, id: 'drei', wer: 'nova', wert: GROSS, felder: ['a =', 'b ='], soll: [-k5, b5], bekannt: [[[b5, -k5], 'die beiden Zahlen, aber vertauscht'], [[k5, b5], 'fast richtig. Prüfe das Vorzeichen von a']],
        frage: `Erst mal üben! Das Radar hat meinen Übungswurf an drei Stellen gemessen. Wie lautet die Gleichung $y=ax^2+bx+2$?`, tipp: `Die 2 kennst du schon vom Abwurf. Setze die beiden anderen Messungen ein. Das gibt zwei Gleichungen für $a$ und $b$. Nimm die erste mal 2, dann fällt $b$ beim Abziehen weg.`,
        weg: `I: $${x1 * x1}a+${x1}b=${tz(u1)}$, II: $${x2 * x2}a+${x2}b=${tz(u2)}$. II minus 2 mal I: $${x2 * x2 - 2 * x1 * x1}a=${tz(r(u2 - 2 * u1))}$, also $a=${tz(-k5)}$. Einsetzen in I: $b=${tz(b5)}$.`, merke: `Übungswurf: $y=${quad(-k5, b5, 2)}$` }),
      frage({ zwei: true, id: 'finger', wer: 'lindqvist', einheit: 'm', soll: ab, bekannt: [[gq, 'die Höhe des Balls, nicht der Abstand'], [hq, 'die Höhe der Fingerspitzen']],
        frage: `Zum Üben steht der Roboter ${met(xq)} vor Nova und fährt seine Arme ${met(hq)} hoch aus. Wie viele Meter fliegt der Übungswurf über seine Fingerspitzen hinweg?`, tipp: `Rechne aus, wie hoch der Ball nach ${met(xq)} ist. Dann vergleiche.`, weg: `Ball nach ${met(xq)}: $${einq(-k5, b5, 2, xq)}=${tz(gq)}$. Abstand: $${tz(gq)}-${hq}=${tz(ab)}$.`, merke: `Übungswurf: ${met(ab)} über den Fingerspitzen` }),
      frage({ zwei: true, id: 'gerade', wer: 'rudi', einheit: 'm', soll: r(b5 * xq + 2), bekannt: [[r(b5 * xq), 'der Höhengewinn. Der Ball startet aber schon in der Hand'], [gq, 'die Höhe auf der echten Flugbahn']],
        frage: `Ganz ohne Anziehungskraft würde der Ball ja schnurgerade weiterfliegen, immer auf der Linie $y=${lin(b5, 2, 'x')}$. Wie hoch wäre er dann nach ${met(xq)}?`, tipp: 'Setze die Entfernung in die Gleichung der Geraden ein.', weg: `$${ein(b5, 2, xq)}=${tz(r(b5 * xq + 2))}$`, merke: `Schnurgerade wäre der Ball nach ${met(xq)} schon ${met(r(b5 * xq + 2))} hoch` }),
      frage({ zwei: true, id: 'absacken', wer: 'lindqvist', einheit: 'm', soll: r(k5 * xq * xq), bekannt: [[r(b5 * xq + 2), 'die Höhe auf der geraden Linie'], [-r(k5 * xq * xq), 'der richtige Abstand mit einem Minuszeichen zu viel']],
        frage: `Zum Glück gibt es auch hier Anziehungskraft. Wie viele Meter liegt die echte Flugbahn nach ${met(xq)} unter Rudis gerader Linie?`, tipp: 'Vergleiche die beiden Gleichungen. Sie unterscheiden sich nur in einem Summanden.', weg: `$${tz(r(b5 * xq + 2))}-${tz(gq)}=${tz(r(k5 * xq * xq))}$. Das ist genau der Teil mit $x^2$: $${tz(k5)}\\cdot ${xq}^2$.`, merke: `Nach ${met(xq)} ist der Ball ${met(r(k5 * xq * xq))} abgesackt` }),
    ];
  }

  const E1 = {
    id: 'gipfel', soll: s => T1(s.G), rat: s => s.Hk, schlecht: s => s.Hk, fehler: s => ({ Rudi: s.Hk, 'höchster Punkt in der Mitte': T1(s.Hk + s.v / 10) }),
    werte: (s, x) => { const y = wurf1(s, x, s.K), d = y - s.Hk, m = Math.abs(d); return { x, y, d, stufe: m <= Math.max(.1, .01 * s.Hk) + 1e-9 ? 'gut' : m <= .05 * s.Hk ? 'brauchbar' : 'daneben' }; },
    bericht(s, e) {
      const { Hk, h, v, S3 } = s, I = S3 * S3, J = v * v, n = tz(I), l = T1(Math.abs(e.d));
      return { kopf: e.stufe === 'gut' ? 'Drin! Ohne den Ring zu berühren.' : e.stufe === 'brauchbar' ? 'Er tanzt auf dem Ring, dann ist er drin.' : e.d < 0 ? 'Zu flach, der Ball fliegt unten durch.' : 'Zu hoch, der Ball fliegt über den Korb.', wahl: `Der höchste Punkt liegt in ${met(e.x)} Höhe.${e.x === Hk ? ' Das war der Vorschlag von Rudi. Er hat vergessen, dass der Ball danach wieder fällt.' : ''}`,
        satz: e.stufe === 'gut' ? 'Das Netz zappelt noch eine halbe Minute. Auf dem Mond dauert eben alles länger.' : e.stufe === 'brauchbar' ? `Am Korb ist der Ball ${met(l)} zu ${e.d < 0 ? 'tief' : 'hoch'}. Er springt zweimal auf dem Ring und fällt dann doch hinein.` : `Am Korb ist der Ball ${met(l)} zu ${e.d < 0 ? 'tief' : 'hoch'}. Er landet bei den Fans, und die geben ihn nicht wieder her.`,
        titel: 'Wie hoch muss der Ball steigen?', spalten: ['', 'höchster Punkt', 'Ball am Korb', 'Korb'], zeilen: tabelle([[e.x, 'deine Wahl'], [T1(s.G), 'passt'], [Hk, 'Rudi']], x => [met(x), met(T1(wurf1(s, x === T1(s.G) ? s.G : x, s.K))), met(Hk)]),
        rechnung: `Mit $y=a\\cdot(x-${S3})^2+H$: Abwurf $${n}a+H=${h}$, Korb $${tz(J)}a+H=${Hk}$. Abziehen: $${tz(I - J)}a=${h - Hk}$, also $a${rund(-s.a1, 4)}$ und $H${rund(s.G)}$.` };
    },
  };
  const E2 = {
    id: 'steigung', soll: s => T2(s.B), rat: s => T2(s.s1), schlecht: s => T2(s.s1), fehler: s => ({ Rudi: T2(s.s1), 'Gerade zum Korb': T2(s.s2), 'Steigung vom Übungswurf': s.b5 }),
    werte: (s, x) => { const y = wurf2(s, x, s.xr), d = y - s.hr; return { x, y, d, stufe: Math.abs(d) <= .1 + .002 * s.K ? 'gut' : d > 0 && d <= .12 * s.hr || d < 0 && d >= -.03 * s.hr ? 'brauchbar' : 'daneben' }; },
    bericht(s, e) {
      const { K, Hk, xr, hr, s1, s2, a2, B } = s, l = T1(Math.abs(e.d)), rudi = e.x === T2(s1);
      return { kopf: e.stufe === 'gut' ? 'Haarscharf drüber und drin!' : e.stufe === 'brauchbar' ? e.d > 0 ? 'Drin, mit etwas viel Luft.' : 'Der Roboter streift den Ball. Trotzdem drin!' : e.d < 0 ? 'Geblockt!' : 'Viel zu steil geworfen.', wahl: `Nova wirft mit der Steigung ${kurz(e.x)} ab.${rudi ? ' Das war der Vorschlag von Rudi. Seine gerade Linie sackt aber ab.' : ''}`,
        satz: e.stufe === 'gut' ? 'Der Roboter greift nach dem Ball und bekommt nur Sternenlicht zu fassen. Das Mondteam ist weiter!' : e.stufe === 'brauchbar' ? e.d > 0 ? `Der Ball fliegt ${met(l)} über den Fingerspitzen vorbei. Schön sicher, aber Kasimir hätte es gern knapper.` : `Ein Finger ist noch dran, der Ball eiert, aber er fällt in den Korb. Kasimir braucht einen Tee.` : e.d < 0 ? `Am Roboter fehlen dem Ball ${met(l)}. Der fängt ihn und winkt damit ins Publikum.` : `Der Ball fliegt ${met(l)} über dem Roboter vorbei. Bis er wieder herunterkommt, ist abgepfiffen.`,
        titel: 'Wie steil muss Nova werfen?', spalten: ['', 'Steigung', 'Ball am Roboter', 'Fingerspitzen'], zeilen: tabelle([[e.x, 'deine Wahl'], [T2(B), 'passt'], [T2(s1), 'Rudi']], x => [kurz(x), met(T1(wurf2(s, x === T2(B) ? B : x, xr))), met(hr)]),
        rechnung: `Roboter: $${tz(xr * xr)}a+${xr}b=${hr - 2}$, Korb: $${tz(K * K)}a+${K}b=${Hk - 2}$. Durch ${xr} und durch ${K} teilen: $${xr}a+b${rund(s1, 4)}$ und $${K}a+b${rund(s2, 4)}$. Abziehen: $a${rund(a2, 4)}$, also $b${rund(B, 2)}$.` };
    },
  };
  return { LEUTE: Team.LEUTE, FAELLE, OBJEKTE: Team.STIEFEL, partie, fragen, rueckmeldung: Fn.rueckmeldung, wurf1, wurf2, met, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Korb;
