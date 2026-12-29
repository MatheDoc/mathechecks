'use strict';
/* Der Riesensatz, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, fn.js und team.js. x ist die Entfernung vom Absprung, Höhen über dem Mondboden am Stadion, alles in m.
   Probesprung p(x) = −k·x² + b·x, Weite R = b/k. Kameras in Höhe hc bei xa und xb. Wettkampf w(x) = p(x) + h0 von der Rampe, Landung in Höhe z (Krater unter 0, Plateau über der Rampe) bei L.
   Eröffnung e(x) = −k·x² + B·x + h0, höchster Punkt (xs | H). Seil s(x) = n·x + q; e und s treffen sich bei u1 (im Steigen) und u2 (im Fallen), U ist die gesuchte Stelle. */
const Riesensatz = (() => {
  const { NB, GROSS, tz } = Kern, { r, kurz, mit, lin, ein, einq, quad, wurzeln, frage, stufe, weit, tabelle, mische } = Fn;
  const FAELLE = { ziel: ['krater', 'plateau'], griff: ['fallen', 'steigen'] };
  const ZAHLEN = {
    frosch: { k: [.04, .05], R: [18, 30], h0: [1, 1.5, 2, 2.5, 3], tief: [2, 5], hoch: [1, 3], d: 2 },
    kaenguru: { k: [.02, .025], R: [40, 60], h0: [2, 3, 4, 5, 6], tief: [4, 9], hoch: [2, 6], d: 5 },
    floh: { k: [.01, .0125], R: [80, 120], h0: [4, 5, 6, 8, 10], tief: [8, 18], hoch: [4, 12], d: 10 },
  };
  const met = x => mit(x, 'm'), rau = (x, n) => Math.abs(x - +x.toFixed(n)) > 1e-9;

  /* drei Messreihen, alle von 0 bis zur selben Höhe: Nova quadratisch, Kamera linear, Rover weder noch */
  function radar(z, Z) {
    const k = z.einer(Z.k), b = z.aus(10, 14) / 10, X = [0, 1, 2, 3, 4].map(i => i * Z.d), nova = X.map(x => r(-k * x * x + b * x)), E = nova[4]; if (b - 7 * k * Z.d < .15 || rau(E / 4, 2) || nova.some(h => rau(h, 2))) return null;
    const g = E > 12 ? 1 : .5, m = [0, 1, 2].map(() => z.aus(1, Math.floor(E / g) - 1) * g).sort((p, q) => p - q), rover = [0, ...m, E], diff = L => L.slice(1).map((h, i) => r(h - L[i])), zu = diff(rover), zz = diff(zu);
    if (zu.some(x => x < .08 * E) || Math.max(...zz) - Math.min(...zz) < .25 * E) return null;
    const L = mische(z, [['nova', nova], ['kamera', X.map((_, i) => r(E / 4 * i))], ['rover', rover]]).map(([wer, h], i) => ({ nr: i + 1, wer, h, zu: diff(h) })); return { X, reihen: L };
  }
  function partie(key, seed, wunsch, letzte) {
    const f = Kern.fall(FAELLE, seed, wunsch, letzte), Z = ZAHLEN[key], stiefel = Team.STIEFEL.find(m => m.key === key), krater = f.ziel === 'krater';
    return Fn.ziehe(seed, w => {
      const k = w.einer(Z.k), b = w.aus(8, 12) / 10, R = r(b / k); if (R % 1 || R < Z.R[0] || R > Z.R[1]) return null;
      const x1 = w.aus(Math.ceil(.15 * R), Math.floor(.85 * R)), h1 = r(-k * x1 * x1 + b * x1), xa = w.aus(Math.ceil(.1 * R), Math.floor(.36 * R)), xb = R - xa, hc = r(k * xa * xb); if (rau(h1, 1) || rau(hc, 1) || hc < 1.5 || Math.abs(x1 - R / 2) < .08 * R || [xa, xb].includes(x1)) return null;
      const h0 = w.einer(Z.h0), z = krater ? -w.aus(...Z.tief) : h0 + w.aus(...Z.hoch), q1 = r((z - h0) / k), N1 = wurzeln(-R, q1); if (rau(q1, 1) || !N1 || z > .72 * (R * R * k / 4 + h0)) return null;
      const L = N1[1], ohneRampe = (wurzeln(-R, z / k) || [0, 0])[1]; if (!weit(R, L, .1) || !weit(ohneRampe, L, .02)) return null;
      const B = r(b + w.aus(1, 3) / 10), xs = r(B / (2 * k)), H = r(B * B / (4 * k) + h0), R2 = r(B / k); if (rau(xs, 1) || rau(H, 2)) return null;
      const n = w.einer([.1, .2, .3, -.1, -.2]), q = h0 + w.aus(2, Math.floor(H)) * (key === 'frosch' ? .5 : 1), P = r((B - n) / k), Q = r((q - h0) / k), N2 = wurzeln(-P, Q); if (rau(P, 1) || rau(Q, 1) || !N2 || r(n * R2 + q) < 2 || Math.max(q, r(n * R2 + q)) > .95 * H) return null;
      const [u1, u2] = N2, s = x => r(n * x + q), ys = s(xs), ab = r(H - ys); if (u1 < .1 * R2 || u1 < 2 || u1 > .85 * xs || u2 < 1.15 * xs || u2 > .95 * R2 || ab < .12 * H) return null;
      const g = key === 'frosch' ? 1 : 5, m1 = w.aus(Math.ceil(.06 * R2 / g), Math.floor(.3 * R2 / g)) * g, m2 = w.aus(Math.ceil(.6 * R2 / g), Math.floor(.95 * R2 / g)) * g, x7 = w.aus(Math.ceil(.3 * R2), Math.floor(.8 * R2)); if ([m1, m2, xs].includes(x7) || [m1, m2, x7].some(x => rau(s(x), 1) || Math.abs(x - u1) < .5 || Math.abs(x - u2) < .5)) return null;
      const hs = Math.ceil(H) + w.aus(2, 5), ra = radar(w, Z); if (!ra) return null;
      return { ...f, stiefel, k, b, R, x1, h1, xa, xb, hc, h0, z, L, ohneRampe, B, xs, H, R2, n, q, u1, u2, U: f.griff === 'fallen' ? u2 : u1, falsch: f.griff === 'fallen' ? u1 : u2, ys, ab, m1, m2, y1: s(m1), y2: s(m2), x7, y7: s(x7), hs, ...ra };
    });
  }
  const wettkampf = (s, x) => -s.k * x * x + s.b * x + s.h0, eroeffnung = (s, x) => -s.k * x * x + s.B * x + s.h0, seil = (s, x) => s.n * x + s.q;
  /* pq-Formel zu x² − P·x + Q = 0 */
  const pq = (P, Q) => Fn.pq(-P, Q);

  function fragen(s) {
    const { k, b, R, x1, h1, xa, xb, hc, h0, B, xs, H, R2, n, q, ys, ab, m1, m2, y1, y2, x7, y7, hs, reihen } = s, nr = wer => reihen.find(z => z.wer === wer).nr, liste = L => L.map(x => kurz(x)).join('; '), nova = reihen.find(z => z.wer === 'nova'), schritt = r(Math.abs(nova.zu[1] - nova.zu[0]));
    return [
      frage({ id: 'hoehe', wer: 'kasimir', einheit: 'm', soll: h1, bekannt: [[r(b * x1), 'der Wert ohne den Teil mit x²'], [r(-k * x1 + b * x1), 'der Wert, wenn man das Quadrat vergisst'], [r(k * x1 * x1 + b * x1), 'der Wert ohne das Minuszeichen vor x²'], [r((k * x1) ** 2 * -1 + b * x1), 'der Wert, wenn man auch den Faktor vor x² quadriert']],
        frage: `Schau dir Novas Probesprung an! Links steht ihre Flugbahn. Wie hoch ist sie nach ${met(x1)}?`, tipp: `Setze ${x1} für $x$ ein. Erst quadrieren, dann malnehmen.`, weg: `$p(${x1})=${einq(-k, b, 0, x1)}=${tz(h1)}$`, merke: `Probesprung: nach ${met(x1)} ist Nova ${met(h1)} hoch` }),
      frage({ id: 'radar', wer: 'rudi', wert: GROSS, felder: ['Nova', 'Kamera', 'Rover'], soll: ['nova', 'kamera', 'rover'].map(nr), hinweis: 'Trage die Nummern der Reihen ein.',
        frage: 'Hilf mir mal: Hier sind drei Messreihen ohne Namen. Die Kamera fuhr am geraden Seil hinauf, Nova flog eine Parabel, der Rover rumpelte über Felsen. Welche Reihe gehört wozu?',
        tipp: 'Rechne in jeder Reihe aus, um wie viel die Höhe von Messung zu Messung wächst. Linear: Der Zuwachs bleibt gleich. Quadratisch: Der Zuwachs ändert sich jedes Mal um gleich viel.',
        weg: reihen.map(z => `Reihe${NB}${z.nr}, Zuwachs ${liste(z.zu)}: ${z.wer === 'nova' ? `jedes Mal ${kurz(schritt)} weniger, also Nova` : z.wer === 'kamera' ? 'immer gleich, also die Kamera' : 'ohne Regel, also der Rover'}.`).join('<br>'), merke: `Radar: Reihe${NB}${nr('nova')} ist Nova, ${nr('kamera')} die Kamera, ${nr('rover')} der Rover` }),
      frage({ id: 'landung', wer: 'lindqvist', einheit: 'm', soll: R, bekannt: [[r(R / 2), 'die Stelle, an der Nova am höchsten ist'], [r(b * k), 'malgenommen statt geteilt'], [r(1 / k), 'der Kehrwert des Faktors vor x²']],
        frage: 'Zurück zum Probesprung. Ich muss den Boden dort absperren, wo Nova landet. Wie weit ist das vom Absprung weg?', tipp: 'Bei der Landung ist die Höhe 0. In beiden Summanden steckt ein $x$, das kannst du ausklammern.', weg: `$${quad(-k, b, 0)}=0$. Ausklammern: $x\\cdot(${lin(-k, b, 'x')})=0$, also $x=0$ (Absprung) oder $x=\\frac{${tz(b)}}{${tz(k)}}=${tz(R)}$.`, merke: `Der Probesprung ist ${met(R)} weit` }),
      frage({ id: 'kameras', wer: 'kasimir', wert: GROSS, felder: ['im Steigen', 'im Fallen'], soll: [xa, xb], bekannt: [[[xb, xa], 'die beiden richtigen Entfernungen, nur vertauscht'], [[-xb, -xa], 'die beiden Entfernungen mit falschem Vorzeichen']],
        frage: `Gut, dann hänge ich zwei Kameras auf, beide in genau ${met(hc)} Höhe. Die eine filmt den Aufstieg, die andere den Fall. In welchen Entfernungen fliegt Nova an ihnen vorbei?`, tipp: `Setze die Flugbahn gleich ${kurz(hc)}. Bringe alles auf eine Seite und teile durch den Faktor vor $x^2$. Dann hilft die pq-Formel.`,
        weg: `$${quad(-k, b, 0)}=${tz(hc)}$. Alles auf eine Seite und durch $${tz(-k)}$ teilen: ${pq(R, r(hc / k))}.`, merke: `${met(hc)} hoch ist Nova bei ${met(xa)} und bei ${met(xb)}` }),
      /* ---------- Die Eröffnung ---------- */
      frage({ zwei: true, id: 'hoechster', wer: 'lindqvist', wert: GROSS, einheit: 'm', soll: H, bekannt: [[xs, 'die Entfernung, in der Nova am höchsten ist'], [r(H - h0), 'die Höhe über der Rampe, nicht über dem Mondboden'], [h0, 'die Höhe der Rampe'], [r(b * b / (4 * k) + h0), 'die größte Höhe im Wettkampf']],
        frage: `Moment! Über der Bahn hängen Scheinwerfer, ${met(hs)} hoch. Wie hoch kommt Nova höchstens?`, tipp: `Gesucht ist der Scheitelpunkt. Er liegt in der Mitte zwischen zwei gleich hohen Stellen, zum Beispiel dort, wo die Höhe wieder ${kurz(h0)} ist.`,
        weg: `Gleich hoch wie die Rampe: $${quad(-k, B, 0)}=0$, also bei $x=0$ und $x=${tz(R2)}$. In der Mitte liegt $x=${tz(xs)}$. Einsetzen: $${einq(-k, B, h0, xs)}=${tz(H)}$. Das passt unter die Scheinwerfer.`, merke: `Eröffnung: höchster Punkt nach ${met(xs)}, ${met(H)} hoch` }),
      frage({ zwei: true, id: 'seil', wer: 'kasimir', wert: GROSS, felder: ['m =', 'b ='], soll: [n, q], bekannt: [[[q, n], 'die beiden Zahlen, aber vertauscht'], [[n, y1], 'die richtige Steigung, aber die erste Messung statt des Startwerts'], [[-n, q], 'fast alles richtig. Prüfe, ob das Seil steigt oder fällt'], [[r(1 / n), q], 'Entfernung durch Höhe statt Höhe durch Entfernung']],
        frage: 'Dicht neben Novas Bahn habe ich ein Seil gespannt, ganz gerade. Daran kommt später die Leuchtfackel. An zwei Stellen habe ich die Höhe gemessen. Wie lautet die Gleichung $s(x)=m\\cdot x+b$?', tipp: 'Erst die Steigung aus den beiden Punkten: Höhenunterschied durch Entfernungsunterschied. Dann einen Punkt einsetzen und $b$ ausrechnen.',
        weg: `$m=\\frac{${tz(y2)}-${tz(y1)}}{${m2}-${m1}}=${tz(n)}$. Einsetzen: $${tz(y1)}=${ein(n, 0, m1)}+b$, also $b=${tz(q)}$. Damit ist $s(x)=${lin(n, q, 'x')}$.`, merke: `Seil: $s(x)=${lin(n, q, 'x')}$` }),
      frage({ zwei: true, id: 'mikro', wer: 'rudi', einheit: 'm', soll: y7, bekannt: [[r(n * x7), 'der Höhenunterschied zum Anfang des Seils'], [r(eroeffnung(s, x7)), 'die Höhe von Nova an dieser Stelle'], [r((x7 - q) / n), 'die Entfernung zu dieser Höhe']],
        frage: `Oh, ein Seil! Da hänge ich mein Mikrofon dran, ${met(x7)} vom Absprung entfernt. Wie hoch hängt es dann?`, tipp: 'Setze die Entfernung in die Gleichung des Seils ein.', weg: `$s(${x7})=${ein(n, q, x7)}=${tz(y7)}$`, merke: `Mikrofon bei ${met(x7)}: ${met(y7)} hoch` }),
      frage({ zwei: true, id: 'platz', wer: 'lindqvist', einheit: 'm', soll: ab, bekannt: [[ys, 'die Höhe des Seils an dieser Stelle'], [H, 'die größte Höhe von Nova'], [r(H + ys), 'die Summe der beiden Höhen'], [r(H - q), 'der Unterschied zum Anfang des Seils']],
        frage: 'Und an ihrem höchsten Punkt macht Nova einen Salto. Wie viele Meter ist sie dort über dem Seil?', tipp: `Den höchsten Punkt kennst du schon. Rechne aus, wie hoch das Seil in derselben Entfernung hängt.`, weg: `Seil bei ${met(xs)}: $${ein(n, q, xs)}=${tz(ys)}$. Unterschied: $${tz(H)}-${tz(ys)}=${tz(ab)}$.`, merke: `Beim Salto ist Nova ${met(ab)} über dem Seil` }),
    ];
  }

  const T1 = x => +x.toFixed(1), T0 = x => Math.max(0, +x.toFixed(1));
  const E1 = {
    id: 'matte', soll: s => T1(s.L), rat: s => s.R, schlecht: s => s.R, werte: (s, x) => ({ x, neben: x - s.L, stufe: stufe(x, s.L, { gut: .01, ok: .06, gutMin: .1 }) }), fehler: s => ({ Rudi: s.R, 'Rampe vergessen': T1(s.ohneRampe), 'höchster Punkt': T1(s.R / 2) }),
    bericht(s, e) {
      const { k, b, h0, z, L, R } = s, krater = s.ziel === 'krater', weg = T1(Math.abs(e.neben)), kurzDavor = e.neben < 0;
      return { kopf: e.stufe === 'gut' ? 'Mitten auf die Matte!' : e.stufe === 'brauchbar' ? 'Am Rand der Matte gelandet.' : 'Neben der Matte gelandet.', wahl: `Die Mitte der Matte liegt bei ${met(e.x)}.${e.x === R ? ` Das war der Vorschlag von Rudi. Rampe und ${krater ? 'Krater' : 'Plateau'} hat er weggelassen.` : ''}`,
        satz: e.stufe === 'gut' ? `Nova federt einmal nach und verbeugt sich. Rudi brüllt „Riesensatz!“ in sein Mikrofon.` : e.stufe === 'brauchbar' ? `Nova landet ${met(weg)} neben der Mitte, rollt sich ab und reckt den Daumen. Kasimir atmet wieder.` : `Nova landet ${met(weg)} ${kurzDavor ? 'hinter' : 'vor'} der Mitte und pflügt durch den Mondstaub. Ihr Anzug hält, ihre Laune auch: „Noch mal!“`,
        titel: 'Wo muss die Matte liegen?', spalten: ['', 'Mitte der Matte', 'Nova landet bei', 'daneben'], zeilen: tabelle([[e.x, 'deine Wahl'], [T1(L), 'passt'], [R, 'Rudi']], x => [met(x), met(T1(L)), met(T0(Math.abs(x - T1(L))))]),
        rechnung: `$${quad(-k, b, h0)}=${tz(z)}$. Alles auf eine Seite und durch $${tz(-k)}$ teilen: ${pq(R, r((z - h0) / k))}. ${krater ? 'Eine negative Entfernung gibt es hier nicht' : 'Bei der kleineren Lösung steigt Nova noch'}, also ${met(T1(L))}.` };
    },
  };
  const E2 = {
    id: 'fackel', soll: s => T1(s.U), rat: s => T1(s.falsch), schlecht: s => T1(s.falsch), werte: (s, x) => ({ x, neben: x - s.U, luecke: eroeffnung(s, x) - seil(s, x), stufe: stufe(x, s.U, { gut: .01, ok: .05, gutMin: .1, okMin: .012 * s.R2 }) }), fehler: s => ({ Rudi: T1(s.falsch), 'höchster Punkt': s.xs, 'nur bis zur Rampenhöhe': s.R2 }),
    bericht(s, e) {
      const { k, B, h0, n, q, U, falsch } = s, fallen = s.griff === 'fallen', rat = Math.abs(e.x - falsch) <= Math.abs(falsch) * .05 + .1, l = T1(Math.abs(e.luecke)), phase = fallen ? 'fallen' : 'steigen';
      return { kopf: e.stufe === 'gut' ? 'Die Fackel brennt, die Spiele sind eröffnet!' : e.stufe === 'brauchbar' ? 'Gerade noch erwischt.' : rat ? fallen ? 'Zu früh, der Salto kommt erst noch.' : 'Zu spät, der Salto ist schon vorbei.' : 'Ins Leere gegriffen.',
        wahl: `Die Fackel hängt bei ${met(e.x)} am Seil.${e.x === T1(falsch) ? ' Das war der Vorschlag von Rudi. Er hat die andere Lösung genommen.' : ''}`,
        satz: e.stufe === 'gut' ? fallen ? 'Erst der Salto, dann ein Griff: Nova trägt das Licht hinunter ins Stadion. Zehntausend Helme leuchten auf.' : 'Ein Griff, dann der Salto: Nova malt einen Kreis aus Licht in den Himmel. Zehntausend Helme leuchten auf.' : e.stufe === 'brauchbar' ? 'Nova muss sich ganz lang machen, bekommt die Fackel aber mit zwei Fingern zu fassen.' : rat ? fallen ? 'Nova kommt dicht an der Fackel vorbei, braucht für den Salto aber beide Hände. Das Licht bleibt am Seil.' : 'Nova dreht den Salto ohne Fackel. Den Kreis aus Licht gibt es heute nicht.' : `Nova fliegt dort ${met(l)} ${e.luecke > 0 ? 'über' : 'unter'} dem Seil vorbei. Rudi eröffnet die Spiele mit einer Taschenlampe.`,
        titel: 'Wo hängt die Fackel richtig?', spalten: ['', 'Fackel bei', 'Seil dort', 'Nova dort', 'Nova'], zeilen: tabelle([[e.x, 'deine Wahl'], [T1(U), 'passt'], [T1(falsch), 'Rudi']], x => { const X = [U, falsch].find(v => T1(v) === x) || x, h = eroeffnung(s, X); return [met(x), met(T1(seil(s, X))), h > 0 ? met(T1(h)) : 'gelandet', x < s.xs ? 'steigt' : x === s.xs ? 'ganz oben' : 'fällt']; }),
        rechnung: `$${quad(-k, B, h0)}=${lin(n, q, 'x')}$. Alles auf eine Seite und durch $${tz(-k)}$ teilen: ${pq(r((B - n) / k), r((q - h0) / k))}. Nova soll dort ${phase}, also ${met(T1(U))}.` };
    },
  };
  return { LEUTE: Team.LEUTE, FAELLE, OBJEKTE: Team.STIEFEL, partie, fragen, rueckmeldung: Fn.rueckmeldung, wettkampf, eroeffnung, seil, met, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Riesensatz;
