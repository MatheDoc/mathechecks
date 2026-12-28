'use strict';
/* Eigenbau, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../velotec-gemeinsam/kosten.js.
   Gerechnet wird in €, Stück und Woche. Teil 1: K_a(x) = A x^3 - b x^2 + (l + a) x + d mit dem Aluminiumpreis a.
   Teil 2: a liegt fest, c = l + aFest, und K_t(x) = A x^3 - t x^2 + c x + d mit dem Ausbau t, heute t = b. */
const Eigenbau = (() => {
  const { EPS, zufall, reihe, zahl, eur, tz, KLEIN, GROSS } = Kern, { sgn, poly, zahl0, Kosten, BETRIEB } = Velotec;
  const N = n => zahl(n, 0), E0 = x => eur(Math.round(x), 0), auf2 = v => Math.ceil(v * 100 - 1e-7) / 100, glatt = (x, n = 1) => Math.abs(x * n - Math.round(x * n)) < 1e-7;

  /* „= Wert“ oder „≈ Wert“ und der Bruch t/n ohne Nenner 1, in TeX */
  const gl = (v, n = 2) => (glatt(v, 10 ** n) ? '=' : '\\approx ') + tz(v, n), tDurch = n => Math.abs(n - 1) < EPS ? 't' : `\\frac{t}{${tz(n)}}`;

  /* A, xm (Stückzahl mit den geringsten variablen Stückkosten), l (Lohn und übriges Material je Stück), al (Aluminium je Stück), d: Bereiche der Zahlen, je Woche;
     rate: Schritt, auf den der Preis des Umbaus gerundet ist */
  const BEREICH = {
    taucher: { A: [.1, .2, .25], xm: reihe(30, 60, 1), l: reihe(300, 500, 10), al: [150, 300], d: reihe(4000, 9000, 500), rate: 100 },
    sieben: { A: [.5, 1], xm: reihe(16, 32, 1), l: reihe(500, 900, 20), al: [300, 600], d: reihe(4000, 9000, 500), rate: 100 },
    barista: { A: [2.5, 4, 5, 8], xm: reihe(9, 18, 1), l: reihe(1200, 2400, 50), al: [700, 1300], d: reihe(6000, 14000, 500), rate: 10 },
  }, MODELLE = BETRIEB.map(m => ({ ...m, ...BEREICH[m.key] }));

  /* halle: Laufen die festen Kosten weiter, wenn der Auftragsfertiger baut (bleibt), oder entfallen sie in dieser Woche (weg)?
     umbau: Der Umbau bringt mehr, als er kostet (lohnt), er kostet mehr (zuteuer), oder die Bedingung ist schon erfüllt (unnoetig) */
  const FAELLE = { halle: ['bleibt', 'weg'], umbau: ['lohnt', 'zuteuer', 'unnoetig'] };
  const LEUTE = { buch: 'Buchhalterin', meister: 'Meister', vertrieb: 'Vertriebsleiterin', einkauf: 'Einkäufer', chefin: 'Gesellschafterin', bank: 'Hausbank', kette: 'Handelskette' };

  /* ---------- Entscheidung 1: Grenze für den Aluminiumpreis. Gewertet wird nach falsch entschiedenen Wochen ---------- */
  const Ka = (s, a) => new Kosten(s.A, s.b, s.l + a, s.d);
  const selbst = (s, a) => Ka(s, a).G(s.x0, s.p), fremd = s => (s.p - s.q) * s.x0 - (s.halle === 'bleibt' ? s.d : 0);
  function werteGrenze(s, v) {
    const f = fremd(s), wochen = s.pfad.map(a => { const g = selbst(s, a), eigen = a <= v + EPS; return { a, eigen, G: eigen ? g : f, best: Math.max(g, f), falsch: eigen !== a < s.aGrenz }; });
    const falsch = wochen.filter(w => w.falsch).length;
    return { v, wochen, falsch, eigen: wochen.filter(w => w.eigen).length, G: wochen.reduce((u, w) => u + w.G, 0), best: wochen.reduce((u, w) => u + w.best, 0), stufe: !falsch ? 'gut' : falsch <= 2 ? 'brauchbar' : 'daneben' };
  }

  /* ---------- Entscheidung 2: Ausbau t. Der Auftrag kommt, wenn Material und Lohn je Stück im günstigsten Fall höchstens P betragen ---------- */
  const Kt = (s, t) => new Kosten(s.A, t, s.c, s.d), tief = (s, t) => s.c - t * t / (4 * s.A);
  function werteUmbau(s, v) {
    const t = v === 0 ? s.b : v, ok = tief(s, t) <= s.P + 1e-7, kosten = s.rate * (t - s.b), G = (ok ? s.B : 0) - kosten, e = { t, ok, kosten, G, tief: tief(s, t) };
    if (Math.abs(t - s.tBest) < EPS) return { ...e, stufe: 'gut' };
    if (s.umbau !== 'lohnt') return { ...e, stufe: 'daneben' };
    /* knapp: Der gesuchte Wert, aber abgerundet, deshalb fehlen ein paar Cent */
    const knapp = !ok && s.tGrenz - t <= .005 * s.tGrenz, best = s.B - s.rate * (s.tBest - s.b);
    return { ...e, knapp, stufe: ok && G >= .9 * best ? 'gut' : knapp || (ok && G >= .5 * best) ? 'brauchbar' : 'daneben' };
  }

  /* Ein Zahlensatz zu Anhänger und Fall. Gezogen wird, bis alle Bedingungen halten (README.md, „Zahlen“). */
  function ziehe(key, halle, umbau, seed) {
    const modell = MODELLE.find(m => m.key === key), z = zufall(seed), zw = (lo, hi) => lo + (hi - lo) * z.r(), neben = (u, v) => Math.abs(u - v) / Math.abs(v), bleibt = halle === 'bleibt';
    for (let i = 0; i < 400000; i++) {
      const A = z.einer(modell.A), xm = z.einer(modell.xm), l = z.einer(modell.l), d = z.einer(modell.d), b = +(2 * A * xm).toFixed(6), anteil = A * xm * xm / l;
      /* Lohn und übriges Material bleiben je Stück immer positiv, auch nach dem größten Umbau */
      if (anteil < .35 || anteil > .62) continue;
      const x0 = Math.round(zw(.85, 1.45) * xm), kv0 = (A * x0 - b) * x0 + l, dj = d / x0; if (x0 === xm || x0 % 10 === 0) continue;
      const q = Math.round(zw(...modell.al) + kv0 + (bleibt ? 0 : dj)), aGrenz = q - kv0 - (bleibt ? 0 : dj);
      if (dj < .12 * aGrenz || (bleibt && dj > .85 * aGrenz) || Math.round(aGrenz) % 10 === 0) continue;
      const p = Math.round(q + (bleibt ? dj : 0) + zw(.12, .6) * aGrenz); if (p % 5 === 0) continue;
      const s = { modell, halle, umbau, seed, A, b, l, d, x0, q, p, xm, aGrenz };
      /* aNull: Eigenbau ohne Gewinn und Verlust; aBeste: x0 ist die Stückzahl mit dem größten Gewinn; aFix: feste Kosten falsch behandelt */
      Object.assign(s, { aNull: p - kv0 - dj, aBeste: p - l - (3 * A * x0 - 2 * b) * x0, aFix: aGrenz + (bleibt ? -dj : dj) });
      if (s.aBeste < .5 * aGrenz || s.aBeste > 2 * aGrenz || x0 <= .72 * xm || neben(s.aBeste, s.aNull) < .04) continue;
      /* Zwölf Wochenpreise, vier bis acht davon unter der Grenze, die nächsten 1,5 bis 3 % daneben */
      const unter = z.aus(4, 8), pfad = [];
      for (const [n, vz] of [[unter, -1], [12 - unter, 1]]) { let r = zw(.015, .03); for (let k = 0; k < n; k++) { pfad.push(Math.round(aGrenz * (1 + vz * r))); r += zw(.018, .042); } }
      if (new Set(pfad).size < 12 || pfad.some(a => Math.abs(a - aGrenz) < 1.2) || b * b > .97 * 3 * A * (l + Math.min(...pfad))) continue;
      for (let k = 11; k > 0; k--) { const j = z.aus(0, k); [pfad[k], pfad[j]] = [pfad[j], pfad[k]]; }
      s.pfad = pfad;
      /* naheliegende falsche Grenzen bringen keine Punkte */
      if ([s.aNull, s.aBeste, s.aFix, q, 0, 1e9].some(v => werteGrenze(s, v).stufe !== 'daneben') || werteGrenze(s, Math.floor(aGrenz)).falsch || werteGrenze(s, Math.ceil(aGrenz)).falsch) continue;
      /* Aluminiumpreise für die Fragen und für die drei Kurven im Bild */
      const preise = reihe(Math.ceil(.72 * aGrenz), Math.floor(1.3 * aGrenz)).filter(a => [aGrenz, s.aNull, s.aBeste, s.aFix].every(y => neben(a, y) > .05)); if (preise.length < 12) continue;
      const a1 = z.einer(preise), a2 = z.einer(preise), r5 = v => Math.round(v / 10) * 10, kurven = [.65, z.einer([.88, 1.13]), 1.42].map(v => r5(v * aGrenz)); if (neben(a1, a2) < .08 || neben(kurven[1], aGrenz) < .06) continue;
      Object.assign(s, { a1: Math.min(a1, a2), a2: Math.max(a1, a2), kurven, xM: Math.ceil(1.35 * Math.max(x0, xm) / 5) * 5 });
      if (Math.abs(selbst(s, s.a2)) < .03 * Ka(s, s.a2).K(x0)) continue;

      /* Teil 2: fester Aluminiumpreis, Bedingung P, größter Ausbau tMax */
      const aFest = z.einer(preise), c = l + aFest, heute = c - A * xm * xm, tMax = Math.floor(Math.sqrt(4 * A * l * .92) * (key === 'barista' ? 1 : 2)) / (key === 'barista' ? 1 : 2);
      const P = umbau === 'unnoetig' ? Math.round(heute * zw(1.03, 1.12)) : Math.round(c - tMax * tMax / (4 * A) * zw(.68, .93)); if (umbau !== 'unnoetig' && P > .95 * heute) continue;
      const tGrenz = Math.sqrt(4 * A * (c - P)); if (glatt(tGrenz, 100) || b * b >= 3 * A * c || tMax * tMax >= 3 * A * c || tMax < 1.12 * b || (umbau !== 'unnoetig' && tGrenz < 1.08 * b)) continue;
      Object.assign(s, { aFest, c, heute, tMax, P, tGrenz });
      const tNoetig = auf2(umbau === 'unnoetig' ? tMax : tGrenz) - b, B = 1000 * z.aus(15, 60), preis = B / (tNoetig * (umbau === 'zuteuer' ? zw(.5, .78) : zw(1.4, 2.2)));
      s.B = B; s.rate = Math.round(preis / modell.rate) * modell.rate; s.tBest = umbau === 'lohnt' ? auf2(tGrenz) : b;
      if (s.rate < modell.rate || umbau === 'lohnt' && (s.rate * tNoetig > .75 * B || s.rate * tNoetig < .4 * B || werteUmbau(s, tMax).stufe !== 'daneben') || umbau === 'zuteuer' && s.rate * tNoetig < 1.2 * B) continue;
      /* Stückzahlen für die Fragen zum Ausbau: x1, x2 zwischen heute und dem größten Ausbau, t2 aus vorgegebenen Kosten v2 bei x2 */
      const frei = t => t > 1.03 * b && t <= tMax && neben(t, tGrenz) >= .03, xs = reihe(xm + 1, Math.floor(tMax / (2 * A))).filter(x => frei(2 * A * x)); if (xs.length < 2) continue;
      const x1 = z.einer(xs), x2 = z.einer(xs.filter(x => x !== x1)), t1 = +(2 * A * x1).toFixed(6), v2 = Math.round(A * x2 * x2 - zw(1.05 * b, .98 * tMax) * x2 + c), t2 = A * x2 + (c - v2) / x2;
      if (!frei(t2) || glatt(t2, 10) || v2 === P || neben(tief(s, t1), P) < .02) continue;
      if ([t1, t2, 2 * A * x2].some(t => werteUmbau(s, +t.toFixed(2)).stufe === 'gut')) continue;
      const tMitte = [.45, .3, .6].map(u => b + u * (tMax - b)).map(t => key === 'barista' ? Math.round(t) : Math.round(t * 2) / 2).find(t => frei(t) && t < tMax && neben(t, t1) > .02 && neben(t, t2) > .02); if (!tMitte) continue;
      /* leichte Frage zum Festpreis: Kosten zu x3, x3 zu den Kosten v3 oder die größere Stückzahl zu den variablen Stückkosten v3 */
      const wahl = [z.aus(0, 2), z.aus(0, 1), z.aus(0, 1), z.aus(0, 2), z.aus(0, 2)], fest = Kt(s, b), x3s = reihe(Math.ceil((wahl[4] === 2 ? 1.15 : .7) * xm), Math.floor(1.6 * xm)).filter(x => ![x0, xm, x1, x2].includes(x) && (wahl[4] < 2 || glatt(fest.kv(x)))); if (!x3s.length) continue;
      const x3 = z.einer(x3s), v3 = wahl[4] === 2 ? Math.round(fest.kv(x3)) : Math.ceil(fest.K(x3) - 1e-7);
      return Object.assign(s, { x1, x2, x3, t1, v2, v3, t2, schar: [b, tMitte, tMax], xM2: Math.ceil(1.5 * tMax / (2 * A) / 5) * 5, wahl });
    }
    throw new Error('Kein Zahlensatz: ' + [key, halle, umbau, seed]);
  }
  /* Der Umbau lohnt sich in zwei von drei Partien, sonst brächte „nichts tun“ im Mittel zu viel */
  const partie = (key, seed, wunsch, letzte) => { const v = Kern.fall(FAELLE, seed, wunsch, letzte, f => f.umbau === 'lohnt' ? 4 : 1); return ziehe(key, v.halle, v.umbau, seed); };

  /* ---------- Terme ---------- */
  const term = (A, b, vorX, d) => `${poly([[A, 'x^3']])}-${b}x^2+${vorX}x+${tz(d)}`;
  const KaTex = s => term(s.A, tz(s.b), `(${tz(s.l)}+a)`, s.d), KtTex = s => term(s.A, 't\\,', tz(s.c), s.d);

  /* Neun Fragen: fünf zum Aluminiumpreis, danach eine leichte und eine zur Preisuntergrenze beim Festpreis, zwei zum Umbau (ab der sechsten zwei: true) */
  function fragen(s) {
    const { A, b, l, d, c, x0, p, a1, a2, xm, x1, x2, x3, t1, t2, v2, v3, P, modell: { name, mz } } = s, F = [], f1 = Ka(s, a1), f2 = Ka(s, a2), stk = n => `${N(n)} ${n === 1 ? name : mz}`, am = s.kurven[1], fm = Ka(s, am);
    const setze = (f, x) => `${tz(A)}\\cdot ${tz(x)}^3-${tz(f.b)}\\cdot ${tz(x)}^2+${tz(f.c)}\\cdot ${tz(x)}+${tz(d)}`;
    const bek = [[p, 'der Preis, den die Handelskette bezahlt'], [x0, 'die Stückzahl je Woche'], [d, 'der feste Teil der Kosten'], [a1, 'ein Aluminiumpreis aus einer anderen Frage'], [a2, 'ein Aluminiumpreis aus einer anderen Frage'], [a2 - a1, 'nur der Unterschied für einen einzigen Anhänger'], [p * x0, 'das, was die Handelskette in der Woche bezahlt'],
      ...[[a1, f1], [a2, f2]].flatMap(([a, f]) => [[f.K(x0), `das, was ${N(x0)} Stück bei ${eur(a)} für Aluminium kosten`], [f.k(x0), `das, was ein Stück bei ${eur(a)} für Aluminium im Schnitt kostet`], [f.kv(x0), 'der Betrag je Stück ohne die festen Kosten'], [f.G(x0, p), `das Ergebnis bei ${eur(a)} für Aluminium`]]),
      [s.aNull, 'der Aluminiumpreis, bei dem weder Gewinn noch Verlust entsteht'], [s.aBeste, `der Aluminiumpreis, bei dem ${N(x0)} die beste Stückzahl ist`], [s.aNull + l, 'die ganze Zahl vor $x$, nicht nur das Aluminium'], [s.aBeste + l, 'die ganze Zahl vor $x$, nicht nur das Aluminium'], [b / (3 * A), 'die Stückzahl mit den kleinsten Grenzkosten']];
    const bek2 = [[s.heute, 'der Betrag vor dem Umbau'], [P, 'die Vorgabe der Handelskette'], [b, 'der heutige Wert von $t$'], [s.tMax, 'der größte mögliche Ausbau'], [t1, 'ein Wert von $t$ aus einer anderen Frage'], [xm, 'die günstigste Stückzahl vor dem Umbau'], [x1, 'eine Stückzahl aus einer anderen Frage'], [x2, 'eine Stückzahl, kein Wert von $t$'], [Kt(s, b).BO, 'der Betrag je Stück einschließlich der festen Kosten'], [c, 'die Zahl vor $x$'], [s.aFest, 'nur das Aluminium'], [s.tGrenz, 'der Wert von $t$ zu einer anderen Bedingung'], [A * xm * xm, 'nur der Betrag, der von der Zahl vor $x$ abgezogen wird']];
    const neu = (id, o) => { const zwei = F.length > 3; F.push({ id, zwei, wert: KLEIN, einheit: '€', tol: o.einheit === 'Stück' ? 0 : 1, hinweis: o.einheit === 'Stück' ? 'Ganze Stückzahl.' : 'Auf ganze Euro gerundet genügt.', bekannt: (zwei ? bek2 : bek).map(([wert, na]) => ({ wert, name: na })), ...o }); };

    /* ----- Teil 1: Aluminiumpreis ----- */
    [() => neu('teurer', { wer: 'einkauf', soll: (a2 - a1) * x0, frage: `Letzte Woche hat das Aluminium für einen ${name} ${eur(a1)} gekostet, diese Woche sind es ${eur(a2)}. Wie viel mehr muss ich für die ${N(x0)} Stück dieser Woche ausgeben?`,
        tipp: 'Jeder Anhänger wird um denselben Betrag teurer. Wie viele sind es in der Woche?', weg: `Je Stück sind es $${tz(a2)}-${tz(a1)}=${tz(a2 - a1)}$ mehr, zusammen $${tz(a2 - a1)}\\cdot ${tz(x0)}=${tz((a2 - a1) * x0)}$.`, merke: `$a=${tz(a2)}$ statt $${tz(a1)}$: ${eur((a2 - a1) * x0)} mehr in der Woche` }),
     () => neu('woche', { wer: 'buch', soll: f1.K(x0), frage: `Diese Woche kostet das Aluminium für einen ${name} ${eur(a1)}. Was kosten uns die ${N(x0)} Stück für die Handelskette insgesamt?`,
        tipp: 'Sie fragt nach den Gesamtkosten. Setz für $a$ den Aluminiumpreis und für $x$ die Stückzahl ein.', weg: `$K_{${tz(a1)}}(${tz(x0)})=${setze(f1, x0)}=${tz(f1.K(x0), 2)}$`, merke: `$a=${tz(a1)}$: Kosten ${eur(f1.K(x0))}` }),
     () => neu('ablesen', { wer: 'chefin', soll: fm.K(x0), tol: Math.max(1000, .03 * fm.K(x0)), hinweis: 'In ganzen Euro, zum Beispiel 35 000. So genau, wie es das Diagramm zulässt.', frage: `Nur ungefähr, ein Blick ins Diagramm genügt: Was kostet uns eine Woche mit ${stk(x0)}, wenn das Aluminium je Stück ${eur(am)} kostet?`,
        tipp: 'Such in der Legende die Kurve zu diesem Aluminiumpreis und fahr auf ihr zu dieser Stückzahl. Die Achse zählt in Tausend Euro.', weg: `Am Graphen von $K_{${tz(am)}}$ liest man bei $x=${tz(x0)}$ etwa ${N(fm.K(x0) / 1000)} Tausend Euro ab.`, merke: `$a=${tz(am)}$: Kosten etwa ${eur(Math.round(fm.K(x0) / 1000) * 1000, 0)}` })][s.wahl[0]]();
    [() => neu('ergebnis', { wer: 'chefin', soll: f2.G(x0, p), frage: `Und wenn das Aluminium je Stück ${eur(a2)} kostet: Was bleibt uns von den ${N(x0)} Stück einer Woche nach Abzug aller Kosten übrig? Einen Verlust bitte mit Minus.`,
        tipp: 'Sie fragt nach dem Gewinn: Erlös minus Gesamtkosten. Den Preis je Stück bezahlt die Handelskette.', weg: `$G_{${tz(a2)}}(${tz(x0)})=${tz(p)}\\cdot ${tz(x0)}-K_{${tz(a2)}}(${tz(x0)})=${tz(p * x0)}-${tz(f2.K(x0), 2)}=${tz(f2.G(x0, p), 2)}$`, merke: `$a=${tz(a2)}$: Ergebnis ${eur(f2.G(x0, p))}` }),
     () => neu('schnitt', { wer: 'buch', soll: f2.k(x0), frage: `Falls das Aluminium je Stück auf ${eur(a2)} steigt: Was kostet uns bei ${N(x0)} Stück in der Woche einer im Schnitt, alles eingerechnet?`,
        tipp: 'Sie meint die Stückkosten: die Gesamtkosten der Woche, verteilt auf alle gebauten Anhänger.', weg: `$k_{${tz(a2)}}(${tz(x0)})=\\frac{K_{${tz(a2)}}(${tz(x0)})}{${tz(x0)}}=\\frac{${tz(f2.K(x0), 2)}}{${tz(x0)}}${gl(f2.k(x0))}$`, merke: `$a=${tz(a2)}$: im Schnitt ${eur(f2.k(x0))} je Stück` }),
     () => neu('guenstig', { wer: 'meister', einheit: 'Stück', soll: xm, frage: 'Bei welcher Stückzahl zahlen wir je Anhänger am wenigsten für Material und Lohn? Und muss ich das jede Woche neu ausrechnen, wenn sich der Aluminiumpreis ändert?',
        tipp: 'Er sucht das Betriebsminimum: den Tiefpunkt der variablen Stückkosten. Behandle $a$ dabei wie eine feste Zahl.', weg: `$k_{v,a}(x)=${poly([[A, 'x^2'], [-b, 'x']])}+${tz(l)}+a$. Aus $k_{v,a}'(x)=0$ wird $${poly([[2 * A, 'x'], [-b, '']])}=0$, also $x=${tz(xm)}$. Der Parameter $a$ fällt beim Ableiten weg, die Stückzahl gilt also in jeder Woche.`, merke: `Betriebsminimum bei ${N(xm)} Stück, für jedes $a$` }),
     () => neu('weiterer', { wer: 'chefin', soll: f2.Ks(x0), frage: `Die ${N(x0)} Stück sind eingeplant, das Aluminium kostet ${eur(a2)} je Stück. Jetzt fragt die Handelskette, ob diese Woche noch ein paar mehr gehen. Was kostet uns ein weiterer ungefähr zusätzlich?`,
        tipp: 'Sie fragt nach den Grenzkosten $K_a\'(x)$ bei dieser Stückzahl.', weg: `$K_a'(x)=${poly([[3 * A, 'x^2'], [-2 * b, 'x']])}+${tz(l)}+a$, also $K_{${tz(a2)}}'(${tz(x0)})=${tz(f2.Ks(x0), 2)}$.`, merke: `$a=${tz(a2)}$: Ein weiterer kostet etwa ${E0(f2.Ks(x0))}` })][(2 * s.wahl[1] + s.wahl[2] + (['chefin', 'buch', 'meister', 'chefin'][2 * s.wahl[1] + s.wahl[2]] === F[0].wer ? 2 : 0)) % 4]();   /* nie dieselbe Person wie eben */
    neu('beste', { wert: GROSS, wer: 'vertrieb', soll: s.aBeste, frage: `Die Handelskette nimmt genau ${N(x0)} Stück in der Woche. Bei welchem Aluminiumpreis würden wir auch von uns aus so viele bauen, weil dann der Gewinn am größten ist?`,
      tipp: `Für diesen Aluminiumpreis soll ${N(x0)} die gewinnmaximale Stückzahl sein. Stell $G_a(x)$ auf, leite nach $x$ ab und bestimme $a$.`,
      weg: `$G_a(x)=${tz(p)}x-K_a(x)$, also $G_a'(x)=${poly([[-3 * A, 'x^2'], [2 * b, 'x'], [p - l, '']])}-a$. Aus $G_a'(${tz(x0)})=0$ folgt $a=${tz(s.aBeste, 2)}$. Wegen $G_a^{\\prime\\prime}(${tz(x0)})=${tz(2 * b - 6 * A * x0, 2)}<0$ liegt dort ein Maximum.`, merke: `$a=${tz(s.aBeste, 2)}$: ${N(x0)} Stück sind am besten` });
    neu('null', { wert: GROSS, wer: 'bank', soll: s.aNull, frage: `Der Aluminiumpreis macht uns Sorgen. Wie viel darf das Aluminium für einen ${name} höchstens kosten, damit ihr mit ${N(x0)} selbst gebauten Stück in der Woche keinen Verlust macht?`,
      tipp: `Die Bank sucht den Aluminiumpreis, bei dem der Gewinn mit ${N(x0)} Stück genau 0 ist.`,
      weg: `$G_a(${tz(x0)})=${tz(p)}\\cdot ${tz(x0)}-K_a(${tz(x0)})=${tz(s.aNull * x0, 2)}-${tz(x0)}a$. Aus $G_a(${tz(x0)})=0$ folgt $a${gl(s.aNull)}$. Je kleiner $a$ ist, desto größer ist der Gewinn.`, merke: `Kein Verlust im Eigenbau bis $a${gl(s.aNull)}$` });

    /* ----- Teil 2: Festpreis, dann Umbau ----- */
    const fest = Kt(s, b);
    [() => neu('fest', { wer: 'chefin', soll: fest.K(x3), frage: `Endlich ein fester Preis für das Aluminium. Was kostet uns damit eine Woche mit ${N(x3)} Stück insgesamt?`,
        tipp: 'Sie fragt nach den Gesamtkosten. In den Unterlagen steht die neue Kostenfunktion, setz die Stückzahl ein.', weg: `$K(${tz(x3)})=${setze(fest, x3)}=${tz(fest.K(x3), 2)}$`, merke: `Festpreis: ${N(x3)} Stück kosten ${eur(fest.K(x3))}` }),
     () => neu('budget', { wer: 'chefin', einheit: 'Stück', soll: x3, frage: `Für die nächste Woche kann ich höchstens ${eur(v3)} freigeben. Wie viele ${mz} könnt ihr dafür bauen?`,
        tipp: 'Diesmal sind die Gesamtkosten bekannt, und die Stückzahl ist gesucht.', weg: `Gesucht ist $x$ mit $K(x)=${tz(v3)}$. Der Rechner liefert $x${gl(Velotec.loese(A, -b, c, d - v3).pop())}$. Weil die Kosten mit jedem Stück steigen, sind höchstens ${N(x3)} Stück möglich.`, merke: `Festpreis: ${eur(v3)} reichen für ${N(x3)} Stück` }),
     () => neu('zurueck', { wer: 'meister', einheit: 'Stück', soll: x3, frage: `In meinem Plan stehen ${eur(v3)} für Material und Lohn je Stück. Das passt bei zwei verschiedenen Stückzahlen in der Woche. Welche ist die größere?`,
        tipp: 'Material und Lohn je Stück sind die variablen Stückkosten $k_v(x)$. Ihr Wert ist bekannt, gesucht ist $x$.', weg: `$k_v(x)=${poly([[A, 'x^2'], [-b, 'x'], [c, '']])}=${tz(v3)}$ hat die Lösungen $x_1=${tz(2 * xm - x3)}$ und $x_2=${tz(x3)}$.`, merke: `Festpreis: $k_v(${tz(x3)})=${tz(v3)}$` })][s.wahl[4]]();
    if (s.wahl[4] === 2) F[F.length - 1].bekannt.push({ wert: 2 * xm - x3, name: 'die kleinere der beiden Stückzahlen' });
    neu('grenze', { wer: 'buch', soll: s.heute, frage: `Jetzt kann ich endlich planen. Was kosten uns Material und Lohn je ${name}, wenn wir die günstigste Stückzahl bauen?`,
      tipp: 'Sie fragt nach dem kleinsten Wert der variablen Stückkosten. Er ist zugleich die kurzfristige Preisuntergrenze.', weg: `$k_v(x)=${poly([[A, 'x^2'], [-b, 'x'], [c, '']])}$ hat den Tiefpunkt bei $x=${tz(xm)}$. $k_v(${tz(xm)})=${tz(s.heute, 2)}$.`, merke: `Heute: Material und Lohn mindestens ${eur(s.heute)}` });
    const umbau = `Ich habe ein Angebot für neue Maschinen. Damit steigt $t$ von $${tz(b)}$ auf $${tz(t1)}$. `, tT = tief(s, t1);
    const bmT = s.wahl[3] === 2;
    (bmT ? () => neu('linie', { wer: 'meister', einheit: 'Stück', soll: x1, frage: umbau + `Bei welcher Stückzahl in der Woche sind Material und Lohn je Stück dann am niedrigsten?`,
        tipp: 'Er sucht das Betriebsminimum für diesen Wert von $t$. Leite $k_{v,t}(x)$ nach $x$ ab.', weg: `$k_{v,t}(x)=${poly([[A, 'x^2']])}-t\\,x+${tz(c)}$<br>Aus $k_{v,t}'(x)=${poly([[2 * A, 'x']])}-t=0$ folgt $x=${tDurch(2 * A)}$. Für $t=${tz(t1)}$ ist das $x=${tz(x1)}$.`, merke: `$t=${tz(t1)}$: am günstigsten bei ${N(x1)} Stück` })
      : () => neu('nachher', { wer: 'meister', soll: tT, frage: umbau + `Was kosten Material und Lohn je Stück dann im günstigsten Fall?`,
        tipp: 'Er sucht den kleinsten Wert von $k_{v,t}$. Die günstigste Stückzahl verschiebt sich dabei.', weg: `$k_{v,t}(x)=${poly([[A, 'x^2']])}-t\\,x+${tz(c)}$<br>Der Tiefpunkt liegt bei $x=${tDurch(2 * A)}$, für $t=${tz(t1)}$ also bei $x=${tz(x1)}$.<br>Dort beträgt er $${tz(A)}\\cdot ${tz(x1)}^2-${tz(t1)}\\cdot ${tz(x1)}+${tz(c)}=${tz(tT, 2)}$.`, merke: `$t=${tz(t1)}$: mindestens ${eur(tT)} je Stück` }))();
    const tTol = Math.max(.01, +(.002 * t2).toFixed(2)), art = { wert: GROSS, einheit: '', tol: tTol, hinweis: 'Ein Wert für $t$, auf zwei Nachkommastellen genau.' };
    s.wahl[3] === 0 ? neu('auslegung', { ...art, wer: 'einkauf', soll: +(2 * A * x2).toFixed(6), frage: `Der Maschinenbauer fragt, wofür er die Anlage auslegen soll. Ich plane mit ${N(x2)} Stück in der Woche, dort sollen Material und Lohn je Stück am niedrigsten sein. Welches $t$ bestelle ich?`,
        tipp: `Das Betriebsminimum soll bei ${N(x2)} liegen. Welche Bedingung gilt dort für $k_{v,t}'$?`, weg: `$k_{v,t}'(x)=${poly([[2 * A, 'x']])}-t$. Aus $k_{v,t}'(${tz(x2)})=0$ folgt $t=${tz(2 * A)}\\cdot ${tz(x2)}=${tz(2 * A * x2)}$. $k_{v,t}$ ist eine nach oben geöffnete Parabel, dort liegt also das Minimum.`, merke: `$t=${tz(2 * A * x2)}$: am günstigsten bei ${N(x2)} Stück` })
      : neu('vorgabe', { ...art, wer: 'einkauf', soll: t2, frage: `Für meine Planung: Wenn wir ${N(x2)} Stück in der Woche bauen, sollen Material und Lohn genau ${eur(v2)} je Stück kosten. Bis zu welchem $t$ müssten wir dafür umbauen?`,
        tipp: 'Stückzahl und variable Stückkosten sind vorgegeben. Setz beides in $k_{v,t}(x)$ ein und löse nach $t$ auf.', weg: `$k_{v,t}(${tz(x2)})=${tz(A)}\\cdot ${tz(x2)}^2-${tz(x2)}t+${tz(c)}=${tz(v2)}$. Daraus folgt $t=\\frac{${tz(A * x2 * x2 + c, 2)}-${tz(v2)}}{${tz(x2)}}${gl(t2)}$.`, merke: `$t${gl(t2)}$: ${eur(v2)} je Stück bei ${N(x2)} Stück` });
    return F;
  }
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: x => zahl(x), nah: (q, x, b) => q.einheit === 'Stück' ? 0 : q.einheit === '' ? .006 : Math.max(.6, Math.abs(b) * .0005),
    knapp: (q, x) => Math.abs(x - q.soll) <= Math.abs(q.soll) * .02 ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : '' });

  /* ---------- Neue Lagen: [wer, Meldung] ---------- */
  const fertiger = s => ['einkauf', `Wird das Aluminium zu teuer, kann ein Auftragsfertiger für eine Woche einspringen. Er liefert alle ${N(s.x0)} Stück fertig und verlangt ${eur(s.q)} je Stück, Material und Lohn inklusive. ` + (s.halle === 'bleibt' ? `Unsere festen Kosten von ${eur(s.d)} laufen in so einer Woche aber weiter.` : `In so einer Woche übernimmt er auch unsere Halle und die Maschinen, unsere festen Kosten von ${eur(s.d)} entfallen dann.`)];
  const jahr = s => ['einkauf', `Das wöchentliche Zittern ist vorbei: Ich habe einen Jahresvertrag für Aluminium. Es kostet ab jetzt fest ${eur(s.aFest)} je ${s.modell.name}.`];
  const angebot = s => ['kette', `Ein Konkurrent bietet uns einen ganz ähnlichen Anhänger an und kommt mit ${eur(s.P)} Material und Lohn je Stück aus. Wenn ihr das im günstigsten Fall auch schafft, bekommt ihr den Jahresauftrag: Wir bezahlen euch Material und Lohn und dazu einmalig ${eur(s.B)}. Wie viele ihr in der Woche baut, bestimmt ihr.`];

  /* ---------- Berichte ---------- */
  function berichtGrenze(s, e) {
    const { q, x0, d, aGrenz: g, halle } = s, bleibt = halle === 'bleibt', nahe = u => Math.abs(e.v - u) <= Math.max(1.2, .006 * u), wo = n => n === 1 ? 'eine Woche' : `${N(n)} Wochen`, weniger = E0(e.best - e.G), fest = E0(d / x0);
    const kopf = e.stufe === 'gut' ? 'In allen zwölf Wochen richtig.' : e.stufe === 'brauchbar' ? `Fast. ${e.falsch === 1 ? 'Eine Woche war falsch' : 'Zwei Wochen waren falsch'} entschieden.` : 'Diese Grenze hat Geld gekostet.';
    const grund = e.stufe === 'gut' ? 'Mehr war in diesen zwölf Wochen nicht zu holen.'
      : (nahe(s.aFix) ? (bleibt ? `Dabei hast du die festen Kosten nur dem Eigenbau angerechnet. Sie laufen aber auch weiter, wenn der Auftragsfertiger baut.` : `Dabei fehlen die festen Kosten. Sie entfallen, wenn der Auftragsfertiger baut, also gehören sie zum Eigenbau.`)
        : nahe(s.aNull) ? 'Das ist die Grenze, bis zu der der Eigenbau keinen Verlust macht. Es zählt aber, ob der Auftragsfertiger noch besser ist.' : nahe(s.aBeste) ? `Bei diesem Aluminiumpreis sind ${N(x0)} Stück im Eigenbau am besten. Es zählt aber der Vergleich mit dem Auftragsfertiger.`
        : nahe(q) ? 'Das ist der Preis des Auftragsfertigers. Der Eigenbau kostet aber mehr als nur das Aluminium.' : e.v < g ? 'Du hast zu früh abgegeben, obwohl der Eigenbau noch günstiger war.' : 'Du hast noch selbst gebaut, als der Auftragsfertiger schon günstiger war.') + ` Das kostet ${weniger} gegenüber der besten Grenze.`;
    const satz = `${e.eigen ? wo(e.eigen)[0].toUpperCase() + wo(e.eigen).slice(1) : 'In keiner Woche'} ${e.eigen ? 'lang ' : ''}wurde selbst gebaut. ` + (bleibt ? `Die festen Kosten fallen in jedem Fall an. Für den Vergleich zählen deshalb nur Material und Lohn gegen den Preis des Auftragsfertigers.` : `Wer abgibt, spart auch die festen Kosten, das sind bei ${N(x0)} Stück rund ${fest} je Anhänger. Deshalb lohnt sich das Abgeben schon früher.`);
    const zeile = (n, v, t, art) => { const w = werteGrenze(s, v); return { v: w.eigen + '/' + w.falsch, z: [n, t, N(w.eigen), N(w.falsch), sgn(Math.round(w.G)), art] }; };
    /* gleiche Aufteilung der Wochen nur einmal, höchstens vier Zeilen */
    const zeilen = [zeile('deine Grenze', e.v, eur(e.v), 'deine'), ...(e.falsch ? [zeile('beste Grenze', g, eur(g), 'sgut')] : []), zeile(bleibt ? 'feste Kosten mitgezählt' : 'feste Kosten vergessen', s.aFix, eur(s.aFix), ''), zeile('immer selbst bauen', 1e9, '–', ''), zeile('immer abgeben', 0, '–', '')].filter((r, i, L) => L.findIndex(u => u.v === r.v) === i).slice(0, 4).map(r => r.z);
    const S = (s.A * x0 - s.b) * x0 * x0 + s.l * x0 + d;
    const rechnung = `Eigenbau: $K_a(${tz(x0)})=${tz(S, 2)}+${tz(x0)}a$<br>Auftragsfertiger: $${tz(q)}\\cdot ${tz(x0)}${bleibt ? '+' + tz(d) : ''}=${tz(q * x0 + (bleibt ? d : 0))}$${bleibt ? ' mit den festen Kosten' : ''}<br>Beides ist gleich für $a${gl(g)}$. Darunter ist der Eigenbau günstiger.`;
    return { kopf, wahl: `Deine Grenze war ${eur(e.v)}. ${grund}`, satz, titel: 'Welche Grenze ist die beste?', spalten: ['', 'Grenze', 'Wochen selbst', 'falsch', 'Ergebnis'], zeilen, rechnung };
  }
  function berichtUmbau(s, e) {
    const { b, P, B, umbau, tGrenz: g, tMax, heute } = s, lohnt = umbau === 'lohnt', bleib = Math.abs(e.t - b) < EPS, T = t => zahl(t, glatt(t) ? 0 : glatt(t, 10) ? 1 : 2), noetig = auf2(g), kNoetig = s.rate * (noetig - b);
    const kopf = e.stufe === 'gut' ? (lohnt ? (e.t === s.tBest ? 'Genau so weit wie nötig.' : 'So gut wie perfekt.') : umbau === 'zuteuer' ? 'Gut, dass du verzichtet hast.' : 'Gut, dass du nicht umgebaut hast.') : e.knapp ? 'Um Haaresbreite verpasst.' : bleib ? 'Ein lohnender Auftrag ist weg.' : !e.ok ? 'Umgebaut, und trotzdem kein Auftrag.' : lohnt ? (e.stufe === 'brauchbar' ? 'Auftrag bekommen, aber zu viel umgebaut.' : 'Der Umbau war viel zu groß.') : umbau === 'zuteuer' ? 'Der Auftrag war den Umbau nicht wert.' : 'Dieser Umbau war unnötig.';
    const grund = e.stufe === 'gut' ? (umbau === 'zuteuer' ? `Der nötige Umbau hätte ${E0(kNoetig)} gekostet, der Auftrag bringt nur ${eur(B)}.` : umbau === 'unnoetig' ? `Ihr kommt schon heute mit ${eur(heute)} je Stück aus, gefordert waren höchstens ${eur(P)}.` : 'Damit ist die Vorgabe erreicht, und kein Geld ist verschwendet.')
      : e.knapp ? `Es fehlen ${eur(e.tief - P, 2)} je Stück. Hier muss aufgerundet werden: Erst ab $t=${tz(noetig)}$ ist die Vorgabe erreicht.`
      : !e.ok ? `Material und Lohn liegen im günstigsten Fall bei ${eur(e.tief)}, gefordert waren höchstens ${eur(P)}.` + (lohnt ? ` Ab $t=${tz(noetig)}$ hätte es gereicht, und es wären ${E0(B - kNoetig)} übrig geblieben.` : ' Ganz ohne Umbau hättest du dieses Geld gespart.')
      : umbau === 'zuteuer' ? `Der Umbau kostet ${E0(e.kosten)}, der Auftrag bringt nur ${eur(B)}.` : umbau === 'unnoetig' ? `Die Vorgabe von ${eur(P)} war schon vorher erfüllt, mit ${eur(heute)} je Stück.` : `$t=${tz(noetig)}$ hätte gereicht. Was darüber hinausgeht, kostet nur Geld.`;
    const L = [['deine Wahl', e.t, 'deine'], ['kein Umbau', b, ''], ...(umbau === 'unnoetig' ? [] : [['gerade genug', noetig, '']]), ['größter Umbau', tMax, '']], R = [];
    L.forEach(([n, t, art]) => { const r = R.find(v => Math.abs(v.t - t) < EPS); if (r) r.n.push(n); else R.push({ n: [n], t, art }); });
    const zeilen = R.sort((u, v) => u.t - v.t).map(({ n, t, art }) => { const w = werteUmbau(s, t); return [n.join(', '), T(t), eur(w.tief, 2), E0(w.kosten), w.ok ? 'ja' : 'nein', sgn(Math.round(w.G)), art || (Math.abs(t - s.tBest) < EPS ? 'sgut' : '')]; });
    const satz = (e.ok ? `Die Handelskette unterschreibt und zahlt ${eur(B)}.` : 'Die Handelskette geht zum Konkurrenten.') + ' Je größer $t$ ist, desto tiefer liegt der günstigste Punkt, und er rückt zu größeren Stückzahlen. Es zählt aber nicht der tiefste Wert, sondern was nach dem Umbau übrig bleibt.';
    const rechnung = `Kleinster Wert von $k_{v,t}$: $${tz(s.c)}-\\frac{t^2}{${tz(4 * s.A)}}$ bei $x=${tDurch(2 * s.A)}$.<br>Er beträgt $${tz(P)}$ für $t${gl(g, 3)}$` + (umbau === 'unnoetig' ? `, das ist weniger als der heutige Wert $${tz(b)}$.` : `, also mindestens $${tz(noetig)}$.<br>Kosten: $${tz(+(noetig - b).toFixed(4))}\\cdot ${tz(s.rate)}=${tz(kNoetig, 2)}$.`);
    return { kopf, wahl: `${bleib ? 'Du hast nichts umgebaut.' : `Du hast auf $t=${tz(e.t)}$ umgebaut.`} ${grund}`, satz, titel: 'Wie weit lohnt sich der Umbau?', spalten: ['', 't', 'je Stück', 'Umbau', 'Auftrag', 'Ergebnis'], zeilen, rechnung };
  }

  return { MODELLE, FAELLE, LEUTE, ziehe, partie, fragen, rueckmeldung, Ka, Kt, tief, selbst, fremd, werteGrenze, werteUmbau, fertiger, jahr, angebot, berichtGrenze, berichtUmbau, KaTex, KtTex, term, zahl0 };
})();
if (typeof module !== 'undefined') module.exports = Eigenbau;
