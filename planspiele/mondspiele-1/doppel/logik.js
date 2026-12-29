'use strict';
/* Das Doppel, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, fn.js und team.js. x ist die Entfernung von Novas Rampe, Höhen über dem Boden, alles in m.
   Nova n(x) = −k·x² + b·x + h0. Juno startet bei D in Höhe hj und fliegt nach links: j(x) = −kj·(x − S)² + T = −kj·x² + bj·x + cj. Die Bahnen kreuzen sich bei X.
   Finale: f(x) = −k2·x² + B·x + h0, Laserstrahl l(x) = m·x + q darunter, Abstand d(x) = −k2·x² + db·x + dc, am größten bei xm; bei großem q kreuzt der Strahl die Bahn zweimal. Höchster Punkt der Bahn (xs | H). */
const Doppel = (() => {
  const { NB, GROSS, tz } = Kern, { r, kurz, mit, lin, ein, einq, quad, scheitel, rund, wurzeln, frage, stufe, weit, tabelle, teil } = Fn;
  const FAELLE = { bahnen: ['gleich', 'verschieden'], strahl: ['steigt', 'faellt'] };
  const ZAHLEN = {
    kaefer: { k: [.04, .05, .06, .08], D: [20, 30], h: [1, 3], e: .5 },
    fuchs: { k: [.02, .025, .03, .04], D: [40, 60], h: [2, 6], e: 1 },
    mammut: { k: [.01, .0125, .015, .02], D: [80, 120], h: [5, 12], e: 1 },
  };
  const met = x => mit(x, 'm'), rau = (x, n) => Math.abs(x - +x.toFixed(n)) > 1e-9, T1 = x => +x.toFixed(1);
  function partie(key, seed, wunsch, letzte) {
    const f = Kern.fall(FAELLE, seed, wunsch, letzte), Z = ZAHLEN[key], buggy = Team.BUGGYS.find(m => m.key === key), gleich = f.bahnen === 'gleich';
    return Fn.ziehe(seed, z => {
      const D = z.aus(...Z.D), h0 = z.aus(...Z.h), hj = z.aus(...Z.h), k = z.einer(Z.k), kj = gleich ? k : z.einer(Z.k), b = z.aus(8, 13) / 10, n = x => r(-k * x * x + b * x + h0); if (!gleich && kj === k) return null;
      const S = z.aus(Math.ceil(.4 * D), Math.floor(.7 * D)), T = r(hj + kj * (D - S) ** 2), bj = r(2 * kj * S), cj = r(T - kj * S * S), j = x => r(-kj * x * x + bj * x + cj), weiteN = b / k; if (rau(T, 1) || rau(bj, 2) || rau(cj, 2) || Math.abs(cj) < .5 || T < .15 * D || T > .55 * D || weiteN < .75 * D || weiteN > 1.25 * D || bj === b) return null;
      if (!(h0 - cj > 0 && n(D) - hj < 0)) return null; const A = r(kj - k), P = r(b - bj), C = r(h0 - cj);
      let X, X2 = null; if (gleich) X = -C / P; else { if (rau(P / A, 1) || rau(C / A, 1)) return null; const L = wurzeln(P / A, C / A); if (!L) return null; X = L.find(x => x > 0 && x < D); X2 = L.find(x => x !== X); }
      if (!X || X < .15 * D || X > .85 * D || !weit(D / 2, X, .1) || !rau(X, 1) || n(X) < .12 * D || Math.abs(2 * A * X + P) < .15 || X2 != null && Math.abs(X2 - X) < .3 * D) return null;
      const klein = teil(() => { const x1 = z.aus(Math.ceil(.1 * D), Math.floor(.8 * D)), y1 = n(x1), x4 = z.aus(Math.ceil(.1 * D), Math.floor(.9 * D)), ab4 = r(Math.abs(n(x4) - j(x4))); if (rau(y1, 1) || rau(ab4, 2) || ab4 < 1 || x1 === x4 || y1 < 2 || Math.abs(x4 - X) < 1 || n(x4) < 1 || j(x4) < 1) return null; return { x1, y1, x4, n4: n(x4), j4: j(x4), ab4 }; }, 500); if (!klein) return null;
      const ende2 = teil(() => { const k2 = z.einer(Z.k), B = z.aus(9, 16) / 10, m = f.strahl === 'steigt' ? z.aus(2, 5) / 10 : -z.aus(1, 3) / 10, xs = r(B / (2 * k2)), H = r(h0 + B * B / (4 * k2)), db = r(B - m), xm = r(db / (2 * k2)), ende = xs + Math.sqrt(H / k2); if (rau(xs, 1) || rau(H, 2) || rau(xm, 1) || ende > 1.5 * D || ende < .7 * D || !weit(xs, xm, .1)) return null;
      /* Der fallende Strahl startet über der Rampe und kreuzt die Bahn zweimal; überall, wo Nova darüber fliegt, liegt er über dem Boden. */
      const q = m > 0 ? z.aus(1, h0 + 2) : z.aus(h0 + 1, Math.max(h0 + 1, Math.floor(.6 * H))), dc = h0 - q, l = x => r(m * x + q), dm = r(db * db / (4 * k2) + dc), N = wurzeln(-db / k2, -dc / k2); if (!dc || rau(dm, 2) || dm < .22 * H || !N || l(N[1]) < .5 || q > .75 * H || xm < .12 * ende || xm > .85 * ende) return null;
      const x57 = teil(() => { const x5 = z.aus(Math.ceil(.1 * ende), Math.floor(.6 * ende)), y5 = l(x5), x7 = z.aus(Math.ceil(.1 * ende), Math.floor(.7 * ende)), d7 = r(-k2 * x7 * x7 + db * x7 + dc); if (rau(d7, 2) || d7 < 1 || Math.abs(x7 - xm) < 1 || Math.abs(x7 - xs) < 1 || x5 === x7 || y5 < 1 || rau(y5, 1) || dm - r(-k2 * xs * xs + db * xs + dc) < .03 * dm) return null;
      return { x5, y5, x7, d7 }; }, 300); if (!x57) return null; return { k2, B, m, q, xs, H, db, dc, xm, dm, ende, ...x57 }; }, 1500); if (!ende2) return null;
      return { ...f, buggy, D, h0, hj, k, kj, b, S, T, bj, cj, A, P, C, X, X2, yX: n(X), ...klein, ...ende2 };
    });
  }
  const bahnN = (s, x) => -s.k * x * x + s.b * x + s.h0, bahnJ = (s, x) => -s.kj * x * x + s.bj * x + s.cj, finale = (s, x) => -s.k2 * x * x + s.B * x + s.h0, strahl = (s, x) => s.m * x + s.q, abstand = (s, x) => finale(s, x) - strahl(s, x);

  function fragen(s) {
    const { D, h0, hj, k, kj, b, S, T, bj, cj, x1, y1, x4, n4, j4, ab4, k2, B, m, q, xs, H, db, dc, x5, y5, x7, d7 } = s, R2 = r(B / k2);
    return [
      frage({ id: 'hoehe', wer: 'kasimir', einheit: 'm', soll: y1, bekannt: [[r(y1 - h0), 'der Wert ohne die Höhe der Rampe'], [r(-k * x1 + b * x1 + h0), 'der Wert, wenn man das Quadrat vergisst'], [r(k * x1 * x1 + b * x1 + h0), 'der Wert ohne das Minuszeichen vor x²']],
        frage: `Fangen wir mit Nova an, ihre Bahn steht links. Wie hoch ist sie nach ${met(x1)}?`, tipp: `Setze ${x1} für $x$ ein. Erst quadrieren, dann malnehmen.`, weg: `$n(${x1})=${einq(-k, b, h0, x1)}=${tz(y1)}$`, merke: `Nova nach ${met(x1)}: ${met(y1)} hoch` }),
      frage({ id: 'faktor', wer: 'juno', wert: GROSS, soll: -kj, bekannt: [[kj, 'fast richtig. Prüfe das Vorzeichen, die Bahn ist nach unten geöffnet'], [r(-(T - hj) / (D - S)), 'durch die Entfernung geteilt statt durch ihr Quadrat'], [r(-(T - hj) / (D * D)), 'der Wert, wenn der höchste Punkt bei 0 läge']],
        frage: `Ich komme von der anderen Seite. Meine Rampe steht bei $x=${D}$ und ist ${met(hj)} hoch. Am höchsten bin ich bei $x=${S}$, nämlich ${met(T)}. Wie groß ist $a$ in $y=a\\cdot(x-${S})^2+${tz(T)}$?`, tipp: `Setze den Absprung ein: Bei $x=${D}$ ist Juno ${met(hj)} hoch. Dann löse nach $a$ auf.`,
        weg: `$a\\cdot(${D}-${S})^2+${tz(T)}=${hj}$, also $${tz((D - S) ** 2)}\\cdot a=${tz(r(hj - T))}$ und $a=${tz(-kj)}$.`, merke: `Juno: $y=${scheitel(-kj, S, T)}$` }),
      frage({ id: 'normalform', wer: 'kasimir', wert: GROSS, felder: ['b =', 'c ='], soll: [bj, cj], bekannt: [[[-bj, cj], 'fast richtig. Prüfe das Vorzeichen von b'], [[bj, T], 'das b stimmt. Beim c fehlt noch der Teil aus der Klammer'], [[cj, bj], 'die beiden Zahlen, aber vertauscht']],
        frage: `Der Bordcomputer nimmt Junos Bahn nur in der Form $y=${tz(-kj)}x^2+bx+c$ an. Was sind $b$ und $c$?`, tipp: `Löse in Junos Gleichung zuerst die Klammer mit der zweiten binomischen Formel auf. Dann multipliziere jeden Summanden mit $${tz(-kj)}$.`,
        weg: `$${scheitel(-kj, S, T)}=${tz(-kj)}\\cdot(x^2-${2 * S}x+${tz(S * S)})+${tz(T)}=${quad(-kj, bj, cj)}$`, merke: `Juno: $y=${quad(-kj, bj, cj)}$` }),
      frage({ id: 'platz', wer: 'lindqvist', einheit: 'm', soll: ab4, bekannt: [[n4, 'die Höhe von Nova'], [j4, 'die Höhe von Juno'], [r(n4 + j4), 'die Summe der beiden Höhen']],
        frage: `Die beiden fliegen auf zwei Spuren dicht nebeneinander. Wie viele Meter Höhenunterschied haben ihre Bahnen bei $x=${x4}$?`, tipp: 'Rechne beide Höhen an dieser Stelle aus und ziehe die kleinere von der größeren ab.', weg: `Nova: $${tz(n4)}$, Juno: $${tz(j4)}$. Unterschied: $${tz(Math.max(n4, j4))}-${tz(Math.min(n4, j4))}=${tz(ab4)}$.`, merke: `Bei $x=${x4}$ sind die Bahnen ${met(ab4)} auseinander` }),
      /* ---------- Das Finale ---------- */
      frage({ zwei: true, id: 'strahl', wer: 'rudi', einheit: 'm', soll: y5, bekannt: [[r(y5 - q), 'der Höhenunterschied zum Anfang des Strahls'], [r(finale(s, x5)), 'die Höhe von Nova an dieser Stelle']],
        frage: `Was für ein Lichtstrahl, der geht ja schräg durchs ganze Stadion! Wie hoch ist er ${met(x5)} hinter der Rampe?`, tipp: 'Setze die Entfernung in die Gleichung des Lichtstrahls ein.', weg: `$l(${x5})=${ein(m, q, x5)}=${tz(y5)}$`, merke: `Lichtstrahl nach ${met(x5)}: ${met(y5)} hoch` }),
      frage({ zwei: true, id: 'abstand', wer: 'kasimir', wert: GROSS, felder: ['b =', 'c ='], soll: [db, dc], bekannt: [[[r(B + m), r(h0 + q)], 'die Summe der beiden Gleichungen'], [[db, r(h0 + q)], 'das b stimmt. Beim c hat sich ein Vorzeichen eingeschlichen'], [[r(B + m), dc], 'das c stimmt. Beim b hat sich ein Vorzeichen eingeschlichen'], [[-db, -dc], 'der Abstand andersherum gerechnet, Strahl minus Bahn']],
        frage: `Wie viel höher als der Strahl ist Nova? Das hätte ich gern als eine einzige Gleichung: $d(x)=${tz(-k2)}x^2+bx+c$. Was sind $b$ und $c$?`, tipp: 'Rechne Flugbahn minus Lichtstrahl. Setze den Strahl dabei in Klammern, dann stimmen die Vorzeichen.', weg: `$d(x)=${quad(-k2, B, h0)}-(${lin(m, q, 'x')})=${quad(-k2, db, dc)}$`, merke: `Abstand: $d(x)=${quad(-k2, db, dc)}$` }),
      frage({ zwei: true, id: 'stelle', wer: 'juno', einheit: 'm', soll: d7, bekannt: [[r(finale(s, x7)), 'die Höhe von Nova, nicht der Abstand zum Strahl'], [r(strahl(s, x7)), 'die Höhe des Strahls']],
        frage: `Ich würde das Banner ja einfach ${met(x7)} hinter die Rampe hängen. Wie viel Platz ist dort zwischen Strahl und Flugbahn?`, tipp: 'Den Abstand kennst du schon als Gleichung. Setze die Entfernung dort ein.', weg: `$d(${x7})=${einq(-k2, db, dc, x7)}=${tz(d7)}$`, merke: `Platz nach ${met(x7)}: ${met(d7)}` }),
      frage({ zwei: true, id: 'oben', wer: 'lindqvist', wert: GROSS, felder: ['x =', 'Höhe ='], soll: [xs, H], bekannt: [[[H, xs], 'die beiden Zahlen, aber vertauscht'], [[R2, h0], 'die Stelle, an der sie wieder so hoch ist wie die Rampe']],
        frage: 'Fürs Protokoll brauche ich noch den höchsten Punkt von Novas Bahn. Wo liegt er, und wie hoch ist sie dort?', tipp: `Suche zwei gleich hohe Stellen, zum Beispiel dort, wo die Höhe wieder ${h0} ist. Genau dazwischen liegt der Scheitelpunkt.`,
        weg: `Gleich hoch wie die Rampe: $${quad(-k2, B, 0)}=0$, also $x=0$ und $x${rund(R2, 2)}$. In der Mitte liegt $x=${tz(xs)}$. Einsetzen: $${einq(-k2, B, h0, xs)}=${tz(H)}$.`, merke: `Höchster Punkt: $x=${tz(xs)}$, ${met(H)} hoch` }),
    ];
  }

  const E1 = {
    id: 'treffen', soll: s => T1(s.X), rat: s => s.D / 2, schlecht: s => s.D / 2, fehler: s => ({ Rudi: s.D / 2, 'höchster Punkt von Juno': s.S, 'höchster Punkt von Nova': T1(s.b / (2 * s.k)) }),
    werte: (s, x) => { const luecke = bahnN(s, x) - bahnJ(s, x); return { x, luecke, stufe: stufe(x, s.X, { gut: .008, ok: .04, gutMin: .1 }) }; },
    bericht(s, e) {
      const { k, b, h0, kj, bj, cj, A, P, C, X, X2, D } = s, l = T1(Math.abs(e.luecke)), gleich = s.bahnen === 'gleich', hoehe = x => { const h = bahnN(s, x); return h > 0 ? met(T1(h)) : 'gelandet'; }, hoeheJ = x => { const h = bahnJ(s, x); return h > 0 ? met(T1(h)) : 'gelandet'; };
      return { kopf: e.stufe === 'gut' ? 'Übergabe geglückt!' : e.stufe === 'brauchbar' ? 'Mit den Fingerspitzen erwischt!' : 'Vorbeigeflogen!', wahl: `Die Übergabe ist bei $x=${tz(e.x)}$ geplant.${e.x === D / 2 ? ' Das war der Vorschlag von Rudi. Die verschiedenen Flugbahnen hat er weggelassen.' : ''}`,
        satz: e.stufe === 'gut' ? 'Nova streckt den Arm aus, Juno greift zu, und der Staffelstab wechselt mitten im Flug den Buggy. Das Stadion tobt.' : e.stufe === 'brauchbar' ? `Dort sind die beiden ${met(l)} auseinander. Juno hängt sich weit aus dem Fenster und bekommt den Stab gerade noch zu fassen.` : `Dort liegen ${met(l)} zwischen den beiden. Der Staffelstab segelt allein weiter und landet bei den Fans.`,
        titel: 'Wo treffen sich die Bahnen?', spalten: ['', 'Stelle', 'Nova dort', 'Juno dort'], zeilen: tabelle([[e.x, 'deine Wahl'], [T1(X), 'passt'], [D / 2, 'Rudi']], x => { const g = x === T1(X) ? X : x; return [met(x), hoehe(g), hoeheJ(g)]; }),
        rechnung: `$${quad(-k, b, h0)}=${quad(-kj, bj, cj)}$. ` + (gleich ? `Der Teil mit $x^2$ ist auf beiden Seiten gleich und fällt weg: $${lin(P, C, 'x')}=0$, also $x${rund(X)}$.` : `Alles auf eine Seite und durch $${tz(A)}$ teilen: ${Fn.pq(r(P / A), r(C / A))}. Zwischen den Rampen liegt nur $x${rund(X)}$.`) };
    },
  };
  const E2 = {
    id: 'banner', soll: s => T1(s.xm), rat: s => s.xs, schlecht: s => s.xs, fehler: s => ({ Rudi: s.xs, 'Mitte bis zur Landung': T1(s.ende / 2) }),
    werte: (s, x) => { const lang = abstand(s, x); return { x, lang, stufe: stufe(x, s.xm, { gut: .01, ok: .05, gutMin: .1 }) }; },
    bericht(s, e) {
      const { k2, db, dc, xm, dm, xs } = s, fehlt = kurz(dm - e.lang, 2), kein = e.lang <= 0;
      return { kopf: e.stufe === 'gut' ? 'Das längste Banner der Marsgeschichte!' : e.stufe === 'brauchbar' ? 'Fast das längste Banner.' : kein ? 'Hier passt gar kein Banner hin.' : 'Da wäre mehr Platz gewesen.', wahl: `Das Banner hängt bei $x=${tz(e.x)}$.${e.x === xs ? ' Das war der Vorschlag von Rudi. Dass der Strahl schräg ist, hat er weggelassen.' : ''}`,
        satz: kein ? 'Der Strahl liegt dort über der Flugbahn. Nova fliegt eine Ehrenrunde ohne Banner.' : e.stufe === 'gut' ? `${met(kurzT(e.lang))} Stoff entrollen sich im Licht: „Danke, Mars!“ Rudi weint ins Mikrofon, und niemand schaltet es ab.` : `Es ist ${met(kurzT(e.lang))} lang. ${e.stufe === 'brauchbar' ? `Nur ${fehlt}${NB}m fehlen zum längsten, das merkt niemand außer Kasimir.` : `Möglich wären ${met(kurzT(dm))} gewesen. Das „s“ von „Mars“ musste weg.`}`,
        titel: 'Wo ist am meisten Platz?', spalten: ['', 'Stelle', 'Nova', 'Strahl', 'Banner'], zeilen: tabelle([[e.x, 'deine Wahl'], [T1(xm), 'passt'], [xs, 'Rudi']], x => { const h = finale(s, x); return [met(x), h > 0 ? met(kurzT(h)) : 'gelandet', met(kurzT(strahl(s, x))), abstand(s, x) > 0 ? met(kurzT(abstand(s, x))) : 'keins']; }),
        rechnung: `Abstand $d(x)=${quad(-k2, db, dc)}$. Gleich große Abstände: $${quad(-k2, db, 0)}=0$ bei $x=0$ und $x${rund(db / k2, 2)}$. In der Mitte liegt der größte: $x=${tz(xm)}$ mit $d(${tz(xm)})=${tz(dm)}$.` };
    },
  };
  const kurzT = x => +x.toFixed(2);
  return { LEUTE: Team.LEUTE, FAELLE, OBJEKTE: Team.BUGGYS, partie, fragen, rueckmeldung: Fn.rueckmeldung, bahnN, bahnJ, finale, strahl, abstand, met, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Doppel;
