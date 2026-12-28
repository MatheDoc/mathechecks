'use strict';
/* Der Pakt, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, klienten.js, renten.js und bank.js.
   K0: Kredit, n Jahre, A: Annuität auf Cent. muster: Phistos Tilgungsplan mit ein bis drei falschen Zeilen, auf ganze Euro.
   Im Jahr k ist nur eine Zahl lesbar: Zk (Zinsen) oder Tk (Tilgung). Ra: Restschuld am Anfang, E am Ende von Jahr k. */
const Pakt = (() => {
  const { NB, zufall, eur, tz, GROSS } = Kern, { jahre, jahren, pz, fak, qt } = Klienten, B = Bank, { cent, rund, d0, fern, faktor, rest } = B;
  const LEUTE = { ...B.PERSONAL, schausteller: 'Der Schausteller', kapitaenin: 'Die Kapitänin', graefin: 'Die Gräfin' };
  const FAELLE = { lesbar: ['zinsen', 'tilgung'] };
  const ZAHLEN = { bahn: { K: [48000, 78000, 1000], n: [8, 13], s: 500 }, schiff: { K: [480000, 780000, 10000], n: [11, 17], s: 5000 }, schloss: { K: [4800000, 7800000, 100000], n: [14, 20], s: 50000 } };
  /* Die Restschulden stimmen immer. art: 'zins' (Zinsen vom Vorjahr), 'tausch' (Zinsen und Tilgung vertauscht), 'mehr' (Tilgung und Zinsen ergeben mehr als die Annuität) */
  function muster(z, D) {
    const K = z.aus(...D.K), n = z.aus(9, 14), p = z.aus(12, 24) / 4, i = p / 100, A = Math.round(K * faktor(fak(p), n)), Z = []; let r = K;
    const falsch = z.aus(1, 3), nr = [1, 2, 3, 4, 5].sort(() => z.r() - .5).slice(0, falsch);
    for (let j = 1; j <= 5; j++) { const zi = Math.round(r * i), t = A - zi; Z.push({ nr: j, a: r, z: zi, t, e: r - t, w: [zi, t], art: '' }); r -= t; }
    for (const j of nr) { const c = Z[j - 1], art = z.einer(j > 1 ? ['zins', 'tausch', 'mehr'] : ['tausch', 'mehr']); if (Math.abs(c.t - c.z) < .15 * A) return null; c.art = art; if (art === 'zins') { c.z = Z[j - 2].w[0]; c.t = A - c.z; } else if (art === 'tausch') [c.z, c.t] = [c.t, c.z]; else c.z = Math.round(c.a * (i + .01)); }
    return { K, n, p, A, Z };
  }
  function ziehe(key, lesbar, seed) {
    const wer = B.KELLER.find(k => k.key === key), D = ZAHLEN[key], z = zufall(seed);
    for (let i = 0; i < 100000; i++) {
      const K0 = z.aus(...D.K), n = z.aus(...D.n), p = z.aus(14, 26) / 4, q = fak(p), Aw = K0 * faktor(q, n), A = cent(Aw), rat = K0 / n + K0 * (q - 1); if (![rat, K0 / n, K0 * (q - 1), K0 * q / n].every(v => fern(v, Aw))) continue;
      const k = z.aus(3, n - 3), Ra = rest(K0, q, A, k - 1), Zk = cent(Ra * (q - 1)), Tk = cent(A - Zk), RaL = Zk / (q - 1), E = RaL - Tk, offen = n - k, rat2 = offen * A;
      if (![rat2, RaL, RaL - A, RaL - Zk, K0 - k * K0 / n, RaL * q].every(v => fern(v, E, .025))) continue;
      const a1 = rund(Aw * z.aus(105, 125) / 100, D.s / 5), M = muster(z, D); if (!M || M.K === K0) continue;
      return { wer, lesbar, seed, K0, n, p, q, A, Aw, rat, k, Zk, Tk, Ra: RaL, E, offen, rat2, a1, M, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, lesbar, seed]);
  }

  function fragen(s) {
    const { wer, lesbar, K0, n, p, q, A, k, Zk, Tk, Ra, E, offen, a1, M, wahl } = s, L = [], neu = o => L.push(B.frage(o)), ich = wer.wer, i = p / 100, t = v => tz(v), zi = K0 * i;
    neu({ id: 'zins1', wer: ich, frage: `Bevor ich etwas unterschreibe: Wie viele Euro Zinsen fallen im ersten Jahr für die ${eur(K0)} an?`, soll: zi, bekannt: [[K0 * q, 'der Kredit mit den Zinsen zusammen'], [K0 / n, 'der Kredit, auf die Jahre verteilt'], [n * zi, 'der Betrag für die ganze Laufzeit']],
      tipp: `Das sind ${pz(p)} von dem, was am Jahresanfang offen ist.`, weg: `$${t(K0)}\\cdot ${t(i)}${B.gl(zi)}${t(cent(zi))}$`, merke: `Im ersten Jahr fallen ${eur(cent(zi))} Zinsen an` });
    [() => neu({ id: 'tilgung1', wer: 'ewig', frage: `Angenommen, es werden jedes Jahr zu Silvester ${eur(a1)} gezahlt. Wie viel davon senkt im ersten Jahr wirklich die Schulden?`, soll: a1 - zi, bekannt: [[a1, 'die ganze Zahlung'], [zi, 'der Betrag der Zinsen'], [K0 - a1 + zi, 'die Restschuld nach einem Jahr'], [a1 + zi, 'die Summe aus Zahlung und Zinsen']],
        tipp: 'Von der Zahlung gehen zuerst die Zinsen ab. Der Rest ist Tilgung.', weg: `$${t(a1)}-${t(cent(zi))}${B.gl(a1 - zi)}${t(cent(a1 - zi))}$`, merke: `Bei ${eur(a1)} werden im ersten Jahr ${eur(cent(a1 - zi))} getilgt` }),
     () => neu({ id: 'nachjahr', wer: 'ewig', frage: `Angenommen, es werden jedes Jahr zu Silvester ${eur(a1)} gezahlt. Wie viel ist nach dem ersten Jahr noch offen?`, soll: K0 * q - a1, bekannt: [[K0 - a1, 'der Betrag, wenn die ganze Zahlung die Schulden senkt'], [K0 * q, 'der Betrag vor der Zahlung'], [a1 - zi, 'nur die Tilgung'], [(K0 - a1) * q, 'der Betrag, wenn zuerst gezahlt wird']],
        tipp: 'Erst kommen die Zinsen dazu, dann geht die Zahlung ab.', weg: `$${t(K0)}\\cdot ${qt(p)}-${t(a1)}${B.gl(K0 * q - a1)}${t(cent(K0 * q - a1))}$`, merke: `Bei ${eur(a1)} sind nach einem Jahr noch ${eur(cent(K0 * q - a1))} offen` })][wahl[1]]();
    neu({ id: 'zeilen', wert: GROSS, wer: 'moder', antippen: true, dinge: ['Zeile', 'Zeilen'], einheit: '', tol: 0, soll: M.Z.filter(c => c.art).map(c => c.nr), frage: 'Herr Phisto hat zum Vergleich einen alten Tilgungsplan dagelassen. Die Restschulden habe ich geprüft, die stimmen. In welchen Zeilen ist etwas anderes falsch?',
      tipp: `Prüfe in jeder Zeile: Sind die Zinsen ${pz(M.p)} von der Restschuld am Anfang? Und ergeben Zinsen und Tilgung zusammen die Annuität?`,
      weg: M.Z.map(c => `Jahr${NB}${c.nr}: $${t(c.a)}\\cdot ${t(M.p / 100)}\\approx ${t(c.w[0])}$ Zinsen, Tilgung $${t(c.w[1])}$, ${c.art ? 'falsch eingetragen' : 'stimmt'}.`).join('<br>'), merke: `Phistos Plan ist falsch in Jahr ${Kern.und(M.Z.filter(c => c.art).map(c => c.nr))}` });
    [() => neu({ id: 'nurzinsen', wer: 'klamm', frage: `Klamm, Bankenaufsicht. Es gab hier schon Verträge, da wurden nur die Zinsen gezahlt und nie getilgt. Wie viel kämen so in ${jahren(n)} zusammen?`, soll: n * zi, bekannt: [[zi, 'der Betrag für ein Jahr'], [n * zi + K0, 'der Betrag mit dem Kredit zusammen'], [K0 * q ** n - K0, 'der Betrag, wenn auch die Zinsen offen bleiben']],
        tipp: 'Ohne Tilgung bleibt die Schuld gleich, also auch die Zinsen.', weg: `$${n}\\cdot ${t(cent(zi))}${B.gl(n * zi)}${t(cent(n * zi))}$`, merke: `Nur Zinsen: ${eur(cent(n * zi))} in ${jahren(n)}, und die Schuld bleibt` }),
     () => neu({ id: 'nichts', wer: 'klamm', frage: `Klamm, Bankenaufsicht. Was wäre, wenn hier jemand gar nichts zahlt? Auf welchen Betrag wachsen die Schulden dann in ${jahren(n)}?`, soll: K0 * q ** n, bekannt: [[K0 * (1 + n * i), 'der Betrag ohne Zinsen auf die Zinsen'], [K0 * q ** n - K0, 'nur der Betrag der Zinsen'], [n * zi, 'der Betrag der Zinsen, wenn die Schuld gleich bleibt']],
        tipp: 'Schulden wachsen wie ein Guthaben, mit Zinseszins.', weg: `$${t(K0)}\\cdot ${qt(p)}^{${n}}\\approx ${t(cent(K0 * q ** n))}$`, merke: `Ohne Zahlung wären es nach ${jahren(n)} ${eur(cent(K0 * q ** n))}` })][wahl[3]]();

    /* ---------- der Plan hat Brandlöcher ---------- */
    const v2 = o => neu({ zwei: true, ...o });
    if (lesbar === 'zinsen') v2({ id: 'tilgungk', wer: ich, frage: `Jedes Jahr zahle ich dieselbe Annuität. Wie viel davon war in Jahr ${k} Tilgung?`, soll: Tk, bekannt: [[A, 'die ganze Annuität'], [Zk, 'der Betrag der Zinsen'], [A + Zk, 'die Summe aus Annuität und Zinsen'], [A - zi, 'die Tilgung im ersten Jahr']],
      tipp: 'Die Annuität besteht aus Zinsen und Tilgung.', weg: `$${t(A)}-${t(Zk)}=${t(Tk)}$`, merke: `Tilgung in Jahr ${k}: ${eur(Tk)}` });
    else v2({ id: 'zinsenk', wer: ich, frage: `Jedes Jahr zahle ich dieselbe Annuität. Wie viel davon waren in Jahr ${k} Zinsen?`, soll: Zk, bekannt: [[A, 'die ganze Annuität'], [Tk, 'die Tilgung'], [A + Tk, 'die Summe aus Annuität und Tilgung'], [zi, 'der Betrag der Zinsen im ersten Jahr']],
      tipp: 'Die Annuität besteht aus Zinsen und Tilgung.', weg: `$${t(A)}-${t(Tk)}=${t(Zk)}$`, merke: `Zinsen in Jahr ${k}: ${eur(Zk)}` });
    v2({ id: 'anfangk', wert: GROSS, wer: 'moder', frage: `Die Zinsen in Jahr ${k} waren ${eur(Zk)}, und der Zinssatz ist ${pz(p)}. Wie viel war dann am Anfang von Jahr ${k} noch offen?`, soll: Ra, tol: Math.max(1, .3 / (q - 1)), hinweis: 'Auf den Euro genau genügt.', bekannt: [[Zk * i, 'der Betrag der Zinsen auf die Zinsen'], [E, 'die Restschuld am Ende von diesem Jahr'], [K0 - (k - 1) * A, 'der Kredit weniger alle Zahlungen'], [Zk * p, 'die Zinsen mal dem Zinssatz'], [A / i, 'der Betrag, für den die ganze Annuität nur Zinsen wäre']],
      tipp: `Die Zinsen sind ${pz(p)} von der Restschuld am Jahresanfang. Rechne rückwärts.`, weg: `$\\frac{${t(Zk)}}{${t(i)}}\\approx ${t(cent(Ra))}$`, merke: `Am Anfang von Jahr ${k} waren ${eur(cent(Ra))} offen` });
    [() => v2({ id: 'gezahlt', wer: 'klamm', frage: `Fürs Protokoll: Wie viel hat ${wer.der} in den ${jahren(k)} bis heute insgesamt gezahlt?`, soll: k * A, bekannt: [[A, 'der Betrag für ein Jahr'], [offen * A, 'der Betrag aller Zahlungen, die noch kommen'], [n * A, 'der Betrag für die ganze Laufzeit']],
        tipp: 'Es war jedes Jahr dieselbe Annuität.', weg: `$${k}\\cdot ${t(A)}${B.gl(k * A)}${t(cent(k * A))}$`, merke: `Bis heute gezahlt: ${eur(cent(k * A))}` }),
     () => v2({ id: 'tilgungnaechste', wer: 'klamm', frage: `Fürs Protokoll: Die Tilgung wächst jedes Jahr mit dem Zinsfaktor. Wie hoch wäre sie dann in Jahr ${k + 1}, wenn der Pakt weiterliefe?`, soll: Tk * q, bekannt: [[Tk, `die Tilgung in Jahr ${k}`], [Tk * i, 'nur der Zuwachs'], [Zk * q, 'der Betrag der Zinsen mal dem Zinsfaktor'], [A - Tk * q, 'der Betrag der Zinsen im nächsten Jahr']],
        tipp: `Nimm die Tilgung aus Jahr ${k}. Der Zinsfaktor ist $${qt(p)}$.`, weg: `$${t(Tk)}\\cdot ${qt(p)}\\approx ${t(cent(Tk * q))}$`, merke: `Jahr ${k + 1} hätte ${eur(cent(Tk * q))} Tilgung gebracht` })][wahl[6]]();
    v2({ id: 'gesparte', wer: ich, einheit: 'Zahlungen', tol: 0, frage: `Der Pakt sollte ${jahre(n)} laufen. Wie viele Zahlungen fallen weg, wenn ich heute alles zurückzahle?`, soll: offen, bekannt: [[k, 'die Zahl der Zahlungen, die schon vorbei sind'], [n, 'die Zahl aller Zahlungen'], [n + k, 'die Summe der beiden Zahlen']],
      tipp: `Gezahlt wird einmal im Jahr, und die Zahlung in Jahr ${k} ist schon weg.`, weg: `$${n}-${k}=${offen}$`, merke: `Ohne den Pakt entfallen ${offen}${NB}Zahlungen` });
    return L;
  }

  const neben = v => { const r = Math.round(v); return r ? (r > 0 ? '+' : '') + eur(r, 0) : 'genau'; };
  const E1 = {
    id: 'annuitaet', soll: s => s.Aw, rat: s => s.rat, schlecht: s => cent(s.rat), werte: (s, x) => ({ x, stufe: B.stufe(x, s.Aw), ende: rest(s.K0, s.q, x, s.n) }),
    fehler: s => ({ Phisto: s.rat, 'ohne Zinsen': s.K0 / s.n, 'nur Zinsen': s.K0 * (s.q - 1), 'einmal Zinsen': s.K0 * s.q / s.n }),
    bericht(s, e) {
      const { K0, n, p, q, Aw, rat, wer } = s, gut = e.stufe === 'gut', d = n * (e.x - Aw), g = gut ? '' : B.grund(e.x, [[rat, 'Das war Phistos Vorschlag. Er hat verschwiegen, dass die Zinsen jedes Jahr sinken, weil die Schulden sinken.'], [K0 / n, 'Da fehlen die Zinsen.'], [K0 * (q - 1), 'Das sind nur die Zinsen. So wird nie etwas getilgt.']], e.x > Aw ? 'Weniger hätte gereicht.' : 'Das ist zu wenig.');
      const nach = v => { const r = rest(K0, q, v, n); return Math.abs(r) < .002 * K0 ? 'abbezahlt' : r > 0 ? `${d0(r)} offen` : `${d0(n * (v - Aw))} zu viel`; };
      return { kopf: gut ? 'Der Pakt ist fair.' : e.x > Aw ? e.stufe === 'brauchbar' ? 'Etwas zu viel versprochen.' : 'Phisto reibt sich die Hände.' : e.stufe === 'brauchbar' ? 'Am Ende bleibt etwas offen.' : 'Am Ende ist noch viel offen.', wahl: `Im Pakt steht eine Annuität von ${eur(e.x)}. ${g}`,
        satz: gut ? `Nach ${jahren(n)} ist genau alles abbezahlt. Die Seele stand nie zur Debatte.` : e.x > Aw ? `In ${jahren(n)} sind das zusammen ${d0(d)} mehr als nötig.` : `Nach ${jahren(n)} sind noch ${d0(e.ende)} offen. Dafür hätte Phisto schon einen Anschlussvertrag.`,
        titel: `Welche Annuität passt zu ${jahren(n)}?`, spalten: ['', 'im Jahr', `nach ${jahren(n)}`], zeilen: B.tabelle([[e.x, 'deine Annuität'], [Aw, 'passt'], [rat, 'Phisto']], v => eur(cent(v)), v => [nach(v)], 'deine Annuität', 'passt'),
        rechnung: `Annuitätenformel:${B.rweg(`A=\\dfrac{${tz(K0)}\\cdot ${qt(p)}^{${n}}\\cdot ${tz(p / 100)}}{${qt(p)}^{${n}}-1}\\approx ${tz(cent(Aw))}`)}` };
    },
  };
  /* dicht liegende Fehler: hier zählt nur bis 2 % als brauchbar */
  const E2 = {
    id: 'abloese', soll: s => s.E, rat: s => s.rat2, schlecht: s => cent(s.rat2), werte: (s, x) => ({ x, stufe: B.stufe(x, s.E, .02), d: x - s.E }),
    fehler: s => ({ Phisto: s.rat2, 'Anfang statt Ende': s.Ra, 'ganze Annuität getilgt': s.Ra - s.A, 'Zinsen abgezogen': s.Ra - s.Zk, 'gleichmäßig getilgt': s.K0 - s.k * s.K0 / s.n }),
    bericht(s, e) {
      const { A, k, Zk, Tk, Ra, E, offen, rat2, wer } = s, gut = e.stufe === 'gut', g = gut ? '' : B.grund(e.x, [[rat2, 'Das war Phistos Rechnung. In den Zahlungen stecken aber Zinsen für Jahre, die es nicht mehr gibt.'], [Ra, `So viel war am Anfang von Jahr ${k} offen. Die Zahlung zu Silvester fehlt noch.`], [Ra - A, 'Da tilgt die ganze Annuität. Ein Teil davon sind aber Zinsen.'], [Ra - Zk, 'Da wurden die Zinsen abgezogen. Die Schulden senkt aber die Tilgung.']], e.d > 0 ? 'So viel ist nicht mehr offen.' : 'Es ist noch mehr offen.');
      return { kopf: gut ? 'Der Pakt geht in Flammen auf, ganz planmäßig.' : e.stufe === 'brauchbar' ? 'Frau Klamm rechnet noch einmal nach.' : e.d > 0 ? 'Phisto nimmt es gern.' : 'Phisto hält den Pakt fest.', wahl: `Du zahlst ${eur(e.x)} auf den Tisch. ${g}`,
        satz: gut ? `Mehr ist nicht offen. ${offen}${NB}Zahlungen fallen weg und mit ihnen ${d0(rat2 - E)} Zinsen.` : e.d > 0 ? `Offen waren nur ${d0(E)}. ${B.gross(wer.der)} hätte ${d0(e.d)} verschenkt.` : `Offen sind ${d0(E)}. Es fehlen noch ${d0(-e.d)}.`,
        titel: `Was ist nach Jahr ${k} noch offen?`, spalten: ['', 'Betrag', 'neben dem Plan'], zeilen: B.tabelle([[e.x, 'deine Summe'], [E, 'Restschuld'], [rat2, 'Phisto']], v => eur(cent(v)), v => [neben(v - E)], 'deine Summe', 'Restschuld'),
        rechnung: `Restschuld am Jahresanfang weniger Tilgung: $${tz(cent(Ra))}-${tz(Tk)}=${tz(cent(cent(Ra) - Tk))}$.` };
    },
  };
  const partie = (key, seed, wunsch, letzte) => ziehe(key, Kern.fall(FAELLE, seed, wunsch, letzte).lesbar, seed);
  return { LEUTE, FAELLE, KUNDEN: B.KELLER, ziehe, partie, fragen, rueckmeldung: B.rueckmeldung, rest, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Pakt;
