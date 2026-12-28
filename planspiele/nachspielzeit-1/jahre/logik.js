'use strict';
/* Gute Jahre, schlechte Jahre, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../nachspielzeit-gemeinsam/klienten.js.
   Heute sind R offen, geplant sind noch m Zahlungen von A. Es kommen ein gutes Jahr (Sondertilgung S) und ein schlechtes (Tilgungspause: ein Jahr nur Zinsen), das geplante Ende bleibt immer.
   T[0] und T[1] sind die beiden Teile in Spielreihenfolge: { art, alt: Annuität bisher, vor: Restschuld vor dem Ereignis, offen: danach, n: Zahlungen bis zum Ende, soll: neue Annuität, rat: Ralles Wert }.
   Zwischen beiden liegen j Zahlungen von T[0].soll. Am Anfang des letzten Jahres sind schluss offen, letzte ist die letzte Zahlung. Beides braucht nur die Bilanz. */
const Jahre = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { LEBEN, jahre, jahren, pz, fak, qt, kurz } = Klienten;
  const LEUTE = { beraterin: 'Beraterin', bank: 'Bankberater', juna: 'Juna', bo: 'Bo', viktor: 'Viktor', ralle: 'Onkel Ralle', praktikantin: 'Praktikantin' };
  /* welches Jahr zuerst kommt */
  const FAELLE = { zuerst: ['gut', 'schlecht'] };
  /* K0 als [von, bis, Schritt], Laufzeit, s: Schritt für die Sondertilgung */
  const ZAHLEN = { cafe: { K: [48000, 78000, 1000], n: [13, 19], s: 1000 }, fitness: { K: [240000, 390000, 10000], n: [14, 20], s: 5000 }, hotel: { K: [2400000, 3900000, 100000], n: [15, 22], s: 50000 } };
  const SEHR = .002, NOCH = .02;   /* sehr gut und brauchbar, dieses enger als sonst: Die naheliegenden Fehler liegen hier dichter an der Lösung */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + .01 ? 'gut' : d <= NOCH * soll + .01 ? 'brauchbar' : 'daneben'; };
  const fern = (v, soll, um = 1.08 * NOCH) => Math.abs(v - soll) > um * soll, cent = x => Math.round(x * 100 + 1e-7) / 100;
  const faktor = (q, n) => q ** n * (q - 1) / (q ** n - 1), rest = (K, q, A, k) => K * q ** k - A * (q ** k - 1) / (q - 1), dauer = (K, q, A) => A > K * (q - 1) ? Math.log(A / (A - K * (q - 1))) / Math.log(q) : Infinity;

  /* Ein Teil: vor der Entscheidung sind vor offen, n Zahlungen bleiben danach bis zum geplanten Ende */
  const gutesJahr = (vor, S, alt, n, q) => ({ art: 'gut', alt, vor, offen: cent(vor - S), n, soll: cent(cent(vor - S) * faktor(q, n)), rat: alt - S / n });
  const schlechtesJahr = (vor, alt, n, q) => ({ art: 'schlecht', alt, vor, offen: vor, n, soll: cent(vor * faktor(q, n)), rat: vor / n });
  /* naheliegende Fehler, die nichts bringen dürfen */
  const fehler = (t, q) => { const { offen: R, n, alt, rat } = t, zi = R * (q - 1); return t.art === 'gut' ? { rat, alt, ohneZinsen: R / n, zinsenFest: R / n + zi, nurSonder: (t.vor - R) * faktor(q, n), nurZinsen: alt - (t.vor - R) * (q - 1) } : { rat, alt, ganzeVerteilt: alt + alt / n, zinsenFest: R / n + zi, zinsenDoppelt: R * q * faktor(q, n) }; };

  /* Gezogen wird, bis jeder naheliegende Fehler außerhalb der Wertung liegt (README.md, „Zahlen“) */
  function ziehe(key, zuerst, seed) {
    const laden = LEBEN.find(p => p.key === key), D = ZAHLEN[key], z = zufall(seed), gut = zuerst === 'gut';
    /* Kommt die Pause zuerst, wird vorher gezogen, wie stark die Annuität steigt, sonst lohnte sich ein fester Zuschlag */
    let weit = 1;
    for (let i = 0; i < 200000; i++) {
      if (i % 3000 === 0) weit = 1.035 + .08 * z.r();
      const K0 = z.aus(...D.K), n = z.aus(...D.n), k = z.aus(3, 6), m = n - k, j = z.aus(2, 4), M = m - j - 1, p = z.aus(16, 28) / 4, q = fak(p); if (m < 8 || M < 5) continue;
      const A = cent(K0 * faktor(q, n)), R = cent(rest(K0, q, A, k)), teil = z.aus(18, 45) / 100, rund = v => Math.round(v * teil / D.s) * D.s;
      const S1 = rund(R), a = gut ? gutesJahr(R, S1, A, m, q) : schlechtesJahr(R, A, m - 1, q), vor = cent(rest(a.offen, q, a.soll, j)), S = gut ? S1 : rund(vor), b = gut ? schlechtesJahr(vor, a.soll, M, q) : gutesJahr(vor, S, a.soll, M, q), T = [a, b];
      if (!gut && Math.abs(a.soll / A - weit) > .006) continue;
      if (S < 2 * D.s || !T.every(t => Object.values(fehler(t, q)).every(v => fern(v, t.soll)))) continue;
      const s = T.find(t => t.art === 'schlecht'); if (stufe(s.alt + (s.alt - s.vor * (q - 1)) / s.n, s.soll) === 'gut') continue;
      const N = dauer(R - S1, q, A); if (gut && m - N < 1.5) continue;
      const schluss = cent(rest(b.offen, q, b.soll, M - 1)), letzte = cent(schluss * q), abstand = Math.round((letzte - b.soll) * 100); if (Math.abs(abstand) < 2) continue;
      return { laden, zuerst, gut, seed, K0, n, k, m, p, q, A, R, S, j, M, T, N, schluss, letzte, abstand, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, zuerst, seed]);
  }

  const schreibe = (v, f) => f.einheit === '€' ? eur(v) : kurz(v, 2) + NB + f.einheit;
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe, nah: (q, w, x) => q.einheit === '€' ? Math.max(.06, q.tol, 2e-5 * Math.abs(x)) : .06,
    knapp: (q, w) => Math.abs(w - q.soll) <= .01 * q.soll ? 'Das ist knapp daneben. Rechne mit ungerundeten Zwischenwerten.' : '' });

  /* Die acht Fragen: vier zum ersten Jahr, vier zum zweiten */
  function fragen(s) {
    const { laden, gut, m, p, q, A, R, S, j, M, T: [a, b], N, wahl } = s, L = [], ich = laden.wer, wn = laden.person, i = p / 100, t = v => tz(v), Q = qt(p);
    /* Fällt ein Fehlerwert zufällig mit der Lösung zusammen, gilt er als richtig und bekommt keine eigene Rückmeldung */
    const neu = o => { const f = { wert: KLEIN, einheit: '€', tol: 1, hinweis: 'Auf den Euro genau genügt.', ...o }, F = o.bekannt.map(([wert, name]) => ({ wert, name })); f.bekannt = F.filter(b => !Kern.stimmt(f, b.wert)); f.zusammen = F.length - f.bekannt.length; L.push(f); };
    const z0 = R * i;
    if (gut) {
      const R1 = a.offen, z1 = R1 * i, T1 = A - z1;
      neu({ id: 'nachsonder', wer: ich, frage: `Ich lege also heute ${eur(S)} extra auf den Tisch. Wie viel ist danach noch offen?`, soll: R1, bekannt: [[R + S, 'die Summe der beiden Beträge'], [R, 'die Restschuld vor der Sondertilgung'], [S, 'nur die Sondertilgung'], [R - S - A, 'der Betrag, wenn die Annuität noch einmal abgezogen wird']],
        tipp: `Eine Sondertilgung senkt die Schulden sofort und in voller Höhe.`, weg: `$${t(R)}-${t(S)}=${t(R1)}$`, merke: `Nach der Sondertilgung sind ${eur(R1)} offen` });
      [() => neu({ id: 'gespart', wer: 'praktikantin', frage: `Und das spart auch noch Zinsen. Wie viele Euro Zinsen fallen im nächsten Jahr weg, weil die ${eur(S)} schon getilgt sind?`, soll: S * i, bekannt: [[z1, 'der Betrag, der trotzdem anfällt'], [z0, 'der Betrag ohne die Sondertilgung'], [S * q, 'die Sondertilgung mit den Zinsen zusammen']],
          tipp: `Auf diesen Teil der Schulden verlangt die Bank keine Zinsen mehr.`, weg: `$${t(S)}\\cdot ${t(i)}=${t(cent(S * i))}$`, merke: `Die Sondertilgung spart im nächsten Jahr ${eur(cent(S * i))} Zinsen` }),
       () => neu({ id: 'zinsen', wer: 'praktikantin', frage: `Auf den Rest verlangt die Bank ja weiter Zinsen. Wie viele Euro sind das im nächsten Jahr?`, soll: z1, bekannt: [[z0, 'der Betrag ohne die Sondertilgung'], [S * i, 'der Betrag, der durch die Sondertilgung wegfällt'], [R1 * q, 'die Restschuld mit den Zinsen zusammen']],
          tipp: `Verzinst wird, was nach der Sondertilgung noch offen ist.`, weg: `$${t(R1)}\\cdot ${t(i)}\\approx ${t(cent(z1))}$`, merke: `Nächstes Jahr: ${eur(cent(z1))} Zinsen` })][wahl[1]]();
      neu({ id: 'dauer', wert: GROSS, einheit: 'Jahre', tol: .06, hinweis: 'Auf eine Nachkommastelle gerundet genügt.', wer: 'bank', frage: `Eine Möglichkeit: ${wn} zahlt weiter ${eur(A)} im Jahr und ist dafür früher fertig. Nach wie vielen Jahren wäre dann alles abbezahlt?`, soll: N, bekannt: [[R1 / A, 'die Zeit ohne Zinsen'], [m, 'die Zeit ohne die Sondertilgung'], [R1 / T1, 'die Zeit, wenn die Tilgung nie wächst'], [A / T1, 'das Verhältnis von Annuität und Tilgung']],
        tipp: `Bestimme zuerst die Tilgung im nächsten Jahr: $T_1=A-K_0\\cdot \\frac{p}{100}$. Dann hilft $A=T_1\\cdot q^n$.`, weg: `$T_1=${t(A)}-${t(cent(z1))}=${t(cent(A - cent(z1)))}$. $${Q}^n=\\frac{${t(A)}}{${t(cent(A - cent(z1)))}}$. $n=\\log_{${Q}}(\\frac{${t(A)}}{${t(cent(A - cent(z1)))}})\\approx ${tz(N, 2)}$`, merke: `Mit ${eur(A)} im Jahr dauert es noch ${kurz(N, 1)}${NB}Jahre` });
      [() => neu({ id: 'frueher', wer: ich, einheit: 'Jahre', tol: .11, hinweis: 'Auf eine Nachkommastelle gerundet genügt.', frage: `Geplant waren noch ${jahre(m)}. Wie viele Jahre früher wäre ich damit fertig?`, soll: m - N, bekannt: [[N, 'die Zeit, die es noch dauert'], [m, 'die Zeit bis zum geplanten Ende'], [m + N, 'die Summe der beiden Zeiten']],
          tipp: `Vergleiche die geplante Zeit mit der Zeit im Notizblock.`, weg: `$${m}-${tz(N, 2)}\\approx ${tz(m - +N.toFixed(2), 2)}$`, merke: `Das wären ${zahl(m - N, 1)}${NB}Jahre weniger als geplant` }),
       () => neu({ id: 'ohnesonder', wer: ich, frage: `Und wenn ich die Sondertilgung lasse? Wie viel überweise ich der Bank dann in den ${jahren(m)} bis zum geplanten Ende noch?`, soll: m * A, bekannt: [[A, 'der Betrag für ein Jahr'], [R, 'die Restschuld von heute'], [m * A - R, 'nur der Betrag der Zinsen']],
          tipp: `Es ist jedes Jahr dieselbe Annuität.`, weg: `$${m}\\cdot ${t(A)}=${t(cent(m * A))}$`, merke: `Ohne Sondertilgung: noch ${eur(cent(m * A))} an die Bank` })][wahl[3]]();
    } else {
      const ende = rest(R, q, A, m - 1), T1 = A - z0;
      neu({ id: 'nachpause', wer: ich, einheit: 'Zahlungen', tol: 0, hinweis: '', frage: `Geplant sind noch ${m} Zahlungen, jedes Jahr eine. Im ersten Jahr ist jetzt Pause, und das Ende bleibt. Wie oft zahle ich danach noch die Annuität?`, soll: m - 1, bekannt: [[m, 'die Zahl ohne die Pause'], [m + 1, 'die Rechnung mit einem Jahr zu viel']],
        tipp: `Durch die Pause fällt eine der geplanten Zahlungen aus.`, weg: `$${m}-1=${m - 1}$`, merke: `Nach der Pause bleiben ${m - 1}${NB}Zahlungen` });
      neu({ id: 'pausenzins', wer: 'praktikantin', frage: `Ganz umsonst ist die Pause aber nicht. Wie viel zahlt ${wn} der Bank in diesem Jahr trotzdem?`, soll: z0, bekannt: [[A, 'die ganze Annuität'], [T1, 'die Tilgung, die ausfällt'], [R * q, 'die Restschuld mit den Zinsen zusammen']],
        tipp: `In der Tilgungspause fallen nur die Zinsen auf die Restschuld an.`, weg: `$${t(R)}\\cdot ${t(i)}\\approx ${t(cent(z0))}$`, merke: `Im Pausenjahr: ${eur(cent(z0))}, nur Zinsen` });
      const Y = `${Q}^{${m - 1}}`;
      neu({ id: 'endestand', wert: GROSS, wer: 'bank', frage: `Angenommen, ${wn} zahlt nach der Pause einfach weiter ${eur(A)}, und zwar ${m - 1}-mal. Wie viel wäre am geplanten Ende dann noch offen?`, soll: ende, bekannt: [[A, 'eine ganze Annuität'], [T1, 'die Tilgung, die im ersten Jahr ausfällt'], [R * q ** (m - 1), 'der Betrag, wenn gar nichts gezahlt wird'], [rest(R, q, A, m - 2), 'der Betrag ein Jahr früher'], [R - A * (q ** (m - 1) - 1) / (q - 1), 'der Betrag, wenn auf die Restschuld von heute keine Zinsen anfallen']],
        tipp: `Nach der Pause sind immer noch ${eur(R)} offen, das ist $K_0$. Dann hilft die Restschuldformel.`, weg: `$${t(R)}\\cdot ${Y}-\\frac{${t(A)}\\cdot (${Y}-1)}{${t(i)}}\\approx ${t(cent(ende))}$`, merke: `Mit ${eur(A)} blieben am Ende ${eur(cent(ende))} offen` });
      [() => neu({ id: 'ausfall', wer: ich, frage: `Mist, da fehlt also etwas. Wie viel Tilgung fällt durch die Pause im ersten Jahr aus?`, soll: T1, bekannt: [[A, 'die ganze Annuität'], [z0, 'nur der Betrag der Zinsen'], [ende, 'der Betrag, der am Ende fehlt']],
          tipp: `Normalerweise zahlst du die Annuität. Zieh ab, was auch in der Pause gezahlt wird.`, weg: `$${t(A)}-${t(cent(z0))}=${t(cent(A - cent(z0)))}$`, merke: `Durch die Pause fallen ${eur(cent(A - cent(z0)))} Tilgung aus` }),
       () => neu({ id: 'mitalter', wer: ich, frage: `Mist, da fehlt also etwas. Wie viel hätte ich der Bank mit diesen ${m - 1} Zahlungen denn überwiesen?`, soll: (m - 1) * A, bekannt: [[m * A, 'der Betrag mit einer Zahlung zu viel'], [A, 'der Betrag für ein Jahr'], [(m - 1) * A + z0, 'der Betrag mit den Zinsen aus der Pause']],
          tipp: `Es wäre jedes Jahr dieselbe Annuität.`, weg: `$${m - 1}\\cdot ${t(A)}=${t(cent((m - 1) * A))}$`, merke: `${m - 1} alte Annuitäten: zusammen ${eur(cent((m - 1) * A))}` })][wahl[3]]();
    }

    /* ---------- das zweite Jahr ---------- */
    const v2 = o => neu({ zwei: true, ...o }), c = a.soll, Y = `${Q}^{${j}}`, voll = rest(a.offen, q, c, j);
    /* 4: leicht, die Zahl der Zahlungen braucht die zweite Entscheidung */
    v2({ id: 'nochzahlungen', wer: 'praktikantin', einheit: 'Zahlungen', tol: 0, hinweis: '', frage: gut ? `Bis zum geplanten Ende sind es noch ${jahre(m - j)}, und das erste davon ist die Pause. Wie oft wird danach noch die Annuität gezahlt?` : `Nach der Pause waren ${a.n} Zahlungen geplant, ${j} davon sind geschafft. Wie viele bleiben bis zum geplanten Ende?`, soll: M,
      bekannt: gut ? [[m - j, 'die Zahl ohne die Pause'], [m, 'die Zahl vom Anfang']] : [[a.n, 'die Zahl gleich nach der Pause'], [j, 'die Zahl der Zahlungen, die schon vorbei sind'], [m, 'die Zahl vor der Pause']],
      tipp: gut ? `Gezahlt wird einmal im Jahr. Im Pausenjahr fällt die Annuität aus.` : `Gezahlt wird einmal im Jahr. Zieh ab, was schon vorbei ist.`, weg: gut ? `$${m - j}-1=${M}$` : `$${a.n}-${j}=${M}$`, merke: gut ? `Nach der Pause bleiben ${M}${NB}Zahlungen` : `Es bleiben noch ${M}${NB}Zahlungen` });
    /* 5: groß, Restschuldformel */
    const F5 = [[a.offen - j * c - (gut ? 0 : S), 'der Betrag ganz ohne Zinsen'], [a.offen * q ** j, 'der Betrag, wenn gar nichts gezahlt worden wäre'], [rest(a.offen, q, A, j) - (gut ? 0 : S), 'der Betrag mit der Annuität von ganz am Anfang'], [rest(a.offen, q, c, j - 1), 'der Betrag ein Jahr früher'], [rest(a.offen, q, c, j + 1), 'der Betrag ein Jahr später'], [a.offen - c * (q ** j - 1) / (q - 1), 'der Betrag, wenn auf die Restschuld keine Zinsen anfallen']], start = `${gut ? 'Nach der Sondertilgung' : 'Nach der Pause'} waren ${eur(a.offen)} offen, das ist $K_0$.`;
    v2({ id: 'heute', wert: GROSS, wer: 'beraterin', frage: gut ? `Nach der Sondertilgung waren ${eur(a.offen)} offen, seitdem hat ${wn} ${j}-mal ${eur(c)} gezahlt. Wie viel ist heute noch offen?` : `Seit der Pause hat ${wn} ${j}-mal ${eur(c)} gezahlt, heute kommen ${eur(S)} Sondertilgung dazu. Wie viel ist danach noch offen?`, soll: b.offen,
      bekannt: gut ? F5 : [[voll, 'die Restschuld vor der Sondertilgung'], [rest(a.offen - S, q, c, j), 'der Betrag, wenn die Sondertilgung gleich nach der Pause gekommen wäre'], ...F5],
      tipp: gut ? `Hier hilft die Restschuldformel. ${start}` : `Hier hilft die Restschuldformel. ${start} Die Sondertilgung geht erst heute ab.`, weg: gut ? `$${t(a.offen)}\\cdot ${Y}-\\frac{${t(c)}\\cdot (${Y}-1)}{${t(i)}}\\approx ${t(b.offen)}$` : `$${t(a.offen)}\\cdot ${Y}-\\frac{${t(c)}\\cdot (${Y}-1)}{${t(i)}}\\approx ${t(b.vor)}$. Sondertilgung: $${t(b.vor)}-${t(S)}=${t(b.offen)}$.`, merke: gut ? `Heute sind noch ${eur(b.offen)} offen` : `Nach der Sondertilgung sind ${eur(b.offen)} offen` });
    /* 6: leicht, was das zweite besondere Jahr an Zinsen bedeutet */
    const zb = b.offen * i;
    if (gut) v2({ id: 'pausenzins', wer: 'praktikantin', frage: `Und in der Pause? Ganz umsonst ist die ja nicht. Wie viel zahlt ${wn} der Bank in diesem Jahr trotzdem?`, soll: zb, bekannt: [[c, 'die ganze Annuität'], [c - zb, 'die Tilgung, die ausfällt'], [b.offen * q, 'die Restschuld mit den Zinsen zusammen'], [a.offen * i, 'der Betrag für das Jahr nach der Sondertilgung']],
      tipp: `In der Tilgungspause fallen nur die Zinsen auf die Restschuld an.`, weg: `$${t(b.offen)}\\cdot ${t(i)}\\approx ${t(cent(zb))}$`, merke: `Im Pausenjahr: ${eur(cent(zb))}, nur Zinsen` });
    else v2({ id: 'gespart', wer: 'praktikantin', frage: `Und das spart auch noch Zinsen. Wie viele Euro Zinsen fallen im nächsten Jahr weg, weil die ${eur(S)} schon getilgt sind?`, soll: S * i, bekannt: [[zb, 'der Betrag, der trotzdem anfällt'], [b.vor * i, 'der Betrag ohne die Sondertilgung'], [S * q, 'die Sondertilgung mit den Zinsen zusammen']],
      tipp: `Auf diesen Teil der Schulden verlangt die Bank keine Zinsen mehr.`, weg: `$${t(S)}\\cdot ${t(i)}=${t(cent(S * i))}$`, merke: `Die Sondertilgung spart im nächsten Jahr ${eur(cent(S * i))} Zinsen` });
    /* 7: leicht, eine Rückfrage aus dem Laden, führt auf die Entscheidung zu */
    if (gut) [() => v2({ id: 'ausfall', wer: ich, frage: `Mehr zahle ich in der Pause also nicht. Wie viel Tilgung fällt in dem Jahr dadurch aus?`, soll: c - zb, bekannt: [[c, 'die ganze Annuität'], [zb, 'nur der Betrag der Zinsen'], [A - zb, 'der Betrag mit der Annuität von ganz am Anfang']],
        tipp: `Normalerweise zahlst du die Annuität. Zieh ab, was auch in der Pause gezahlt wird.`, weg: `$${t(c)}-${t(cent(zb))}=${t(cent(c - cent(zb)))}$`, merke: `Durch die Pause fallen ${eur(cent(c - cent(zb)))} Tilgung aus` }),
      () => v2({ id: 'ohnepause', wer: ich, frage: `Und wenn ich auf die Pause verzichte und ganz normal weiterzahle? Wie viel wäre dann in einem Jahr noch offen?`, soll: b.offen * q - c, bekannt: [[b.offen, 'der Betrag mit der Pause'], [b.offen - c, 'der Betrag ganz ohne Zinsen'], [b.offen * q, 'die Restschuld mit den Zinsen, noch ohne Zahlung'], [c - zb, 'nur der Betrag der Tilgung']],
        tipp: `Zur Restschuld kommen die Zinsen dazu, dann geht die Annuität ab.`, weg: `$${t(b.offen)}+${t(cent(zb))}-${t(c)}=${t(cent(b.offen + cent(zb) - c))}$`, merke: `Ohne Pause wären in einem Jahr ${eur(cent(b.offen + cent(zb) - c))} offen` })][wahl[4]]();
    else [() => v2({ id: 'ohnesonder', wer: ich, frage: `Und wenn ich die Sondertilgung lasse? Wie viel überweise ich der Bank dann mit den ${M} Zahlungen bis zum geplanten Ende noch?`, soll: M * c, bekannt: [[c, 'der Betrag für ein Jahr'], [b.vor, 'die Restschuld ohne die Sondertilgung'], [M * c - b.vor, 'nur der Betrag der Zinsen'], [M * A, 'der Betrag mit der Annuität von ganz am Anfang']],
        tipp: `Es ist jedes Jahr dieselbe Annuität.`, weg: `$${M}\\cdot ${t(c)}=${t(cent(M * c))}$`, merke: `Ohne Sondertilgung: noch ${eur(cent(M * c))} an die Bank` }),
      () => v2({ id: 'zinsen', wer: ich, frage: `Auf den Rest verlangt die Bank aber weiter Zinsen. Wie viele Euro sind das im nächsten Jahr?`, soll: zb, bekannt: [[b.vor * i, 'der Betrag ohne die Sondertilgung'], [S * i, 'der Betrag, der durch die Sondertilgung wegfällt'], [b.offen * q, 'die Restschuld mit den Zinsen zusammen']],
        tipp: `Verzinst wird, was nach der Sondertilgung noch offen ist.`, weg: `$${t(b.offen)}\\cdot ${t(i)}\\approx ${t(cent(zb))}$`, merke: `Nächstes Jahr: ${eur(cent(zb))} Zinsen` })][wahl[4]]();
    return L;
  }

  /* ---------- Berichte ---------- */
  const nahe = (v, w) => Math.abs(v - w) <= Math.max(1, .0005 * Math.abs(w)), d0 = v => eur(Math.round(v), 0), jn = v => { const t = zahl(v, 1).replace(',0', ''); return `${t}${NB}${t === '1' ? 'Jahr' : 'Jahren'}`; };
  /* gleiche Werte in einer Zeile zusammenfassen */
  const gruppen = L => L.reduce((R, [v, t]) => { const r = R.find(o => Math.abs(o.v - v) < .006); if (r) r.t.push(t); else R.push({ v, t: [t] }); return R; }, []).sort((a, b) => a.v - b.v);
  const stand = (t, q, A) => { const r = rest(t.offen, q, A, t.n); return Math.abs(r) < .002 * t.offen ? 'abbezahlt' : r > 0 ? `${d0(r)} offen` : 'früher fertig'; };

  /* nr: 0 oder 1, welcher der beiden Teile */
  const werte = (s, nr, x) => { const t = s.T[nr]; return { nr, x, stufe: stufe(x, t.soll), d: x - t.soll, offen: rest(t.offen, s.q, x, t.n), dauer: dauer(t.offen, s.q, x) }; };
  function bericht(s, e) {
    const { laden, p, q, S } = s, { x, nr } = e, t = s.T[nr], { alt, offen: R, n, soll, rat } = t, G = t.art === 'gut', gut = e.stufe === 'gut', wn = laden.person, f = fehler(t, q), zi = R * p / 100, T1 = alt - zi;
    const kopf = gut ? G ? 'Weniger zahlen, gleiches Ende.' : 'Pause gemacht, gleiches Ende.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas mehr als nötig.' : 'Etwas zu wenig.') : e.d > 0 ? 'Mehr als nötig.' : 'Am Ende bleibt zu viel offen.';
    const grund = gut ? '' : nahe(x, rat) ? G ? `Das war Onkel Ralles Vorschlag. Mit der Sondertilgung fallen aber auch die Zinsen auf dieses Geld weg.` : `Das war Onkel Ralles Vorschlag. Die Bank verlangt nach der Pause aber weiter Zinsen.` : nahe(x, alt) ? G ? 'Das ist die alte Annuität. Damit wäre der Kredit früher abbezahlt.' : 'Das ist die alte Annuität. Nach der Pause fehlt damit am Ende eine Zahlung.'
      : G && nahe(x, f.ohneZinsen) ? 'So wäre es ganz ohne Zinsen.' : !G && nahe(x, f.ganzeVerteilt) ? 'Ausgefallen ist nur die Tilgung, die Zinsen wurden in der Pause ja gezahlt.' : !G && nahe(x, f.zinsenDoppelt) ? 'Da kommen die Zinsen aus der Pause noch dazu. Die sind aber schon bezahlt.' : !G && nahe(x, alt + T1 / n) ? 'Die ausgefallene Tilgung ist verteilt, aber ohne die Zinsen, die darauf anfallen.' : G && nahe(x, f.nurZinsen) ? 'Da fallen nur die Zinsen weg. Getilgt werden muss jetzt aber auch weniger.' : x <= zi ? 'Das deckt nicht einmal die Zinsen, die Schulden sinken nie.' : e.d > 0 ? 'So viel verlangt der Kredit nicht.' : 'Für die Tilgung bleibt zu wenig übrig.';
    const satz = gut ? `Zum geplanten Ende ist alles abbezahlt. Die Annuität ${G ? 'sinkt' : 'steigt'} dafür um ${d0(Math.abs(soll - alt))} im Jahr.` : e.offen > 0 ? `Nach ${n} Zahlungen sind noch ${d0(e.offen)} offen.` : `Der Kredit wäre früher abbezahlt als geplant. Dafür fehlen im Laden jedes Jahr ${d0(e.d)}.`;
    const zeilen = gruppen([[x, 'deine Annuität'], [soll, 'passende Annuität'], [cent(rat), 'Onkel Ralle'], [alt, 'wie bisher']]).map(({ v, t: w }) => [w.join(', '), eur(cent(v)), stand(t, q, v), w.includes('deine Annuität') ? 'deine' : w.includes('passende Annuität') ? 'sgut' : '']), Q = `${qt(p)}^{${n}}`;
    return { kopf, wahl: `Du nimmst ${eur(x)} im Jahr. ${grund}`, satz, titel: 'Welche Annuität passt?', spalten: ['', 'im Jahr', 'geplantes Ende'], zeilen, rechnung: `Neues $K_0$ ist die Restschuld, $n=${n}$: $A=\\frac{${tz(R)}\\cdot ${Q}\\cdot ${tz(p / 100)}}{${Q}-1}\\approx ${tz(soll)}$ €` };
  }

  function partie(key, seed, wunsch, letzte) { return ziehe(key, Kern.fall(FAELLE, seed, wunsch, letzte).zuerst, seed); }
  return { LEUTE, FAELLE, LAEDEN: LEBEN, ZAHLEN, ziehe, partie, fragen, rueckmeldung, stufe, cent, faktor, rest, dauer, fehler, werte, bericht };
})();
if (typeof module !== 'undefined') module.exports = Jahre;
