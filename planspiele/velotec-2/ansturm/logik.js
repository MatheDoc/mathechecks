'use strict';
/* Der Hype, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js, ../../velotec-gemeinsam/kosten.js und ../zyklus.js.
   Teil 1: Vom Absatz ist nur der Graph von a' bekannt (Funktion s.f). Teil 2: neue Prognose mit Termen (Funktion s.g). */
const Ansturm = (() => {
  const { EPS, NB, zufall, zahl, eur, tz, ganz, KLEIN, GROSS } = Kern, { MODELLE: M, Zyklus, loese } = Fabrik;
  const N = n => zahl(n, 0), je = n => N(n) + NB + 'Stück pro Monat', mon = (t, n = 1) => zahl(t, ganz(+t.toFixed(6)) ? 0 : n) + NB + (Math.abs(t - 1) < EPS ? 'Monat' : 'Monate'), nach = t => `nach ${zahl(t, ganz(+t.toFixed(6)) ? 0 : 1)}${NB}${Math.abs(t - 1) < EPS ? 'Monat' : 'Monaten'}`;
  /* st: Schritt der Koeffizienten, hoch: Bereich des höchsten Absatzes, rund: Schritt für runde Vorgaben, rate: Kosten je Stück pro Monat an Kapazität */
  const BEREICH = {
    falter: { st: 100, hoch: [3000, 9000], rund: 100, rate: [40, 120, 5] },
    pinguin: { st: 20, hoch: [600, 1800], rund: 20, rate: [150, 500, 10] },
    koenig: { st: 2, hoch: [90, 300], rund: 5, rate: [1000, 3000, 50] },
  }, MODELLE = M.map(m => ({ ...m, ...BEREICH[m.key] }));

  /* start: Der Absatz steigt sofort (sauber) oder sinkt erst (delle), dann hat a' zwei Nullstellen.
     programm: Es beginnt vor dem höchsten Absatz (spitze), danach (rand), oder die heutige Linie genügt schon, obwohl sie für die Spitze zu klein wäre (reicht) */
  const FAELLE = { start: ['sauber', 'delle'], programm: ['spitze', 'rand', 'reicht'] };
  const LEUTE = { werk: 'Werkleiter', vertrieb: 'Vertriebsleiterin', logistik: 'Logistikchefin', trend: 'Trendforscherin', controller: 'Controller', kundin: 'Großkundin' };

  /* ---------- Entscheidung 1: Zeitpunkt der Sonderschicht ---------- */
  function werteSchicht(s, v) {
    const ab = Math.abs(v - s.f.tH), a = s.f.a(v);
    return { v, a, anteil: a / s.f.a(s.f.tH), stufe: ab <= .3 + EPS ? 'gut' : ab <= 1 + EPS ? 'brauchbar' : 'daneben' };
  }
  /* ---------- Entscheidung 2: Kapazität. Die Prämie B kommt, wenn sie ab dem Programmstart tP in jedem Monat reicht ---------- */
  function werteLinie(s, x) {
    const v = x === 0 ? s.K0 : x, ok = v >= s.noetig - 1e-7, kosten = s.rate * (v - s.K0), G = (ok ? s.B : 0) - kosten, e = { v, ok, kosten, G, zuviel: v - s.best };
    if (v === s.best) return { ...e, stufe: 'gut' };
    if (s.programm === 'reicht') return { ...e, stufe: 'daneben' };
    const knapp = !ok && s.noetig - v <= .02 * s.noetig;
    return { ...e, knapp, stufe: ok && v - s.best <= Math.max(1, .005 * s.best) ? 'gut' : knapp || (ok && G >= .5 * (s.B - s.rate * (s.best - s.K0))) ? 'brauchbar' : 'daneben' };
  }

  /* Eine Funktion mit allen Kennzahlen: tH höchster Absatz, tT tiefster (nur bei delle, sonst null), tW1 stärkster Anstieg, tW2 stärkster Rückgang. null, wenn sie nicht passt */
  function kurve(z, m, delle) {
    const c = z.einer([.2, .25, .3, .4, .5]), k = (lo, hi) => m.st * z.aus(lo, hi), f = new Zyklus(k(1, 40), delle ? k(-60, 20) : k(1, 60), k(1, 40), c, k(2, 30));
    if (delle !== f.k1[2] < 0) return null;
    const n1 = loese(0, ...f.k1), n2 = loese(0, ...f.k2); if (n1.length < 2 || n2.length < 2) return null;
    const tH = n1[1], tT = delle ? n1[0] : null, [tW1, tW2] = n2, hoch = f.a(tH), mehr = f.a1(tW1);
    if (tH < 5 || tH > 10 || hoch < m.hoch[0] || hoch > m.hoch[1] || tW1 < 1.2 || tW2 - tH < 2 || tW2 > 15 || tH - tW1 < 2) return null;
    if (hoch < 1.8 * f.a(0) || f.d > .45 * hoch || Math.abs(f.a(0) - f.d) < .08 * hoch) return null;
    if (delle ? tT < .9 || tW1 - tT < 1 || -f.a1(0) < .3 * mehr || -f.a1(0) > 3 * mehr || f.a(tT) < .04 * hoch : mehr < 1.25 * f.a1(0) || f.a1(0) < .08 * mehr) return null;   /* a' beginnt weder bei 0 noch schon am größten */
    /* der höchste Absatz lässt sich nicht erraten: weder eine ganze Zahl für t noch für die Stückzahl */
    if (Math.abs(tH - Math.round(tH)) < .06 || Math.abs(hoch - Math.round(hoch)) < .03) return null;
    return Object.assign(f, { tH, tT, tW1, tW2 });
  }
  /* Stelle in [a, b], an der h den Wert y annimmt; h ist dort monoton */
  function stelle(h, y, a, b) { const auf = h(b) > h(a); for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (h(m) < y === auf) a = m; else b = m; } return (a + b) / 2; }

  function ziehe(key, start, programm, seed) {
    const modell = MODELLE.find(m => m.key === key), z = zufall(seed), zw = (lo, hi) => lo + (hi - lo) * z.r(), rund = (v, r = modell.rund) => Math.round(v / r) * r, fern = (t, L, d) => L.every(x => x == null || Math.abs(t - x) >= d);
    const zieh = delle => { for (let i = 0; i < 400000; i++) { const f = kurve(z, modell, delle); if (f) return f; } throw new Error('Keine Funktion: ' + [key, delle, seed]); };
    for (let i = 0; i < 4000; i++) {
      const f = zieh(start === 'delle');
      /* Teil 1: Zuwachs nach t0 Monaten, letzter Zeitpunkt mit dem Zuwachs y1 */
      const mehr = f.a1(f.tW1), t0 = z.aus(1, Math.floor(f.tH)), h0 = f.a1(t0), y1 = rund(zw(.35, .8) * mehr); if (h0 < .2 * mehr || y1 < .3 * mehr || y1 > .85 * mehr || Math.abs(h0 - y1) < .1 * mehr || Math.abs(t0 - f.tW1) < .3) continue;
      const t1 = stelle(x => f.a1(x), y1, f.tW1, f.tH); if (f.tH - t1 < 1.2 || !fern(t1, [f.tW1, t0], .6)) continue;
      /* Teil 2: andere Funktion, deutlich anderer Zeitpunkt des höchsten Absatzes */
      const g = zieh(false), hoch = g.a(g.tH); if (Math.abs(g.tH - f.tH) < .8 || Math.abs(hoch / f.a(f.tH) - 1) < .08) continue;
      const tP = programm === 'spitze' ? z.aus(2, Math.floor(g.tH - 1.5)) : z.aus(Math.ceil(g.tH + 1.5), 14), rand = g.a(tP); if (rand > .88 * hoch || rand < .5 * hoch || Math.abs(rand - Math.round(rand)) < .03) continue;
      const noetig = programm === 'spitze' ? hoch : rand, auf = Math.ceil(noetig), K0 = rund(programm === 'spitze' ? zw(.5, .9) * hoch : programm === 'rand' ? zw(.6, .92) * rand : zw(1.03, .93 * hoch / rand) * rand);
      if (programm === 'reicht' ? K0 < auf + 1 || K0 > .95 * hoch : K0 > .93 * noetig) continue;
      const rate = z.aus(...modell.rate), best = programm === 'reicht' ? K0 : auf, kosten = rate * (best - K0), kSpitze = rate * (Math.ceil(hoch) - K0);
      const B = programm === 'spitze' ? rund(kosten * zw(1.6, 2.6), 1000) : programm === 'rand' ? rund(kosten + (kSpitze - kosten) * zw(1.15, 1.7), 1000) : rund(kSpitze * zw(1.2, 3), 1000);
      if (B < 10000 || programm !== 'reicht' && (kosten < 5000 || kosten > .7 * B)) continue;
      const s = { modell, start, programm, seed, f, g, t0, y1, t1, tP, K0, rate, B, noetig, best, hoch };
      /* einsetzen, runde Vorgabe S im Anstieg */
      const n = z.einer([1, 2, 3, 4].filter(t => t < g.tH - 1 && t !== tP)), S = rund(zw(1.25 * g.a(0), .9 * hoch), 5 * modell.rund); if (n == null || S < 1.15 * g.a(0) || S > .92 * hoch) continue;
      const tS = stelle(x => g.a(x), S, 0, g.tH); if (tS < 1 || g.tH - tS < 1 || Math.abs(tS - n) < .3 || tS >= tP && programm === 'spitze' && Math.abs(tS - tP) < .3) continue;
      Object.assign(s, { n, S, tS, xM: Math.ceil(f.tW2 + 4), xM2: Math.ceil(Math.max(g.tW2 + 4, tP + 3)), wahl: [z.aus(0, 1), z.aus(0, 1)] });
      /* naheliegende falsche Werte bringen keine Punkte */
      if ([f.tW1, f.tT, f.tW2, t0, t1, 0].some(t => t != null && werteSchicht(s, t).stufe !== 'daneben')) continue;
      const falsch = [g.a(g.tW1), g.a(g.tW2), g.d, S, g.a(n), g.a(0), programm === 'spitze' ? rand : hoch, g.tH].map(Math.ceil); if (programm !== 'reicht') falsch.push(K0);
      if (falsch.some(v => v >= K0 && !(v === K0 && programm === 'reicht') && werteLinie(s, v).stufe !== 'daneben')) continue;
      return s;
    }
    throw new Error('Kein Zahlensatz: ' + [key, start, programm, seed]);
  }
  const partie = (key, seed, wunsch, letzte) => { const v = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, v.start, v.programm, seed); };

  /* ---------- Acht Fragen: drei zum Graphen von a', fünf zu den Termen (zwei: true) ---------- */
  const G1 = ' $a\'$ ';
  function fragen(s) {
    const { f, g, t0, y1, t1, n, S, tS, modell: { name, st } } = s, F = [], mehr = f.a1(f.tW1), klein = st < 10;
    const T = (wert, na) => ({ wert, name: na, art: 't' }), X = (wert, na) => ({ wert, name: na, art: 'x' });
    const bek = [T(f.tH, 'der Zeitpunkt, zu dem der Absatz nicht mehr wächst'), T(f.tW1, 'der Zeitpunkt, zu dem der Absatz am schnellsten wächst'), T(f.tW2, 'der Zeitpunkt, zu dem der Absatz am schnellsten sinkt'), T(t0, 'der Zeitpunkt aus einer anderen Frage'), T(t1, 'der Zeitpunkt aus einer anderen Frage'), ...(f.tT ? [T(f.tT, 'der Zeitpunkt, zu dem der Absatz nicht mehr sinkt')] : []),
      X(y1, 'der Zuwachs aus einer anderen Frage'), X(mehr, 'der größte Zuwachs'), X(f.a1(0), 'der Wert ganz am Anfang')];
    const bek2 = [T(g.tH, 'der Zeitpunkt des höchsten Absatzes'), T(g.tW1, 'der Zeitpunkt, zu dem der Absatz am schnellsten wächst'), T(g.tW2, 'der Zeitpunkt, zu dem der Absatz am schnellsten sinkt'), T(tS, 'der Zeitpunkt aus einer anderen Frage'),
      X(g.a(g.tH), 'der höchste Absatz'), X(g.a(g.tW2), 'der Absatz zu dem Zeitpunkt, zu dem er am schnellsten sinkt'), X(g.a(0), 'der Absatz beim Verkaufsstart'), X(g.d, 'der Wert, dem sich der Absatz auf lange Sicht nähert'), X(g.w, 'nur die Zahl ohne $t$ in der Klammer'), X(g.a(n) - g.d, 'der Wert ohne die Zahl hinter der Klammer'), X(g.a1(g.tW1), 'die Änderungsrate, nicht der Absatz'), X(g.a(n), 'ein Absatz aus einer anderen Frage')];
    const neu = (id, wann, o) => { const zwei = F.length > 2; F.push({ id, zwei, wert: KLEIN, einheit: wann ? 'Monate' : 'Stück pro Monat', bekannt: (zwei ? bek2 : bek).filter(b => b.art === (wann ? 't' : 'x')), ...o }); };
    const grob = 'Ablesen genügt, eine Nachkommastelle reicht.', etwa = t => zahl(t, 1);

    /* ----- Teil 1 ----- */
    neu('tempo', false, { wer: 'vertrieb', soll: f.a1(t0), tol: .06 * mehr, hinweis: 'So genau, wie es das Diagramm zulässt.', frage: `Ein Blick aufs Trendblatt genügt: Um wie viele Stück pro Monat wächst der Absatz gerade, wenn der ${name} ${mon(t0)} auf dem Markt ist?`,
      tipp: `Sie fragt nach der Änderungsrate des Absatzes. Lies den Wert von${G1}zu diesem Zeitpunkt ab.`, weg: `Am Graphen liest man $a'(${t0})\\approx ${tz(Math.round(f.a1(t0)))}$ ab.`, merke: `${nach(t0)[0].toUpperCase() + nach(t0).slice(1)} wächst der Absatz um etwa ${je(Math.round(f.a1(t0)))}` });
    neu('zuletzt', true, { wer: 'logistik', soll: t1, tol: .4, hinweis: grob, frage: `Wächst der Absatz gerade um ${je(y1)} oder mehr, muss ich zusätzliche Lkw mieten. Zu welchem Zeitpunkt ist das zum letzten Mal so?`,
      tipp: `Der Zuwachs ist vorgegeben, also ein $y$-Wert im Diagramm. Wann hat${G1}diesen Wert zum letzten Mal?`, weg: `Der Graph von${G1}hat die Höhe $${tz(y1)}$ zum letzten Mal bei $t\\approx ${tz(t1, 1)}$. Danach bleibt er darunter.`, merke: `Zuwachs von mindestens ${je(y1)}: zuletzt ${nach(t1)}` });
    [() => neu('zuwachs', true, { wer: 'werk', soll: f.tW1, tol: .5, hinweis: grob, frage: 'Neue Leute muss ich rechtzeitig einarbeiten. Zu welchem Zeitpunkt legt der Absatz am schnellsten zu?',
        tipp: `Er sucht den Zeitpunkt des stärksten Anstiegs. Dort ist${G1}am größten.`, weg: `Der Absatz wächst am schnellsten, wo${G1}am größten ist: am Hochpunkt des Graphen bei $t\\approx ${tz(f.tW1, 1)}$.`, merke: `Stärkster Anstieg ${nach(f.tW1)}` }),
     () => neu('einbruch', true, { wer: 'werk', soll: f.tW2, tol: .7, hinweis: grob, frage: `Irgendwann lässt die Begeisterung nach, dann brauche ich Ersatzarbeit für meine Leute. Zu welchem Zeitpunkt ${f.tT ? 'nach dem großen Ansturm ' : ''}sinkt der Absatz am schnellsten?`,
        tipp: `Er sucht den Zeitpunkt des stärksten Rückgangs. Dort ist${G1}negativ und am kleinsten.`, weg: `Der Absatz sinkt am schnellsten, wo${G1}am kleinsten ist: am Tiefpunkt des Graphen bei $t\\approx ${tz(f.tW2, 1)}$.`, merke: `Stärkster Rückgang ${nach(f.tW2)}` })][s.wahl[0]]();

    /* ----- Teil 2 ----- */
    const stk = { tol: klein ? .6 : 1, hinweis: 'Auf ganze Stück gerundet genügt.' }, ein = t => `(${Velotec.poly([[g.u, `\\cdot ${tz(t, 2)}^2`], [g.v, `\\cdot ${tz(t, 2)}`], [g.w, '']]).replace(/(^|[+-])\\cdot /g, '$1')})\\cdot e^{-${tz(g.c)}\\cdot ${tz(t, 2)}}+${tz(g.d)}`;
    [() => neu('beginn', false, { wer: 'controller', ...stk, soll: g.a(0), frage: `Ich fange die neue Tabelle ganz links an: Wie viele ${s.modell.mz} pro Monat verkaufen wir gleich beim Verkaufsstart?`,
        tipp: 'Er fragt nach dem Absatz zum Zeitpunkt $t=0$.', weg: `$a(0)=${tz(g.w)}\\cdot e^0+${tz(g.d)}=${tz(g.a(0))}$`, merke: `Beim Verkaufsstart: ${je(g.a(0))}` }),
     () => neu('einsetzen', false, { wer: 'controller', ...stk, soll: g.a(n), frage: `Für meine Tabelle brauche ich einen Wert: Wie viele ${s.modell.mz} pro Monat verkaufen wir ${n === 1 ? 'einen Monat' : `${['', '', 'zwei', 'drei', 'vier'][n]} Monate`} nach dem Verkaufsstart?`,
        tipp: 'Er fragt nach dem Absatz zu diesem Zeitpunkt. Setz ihn in $a$ ein.', weg: `$a(${n})=${ein(n)}\\approx ${tz(g.a(n), 1)}$`, merke: `${nach(n)[0].toUpperCase() + nach(n).slice(1)}: etwa ${je(g.a(n))}` })][s.wahl[1]]();
    neu('lager', true, { wer: 'logistik', soll: tS, tol: .4, hinweis: grob, frage: `Ab ${je(S)} wird mir das Lager zu klein. Zu welchem Zeitpunkt sind wir zum ersten Mal so weit?`,
      tipp: 'Der Absatz ist vorgegeben, also ein $y$-Wert. Such ihn im Diagramm auf dem ansteigenden Teil.', weg: `Der Graph von $a$ erreicht die Höhe $${tz(S)}$ zum ersten Mal bei $t\\approx ${tz(tS, 1)}$.`, merke: `${je(S)} zum ersten Mal ${nach(tS)}` });
    neu('lang', false, { wer: 'controller', ...stk, soll: g.d, frage: `Jeder Hype geht vorbei. Auf welchen Absatz pro Monat pendelt sich der ${name} ein, wenn er schon jahrelang auf dem Markt ist?`,
      tipp: 'Er meint den langfristigen Absatz. Was wird aus der $e$-Funktion, wenn $t$ immer größer wird?', weg: `Für große $t$ geht $${g.hoch}$ so schnell gegen $0$, dass das ganze Produkt gegen $0$ geht. Also nähert sich $a(t)$ dem Wert $${tz(g.d)}$.`, merke: `Auf lange Sicht: ${je(g.d)}` });
    const beide = `$t_1\\approx ${tz(g.tW1, 2)}$ und $t_2\\approx ${tz(g.tW2, 2)}$`, null2 = `Weil $${g.hoch}$ nie 0 wird, genügt $${g.klammer(g.k2)}=0$, also ${beide}.`;
    neu('rabatt', true, { wert: GROSS, wer: 'vertrieb', soll: g.tW2, tol: .06, hinweis: 'Auf eine Nachkommastelle gerundet.', frage: 'Gegen den Rückgang plane ich eine Rabattaktion. Sie soll genau dann starten, wenn der Absatz am schnellsten sinkt. Zu welchem Zeitpunkt ist das?',
      tipp: 'Sie sucht den Zeitpunkt des stärksten Rückgangs, also eine Wendestelle von $a$. Welche Ableitung ist dort 0?', weg: `Wendestellen: $a^{\\prime\\prime}(t)=0$. ${null2} Bei $t_1$ wächst der Absatz am schnellsten, bei $t_2$ sinkt er am schnellsten, denn $a'(${tz(g.tW2, 2)})\\approx ${tz(g.a1(g.tW2), klein ? 1 : 0)}<0$.`, merke: `Stärkster Rückgang ${nach(g.tW2)}` });
    neu('schwung', false, { wert: GROSS, wer: 'werk', soll: g.a(g.tW1), tol: +(.006 * g.a1(g.tW1) + (klein ? .6 : 1)).toFixed(2), hinweis: 'Rechne mit dem Zeitpunkt auf zwei Nachkommastellen genau.', frage: 'Am härtesten wird es für uns, wenn der Absatz am schnellsten wächst. Wie viele Stück pro Monat verkaufen wir zu diesem Zeitpunkt?',
      tipp: 'Zwei Schritte: erst der Zeitpunkt des stärksten Anstiegs, dann der Absatz zu diesem Zeitpunkt.', weg: `Stärkster Anstieg: $a^{\\prime\\prime}(t)=0$. ${null2} Der Anstieg liegt bei $t_1$. Absatz dort: $a(${tz(g.tW1, 2)})\\approx ${tz(g.a(g.tW1), klein ? 1 : 0)}$.`, merke: `Beim stärksten Anstieg ${nach(g.tW1)}: etwa ${je(g.a(g.tW1))}` });
    return F;
  }
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: x => zahl(x), nah: (q, x, b) => q.einheit === 'Monate' ? q.zwei && q.wert === GROSS ? .06 : .25 : Math.max(.6, Math.abs(b) * (q.zwei ? .003 : .03)),
    knapp: (q, x) => Math.abs(x - q.soll) <= (q.einheit === 'Monate' ? 2.5 * q.tol + .1 : Math.abs(q.soll) * .03 + q.tol) ? q.wert === GROSS || q.id === 'einsetzen' || q.id === 'beginn' ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : 'Das ist knapp daneben. Lies noch einmal genau ab.' : '' });

  /* ---------- Neue Lagen: [wer, Meldung] ---------- */
  const video = s => ['trend', `Vergiss mein Trendblatt! Ein Video mit dem ${s.modell.name} geht gerade um die Welt, der Absatz läuft jetzt ganz anders. Das Controlling hat eine neue Prognose gerechnet, diesmal sogar mit Funktionstermen.`];
  const angebot = s => ['kundin', `Ich nehme den ${s.modell.name} in mein weltweites Programm auf und zahle euch dafür einmalig ${eur(s.B)}. Das Programm beginnt ${nach(s.tP)}, gerechnet ab dem Verkaufsstart. Meine Bedingung: Von da an muss eure Linie immer so viele Stück pro Monat schaffen, wie nach der Prognose verkauft werden. Wie ihr bis dahin zurechtkommt, ist eure Sache.`];

  /* ---------- Berichte ---------- */
  function berichtSchicht(s, e) {
    const { f } = s, nahe = t => t != null && Math.abs(e.v - t) <= .45, vz = t => { const x = f.a1(t); return Math.abs(t - f.tH) < 1e-6 || t === f.tT ? '0' : e.stufe === 'gut' && t === e.v ? 'fast 0' : x > 0 ? 'positiv' : 'negativ'; };
    const kopf = e.stufe === 'gut' ? 'Genau zur Spitze.' : e.stufe === 'brauchbar' ? 'Nah an der Spitze.' : 'Die Spitze war zu einem anderen Zeitpunkt.';
    const grund = e.stufe === 'gut' ? 'Höher wird der Absatz nicht mehr.' : e.stufe === 'brauchbar' ? `Der höchste Absatz lag ${nach(f.tH)}.`
      : nahe(f.tT) ? `Dort ist $a'$ zwar 0, wechselt aber von negativ zu positiv: Der Absatz war gerade am tiefsten.` : nahe(f.tW1) ? `Dort hat $a'$ den Hochpunkt: Der Absatz wächst am schnellsten, ist aber noch lange nicht am höchsten.` : nahe(f.tW2) ? `Dort hat $a'$ den Tiefpunkt: Der Absatz sinkt am schnellsten.`
      : f.a1(e.v) > 0 ? `Dort ist $a'$ noch positiv: Der Absatz wächst weiter.` : e.v > f.tH ? `Dort ist $a'$ schon negativ: Der Absatz sinkt bereits wieder.` : `Dort ist $a'$ negativ: Der Absatz sinkt gerade.`;
    const L = [...(e.stufe === 'gut' ? [] : [['höchster Absatz', f.tH, 'sgut']]), ['stärkster Anstieg', f.tW1, ''], ...(f.tT != null ? [['tiefster Absatz', f.tT, '']] : []), ['stärkster Rückgang', f.tW2, '']];
    const zeilen = [['deine Sonderschicht', e.v, 'deine'], ...L].sort((a, b) => a[1] - b[1]).map(([n, t, art]) => [n, zahl(t, 1), vz(t), N(f.a(t)), art]);
    return { kopf, wahl: `Die Sonderschicht lief ${nach(e.v)}. ${grund}`, satz: `Zu diesem Zeitpunkt wurden ${je(e.a)} verkauft, das sind ${zahl(100 * e.anteil, e.anteil > .995 && e.anteil < .9999 ? 1 : 0)}${NB}% des höchsten Absatzes. Das Trendblatt zeigt nicht, wie hoch der Absatz ist, sondern wie schnell er sich ändert.`,
      titel: 'Was der Graph verrät', spalten: ['', 'Monate', "a′", 'Stück pro Monat'], zeilen, rechnung: `Solange $a'(t)>0$ ist, wächst der Absatz. Am höchsten ist er, wo $a'$ von $+$ nach $-$ wechselt: bei $t\\approx ${tz(f.tH, 1)}$.${f.tT != null ? ` Bei $t\\approx ${tz(f.tT, 1)}$ wechselt $a'$ von $-$ nach $+$, dort ist er am tiefsten.` : ''}` };
  }
  function berichtLinie(s, e) {
    const { g, K0, B, programm, tP, best, noetig, hoch, rate } = s, reicht = programm === 'reicht', rand = programm !== 'spitze', bleib = e.v === K0, spitze = Math.ceil(hoch), start = Math.ceil(g.a(tP)), E = x => eur(Math.round(x), 0), sg = Velotec.sgn;
    const kopf = e.stufe === 'gut' ? reicht ? 'Gut, dass du nichts gebaut hast.' : e.v === best ? 'Genau so viel wie nötig.' : 'So gut wie perfekt.' : e.knapp ? 'Um Haaresbreite verpasst.' : bleib ? 'Ohne Ausbau kein Programm.' : !e.ok ? 'Ausgebaut, und trotzdem zu klein.' : reicht ? 'Dieser Ausbau war unnötig.' : e.stufe === 'brauchbar' ? 'Die Linie reicht, ist aber zu groß.' : 'Viel zu groß gebaut.';
    const ueber = `Die Spitze von ${je(hoch)} war ${nach(g.tH)}, also vor dem Programm.`;
    const grund = e.stufe === 'gut' ? reicht ? `${ueber} Danach sinkt der Absatz, und eure Linie schafft ihn schon heute.` : rand ? `${ueber} Danach sinkt der Absatz nur noch, es zählt also der Wert am Programmstart.` : `Die Spitze kommt erst ${nach(g.tH)}, also während des Programms.`
      : e.knapp ? `Es fehlen ${zahl(noetig - e.v, noetig - e.v < 10 ? 1 : 0)} Stück pro Monat. ${noetig - e.v < 1 ? 'Hier muss aufgerundet werden.' : 'Dafür hätte der höchste Absatz im Programm genauer berechnet werden müssen.'}`
      : !e.ok ? rand ? `Am Programmstart werden ${je(noetig)} verkauft.` : e.v >= start && Math.abs(e.v - start) <= .02 * start ? `Das reicht nur für den Programmstart. Der Absatz wächst aber weiter, bis ${nach(g.tH)}.` : `Der Absatz wächst noch bis auf ${je(hoch)}.`
      : rand ? (e.v >= .99 * hoch ? 'Du hast für die Spitze gebaut. ' : '') + `${ueber} ${reicht ? 'Danach hätte die heutige Linie genügt.' : `Ab dem Programmstart genügen ${je(best)}.`}` : `${je(best)} hätten für die Spitze genügt.`;
    const L = [['deine Wahl', e.v, 'deine'], ['kein Ausbau', K0, ''], ['Absatz am Programmstart', start, ''], ['höchster Absatz', spitze, '']], R = [];
    L.filter(([, v]) => v >= K0).forEach(([n, v, art]) => { const r = R.find(q => q.v === v); if (r) r.n.push(n); else R.push({ n: [n], v, art }); });
    const zeilen = R.sort((a, b) => a.v - b.v).map(({ n, v, art }) => { const w = werteLinie(s, v); return [n.join(', '), N(v), E(w.kosten), w.ok ? 'ja' : 'nein', sg(Math.round(w.G)), art || (v === best ? 'sgut' : '')]; });
    const satz = e.ok ? `Die Großkundin unterschreibt und zahlt ${eur(B)}.` + (e.kosten ? ` Davon bleiben ${e.G >= 0 ? E(e.G) + ' übrig' : 'nichts übrig, der Ausbau war teurer'}.` : ' Der Ausbau kostet nichts, alles bleibt übrig.') : `Die Großkundin nimmt den ${s.modell.name} nicht in ihr Programm auf.${e.kosten ? ' Der Ausbau ist trotzdem bezahlt.' : ''}`;
    const lös = `$a'(t)=0$ ergibt $t\\approx ${tz(g.tH, 2)}$ (die andere Lösung ist negativ). Dort wechselt $a'$ von $+$ nach $-$.<br>`;
    const rechnung = lös + (rand ? `Das Programm beginnt später, bei $t=${tP}$. Ab da sinkt $a$, der größte Wert ist $a(${tP})\\approx ${tz(noetig, 2)}$. ${reicht ? `Die Linie schafft heute schon $${tz(K0)}$.` : `Nötig sind $${tz(best)}$.`}` : `Das liegt nach dem Programmstart bei $t=${tP}$, der größte Wert ist $a(${tz(g.tH, 2)})\\approx ${tz(noetig, 2)}$. Nötig sind $${tz(best)}$.`);
    return { kopf, wahl: `${bleib ? 'Du hast nichts ausgebaut.' : `Du hast auf ${je(e.v)} ausgebaut.`} ${grund}`, satz, titel: 'Wie viel muss die Linie schaffen?', spalten: ['', 'Kapazität', 'Ausbau', 'Programm', 'Ergebnis'], zeilen, rechnung };
  }
  return { MODELLE, FAELLE, LEUTE, ziehe, partie, fragen, rueckmeldung, werteSchicht, werteLinie, video, angebot, berichtSchicht, berichtLinie, je, nach };
})();
if (typeof module !== 'undefined') module.exports = Ansturm;
