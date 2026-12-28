'use strict';
/* Auf den Cent, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, klienten.js, renten.js und bank.js.
   Heute sind R offen, Annuität A, noch m Jahre. Der Pakt soll schon in w Jahren enden: D ist dafür heute höchstens offen, X = R − D wird sofort getilgt.
   Nach j Jahren endet die Zinsbindung, dann ist F offen, es bleiben l Jahre zu p2 %. A2: neue Annuität, im Vertrag steht Av (auf 10 € gerundet).
   Am letzten Silvester steht die Restschuld L auf dem Auszug, fällig ist L · q2: Diese letzte Zahlung nennt die Bilanz. */
const Cent = (() => {
  const { NB, zufall, eur, tz, GROSS } = Kern, { jahre, jahren, pz, fak, qt, kurz } = Klienten, B = Bank, { cent, rund, d0, fern, faktor, rest } = B, R_ = Renten;
  const LEUTE = { ...B.PERSONAL, schausteller: 'Der Schausteller', kapitaenin: 'Die Kapitänin', graefin: 'Die Gräfin' };
  const FAELLE = { zins: ['steigt', 'faellt'] };
  const ZAHLEN = { bahn: { K: [48000, 78000, 1000], a: 10 }, schiff: { K: [480000, 780000, 10000], a: 100 }, schloss: { K: [4800000, 7800000, 100000], a: 1000 } };
  function ziehe(key, zins, seed) {
    const wer = B.KELLER.find(k => k.key === key), D0 = ZAHLEN[key], z = zufall(seed);
    for (let i = 0; i < 100000; i++) {
      const K0 = z.aus(...D0.K), n = z.aus(14, 22), k = z.aus(2, 5), m = n - k, p = z.aus(14, 24) / 4, q = fak(p), A = cent(K0 * faktor(q, n)), R = cent(rest(K0, q, A, k)), w = m - z.aus(3, 6); if (w < 7) continue;
      const D = A * R_.barwert(q, w), X = R - D, rat = (m - w) * A; if (![rat, R - w * A, D, A * R_.barwert(q, m - w), R * (m - w) / m].every(v => fern(v, X))) continue;
      const v = z.aus(2, m - 3); if (v === m - w) continue; const Rv = rest(R, q, A, v), S = rund(X * z.aus(40, 80) / 100, D0.a), nS = R_.reicht(R - S, A, q); if (Math.abs(nS - (m - S / A)) < .3) continue;
      const j = z.aus(2, w - 5), l = w - j, F = cent(rest(cent(D), q, A, j)), p2 = p + (zins === 'steigt' ? 1 : -1) * z.aus(5, 11) / 4; if (p2 < 1 || p2 > 9) continue;
      const q2 = fak(p2), A2 = F * faktor(q2, l), rat2 = F * q2 / l, N2 = R_.reicht(F, A, q2); if (![rat2, A, A * p2 / p, F / l, F / l + F * (q2 - 1), cent(D) * faktor(q2, l)].every(u => fern(u, A2)) || !isFinite(N2) || Math.abs(N2 - l) < .15) continue;
      const Av = rund(A2, D0.a), L = cent(rest(F, q2, Av, l - 1)), letzte = L * q2; if (Math.abs(letzte - Av) < .5 || Math.abs(letzte - Av) > .06 * Av || Math.abs(letzte * 100 - Math.round(letzte * 100)) > .4) continue;
      return { wer, zins, seed, p, q, A, R, m, w, D, X, rat, v, Rv, S, nS, j, l, F, p2, q2, A2, rat2, N2, Av, L, letzte: cent(letzte), wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, zins, seed]);
  }

  function fragen(s) {
    const { wer, p, q, A, R, m, w, D, v, Rv, S, nS, j, l, F, p2, q2, A2, N2, wahl } = s, L = [], neu = o => L.push(B.frage(o)), ich = wer.wer, i = p / 100, i2 = p2 / 100, t = x => tz(x), Q = qt(p), Q2 = qt(p2), zi = R * i;
    [() => neu({ id: 'pause', wer: ich, frage: `Und wenn ich dieses Jahr einfach nichts zahle? Auf welchen Betrag wachsen die ${eur(R)} dann bis Silvester?`, soll: R * q, bekannt: [[zi, 'nur der Betrag der Zinsen'], [R * q - A, 'der Betrag nach der normalen Zahlung'], [R + A, 'der Betrag mit der Annuität obendrauf']],
        tipp: 'Bei einer Tilgungspause kommen die Zinsen einfach dazu.', weg: `$${t(R)}\\cdot ${Q}\\approx ${t(cent(R * q))}$`, merke: `Mit einer Pause wären es ${eur(cent(R * q))}` }),
     () => neu({ id: 'tilgung', wer: ich, frage: `Ich zahle ${eur(A)} im Jahr. Wie viel davon senkt beim nächsten Mal wirklich die Schulden?`, soll: A - zi, bekannt: [[A, 'die ganze Annuität'], [zi, 'der Betrag der Zinsen'], [R * q - A, 'die Restschuld nach einem Jahr']],
        tipp: `Zuerst gehen die Zinsen ab, ${pz(p)} von der Restschuld. Der Rest ist Tilgung.`, weg: `$${t(A)}-${t(R)}\\cdot ${t(i)}\\approx ${t(cent(A - zi))}$`, merke: `Die nächste Zahlung tilgt ${eur(cent(A - zi))}` })][wahl[0]]();
    neu({ id: 'ohneschatz', wer: 'ewig', frage: `Zum Vergleich ohne Schatz: Wie viel ist in ${jahren(v)} noch offen, wenn alles weiterläuft wie bisher?`, soll: Rv, bekannt: [[R - v * A, 'der Betrag ohne Zinsen'], [R * q ** v, 'der Betrag ganz ohne Zahlungen'], [rest(R, q, A, v - 1), 'der Betrag ein Jahr früher'], [rest(R, q, A, v + 1), 'der Betrag ein Jahr später'], [R - v * (A - zi), 'der Betrag, wenn die Tilgung nie wächst']],
      tipp: `Hier hilft die Restschuldformel. Heute sind ${eur(R)} offen, das ist $K_0$.`, weg: `$${t(R)}\\cdot ${Q}^{${v}}-\\frac{${t(A)}\\cdot (${Q}^{${v}}-1)}{${t(i)}}\\approx ${t(cent(Rv))}$`, merke: `Ohne Schatz sind in ${jahren(v)} noch ${eur(cent(Rv))} offen` });
    neu({ id: 'hoechstens', wert: GROSS, wer: 'moder', frage: `Der Pakt soll schon in ${jahren(w)} enden, bei gleicher Annuität. Welche Schuld wird mit ${w} Zahlungen zu je ${eur(A)} genau getilgt?`, soll: D, bekannt: [[w * A, 'die Summe der Zahlungen, darin stecken auch Zinsen'], [A * R_.barwert(q, m), 'die Schuld von heute'], [A * R_.endwert(q, w), 'der Wert der Zahlungen am Ende statt heute'], [R - D, 'der Unterschied zur Schuld von heute'], [rest(R, q, A, w), `die Restschuld nach ${jahren(w)}`]],
      tipp: 'Nimm die Annuitätenformel und löse sie nach $K_0$ auf.', weg: `$K_0=\\frac{${t(A)}\\cdot (${Q}^{${w}}-1)}{${Q}^{${w}}\\cdot ${t(i)}}\\approx ${t(cent(D))}$`, merke: `In ${jahren(w)} schafft die Annuität genau ${eur(cent(D))}` });
    [() => neu({ id: 'halberschatz', wer: 'klamm', frage: `Klamm, Bankenaufsicht. Angenommen, heute kämen nur ${eur(S)} aus der Kiste. Wie viele Euro Zinsen spart das allein im ersten Jahr?`, soll: S * i, bekannt: [[(R - S) * i, 'der Betrag der Zinsen, die noch anfallen'], [zi, 'der Betrag der Zinsen ohne Schatz'], [S * q, 'der Betrag aus der Kiste mit den Zinsen zusammen']],
        tipp: 'Auf das, was sofort getilgt wird, fallen keine Zinsen mehr an.', weg: `$${t(S)}\\cdot ${t(i)}${B.gl(S * i)}${t(cent(S * i))}$`, merke: `${eur(S)} sofort sparen im ersten Jahr ${eur(cent(S * i))} Zinsen` }),
     () => neu({ id: 'nachschatz', wer: 'klamm', frage: `Klamm, Bankenaufsicht. Angenommen, heute kämen nur ${eur(S)} aus der Kiste. Wie viel wäre danach noch offen?`, soll: R - S, bekannt: [[S, 'der Betrag aus der Kiste'], [R + S, 'die Summe aus beidem'], [R - S - A, 'der Betrag, wenn die Annuität schon abgeht']],
        tipp: 'Eine Sondertilgung senkt die Schuld sofort und ganz.', weg: `$${t(R)}-${t(S)}${B.gl(R - S)}${t(cent(R - S))}$`, merke: `Mit ${eur(S)} wären noch ${eur(cent(R - S))} offen` })][wahl[3]]();

    /* ---------- die Zinsbindung endet ---------- */
    const v2 = o => neu({ zwei: true, ...o });
    v2({ id: 'restf', wer: 'ewig', frage: `Nach dem Schatz waren noch ${eur(cent(D))} offen. Seitdem sind ${jahre(j)} vergangen, mit ${eur(A)} jedes Jahr zu Silvester. Wie viel ist heute offen?`, soll: F, bekannt: [[D - j * A, 'der Betrag ohne Zinsen'], [D * q ** j, 'der Betrag ganz ohne Zahlungen'], [rest(D, q2, A, j), 'der Betrag mit dem neuen Zinssatz'], [rest(R, q, A, j), 'der Betrag ohne den Schatz'], [rest(D, q, A, j - 1), 'der Betrag ein Jahr früher'], [rest(D, q, A, j + 1), 'der Betrag ein Jahr später']],
      tipp: `Hier hilft die Restschuldformel. Bis heute galten noch ${pz(p)}.`, weg: `$${t(cent(D))}\\cdot ${Q}^{${j}}-\\frac{${t(A)}\\cdot (${Q}^{${j}}-1)}{${t(i)}}\\approx ${t(F)}$`, merke: `Heute sind noch ${eur(F)} offen` });
    v2({ id: 'zinsbisher', wer: ich, frage: `Seit dem Schatz habe ich ${j}-mal ${eur(A)} gezahlt, und die Schuld ist nur von ${eur(cent(D))} auf ${eur(F)} gesunken. Wie viel von meinem Geld waren Zinsen?`, soll: j * A - cent(D) + F, bekannt: [[j * A, 'die Summe aller Zahlungen'], [cent(D) - F, 'der Betrag, der getilgt wurde'], [j * D * i, 'der Betrag, wenn die Schuld nie gesunken wäre'], [j * F * i, 'der Betrag, wenn die Schuld immer so hoch gewesen wäre wie heute']],
      tipp: 'Jede Zahlung besteht aus Zinsen und Tilgung. Getilgt ist, was heute weniger offen ist.', weg: `Gezahlt: $${j}\\cdot ${t(A)}=${t(cent(j * A))}$. Getilgt: $${t(cent(D))}-${t(F)}=${t(cent(cent(D) - F))}$. Zinsen: $${t(cent(j * A))}-${t(cent(cent(D) - F))}=${t(cent(j * A - cent(D) + F))}$.`, merke: `Zinsen seit dem Schatz: ${eur(cent(j * A - cent(D) + F))}` });
    v2({ id: 'zinsneu', wer: 'klamm', frage: `Noch einmal Klamm, Bankenaufsicht. Ich prüfe den neuen Zinssatz. Wie viele Euro Zinsen verlangt Herr Phisto damit im nächsten Jahr?`, soll: F * i2, bekannt: [[F * i, 'der Betrag mit dem alten Zinssatz'], [F * q2, 'die Restschuld mit den Zinsen zusammen'], [D * i2, 'der Betrag für die Schuld gleich nach dem Schatz'], [A - F * i2, 'die Tilgung, wenn die Annuität bleibt']],
      tipp: `Verzinst wird, was heute noch offen ist, und zwar mit ${pz(p2)}.`, weg: `$${t(F)}\\cdot ${t(i2)}\\approx ${t(cent(F * i2))}$`, merke: `Im nächsten Jahr fallen ${eur(cent(F * i2))} Zinsen an` });
    v2({ id: 'altebleibt', wert: GROSS, ...B.JAHRE, wer: ich, frage: `Und wenn ich einfach weiter ${eur(A)} im Jahr zahle? Wie viele Jahre dauert es mit ${pz(p2)} dann noch?`, soll: N2, bekannt: [[F / A, 'die Zeit ohne Zinsen'], [l, 'die Zeit beim alten Zinssatz'], [w, 'die Zeit ab dem Schatz'], [F / (A - F * i2), 'die Zeit, wenn die Tilgung nie wächst']],
      tipp: `Rechne zuerst die Tilgung im nächsten Jahr aus, mit ${pz(p2)}. Dann gilt $A=T_1\\cdot q^{n-1}\\cdot q$.`.replace('$A=T_1\\cdot q^{n-1}\\cdot q$', '$A=T_1\\cdot q^n$'), weg: `$T_1=${t(A)}-${t(F)}\\cdot ${t(i2)}\\approx ${t(cent(A - F * i2))}$. $n=\\log_{${Q2}}\\left(\\frac{${t(A)}}{${t(cent(A - F * i2))}}\\right)\\approx ${tz(N2, 2)}$`, merke: `Mit der alten Annuität dauert es noch ${kurz(N2, 1)}${NB}Jahre` });
    return L;
  }

  const E1 = {
    id: 'schatz', soll: s => s.X, rat: s => s.rat, schlecht: s => cent(s.rat), werte: (s, x) => ({ x, stufe: B.stufe(x, s.X), t: x >= s.R ? 0 : R_.reicht(s.R - x, s.A, s.q) }),
    fehler: s => ({ Phisto: s.rat, 'ohne Zinsen': s.R - s.w * s.A, 'neue Schuld statt Unterschied': s.D, 'anteilig': s.R * (s.m - s.w) / s.m, 'gesparte Zahlungen abgezinst': s.A * R_.barwert(s.q, s.m - s.w) }),
    bericht(s, e) {
      const { A, R, m, w, D, X, rat, p, q, wer } = s, gut = e.stufe === 'gut', dauer = v => v >= R ? 'sofort' : Math.abs(v - X) <= .0021 * X ? jahre(w) : `${kurz(R_.reicht(R - v, A, q), 1)}${NB}Jahre`;
      const g = gut ? '' : B.grund(e.x, [[rat, `Das war Phistos Rechnung. In den ${m - w} letzten Zahlungen stecken aber Zinsen, und die fallen weg.`], [D, 'So viel darf danach noch offen sein. Aus der Kiste muss der Unterschied.'], [R - w * A, 'Da tilgt jede Zahlung ganz. Ein Teil davon sind aber Zinsen.'], [R * (m - w) / m, 'Die Tilgung ist nicht in jedem Jahr gleich.']], e.x > X ? 'Weniger hätte gereicht.' : 'Das reicht noch nicht ganz.');
      return { kopf: gut ? 'Der Rest vom Schatz bleibt in der Kiste.' : e.x > X ? e.stufe === 'brauchbar' ? 'Ein paar Münzen zu viel.' : 'Die Kiste ist leerer als nötig.' : e.stufe === 'brauchbar' ? 'Es fehlen ein paar Münzen.' : 'Der Pakt läuft zu lange.', wahl: `Aus der Kiste kommen ${eur(e.x)}. ${g}`,
        satz: gut ? `In ${jahren(w)} ist alles abbezahlt, ${jahre(m - w)} früher. ${d0(rat)} an Zahlungen fallen weg, gekostet hat das nur ${d0(X)}.` : e.x > X ? `Das sind ${d0(e.x - X)} mehr als nötig. Die hätte ${wer.der} behalten können.` : `Bei gleicher Annuität dauert es noch ${kurz(e.t, 1)}${NB}Jahre statt ${w}.`,
        titel: `Wie viel muss sofort weg, damit in ${jahren(w)} Schluss ist?`, spalten: ['', 'sofort', 'dann noch'], zeilen: B.tabelle([[e.x, 'deine Summe'], [X, 'passt'], [rat, 'Phisto']], v => eur(cent(v)), v => [dauer(v)], 'deine Summe', 'passt'),
        rechnung: `Schuld heute weniger die Schuld, die in ${jahren(w)} zu schaffen ist: $${tz(R)}-${tz(cent(D))}=${tz(cent(R - cent(D)))}$.` };
    },
  };
  const E2 = {
    id: 'neueannuitaet', soll: s => s.A2, rat: s => s.rat2, schlecht: s => cent(s.rat2), werte: (s, x) => ({ x, stufe: B.stufe(x, s.A2), ende: rest(s.F, s.q2, x, s.l) }),
    fehler: s => ({ Phisto: s.rat2, 'wie bisher': s.A, Dreisatz: s.A * s.p2 / s.p, 'ohne Zinsen': s.F / s.l, 'Zinsen bleiben gleich': s.F / s.l + s.F * (s.q2 - 1), 'alte Schuld': cent(s.D) * faktor(s.q2, s.l) }),
    bericht(s, e) {
      const { F, l, p2, q2, A2, A, rat2, wer } = s, gut = e.stufe === 'gut', nach = v => { const r = rest(F, q2, v, l); if (Math.abs(r) < .003 * F) return 'abbezahlt'; return r > 0 ? `${d0(r)} offen` : `fertig nach ${kurz(R_.reicht(F, v, q2), 1)}${NB}Jahren`; };
      const g = gut ? '' : B.grund(e.x, [[rat2, 'Das war Phistos Vorschlag. Zinsen fallen aber jedes Jahr an, nicht nur einmal.'], [A, 'Das ist die alte Annuität. Der Zinssatz ist aber neu.'], [A * p2 / s.p, 'Die Annuität ändert sich nicht im selben Verhältnis wie der Zinssatz.'], [F / l + F * (q2 - 1), 'Da bleiben die Zinsen immer gleich. Sie sinken aber mit den Schulden.']], e.x > A2 ? 'Weniger hätte gereicht.' : 'Das ist zu wenig.');
      return { kopf: gut ? 'Neuer Zinssatz, altes Ende.' : e.x > A2 ? 'Früher fertig als nötig.' : e.stufe === 'brauchbar' ? 'Am Ende bleibt ein Rest.' : 'Phisto bringt schon Kuchen mit.', wahl: `Du trägst ${eur(e.x)} im Jahr ein. ${g}`,
        satz: gut ? `Nach ${jahren(l)} ist alles abbezahlt. ${B.gross(wer.der)} zahlt ${d0(Math.abs(A2 - A))} im Jahr ${A2 > A ? 'mehr' : 'weniger'} als bisher.` : e.x > A2 ? `Der Pakt endet schon nach ${kurz(R_.reicht(F, e.x, q2), 1)}${NB}Jahren. Dafür kostet jedes Jahr ${d0(e.x - A2)} mehr als geplant.` : `Nach ${jahren(l)} sind noch ${d0(e.ende)} offen.`,
        titel: 'Welche Annuität passt?', spalten: ['', 'im Jahr', `nach ${jahren(l)}`], zeilen: B.tabelle([[e.x, 'deine Annuität'], [A2, 'passt'], [rat2, 'Phisto'], [A, 'wie bisher']], v => eur(cent(v)), v => [nach(v)], 'deine Annuität', 'passt'),
        rechnung: `Die Restschuld ist das neue $K_0$:${B.rweg(`A=\\dfrac{${tz(F)}\\cdot ${qt(p2)}^{${l}}\\cdot ${tz(p2 / 100)}}{${qt(p2)}^{${l}}-1}\\approx ${tz(cent(A2))}`)}` };
    },
  };
  const partie = (key, seed, wunsch, letzte) => ziehe(key, Kern.fall(FAELLE, seed, wunsch, letzte).zins, seed);
  return { LEUTE, FAELLE, KUNDEN: B.KELLER, ziehe, partie, fragen, rueckmeldung: B.rueckmeldung, rest, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Cent;
