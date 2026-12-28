'use strict';
/* Rente mit 867, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, klienten.js, renten.js und bank.js.
   n0 Jahre lang S zu Silvester gespart, daraus wird G. Daraus gibt es n Jahre lang die Rente r. vor: ausgezahlt wird zu Neujahr, zum ersten Mal heute, sonst zu Silvester.
   Nach k Jahren ist K übrig, für m weitere Jahre. Ab jetzt kostet das Kurhaus B im Jahr und will das Geld zum anderen Zahltag. T: was dafür im Topf sein muss. */
const Rente867 = (() => {
  const { NB, zufall, eur, tz, GROSS } = Kern, { jahre, jahren, pz, fak, qt, kurz } = Klienten, B = Bank, { cent, rund, d0, fern } = B, R = Renten;
  const LEUTE = { ...B.PERSONAL, gespenst: 'Das Schlossgespenst', werwolf: 'Der Werwolf', hexe: 'Die Hexe' };
  const FAELLE = { zahltag: ['silvester', 'neujahr'] };
  const ZAHLEN = { gespenst: { S: [900, 1600, 50], s: 50 }, werwolf: { S: [4500, 8000, 100], s: 100 }, hexe: { S: [24000, 40000, 500], s: 500 } };
  function ziehe(key, zahltag, seed) {
    const wer = B.KURHAUS.find(k => k.key === key), D = ZAHLEN[key], z = zufall(seed), vor = zahltag === 'neujahr';
    for (let i = 0; i < 100000; i++) {
      const S = z.aus(...D.S), p = z.aus(8, 18) / 4, q = fak(p), n0 = z.aus(18, 40), n = z.aus(14, 26), G = cent(S * R.endwert(q, n0)), r = G / R.barwert(q, n, vor), rc = cent(r), k = z.aus(4, n - 8), m = n - k;
      if (!fern(G / n, r) || !fern(r, S, .1)) continue;
      const K = rc * R.barwert(q, m, vor), P = rund(rc * z.aus(112, 135) / 100, D.s), T = P * R.barwert(q, m, !vor); if (!fern(m * P, T) || !fern(K, T) || !fern(m * rc, T) || !fern(P * R.endwert(q, m, !vor), T)) continue;
      /* Fragen: welche Sparrate für ein rundes Ziel; wie lange der Topf bei einer Wunschrente reicht */
      const Z = rund(G * z.aus(115, 150) / 100, 20 * D.s), SZ = Z / R.endwert(q, n0), W = rund(r * z.aus(118, 160) / 100, D.s), tW = R.reicht(G, W, q, vor), tB = R.reicht(K, P, q, !vor), rB = K / R.barwert(q, m, !vor);
      if (!isFinite(tW) || Math.abs(tW - G / W) < .8 || !isFinite(tB) || Math.abs(tB - K / P) < .3 || tB < 3 || !fern(SZ, S, .08)) continue;
      return { wer, zahltag, vor, seed, S, p, q, n0, G, n, r, rc, k, m, K, P, T, Z, SZ, W, tW, tB, rB, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, zahltag, seed]);
  }

  function fragen(s) {
    const { wer, vor, S, p, q, n0, G, n, rc, k, m, K, P, T, Z, SZ, W, tW, tB, rB, wahl } = s, L = [], neu = o => L.push(B.frage(o)), ich = wer.key, i = p / 100, t = v => tz(v), hoch = `${qt(p)}^{${n0}}`;
    [() => neu({ id: 'eingezahlt', wer: ich, frage: `${n0}-mal habe ich zu Silvester ${eur(S)} auf euer Konto gelegt. Wie viel habe ich insgesamt eingezahlt, ganz ohne Zinsen?`, soll: n0 * S, bekannt: [[G, 'der Betrag mit Zinsen'], [n * S, 'der Betrag für die Jahre im Kurhaus']],
        tipp: 'Es war jedes Mal derselbe Betrag.', weg: `$${n0}\\cdot ${t(S)}=${t(n0 * S)}$`, merke: `Eingezahlt wurden ${eur(n0 * S)}` }),
     () => neu({ id: 'erste', wer: ich, frage: `Meine allererste Einzahlung waren ${eur(S)}, die lag danach noch ${jahre(n0 - 1)} auf dem Konto. Was ist allein aus ihr geworden?`, soll: S * q ** (n0 - 1), bekannt: [[S * q ** n0, 'der Betrag nach einem Jahr mehr'], [S * (1 + (n0 - 1) * i), 'der Betrag ohne Zinsen auf die Zinsen'], [S * q ** (n0 - 1) - S, 'nur der Betrag der Zinsen'], [(n0 - 1) * S, 'die Summe der übrigen Einzahlungen']],
        tipp: `Das ist eine einzelne Zahlung. Jedes Jahr wird sie mit dem Zinsfaktor malgenommen.`, weg: `$${t(S)}\\cdot ${qt(p)}^{${n0 - 1}}\\approx ${t(cent(S * q ** (n0 - 1)))}$`, merke: `Aus der ersten Einzahlung wurden ${eur(cent(S * q ** (n0 - 1)))}` })][wahl[0]]();
    neu({ id: 'topf', wer: 'ewig', frage: `${n0} Einzahlungen zu je ${eur(S)}, jedes Jahr zu Silvester. Wie viel ist heute im Topf, direkt nach der letzten?`, soll: G, bekannt: [[n0 * S, 'der Betrag ohne Zinsen'], [S * R.endwert(q, n0, true), 'der Betrag, wenn zu Neujahr eingezahlt wird'], [S * R.barwert(q, n0), 'der Wert vor der ersten Einzahlung (Barwert)'], [S * q ** n0, 'der Wert einer einzigen Einzahlung'], [n0 * S * q ** n0, 'der Betrag, wenn alles von Anfang an da ist']],
      tipp: 'Gesucht ist der Endwert der Einzahlungen. Silvester heißt nachschüssig.', weg: `$${R.endT(p, S, n0)}\\approx ${t(G)}$`, merke: `Im Topf sind ${eur(G)}` });
    [() => neu({ id: 'sparrate', wert: GROSS, wer: 'moder', frage: `Mit der Akte war noch eine Kollegin da. Sie möchte nach ${n0} Einzahlungen ${eur(Z)} haben, auch zu Silvester und mit ${pz(p)}. Wie viel muss sie jedes Jahr einzahlen?`, soll: SZ, bekannt: [[Z / n0, 'der Betrag ohne Zinsen'], [SZ / q, 'der Betrag bei Einzahlung zu Neujahr'], [Z / R.barwert(q, n0), 'der Betrag, wenn das Geld schon da ist und ausgezahlt wird'], [S, `die Einzahlung ${ich === 'hexe' ? 'der Hexe' : ich === 'werwolf' ? 'des Werwolfs' : 'des Gespensts'}`], [Z / q ** n0, 'der Betrag für eine einzige Einzahlung']],
        tipp: 'Das Ziel ist der Endwert. Gesucht ist die jährliche Zahlung $r$.', weg: `$r=${R.endRateT(p, Z, n0)}\\approx ${t(cent(SZ))}$`, merke: `Für ${eur(Z)} wären ${eur(cent(SZ))} im Jahr nötig` }),
     () => neu({ id: 'wunschzeit', wert: GROSS, ...B.JAHRE, wer: 'moder', frage: `Im Antrag steht als Wunsch ${eur(W)} im Jahr, ausgezahlt jedes Jahr ${R.wann(vor)}. Wie viele Jahre würde der Topf dafür reichen?`, soll: tW, bekannt: [[G / W, 'die Zeit ohne Zinsen'], [R.reicht(G, W, q, !vor), `die Zeit bei Auszahlung ${R.wann(!vor)}`], [R.dauert(G, W, q, vor), 'die Zeit, um so viel anzusparen'], [n, 'die Zeit im Kurhaus']],
        tipp: `Der Topf ist der Barwert. Gesucht ist $n$, ausgezahlt wird ${R.art(vor)}.`, weg: R.barZeit(p, G, W, vor, tW), merke: `${eur(W)} im Jahr gäbe es nur ${kurz(tW, 1)}${NB}Jahre lang` })][wahl[2]]();
    [() => neu({ id: 'zinsjahr', wer: 'klamm', frage: `Klamm, Bankenaufsicht. Ihr Topf arbeitet ja nachts weiter. Wie viele Euro Zinsen bringen die ${eur(G)} in einem Jahr, wenn niemand etwas herausnimmt?`, soll: G * i, bekannt: [[G * q, 'der Topf mit den Zinsen zusammen'], [S * i, 'der Betrag für eine einzige Einzahlung'], [G - n0 * S, 'der Betrag aller Zinsen bis heute']],
        tipp: `Das sind ${pz(p)} vom Topf.`, weg: `$${t(G)}\\cdot ${t(i)}\\approx ${t(cent(G * i))}$`, merke: `Im ersten Jahr bringt der Topf bis zu ${eur(cent(G * i))} Zinsen` }),
     () => neu({ id: 'geschenkt', wer: 'klamm', frage: `Klamm, Bankenaufsicht. Im Topf ist mehr, als eingezahlt wurde. Wie viel davon sind Zinsen?`, soll: G - n0 * S, bekannt: [[n0 * S, 'der eingezahlte Betrag'], [G, 'der ganze Topf'], [G - S, 'der Topf ohne eine einzige Einzahlung'], [G * i, 'der Betrag der Zinsen im nächsten Jahr']],
        tipp: `Eingezahlt wurden ${n0}-mal ${eur(S)}. Der Rest sind Zinsen.`, weg: `$${t(G)}-${n0}\\cdot ${t(S)}${B.gl(G - n0 * S)}${t(cent(G - n0 * S))}$`, merke: `Davon sind ${eur(cent(G - n0 * S))} Zinsen` })][wahl[3]]();

    /* ---------- das Kurhaus wird teurer ---------- */
    const v2 = o => neu({ zwei: true, ...o });
    v2({ id: 'nochda', wer: 'ewig', frage: `Im Topf ist genau so viel, dass er noch für ${jahre(m)} Rente reicht: ${eur(rc)} im Jahr, wie bisher ${R.wann(vor)}. Wie viel ist das heute?`, soll: K, bekannt: [[m * rc, 'die Summe aller Zahlungen ohne Zinsen'], [rc * R.barwert(q, m, !vor), `der Betrag bei Auszahlung ${R.wann(!vor)}`], [rc * R.endwert(q, m, vor), 'der Betrag am Ende statt heute'], [G - k * rc, 'der Topf vom Anfang weniger alle Zahlungen, ohne Zinsen'], [rc * R.barwert(q, n, vor), 'der Topf vom Anfang']],
      tipp: `Gesucht ist, was ${m} Zahlungen heute wert sind, also der Barwert. Gezahlt wird ${R.art(vor)}.`, weg: `$${R.barT(p, rc, m, vor)}\\approx ${t(cent(K))}$`, merke: `Im Topf sind noch ${eur(cent(K))}` });
    [() => v2({ id: 'reichtneu', wert: GROSS, ...B.JAHRE, wer: ich, frage: `Und wenn ich einfach bleibe und den neuen Preis zahle, also ${eur(P)} jedes Jahr ${R.wann(!vor)}? Wie viele Jahre reicht dann, was heute im Topf ist?`, soll: tB, bekannt: [[K / P, 'die Zeit ohne Zinsen'], [R.reicht(K, P, q, vor), `die Zeit bei Zahlung ${R.wann(vor)}`], [m, 'die Zeit beim alten Preis'], [R.reicht(G, P, q, !vor), 'die Zeit mit dem Topf vom Anfang']],
        tipp: `Was heute im Topf ist, ist der Barwert. Gesucht ist $n$, gezahlt wird jetzt ${R.art(!vor)}.`, weg: R.barZeit(p, cent(K), P, !vor, tB), merke: `Zum neuen Preis reicht der Topf nur ${kurz(tB, 1)}${NB}Jahre` }),
     () => v2({ id: 'renteneu', wert: GROSS, wer: ich, frage: `Und wenn ich nichts dazulege? Wie viel Rente im Jahr ist dann noch drin, ${m}-mal und jetzt ${R.wann(!vor)}?`, soll: rB, bekannt: [[K / m, 'der Betrag ohne Zinsen'], [rc, 'die alte Rente mit dem alten Zahltag'], [P, 'der neue Preis'], [K / R.endwert(q, m, !vor), 'der Betrag, der eingezahlt werden müsste, um den Topf anzusparen']],
        tipp: `Was heute im Topf ist, ist der Barwert. Gesucht ist $r$, gezahlt wird jetzt ${R.art(!vor)}.`, weg: `$r=${R.barRateT(p, cent(K), m, !vor)}\\approx ${t(cent(rB))}$`, merke: `Ohne Zuschuss wären ${eur(cent(rB))} im Jahr drin` })][wahl[5]]();
    [() => v2({ id: 'mehrpreis', wer: 'klamm', frage: `Die Aufsicht hat eine Frage zur Rechnung. Wie viel mehr kostet das Kurhaus jetzt im Jahr als bisher?`, soll: P - rc, bekannt: [[P, 'der ganze neue Preis'], [m * (P - rc), 'der Betrag für alle Jahre zusammen'], [P + rc, 'die Summe aus altem und neuem Preis']],
        tipp: 'Vergleiche den neuen Preis mit der alten Rente.', weg: `$${t(P)}-${t(rc)}${B.gl(P - rc)}${t(cent(P - rc))}$`, merke: `Das Kurhaus kostet ${eur(cent(P - rc))} mehr im Jahr` }),
     () => v2({ id: 'prozent', ...B.PROZENT, wer: 'klamm', frage: `Die Aufsicht hat eine Frage zur Rechnung. Um wie viel Prozent ist das Kurhaus teurer geworden?`, soll: 100 * (P / rc - 1), bekannt: [[100 * P / rc, 'der neue Preis in Prozent vom alten'], [100 * (1 - rc / P), 'der Unterschied, gemessen am neuen Preis'], [P / rc - 1, 'der Unterschied als Dezimalzahl']],
        tipp: 'Vergleiche den Unterschied mit dem alten Preis.', weg: `$\\left(\\frac{${t(P)}}{${t(rc)}}-1\\right)\\cdot 100\\approx ${tz(100 * (P / rc - 1), 2)}$`, merke: `Der Preis ist um ${kurz(100 * (P / rc - 1), 2)}${NB}% gestiegen` })][wahl[6]]();
    v2({ id: 'monat', wer: ich, frage: `${eur(P)} im Jahr klingt nach viel, aber dafür gibt es auch Moorbäder. Wie viel ist das im Monat?`, soll: P / 12, bekannt: [[P * 12, 'der Betrag für zwölf Jahre'], [rc / 12, 'der Betrag beim alten Preis'], [P / 10, 'ein Zehntel davon'], [P / 52, 'der Betrag für eine Woche']],
      tipp: 'Ein Jahr hat zwölf Monate.', weg: `$${t(P)}:12${B.gl(P / 12)}${t(cent(P / 12))}$`, merke: `Der neue Preis sind ${eur(cent(P / 12))} im Monat` });
    return L;
  }

  const E1 = {
    id: 'rente', soll: s => s.r, rat: s => s.G / s.n, schlecht: s => cent(s.G / s.n), werte: (s, x) => ({ x, stufe: B.stufe(x, s.r), k: R.konto(s.G, x, s.q, s.n, s.vor) }),
    fehler: s => ({ Phisto: s.G / s.n, 'wie die Einzahlung': s.S, 'aus dem Endwert': s.G / R.endwert(s.q, s.n, s.vor), 'anderer Zahltag': s.G / R.barwert(s.q, s.n, !s.vor) }),
    bericht(s, e) {
      const { G, n, r, vor, p, q, wer } = s, gut = e.stufe === 'gut', zuviel = e.x > r, ende = v => { const c = R.konto(G, v, q, n, vor); return c.leer != null && c.voll < n ? `leer nach ${c.voll}${NB}${c.voll === 1 ? 'Zahlung' : 'Zahlungen'}` : c.rest > .004 * G ? `${d0(c.rest)} übrig` : 'genau leer'; };
      const g = gut ? '' : B.grund(e.x, [[G / n, 'Das war Phistos Vorschlag. Er hat verschwiegen, dass der Topf weiter Zinsen bringt.'], [G / R.barwert(q, n, !vor), `Das passt bei Auszahlung ${R.wann(!vor)}.`], [G / R.endwert(q, n, vor), 'Damit würde der Topf erst angespart.']], zuviel ? 'So viel gibt der Topf nicht her.' : 'Es wäre mehr drin gewesen.');
      return { kopf: gut ? 'Die Kur kann beginnen.' : zuviel ? e.stufe === 'brauchbar' ? 'Am Ende wird es knapp.' : 'Der Topf ist viel zu früh leer.' : e.stufe === 'brauchbar' ? 'Es bleibt etwas liegen.' : 'Sparsamer als nötig.', wahl: `Du sagst ${eur(e.x)} im Jahr zu. ${g}`,
        satz: gut ? `Nach ${n} Zahlungen ist der Topf genau leer, und ${wer.der} hat jede Nacht durchgeschlafen.` : zuviel ? `Nach ${e.k.voll}${NB}vollen Zahlungen reicht der Topf nicht mehr. Geplant waren ${n}.` : `Nach ${n} Zahlungen sind noch ${d0(e.k.rest)} im Topf. Davon hatte ${wer.der} im Kurhaus nichts.`,
        titel: 'Welche Rente passt zum Topf?', spalten: ['', 'im Jahr', `nach ${jahren(n)}`], zeilen: B.tabelle([[e.x, 'deine Rente'], [r, 'passt'], [G / n, 'Phisto']], v => eur(cent(v)), v => [ende(v)], 'deine Rente', 'passt'),
        rechnung: `Der Topf ist der Barwert, gezahlt wird ${R.art(vor)}:${B.rweg(`r=${R.barRateT(p, G, n, vor)}\\approx ${tz(cent(r))}`)}` };
    },
  };
  const E2 = {
    id: 'topf', soll: s => s.T, rat: s => s.m * s.P, schlecht: s => s.m * s.P, werte: (s, x) => ({ x, stufe: B.stufe(x, s.T), k: R.konto(x, s.P, s.q, s.m, !s.vor) }),
    fehler: s => ({ Phisto: s.m * s.P, 'was da ist': s.K, 'alter Preis ohne Zinsen': s.m * s.rc, 'Endwert statt Barwert': s.P * R.endwert(s.q, s.m, !s.vor), 'alter Zahltag': s.P * R.barwert(s.q, s.m, s.vor) }),
    bericht(s, e) {
      const { m, P, T, K, vor, p, q, wer } = s, gut = e.stufe === 'gut', zuviel = e.x > T, fehlt = T - K, dazu = v => v > K ? `${d0(v - K)} dazu` : 'nichts dazu';
      const g = gut ? '' : B.grund(e.x, [[m * P, 'Das war Phistos Summe. Der Topf bringt aber auch in diesen Jahren Zinsen.'], [K, 'So viel ist schon da. Es reicht aber nur für den alten Preis.'], [P * R.barwert(q, m, vor), `Das passt beim alten Zahltag. Gezahlt wird jetzt aber ${R.wann(!vor)}.`], [P * R.endwert(q, m, !vor), 'Das ist der Wert am Ende. Gebraucht wird er heute.']], zuviel ? 'Das ist mehr als nötig.' : 'Das ist zu wenig.');
      return { kopf: gut ? 'Verlängert bis zum letzten Tag.' : zuviel ? e.stufe === 'brauchbar' ? 'Es bleibt etwas übrig.' : 'Viel mehr, als das Kurhaus braucht.' : e.stufe === 'brauchbar' ? 'Es fehlt ein kleiner Rest.' : 'Das Zimmer wird zu früh geräumt.', wahl: `Heute sollen ${eur(e.x)} im Topf sein. ${g}`,
        satz: gut ? `Das Haus legt ${d0(fehlt)} dazu, und der Topf reicht für alle ${m} Zahlungen.` : zuviel ? `Nach ${m} Zahlungen liegen noch ${d0(e.k.rest)} im Topf. So viel musste das Haus nicht dazulegen.` : `Nach ${e.k.voll}${NB}vollen ${e.k.voll === 1 ? 'Zahlung' : 'Zahlungen'} ist Schluss. Dann steht ${wer.der} mit dem Koffer im Nebel.`,
        titel: `Was braucht das Kurhaus für ${jahre(m)}?`, spalten: ['', 'im Topf', 'das Haus legt'], zeilen: B.tabelle([[e.x, 'dein Topf'], [T, 'passt'], [m * P, 'Phisto'], [K, 'schon da']], v => eur(cent(v)), v => [dazu(v)], 'dein Topf', 'passt'),
        rechnung: `Gesucht ist der Barwert, gezahlt wird jetzt ${R.art(!vor)}:${B.rweg(`${R.barT(p, P, m, !vor)}\\approx ${tz(cent(T))}`)}` };
    },
  };
  const partie = (key, seed, wunsch, letzte) => ziehe(key, Kern.fall(FAELLE, seed, wunsch, letzte).zahltag, seed);
  return { LEUTE, FAELLE, KUNDEN: B.KURHAUS, ziehe, partie, fragen, rueckmeldung: B.rueckmeldung, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Rente867;
