'use strict';
/* Lehrjahr, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../velotec-gemeinsam/kosten.js.
   Gerechnet wird in € und Stück. Die Terme sieht im Spiel niemand: Alle Antworten kommen aus zwei Diagrammen (Blatt 1: Einnahmen und Kosten, Blatt 2: K', k und k_v). */
const Lehrjahr = (() => {
  const { zufall, reihe, zahl, eur, tz, KLEIN, GROSS } = Kern, { sgn, loese, Kosten, MODELLE } = Velotec;
  const N = n => zahl(n, 0), tsd = v => Math.round(v / 1000) * 1000, T = v => tz(Math.round(v)), stk = (s, n) => `${N(n)} ${n === 1 ? s.modell.name : s.modell.mz}`;

  /* lage: Das beste Ergebnis liegt mitten im Diagramm (innen) oder an der Kapazitätsgrenze (voll).
     sonder, schnitt: Lohnt der Sonderauftrag, und liegt sein Preis unter oder über den Stückkosten beim festen Auftrag? Alle vier Verbindungen kommen vor,
     damit der Vergleich mit den Stückkosten nichts verrät. */
  const FAELLE = { lage: ['innen', 'voll'], sonder: ['ja', 'nein'], schnitt: ['unter', 'ueber'] };
  const LEUTE = { buch: 'Buchhalterin', meister: 'Meister', vertrieb: 'Vertriebsleiterin', einkauf: 'Einkäufer', chefin: 'Gesellschafterin', bank: 'Hausbank', miete: 'Vermieterin', verleih: 'Fahrradverleih' };

  /* Gezogen wird, bis alles gilt: Kennzahlen gut ablesbar, naheliegende falsche Werte klar neben der richtigen Antwort */
  function ziehe(key, lage, sonder, schnitt, seed) {
    const modell = MODELLE.find(v => v.key === key), z = zufall(seed), zw = (lo, hi) => lo + (hi - lo) * z.r();
    for (let i = 0; i < 400000; i++) {
      const a = z.einer(modell.a), xm = z.einer(modell.xm), bm = z.einer(modell.bm), d = z.einer(modell.d), b = 2 * a * xm, c = bm + a * xm * xm;
      if (b * b >= 3 * a * c) continue;
      const f = new Kosten(a, b, c, d), BO = f.BO, xBO = f.xBO, xw = b / (3 * a), voll = lage === 'voll'; if (BO < 1.25 * bm || BO > 2.6 * bm) continue;
      const p = Math.round(BO * zw(1.1, voll ? 2.2 : 1.6)), innen = f.best(p), st = key === 'packesel' ? 10 : 50, cap = Math.round((voll ? zw(1.2 * xBO, .95 * innen.genau) : innen.genau / zw(.56, .82)) / st) * st;
      if (p % 5 === 0 || (voll ? f.Ks(cap) > .9 * p || cap < 1.15 * xBO : innen.x % 10 === 0)) continue;
      const w = voll ? { x: cap, G: f.G(cap, p) } : innen, G = x => f.G(x, p), nst = loese(-a, b, p - c, -d).filter(x => x > 0), gs = nst[0], gg = nst[1];
      if (w.G < .15 * d || w.G < 9000 || !(gs > .15 * cap && gs < .75 * w.x) || G(xBO) > .95 * w.G || (!voll && G(cap) > .75 * w.G)) continue;
      if (1000 / (p - f.Ks(gs)) > .02 * cap) continue;   /* Schnitt nicht zu flach zum Ablesen */

      /* Blatt 2: fester Auftrag x0, Sonderpreis q */
      const hi = 1.2 * p, tol = Math.max(3, .02 * hi), s5 = key === 'packesel' ? 5 : 10, x0 = Math.round(zw(1.1 * xw, (sonder === 'ja' ? .85 : .92) * cap) / s5) * s5, g0 = f.Ks(x0), k0 = f.k(x0), v0 = f.kv(x0);
      /* Bereich für den Sonderpreis: lohnt er sich (gegen g0) und wie liegt er zu den Stückkosten (gegen k0)? */
      const unten = Math.max(sonder === 'ja' ? 1.12 * g0 : 1.05 * v0, schnitt === 'ueber' ? 1.05 * k0 : 0), oben = Math.min(.96 * p, sonder === 'ja' ? 1e9 : .92 * g0, schnitt === 'unter' ? .94 * (sonder === 'ja' ? BO : k0) : 1e9);
      if (x0 < 1.08 * xw || g0 > p || Math.ceil(unten) > Math.floor(oben)) continue;
      const q = z.aus(Math.ceil(unten), Math.floor(oben)); if (q % 5 === 0) continue;
      const voller = f.best(q), n = sonder === 'ja' ? voller.x - x0 : 0; if (sonder === 'ja' && (voller.x > .95 * cap || n < .12 * cap || n < 8 || n % 10 === 0)) continue;
      const D = m => q * m - (f.K(x0 + m) - f.K(x0));
      /* die gesamte statt der zusätzlichen Stückzahl darf keine Punkte bringen */
      if (sonder === 'ja' && x0 + voller.x <= cap && D(voller.x) > .4 * D(n)) continue;

      /* Stückzahlen und Betrag für die kleinen Fragen, abseits der Kennzahlen */
      const fern = (x, L) => L.every(y => Math.abs(x - y) >= .05 * cap), frei = reihe(Math.ceil(.2 * cap / 10) * 10, .95 * cap, 10).filter(x => x < cap && fern(x, [gs, w.x]));
      const tG = x => Math.max(2000, .03 * f.K(x)), L2 = frei.filter(x => Math.abs(G(x)) > 3 * tG(x));
      const L3 = frei.filter(x => { const v = [f.Ks(x), f.k(x), f.kv(x)]; return x !== x0 && Math.max(...v) < .94 * hi && [[0, 1], [0, 2], [1, 2]].every(([u, r]) => Math.abs(v[u] - v[r]) > 2.5 * tol) && Math.abs(p - v[0]) > 2.5 * tol; });
      if (frei.length < 3 || !L2.length || !L3.length) continue;
      const n1 = z.einer(frei), n2 = z.einer(L2), n3 = z.einer(L3), geld = Math.round(f.K(z.einer(frei)) / 5000) * 5000, reicht = loese(a, -b, c, d - geld).pop();
      if (!(reicht > .15 * cap && reicht < .95 * cap) || n1 === n2 || BO - bm < 3 * tol) continue;
      return { modell, lage, sonder, schnitt, seed, f, p, cap, w, gs, gg: gg < .96 * cap ? gg : null, xw, x0, q, hi, tol, n1, n2, n3, geld, reicht, extra: { n, x: x0 + n, G: D(n) }, frei: cap - x0,
        wahl: [z.aus(0, 2), z.aus(0, 2), z.aus(0, 1), z.aus(0, 2), z.aus(0, 2)] };
    }
    throw new Error('Kein Zahlensatz: ' + [key, lage, sonder, schnitt, seed]);
  }
  /* Der Sonderauftrag lohnt sich doppelt so oft, wie er abzulehnen ist: Sonst brächte immer ablehnen die Hälfte der Punkte */
  const partie = (key, seed, wunsch, letzte) => { const v = Kern.fall(FAELLE, seed, wunsch, letzte, f => f.sonder === 'ja' ? 2 : 1); return ziehe(key, v.lage, v.sonder, v.schnitt, seed); };

  /* Acht Fragen, alle abzulesen. art: tsd (Blatt 1 in €), stueck, je (Blatt 2 in € je Stück). zeigt: Wert, wie er im Text steht. */
  function fragen(s) {
    const { f, p, cap, n1, n2, n3, modell: { name, mz, mzD } } = s, F = [], G = x => f.G(x, p), E = x => p * x;
    const geld = [[f.d, 'das, was schon ohne einen einzigen Anhänger anfällt'], ...[n1, n2].flatMap(n => [[f.K(n), `das, was ${N(n)} Stück kosten`], [E(n), `das, was ${N(n)} Stück einbringen`]]), [G(n2), `das Ergebnis bei ${N(n2)} Stück`], [E(cap), 'die Einnahme bei voller Werkstatt'], [f.K(cap), 'das, was eine volle Werkstatt kostet']];
    const mengen = [[s.gs, 'die Stückzahl, ab der ein Gewinn bleibt'], ...(s.gg ? [[s.gg, 'die Stückzahl, ab der wieder ein Verlust entsteht']] : []), [cap, 'die größte mögliche Stückzahl']];
    const je = [[f.Ks(n3), `das, was bei ${N(n3)} Stück ein weiterer kostet`], [f.k(n3), `das, was ein Stück bei ${N(n3)} Stück im Schnitt insgesamt kostet`], [f.kv(n3), `Material und Lohn je Stück bei ${N(n3)} Stück`], [p, 'der übliche Preis'],
      [f.BO, 'der kleinste Wert der Stückkosten'], [f.BM, 'der kleinste Wert der variablen Stückkosten'], [f.Ks(s.xw), 'der kleinste Wert der Grenzkosten'], [f.xBO, 'eine Stückzahl, kein Betrag'], [f.xBM, 'eine Stückzahl, kein Betrag']];
    const stellen = [[s.xw, 'die Stückzahl mit den kleinsten Grenzkosten'], [f.xBM, 'die Stückzahl mit den kleinsten variablen Stückkosten'], [f.xBO, 'die Stückzahl mit den kleinsten Stückkosten']];
    const ART = {
      tsd: { einheit: '€', hinweis: 'In ganzen Euro, zum Beispiel 95 000. So genau, wie es das Diagramm zulässt.', tol: q => Math.max(2000, .03 * Math.abs(q.soll)), bekannt: geld, zeigt: tsd },
      stueck: { einheit: 'Stück', hinweis: 'Ganze Stückzahl, so genau, wie es das Diagramm zulässt.', tol: () => .025 * cap, bekannt: mengen, zeigt: Math.round },
      je: { einheit: '€', hinweis: 'Ganze Euro, so genau, wie es das Diagramm zulässt.', tol: () => s.tol, bekannt: je, zeigt: Math.round },
    };
    const neu = (id, art, o) => { const A = ART[art], q = { id, art, wert: KLEIN, einheit: A.einheit, hinweis: A.hinweis, ...o }; if (art === 'stueck') q.soll = Math.round(q.soll); q.tol = o.tol || A.tol(q); q.zeigt = o.zeigt || A.zeigt(q.soll); q.bekannt = (o.bekannt || A.bekannt).map(([wert, name]) => ({ wert, name })); F.push(q); };

    /* ----- Blatt 1: Einnahmen und Kosten ----- */
    [() => neu('fest', 'tsd', { wer: 'miete', frage: 'Du bist also die neue Leitung. Sag mal ehrlich: Was kostet euch ein Quartal, in dem kein einziger Anhänger gebaut wird?', soll: f.d,
        tipp: 'Sie fragt nach den Fixkosten. Kein Anhänger heißt Stückzahl 0: Wo beginnt die Kurve der Kosten?', weg: `Die Kurve der Kosten beginnt bei $x=0$ nicht im Ursprung, sondern bei $${T(f.d)}$. So viel fällt immer an.`, merke: `Ohne einen Anhänger: ${eur(f.d)} Kosten` }),
     () => neu('kosten', 'tsd', { wer: 'einkauf', frage: `Ich soll das Geld für ${stk(s, n1)} bereitstellen. Was kosten die uns insgesamt?`, soll: f.K(n1),
        tipp: 'Er braucht die Gesamtkosten. Fahr im Diagramm zu dieser Stückzahl und lies an der Kurve der Kosten ab.', weg: `Bei $x=${tz(n1)}$ liest man an der Kurve der Kosten $K(${tz(n1)})=${T(tsd(f.K(n1)))}$ ab.`, merke: `${N(n1)} Stück kosten etwa ${eur(tsd(f.K(n1)))}` }),
     () => neu('einnahme', 'tsd', { wer: 'vertrieb', frage: `Angenommen, wir verkaufen im Quartal ${stk(s, n1)}. Wie viel Geld kommt dann herein?`, soll: E(n1),
        tipp: 'Sie fragt nach dem Erlös. Fahr im Diagramm zu dieser Stückzahl und lies an der Linie der Einnahmen ab.', weg: `Bei $x=${tz(n1)}$ liest man an der Linie der Einnahmen $E(${tz(n1)})=${T(tsd(E(n1)))}$ ab.`, merke: `${N(n1)} Stück bringen etwa ${eur(tsd(E(n1)))} ein` })][s.wahl[0]]();
    const rund = Math.round(.8 * cap / 10) * 10;
    [() => neu('preis', 'tsd', { wer: 'vertrieb', frage: `Ein Radladen will wissen, was ein ${name} kostet, und die Preisliste ist verschwunden. Steht der Preis vielleicht auch in deinem Diagramm?`, soll: p, zeigt: p, tol: .03 * p, hinweis: 'Ganze Euro, so genau, wie es das Diagramm zulässt.',
        bekannt: geld.concat(s.gs, cap).map(v => Array.isArray(v) ? v : [v, 'eine Stückzahl, kein Preis']),
        tipp: 'Gesucht ist der Marktpreis. Die Einnahmen sind Preis mal Stückzahl: Lies an einer Stelle beides ab.', weg: `Bei $x=${tz(rund)}$ betragen die Einnahmen $${T(tsd(E(rund)))}$. Je Anhänger sind das $${T(tsd(E(rund)))}:${tz(rund)}=${T(tsd(E(rund)) / rund)}$. Genau sind es ${eur(p)}.`, merke: `Marktpreis: ${eur(p)} je Stück` }),
     () => neu('ergebnis', 'tsd', { wer: 'chefin', frage: `Dein Vorgänger hat in jedem Quartal ${stk(s, n2)} bauen lassen. Was bliebe heute bei dieser Stückzahl unterm Strich? Einen Verlust bitte mit Minus.`, soll: G(n2), tol: Math.max(2000, .03 * f.K(n2)),
        tipp: 'Sie fragt nach dem Gewinn. Lies bei dieser Stückzahl Einnahmen und Kosten ab und bilde die Differenz. Sie kann negativ sein.', weg: `Bei $x=${tz(n2)}$ liest man $E(${tz(n2)})=${T(tsd(E(n2)))}$ und $K(${tz(n2)})=${T(tsd(f.K(n2)))}$ ab. $${T(tsd(E(n2)))}-${T(tsd(f.K(n2)))}=${T(tsd(E(n2)) - tsd(f.K(n2)))}$.`, merke: `Ergebnis bei ${N(n2)} Stück: etwa ${sgn(tsd(E(n2)) - tsd(f.K(n2)))}` }),
     () => neu('budget', 'stueck', { wer: 'bank', frage: `Wir strecken euch für das Quartal ${eur(s.geld)} vor. Davon müsst ihr alles bezahlen, auch Miete und Löhne. Für wie viele Anhänger reicht das?`, soll: s.reicht,
        tipp: 'Diesmal sind die Gesamtkosten bekannt, gesucht ist die Stückzahl. Such den Betrag auf der Kurve der Kosten.', weg: `Die Kurve der Kosten erreicht $${T(s.geld)}$ bei $x=${T(s.reicht)}$.`, merke: `${eur(s.geld)} reichen für etwa ${N(s.reicht)} Stück` })][s.wahl[1]]();
    neu('schwelle', 'stueck', { wert: GROSS, wer: 'meister', frage: 'Ein paar wenige Anhänger im Quartal, das rechnet sich nie. Wie viele müssen wir mindestens bauen, damit wir nicht mehr draufzahlen?', soll: s.gs,
      tipp: 'Er sucht die Gewinnschwelle: die Stückzahl, bei der die Einnahmen zum ersten Mal die Kosten decken.', weg: `Links von $x=${T(s.gs)}$ liegen die Kosten über den Einnahmen, rechts davon darunter. Dort schneiden sich die beiden Graphen zum ersten Mal.`, merke: `Kein Verlust mehr ab etwa ${N(s.gs)} Stück` });
    [() => neu('voll', 'tsd', { wer: 'vertrieb', frage: 'Und wenn die Werkstatt bis an die Grenze arbeitet: Wie viel nehmen wir im Quartal höchstens ein?', soll: E(cap),
        tipp: 'Sie fragt nach dem größten Erlös. Die Linie der Einnahmen steigt immer weiter, begrenzt wird sie nur durch die Kapazität.', weg: `Die Einnahmen steigen mit jeder Stückzahl. Am größten sind sie an der Kapazitätsgrenze: $E(${tz(cap)})=${T(tsd(E(cap)))}$.`, merke: `Volle Werkstatt: etwa ${eur(tsd(E(cap)))} Einnahmen` }),
     () => s.gg ? neu('grenze', 'stueck', { wer: 'meister', frage: 'Platz hätten wir noch, aber Überstunden und Aushilfen gehen ins Geld. Wie viele Anhänger können wir höchstens bauen, ohne Verlust zu machen?', soll: s.gg,
        tipp: 'Er sucht die Gewinngrenze: die Stückzahl, bei der die Kosten die Einnahmen wieder einholen.', weg: `Bis $x=${T(s.gg)}$ liegen die Einnahmen über den Kosten, danach darunter. Dort schneiden sich die beiden Graphen zum zweiten Mal.`, merke: `Wieder Verlust ab etwa ${N(s.gg)} Stück` })
      : neu('vollkosten', 'tsd', { wer: 'einkauf', frage: 'Falls du die Werkstatt voll auslastest: Mit welchen Kosten muss ich dann im Quartal rechnen?', soll: f.K(cap),
        tipp: 'Er braucht die Gesamtkosten an der Kapazitätsgrenze.', weg: `An der Kapazitätsgrenze liest man an der Kurve der Kosten $K(${tz(cap)})=${T(tsd(f.K(cap)))}$ ab.`, merke: `Volle Werkstatt: etwa ${eur(tsd(f.K(cap)))} Kosten` })][s.wahl[2]]();

    /* ----- Blatt 2: Grenzkosten, Stückkosten, variable Stückkosten ----- */
    [() => neu('zusatz', 'je', { wer: 'vertrieb', frage: `${stk(s, n3)} sind eingeplant, und jetzt will ein Stammkunde noch einen. Was kostet uns dieser eine zusätzlich?`, soll: f.Ks(n3),
        tipp: 'Sie fragt nach den Grenzkosten: Um wie viel steigen die Gesamtkosten durch einen Anhänger mehr?', weg: `Zuständig ist die Kurve $K'$. Bei $x=${tz(n3)}$ liest man $K'(${tz(n3)})=${T(f.Ks(n3))}$ ab.`, merke: `Bei ${N(n3)} Stück kostet ein weiterer etwa ${eur(f.Ks(n3), 0)}` }),
     () => neu('schnitt', 'je', { wer: 'buch', frage: `Bei ${N(n3)} ${mzD} im Quartal: Was kostet uns einer im Schnitt, wenn ich Miete und alles andere mit einrechne?`, soll: f.k(n3),
        tipp: 'Sie meint die Stückkosten: alle Kosten, verteilt auf die gebauten Anhänger.', weg: `Zuständig ist die Kurve $k$. Bei $x=${tz(n3)}$ liest man $k(${tz(n3)})=${T(f.k(n3))}$ ab.`, merke: `Bei ${N(n3)} Stück kostet einer im Schnitt etwa ${eur(f.k(n3), 0)}` }),
     () => neu('material', 'je', { wer: 'einkauf', frage: `Die Miete geht mich nichts an, mich interessieren nur Material und Lohn. Wie viel steckt davon im Schnitt in einem ${name}, wenn wir ${N(n3)} Stück bauen?`, soll: f.kv(n3),
        tipp: 'Er meint die variablen Stückkosten: die Kosten ohne den festen Teil, verteilt auf die gebauten Anhänger.', weg: `Zuständig ist die Kurve $k_v$. Bei $x=${tz(n3)}$ liest man $k_v(${tz(n3)})=${T(f.kv(n3))}$ ab.`, merke: `Bei ${N(n3)} Stück: etwa ${eur(f.kv(n3), 0)} Material und Lohn je Stück` })][s.wahl[3]]();
    const bleibt = p - Math.round(f.Ks(n3));
    [() => neu('wende', 'stueck', { wer: 'meister', frage: 'Am Anfang spielen sich die Handgriffe ein, da kostet jeder weitere Anhänger weniger als der davor. Bis zu welcher Stückzahl geht das so?', soll: s.xw, bekannt: stellen, tol: .035 * cap,
        tipp: 'Was ein weiterer Anhänger kostet, sagen die Grenzkosten. Bis wohin fallen sie?', weg: `$K'$ fällt bis zum Tiefpunkt bei $x=${T(s.xw)}$ und steigt danach.`, merke: `Jeder weitere wird billiger bis etwa ${N(s.xw)} Stück` }),
     () => neu('guenstig', 'stueck', { wer: 'chefin', frage: 'Bei welcher Stückzahl kostet uns ein Anhänger im Schnitt am wenigsten, wenn wirklich alles eingerechnet ist?', soll: f.xBO, bekannt: stellen, tol: .035 * cap,
        tipp: 'Sie sucht das Betriebsoptimum: die Stelle, an der die Stückkosten am kleinsten sind. Dort schneidet die Kurve der Grenzkosten die Kurve der Stückkosten.', weg: `Der Tiefpunkt von $k$ liegt bei $x=${T(f.xBO)}$. Dort schneidet $K'$ die Kurve $k$.`, merke: `Kleinste Stückkosten bei etwa ${N(f.xBO)} Stück` }),
     () => neu('bleibt', 'je', { wer: 'chefin', frage: `Wir verkaufen zum üblichen Preis von ${eur(p)}. Wenn wir schon ${stk(s, n3)} bauen und noch einen drauflegen: Um wie viel ändert dieser eine unser Ergebnis? Eine Verschlechterung bitte mit Minus.`, soll: p - f.Ks(n3),
        tipp: 'Sie fragt nach dem Grenzgewinn: Vergleiche, was ein weiterer Anhänger einbringt, mit dem, was er zusätzlich kostet.', weg: `Ein weiterer Anhänger bringt $${tz(p)}$ ein und kostet $K'(${tz(n3)})=${T(f.Ks(n3))}$. $${tz(p)}-${T(f.Ks(n3))}=${tz(bleibt)}$.`, merke: `Bei ${N(n3)} Stück ändert ein weiterer das Ergebnis um etwa ${sgn(bleibt)}` })][s.wahl[4]]();
    neu('kurz', 'je', { wert: GROSS, wer: 'meister', frage: 'Falls die Preise einmal einbrechen: Wie viel muss ein Anhänger mindestens bringen, damit wenigstens Material und Lohn wieder hereinkommen?', soll: f.BM,
      tipp: 'Er sucht die kurzfristige Preisuntergrenze: den kleinsten Wert der variablen Stückkosten.', weg: `Der Tiefpunkt von $k_v$ liegt bei $x=${T(f.xBM)}$, dort ist $k_v=${T(f.BM)}$.`, merke: `Material und Lohn gedeckt ab etwa ${eur(f.BM, 0)}` });
    neu('lang', 'je', { wert: GROSS, wer: 'bank', frage: 'Wir denken in Jahren, nicht in Quartalen. Unter welchen Preis darf ein Anhänger nie dauerhaft fallen, wenn Velotec alle Kosten decken will?', soll: f.BO,
      tipp: 'Die Bank fragt nach der langfristigen Preisuntergrenze: dem kleinsten Wert der Stückkosten.', weg: `Der Tiefpunkt von $k$ liegt bei $x=${T(f.xBO)}$, dort ist $k=${T(f.BO)}$.`, merke: `Auf Dauer alles gedeckt ab etwa ${eur(f.BO, 0)}` });
    return F;
  }
  /* „Knapp daneben“ ab der doppelten erlaubten Abweichung */
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: x => zahl(x), nah: (q, x, b) => Math.max(.6, .02 * Math.abs(b)), knapp: (q, x) => Math.abs(x - q.soll) <= 2 * q.tol ? 'Das ist knapp daneben. Lies noch einmal genau ab.' : '' });
  /* Die Achse zählt in Tausend Euro: Wer 95 statt 95 000 schreibt, hat richtig abgelesen und bekommt nur einen Hinweis */
  const tausend = (q, v) => q.art === 'tsd' && q.id !== 'preis' && !Kern.stimmt(q, v) && Kern.stimmt(q, 1000 * v) ? 'Die Achse zählt in Tausend Euro. Schreib den Betrag in ganzen Euro.' : '';

  /* ---------- Entscheidung 1: Stückzahl. sehr gut: mindestens 97 % des größten Gewinns; brauchbar: mindestens 90 % ---------- */
  function werteMenge(s, x) { const G = s.f.G(x, s.p), a = G / s.w.G; return { x, G, best: s.w, stufe: a >= .97 ? 'gut' : a >= .9 ? 'brauchbar' : 'daneben' }; }
  function berichtMenge(s, e) {
    const { f, p, w, cap, lage } = s, voll = lage === 'voll', diff = eur(Math.round(w.G - e.G)), gleich = e.x === w.x;
    const kopf = e.stufe === 'gut' ? (gleich ? 'Besser ging es nicht.' : 'So gut wie perfekt.') : e.stufe === 'brauchbar' ? 'Gewinn gemacht, aber nicht den größten.' : e.G < 0 ? 'Das erste Quartal endet mit Verlust.' : 'Da war viel mehr drin.';
    const grund = gleich ? 'Mehr war in diesem Quartal nicht zu holen.' : e.stufe === 'gut' ? `Mit ${N(w.x)} wären es nur ${diff} mehr gewesen.`
      : (e.x === cap ? 'Damit hast du die höchsten Einnahmen, aber auch sehr hohe Kosten.' : e.x > w.x ? 'Die letzten Anhänger haben mehr gekostet, als sie eingebracht haben.' : 'Weitere Anhänger hätten mehr eingebracht als gekostet.') + ` Mit ${N(w.x)} Stück wären es ${diff} mehr gewesen.`;
    const satz = voll ? `Zu ${eur(p)} je Stück lohnt sich jeder Anhänger, den die Werkstatt schafft. Begrenzt wird der Gewinn hier nur durch die Kapazität.` : `Die Werkstatt schafft ${N(cap)} Stück, aber die letzten davon sind teuer: Überstunden und Aushilfen kosten mehr, als die Anhänger mit ${eur(p)} einbringen.`;
    const zeilen = [...new Set([e.x, w.x, cap, ...(voll && e.x === cap ? [Math.round(.08 * cap) * 10] : [])])].sort((a, b) => a - b).map(x => [`${N(x)} Stück`, eur(p * x), eur(f.K(x), 0), sgn(Math.round(f.G(x, p))), x === w.x ? 'am besten' : x === cap ? 'volle Werkstatt' : '', x === e.x ? 'deine' : '']);
    const rechnung = voll ? `Der Gewinn ist der Abstand zwischen $E$ und $K$. Er wächst bis zum rechten Rand, also ist die Kapazitätsgrenze $x=${tz(cap)}$ am besten.` : `Der Gewinn ist der Abstand zwischen $E$ und $K$. Er wächst bis $x=${tz(w.x)}$ und schrumpft danach, denn dann steigen die Kosten steiler als die Einnahmen.`;
    return { kopf, wahl: `Du hast ${stk(s, e.x)} bauen lassen. ${grund}`, satz, titel: 'Wo ist der Abstand am größten?', spalten: ['', 'Einnahmen', 'Kosten', 'Ergebnis', ''], zeilen, rechnung };
  }

  /* ---------- Entscheidung 2: Wie viele zusätzlich zum Sonderpreis? 0 heißt ablehnen ----------
     Lohnt es sich: sehr gut ab 97 % des größten zusätzlichen Gewinns, brauchbar ab der Hälfte. Lohnt es sich nicht, ist nur 0 richtig. */
  const zusatz = (s, n) => s.q * n - (s.f.K(s.x0 + n) - s.f.K(s.x0));
  function werteSonder(s, n) { const G = zusatz(s, n), b = s.extra; return { n, G, best: b, stufe: s.sonder === 'nein' ? (n ? 'daneben' : 'gut') : G >= .97 * b.G ? 'gut' : G >= .5 * b.G ? 'brauchbar' : 'daneben' }; }
  function berichtSonder(s, e) {
    const { f, q, x0, extra: b } = s, ja = s.sonder === 'ja', unter = s.schnitt === 'unter', diff = eur(Math.round(b.G - e.G)), g0 = eur(f.Ks(x0), 0), k0 = eur(f.k(x0), 0), v0 = eur(f.kv(x0), 0);
    const kopf = e.stufe === 'gut' ? (!ja ? 'Gut, dass du abgelehnt hast.' : e.n === b.n ? 'Besser ging es nicht.' : 'So gut wie perfekt.') : !ja ? 'Diesen Auftrag hättest du ablehnen sollen.' : !e.n ? 'Ein lohnender Auftrag ist weg.' : e.stufe === 'brauchbar' ? 'Annehmen war richtig, die Stückzahl noch nicht.' : 'Annehmen war richtig, aber nicht mit dieser Stückzahl.';
    const grund = e.stufe === 'gut' ? (!ja ? 'Jeder zusätzliche Anhänger hätte das Ergebnis verschlechtert.' : e.n === b.n ? 'Mehr war aus dem Angebot nicht zu holen.' : `Mit ${N(b.n)} wären es nur ${diff} mehr gewesen.`) : !ja ? `Das verschlechtert dein Ergebnis um ${eur(Math.round(-e.G))}.`
      : !e.n ? `Mit ${N(b.n)} zusätzlichen Anhängern wäre das Ergebnis um ${diff} besser gewesen.`
      : (Math.abs(e.n - b.x) <= .03 * b.x ? `${N(b.x)} ist die gesamte Stückzahl, ${N(x0)} davon sind schon fest bestellt.` : e.n > b.n ? 'Die letzten Anhänger haben mehr gekostet, als der Verleih dafür zahlt.' : 'Weitere Anhänger hätten sich noch gelohnt.') + ` Mit ${N(b.n)} zusätzlich wären es ${diff} mehr gewesen.`;
    const satz = ja ? (unter ? `Der Sonderpreis von ${eur(q)} liegt unter den Stückkosten (${k0} beim festen Auftrag). Trotzdem lohnt er sich: Die festen Kosten fallen ohnehin an, und ein weiterer Anhänger kostet zunächst nur ${g0}.` : `Beim festen Auftrag kostet ein weiterer Anhänger nur ${g0}, der Verleih zahlt ${eur(q)}. Dass der Preis auch über den Stückkosten (${k0}) liegt, spielt keine Rolle.`)
      : unter ? `Der Sonderpreis von ${eur(q)} deckt zwar, was Material und Lohn im Schnitt kosten (${v0}). Beim festen Auftrag kostet ein weiterer Anhänger aber schon ${g0}.` : `Der Sonderpreis von ${eur(q)} liegt sogar über den Stückkosten (${k0} beim festen Auftrag). Trotzdem lohnt er sich nicht: Die Werkstatt ist schon gut ausgelastet, ein weiterer Anhänger kostet ${g0}.`;
    const beispiel = Math.max(10, Math.round(.08 * s.cap / 10) * 10);   /* lohnt es sich nicht, zeigt eine Zeile, was ein paar Anhänger kosten würden */
    const zeilen = [...new Set([0, e.n, ja || e.n ? b.n : beispiel])].sort((u, v) => u - v).map(n => [n ? `${N(n)} zusätzlich` : 'keiner', eur(q * n), eur(f.K(x0 + n) - f.K(x0), 0), sgn(Math.round(zusatz(s, n))), n === b.n ? 'am besten' : '', n === e.n ? 'deine' : '']);
    const rechnung = ja ? `Ein weiterer Anhänger lohnt sich, solange er weniger kostet, als er einbringt. $K'$ erreicht den Sonderpreis bei $x=${tz(b.x)}$. Davon sind $${tz(x0)}$ fest bestellt: $${tz(b.x)}-${tz(x0)}=${tz(b.n)}$.` : `Bei $x=${tz(x0)}$ ist $K'(${tz(x0)})=${T(f.Ks(x0))}$. Das ist mehr als der Sonderpreis, und $K'$ steigt weiter. Kein zusätzlicher Anhänger bringt so viel ein, wie er kostet.`;
    return { kopf, wahl: `Du hast ${e.n ? `${stk(s, e.n)} zusätzlich zugesagt` : 'das Angebot abgelehnt'}. ${grund}`, satz, titel: 'Was ändert der Sonderauftrag?', spalten: ['', 'Einnahmen', 'zusätzliche Kosten', 'Ergebnis', ''], zeilen, rechnung };
  }

  return { MODELLE, LEUTE, FAELLE, ziehe, partie, fragen, rueckmeldung, tausend, werteMenge, berichtMenge, zusatz, werteSonder, berichtSonder };
})();
if (typeof module !== 'undefined') module.exports = Lehrjahr;
