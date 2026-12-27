'use strict';
/* Die letzte Auflage, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js, ../../velotec-gemeinsam/kosten.js und ../zyklus.js.
   Eine Funktion für beide Teile: Teil 1 zeigt nur den Graphen von a, Teil 2 die Terme von a und einer Stammfunktion A. Jeder Anhänger braucht eine Kupplung. */
const Auflage = (() => {
  const { EPS, NB, zufall, zahl, eur, tz, ganz, KLEIN, GROSS } = Kern, { MODELLE: M, Zyklus, loese } = Fabrik;
  const N = n => zahl(n, 0), je = n => N(n) + NB + 'Stück pro Monat', zt = t => zahl(t, ganz(+t.toFixed(6)) ? 0 : 1), nach = t => `nach ${zt(t)}${NB}${Math.abs(t - 1) < EPS ? 'Monat' : 'Monaten'}`, gross = t => t[0].toUpperCase() + t.slice(1);
  const raum = (p, q) => p ? `in der Zeit von ${p} bis ${q}${NB}Monaten nach dem Verkaufsstart` : `in den ersten ${q}${NB}Monaten`, kurzRaum = (p, q) => p ? `Von Monat ${p} bis ${q}` : `In den ersten ${q}${NB}Monaten`, kp = n => N(n) + NB + (n === 1 ? 'Kupplung' : 'Kupplungen');
  /* st: Schritt der Koeffizienten, hoch: Bereich des höchsten Absatzes, rund: Schritt für runde Vorgaben, preis: Kosten einer Kupplung, gewinn: entgangener Gewinn je Anhänger ohne Kupplung, beides in € */
  const BEREICH = {
    falter: { st: 25, hoch: [3000, 9000], rund: 100, preis: [8, 20, 1], gewinn: [30, 70, 5] },
    pinguin: { st: 5, hoch: [600, 1800], rund: 20, preis: [25, 60, 5], gewinn: [80, 200, 10] },
    koenig: { st: 1, hoch: [90, 300], rund: 5, preis: [60, 150, 10], gewinn: [300, 700, 50] },
  }, MODELLE = M.map(m => ({ ...m, ...BEREICH[m.key] }));

  /* lieferung: Die erste Bestellung gilt ab dem Verkaufsstart (start) oder erst später (spaeter), weil am Anfang noch alte Kupplungen da sind.
     schluss: Verkauft wird, bis der Absatz 0 ist (markt), bis vorher ein neues Modell kommt (neu), oder der Vorrat genügt schon (reicht, mit beiden Enden) */
  const FAELLE = { lieferung: ['start', 'spaeter'], schluss: ['markt', 'neu', 'reicht'] };
  const LEUTE = { werk: 'Werkleiter', vertrieb: 'Vertriebsleiterin', logistik: 'Logistikchefin', controller: 'Controller', zulieferer: 'Zulieferer' };

  /* ---------- Entscheidung 1: Kupplungen für [t1, t2], am Graphen geschätzt ---------- */
  function werteLiefer(s, v) {
    const ab = Math.abs(v - s.bed1) / s.bed1;
    return { v, ab, diff: v - s.n1, stufe: ab <= .05 + EPS ? 'gut' : ab <= .12 + EPS ? 'brauchbar' : 'daneben' };
  }
  /* ---------- Entscheidung 2: Schlussauflage. n2 Anhänger werden ab tA noch verkauft, R Kupplungen liegen im Lager ---------- */
  function werteAuflage(s, v) {
    const da = s.R + v, fehlt = Math.max(0, s.n2 - da), uebrig = Math.max(0, da - s.n2), extra = Math.min(v, uebrig), ab = Math.abs(v - s.best);
    const e = { v, fehlt, uebrig, extra, schaden: fehlt * s.gewinn + extra * s.preis };   /* der Vorrat ist schon bezahlt, Schaden macht nur, was zu viel nachbestellt wurde */
    if (s.schluss === 'reicht') return { ...e, stufe: v === 0 ? 'gut' : 'daneben' };
    return { ...e, stufe: ab <= Math.max(2, .005 * s.n2) + EPS ? 'gut' : ab <= Math.max(3, .03 * s.n2) + EPS ? 'brauchbar' : 'daneben' };
  }

  /* Absatzfunktion mit Marktaustritt: a(t) = (u t^2 + v t + w) e^(-ct) mit u < 0. S: Stammfunktion in derselben Form. null, wenn sie nicht passt */
  function kurve(z, m) {
    const c = z.einer([.1, .1, .2, .25]), u = -m.st * z.aus(1, 40), T = 14 + 9 * z.r(), b = .3 + 3 * z.r(), k = x => m.st * Math.round(x / m.st);
    const f = new Zyklus(u, k(-u * (T - b)), k(-u * T * b), c, 0);   /* ungefähr -u (T - t)(t + b) */
    const tN = loese(0, ...f.k0).pop(), n1 = loese(0, ...f.k1); if (!(tN >= 14 && tN <= 23) || n1.length < 2) return null;
    const tH = n1[0], hoch = f.a(tH); if (tH < 2.8 || tH > 8 || hoch < m.hoch[0] || hoch > m.hoch[1] || f.a(0) > .6 * hoch || f.a(0) < .08 * hoch || tN - tH < 9) return null;
    if (Math.abs(tN - Math.round(tN)) < .06) return null;   /* das Ende lässt sich nicht erraten */
    const r = x => +x.toFixed(8), p = r(-u / c), q = r((2 * p - f.v) / c), S = new Zyklus(p, q, r((q - f.w) / c), c, 0);
    return Object.assign(f, { tH, spitze: hoch, tN, S });
  }
  const summe = (f, p, q) => f.S.a(q) - f.S.a(p), stufe10 = v => { const p = 10 ** Math.floor(Math.log10(v)), m = v / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };

  function ziehe(key, lieferung, schluss, seed) {
    const modell = MODELLE.find(m => m.key === key), z = zufall(seed), zw = (lo, hi) => lo + (hi - lo) * z.r(), rund = v => Math.round(v / modell.rund) * modell.rund, krumm = v => Math.abs(v - Math.round(v)) > .03;
    for (let i = 0; i < 400000; i++) {
      const f = kurve(z, modell); if (!f) continue;
      const { spitze: hoch, tH, tN } = f, sx = 2, sy = stufe10(1.1 * hoch / 6), xM = 2 * Math.ceil((tN + .3) / 2);
      /* Entscheidung 1 */
      const t1 = lieferung === 'start' ? 0 : z.einer([2, 4]), t2 = t1 + z.einer(lieferung === 'start' ? [6, 8] : [4, 6]), bed1 = summe(f, t1, t2), n1 = Math.ceil(bed1);
      /* Entscheidung 2 */
      const ende = schluss === 'reicht' ? z.einer(['markt', 'neu']) : schluss, tA = z.aus(Math.max(t2, Math.ceil(tH + 1)), Math.floor(tN - 5)); if (tA > tN - 5 || tA < t2) continue;
      const tE = ende === 'markt' ? tN : z.aus(tA + 3, Math.floor(tN - 2)); if (tE > tN) continue;
      const bed2 = summe(f, tA, tE), voll = summe(f, tA, tN), n2 = Math.ceil(bed2); if (!krumm(bed2) || !krumm(bed1) || n2 < 60 || ende === 'neu' && voll < 1.12 * bed2) continue;
      const R = rund(schluss === 'reicht' ? zw(1.03, ende === 'neu' ? Math.min(1.3, .97 * voll / bed2) : 1.3) * n2 : zw(.12, .5) * n2); if (schluss === 'reicht' ? R < n2 + 1 || ende === 'neu' && R > .98 * voll : R < .08 * n2 || R > .6 * n2) continue;
      const preis = z.aus(...modell.preis), gewinn = z.aus(...modell.gewinn), best = Math.max(0, n2 - R);
      const s = { modell, lieferung, schluss, seed, f, sx, sy, xM, t1, t2, bed1, n1, ende, tA, tE, bed2, voll, n2, R, preis, gewinn, best };
      /* Fragen: Ablesen, Rechteck unter oder über dem Graphen, Zeitpunkt im Rückgang, Gesamtabsatz, Durchschnitt */
      const t0 = z.aus(1, Math.floor(tN - 3)), unten = z.einer([true, false]), p0 = unten ? z.aus(1, 4) : 0, q0 = unten ? p0 + z.aus(3, 6) : z.aus(2, Math.floor(tH)), rand = unten ? Math.min(f.a(p0), f.a(q0)) : f.a(q0), m0 = (unten ? Math.floor : Math.ceil)(rand / sy) * sy;
      if (Math.abs(rand - m0) < .12 * sy || m0 < 2 * sy || q0 > tN - 2 || p0 === t1 && q0 === t2) continue;
      const S = rund(zw(.25, .75) * hoch), n = z.aus(3, tA), p = z.aus(1, 4), q = p + z.aus(4, 7); if (n === t2 || q > tA || p === t1 && q === t2 || p === p0 && q === q0 || t0 === n) continue;
      let lo = tH, hi = tN; for (let k = 0; k < 60; k++) { const h = (lo + hi) / 2; if (f.a(h) > S) lo = h; else hi = h; } const tS = lo; if (tS - tH < 1.2 || tN - tS < 1.2 || Math.abs(tS - tA) < .3 || Math.abs(tS - tE) < .3) continue;
      const g1 = summe(f, 0, n), g2 = summe(f, p, q); if (!krumm(g1) || !krumm(g2 / (q - p))) continue;
      Object.assign(s, { t0, unten, p0, q0, m0, S, tS, n, p, q, g1, g2, wahl: z.aus(0, 1) });
      /* naheliegende falsche Werte bringen keine Punkte */
      const L = t2 - t1, nah = (x, soll, tol) => Math.abs(x - soll) <= tol, schnitt = g2 / (q - p);
      if ([hoch * L, f.a(t1) * L, f.a(t2) * L, summe(f, 0, t2), f.a(t2), hoch, n1 / 2, 2 * n1, L * sy].some((x, k) => !(k === 3 && !t1) && werteLiefer(s, x).stufe !== 'daneben')) continue;
      const falsch = [n2, bed2, voll, f.S.a(tE), f.a(tA) * (tE - tA), f.a(tE), f.a(tA), summe(f, 0, tE), R, voll + R].map(Math.ceil).filter(v => v > 0); if (ende === 'neu') falsch.push(Math.ceil(voll) - R); if (schluss !== 'reicht') falsch.push(0);
      if (falsch.some(v => v >= 0 && werteAuflage(s, v).stufe !== 'daneben')) continue;
      if ([f.a(p), f.a(q), (f.a(p) + f.a(q)) / 2, g2 / q, hoch].some(x => nah(x, schnitt, .015 * schnitt)) || [f.S.a(n), f.a(n), f.a(n) * n].some(x => nah(x, g1, .015 * g1))) continue;
      return s;
    }
    throw new Error('Kein Zahlensatz: ' + [key, lieferung, schluss, seed]);
  }
  const partie = (key, seed, wunsch, letzte) => { const v = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, v.lieferung, v.schluss, seed); };

  /* ---------- Acht Fragen: drei zum Graphen von a, fünf zu den Termen (zwei: true) ---------- */
  function fragen(s) {
    const { f, sx, sy, t0, unten, p0, q0, m0, S, tS, n, p, q, g1, g2, modell: { name, mz, st }, preis } = s, F = [], klein = st < 3, dauer = q0 - p0;
    const X = (wert, na) => ({ wert, name: na, art: 'x' }), T = (wert, na) => ({ wert, name: na, art: 't' });
    const bek = [X(f.a(0), 'der Absatz beim Verkaufsstart'), X(f.spitze, 'der höchste Absatz'), X(sy, 'nur die Höhe eines Kästchens'), X(m0, 'der Absatz in einem einzigen Monat')];
    const bek2 = [T(f.tH, 'der Zeitpunkt des höchsten Absatzes'), T(f.tN, 'der Zeitpunkt, zu dem niemand mehr kauft'), X(f.a(n), 'der Absatz pro Monat zu diesem Zeitpunkt, nicht die Summe'), X(f.S.a(n), 'nur der Wert der Stammfunktion an der oberen Grenze'), X(f.S.a(0), 'der Wert der Stammfunktion bei $t=0$'), X(f.w, 'der Absatz beim Verkaufsstart'),
      X(g1, 'die Zahl der verkauften Anhänger aus einer anderen Frage'), X(g2, 'der Gesamtabsatz in diesem Zeitraum'), X(g2 / q, 'der Gesamtabsatz, geteilt durch die falsche Zahl an Monaten'), X((f.a(p) + f.a(q)) / 2, 'nur der Mittelwert aus Anfang und Ende'), X(f.a(p), 'der Absatz am Anfang des Zeitraums'), X(f.a(q), 'der Absatz am Ende des Zeitraums')];
    const neu = (id, einheit, o) => { const zwei = F.length > 2; F.push({ id, zwei, wert: KLEIN, einheit, bekannt: (zwei ? bek2 : bek).filter(b => b.art === (einheit === 'Monate' ? 't' : 'x')), ...o }); };
    const wo = (t, g = f) => tz(g.a(t), klein ? 2 : 1), minus = t => (f.S.a(t) < 0 ? `(${wo(t, f.S)})` : wo(t, f.S)), gerundet = 'Auf ganze Stück gerundet genügt.', grob = Math.round(f.a(t0) / (sy / 10)) * sy / 10;

    /* ----- Teil 1 ----- */
    neu('ablesen', 'Stück pro Monat', { wer: 'vertrieb', soll: f.a(t0), tol: .06 * f.spitze, hinweis: 'So genau, wie es das Diagramm zulässt.', frage: `Nur damit ich das Diagramm richtig lese: Wie viele ${mz} pro Monat verkaufen wir ${nach(t0)}?`,
      tipp: 'Sie fragt nach dem Absatz zu diesem Zeitpunkt. Lies die Höhe des Graphen ab.', weg: `Am Graphen liest man $a(${t0})\\approx ${tz(grob)}$ ab.`, merke: `${gross(nach(t0))}: etwa ${je(grob)}` });
    neu('kaestchen', 'Stück', { wer: 'controller', soll: sx * sy, tol: 0, frage: 'Ich zähle bei solchen Bildern gern Kästchen. Wie viele verkaufte Anhänger stecken in einem einzigen Kästchen des Gitters?',
      tipp: 'Er fragt nach dem Absatz, den ein Kästchen darstellt. Wie viele Monate ist es breit, wie viele Stück pro Monat ist es hoch?', weg: `Breite mal Höhe: $${sx}\\cdot ${tz(sy)}=${tz(sx * sy)}$. Das sind Monate mal Stück pro Monat, also Stück.`, merke: `Ein Kästchen: ${N(sx * sy)} Stück` });
    neu(unten ? 'mindestens' : 'hoechstens', 'Stück', { wer: 'logistik', soll: dauer * m0, tol: 0, frage: `${gross(raum(p0, q0))} liegt der Absatz laut Diagramm immer ${unten ? 'über' : 'unter'} ${je(m0)}. Wie viele Anhänger muss ich dann ${unten ? 'auf jeden Fall' : 'höchstens'} verladen?`,
      tipp: `Sie sucht eine ${unten ? 'Untergrenze' : 'Obergrenze'} für den Gesamtabsatz. Welches Rechteck ${unten ? 'liegt dort ganz unter dem Graphen' : 'überdeckt dort die ganze Fläche'}?`, weg: `Rechteck mit der Breite $${p0 ? `${q0}-${p0}=${dauer}` : dauer}$ und der Höhe $${tz(m0)}$: $${dauer}\\cdot ${tz(m0)}=${tz(dauer * m0)}$. Der Gesamtabsatz ist ${unten ? 'größer' : 'kleiner'}.`, merke: `${kurzRaum(p0, q0)}: ${unten ? 'mehr' : 'weniger'} als ${N(dauer * m0)} Stück` });

    /* ----- Teil 2 ----- */
    const e1 = s.wahl ? t0 : 0, terme = `(${Velotec.poly([[f.u, `\\cdot ${e1}^2`], [f.v, `\\cdot ${e1}`], [f.w, '']])})\\cdot e^{-${tz(f.c)}\\cdot ${e1}}`;
    neu(e1 ? 'einsetzen' : 'beginn', 'Stück pro Monat', { wer: 'controller', soll: f.a(e1), tol: klein ? .6 : 1, hinweis: gerundet, frage: e1 ? `Endlich Terme! Zum Warmwerden: Wie viele ${mz} pro Monat sind es ${nach(e1)} genau?` : `Endlich Terme! Zum Warmwerden: Wie viele ${mz} pro Monat waren es gleich beim Verkaufsstart?`,
      tipp: `Er fragt nach dem Absatz zu einem Zeitpunkt, nicht nach einer Summe. Setz $t=${e1}$ in $a$ ein.`, weg: e1 ? `$a(${e1})=${terme}\\approx ${wo(e1)}$` : `$a(0)=${tz(f.w)}\\cdot e^0=${tz(f.w)}$`, merke: `${e1 ? gross(nach(e1)) : 'Beim Verkaufsstart'}: ${je(f.a(e1))}` });
    neu('schicht', 'Monate', { wer: 'werk', soll: tS, tol: .4, hinweis: 'Ablesen genügt, eine Nachkommastelle reicht.', frage: `Unter ${je(S)} lohnt sich die zweite Schicht nicht mehr. Zu welchem Zeitpunkt nach der Spitze sinkt der Absatz auf diesen Wert?`,
      tipp: 'Der Absatz ist vorgegeben, also ein $y$-Wert. Such ihn im Diagramm auf dem fallenden Teil.', weg: `Der Graph von $a$ hat die Höhe $${tz(S)}$ nach dem Hochpunkt bei $t\\approx ${tz(tS, 1)}$.`, merke: `Nur noch ${je(S)} ${nach(tS)}` });
    neu('gesamt', 'Stück', { wert: GROSS, wer: 'vertrieb', soll: g1, tol: Math.max(1, .002 * g1), hinweis: gerundet, frage: `Für die Messe hätte ich gern eine große Zahl: Wie viele ${mz} verkaufen wir ${raum(0, n)} insgesamt?`,
      tipp: 'Sie sucht den Gesamtabsatz, also ein Integral über $a$. Die Stammfunktion $A$ steht in den Unterlagen. Vorsicht: $A(0)$ ist nicht 0.', weg: `$\\int_0^{${n}} a(t)\\,dt=A(${n})-A(0)\\approx ${wo(n, f.S)}-${minus(0)}\\approx ${tz(g1, 0)}$`, merke: `${kurzRaum(0, n)}: insgesamt ${N(g1)} Stück` });
    neu('kosten', '€', { wer: 'controller', soll: Math.round(g1) * preis, tol: Math.max(2 * preis, .003 * g1 * preis), hinweis: 'Rechne mit ganzen Anhängern.', bekannt: [...bek2.filter(b => b.art === 'x'), X(f.a(n) * preis, 'der Betrag für einen einzigen Monat')], frage: `Jeder dieser Anhänger braucht eine Kupplung, und die kostet uns ${eur(preis)}. Wie viel Geld geben wir ${raum(0, n)} für Kupplungen aus?`,
      tipp: 'Er sucht die Gesamtkosten der Kupplungen. Den Gesamtabsatz in dieser Zeit hast du schon.', weg: `$${tz(Math.round(g1))}\\cdot ${preis}=${tz(Math.round(g1) * preis)}$`, merke: `Kupplungen für ${N(g1)} Stück: ${eur(Math.round(g1) * preis, 0)}` });
    neu('schnitt', 'Stück pro Monat', { wert: GROSS, wer: 'logistik', soll: g2 / (q - p), tol: Math.max(klein ? .6 : 1, .003 * g2 / (q - p)), hinweis: gerundet, frage: `Mit der Spedition mache ich einen festen Preis aus. Wie viele Anhänger pro Monat sind es ${raum(p, q)} im Durchschnitt?`,
      tipp: 'Sie sucht den durchschnittlichen Absatz: erst der Gesamtabsatz in diesem Zeitraum, dann geteilt durch die Zahl der Monate.', weg: `$\\int_{${p}}^{${q}} a(t)\\,dt=A(${q})-A(${p})\\approx ${wo(q, f.S)}-${minus(p)}\\approx ${tz(g2, 0)}$. Der Zeitraum dauert $${q}-${p}=${q - p}$ Monate: $\\frac{${tz(g2, 0)}}{${q - p}}\\approx ${tz(g2 / (q - p), klein ? 1 : 0)}$`, merke: `Von Monat ${p} bis ${q} im Schnitt ${N(g2 / (q - p))} pro Monat` });
    return F;
  }
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: x => zahl(x), nah: (q, x, b) => q.einheit === 'Monate' ? .25 : Math.max(.6, Math.abs(b) * (q.zwei ? .002 : q.tol ? .02 : 0)),
    knapp: (q, x) => !q.tol ? '' : Math.abs(x - q.soll) <= (q.einheit === 'Monate' ? 1.1 : Math.abs(q.soll) * .02 + 1.6 * q.tol) ? q.zwei && q.id !== 'schicht' ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : 'Das ist knapp daneben. Lies noch einmal genau ab.' : '' });

  /* ---------- Neue Lagen: [wer, Meldung] ---------- */
  const terme = s => ['controller', `Der ${s.modell.name} verkauft sich genau so, wie das Diagramm es vorhergesagt hat. Ich habe jetzt auch den Funktionsterm dazu, und eine Stammfunktion gleich mit. Damit müssen wir nicht mehr schätzen.`];
  const abschied = s => ['zulieferer', `Vierzig Jahre Kupplungen sind genug, ich gehe in Rente und sperre die Gießerei zu. Bis ${s.tA}${NB}Monate nach eurem Verkaufsstart liefere ich wie gewohnt. Danach bekommt ihr noch eine letzte Auflage, und dann ist Schluss. Eine andere Kupplung passt nicht an den ${s.modell.name}.`];
  const bisWann = s => `Wir verkaufen den ${s.modell.name}, bis ${s.ende === 'markt' ? 'ihn niemand mehr haben will' : `${nach(s.tE)} ein neues Modell kommt`}.`;

  /* ---------- Berichte ---------- */
  function berichtLiefer(s, e) {
    const { f, t1, t2, sx, sy, n1, bed1, modell: { mz } } = s, L = t2 - t1, proz = zahl(100 * e.ab, e.ab < .1 ? 1 : 0) + NB + '%', nah = x => Math.abs(e.v / x - 1) < .03;
    const kopf = e.stufe === 'gut' ? 'Gutes Augenmaß.' : e.stufe === 'brauchbar' ? 'Die Richtung stimmt.' : e.diff < 0 ? 'Die Kupplungen gingen aus.' : 'Das Lager quillt über.';
    const grund = e.stufe !== 'daneben' ? `Du liegst ${proz === '0,0' + NB + '%' ? 'praktisch genau richtig' : proz + ' daneben'}.` : t1 && nah(summe(f, 0, t2)) ? `Du hast ab dem Verkaufsstart gerechnet. Die Lieferung wird aber erst ${nach(t1)} gebraucht.` : nah(f.spitze * L) ? 'So viele wären es, wenn der Absatz die ganze Zeit an der Spitze läge.' : nah(f.a(t2)) || nah(f.spitze) ? 'So viele braucht ihr in einem einzigen Monat. Gesucht war die Summe über den ganzen Zeitraum.'
      : nah(f.a(t2) * L) ? 'So viele wären es, wenn der Absatz die ganze Zeit so hoch läge wie am Ende.' : `Du liegst ${proz} daneben.`;
    const ein = (n, v, art) => [n, N(v), v === n1 ? '0' : Kern.pkt(v - n1), art], zeilen = [ein('deine Bestellung', e.v, 'deine'), ...(e.v === n1 ? [] : [ein('genau gebraucht', n1, 'sgut')]), ein('immer so viele wie am Ende', Math.round(f.a(t2) * L), ''), ein('immer so viele wie an der Spitze', Math.round(f.spitze * L), '')].sort((a, b) => Kern.parse(a[1]) - Kern.parse(b[1]));
    return { kopf, wahl: `Du hast ${kp(e.v)} bestellt. ${grund}`, satz: `Verkauft wurden ${N(n1)} ${mz}. ${e.diff < 0 ? `${N(-e.diff)} davon konnten erst später ausgeliefert werden, weil die Kupplung fehlte.` : e.diff > 0 ? `${kp(e.diff)} ${e.diff === 1 ? 'blieb' : 'blieben'} übrig, die braucht ihr später auf.` : 'Es blieb nichts übrig, und nichts fehlte.'}`,
      titel: 'Der Gesamtabsatz als Fläche', spalten: ['', 'Kupplungen', 'Abweichung'], zeilen, rechnung: `Gesucht ist die Fläche zwischen dem Graphen und der $t$-Achse über $[${t1};${t2}]$. Das sind etwa $${tz(bed1 / (sx * sy), 1)}$ Kästchen zu je $${sx}\\cdot ${tz(sy)}=${tz(sx * sy)}$ Stück, genau $\\int_{${t1}}^{${t2}} a(t)\\,dt\\approx ${tz(bed1, 0)}$.` };
  }
  function berichtAuflage(s, e) {
    const { f, tA, tE, tN = f.tN, ende, R, n2, best, bed2, voll, preis, gewinn, modell: { name, mz, st } } = s, reicht = s.schluss === 'reicht', E = x => eur(Math.round(x), 0), nahe = x => Math.abs(e.v - x) <= .01 * n2 + 1, zuLang = Math.max(0, Math.ceil(voll) - R);
    const kopf = e.stufe === 'gut' ? reicht ? 'Gut, dass du nichts bestellt hast.' : e.v === best ? 'Auf die Kupplung genau.' : 'So gut wie perfekt.' : reicht ? 'Diese Auflage war unnötig.' : e.stufe === 'brauchbar' ? 'Knapp daneben.' : e.v === 0 ? 'Ohne Kupplung kein Anhänger.' : e.fehlt ? 'Zu früh war Schluss.' : 'Ein Lager voller Schrott.';
    const grund = e.stufe === 'gut' ? reicht ? `Der Vorrat genügt für alle ${mz}, die noch verkauft werden.` : 'Bedarf berechnet, Vorrat abgezogen.' : reicht ? ende === 'neu' && nahe(zuLang) ? `Du hast gerechnet, bis niemand mehr kauft. Das neue Modell kommt aber schon ${nach(tE)}.` : 'Der Vorrat im Lager hätte genügt.'
      : nahe(n2) ? `So viele ${mz} werden noch verkauft. Im Lager lagen aber schon ${kp(R)}.` : ende === 'neu' && (nahe(zuLang) || nahe(voll)) ? `Du hast gerechnet, bis niemand mehr kauft. Das neue Modell kommt aber schon ${nach(tE)}.` : e.fehlt ? `Es fehlen ${kp(e.fehlt)}.` : `Übrig bleiben ${kp(e.uebrig)}.`;
    const W = [['deine Wahl', e.v, 'deine'], ['keine Auflage', 0, ''], ['am besten', best, 'sgut'], ['Vorrat vergessen', n2, ''], ...(ende === 'neu' ? [['bis niemand mehr kauft', zuLang, '']] : [])], T = [];
    W.forEach(([n, v, art]) => { const r = T.find(x => x.v === v); if (!r) T.push({ n: [n], v, art }); else r.n.push(n); });
    const zeilen = T.sort((a, b) => a.v - b.v).map(({ n, v, art }) => { const w = werteAuflage(s, v); return [n.join(', '), N(v), N(w.fehlt), N(w.extra), E(w.schaden), art]; });
    const satz = `${ende === 'markt' ? 'Bis niemand mehr kauft' : 'Bis das neue Modell kommt'}, ${n2 === 1 ? 'wird' : 'werden'} noch ${N(n2)} ${mz} verlangt. ${e.fehlt ? `Für ${N(e.fehlt)} fehlt die Kupplung, das kostet ${E(e.fehlt * gewinn)} Gewinn.` : e.extra ? `${kp(e.extra)} aus der letzten Auflage ${e.extra === 1 ? 'landet' : 'landen'} im Schrott, das kostet ${E(e.extra * preis)}.` : reicht ? `Die übrigen ${kp(e.uebrig)} waren schon bezahlt.` : 'Jeder bekommt seinen Anhänger, und nichts bleibt übrig.'}`;
    const o = ende === 'markt' ? tz(tN, 2) : tE, rechnung = `${ende === 'markt' ? `Der Verkauf endet, wo $a(t)=0$ ist: $${f.klammer(f.k0)}=0$, also $t\\approx ${tz(tN, 2)}$ (die andere Lösung ist negativ).<br>` : ''}Bedarf: $\\int_{${tA}}^{${o}} a(t)\\,dt=A(${o})-A(${tA})\\approx ${tz(bed2, st < 3 ? 2 : 1)}$, aufgerundet $${tz(n2)}$. ${reicht ? `Im Lager liegen $${tz(R)}$, das genügt.` : `Davon liegen $${tz(R)}$ im Lager: $${tz(n2)}-${tz(R)}=${tz(best)}$.`}`;
    return { kopf, wahl: `${e.v ? `Du hast eine letzte Auflage von ${kp(e.v)} bestellt.` : 'Du hast keine letzte Auflage bestellt.'} ${grund}`, satz, titel: 'Was wäre herausgekommen?', spalten: ['', 'bestellt', 'fehlen', 'zu viel', 'Schaden'], zeilen, rechnung };
  }
  return { MODELLE, FAELLE, LEUTE, ziehe, partie, fragen, rueckmeldung, werteLiefer, werteAuflage, terme, abschied, bisWann, berichtLiefer, berichtAuflage, summe, je, nach, kp, raum };
})();
if (typeof module !== 'undefined') module.exports = Auflage;
