'use strict';
/* Sonderedition, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js, ../../velotec-gemeinsam/kosten.js und ../markt.js.
   Teil 1: Markt s.h, Renten, Pauschale. Teil 2, ein Jahr später: Markt s.m mit quadratischer Nachfrage, Edition zum Preis p2 über dem Marktpreis. Geld in Tausend €. */
const Sonderedition = (() => {
  const { EPS, NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { MODELLE, zieh } = Konzern;
  const g2 = x => zahl(x, Math.abs(x - Math.round(x)) < .005 ? 0 : 2), tsd = (x, n = 2) => (n === 2 ? g2(x) : zahl(x, n)) + NB + 'Tausend', preis = p => eur(p, Math.abs(p - Math.round(p)) < .005 ? 0 : 2), geld = x => zahl(x, 0) + NB + 'Tsd.' + NB + '€';
  /* markt: Terme in Teil 1. edition: Die beste Edition bringt mehr, als sie kostet (lohnt), oder nicht (teuer), dann ist 0 richtig */
  const FAELLE = { markt: ['quadrat', 'e'], edition: ['lohnt', 'teuer'] };
  const LEUTE = { vertrieb: 'Vertriebsleiterin', logistik: 'Logistikchefin', controller: 'Controller', markt: 'Marktforscherin', trend: 'Trendforscherin', kette: 'Händlerverband' };

  /* ---------- Entscheidung 1: Pauschale. Der Verband nimmt an, solange sie seine Ersparnis (Konsumentenrente KR) nicht übersteigt; ein Rundungsfehler schadet nicht ---------- */
  function wertePauschale(s, v) {
    const an = v <= 1.002 * s.KR + 1, q = v / s.KR;
    return { v, an, G: an ? v : 0, stufe: an ? q >= .97 - EPS ? 'gut' : q >= .85 - EPS ? 'brauchbar' : 'daneben' : q <= 1.02 ? 'brauchbar' : 'daneben' };
  }
  /* ---------- Entscheidung 2: Preis der Edition, 0 heißt keine. mehr: zusätzliche Einnahme gegenüber dem Marktpreis ---------- */
  const mehr = (s, p) => s.m.N.menge(p) * (p - s.m.pG);
  function werteEdition(s, v) {
    if (!v) return { v: 0, x: 0, mehr: 0, G: 0, stufe: s.edition === 'teuer' ? 'gut' : 'daneben' };
    const x = s.m.N.menge(v), M = mehr(s, v), ab = Math.abs(v / s.p2 - 1), e = { v, x, mehr: M, G: M - s.F };
    return { ...e, stufe: s.edition === 'teuer' ? 'daneben' : ab <= .015 + EPS ? 'gut' : ab <= .06 + EPS ? 'brauchbar' : 'daneben' };
  }

  function ziehe(key, markt, edition, seed) {
    const modell = MODELLE.find(m => m.key === key), z = zufall(seed), zw = (lo, hi) => lo + (hi - lo) * z.r(), weit = (x, y, d) => Math.abs(x / y - 1) > d, st = modell.satt[0] > 200 ? 20 : modell.satt[0] > 100 ? 10 : 2;
    for (let i = 0; i < 200000; i++) {
      /* Teil 1 */
      const h = zieh(z, modell, markt); if (!h || markt === 'quadrat' && !h.N.a) continue;
      const { N, A, xG, pG } = h, W = N.S(xG) - N.S(0), KR = W - h.U, PR = h.U - (A.S(xG) - A.S(0)), dreieckP = xG * (pG - A.p(0)) / 2, dreieckK = xG * (N.p(0) - pG) / 2;
      if (weit(dreieckP, PR, .13) || !weit(dreieckK, KR, .04) || !weit(KR, PR, .25)) continue;   /* das Dreieck taugt zum Schätzen, für die Pauschale ist es zu ungenau */
      const x0 = Math.round(zw(.2, .8) * h.xS / st) * st, x1 = Math.round(zw(.4, .85) * xG / st) * st; if (!x0 || !x1 || !weit(x0, xG, .12) || !weit(x1, xG, .12) || x0 === x1) continue;
      const W1 = N.S(x1) - N.S(0);
      /* Teil 2 */
      const m = zieh(z, modell, 'quadrat'); if (!m || !m.N.a || !weit(m.pG, pG, .06)) continue;
      const n = m.N, x2 = Velotec.loese(0, 3 * n.a, 2 * n.b, n.c - m.pG).filter(x => x > 0)[0], p2 = n.p(x2), H = n.p(0), Amax = x2 * (p2 - m.pG), PR2 = m.U - (m.A.S(m.xG) - m.A.S(0)); if (p2 < 1.12 * m.pG || p2 > .9 * H) continue;
      const s0 = modell.hoch[1] > 200 ? 10 : 5, P2 = Math.round((m.pG + (H - m.pG) * zw(.15, .85)) / s0) * s0; if (P2 < 1.05 * m.pG || P2 > .95 * H || !weit(P2, p2, .075)) continue;
      const xP = n.menge(P2), M2 = xP * (P2 - m.pG), r = Amax > 1000 ? 50 : 10, F = Math.round(Amax * (edition === 'lohnt' ? zw(.3, .75) : zw(1.12, 1.5)) / r) * r; if (F < .25 * Amax || (edition === 'lohnt' ? F > .8 * Amax : F < 1.08 * Amax)) continue;
      const s = { modell, markt, edition, seed, h, m, W, KR, PR, dreieckK, dreieckP, x0, x1, W1, x2, p2, Amax, PR2, P2, xP, M2, F, xM: 1.06 * h.xS, hi: 1.08 * N.p(0), xM2: 1.06 * m.xS, hi2: 1.08 * H, wahl: z.aus(0, 1) };
      /* naheliegende falsche Werte bringen keine Punkte */
      if ([h.U, W, PR, W1, 2 * dreieckK, KR / 2, N.p(0) - pG, pG, dreieckP].some(v => wertePauschale(s, v).stufe !== 'daneben')) continue;
      if (edition === 'lohnt' && [H, P2, 1.05 * m.pG, .97 * H].some(v => werteEdition(s, v).stufe !== 'daneben')) continue;
      if (fragen(s).some(q => q.bekannt.some(b => Kern.stimmt(q, b.wert)))) continue;
      return s;
    }
    throw new Error('Kein Zahlensatz: ' + [key, markt, edition, seed]);
  }
  /* „teuer“ kommt halb so oft vor wie „lohnt“ */
  const partie = (key, seed, wunsch, letzte) => { const v = Kern.fall(FAELLE, seed, wunsch, letzte, f => f.edition === 'lohnt' ? 2 : 1); return ziehe(key, v.markt, v.edition, seed); };

  /* ---------- Acht Fragen: vier zu Teil 1, vier zu Teil 2 (zwei: true) ---------- */
  function fragen(s) {
    const { h, m, x0, x1, W1, PR, PR2, P2, xP, M2, modell: { name, mz } } = s, F = [], G = 'Tsd. €', T = 'Tausend Stück', E = '€', b = (art, wert, na) => ({ wert, name: na, art });
    const bek = [b(E, h.pG, 'der Marktpreis'), b(E, h.N.p(0), 'der Höchstpreis'), b(E, h.A.p(x0), 'der Preis der Hersteller, nicht der Käufer'), b(G, h.U, 'der Umsatz zum Marktpreis'), b(G, s.KR, 'die Fläche über dem Marktpreis, also der Vorteil der Käufer'), b(G, 2 * s.dreieckP, 'das ganze Rechteck'), ...(h.N.E ? [b(G, h.N.S(x1), 'nur der Wert der Stammfunktion an der oberen Grenze')] : []), b(G, x1 * h.N.p(x1), 'Menge mal Preis. So viel kommt zusammen, wenn alle denselben Preis zahlen'), b(G, s.W, 'der Wert für alle Helme, die zum Marktpreis verkauft werden')];
    const bek2 = [b(E, m.xG, 'die Menge, nicht der Preis'), b(E, m.A.p(0), 'der Preis, bis zu dem kein Hersteller anbietet'), b(E, m.N.p(0), 'der Preis, ab dem niemand mehr kauft'), b(G, m.U, 'der Umsatz zum Marktpreis'), b(G, m.A.S(m.xG), 'der Betrag, den die Hersteller mindestens gebraucht hätten'), b(G, m.N.S(m.xG) - m.U, 'der Vorteil der Käufer, nicht der Hersteller'), b(G, xP * P2, 'die ganze Einnahme, nicht das, was dazukommt'), b(T, m.xG, 'die Menge zum Marktpreis'), b(T, m.A.menge(P2), 'die angebotene Menge')];
    const neu = (id, einheit, o) => { const zwei = F.length > 3; F.push({ id, zwei, wert: KLEIN, einheit, bekannt: (zwei ? bek2 : bek).filter(q => q.art === einheit && q.wert !== o.soll), ...o }); }, cent = 'Auf ganze Cent gerundet.', klammer = x => x < 0 ? `(${tz(x, 1)})` : tz(x, 1);

    /* ----- Teil 1 ----- */
    neu('bereit', E, { wer: 'vertrieb', soll: h.N.p(x0), tol: .05, hinweis: cent, frage: `Zum Einstieg etwas Leichtes: Welchen Preis könnten wir höchstens verlangen, wenn wir ${tsd(x0)} ${mz} verkaufen wollen?`,
      tipp: 'Die Menge ist gegeben, gesucht ist der Preis der Käufer. Setz die Menge in $p_N$ ein.', weg: `$p_N(${tz(x0)})\\approx ${tz(h.N.p(x0), 2)}$`, merke: `${tsd(x0)} gehen für höchstens ${preis(h.N.p(x0))} weg` });
    neu('spitze', E, { wer: 'trend', soll: h.N.p(0), tol: .01, frage: `Und der allergrößte Fan? Ab welchem Preis winkt sogar der beim ${name} ab?`,
      tipp: 'Sie sucht den Höchstpreis $p_N(0)$.', weg: h.N.E ? `$p_N(0)=${tz(h.N.E)}\\cdot e^0-${tz(-h.N.c)}=${tz(h.N.p(0))}$` : `$p_N(0)=${tz(h.N.p(0))}$`, merke: `Ab ${preis(h.N.p(0))} kauft niemand mehr` });
    neu('grob', G, { wer: 'controller', soll: PR, tol: .2 * PR, hinweis: 'Eine grobe Schätzung genügt.', frage: `Über den Daumen: Viele Helme hätten die Hersteller auch billiger verkauft. Wie viel bringt ihnen der Marktpreis insgesamt zusätzlich ein?`,
      tipp: 'Er meint die Produzentenrente: die Fläche zwischen Marktpreis und Graph von $p_A$. Welches Dreieck passt ungefähr?', weg: `Dreieck: $\\frac{1}{2}\\cdot x_G\\cdot (p_G-p_A(0))\\approx \\frac{1}{2}\\cdot ${tz(h.xG, 0)}\\cdot ${tz(Math.round(h.pG) - Math.round(h.A.p(0)))}\\approx ${tz(Math.round(h.xG) * (Math.round(h.pG) - Math.round(h.A.p(0))) / 2, 0)}$. Genau: $${tz(PR, 0)}$.`, merke: `Vorteil der Hersteller: ungefähr ${geld(PR)}` });
    neu('wert', G, { wer: 'markt', soll: W1, tol: Math.max(1, .003 * W1), hinweis: 'Auf ganze Tausend € gerundet.', frage: `Der größte Fan zuerst, und jeder zahlt, was ihm der Helm höchstens wert ist: Wie viel Geld kommt so bei den ersten ${tsd(x1)} zusammen?`,
      tipp: `Sie sucht die Zahlungsbereitschaft: die Fläche unter dem Graphen von $p_N$ bis zu dieser Menge.${h.N.E ? ' Vorsicht: $S_N(0)$ ist nicht 0.' : ''}`, weg: `$\\int_0^{${tz(x1)}} p_N(x)\\,dx=S_N(${tz(x1)})-S_N(0)\\approx ${tz(h.N.S(x1), 1)}-${klammer(h.N.S(0))}\\approx ${tz(W1, 0)}$`, merke: `Die ersten ${tsd(x1)} sind den Käufern ${geld(W1)} wert` });

    /* ----- Teil 2 ----- */
    neu('gleich', E, { wert: GROSS, wer: 'controller', soll: m.pG, tol: +(.05 + .004 * m.pG).toFixed(3), hinweis: 'Rechne mit der Menge auf zwei Nachkommastellen genau.', frage: `Neues Jahr, neuer Marktpreis: Bei welchem Preis werden jetzt genau so viele ${mz} angeboten wie nachgefragt?`,
      tipp: 'Er sucht den Gleichgewichtspreis: erst $p_N(x)=p_A(x)$ lösen, dann die Menge einsetzen.', weg: `Gleichsetzen: $${m.N.formel}=${m.A.formel}$. Lösung mit $x>0$: $x_G\\approx ${tz(m.xG, 2)}$. Einsetzen: $p_N(${tz(m.xG, 2)})\\approx ${tz(m.pG, 2)}$.`, merke: `Marktpreis jetzt: ${preis(m.pG)} bei ${tsd(m.xG)}` });
    neu('hersteller', G, { wert: GROSS, wer: 'vertrieb', soll: PR2, tol: Math.max(1, .012 * PR2), hinweis: 'Auf ganze Tausend € gerundet.', frage: `Die Presse schimpft auf uns Hersteller. Wie viel nehmen wir alle zusammen zum Marktpreis mehr ein, als wir für diese ${mz} mindestens verlangt hätten?`,
      tipp: 'Sie sucht die Produzentenrente: Umsatz im Gleichgewicht minus Fläche unter dem Graphen von $p_A$ bis $x_G$.', weg: `$x_G\\cdot p_G\\approx ${tz(m.U, 0)}$ und $\\int_0^{x_G} p_A(x)\\,dx=S_A(${tz(m.xG, 2)})\\approx ${tz(m.A.S(m.xG), 0)}$. Unterschied: etwa $${tz(PR2, 0)}$.`, merke: `Vorteil aller Hersteller: ${geld(PR2)}` });
    neu('fans', T, { wer: 'markt', soll: xP, tol: +(.05 + .004 * xP).toFixed(3), hinweis: 'Auf zwei Nachkommastellen gerundet.', frage: `Manche Leute lieben ihren ${name}. Wie viele würden sogar ${preis(P2)} dafür bezahlen?`,
      tipp: 'Der Preis ist gegeben, gesucht ist die nachgefragte Menge: Löse $p_N(x)=p$ mit diesem Preis.', weg: `$${m.N.formel}=${tz(P2)}$ hat die positive Lösung $x\\approx ${tz(xP, 2)}$.`, merke: `${preis(P2)} würden ${tsd(xP)} bezahlen` });
    neu('extra', G, { wer: 'controller', soll: M2, tol: Math.max(1, .02 * M2), hinweis: 'Tausend Stück mal € ergibt Tausend €.', frage: `Nur mal angenommen, genau diese Leute zahlen wirklich ${preis(P2)}, alle anderen weiter den Marktpreis. Wie viel nehmen wir dadurch zusätzlich ein?`,
      tipp: 'Er sucht, was von der Konsumentenrente abgeschöpft wird: Menge mal Aufschlag. Der Aufschlag ist der Unterschied zum Marktpreis.', weg: `$${tz(xP, 2)}\\cdot (${tz(P2)}-${tz(m.pG, 2)})\\approx ${tz(M2, 0)}$`, merke: `Das brächte ${geld(M2)} zusätzlich` });
    return F;
  }
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: x => zahl(x), nah: (q, x, w) => Math.abs(w) * (q.id === 'grob' ? .06 : .003) + .01,
    knapp: (q, x) => Math.abs(x - q.soll) <= Math.abs(q.soll) * .02 + 1.5 * q.tol ? q.id === 'grob' ? 'Die Richtung stimmt. Lies die Seiten des Dreiecks noch einmal ab.' : 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : '' });

  /* ---------- Neue Lagen: [wer, Meldung] ---------- */
  const verband = s => ['kette', `Wir Händler wollen ab sofort alle ${s.modell.mz} über Velotec beziehen, ${tsd(s.h.xG)} im Jahr, jeden zum Marktpreis von ${preis(s.h.pG)}. Dafür zahlen wir euch sogar eine Pauschale. Aber Vorsicht: Kostet sie mehr, als wir durch den Marktpreis sparen, sind wir weg.`];
  const jahr = s => ['markt', `Ein Jahr ist vorbei, und auf dem Markt für ${s.modell.mz} hat sich alles verschoben. Hier sind die neuen Terme. Den neuen Marktpreis müsst ihr selbst ausrechnen.`];
  const gold = s => ['trend', `Gold ist das neue Schwarz! Ich schlage eine Sonderedition vor: vergoldet, nummeriert, mit eigener Schachtel. Werbung und Formen kosten einmalig ${geld(s.F)}. In der Herstellung ist ein goldener Helm nicht teurer als ein normaler.`];

  /* ---------- Berichte ---------- */
  function berichtPauschale(s, e) {
    const { h, W, KR, PR, dreieckK } = s, nah = x => Math.abs(e.v / x - 1) < .02, best = Math.round(KR);
    const kopf = e.stufe === 'gut' ? 'Der Verband schluckt und unterschreibt.' : e.an ? e.stufe === 'brauchbar' ? 'Unterschrieben, aber da ging noch mehr.' : 'Der Verband lacht und unterschreibt.' : e.stufe === 'brauchbar' ? 'Um Haaresbreite überreizt.' : 'Der Verband ist weg.';
    const grund = e.stufe === 'gut' ? 'Das ist fast alles, was die Händler durch den Marktpreis sparen.' : nah(W) ? 'So viel sind den Händlern die Helme insgesamt wert. Davon geht aber noch der Kaufpreis ab.' : nah(h.U) ? 'Das ist der Umsatz, also das, was die Händler ohnehin schon bezahlen.' : nah(PR) ? 'Das ist der Vorteil der Hersteller. Gesucht war der Vorteil der Händler.'
      : nah(dreieckK) ? `Das ist das Dreieck. Weil der Graph von $p_N$ gekrümmt ist, ${dreieckK > KR ? 'ist es größer als die Fläche' : 'ist es kleiner als die Fläche'}.` : e.an ? `Die Händler hätten bis zu ${geld(best)} bezahlt.` : `Mehr als ${geld(best)} sparen die Händler nicht.`;
    const Z = [['deine Pauschale', e.v, 'deine'], ['am besten', best, 'sgut'], ['als Dreieck geschätzt', Math.round(dreieckK), ''], ['ganzer Wert der Helme', Math.round(W), '']], L = [];
    Z.forEach(([n, v, art]) => { const r = L.find(q => Math.abs(q.v - v) <= 1); if (r) r.n.push(n); else L.push({ n: [n], v, art }); });
    const zeilen = L.sort((a, b) => a.v - b.v).map(({ n, v, art }) => { const w = wertePauschale(s, v); return [n.join(', '), geld(v), w.an ? 'ja' : 'nein', geld(w.G), art]; });
    return { kopf, wahl: `Du verlangst ${geld(e.v)}. ${grund}`, satz: `Für ${tsd(h.xG)} Helme wären die Händler insgesamt bis zu ${geld(W)} bereit zu zahlen. Der Marktpreis kostet sie nur ${geld(h.U)}. ${e.an ? `Die Pauschale liegt nicht darüber, was sie sparen, also bekommst du ${geld(e.v)}.` : 'Mit deiner Pauschale zahlen sie drauf, also bekommst du nichts.'}`,
      titel: 'Nimmt der Verband an?', spalten: ['', 'Pauschale', 'nimmt an', 'Einnahme'], zeilen, rechnung: `Gesucht ist die Konsumentenrente, die Fläche zwischen dem Graphen von $p_N$ und der Linie beim Marktpreis:<br>$\\int_0^{x_G} p_N(x)\\,dx-x_G\\cdot p_G\\approx ${tz(W, 0)}-${tz(h.U, 0)}\\approx ${tz(KR, 0)}$` };
  }
  function berichtEdition(s, e) {
    const { m, p2, x2, Amax, F, edition } = s, teuer = edition === 'teuer', H = m.N.p(0), vz = x => (x > .5 ? '+' : '') + geld(x);
    const kopf = e.stufe === 'gut' ? teuer ? 'Gut, dass es keine Edition gibt.' : 'Goldrichtig.' : teuer ? 'Viel Glanz, kein Gewinn.' : !e.v ? 'Eine Chance verpasst.' : e.stufe === 'brauchbar' ? 'Es glänzt, aber es ginge noch mehr.' : e.v < p2 ? 'Zu billig für Gold.' : 'Zu teuer selbst für Fans.';
    const grund = teuer ? `Selbst beim besten Preis kommen nur ${geld(Amax)} zusätzlich herein. Die Edition kostet aber ${geld(F)}.` : e.stufe === 'gut' ? 'Menge und Aufschlag passen am besten zusammen.' : !e.v ? `Zum besten Preis hätte sie ${geld(Amax)} zusätzlich gebracht, gekostet hätte sie nur ${geld(F)}.` : e.v < p2 ? 'Viele kaufen die Edition, aber jeder zahlt nur wenig mehr als den Marktpreis.' : 'Der Aufschlag ist hoch, aber kaum jemand kauft die Edition.';
    const Z = [['deine Wahl', e.v, 'deine'], ['keine Edition', 0, teuer ? 'sgut' : ''], ['wenig Aufschlag', Math.round(m.pG + .15 * (H - m.pG)), ''], [teuer ? 'bester Preis der Edition' : 'am besten', p2, teuer ? '' : 'sgut'], ['fast der Höchstpreis', Math.round(m.pG + .92 * (H - m.pG)), '']], L = [];
    Z.forEach(([n, v, art]) => { const r = L.find(q => Math.abs(q.v - v) < .5); if (r) r.n.push(n); else L.push({ n: [n], v, art }); });
    if (L.length > 4) L.splice(L.findIndex(q => q.n[0] === 'wenig Aufschlag'), 1);   /* fünf Zeilen passen nicht auf den Bildschirm */
    const zeilen = L.sort((a, b) => a.v - b.v).map(({ n, v, art }) => { const w = werteEdition(s, v); return [n.join(', '), v ? preis(v) : '–', zahl(w.x, 1), geld(w.mehr), vz(w.G), art]; });
    const satz = e.v ? `${tsd(e.x)} Leute kaufen den goldenen Helm für ${preis(e.v)}, die übrigen Käufer nehmen den normalen für ${preis(m.pG)}. Zusätzliche Einnahme: ${geld(e.mehr)}. Nach Abzug von ${geld(F)} ${e.G > .5 ? `bleiben ${geld(e.G)} übrig` : e.G < -.5 ? `fehlen ${geld(-e.G)}` : 'bleibt nichts übrig'}.` : `Alle zahlen weiter den Marktpreis von ${preis(m.pG)}. Es kommt nichts dazu, und es geht nichts verloren.`;
    const Z1 = Velotec.poly([[m.N.a, 'x^3'], [m.N.b, 'x^2'], [+(m.N.c - m.pG).toFixed(2), 'x']]), A1 = Velotec.poly([[3 * m.N.a, 'x^2'], [2 * m.N.b, 'x'], [+(m.N.c - m.pG).toFixed(2), '']]);
    return { kopf, wahl: `${e.v ? `Deine Edition kostet ${preis(e.v)}.` : 'Du legst keine Edition auf.'} ${grund}`, satz, titel: 'Was wäre herausgekommen?', spalten: ['', 'Preis', 'Tausend', 'zusätzlich', 'nach Kosten'], zeilen,
      rechnung: `$x\\cdot (p_N(x)-p_G)\\approx ${Z1}$<br>Ableitung gleich 0: $${A1}=0$<br>$x\\approx ${tz(x2, 2)}$ und $p_N(${tz(x2, 2)})\\approx ${tz(p2, 2)}$.` };
  }
  return { MODELLE, FAELLE, LEUTE, ziehe, partie, fragen, rueckmeldung, wertePauschale, werteEdition, verband, jahr, gold, berichtPauschale, berichtEdition, tsd, preis, geld };
})();
if (typeof module !== 'undefined') module.exports = Sonderedition;
