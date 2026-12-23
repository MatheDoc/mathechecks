'use strict';
/* Das Patent, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../velotec-gemeinsam/kosten.js.
   Gerechnet wird durchgehend in € und Stück: K(x) = a x^3 - b x^2 + c x + d, p(x) = n - m x. Preise sind ganze €, verkauft werden ganze Stück. */
const Patent = (() => {
  const { EPS, zufall, reihe, zahl, eur, tz, KLEIN, GROSS } = Kern, { sgn, poly, loese, zahl0, Kosten } = Velotec;

  /* nah: Bei Zahlen aus der Preis-Absatz-Funktion (q.fein) zählen auch Nachkommastellen */
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: x => zahl(x), nah: (q, x, b) => q.fein ? 0.004 : Math.max(q.einheit === 'Stück' ? 0 : 0.6, Math.abs(b) * 0.0005),
    knapp: (q, x) => q.rand && Math.abs(x - q.soll) <= 1 ? 'Das ist knapp daneben. Prüfe, in welche Richtung hier gerundet werden muss.' : Math.abs(x - q.soll) <= Math.abs(q.soll) * 0.02 ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : '' });

  /* Alle Namen sind männlich (der Haubentaucher, einen Haubentaucher); mz: Mehrzahl.
     a, xw (Wendestelle von K), c, d, m, n: Bereiche der Zahlen */
  const MODELLE = [
    { key: 'taucher', name: 'Haubentaucher', mz: 'Haubentaucher', unter: 'Anhänger, der schwimmen kann', text: 'Rollt hinter dem Rad zum See und fährt dort als Boot weiter. Der günstigste der drei.', a: [.004, .005, .008, .01], xw: reihe(75, 150, 25), c: reihe(250, 600, 10), d: reihe(20000, 60000, 2000), m: [2, 2.5, 4], n: reihe(900, 1500, 10) },
    { key: 'sieben', name: 'Siebenschläfer', mz: 'Siebenschläfer', unter: 'Anhänger, in dem man schläft', text: 'Bett, Dach und Leselampe für die Radreise. Viel Handarbeit, hoher Preis.', a: [.01, .02], xw: reihe(40, 90, 10), c: reihe(400, 1000, 20), d: reihe(20000, 60000, 2000), m: [4, 6, 8], n: reihe(1800, 3000, 20) },
    { key: 'barista', name: 'Barista', mz: 'Baristas', unter: 'Anhänger, der zum Café wird', text: 'Markise auf, Tresen raus, Espresso marsch. Kleine Serie, sehr hoher Preis.', a: [.2, .25, .4, .5], xw: reihe(20, 60, 5), c: reihe(1200, 3000, 50), d: reihe(30000, 90000, 2000), m: [12, 16, 24, 32], n: reihe(4500, 9000, 20) },
  ];
  const FAELLE = { ereignis: ['miete', 'material', 'nachfrage'], richtung: ['rauf', 'runter'] };

  /* Ein Quartal: Kosten f und Preis-Absatz-Funktion p(x) = n - m x */
  class Markt {
    constructor(f, n, m) { Object.assign(this, { f, n, m }); }
    p(x) { return this.n - this.m * x; }
    /* verkaufte Stück zum Preis v: alle, die mindestens v zahlen würden */
    x(v) { return Math.max(0, Math.floor((this.n - v) / this.m + 1e-7)); }
    E(x) { return this.p(x) * x; }
    G(x) { return this.E(x) - this.f.K(x); }
    /* alles zu einem gesetzten Preis v */
    bei(v) { const x = this.x(v), E = v * x, K = this.f.K(x); return { p: v, x, E, K, G: E - K }; }
    /* Nullstelle von G' mit Vorzeichenwechsel von + nach - */
    get genau() { const { a, b, c } = this.f; return loese(0, 3 * a, 2 * (this.m - b), c - this.n).pop(); }
    /* bester ganzer Preis: der Gewinn hat genau ein Maximum, deshalb genügt die Umgebung */
    get best() {
      const v = this.p(this.genau), r = Math.ceil(2 * this.m) + 2; let w = null;
      for (let q = Math.max(1, Math.floor(v) - r); q <= Math.ceil(v) + r; q++) { const e = this.bei(q); if (!w || e.G > w.G + EPS) w = e; } return w;
    }
    /* Gewinnschwelle und Gewinngrenze */
    get rand() { const { a, b, c, d } = this.f; return loese(-a, b - this.m, this.n - c, -d).filter(x => x > 0); }
    get pTex() { return poly([[this.n, ''], [-this.m, 'x']]); }
    get pText() { return `${zahl0(this.n)}-${Math.abs(this.m - 1) < EPS ? '' : zahl0(this.m)}x`; }
    get dG() { const { a, b, c } = this.f; return poly([[-3 * a, 'x^2'], [2 * (b - this.m), 'x'], [this.n - c, '']]); }
  }

  /* ---------- Wertung ---------- */
  const fenster = p => Math.max(1, .01 * p), halb = (G, alt, neu) => G >= alt + (neu - alt) / 2;
  const stufe1 = (s, v) => Math.abs(v - s.w.p) <= fenster(s.w.p) ? 'gut' : s.f.bei(v).G >= .9 * s.w.G ? 'brauchbar' : 'daneben';
  const stufe2 = (s, v) => Math.abs(v - s.w2.p) <= fenster(s.w2.p) ? 'gut' : (s.ereignis === 'miete' ? Math.abs(v - s.w2.p) <= .025 * s.w2.p : halb(s.g.bei(v).G, s.alt.G, s.w2.G)) ? 'brauchbar' : 'daneben';

  /* Ein Zahlensatz zu Modell und Fall. Gezogen wird, bis alle Bedingungen halten (README.md, „Zahlen“). */
  function ziehe(modell, ereignis, richtung, seed) {
    const mo = MODELLE.find(v => v.key === modell), z = zufall(seed), vz = richtung === 'rauf' ? 1 : -1, neben = (u, v) => Math.abs(u - v) / v, glatt = x => Math.abs(x - Math.round(x)) < 1e-7;
    for (let i = 0; i < 200000; i++) {
      const a = z.einer(mo.a), xw = z.einer(mo.xw), c = z.einer(mo.c), d = z.einer(mo.d), m = z.einer(mo.m), n = z.einer(mo.n), b = +(3 * a * xw).toFixed(6);
      if (!glatt(b * 100) || b * b >= .95 * 3 * a * c || n <= c || !glatt(n / (2 * m))) continue;
      const f = new Markt(new Kosten(a, b, c, d), n, m), x = f.genau, p = f.p(x);
      if (x < 1.15 * xw || Math.round(x) % 10 === 0 || Math.round(p) % 5 === 0) continue;
      const w = f.best, e = f.bei(n / 2);
      if (w.p % 5 === 0 || !glatt((n - w.p) / m) || w.G < .12 * w.E || e.G >= .9 * w.G) continue;
      /* Änderung; die Miete zählt je Quartal, Material und Nachfrage je Stück */
      let dl, g, rat;
      if (ereignis === 'miete') { dl = 1000 * Math.round((.2 + .2 * z.r()) * d / 1000); if (dl / w.x < .04 * w.p) continue; g = new Markt(new Kosten(a, b, c, d + vz * dl), n, m); rat = w.p + vz * Math.round(dl / w.x); }
      else if (ereignis === 'material') { dl = 5 * Math.round((.12 + .23 * z.r()) * w.p / 5); if (b * b >= .95 * 3 * a * (c + vz * dl)) continue; g = new Markt(new Kosten(a, b, c + vz * dl, d), n, m); rat = w.p + vz * dl; }
      else { dl = 10 * Math.round((.12 + .23 * z.r()) * w.p / 10); if (!glatt(dl / m)) continue; g = new Markt(f.f, n + vz * dl, m); rat = w.p; }
      const w2 = g.best, alt = g.bei(w.p), delta = Math.abs(w2.p - w.p);
      if (g.genau < 1.05 * xw || alt.x < .2 * w2.x || !glatt((g.n - w2.p) / m) || w2.G < .06 * w2.E || neben(rat, w2.p) < .03) continue;
      if (ereignis === 'miete' ? w2.p !== w.p : w2.p % 5 === 0 || delta < .04 * w.p || w2.G - alt.G < .03 * w2.G) continue;
      if (ereignis === 'material' && delta >= dl / 2 || ereignis === 'nachfrage' && (delta <= dl / 2 || delta >= dl)) continue;
      const s = { modell: mo, ereignis, richtung, seed, vz, dl, f, g, w, w2, alt, rat, erl: e, bestX: Math.round(x), bestX2: Math.round(g.genau) };
      /* Rat und eingetragene Stückzahl dürfen nicht zufällig Punkte bringen */
      if (stufe2(s, rat) !== 'daneben' || stufe1(s, w.x) !== 'daneben' || stufe2(s, w2.x) !== 'daneben') continue;
      /* genau eine Gewinnschwelle und eine Gewinngrenze, klar neben ganzen Zahlen und nach der Änderung an anderer Stelle */
      const r = f.rand, r2 = g.rand; if (r.length !== 2 || r2.length !== 2) continue;
      if ([...r, ...r2].some(v => Math.abs(v - Math.round(v)) < .03)) continue;
      Object.assign(s, { ab: Math.ceil(r[0]), bis: Math.floor(r[1]), ab2: Math.ceil(r2[0]), bis2: Math.floor(r2[1]) }); if (s.ab === s.ab2 || s.bis === s.bis2 || s.ab < 5) continue;
      /* Stückzahlen für die kleinen Fragen: Zehner (bei kleiner Serie auch Fünfer) mit ganzem Preis, abseits der Kennzahlen */
      const frei = reihe(10, Math.floor(1.35 * x / 10) * 10, x < 90 ? 5 : 10).filter(q => q >= .35 * x && glatt(f.p(q)) && [w.x, w2.x, e.x, s.ab, s.bis].every(y => neben(q, y) >= .08) && neben(f.p(q), w2.p) > .02);
      if (frei.length < 3) continue;
      const n0 = z.einer(frei), n1 = z.einer(frei.filter(q => q !== n0)), n2 = z.einer(frei.filter(q => q !== n0 && q !== n1));
      const xM = Math.ceil(1.08 * Math.max(r[1], r2[1], e.x, g.n / (2 * m)) / 10) * 10;
      /* Höhe des Bilds: Die Kosten dürfen oben hinauslaufen, sonst ist der Bereich mit Gewinn zu flach */
      const Em = Math.max(e.E, g.E(g.n / (2 * m))), hoch = 1.05 * Math.min(Math.max(f.f.K(xM), g.f.K(xM), Em), 1.4 * Em);
      return Object.assign(s, { n0, n1, n2, xM, hoch, wahl: [z.aus(0, 2), z.aus(0, 2), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1)] });
    }
    throw new Error('Kein Zahlensatz: ' + [modell, ereignis, richtung, seed]);
  }

  const LEUTE = { buch: 'Buchhalterin', meister: 'Meister', vertrieb: 'Vertriebsleiterin', chefin: 'Gesellschafterin', bank: 'Hausbank', markt: 'Marktforscherin', miete: 'Vermieterin', stahl: 'Stahlhändler', einkauf: 'Einkäufer' };
  const N = n => zahl(n, 0), E0 = x => eur(Math.round(x), 0);

  /* Die neun Fragen des Kapitels. frage: Anlass im Szenario, ohne Fachbegriff. tipp: nennt, was gesucht ist. weg: vollständiger Rechenweg. merke: Zeile im Notizblock. */
  function fragen(s) {
    const { f, g, w, dl, vz, n0, n1, n2, alt, modell: { name, mz } } = s, h = f.f, k = g.f, m = f.m, p0 = f.p(n0), p1 = f.p(n1), p2 = f.p(n2), T = [], miete = s.ereignis === 'miete', mat = s.ereignis === 'material';
    const setze = (q, n) => `${tz(q.a)}\\cdot ${tz(n)}^3-${tz(q.b)}\\cdot ${tz(n)}^2+${tz(q.c)}\\cdot ${tz(n)}+${tz(q.d)}`, stueck = n => `${N(n)} Stück`;
    const jeN = (M, n, zusatz = '') => [[M.E(n), `das, was ${stueck(n)}${zusatz} einbringen`], [M.f.K(n), `das, was ${stueck(n)}${zusatz} zusammen kosten`], [M.f.k(n), `das, was ein Stück bei ${stueck(n)}${zusatz} im Schnitt kostet`], [M.G(n), `das Ergebnis bei ${stueck(n)}${zusatz}`], [M.f.K(n) - M.f.d, `der Betrag für ${stueck(n)} ohne die festen Kosten`]];
    const bek = [[h.d, 'der feste Teil der Kosten'], [f.n, 'der Preis, ab dem niemand mehr kauft'], [n0, 'die Stückzahl aus der Marktforschung'], [p0, 'der Preis aus der Marktforschung'], [n1, 'eine Stückzahl aus einer anderen Frage'], [n2, 'eine Stückzahl aus einer anderen Frage'],
      [p1, `der Preis, zu dem sich ${stueck(n1)} verkaufen`], [p2, `der Preis, zu dem sich ${stueck(n2)} verkaufen`], [s.erl.x, 'eine Stückzahl, kein Preis'], [s.erl.E, 'ein Betrag, kein Preis je Stück'], ...jeN(f, n1), ...jeN(f, n2)];
    const bek2 = [[dl, 'nur die Änderung'], [miete ? h.d : mat ? h.c : f.n, 'die Zahl vor der Änderung'], [w.G, 'das Ergebnis vor der Änderung'], [w.x, 'die Stückzahl vor der Änderung'], [w.K, 'der Betrag vor der Änderung'], [alt.E, 'das, was bei diesem Preis hereinkommt'], [alt.K, 'das, was die Anhänger zusammen kosten'],
      [s.ab, 'die Grenze vor der Änderung'], [s.bis, 'die Grenze vor der Änderung'], [s.ab2, 'die untere Grenze, nicht die obere'], [s.bis2, 'die obere Grenze, nicht die untere'], ...bek];
    const neu = (id, o) => T.push({ id, wert: KLEIN, tol: o.einheit === 'Stück' ? 0 : 1, einheit: '€', hinweis: o.einheit === 'Stück' ? 'Ganze Stückzahl.' : 'Auf ganze Euro gerundet genügt.', bekannt: (o.zwei ? bek2 : bek).map(([wert, name]) => ({ wert, name })), ...o });

    /* leichter Einstieg: ablesen oder ganz kurz rechnen */
    [() => neu('fest', { wer: 'buch', betrag: true, soll: h.d, frage: `Noch haben wir keinen ${name} gebaut, die Halle steht aber schon bereit. Welche Kosten haben wir im Quartal selbst dann, wenn wir gar nichts bauen?`,
        tipp: 'Sie fragt nach den Fixkosten. Was bleibt von $K(x)$ übrig, wenn die Stückzahl 0 ist?', weg: `$K(0)=${tz(h.d)}$. Dieser Teil fällt immer an.`, merke: `Kosten ohne Produktion: ${eur(h.d)}` }),
     () => neu('schaetzen', { wer: 'chefin', soll: h.K(n2), tol: Math.max(2000, .03 * h.K(n2)), hinweis: 'In ganzen Euro, zum Beispiel 95 000. Auf 3 % genau genügt.', frage: `Nur grob, damit ich eine Vorstellung habe: Wie viel kosten uns ${N(n2)} ${mz} ungefähr? Ein Blick ins Diagramm genügt.`,
        tipp: 'Fahr im Diagramm auf der Kurve der Kosten zu dieser Stückzahl. Die Achse zählt in Tausend Euro.', weg: `Am Graphen von $K$ liest man bei $x=${tz(n2)}$ etwa ${N(Math.round(h.K(n2) / 1000))} Tausend Euro ab.`, merke: `${stueck(n2)} kosten etwa ${eur(Math.round(h.K(n2) / 1000) * 1000, 0)}` }),
     () => neu('reicht', { wer: 'meister', einheit: 'Stück', soll: n2, tol: Math.max(3, Math.ceil(.08 * n2)), hinweis: 'Ungefähr genügt.', frage: `Für das erste Quartal sind ${N(Math.round(h.K(n2) / 1000))} 000 € eingeplant. Wie viele ${mz} kann ich damit ungefähr bauen? Lies es im Diagramm ab.`,
        tipp: 'Such auf der Kurve der Kosten die Stelle mit diesem Betrag. Die Stückzahl steht unten auf der Achse.', weg: `Der Graph von $K$ erreicht ${N(Math.round(h.K(n2) / 1000))} Tausend Euro bei etwa $x=${tz(n2)}$.`, merke: `Etwa ${N(Math.round(h.K(n2) / 1000))} Tausend Euro reichen für ${stueck(n2)}` })][s.wahl[0]]();
    neu('steigung', { wer: 'vertrieb', fein: true, betrag: true, tol: .004, soll: m, hinweis: 'Ein Betrag in €, wenn nötig mit Nachkommastellen.',
      frage: `Laut Marktforschung kauft ab ${eur(f.n)} niemand mehr einen ${name}. Bei ${eur(p0)} wären es ${N(n0)}, dazwischen geht es gleichmäßig. Um wie viel muss der Preis sinken, damit einer mehr gekauft wird?`,
      bekannt: [[1 / m, 'die Zahl der Käufer, die je Euro dazukommen'], [f.n - p0, 'der Unterschied der beiden Preise'], [f.n, 'der Preis, ab dem niemand mehr kauft'], [p0, 'der Preis aus der Marktforschung'], [n0, 'die Stückzahl aus der Marktforschung'], [p0 / n0, 'der Preis geteilt durch die Stückzahl']].map(([wert, na]) => ({ wert, name: na })),
      tipp: 'Gesucht ist die Steigung der Preis-Absatz-Funktion. Zwei Punkte kennst du, einer hat 0 Stück.',
      weg: `Von 0 auf ${stueck(n0)} fällt der Preis um $${tz(f.n)}-${tz(p0)}=${tz(f.n - p0)}$, je Stück also um $\\frac{${tz(f.n - p0)}}{${tz(n0)}}=${tz(m)}$. Damit ist $p(x)=${f.pTex}$.`, merke: `Je ${eur(m)} weniger kauft einer mehr` });

    /* Preis und Absatz */
    [() => neu('absatz', { wer: 'meister', einheit: 'Stück', frage: `Angenommen, im Katalog stehen ${eur(p1)}. Wie viele ${mz} muss ich dann für das Quartal einplanen?`, soll: n1,
        tipp: 'Er kennt den Preis und sucht die Absatzmenge. Setz die Preis-Absatz-Funktion gleich diesem Preis.', weg: `Aus $${f.pTex}=${tz(p1)}$ folgt $x=\\frac{${tz(f.n)}-${tz(p1)}}{${tz(m)}}=${tz(n1)}$.`, merke: `Zu ${eur(p1)} verkaufen wir ${stueck(n1)}` }),
     () => neu('preis', { wer: 'meister', frage: `Ohne Überstunden schaffe ich ${N(n1)} ${mz} im Quartal. Was dürfen wir höchstens verlangen, damit alle weggehen?`, soll: p1,
        tipp: 'Er kennt die Stückzahl und sucht den Preis dazu. Den liefert die Preis-Absatz-Funktion.', weg: `$p(${tz(n1)})=${tz(f.n)}-${tz(m)}\\cdot ${tz(n1)}=${tz(p1)}$`, merke: `${stueck(n1)} gehen zu höchstens ${eur(p1)} weg` }),
     () => neu('einnahme', { wer: 'chefin', frage: `Nehmen wir an, wir wollen genau ${N(n1)} ${mz} loswerden und verlangen so viel, wie dafür möglich ist. Wie viel Geld kommt herein?`, soll: f.E(n1),
        tipp: 'Sie fragt nach dem Erlös: Preis mal Stückzahl. Den Preis zu dieser Stückzahl liefert die Preis-Absatz-Funktion.', weg: `$p(${tz(n1)})=${tz(f.n)}-${tz(m)}\\cdot ${tz(n1)}=${tz(p1)}$, also $E(${tz(n1)})=${tz(p1)}\\cdot ${tz(n1)}=${tz(f.E(n1))}$.`, merke: `${stueck(n1)} bringen ${eur(f.E(n1))} ein` })][s.wahl[1]]();
    /* Kosten und Ergebnis */
    [() => neu('schnitt', { wer: 'buch', frage: `Wenn wir ${N(n2)} ${mz} bauen: Was kostet uns einer im Schnitt, alles eingerechnet?`, soll: h.k(n2),
        tipp: 'Sie meint die Stückkosten: die Gesamtkosten, verteilt auf alle gebauten Anhänger.', weg: `$k(${tz(n2)})=\\frac{K(${tz(n2)})}{${tz(n2)}}=\\frac{${tz(h.K(n2), 2)}}{${tz(n2)}}\\approx ${tz(h.k(n2), 2)}$`, merke: `Bei ${stueck(n2)} kostet einer im Schnitt ${eur(h.k(n2))}` }),
     () => neu('ergebnis', { wer: 'chefin', frage: `Angenommen, wir verkaufen ${N(n2)} ${mz} zu ${eur(p2)}. Was bleibt nach Abzug aller Kosten übrig? Einen Verlust bitte mit Minus.`, soll: f.G(n2),
        tipp: 'Sie fragt nach dem Gewinn: Erlös minus Gesamtkosten.', weg: `$G(${tz(n2)})=${tz(p2)}\\cdot ${tz(n2)}-K(${tz(n2)})=${tz(f.E(n2))}-${tz(h.K(n2), 2)}=${tz(f.G(n2), 2)}$`, merke: `Ergebnis bei ${stueck(n2)}: ${eur(f.G(n2))}` })][s.wahl[2]]();

    /* Gewinnschwelle und Gewinngrenze: G(x) = 0 */
    const Gtex = M => poly([[-M.f.a, 'x^3'], [M.f.b - M.m, 'x^2'], [M.n - M.f.c, 'x'], [-M.f.d, '']]);
    const wegRand = (M, unten) => { const [u, o] = M.rand; return `Der Gewinn $G(x)=p(x)\\cdot x-K(x)$, zusammengefasst $${Gtex(M)}$, hat die positiven Nullstellen $x_1\\approx ${tz(u, 2)}$ und $x_2\\approx ${tz(o, 2)}$. Dazwischen ist $G(x)>0$. ` + (unten ? `Die kleinste ganze Zahl über $x_1$ ist ${N(Math.ceil(u))}.` : `Die größte ganze Zahl unter $x_2$ ist ${N(Math.floor(o))}.`); };
    neu('schwelle', { wert: GROSS, wer: 'bank', einheit: 'Stück', rand: true, soll: s.ab, frage: `Bevor wir den Kredit für den ${name} bewilligen: Wie viele müsst ihr im Quartal mindestens verkaufen, damit überhaupt etwas übrig bleibt?`,
      tipp: 'Die Bank fragt nach der Gewinnschwelle: Ab welcher Stückzahl sind die Einnahmen größer als die Kosten? Der Preis zur Stückzahl ist $p(x)$.', weg: wegRand(f, true), merke: `Gewinn ab ${stueck(s.ab)}` });
    neu('erloes', { wert: GROSS, wer: 'vertrieb', soll: f.n / 2, frage: 'Mein Team will vor allem Umsatz sehen. Bei welchem Preis nehmen wir am meisten ein?',
      tipp: 'Sie sucht den Preis zum größten Erlös. Es ist $E(x)=p(x)\\cdot x$. Bestimme zuerst die Stückzahl und danach den Preis.',
      weg: `$E(x)=${poly([[f.n, 'x'], [-m, 'x^2']])}$. Aus $E'(x)=${poly([[f.n, ''], [-2 * m, 'x']])}=0$ folgt $x=${tz(s.erl.x)}$, wegen $E^{\\prime\\prime}(x)=${tz(-2 * m)}<0$ ein Maximum. Dazu gehört der Preis $p(${tz(s.erl.x)})=${tz(f.n / 2)}$.`, merke: `Höchste Einnahmen bei ${eur(f.n / 2)}` });

    /* nach der Änderung */
    const [a0, a1] = miete ? [h.d, k.d] : mat ? [h.c, k.c] : [f.n, g.n], wo = s.ereignis === 'nachfrage' ? 'p(x)' : 'K(x)', op = vz > 0 ? '+' : '-';
    neu('term', { zwei: true, wer: 'buch', einheit: '', hinweis: '', tol: .5, soll: a1, frage: 'Damit stimmt eine unserer beiden Formeln nicht mehr, $K(x)$ oder $p(x)$. Genau eine Zahl darin ändert sich. Wie lautet sie jetzt?',
      tipp: 'Betrifft die Änderung die Kosten oder das, was die Leute zahlen? Und hängt sie davon ab, wie viele gebaut werden?',
      weg: `${miete ? 'Die Miete fällt in gleicher Höhe an, egal wie viele gebaut werden. Sie gehört zum festen Teil von $K(x)$' : mat ? `Das Material kostet je Anhänger ${eur(dl)} ${vz > 0 ? 'mehr' : 'weniger'}, bei $x$ Stück also $${tz(dl)}x$. Damit ändert sich in $K(x)$ die Zahl vor $x$` : `Alle würden ${eur(dl)} ${vz > 0 ? 'mehr' : 'weniger'} zahlen als bisher. Damit verschiebt sich die ganze Gerade $p(x)$, und es ändert sich die Zahl ohne $x$`}: $${tz(a0)}${op}${tz(dl)}=${tz(a1)}$.`, merke: `Neue Zahl in $${wo}$: ${zahl(a1)}` });
    const bleib = `Der beste Preis war bisher ${eur(w.p)}. Angenommen, wir lassen ihn so: `;
    [() => neu('ergebnis2', { zwei: true, wer: 'chefin', soll: alt.G, frage: bleib + 'Was bleibt jetzt im Quartal nach Abzug aller Kosten übrig?',
        tipp: 'Sie fragt nach dem Gewinn mit den neuen Zahlen. Bestimme zuerst, wie viele sich zu diesem Preis verkaufen.', weg: `Aus $${g.pTex}=${tz(w.p)}$ folgt $x=${tz(alt.x)}$. $G(${tz(alt.x)})=${tz(w.p)}\\cdot ${tz(alt.x)}-K(${tz(alt.x)})=${tz(alt.E)}-${tz(alt.K, 2)}=${tz(alt.G, 2)}$`, merke: `Bei ${eur(w.p)} bleiben jetzt ${eur(alt.G)}` }),
     () => s.ereignis === 'nachfrage' ? neu('absatz2', { zwei: true, wer: 'meister', einheit: 'Stück', soll: alt.x, frage: bleib + `Wie viele ${mz} muss ich dann bauen?`,
        tipp: 'Er sucht die Absatzmenge zu diesem Preis, jetzt mit der neuen Preis-Absatz-Funktion.', weg: `Aus $${g.pTex}=${tz(w.p)}$ folgt $x=\\frac{${tz(g.n)}-${tz(w.p)}}{${tz(m)}}=${tz(alt.x)}$.`, merke: `Zu ${eur(w.p)} verkaufen wir jetzt ${stueck(alt.x)}` })
      : neu('kosten2', { zwei: true, wer: 'buch', soll: alt.K, frage: bleib + `Was kosten uns die ${mz}, die wir dann verkaufen, jetzt zusammen?`,
        tipp: 'Sie fragt nach den Gesamtkosten mit den neuen Zahlen. Bestimme zuerst, wie viele sich zu diesem Preis verkaufen.', weg: `Aus $${g.pTex}=${tz(w.p)}$ folgt $x=${tz(alt.x)}$. $K(${tz(alt.x)})=${setze(k, alt.x)}=${tz(alt.K, 2)}$`, merke: `${stueck(alt.x)} kosten jetzt ${eur(alt.K)}` })][s.wahl[3]]();
    s.wahl[4] ? neu('grenze2', { zwei: true, wert: GROSS, wer: 'meister', einheit: 'Stück', rand: true, soll: s.bis2, frage: 'Mit einem niedrigen Preis könnten wir sehr viele verkaufen. Bis zu welcher Stückzahl bleibt mit den neuen Zahlen noch etwas übrig?',
        tipp: 'Er sucht die Gewinngrenze: die größte Stückzahl, bei der die Einnahmen noch über den Kosten liegen.', weg: wegRand(g, false), merke: `Gewinn jetzt bis ${stueck(s.bis2)}` })
      : neu('schwelle2', { zwei: true, wert: GROSS, wer: 'bank', einheit: 'Stück', rand: true, soll: s.ab2, frage: `Unsere Zahl von damals gilt nicht mehr. Wie viele ${mz} müsst ihr jetzt im Quartal mindestens verkaufen, damit etwas übrig bleibt?`,
        tipp: 'Die Bank fragt wieder nach der Gewinnschwelle, jetzt mit den neuen Zahlen.', weg: wegRand(g, true), merke: `Gewinn jetzt ab ${stueck(s.ab2)}` });
    return T;
  }

  /* Was sich ändert: [wer, Meldung], Überschrift und Satz für die linke Spalte */
  function ereignis(s) {
    const { dl, vz, modell: { name } } = s, D = `<b class="hell">${eur(dl)}`;
    return { miete: vz > 0 ? { wer: 'miete', rede: `Die Halle ist gefragt wie nie. Ab dem nächsten Quartal kostet sie ${eur(dl)} mehr im Quartal. Tut mir leid.`, titel: 'Die Halle wird teurer', text: `Die Vermieterin verlangt ab dem nächsten Quartal ${D} mehr</b> im Quartal.` }
        : { wer: 'miete', rede: `Den hinteren Teil der Halle braucht ihr ja nicht. Ich vermiete ihn an eine Töpferei, dafür zahlt ihr ab dem nächsten Quartal ${eur(dl)} weniger im Quartal.`, titel: 'Die Halle wird billiger', text: `Eine Töpferei übernimmt einen Teil der Halle. Ab dem nächsten Quartal zahlt ihr ${D} weniger</b> im Quartal.` },
      material: vz > 0 ? { wer: 'stahl', rede: `Stahl ist knapp. Rechnet ab dem nächsten Quartal bei jedem ${name} mit ${eur(dl)} mehr für Material.`, titel: 'Das Material wird teurer', text: `Der Stahlhändler hebt die Preise an. Ab dem nächsten Quartal steckt in jedem ${name} Material für ${D} mehr</b>.` }
        : { wer: 'einkauf', rede: `Ich habe einen neuen Lieferanten gefunden, gleiche Qualität. Ab dem nächsten Quartal kostet das Material für jeden ${name} ${eur(dl)} weniger.`, titel: 'Das Material wird billiger', text: `Der Einkäufer hat einen neuen Lieferanten. Ab dem nächsten Quartal steckt in jedem ${name} Material für ${D} weniger</b>.` },
      nachfrage: vz > 0 ? { wer: 'markt', rede: `Der ${name} ist Testsieger! Wer sich für ihn interessiert, würde jetzt ${eur(dl)} mehr zahlen als bisher.`, titel: `Der ${name} ist Testsieger`, text: `Laut Marktforschung würden alle, die sich für ihn interessieren, jetzt ${D} mehr</b> zahlen als bisher.` }
        : { wer: 'markt', rede: `Im Netz gibt es jetzt einen billigen Nachbau, der euer Patent knapp umgeht. Wer sich für den ${name} interessiert, würde jetzt ${eur(dl)} weniger zahlen als bisher.`, titel: 'Ein Nachbau ist auf dem Markt', text: `Er umgeht das Patent knapp. Laut Marktforschung würden alle, die sich für den ${name} interessieren, jetzt ${D} weniger</b> zahlen als bisher.` } }[s.ereignis];
  }
  /* Vorschlag der Vertriebsleiterin vor Entscheidung 2, immer falsch: Miete umlegen, Material voll weitergeben, bei neuer Nachfrage nichts tun */
  function rat(s) {
    const { dl, vz, w, rat: r, modell: { name } } = s;
    const frage = ' Oder hältst du einen anderen Preis für besser?';
    return (s.ereignis === 'miete' ? `${eur(dl)} ${vz > 0 ? 'mehr' : 'weniger'} Miete, das sind bei ${N(w.x)} Stück rund ${E0(dl / w.x)} für jeden ${name}. Mein Vorschlag: Wir ${vz > 0 ? 'schlagen das auf den Preis auf' : 'lassen das im Preis nach'} und verlangen ${eur(r)} statt ${eur(w.p)}.`
      : s.ereignis === 'material' ? `Jeder ${name} kostet uns ${eur(dl)} ${vz > 0 ? 'mehr' : 'weniger'}. Mein Vorschlag: Wir geben das genau so weiter und verlangen ${eur(r)} statt ${eur(w.p)}.`
      : vz > 0 ? `Der ${name} ist gefragt wie nie. Mein Vorschlag: Wir bleiben bei ${eur(r)} und verkaufen dafür mehr Stück als bisher.` : `Von einem Nachbau lassen wir uns nicht treiben. Mein Vorschlag: Wir bleiben bei ${eur(r)}, auch wenn dann weniger gekauft werden.`) + frage;
  }

  /* ---------- Entscheidungen und Berichte ---------- */
  const werte = (s, nr, v) => ({ nr, v, ...(nr === 1 ? s.f : s.g).bei(v), best: nr === 1 ? s.w : s.w2, stufe: (nr === 1 ? stufe1 : stufe2)(s, v) });
  function bericht(s, e) {
    const eins = e.nr === 1, M = eins ? s.f : s.g, b = e.best, { modell: { name, mz }, dl, vz } = s, x = M.genau, verschenkt = Math.round(b.G - e.G), gleich = e.p === b.p;
    const kopf = gleich ? 'Besser ging es nicht.' : e.stufe === 'gut' ? 'So gut wie perfekt.' : e.stufe === 'brauchbar' ? 'Nah dran, aber es war mehr drin.' : !e.x ? 'Zu diesem Preis kauft niemand.' : e.G < 0 ? 'Dieser Preis bringt Verlust.' : 'Hier bleibt viel Geld liegen.';
    /* typische Fehler erkennen: Stückzahl eingetragen, Preis mit dem höchsten Erlös, alter Preis, Rat */
    const nahe = (u, r = .006) => Math.abs(e.p - u) <= Math.max(1, r * u), mehr = eur(verschenkt, 0);
    const grund = gleich ? 'Mehr war in diesem Quartal nicht zu holen.' : e.stufe === 'gut' ? `Mit ${eur(b.p)} wären es nur ${mehr} mehr gewesen.`
      : (e.stufe === 'daneben' && (nahe(x) || nahe(b.x)) ? `${N(e.p)} passt zur besten Stückzahl, nicht zum besten Preis. Es fehlt der letzte Schritt: die Stückzahl in $p(x)$ einsetzen.`
        : e.stufe === 'daneben' && nahe(M.n / 2) ? 'Hier sind die Einnahmen am höchsten. Es zählt aber, was nach Abzug der Kosten übrig bleibt.'
        : !eins && s.ereignis !== 'miete' && nahe(s.w.p) ? 'Das war der beste Preis vor der Änderung.' : !eins && e.p === s.rat ? 'Das war der Vorschlag der Vertriebsleiterin.'
        : !e.x ? `Ab ${eur(M.n)} ist der ${name} allen zu teuer.` : e.p < b.p ? 'Du verkaufst zwar mehr, aber die zusätzlichen Anhänger kosten mehr, als sie einbringen.' : 'Jeder einzelne bringt zwar mehr ein, aber du verkaufst zu wenige.') + ` Mit ${eur(b.p)} wären es ${mehr} mehr gewesen.`;
    const wahl = `Du hast ${eur(e.p)} verlangt. ${grund}`, delta = Math.abs(s.w2.p - s.w.p);
    const verkauft = e.x ? `Zu ${eur(e.p)} ${e.x === 1 ? 'wurde ein ' + name : `wurden ${N(e.x)} ${mz}`} gekauft.` : `Zu ${eur(e.p)} wurde kein ${name} gekauft, die festen Kosten laufen weiter.`;
    const lehre = eins ? 'Ein niedrigerer Preis bringt mehr Käufer, aber jeder zahlt weniger, und jeder weitere Anhänger kostet Geld.'
      : s.ereignis === 'miete' ? `Die Miete ist bei jedem Preis gleich hoch. Deshalb ändert sie jedes Ergebnis um ${eur(dl)}, und der beste Preis bleibt der beste. Verschoben hat sich nur, ab wann ihr verdient: ab ${N(s.ab2)} statt ab ${N(s.ab)} Stück.`
      : s.ereignis === 'material' ? `Das Material kostet ${eur(dl)} ${vz > 0 ? 'mehr' : 'weniger'}, der beste Preis ${vz > 0 ? 'steigt' : 'sinkt'} nur um ${eur(delta)}. ${vz > 0 ? 'Jeder Euro Aufschlag vertreibt Käufer, deshalb trägt Velotec den größeren Teil selbst.' : 'Jeder Euro Nachlass bringt zwar Käufer, aber alle zahlen dann weniger. Deshalb behält Velotec den größeren Teil.'}`
      : `Alle würden ${eur(dl)} ${vz > 0 ? 'mehr' : 'weniger'} zahlen, der beste Preis ${vz > 0 ? 'steigt' : 'sinkt'} um ${eur(delta)}. ${vz > 0 ? 'So wächst beides: der Preis und die Stückzahl.' : 'So verteilt sich der Rückgang auf beides: den Preis und die Stückzahl.'}`;
    /* Tabelle: gleiche Preise in einer Zeile */
    const L = [[e.p, 'dein Preis'], [b.p, 'bester Preis'], ...(eins ? [[s.erl.p, 'höchste Einnahmen']] : [[s.w.p, 'alter Preis'], [s.rat, 'Vorschlag']])], R = [];
    L.forEach(([p, n]) => { const r = R.find(q => q.p === p); if (r) r.n.push(n); else R.push({ p, n: [n] }); });
    const zeilen = R.sort((u, v) => u.p - v.p).map(({ p, n }) => { const q = M.bei(p); return [n.join(', '), eur(p), N(q.x), E0(q.E), E0(q.K), sgn(Math.round(q.G)), n.includes('dein Preis') ? 'deine' : n.includes('bester Preis') ? 'sgut' : '']; });
    const pg = M.p(x), rechnung = `$G(x)=p(x)\\cdot x-K(x)$. Aus $G'(x)=${M.dG}=0$ folgt als positive Lösung $x\\approx ${tz(x, 1)}$, dort hat $G$ das Maximum. Der Preis dazu ist $p(${tz(x, 1)})\\approx ${tz(pg, 2)}$.`
      + (Math.round(pg) !== b.p ? ` Verkauft werden nur ganze Stück, daher ist ${eur(b.p)} der beste ganze Preis.` : '');
    return { kopf, wahl, satz: `${verkauft} ${lehre}`, titel: 'Welcher Preis bringt am meisten?', spalten: ['', 'Preis', 'Stück', 'Einnahmen', 'Kosten', 'Ergebnis'], zeilen, rechnung };
  }

  function partie(modell, seed, wunsch, letzte) { const v = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(modell, v.ereignis, v.richtung, seed); }

  return { Markt, rueckmeldung, MODELLE, LEUTE, FAELLE, ziehe, partie, fragen, ereignis, rat, werte, bericht };
})();
if (typeof module !== 'undefined') module.exports = Patent;
