'use strict';
/* Das Porträt, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, klienten.js, renten.js und bank.js.
   Das Museum zahlt heute M. Vier Gebote zahlen W in n Jahren, heute sind sie h wert. Dann kommt ein Sammler mit zwei Zahlungen, W1 in n1 und W2 in n2 Jahren, zusammen heute H wert.
   Das Museum zieht auf G nach. Phisto verspricht, aus G in t Jahren X zu machen: Das sind p3 % im Jahr. */
const Portraet = (() => {
  const { NB, zufall, eur, tz, GROSS } = Kern, { jahre, jahren, pz, fak, qt, kurz } = Klienten, B = Bank, { cent, rund, d0, fern } = B, ln = Math.log;
  /* dieselbe Kundschaft wie in „Bitte wecken“, hier mit ihrem Bild */
  const BILD = { baron: ['Museum bietet rund 1 200 €', 'Gemalt ohne Spiegel, also aus dem Gedächtnis. Er findet sich gut getroffen.'], koenigin: ['Museum bietet rund 12 000 €', 'Streng von der Seite gemalt, so war es damals Mode. Ein Fuß ist nicht fertig geworden.'], drache: ['Museum bietet rund 480 000 €', 'Das größte Bild im Haus. Mehr als der Kopf passte trotzdem nicht auf die Leinwand.'] };
  const KUNDEN = B.HALLE.map(k => ({ ...k, unter: B.euro(BILD[k.key][0]), text: BILD[k.key][1] }));
  const LEUTE = { ...B.PERSONAL, baron: 'Der Baron', koenigin: 'Die Königin', drache: 'Der Drache' };
  /* hoch: Das Gebot mit der höchsten Summe ist heute das beste oder weniger wert als das Museum */
  const FAELLE = { hoch: ['bestes', 'schlechtes'] };
  const ZAHLEN = { baron: { M: [900, 1600, 50], s: 50 }, koenigin: { M: [9000, 16000, 500], s: 500 }, drache: { M: [360000, 640000, 10000], s: 10000 } };
  const stufeP = (x, p) => Math.abs(x - p) <= .0101 ? 'gut' : Math.abs(x - p) <= .05 * p ? 'brauchbar' : 'daneben';
  function ziehe(key, hoch, seed) {
    const wer = B.HALLE.find(k => k.key === key), D = ZAHLEN[key], z = zufall(seed);
    for (let i = 0; i < 200000; i++) {
      const M = z.aus(...D.M), p = z.aus(9, 19) / 4, q = fak(p), nn = new Set(); while (nn.size < 4) nn.add(z.aus(6, 45));
      const G4 = [...nn].map(n => { const W = rund(M * z.einer([.62, .7, .78, .85, .91, 1.09, 1.15, 1.22, 1.3]) * q ** n, D.s); return { W, n, h: W / q ** n }; }); if (!G4.every(g => fern(g.h, M, .06) && g.W > 1.1 * M)) continue;
      const besser = G4.filter(g => g.h > M).length, top = [...G4].sort((a, b) => b.W - a.W); if (besser < 1 || besser > 3 || top[0].W < 1.15 * top[1].W || top[0].W > 9 * M) continue;
      if (hoch === 'bestes' ? top[0].h !== Math.max(...G4.map(g => g.h)) : top[0].h > M) continue;
      const gebote = G4.map((g, j) => ({ ...g, nr: j + 1 })), oben = gebote.find(g => g.W === top[0].W), besteH = Math.max(...G4.map(g => g.h));
      const n1 = z.aus(3, 9), n2 = n1 + z.aus(6, 16), W1 = rund(M * z.aus(5, 9) / 10, D.s), W2 = rund(M * z.aus(9, 18) / 10, D.s), h1 = W1 / q ** n1, h2 = W2 / q ** n2, H = h1 + h2;
      if (H < 1.06 * besteH || H > 1.9 * M || ![W1 + W2, h1, h2, (W1 + W2) / q ** n2, (W1 + W2) / q ** n1, W1 + h2, h1 + W2 / q ** (n2 - n1), W1 * (1 - n1 * p / 100) + W2 * (1 - n2 * p / 100)].every(v => fern(v, H))) continue;
      const G = Math.ceil(H / D.s) * D.s, t = z.aus(16, 34), ziel = p + z.aus(45, 170) / 100, X = rund(G * fak(ziel) ** t, D.s), p3 = 100 * ((X / G) ** (1 / t) - 1), lin = 100 * (X / G - 1) / t, dauer = ln(X / G) / ln(q); if (stufeP(lin, p3) !== 'daneben' || dauer - t < 3) continue;
      return { wer, hoch, seed, M, p, q, gebote, oben, n1, n2, W1, W2, h1, h2, H, G, t, X, p3, lin, dauer, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, hoch, seed]);
  }

  function fragen(s) {
    const { wer, M, p, q, gebote, oben, n1, n2, W1, W2, h1, h2, G, t, X, dauer, wahl } = s, L = [], neu = o => L.push(B.frage(o)), ich = wer.key, i = p / 100, Q = qt(p), T = v => tz(v), nr = `Nr.${NB}${oben.nr}`;
    neu({ id: 'papier', wer: ich, frage: `Gebot ${nr} verspricht am meisten. Um wie viel Euro liegt es über dem Museum, wenn man nur auf die Zahlen sieht?`, soll: oben.W - M, bekannt: [[oben.W, 'das ganze Gebot'], [oben.W + M, 'die Summe der beiden']], tipp: 'Vergleiche nur die beiden Beträge. Wann sie gezahlt werden, kommt gleich.', weg: `$${T(oben.W)}-${T(M)}=${T(oben.W - M)}$`, merke: `Auf dem Papier liegt ${nr} um ${eur(oben.W - M)} vorn` });
    /* 1: abzinsen oder das Museumsgeld aufzinsen */
    [() => neu({ id: 'heutewert', wer: 'ewig', frage: `Aber es zahlt erst in ${jahren(oben.n)}. Wie viel müsste heute auf unserem Konto liegen, damit dann genau ${eur(oben.W)} da sind?`, soll: oben.h, bekannt: [[oben.W * q ** oben.n, 'der Wert, wenn in die Zukunft statt zurück gerechnet wird'], [oben.W * (1 - oben.n * i), 'der Betrag, wenn die Zinsen einfach abgezogen werden'], [oben.W / (1 + oben.n * i), 'der Betrag ohne Zinsen auf die Zinsen'], [oben.W - oben.h, 'nur der Betrag der Zinsen'], [oben.W / q, 'der Betrag für ein einziges Jahr']],
        tipp: 'Gesucht ist $K_0$, der Wert von heute (Barwert).', weg: `$\\frac{${T(oben.W)}}{${Q}^{${oben.n}}}\\approx ${T(cent(oben.h))}$`, merke: `Gebot ${nr} ist heute ${eur(cent(oben.h))} wert` }),
     () => neu({ id: 'spaeterwert', wer: 'ewig', frage: `Aber es zahlt erst in ${jahren(oben.n)}. Das Museum zahlt heute. Was wird bis dahin aus den ${eur(M)}, wenn sie auf unserem Konto liegen?`, soll: M * q ** oben.n, bekannt: [[M * (1 + oben.n * i), 'der Betrag ohne Zinsen auf die Zinsen'], [oben.h, `der heutige Wert von Gebot ${nr}`], [M / q ** oben.n, 'der Wert, wenn zurück statt in die Zukunft gerechnet wird'], [M * q ** oben.n - M, 'nur der Betrag der Zinsen']],
        tipp: 'Gesucht ist $K_n$. Danach lässt es sich mit dem Gebot vergleichen.', weg: `$${T(M)}\\cdot ${Q}^{${oben.n}}\\approx ${T(cent(M * q ** oben.n))}$`, merke: `Das Geld vom Museum wächst in ${jahren(oben.n)} auf ${eur(cent(M * q ** oben.n))}` })][wahl[1]]();
    neu({ id: 'gebote', wert: GROSS, wer: 'moder', antippen: true, dinge: ['Gebot', 'Gebote'], einheit: '', tol: 0, soll: gebote.filter(g => g.h > M).map(g => g.nr), frage: `Dann sortieren wir aus. Welche der vier Gebote sind heute mehr wert als die ${eur(M)} vom Museum?`,
      tipp: 'Rechne jedes Gebot auf heute zurück: durch den Zinsfaktor hoch die Jahre.', weg: gebote.map(g => `Nr.${NB}${g.nr}: $${T(g.W)}:${Q}^{${g.n}}\\approx ${T(cent(g.h))}$, ${g.h > M ? 'mehr' : 'weniger'} als das Museum.`).join('<br>'), merke: `Besser als das Museum: Gebot ${Kern.und(gebote.filter(g => g.h > M).map(g => g.nr))}` });
    /* 3: die erste Zahlung des Sammlers */
    neu({ id: 'erste', wer: 'ewig', sammler: true, frage: `Wir rechnen beides auf heute zurück. Zuerst die ${eur(W1)} in ${jahren(n1)}: Wie viel sind sie heute wert?`, soll: h1, bekannt: [[h2, 'der Wert der zweiten Zahlung'], [W1 * q ** n1, 'der Wert, wenn in die Zukunft statt zurück gerechnet wird'], [W1 / q ** n2, 'der Wert, wenn sie so spät wie die zweite kommt'], [W1 * (1 - n1 * i), 'der Betrag, wenn die Zinsen einfach abgezogen werden']],
      tipp: `Gesucht ist wieder $K_0$, diesmal für ${jahre(n1)}.`, weg: `$\\frac{${T(W1)}}{${Q}^{${n1}}}\\approx ${T(cent(h1))}$`, merke: `Die erste Zahlung ist heute ${eur(cent(h1))} wert` });

    /* ---------- wohin mit dem Geld? ---------- */
    const v2 = o => neu({ zwei: true, ...o }), hier = G * q ** t;
    v2({ id: 'zuwachs', ...B.PROZENT, wer: 'klamm', frage: `Aus ${eur(G)} werden ${eur(X)}. Um wie viel Prozent wächst das Geld in den ${jahren(t)} insgesamt?`, soll: 100 * (X / G - 1), bekannt: [[100 * X / G, 'der Anteil am Anfang, also mit den ersten 100 Prozent'], [X / G - 1, 'der Zuwachs als Dezimalzahl'], [s.lin, 'der Zuwachs geteilt durch die Jahre'], [100 * (1 - G / X), 'der Zuwachs, gemessen am Ende statt am Anfang']],
      tipp: 'Vergleiche den Zuwachs mit dem Betrag am Anfang.', weg: `$\\left(\\frac{${T(X)}}{${T(G)}}-1\\right)\\cdot 100\\approx ${tz(100 * (X / G - 1), 2)}$`, merke: `Bei Phisto wächst das Geld insgesamt um ${kurz(100 * (X / G - 1), 2)}${NB}%` });
    v2({ id: 'dauer', wert: GROSS, ...B.JAHRE, wer: ich, frage: `Und wenn ich bei euch bleibe? Nach wie vielen Jahren sind bei ${pz(p)} auch ${eur(X)} auf dem Konto?`, soll: dauer, bekannt: [[(X / G - 1) / i, 'die Zeit ohne Zinsen auf die Zinsen'], [t, 'die Zeit bei Phisto'], [X / G, 'das Verhältnis der beiden Beträge'], [dauer - t, 'der Unterschied zu Phisto']],
      tipp: 'Gesucht ist $n$. Teile zuerst durch $K_0$, dann hilft der Logarithmus.', weg: `$n=\\log_{${Q}}\\left(\\frac{${T(X)}}{${T(G)}}\\right)\\approx ${tz(dauer, 2)}$`, merke: `Bei uns dauert das ${kurz(dauer, 1)}${NB}Jahre` });
    [() => v2({ id: 'beiuns', wer: 'ewig', frage: `Das ist mir zu lang. Wie viel hätten wir denn nach denselben ${jahren(t)} zu bieten, mit unseren ${pz(p)}?`, soll: hier, bekannt: [[G * (1 + t * i), 'der Betrag ohne Zinsen auf die Zinsen'], [X, 'der Betrag bei Phisto'], [hier - G, 'nur der Betrag der Zinsen'], [X - hier, 'der Unterschied zu Phisto']],
        tipp: `Gesucht ist $K_n$ nach ${jahren(t)}.`, weg: `$${T(G)}\\cdot ${Q}^{${t}}\\approx ${T(cent(hier))}$`, merke: `Bei uns wären es nach ${jahren(t)} ${eur(cent(hier))}` }),
     () => v2({ id: 'rueckstand', wer: 'ewig', frage: `Das ist mir zu lang. Wie viel weniger hätten wir nach denselben ${jahren(t)} zu bieten, mit unseren ${pz(p)}?`, soll: X - hier, bekannt: [[hier, 'der ganze Betrag bei uns'], [X - G, 'der ganze Zuwachs bei Phisto'], [X - G * (1 + t * i), 'der Unterschied ohne Zinsen auf die Zinsen']],
        tipp: `Rechne erst aus, was bei uns nach ${jahren(t)} da ist.`, weg: `$${T(X)}-${T(G)}\\cdot ${Q}^{${t}}\\approx ${T(cent(X - hier))}$`, merke: `Nach ${jahren(t)} fehlen bei uns ${eur(cent(X - hier))}` })][wahl[6]]();
    v2({ id: 'zinsen1', wer: ich, frage: `Bis dahin ist es noch lange hin. Wie viele Euro Zinsen gibt es bei euch gleich im ersten Jahr?`, soll: G * i, bekannt: [[G * q, 'das Guthaben mit den Zinsen zusammen'], [hier - G, `der Betrag der Zinsen in ${jahren(t)}`], [G * p, 'das Hundertfache, denn Prozent heißt Hundertstel']],
      tipp: `Das sind ${pz(p)} von ${eur(G)}.`, weg: `$${T(G)}\\cdot ${T(i)}${B.gl(G * i)}${T(cent(G * i))}$`, merke: `Bei uns gibt es im ersten Jahr ${eur(cent(G * i))} Zinsen` });
    return L;
  }

  const pm = v => { const r = Math.round(v); return r ? (r > 0 ? '+' : '') + eur(r, 0) : 'genau'; };
  const E1 = {
    id: 'grenze', soll: s => s.H, rat: s => s.W1 + s.W2, schlecht: s => s.W1 + s.W2, werte: (s, x) => ({ x, stufe: B.stufe(x, s.H), d: x - s.H }),
    fehler: s => ({ Phisto: s.W1 + s.W2, 'nur erste': s.h1, 'nur zweite': s.h2, 'alles erst am Ende': (s.W1 + s.W2) / s.q ** s.n2, 'erste nicht abgezinst': s.W1 + s.h2 }),
    bericht(s, e) {
      const { H, W1, W2, n1, n2, h1, h2, p, wer } = s, Q = qt(p), g = e.stufe === 'gut' ? '' : B.grund(e.x, [[W1 + W2, 'Das war Phistos Summe. Gelogen ist sie nicht, nur gibt es das Geld erst später.'], [h1, 'Da fehlt die zweite Zahlung.'], [h2, 'Da fehlt die erste Zahlung.']], e.d > 0 ? 'So viel ist das Gebot heute nicht wert.' : 'Das Gebot ist heute mehr wert.');
      return { kopf: e.stufe === 'gut' ? 'Zum Ersten, zum Zweiten, zum Dritten!' : e.d > 0 ? 'Das Museum schluckt und zögert.' : 'Unter Wert verkauft.', wahl: `Das Museum soll mindestens ${eur(e.x)} zahlen. ${g}`, satz: e.stufe === 'gut' ? `Ob Museum oder Sammler, beides ist heute gleich viel wert. Ab diesem Betrag lohnt sich das Museum.` : e.d > 0 ? `${d0(e.d)} zu viel verlangt. Fast wäre das Museum gegangen, obwohl schon weniger gereicht hätte.` : `${B.gross(wer.der)} hätte ${d0(-e.d)} verschenkt.`,
        titel: 'Was ist das Gebot des Sammlers heute wert?', spalten: ['', 'Betrag', 'neben dem Wert'], zeilen: B.tabelle([[e.x, 'deine Grenze'], [H, 'heute wert'], [W1 + W2, 'Phisto']], v => eur(cent(v)), v => [pm(v - H)], 'deine Grenze', 'heute wert'),
        rechnung: `Beide Zahlungen auf heute zurückgerechnet:${B.rweg(`\\dfrac{${tz(W1)}}{${Q}^{${n1}}}+\\dfrac{${tz(W2)}}{${Q}^{${n2}}}\\approx ${tz(cent(H))}`)}` };
    },
  };
  const E2 = {
    id: 'zinssatz', soll: s => s.p3, rat: s => s.lin, schlecht: s => Math.round(s.lin * 100) / 100, werte: (s, x) => ({ x, stufe: stufeP(x, s.p3), d: x - s.p3, am: s.G * (1 + x / 100) ** s.t }),
    fehler: s => ({ Phisto: s.lin, 'alter Zinssatz': s.p }),
    bericht(s, e) {
      const { G, X, t, p3, lin, p } = s, P2 = v => kurz(v, 2) + NB + '%', r = Math.round(p3 * 100) / 100, g = e.stufe === 'gut' ? '' : Math.abs(e.x - lin) < .012 ? 'Das war Phistos Rechnung. Er teilt durch die Jahre, als gäbe es keine Zinsen auf die Zinsen.' : Math.abs(e.x - p) < .005 ? 'Damit bleibt alles, wie es war.' : '';
      return { kopf: e.stufe === 'gut' ? 'Mehr braucht es nicht.' : e.d > 0 ? 'Frau Ewig wird noch blasser.' : 'Phisto reicht schon den Stift.', wahl: `Das Haus bietet ${P2(e.x)}. ${g}`, satz: e.stufe === 'gut' ? `Nach ${jahren(t)} ist hier genauso viel da wie bei Phisto. ${B.gross(s.wer.der)} bleibt.` : e.d > 0 ? `Nach ${jahren(t)} wären es ${d0(e.am)}. Das sind ${d0(e.am - X)} mehr als nötig.` : `Nach ${jahren(t)} wären es nur ${d0(e.am)}. Zu Phisto fehlen ${d0(X - e.am)}.`,
        titel: `Welcher Zinssatz macht aus ${eur(G)} die ${eur(X)}?`, spalten: ['', 'im Jahr', `nach ${jahren(t)}`], zeilen: B.tabelle([[e.x, 'dein Zinssatz'], [Math.abs(e.x - p3) <= .0101 ? e.x : r, 'passt'], [Math.round(lin * 100) / 100, 'Phisto'], [p, 'vorher']], P2, v => [d0(G * (1 + v / 100) ** t)], 'dein Zinssatz', 'passt'),
        rechnung: `Nach $q$ aufgelöst: $q=\\sqrt[${t}]{\\frac{${tz(X)}}{${tz(G)}}}\\approx ${tz(1 + p3 / 100, 5)}$, also rund $${tz(p3, 2)}\\,\\%$.` };
    },
  };
  const partie = (key, seed, wunsch, letzte) => ziehe(key, Kern.fall(FAELLE, seed, wunsch, letzte).hoch, seed);
  return { LEUTE, FAELLE, KUNDEN, ziehe, partie, fragen, rueckmeldung: B.rueckmeldung, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Portraet;
