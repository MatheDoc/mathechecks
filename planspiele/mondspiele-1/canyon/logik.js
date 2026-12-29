'use strict';
/* Der Canyonsprung, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, fn.js und team.js. Längen in m, Tempo v in m/s.
   Felsbogen im Training: y = −k·x·(x − w1), x vom linken Fuß aus, Höhe H1. Wettkampfbogen: Breite w2, Höhe H2, Faktor −k2 von der Mitte aus. Der Buggy ist br breit, sein Rand liegt e neben der Mitte, Abstand zum Fels mindestens ab.
   Sprung: Weite W(v) = c·v². Canyon breite w, Mitte der Landezone m dahinter, zusammen Z. Gesucht ist das Tempo U. Bremsweg p·v² + q·v, Auslauf A. */
const Canyon = (() => {
  const { NB, GROSS, tz } = Kern, { r, kurz, mit, lin, einq, quad, rund, wurzeln, frage, weit, mitte, tabelle } = Fn;
  const FAELLE = { spur: ['mitte', 'rechts'], weite: ['lang', 'kurz'] };
  const ZAHLEN = {
    kaefer: { k: [.1, .125, .2, .25], w1: [8, 14], br: [2, 3], H2: [5, 9], ab: [.3, .4, .5], c: [.05, .06, .08], v: [10, 15, 20] },
    fuchs: { k: [.05, .08, .1], w1: [14, 24], br: [4, 6], H2: [8, 14], ab: [.5, .6, .8], c: [.1, .12, .14], v: [10, 15, 20] },
    mammut: { k: [.04, .05], w1: [26, 40], br: [8, 12], H2: [15, 26], ab: [1, 1.2, 1.5], c: [.15, .2, .24], v: [12, 18, 24] },
  };
  const met = x => mit(x, 'm'), ms = x => mit(x, 'm/s'), rau = (x, n) => Math.abs(x - +x.toFixed(n)) > 1e-9, T1 = x => +x.toFixed(1), ab1 = x => Math.floor(x * 10 + 1e-7) / 10;
  function partie(key, seed, wunsch, letzte) {
    const f = Kern.fall(FAELLE, seed, wunsch, letzte), Z0 = ZAHLEN[key], buggy = Team.BUGGYS.find(m => m.key === key), rechts = f.spur === 'rechts';
    return Fn.ziehe(seed, z => {
      const k = z.einer(Z0.k), w1 = 2 * z.aus(Math.ceil(Z0.w1[0] / 2), Math.floor(Z0.w1[1] / 2)), H1 = r(k * w1 * w1 / 4), d4 = z.aus(1, Math.floor(.4 * w1)), y4 = r(H1 - k * d4 * d4); if (rau(H1, 2) || rau(y4, 2) || H1 > w1 || H1 < .3 * w1 || y4 < .3 * H1 || y4 === H1 / 2) return null;
      const br = z.aus(...Z0.br), e = rechts ? br : br / 2, w2 = 2 * z.aus(Math.ceil(Z0.w1[0] / 2), Math.ceil(.8 * Z0.w1[1])), H2 = z.aus(...Z0.H2), ab = z.einer(Z0.ab), k2 = 4 * H2 / (w2 * w2), rand = H2 - k2 * e * e, D = rand - ab, q = 2 * e / w2; if (w2 === w1 || H2 === H1 || q < .36 || q > .62 || H2 > w2 || H2 < .35 * w2 || k2 * e * e < ab + .3 || D < .4 * H2 || !mitte(D * 10) || ab1(D) === ab1(H2 - ab)) return null;
      const c = z.einer(Z0.c), V = Z0.v, tab = V.map(v => r(c * v * v)), v0 = V[2], W0 = tab[2], v6 = z.aus(V[0] + 1, V[2] + 5), y6 = r(c * v6 * v6), mal = z.einer([2, 3]); if (tab.some(x => rau(x, 2)) || V.includes(v6) || rau(y6, 2)) return null;
      const Z = z.aus(Math.ceil((f.weite === 'lang' ? 1.5 : .35) * W0), Math.floor((f.weite === 'lang' ? 2.3 : .62) * W0)), m = z.aus(Math.max(1, Math.ceil(.12 * Z)), Math.max(1, Math.floor(.25 * Z))), w = Z - m, U = Math.sqrt(Z / c), dreisatz = v0 * Z / W0; if (m < .12 * Z || w < 4 || !rau(U, 1) || !weit(dreisatz, U, .15) || !weit(c * dreisatz ** 2, Z, .15)) return null;
      const p = z.einer([.05, .08, .1]), qb = z.einer([.4, .5, .6, .8, 1]), v8 = z.aus(Math.ceil(1.08 * U), Math.ceil(1.08 * U) + 12), A = r(p * v8 * v8 + qb * v8), P = r(qb / p), Q = r(-A / p); if (rau(A, 1) || rau(P, 1) || rau(Q, 1) || v8 === v6) return null;
      return { ...f, buggy, k, w1, H1, d4, y4, br, e, w2, H2, ab, k2, rand, D, c, V, tab, v0, W0, v6, y6, mal, w, m, Z, U, dreisatz, p, qb, v8, A, P, Q };
    });
  }
  const weite = (s, v) => s.c * v * v;

  function fragen(s) {
    const { k, w1, H1, d4, y4, c, V, tab, v6, y6, mal, p, qb, v8, A, P, Q } = s, h = w1 / 2;
    return [
      frage({ id: 'breite', wer: 'kasimir', einheit: 'm', soll: w1, bekannt: [[h, 'die Mitte des Bogens, nicht seine Breite'], [-w1, 'der Wert mit falschem Vorzeichen'], [k, 'der Faktor vor der Klammer']],
        frage: 'Das ist der Felsbogen auf der Trainingsstrecke. Links steht seine Gleichung, $x$ zählt vom linken Fuß aus. Wie breit ist er unten am Boden?', tipp: 'Am Boden ist die Höhe 0. Ein Produkt ist 0, wenn ein Faktor 0 ist.', weg: `$${tz(-k)}\\cdot x\\cdot(x-${w1})=0$ gilt bei $x=0$ und bei $x=${w1}$. Dazwischen liegen ${met(w1)}.`, merke: `Trainingsbogen: ${met(w1)} breit` }),
      frage({ id: 'hoehe', wer: 'lindqvist', wert: GROSS, einheit: 'm', soll: H1, bekannt: [[h, 'die Stelle, an der er am höchsten ist'], [r(k * h), 'fast. Es fehlt noch einer der beiden Faktoren'], [-H1, 'der richtige Wert mit falschem Vorzeichen']],
        frage: 'Und wie hoch ist der Bogen an seiner höchsten Stelle? Ich muss das ins Protokoll schreiben.', tipp: 'Der höchste Punkt liegt genau in der Mitte zwischen den beiden Füßen. Setze diese Stelle ein.', weg: `Mitte: $x=${w1}:2=${h}$. Einsetzen: $${tz(-k)}\\cdot ${h}\\cdot(${h}-${w1})=${tz(-k)}\\cdot ${h}\\cdot(${-h})=${tz(H1)}$.`, merke: `Trainingsbogen: ${met(H1)} hoch` }),
      frage({ id: 'verschoben', wer: 'rudi', wert: GROSS, felder: ['a =', 'c ='], soll: [-k, H1], bekannt: [[[k, H1], 'fast richtig. Prüfe das Vorzeichen von a'], [[H1, -k], 'die beiden Zahlen, aber vertauscht'], [[-k, 0], 'der Bogen läge dann mit der Spitze am Boden']],
        frage: 'Für die Übertragung stehe ich mitten unter dem Bogen und zähle $x$ von dort aus nach links und rechts. Dann heißt derselbe Bogen $y=ax^2+c$. Was sind $a$ und $c$?', tipp: 'Der Bogen bleibt gleich, nur der Nullpunkt wandert in die Mitte. Seine Form steckt in $a$. Und $c$ ist die Höhe bei $x=0$.', weg: `Gleiche Form, also bleibt $a=${tz(-k)}$. In der Mitte ist der Bogen ${met(H1)} hoch, also $c=${tz(H1)}$.`, merke: `Von der Mitte aus: $y=${quad(-k, 0, H1)}$` }),
      frage({ id: 'neben', wer: 'nova', einheit: 'm', soll: y4, bekannt: [[r(k * d4 * d4), 'so viel ist der Bogen dort niedriger als in der Mitte'], [r(H1 + k * d4 * d4), 'der Wert ohne das Minuszeichen'], [r(H1 - k * d4), 'der Wert, wenn man das Quadrat vergisst'], [r(-k * d4 * (d4 - w1)), 'die Höhe an dieser Stelle vom linken Fuß aus, nicht von der Mitte aus']],
        frage: `Von der Mitte aus, das gefällt mir, da fahre ich ja auch. Wie hoch ist der Bogen ${met(d4)} neben der Mitte?`, tipp: `Nimm die Gleichung von der Mitte aus und setze ${d4} für $x$ ein.`, weg: `$${einq(-k, 0, H1, d4)}=${tz(y4)}$`, merke: `${met(d4)} neben der Mitte: ${met(y4)} hoch` }),
      /* ---------- Der Canyon ---------- */
      frage({ zwei: true, id: 'faktor', wer: 'kasimir', wert: GROSS, soll: c, bekannt: [[r(tab[0] / V[0]), 'durch das Tempo geteilt, nicht durch sein Quadrat'], [r(1 / c), 'der Kehrwert'], [r((tab[2] - tab[0]) / (V[2] - V[0])), 'die Steigung zwischen zwei Sprüngen. Der Zusammenhang ist aber nicht linear']],
        frage: 'Links stehen drei Testsprünge. Die Weite hängt quadratisch vom Tempo ab, und bei Tempo 0 fliegt natürlich niemand: $W(v)=k\\cdot v^2$. Wie groß ist $k$?', tipp: 'Setze einen Testsprung ein, also Tempo und Weite. Dann löse nach $k$ auf.', weg: `$${tz(tab[0])}=k\\cdot ${V[0]}^2$, also $k=\\frac{${tz(tab[0])}}{${V[0] ** 2}}=${tz(c)}$. Probe: $${tz(c)}\\cdot ${V[2]}^2=${tz(tab[2])}$.`, merke: `Sprungweite: $W(v)=${quad(c, 0, 0, 'v')}$` }),
      frage({ zwei: true, id: 'test', wer: 'lindqvist', einheit: 'm', soll: y6, bekannt: [[r(c * v6), 'der Wert, wenn man das Quadrat vergisst'], [r((c * v6) ** 2), 'der Wert, wenn man auch den Faktor quadriert']],
        frage: `Ich stelle eine Kamera für einen Sprung mit ${ms(v6)} auf. Wie weit fliegt der Buggy dann?`, tipp: 'Setze das Tempo ein. Erst quadrieren, dann malnehmen.', weg: `$W(${v6})=${tz(c)}\\cdot ${v6}^2=${tz(y6)}$`, merke: `Bei ${ms(v6)} fliegt der Buggy ${met(y6)} weit` }),
      frage({ zwei: true, id: 'vielfach', wer: 'rudi', soll: mal * mal, bekannt: [[mal, 'so viel schneller ist sie. Die Weite wächst aber stärker'], [2 * mal, 'verdoppelt statt quadriert']],
        frage: `Und wenn Nova ${mal === 2 ? 'doppelt' : 'dreimal'} so schnell abspringt? Das Wievielfache der Weite schafft sie dann?`, tipp: `Probiere es aus: Rechne die Weite für ein Tempo und für das ${mal === 2 ? 'Doppelte' : 'Dreifache'} davon. Dann teile.`, weg: `$W(${mal}v)=${tz(c)}\\cdot(${mal}v)^2=${mal * mal}\\cdot ${tz(c)}v^2$. Das ist das ${mal * mal}-Fache.`, merke: `${mal === 2 ? 'Doppeltes' : 'Dreifaches'} Tempo: ${mal * mal}-fache Weite` }),
      frage({ zwei: true, id: 'bremsen', wer: 'lindqvist', wert: GROSS, einheit: 'm/s', soll: v8, bekannt: [[r(-P - v8), 'die negative Lösung der Gleichung']],
        frage: `Nach der Landung muss sie bremsen. Der Bremsweg ist $B(v)=${quad(p, qb, 0, 'v')}$, und der Auslauf ist ${met(A)} lang. Wie schnell darf sie höchstens sein?`, tipp: `Setze den Bremsweg gleich ${kurz(A)}. Bringe alles auf eine Seite, teile durch den Faktor vor $v^2$ und nimm die pq-Formel.`, weg: `$${quad(p, qb, 0, 'v')}=${tz(A)}$. Alles auf eine Seite und durch $${tz(p)}$ teilen: ${Fn.pq(P, Q, 1, 'v')}. Ein negatives Tempo gibt es hier nicht.`, merke: `Wegen des Auslaufs höchstens ${ms(v8)}` }),
    ];
  }

  const E1 = {
    id: 'dach', soll: s => ab1(s.D), rat: s => r(s.H2 - s.ab), schlecht: s => r(s.H2 - s.ab), fehler: s => ({ Rudi: r(s.H2 - s.ab), 'Abstand vergessen': ab1(s.rand), [s.spur === 'mitte' ? 'ganze statt halbe Breite' : 'halbe statt ganze Breite']: ab1(s.H2 - s.k2 * (s.spur === 'mitte' ? s.br : s.br / 2) ** 2 - s.ab) }),
    werte: (s, x) => { const luft = s.rand - x, d = luft - s.ab; return { x, luft, d, stufe: d >= -1e-9 && x >= ab1(s.D) - 1e-9 ? 'gut' : d >= 0 && d <= .1 * s.H2 || d < 0 && luft >= .5 * s.ab ? 'brauchbar' : 'daneben' }; },
    bericht(s, e) {
      const { w2, H2, e: rand, br, ab, k2 } = s, m = spur(s), l = T1(Math.abs(e.luft)), b = w2 / 2;
      return { kopf: e.stufe === 'gut' ? 'Durch! Und höher geht es nicht.' : e.luft < 0 ? 'Krach! Das Dach hängt im Fels.' : e.d < 0 ? 'Durch, aber viel zu knapp.' : e.stufe === 'brauchbar' ? 'Durch, aber es ging noch höher.' : 'Durch, aber viel zu niedrig.', wahl: `Das Dach steht auf ${met(e.x)}.${e.x === r(H2 - ab) ? ' Das war der Vorschlag von Rudi. Die Breite des Buggys hat er weggelassen.' : ''}`,
        satz: e.stufe === 'gut' ? `Nova rollt unter dem Bogen durch, oben bleiben ${met(l)} Luft. Die Jury zückt die Bestnote.` : e.luft < 0 ? `An den Ecken fehlen ${met(l || .1)}. Das Dach ist jetzt ein Cabrio, und Nova findet das eigentlich ganz schön.` : e.d < 0 ? `An den Ecken bleiben nur ${met(kurz2(e.luft))} Luft. Dr. Lindqvist zieht dafür Punkte ab.` : `An den Ecken bleiben ${met(l)} Luft. Das ist sicher, aber andere Teams waren höher.`,
        titel: 'Wie hoch darf das Dach sein?', spalten: ['', 'Dach', 'Fels über der Ecke', 'Luft'], zeilen: tabelle([[e.x, 'deine Wahl'], [ab1(s.D), 'passt'], [r(H2 - ab), 'Rudi']], x => [met(x), met(T2(s.rand)), s.rand - x < 0 ? 'keine' : met(kurz2(s.rand - x))]),
        rechnung: `Von der Mitte aus: $y=ax^2+${H2}$. Am Fuß ist $a\\cdot ${b}^2+${H2}=0$, also $a${rund(-k2, 4)}$. Die Ecke liegt ${met(rand)} neben der Mitte${m}: Fels in ${met(T2(s.rand))} Höhe. Abzüglich ${met(ab)} Abstand, abgerundet: ${met(ab1(s.D))}.` };
    },
  };
  const T2 = x => +x.toFixed(2), kurz2 = x => Math.max(.01, T2(x)), spur = s => s.spur === 'mitte' ? ' (halbe Breite)' : ' (ganze Breite)';
  const E2 = {
    id: 'tempo', soll: s => T1(s.U), rat: s => T1(s.dreisatz), schlecht: s => T1(s.dreisatz), fehler: s => ({ Rudi: T1(s.dreisatz), 'nur bis zum Rand': T1(Math.sqrt(s.w / s.c)), 'Wurzel vergessen': T1(s.Z / s.c) }),
    werte: (s, x) => { const W = weite(s, x), d = W - s.Z, m = Math.abs(d); return { x, W, d, stufe: m <= Math.max(.15, .015 * s.Z) ? 'gut' : m <= .09 * s.Z ? 'brauchbar' : 'daneben' }; },
    bericht(s, e) {
      const { c, w, m, Z, U } = s, l = T1(Math.abs(e.d)), rein = e.W < w, rudi = e.x === T1(s.dreisatz);
      return { kopf: e.stufe === 'gut' ? 'Mitten in der Landezone!' : e.stufe === 'brauchbar' ? 'Gelandet, aber nicht in der Mitte.' : rein ? 'Zu kurz! Das Fangnetz hält.' : 'Zu weit, ab ins Geröll.', wahl: `Nova springt mit ${ms(e.x)} ab.${rudi ? ' Das war der Vorschlag von Rudi. Er hat so getan, als wäre der Zusammenhang linear.' : ''}`,
        satz: e.stufe === 'gut' ? 'Vier Räder setzen gleichzeitig auf, roter Staub steigt in den Himmel. Rudi verliert vor Freude sein Mikrofon.'.replace('Vier', s.buggy.key === 'mammut' ? 'Sechs' : 'Vier') : e.stufe === 'brauchbar' ? `Nova landet ${met(l)} ${e.d < 0 ? 'vor' : 'hinter'} der Mitte. Der Buggy hüpft noch dreimal, dann steht er.` : rein ? `Nach ${met(T1(e.W))} geht es abwärts. Das Netz fängt Nova auf, und sie will sofort wieder hoch.` : `Nova landet ${met(l)} hinter der Mitte und holpert durchs Geröll. Zwei Schrauben fehlen, sonst ist alles dran.`,
        titel: 'Welches Tempo passt?', spalten: ['', 'Tempo', 'Sprungweite', 'Mitte der Landezone'], zeilen: tabelle([[e.x, 'deine Wahl'], [T1(U), 'passt'], [T1(s.dreisatz), 'Rudi']], x => [ms(x), met(T1(weite(s, x === T1(U) ? U : x))), met(Z)]),
        rechnung: `Nova muss $${w}+${m}=${Z}$ Meter weit springen: $${quad(c, 0, 0, 'v')}=${Z}$. Durch $${tz(c)}$ teilen: $v^2${rund(Z / c, 2)}$. Wurzel ziehen: $v${rund(U)}$. Ein negatives Tempo gibt es hier nicht.` };
    },
  };
  return { LEUTE: Team.LEUTE, FAELLE, OBJEKTE: Team.BUGGYS, partie, fragen, rueckmeldung: Fn.rueckmeldung, weite, met, ms, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Canyon;
