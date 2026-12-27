'use strict';
/* Rohstoffpoker, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js, ../../velotec-gemeinsam/kosten.js und ../markt.js.
   Ein Markt im ganzen Kapitel: feste Nachfrage N, Angebot p_{A,w}(x) = w + g(x). w ist der Preis des Kunststoffs für einen Helm in €, zugleich der Mindestangebotspreis. Geld in Tausend €. */
const Rohstoffpoker = (() => {
  const { EPS, NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { MODELLE, Preis, Markt, zieh } = Konzern;
  const glatt = x => Math.abs(x - Math.round(x)) < .005 ? 0 : 2, tsd = (x, n = glatt(x)) => zahl(x, n) + NB + 'Tausend', preis = p => eur(p, glatt(p)), geld = x => zahl(x, 0) + NB + 'Tsd.' + NB + '€', vz = x => (x > .5 ? '+' : '') + geld(x);
  /* einkauf: Für die Prämie muss der Kunststoff billiger werden (senken), oder der heutige Preis genügt schon (reicht). kunststoff: Der neue Preis steigt oder fällt.
     umschlag: Das Angebot der Großkundin liegt über oder unter dem neuen Marktpreis */
  const FAELLE = { form: ['quadrat', 'e'], einkauf: ['senken', 'reicht'], kunststoff: ['steigt', 'faellt'], umschlag: ['ueber', 'unter'] };
  const LEUTE = { controller: 'Controller', logistik: 'Logistikchefin', vertrieb: 'Vertriebsleiterin', zulieferer: 'Zulieferer', einkauf: 'Einkäufer', ministerin: 'Ministerin', kundin: 'Großkundin' };

  /* ---------- Entscheidung 1: Kunststoffpreis v aus dem Sammeleinkauf, s.w0 heißt nichts ändern. ws: höchster Preis, der für x0 reicht ---------- */
  function werteEinkauf(s, v) {
    const q = s.markt(v), da = q.xG >= .999 * s.x0, kosten = s.R * (s.w0 - v), e = { v, xG: q.xG, pG: q.pG, da, kosten, G: (da ? s.F : 0) - kosten }, weg = s.w0 - s.ws, ab = (s.ws - v) / weg;
    if (s.einkauf === 'reicht') return { ...e, stufe: Math.abs(v - s.w0) < .005 ? 'gut' : 'daneben' };
    return { ...e, stufe: da ? ab <= .05 + EPS || s.ws - v <= .1 + EPS ? 'gut' : ab <= .2 + EPS ? 'brauchbar' : 'daneben' : ab >= -.05 - EPS ? 'brauchbar' : 'daneben' };
  }
  /* ---------- Entscheidung 2: Mindestpreis L vor dem Umschlag mit dem Preis pU. Ohne Vertrag gehen die Q Tausend Helme zum neuen Marktpreis p2 weg ---------- */
  function werteVertrag(s, L) {
    const an = s.pU >= L - EPS, ab = Math.abs(L / s.p2 - 1);
    return { L, an, sollAn: s.pU >= s.p2, D: an ? s.Q * (s.pU - s.p2) : 0, stufe: ab <= .01 + EPS ? 'gut' : ab <= .03 + EPS ? 'brauchbar' : 'daneben' };
  }

  function ziehe(key, form, einkauf, kunststoff, umschlag, seed) {
    const modell = MODELLE.find(m => m.key === key), z = zufall(seed), zw = (lo, hi) => lo + (hi - lo) * z.r(), weit = (x, y, d) => Math.abs(x / y - 1) > d, st = modell.satt[0] > 200 ? 10 : modell.satt[0] > 100 ? 5 : 1, ps = modell.hoch[1] < 100 ? .5 : 1;
    const wenig = z.r() < .5;   /* Kommt vom Aufschlag wenig oder viel beim Helmpreis an? Nur ein Wunsch: Nach 4 000 Versuchen gilt er nicht mehr */
    for (let i = 0; i < 200000; i++) {
      const roh = zieh(z, modell, form); if (!roh || form === 'quadrat' && !roh.N.a && !roh.A.a) continue;
      /* Angebot flacher oder steiler, damit der Anteil, der beim Helmpreis ankommt, von Partie zu Partie stark schwankt */
      const f = z.einer(wenig ? [2, 3, 4, 6, 8] : [.3, .5, 1, 1.5]), r2 = v => +v.toPrecision(2), B0 = Math.round(-roh.A.E * f), h = new Markt(roh.N, roh.A.E ? new Preis(0, 0, roh.A.p(0) + B0, -B0, roh.A.k) : new Preis(r2(roh.A.a * f), r2(roh.A.b * f), roh.A.c)); if (h.xG < .2 * h.xS || h.xG > .8 * h.xS || h.pG > .85 * h.N.p(0)) continue;
      const { N, A, xG, pG } = h, w0 = A.p(0), H = N.p(0), g = x => A.p(x) - w0, angebot = w => A.E ? new Preis(0, 0, w - A.E, A.E, A.k) : new Preis(A.a, A.b, w), markt = w => new Markt(N, angebot(w)); if (w0 < .15 * H) continue;
      /* Entscheidung 1 */
      const x0 = Math.round(xG * (einkauf === 'senken' ? zw(1.07, 1.3) : zw(.8, .94)) / st) * st, ws = N.p(x0) - g(x0); if (!weit(x0, xG, .05)) continue;
      if (einkauf === 'senken' ? ws < .25 * w0 || ws > .85 * w0 : ws <= w0) continue;
      const weg = einkauf === 'senken' ? w0 - ws : .3 * w0, F = +(h.U * zw(.05, .12)).toPrecision(2), R = +(F / weg / zw(1.4, 2.2)).toPrecision(2); if (F < 1.25 * R * weg) continue;
      const x1 = Math.round(zw(.35, .8) * xG / st) * st; if (!x1 || !weit(x1, xG, .12) || !weit(x1, x0, .05)) continue;
      /* Fragen in Teil 2: Marktpreis P1 über dem heutigen, dazu der Kunststoffpreis w1 */
      const P1 = Math.round(pG * zw(1.1, 1.28)), y1 = N.menge(P1), w1 = P1 - g(y1), teil = 100 * (P1 - pG) / (w1 - w0); if (P1 > .9 * H || P1 < 1.09 * pG || y1 < .2 * xG || teil > 85 || teil < 20 || i < 4000 && teil < 50 !== wenig) continue;
      /* Entscheidung 2: bisheriger Marktpreis und voller Aufschlag liegen klar neben dem neuen Marktpreis */
      const w2 = Math.round(w0 * (kunststoff === 'steigt' ? zw(1.25, 2) : zw(.3, .75))), m = markt(w2), p2 = m.pG, voll = pG + w2 - w0; if (w2 < 1 || !weit(w2, w1, .1) || !weit(w2, ws, .08) || !weit(p2, P1, .04) || !(p2 < .9 * H && p2 > 17) || m.xG < .2 * xG) continue;
      if (!weit(pG, p2, .055) || !weit(voll, p2, .055) || !weit((pG + voll) / 2, p2, .031)) continue;   /* auch die Hälfte des Aufschlags ist zu ungenau */
      const [lo, hi] = umschlag === 'ueber' ? [1.035 * p2, Math.max(pG, voll) - .01 * p2] : [Math.min(pG, voll) + .01 * p2, .965 * p2], pU = Math.round(zw(lo, hi) / ps) * ps; if (pU < lo || pU > hi) continue;
      const Q = Math.round(zw(.08, .2) * Math.min(xG, m.xG) / st) * st || st, s = { modell, form, einkauf, kunststoff, umschlag, seed, h, N, g, angebot, markt, w0, x0, ws, F, R, x1, P1, y1, w1, teil, w2, m, p2, voll, pU, Q, schar: [.4, 1.8].map(f => Math.round(f * w0)), xM: 1.06 * h.xS, hi: 1.08 * H };
      /* naheliegende falsche Werte bringen keine Punkte */
      if ([...(einkauf === 'senken' ? [w0, w0 / 2, w0 * xG / x0, w0 - (x0 - xG), w0 - (pG - N.p(x0)), g(x0)] : [w0 - 1, w0 / 2]), N.p(x0), 0].some(v => v >= 0 && v <= w0 + .005 && !(einkauf === 'reicht' && Math.abs(v - w0) < .005) && werteEinkauf(s, v).stufe !== 'daneben')) continue;
      if ([pG, voll, pG * w2 / w0, P1, w2, pU].some(v => werteVertrag(s, v).stufe !== 'daneben')) continue;
      if (fragen(s).some(q => q.bekannt.some(b => Kern.stimmt(q, b.wert)))) continue;
      return s;
    }
    throw new Error('Kein Zahlensatz: ' + [key, form, einkauf, kunststoff, umschlag, seed]);
  }
  /* „reicht“ kommt halb so oft vor wie „senken“ */
  const partie = (key, seed, wunsch, letzte) => { const v = Kern.fall(FAELLE, seed, wunsch, letzte, f => f.einkauf === 'senken' ? 2 : 1); return ziehe(key, v.form, v.einkauf, v.kunststoff, v.umschlag, seed); };

  /* ---------- Terme und Rechenwege ---------- */
  const { poly } = Velotec, gTex = s => { const { A } = s.h; return A.E ? `${tz(-A.E)}-${tz(-A.E)}e^{-${tz(A.k)}x}` : poly([[A.a, 'x^2'], [A.b, 'x']]); }, angebotTex = s => s.h.A.E ? `w+${gTex(s)}` : `${gTex(s)}+w`;
  /* Gleichgewichtsmenge im Markt q */
  function wegG(s, q) {
    const { N } = s, A = q.A; return `$${N.formel}=${A.formel}$. ` + (N.E ? `Die Terme mit $e$ zusammenfassen: $${tz(N.E - A.E)}e^{-${tz(N.k)}x}=${tz(A.c - N.c)}$, also $x_G=\\frac{\\ln(${tz((A.c - N.c) / (N.E - A.E), 4)})}{-${tz(N.k)}}\\approx ${tz(q.xG, 2)}$.` : `Lösung mit $x>0$: $x_G\\approx ${tz(q.xG, 2)}$.`);
  }
  const wegMenge = (p, P, x) => p.E ? `$${p.formel}=${tz(P)}$, also $x=\\frac{\\ln(${tz((P - p.c) / p.E, 4)})}{-${tz(p.k)}}\\approx ${tz(x, 2)}$` : `$${p.formel}=${tz(P)}$, also $x\\approx ${tz(x, 2)}$`;

  /* ---------- Acht Fragen: drei zu heute, fünf zu anderen Kunststoffpreisen (zwei: true) ---------- */
  function fragen(s) {
    const { h, N, g, w0, x0, x1, P1, y1, w1, teil, modell: { name, mz } } = s, { xG, pG, A } = h, F = [], G = 'Tsd. €', T = 'Tausend Stück', E = '€', PZ = '%', b = (art, wert, na) => ({ art, wert, name: na }), cent = 'Auf ganze Cent gerundet.', zweit = 'Auf zwei Nachkommastellen gerundet.';
    const bek = [b(E, w0, 'der Kunststoffpreis, zu dem gerade der erste Helm angeboten wird'), b(E, g(x1), 'der Preis ohne den Kunststoff'), b(E, N.p(x1), 'der Preis der Käufer, nicht der Hersteller'), b(E, N.p(0), 'der Preis, ab dem niemand mehr kauft'), b(E, xG, 'die Menge, nicht der Preis'), b(T, h.xS, 'die Menge, die beim Verschenken weggeht'), b(T, pG, 'der Preis, nicht die Menge')];
    const bek2 = [b(E, w0, 'der heutige Kunststoffpreis'), b(E, pG, 'der heutige Marktpreis'), b(E, h.xS, 'eine Menge, kein Preis'), b(E, y1, 'die Menge zu diesem Marktpreis. Es fehlt noch ein Schritt'), b(E, g(y1), 'der Teil des Angebotspreises ohne den Kunststoff'), b(E, w0 + P1 - pG, 'das Ergebnis, wenn der Helm genau so viel teurer wird wie der Kunststoff. So ist es aber nicht'),
      b(T, y1, 'die Menge, die dann noch verkauft wird'), b(T, xG, 'die Menge von heute'), b(G, h.U, 'der Umsatz von heute'), b(G, xG * P1, 'die Menge von heute mal der neue Preis'), b(G, y1 * w1, 'nur das Geld für den Kunststoff'), b(PZ, 100 * (P1 / pG - 1), 'die Steigerung des Helmpreises. Vergleiche beide Aufschläge in €'), b(PZ, 100 * (w1 / w0 - 1), 'die Steigerung des Kunststoffpreises. Vergleiche beide Aufschläge in €'), b(PZ, 100 * w1 / P1, 'der Anteil des Kunststoffs am Helmpreis'), b(PZ, 100 - teil, 'der Teil, der nicht beim Helmpreis ankommt')];
    const neu = (id, einheit, o) => { const zwei = F.length > 2; F.push({ id, zwei, wert: KLEIN, einheit, bekannt: (zwei ? bek2 : bek).filter(q => q.art === einheit && q.wert !== o.soll), ...o }); };

    /* ----- heute ----- */
    neu('anbieten', E, { wer: 'controller', soll: A.p(x1), tol: .05, hinweis: cent, frage: `Zum Einstieg etwas Leichtes: Welchen Preis müssen die Hersteller heute bekommen, damit sie ${tsd(x1)} ${mz} anbieten?`,
      tipp: 'Setz den heutigen Kunststoffpreis für $w$ und die Menge für $x$ in $p_{A,w}(x)$ ein.', weg: `$w=${tz(w0)}$: $p_{A,w}(${tz(x1)})=${tz(w0)}+(${gTex(s).replace(/x/g, `\\cdot ${tz(x1)}`)})\\approx ${tz(A.p(x1), 2)}$`, merke: `${tsd(x1)} werden heute für ${preis(A.p(x1))} angeboten` });
    neu('menge', T, { wert: GROSS, wer: 'logistik', soll: xG, tol: +(.02 + .004 * xG).toFixed(3), hinweis: zweit, frage: `Für wie viele ${mz} muss ich heute Lastwagen bestellen? Verkauft wird genau so viel, dass nichts liegen bleibt und niemand leer ausgeht.`,
      tipp: 'Sie sucht die Gleichgewichtsmenge: Setz den heutigen Kunststoffpreis für $w$ ein und löse $p_N(x)=p_{A,w}(x)$.', weg: 'Gleichsetzen: ' + wegG(s, h), merke: `Heute werden ${tsd(xG)} verkauft` });
    neu('preis', E, { wer: 'vertrieb', soll: pG, tol: +(.05 + .004 * pG).toFixed(3), hinweis: cent, frage: `Und welcher Preis steht dann heute am ${name}?`,
      tipp: 'Sie sucht den Gleichgewichtspreis. Setz die Gleichgewichtsmenge in $p_N$ ein.', weg: `$p_N(${tz(xG, 2)})\\approx ${tz(pG, 2)}$`, merke: `Marktpreis heute: ${preis(pG)}` });

    /* ----- andere Kunststoffpreise ----- */
    neu('grenze', E, { wer: 'zulieferer', soll: N.p(0), tol: .01, frage: `Bei uns wird schon gewettet: Ab welchem Kunststoffpreis je Helm wird auf dem ganzen Markt kein einziger ${name} mehr verkauft?`,
      tipp: 'Er sucht den Wert von $w$, ab dem es kein Marktgleichgewicht mehr gibt. Dort ist der Mindestangebotspreis so hoch wie der Höchstpreis.', weg: `$p_{A,w}(0)=w$ und $p_N(0)=${tz(N.p(0))}$, also $w=${tz(N.p(0))}$.`, merke: `Kunststoff ab ${preis(N.p(0))}: kein Markt mehr` });
    neu('ziel', E, { wert: GROSS, wer: 'vertrieb', soll: w1, tol: +(.05 + .006 * w1).toFixed(3), hinweis: 'Rechne mit der Menge auf zwei Nachkommastellen genau.', frage: `${preis(P1)} für einen ${name}: Dann laufen bei mir die Telefone heiß. Wie teuer muss der Kunststoff für einen Helm werden, damit der Marktpreis genau dort landet?`,
      tipp: 'Der Gleichgewichtspreis ist gegeben, gesucht ist $w$. Erst die Menge aus $p_N(x)=p$ berechnen, dann mit ihr $p_{A,w}(x)=p$ nach $w$ auflösen.', weg: `Menge: ${wegMenge(N, P1, y1)}. Eingesetzt: $w+${tz(g(y1), 2)}\\approx ${tz(P1)}$, also $w\\approx ${tz(w1, 2)}$.`, merke: `Kunststoff ${preis(w1)}: Marktpreis ${preis(P1)}` });
    neu('weniger', T, { wer: 'logistik', soll: xG - y1, tol: +(.05 + .015 * (xG - y1)).toFixed(3), hinweis: zweit, frage: `Und wenn der ${name} wirklich ${preis(P1)} kostet: Wie viele ${mz} werden dann weniger verkauft als heute?`,
      tipp: 'Sie sucht den Unterschied der beiden Gleichgewichtsmengen.', weg: `$${tz(xG, 2)}-${tz(y1, 2)}\\approx ${tz(xG - y1, 2)}$`, merke: `Dabei ${tsd(xG - y1)} Helme weniger als heute` });
    neu('umsatz', G, { wer: 'controller', soll: P1 * y1, tol: Math.max(1, .01 * P1 * y1), hinweis: 'Tausend Stück mal € ergibt Tausend €.', frage: `Teurere Helme, aber weniger Käufer. Wie viel Geld geben die Leute bei einem Marktpreis von ${preis(P1)} insgesamt für ${mz} aus?`,
      tipp: 'Er sucht den Umsatz im Marktgleichgewicht: Menge mal Preis.', weg: `$${tz(y1, 2)}\\cdot ${tz(P1)}\\approx ${tz(P1 * y1, 0)}$`, merke: `Umsatz dabei: ${geld(P1 * y1)}` });
    neu('weiter', PZ, { wer: 'einkauf', soll: teil, tol: 2, hinweis: 'Auf ganze Prozent gerundet.', frage: `Der Kunststoff würde also um ${preis(+w1.toFixed(2) - w0)} teurer, der Helmpreis steigt aber nur auf ${preis(P1)}. Wie viel Prozent vom Aufschlag beim Kunststoff kommen beim Preis des Helms an?`,
      tipp: 'Berechne, um wie viel € der Marktpreis gegenüber heute steigt, und teile durch den Aufschlag beim Kunststoff.', weg: `$\\frac{${tz(P1)}-${tz(pG, 2)}}{${tz(w1, 2)}-${tz(w0)}}\\approx ${tz(teil / 100, 2)}=${tz(teil, 0)}\\,\\%$`, merke: `Nur ${zahl(teil, 0)}${NB}% des Aufschlags landen im Helmpreis` });
    return F;
  }
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: x => zahl(x), nah: (q, x, w) => q.einheit === '%' ? .6 : Math.abs(w) * .003 + .01,
    knapp: (q, x) => Math.abs(x - q.soll) <= Math.abs(q.soll) * .02 + 1.5 * q.tol ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : '' });

  /* ---------- Neue Lagen: [wer, Meldung] ---------- */
  const praemie = s => ['ministerin', `Auf den Straßen sind mir noch zu viele Köpfe ohne Helm unterwegs! Werden im nächsten Jahr auf dem ganzen Markt mindestens ${tsd(s.x0)} ${s.modell.mz} verkauft, bekommt Velotec von mir eine Prämie: ${geld(s.F)}.`];
  const boerse = s => ['einkauf', `Das Jahr mit der Prämie ist vorbei, und der Kunststoff für einen Helm kostet wieder ${preis(s.w0)}. Aber an der Rohstoffbörse wird gezockt wie beim Poker, jeden Tag ein neues Gerücht. Wir sollten vorbereitet sein.`];
  const ansage = s => ['einkauf', `Die Karten liegen auf dem Tisch: Ab Januar kostet der Kunststoff für einen Helm ${preis(s.w2)} statt ${preis(s.w0)}. Das gilt für alle Hersteller und das ganze Jahr. An der Nachfrage ändert sich nichts.`];

  /* ---------- Berichte ---------- */
  function buendel(Z, nah) { const L = []; Z.forEach(([n, v, art]) => { const r = L.find(q => Math.abs(q.v - v) < nah); if (r) r.n.push(n); else L.push({ n: [n], v, art }); }); return L.sort((a, b) => a.v - b.v); }
  function berichtEinkauf(s, e) {
    const { N, g, w0, x0, ws, F, R, h, modell: { mz } } = s, reicht = s.einkauf === 'reicht', best = reicht ? w0 : Math.floor(ws * 100 + .5) / 100, blieb = Math.abs(e.v - w0) < .005;
    const kopf = e.stufe === 'gut' ? reicht ? 'Prämie kassiert, nichts bezahlt.' : 'Genau weit genug gedrückt.' : reicht ? 'Diesen Rabatt hast du nicht gebraucht.' : e.da ? e.stufe === 'brauchbar' ? 'Prämie kassiert, etwas zu viel bezahlt.' : 'Teuer erkaufte Prämie.' : e.stufe === 'brauchbar' ? 'Um Haaresbreite verfehlt.' : 'Die Ministerin behält ihr Geld.';
    const grund = e.stufe === 'gut' ? reicht ? 'Schon zum heutigen Kunststoffpreis werden genug Helme verkauft.' : 'Billiger musste der Kunststoff nicht werden.' : reicht ? `Schon bei ${preis(w0)} werden ${tsd(h.xG)} verkauft. Das reicht für die Prämie.` : e.da ? `Es hätte gereicht, den Preis auf ${preis(best)} zu drücken.` : blieb ? `Ohne billigeren Kunststoff werden nur ${tsd(h.xG)} verkauft.` : `Der Kunststoff hätte höchstens ${preis(best)} kosten dürfen.`;
    const zeilen = buendel([['deine Wahl', e.v, 'deine'], ['am besten', best, 'sgut'], ['heutiger Preis', w0, ''], [reicht ? 'ein Drittel billiger' : 'halb so teuer', Math.round(reicht ? w0 * 2 / 3 : w0 / 2), '']], .02).map(({ n, v, art }) => { const w = werteEinkauf(s, v); return [n.join(', '), preis(v), zahl(w.xG, 1), w.da ? 'ja' : 'nein', vz(w.G), art]; });
    return { kopf, wahl: `${blieb ? `Du lässt den Kunststoff bei ${preis(w0)}.` : `Du drückst den Kunststoff auf ${preis(e.v)}.`} ${grund}`, satz: `${tsd(e.xG, 1)} ${mz} werden verkauft, das Stück für ${preis(e.pG)}. Verlangt waren ${tsd(x0)}. ${e.da ? `Die Prämie bringt ${geld(F)}` : 'Es gibt keine Prämie'}${blieb ? ', der Sammeleinkauf entfällt.' : `, der Sammeleinkauf kostet ${geld(e.kosten)}.`}`,
      titel: 'Was wäre herausgekommen?', spalten: ['', 'Kunststoff', 'Tausend', 'Prämie', 'Ergebnis'], zeilen, rechnung: `Gesucht ist $w$ zur Gleichgewichtsmenge $x=${tz(x0)}$:<br>$p_N(${tz(x0)})\\approx ${tz(N.p(x0), 2)}$ und $p_{A,w}(${tz(x0)})\\approx w+${tz(g(x0), 2)}$<br>Gleichsetzen: $w\\approx ${tz(ws, 2)}$. ${reicht ? `Heute ist der Kunststoff mit ${preis(w0)} sogar billiger.` : 'Je kleiner $w$, desto mehr wird verkauft.'}` };
  }
  function berichtVertrag(s, e) {
    const { w0, w2, m, p2, pU, Q, h, voll, modell: { mz } } = s, auf = w2 > w0, d = Q * (pU - p2), nah = x => Math.abs(e.L / x - 1) < .015, gluck = e.stufe === 'daneben' && e.an === e.sollAn;
    const kopf = e.stufe === 'gut' ? e.an ? 'Gut gepokert, guter Vertrag.' : 'Gut gepokert, nicht hereingefallen.' : e.stufe === 'brauchbar' ? 'Fast die richtige Grenze.' : gluck ? 'Glück gehabt.' : e.an ? 'Der Markt zahlt mehr als dieser Vertrag.' : 'Ein gutes Angebot ist geplatzt.';
    const grund = e.stufe === 'gut' ? 'Deine Grenze ist der neue Marktpreis.' : nah(h.pG) ? 'Das ist der alte Marktpreis. Mit dem Kunststoff verschiebt sich aber auch er.' : nah(voll) ? `Du hast den ganzen ${auf ? 'Aufschlag' : 'Preisrutsch'} beim Kunststoff weitergegeben. Beim Helm kommt aber nur ein Teil davon an.` : `Die richtige Grenze ist der neue Marktpreis: ${preis(p2)}.${gluck ? ' Bei einem anderen Preis im Umschlag wäre es schiefgegangen.' : ''}`;
    const zeilen = buendel([['dein Mindestpreis', e.L, 'deine'], ['neuer Marktpreis', +p2.toFixed(2), 'sgut'], ['alter Marktpreis', h.pG, ''], [auf ? 'mit vollem Aufschlag' : 'mit vollem Nachlass', voll, '']], .02).map(({ n, v, art }) => { const w = werteVertrag(s, v); return [n.join(', '), preis(v), w.an ? 'ja' : 'nein', w.an ? vz(w.D) : geld(0), art]; });
    return { kopf, wahl: `Du verlangst mindestens ${preis(e.L)}, im Umschlag stehen ${preis(pU)}. ${e.an ? 'Der Vertrag gilt.' : 'Es gibt keinen Vertrag.'} ${grund}`, satz: `Der Markt zahlt im neuen Jahr ${preis(p2)} je Helm. ${e.an ? `Mit dem Vertrag nimmst du für ${tsd(Q)} ${mz} ${geld(Math.abs(d))} ${d > 0 ? 'mehr' : 'weniger'} ein als dort.` : d > 0 ? `Mit dem Vertrag hättest du ${geld(d)} mehr eingenommen.` : `Mit dem Vertrag hättest du ${geld(-d)} weniger eingenommen.`}`,
      titel: 'Welcher Mindestpreis führt wohin?', spalten: ['', 'Mindestpreis', 'Vertrag', 'gegenüber Markt'], zeilen, rechnung: `Mit $w=${tz(w2)}$: $${s.N.formel}=${m.A.formel}$<br>${s.N.E ? `Zusammengefasst: $${tz(s.N.E - m.A.E)}e^{-${tz(s.N.k)}x}=${tz(m.A.c - s.N.c)}$, also` : 'Lösung mit $x>0$:'} $x_G\\approx ${tz(m.xG, 2)}$<br>$p_G=p_N(${tz(m.xG, 2)})\\approx ${tz(p2, 2)}$` };
  }
  return { MODELLE, FAELLE, LEUTE, ziehe, partie, fragen, rueckmeldung, werteEinkauf, werteVertrag, praemie, boerse, ansage, berichtEinkauf, berichtVertrag, angebotTex, tsd, preis, geld, vz };
})();
if (typeof module !== 'undefined') module.exports = Rohstoffpoker;
