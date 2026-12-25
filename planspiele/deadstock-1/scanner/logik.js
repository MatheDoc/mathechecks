'use strict';
/* Der Scanner piept, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../deadstock-gemeinsam/ware.js.
   Bezeichnungen: F Fälschung, A Alarm (der Scanner piept). s = P_F(A), a = P_F̄(A). Alle Anzahlen gehen auf, damit Rechnung und Lauf dieselben Zahlen zeigen. */
const Scanner = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { PRUEFZENTRUM, paare, faelsch, pz, pt, dz } = Ware;
  const LEUTE = { sammlerin: 'Sammlerin', fremder: 'Unbekannter Anrufer', lager: 'Lagerchefin', verkauf: 'Verkäuferin', vers: 'Versicherer', buch: 'Buchhalter', vertreter: 'Vertreter der Scannerfirma', labor: 'Laborchefin', einkauf: 'Einkäuferin des Kaufhauses', anwalt: 'Anwältin', nord: 'Chef vom Großhandel Nord', hafen: 'Leiterin des Hafenkontors', rico: 'Rico' };
  /* quelle: woher die erste Lieferung kommt; scanner: Ricos Ware lief über das alte Handgerät oder wie alles andere über den neuen Scanner */
  const FAELLE = { quelle: ['sauber', 'trueb'], scanner: ['gleich', 'schwach'] };
  const QUELLEN = [{ name: 'Großhandel Nord', kurz: 'Nord', von: 'vom Großhandel Nord' }, { name: 'Hafenkontor', kurz: 'Hafenkontor', von: 'vom Hafenkontor' }, { name: 'Rico', kurz: 'Rico', von: 'von Rico' }];
  /* V: Erlös je echtem Paar, N: erste Lieferung, M: Paare für das Kaufhaus */
  const ZAHLEN = {
    mondfahrer: { V: [160, 180, 200, 220, 240], N: [1000, 1200], M: [4000, 5000, 6000] },
    goldrausch: { V: [500, 600, 700, 800], N: [400, 500, 600], M: [2000, 3000] },
    nullserie: { V: [1800, 2000, 2200, 2400], N: [200, 300, 400, 500, 600], M: [1000, 2000, 3000] },
  };
  const SEHR = .02, NOCH = .1;   /* sehr gut und brauchbar: höchstens so weit neben der Lösung, als Anteil */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + 1e-6 ? 'gut' : d <= NOCH * soll + 1e-6 ? 'brauchbar' : 'daneben'; };
  const r9 = x => Math.round(x * 1e9) / 1e9, ganz = x => Math.abs(x - Math.round(x)) < 1e-7, fern = (v, soll) => Math.abs(v - soll) > 1.2 * NOCH * soll;

  /* eine Lieferung von n Paaren mit dem Anteil f an Fälschungen durch einen Scanner (s, a) */
  function lauf(n, f, s, a) { const falsch = n * f, echt = n - falsch, treffer = falsch * s, fehl = echt * a; return { n, falsch, echt, treffer, fehl, alarm: treffer + fehl, still: n - treffer - fehl, durch: falsch - treffer, echtStill: echt - fehl }; }
  const rund = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Math.round(v)]));

  /* Gezogen wird, bis alle Bedingungen halten (README.md, „Zahlen“): Anzahlen gehen auf, jeder naheliegende Fehler und jede einfache Ratestrategie liegt außerhalb der Wertung. */
  function ziehe(key, quelle, scanner, seed) {
    const paar = PRUEFZENTRUM.find(p => p.key === key), Z = ZAHLEN[key], z = zufall(seed), trueb = quelle === 'trueb', schwach = scanner === 'schwach';
    for (let i = 0; i < 400000; i++) {
      const V = z.einer(Z.V), N = z.einer(Z.N), s = z.einer([.8, .85, .9, .95]), a = z.einer([.04, .05, .06, .08, .1, .12, .15]), f = trueb ? z.einer([.25, .3, .35, .4]) : z.einer([.04, .05, .06, .08, .1]);
      if (Math.abs(a - (1 - s)) < .001) continue;   /* sonst fallen Fehlalarm und übersehene Fälschung zusammen */
      const L0 = lauf(N, f, s, a); if (![L0.falsch, L0.treffer, L0.fehl].every(ganz)) continue;
      const L = rund(L0), pE = L.fehl / L.alarm, pS = L.echtStill / L.still, grenze = V * pE, rat = V * (1 - s);
      if (L.durch < 2 || L.fehl < 5 || L.treffer < 5 || pS > .997 || Math.abs(pS - (1 - f)) < .01 || Math.abs(pS - s) < .005) continue;
      if (![rat, V * a, V * L.fehl / N, V * L.treffer / L.alarm, V / 2, V, V * (1 - f), V * f, L.fehl].every(v => fern(v, grenze))) continue;
      /* Teil 2: drei Quellen; die erste Lieferung kam von Nord (sauber) oder Rico (trüb) und behält ihre Quote */
      const M = z.einer(Z.M), aR = z.einer([.1, .15, .2, .25]), aH = z.einer([.2, .25, .3, .35]), aN = r9(1 - aR - aH), fN = trueb ? z.einer([.02, .04, .05, .06, .08]) : f, fH = z.einer([.05, .06, .08, .1, .12, .15]), fR = trueb ? f : z.einer([.2, .25, .3, .35, .4]);
      if (aN < .45 || fH <= fN) continue;
      const sR = schwach ? z.einer([.5, .6, .7]) : s, Q = [[aN, fN, s], [aH, fH, s], [aR, fR, sR]].map(([anteil, q, t], j) => ({ ...QUELLEN[j], anteil, f: q, s: t, L: lauf(M * anteil, q, t, a) }));
      if (sR >= s && schwach || !Q.every(q => ganz(q.L.n) && ganz(q.L.falsch) && ganz(q.L.durch) && q.L.durch > .5)) continue;
      Q.forEach(q => { q.durch = Math.round(q.L.durch); q.falsch = Math.round(q.L.falsch); q.n = Math.round(q.L.n); });
      const X = Q.reduce((u, q) => u + q.durch, 0), an = Q.reduce((u, q) => u + q.falsch, 0), je = V * z.einer([1.2, 1.5]), schaden = X * je, R = Q[2], soll = R.durch * je, pR = R.durch / X;
      if (!ganz(je) || pR > .87 || pR < .3) continue;
      if (![aR * schaden, fR * schaden, schaden, schaden / 2, schaden / 3, R.falsch * je, ...(schwach ? [schaden * R.falsch / an] : [])].every(v => fern(v, soll))) continue;
      /* zweiter Durchgang: Alarm bei Ware vom Hafenkontor, dann noch einmal Alarm */
      const zwei = fH * s * s / (fH * s * s + (1 - fH) * a * a), eins = fH * s / (fH * s + (1 - fH) * a); if (zwei - eins < .06 || zwei > .97 || Math.abs(zwei - s) < .02 || Math.abs(zwei - s * s) < .02) continue;
      /* wer nach seinen Fehlalarmen fragt: die Quelle, deren Ware noch nicht dran war */
      const H = trueb ? 0 : 2, q = Q[H], fe = (1 - q.f) * a, tr = q.f * q.s, pH = fe / (fe + tr); if (Math.abs(pH - tr / (fe + tr)) < .03 || Math.abs(pH - a) < .02 || Math.abs(pH - (1 - q.f)) < .02 || pH < .08) continue;
      return { paar, quelle, scanner, seed, V, N, s, a, f, L, pE, pS, grenze, rat, von: QUELLEN[trueb ? 2 : 0].von, M, sR, Q, X, an, je, schaden, soll, pR, zwei, eins, H, pH, wahl: [z.aus(0, 1), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1)] };
    }
    throw new Error('Kein Zahlensatz: ' + [key, quelle, scanner, seed]);
  }

  const mitEinheit = (v, f) => f.einheit === '%' ? zahl(v, Number.isInteger(v) ? 0 : 1) + NB + '%' : f.einheit ? zahl(v) + NB + (v === 1 && f.einheit === 'Paare' ? 'Paar' : f.einheit) : zahl(v);
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: mitEinheit, nah: (q, x) => q.einheit === '%' ? (Number.isInteger(x) ? .5 : .1) : q.einheit === '€' ? .6 : .01,
    knapp: (q, x) => q.einheit === '%' && Math.abs(x - q.soll) <= 1.5 ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : '' });

  /* Die neun Fragen: vier zur ersten Lieferung, fünf zur Reklamation. Zwischen den großen steht immer eine leichte. */
  function fragen(s) {
    const { L, N, V, a, f, s: e, M, Q, X, je, schaden, paar: { name }, wahl } = s, T = [], P = 100;
    const w = (p, n) => ({ wert: P * p, name: n, e: '%' }), st = (n, t) => ({ wert: n, name: t, e: 'Paare' }), neu = o => T.push({ wert: KLEIN, einheit: 'Paare', tol: .01, hinweis: '', ...o, bekannt: o.bekannt.filter(b => (b.e || 'Paare') === (o.einheit || 'Paare')) });
    const PROZ = { einheit: '%', tol: .6, hinweis: 'Auf ganze Prozent gerundet genügt.' }, bruch = (x, y) => `\\frac{${dz(x)}}{${dz(y)}}`;
    const anteile = [w(f, 'der Anteil der Fälschungen an der Lieferung'), w(e, 'der Anteil der Fälschungen, die der Scanner erkennt'), w(1 - e, 'der Anteil der Fälschungen, die er übersieht'), w(a, 'der Anteil der echten Paare, bei denen er piept'), w(1 - a, 'der Anteil der echten Paare, die ohne Piepen durchkommen')];
    const zahlen = [st(L.falsch, 'die Zahl aller Fälschungen in der Lieferung'), st(L.echt, 'die Zahl aller echten Paare'), st(L.treffer, 'die Zahl der Fälschungen mit Piepen'), st(L.fehl, 'die Zahl der echten Paare mit Piepen'), st(L.durch, 'die Zahl der Fälschungen ohne Piepen'), st(L.echtStill, 'die Zahl der echten Paare ohne Piepen'), st(L.alarm, 'die Zahl der Paare mit Piepen'), st(L.still, 'die Zahl der Paare ohne Piepen'), st(N, 'die ganze Lieferung')];

    /* 0: leichter Einstieg, Datenblatt lesen */
    [() => neu({ id: 'echt', ...PROZ, wer: 'sammlerin', frage: `Mein ${name} ist echt, ich stand damals selbst in der Schlange. Wie wahrscheinlich piept Ihr Gerät trotzdem?`, soll: P * a, bekannt: anteile,
        tipp: `Sie fragt nach $P_{\\overline{F}}(A)$: Ihr Paar ist echt, das ist die Bedingung. Im Datenblatt steht das Gegenteil von Piepen.`, weg: `$P_{\\overline{F}}(A)=1-${dz(1 - a)}=${dz(a)}$, also ${pz(a)}`, merke: `Bei einem echten Paar piept es mit ${pz(a)}` }),
     () => neu({ id: 'falsch', ...PROZ, wer: 'fremder', frage: `Rein theoretisch: Jemand bringt einen ${name} vorbei, der … sagen wir, nicht vom Hersteller ist. Wie wahrscheinlich bleibt das Gerät still?`, soll: P * (1 - e), bekannt: anteile,
        tipp: `Er fragt nach $P_F(\\overline{A})$: Das Paar ist gefälscht, das ist die Bedingung. Im Datenblatt steht das Gegenteil von Stillbleiben.`, weg: `$P_F(\\overline{A})=1-${dz(e)}=${dz(1 - e)}$, also ${pz(1 - e)}`, merke: `Bei einer Fälschung bleibt es mit ${pz(1 - e)} still` })][wahl[0]]();
    /* 1: Pfade addieren */
    const pA = f * e + (1 - f) * a;
    [() => neu({ id: 'tisch', wer: 'lager', frage: `Wo es piept, kommt das Paar vom Band auf den Tisch. Für wie viele Paare von dieser Lieferung brauche ich dort Platz?`, soll: L.alarm, bekannt: zahlen,
        tipp: 'Piepen kann es bei Fälschungen und bei echten Paaren. Bestimme beide Anzahlen.', weg: `Gefälscht mit Alarm: $${N}\\cdot ${dz(f)}\\cdot ${dz(e)}=${L.treffer}$. Echt mit Alarm: $${N}\\cdot ${dz(1 - f)}\\cdot ${dz(a)}=${L.fehl}$. Zusammen $${L.treffer}+${L.fehl}=${L.alarm}$.`, merke: `Bei ${zahl(L.alarm)}${NB}Paaren piept es` }),
     () => neu({ id: 'karton', wer: 'lager', frage: `Was ohne Piepen durchläuft, packt mein Team sofort in Verkaufskartons, jedes Paar in einen. Wie viele Kartons brauche ich für diese Lieferung?`, feld: 'Kartons', soll: L.still, bekannt: zahlen,
        tipp: 'Still bleibt es bei den meisten echten Paaren und bei einigen Fälschungen. Bestimme beide Anzahlen.', weg: `Echt ohne Alarm: $${N}\\cdot ${dz(1 - f)}\\cdot ${dz(1 - a)}=${tz(L.echtStill)}$. Gefälscht ohne Alarm: $${N}\\cdot ${dz(f)}\\cdot ${dz(1 - e)}=${L.durch}$. Zusammen $${tz(L.echtStill)}+${L.durch}=${tz(L.still)}$.`, merke: `Bei ${zahl(L.still)}${NB}Paaren bleibt es still` })][wahl[1]]();
    /* 2: leicht */
    [() => neu({ id: 'haftung', wer: 'vers', frage: `Ich hafte für jede Fälschung, die unbemerkt in euren Verkauf rutscht. Von wie vielen gehe ich bei dieser Lieferung aus?`, soll: L.durch, bekannt: zahlen,
        tipp: 'Unbemerkt heißt: gefälscht und ohne Piepen. Er meint die Anzahl, nicht den Anteil.', weg: `Gefälscht sind $${N}\\cdot ${dz(f)}=${L.falsch}$ Paare. Davon übersieht der Scanner ${pz(1 - e)}: $${L.falsch}\\cdot ${dz(1 - e)}=${L.durch}$.`, merke: `${faelsch(L.durch)} ${L.durch === 1 ? 'rutscht' : 'rutschen'} durch` }),
     () => neu({ id: 'umsatz', einheit: '€', tol: .5, wer: 'buch', frage: `Angenommen, wir könnten jedes echte Paar aus dieser Lieferung verkaufen. Wie viel Geld käme dann herein?`, soll: L.echt * V, bekannt: [[N * V, 'der Betrag, wenn alle Paare echt wären'], [L.falsch * V, 'der Betrag für die gefälschten Paare'], [L.echtStill * V, 'nur der Betrag für echte Paare ohne Piepen'], [L.still * V, 'der Betrag für alle Paare ohne Piepen']].map(([wert, n]) => ({ wert, name: n, e: '€' })),
        tipp: 'Bestimme zuerst, wie viele Paare der Lieferung echt sind.', weg: `Echt sind $${tz(N)}\\cdot ${dz(1 - f)}=${tz(L.echt)}$ Paare, also $${tz(L.echt)}\\cdot ${tz(V)}=${tz(L.echt * V)}$.`, merke: `Alle ${paare(L.echt).replace('Paare', 'echten Paare')} bringen ${eur(L.echt * V)}` })][wahl[2]]();
    /* 3: groß, bedingt gegen die Baumrichtung, aber für die stillen Paare. Die Entscheidung verlangt dasselbe für die Paare mit Alarm. */
    neu({ id: 'schild', wert: GROSS, einheit: '%', tol: .15, hinweis: 'Auf eine Nachkommastelle genau.', wer: 'verkauf', frage: `In meinem Regal stehen nur Paare, bei denen es still blieb. Ich will aufs Schild schreiben, wie sicher so ein Paar echt ist. Wie viel Prozent?`, soll: P * s.pS, bekannt: anteile.concat(w(L.echtStill / N, 'der Anteil der echten Paare ohne Piepen an allen Paaren'), w(1 - s.pS, 'der Anteil der Fälschungen im Regal'), w(1 - f, 'der Anteil der echten Paare an der ganzen Lieferung'), w(1 - pA, 'der Anteil der Paare ohne Piepen')),
      tipp: `Gesucht ist $P_{\\overline{A}}(\\overline{F})$. Das Ganze sind nur die Paare ohne Piepen, nicht die ganze Lieferung.`, weg: `Echt ohne Alarm: $${dz(1 - f)}\\cdot ${dz(1 - a)}=${dz((1 - f) * (1 - a))}$. Gefälscht ohne Alarm: $${dz(f)}\\cdot ${dz(1 - e)}=${dz(f * (1 - e))}$. $P_{\\overline{A}}(\\overline{F})=${bruch((1 - f) * (1 - a), 1 - pA)}\\approx ${dz(s.pS, 4)}$, also ${pz(s.pS, 1)}`, merke: `Ohne Piepen ist ein Paar mit ${pz(s.pS, 1)} echt` });

    /* ---------- Reklamation ---------- */
    const [nord, hafen, rico] = Q, z2 = o => neu({ zwei: true, ...o }), quellen = Q.flatMap(q => [st(q.n, `die Zahl aller Paare ${q.von}`), st(q.falsch, `die Zahl der Fälschungen ${q.von}`), st(q.durch, `die Zahl der übersehenen Fälschungen ${q.von}`)]).concat(st(X, 'die Zahl aller Fälschungen im Kaufhaus'), st(M, 'die Zahl aller gescannten Paare'));
    /* 4: leicht */
    [() => z2({ id: 'einzeln', einheit: '€', tol: .5, wer: 'buch', frage: `Autsch. Was kostet uns eine einzige dieser Fälschungen?`, soll: je, bekannt: [{ wert: schaden, name: 'der ganze Schaden', e: '€' }, { wert: V, name: 'der Preis eines echten Paars', e: '€' }],
        tipp: `Der Schaden verteilt sich gleichmäßig auf ${faelsch(X)}.`, weg: `$${tz(schaden)}:${X}=${tz(je)}$`, merke: `Jede Fälschung im Kaufhaus kostet ${eur(je)}` }),
     () => z2({ id: 'ricopaare', wer: 'lager', frage: `Ich suche die Lieferscheine heraus. Wie viele der ${zahl(M)} Paare kamen denn von Rico?`, soll: rico.n, bekannt: quellen.concat(st(M - rico.n, 'die Zahl der Paare von den anderen beiden')),
        tipp: 'Die Tabelle nennt den Anteil jeder Quelle an der Ware.', weg: `$${tz(M)}\\cdot ${dz(rico.anteil)}=${tz(rico.n)}$`, merke: `Von Rico kamen ${paare(rico.n)}` })][wahl[3]]();
    /* 5: groß, zweiter Durchgang */
    const e1 = hafen.f * e * e, g1 = (1 - hafen.f) * a * a;
    z2({ id: 'zweimal', ...PROZ, wert: GROSS, wer: 'vertreter', frage: `Lasst alles, was piept, doch noch einmal durch den neuen Scanner laufen! Er prüft dann unabhängig vom ersten Mal. Ein Paar vom Hafenkontor piept zweimal: Wie sicher ist es eine Fälschung?`, soll: P * s.zwei,
      bekannt: anteile.slice(1).concat(w(s.eins, 'die Wahrscheinlichkeit nach nur einem Alarm'), w(e * e, 'der Anteil der Fälschungen, bei denen es zweimal piept'), w(e1, 'der Anteil der gefälschten Paare mit zwei Alarmen an allen Paaren'), w(1 - s.zwei, 'die Wahrscheinlichkeit, dass das Paar echt ist'), w(hafen.f, 'der Anteil der Fälschungen beim Hafenkontor')),
      tipp: 'Der Baum bekommt eine dritte Stufe. Nur die beiden Pfade mit zwei Alarmen zählen.', weg: `Gefälscht, zweimal Alarm: $${dz(hafen.f)}\\cdot ${dz(e)}^2=${dz(e1)}$. Echt, zweimal Alarm: $${dz(1 - hafen.f)}\\cdot ${dz(a)}^2=${dz(g1)}$. Zusammen $${dz(e1 + g1)}$. Gesucht: $${bruch(e1, e1 + g1)}\\approx ${dz(s.zwei, 4)}$, also ${pz(s.zwei, 1)}`, merke: `Hafenkontor, zweimal Alarm: mit ${pz(s.zwei, 1)} gefälscht` });
    /* 6: leicht. Fragt gleich Nord nach seinen Fehlalarmen, kommt danach das Hafenkontor zu Wort, deshalb hier immer die Anwältin. */
    const hafenHier = s.H === 2 && wahl[4];
    hafenHier ? z2({ id: 'hafenfalsch', wer: 'hafen', frage: `Mir ist das sehr unangenehm. Wie viele Fälschungen steckten in unserer Ware, bevor ihr sie gescannt habt?`, soll: hafen.falsch, bekannt: quellen,
        tipp: 'Sie meint alle Fälschungen, auch die vom Scanner erkannten. Bestimme zuerst, wie viele Paare vom Hafenkontor kamen.', weg: `Vom Hafenkontor kamen $${tz(M)}\\cdot ${dz(hafen.anteil)}=${tz(hafen.n)}$ Paare, davon gefälscht $${tz(hafen.n)}\\cdot ${dz(hafen.f)}=${tz(hafen.falsch)}$.`, merke: `Das Hafenkontor lieferte ${faelsch(hafen.falsch)} an` })
      : z2({ id: 'ricofalsch', wer: 'anwalt', frage: `Rico behauptet, er habe euch kaum Fälschungen geliefert. Wie viele steckten in seiner Ware, bevor ihr sie gescannt habt?`, soll: rico.falsch, bekannt: quellen,
        tipp: 'Sie meint alle Fälschungen, auch die vom Scanner erkannten. Bestimme zuerst, wie viele Paare von Rico kamen.', weg: `Von Rico kamen $${tz(M)}\\cdot ${dz(rico.anteil)}=${tz(rico.n)}$ Paare, davon gefälscht $${tz(rico.n)}\\cdot ${dz(rico.f)}=${tz(rico.falsch)}$.`, merke: `Rico lieferte ${faelsch(rico.falsch)} an` });
    /* 7: groß, bedingt für eine andere Quelle */
    const q = Q[s.H], fe = (1 - q.f) * a, tr = q.f * q.s;
    z2({ id: 'fehlalarm', ...PROZ, wert: GROSS, wer: s.H ? 'rico' : 'nord', frage: s.H ? `Bei meiner Ware piept ${s.scanner === 'schwach' ? 'eure alte Kiste' : 'euer Gerät'} doch dauernd falsch! Wie viel Prozent meiner Paare mit Alarm waren in Wahrheit echt?` : `Bei unserer guten Ware kann euer Gerät ja nur falsch piepen! Wie viel Prozent unserer Paare mit Alarm waren denn wirklich echt?`, soll: P * s.pH,
      bekannt: [w(a, 'der Anteil der echten Paare, bei denen es piept'), w(1 - q.f, 'der Anteil der echten Paare an dieser Ware'), w(q.f, 'der Anteil der Fälschungen an dieser Ware'), w(q.s, 'der Anteil der Fälschungen, die erkannt werden'), w(1 - q.s, 'der Anteil der Fälschungen, die übersehen werden'), w(fe, 'der Anteil der echten Paare mit Alarm an dieser ganzen Ware'), w(1 - s.pH, 'der Anteil der Fälschungen unter den Paaren mit Alarm'), w(fe + tr, 'der Anteil der Paare mit Alarm an dieser Ware'), w(s.pE, 'der Wert für die erste Lieferung')],
      tipp: `Gesucht ist $P_A(\\overline{F})$, nur für diese Quelle. Das Ganze sind ihre Paare mit Alarm.`, weg: `Echt mit Alarm: $${dz(1 - q.f)}\\cdot ${dz(a)}=${dz(fe)}$. Gefälscht mit Alarm: $${dz(q.f)}\\cdot ${dz(q.s)}=${dz(tr)}$. $P_A(\\overline{F})=${bruch(fe, fe + tr)}\\approx ${dz(s.pH, 4)}$, also ${pz(s.pH, 1)}`, merke: `${pz(s.pH, 1)} ${s.H ? 'von Ricos Paaren' : 'der Nord-Paare'} mit Alarm waren echt` });
    /* 8: leicht, führt an die Entscheidung heran */
    const k = s.H === 0 || (!hafenHier && wahl[5]) ? 1 : 0, u = Q[k];
    z2({ id: 'durch', wer: k ? 'hafen' : 'nord', frage: k ? `Ihr hattet doch einen Scanner! Wie viele Fälschungen von uns sind denn überhaupt bis ins Kaufhaus gekommen?` : `Zwanzig Jahre Partnerschaft! Wie viele Fälschungen von uns sind denn überhaupt bis ins Kaufhaus gekommen?`, soll: u.durch, bekannt: quellen,
      tipp: 'Ins Kaufhaus kamen nur Paare ohne Piepen. Gesucht sind die Fälschungen, die der Scanner übersehen hat.', weg: `Gefälscht waren $${tz(M)}\\cdot ${dz(u.anteil)}\\cdot ${dz(u.f)}=${tz(u.falsch)}$ Paare. Übersehen werden ${pz(1 - u.s)}: $${tz(u.falsch)}\\cdot ${dz(1 - u.s)}=${tz(u.durch)}$.`, merke: `${faelsch(u.durch)} ${u.von} ${u.durch === 1 ? 'kam' : 'kamen'} ins Kaufhaus` });
    return T;
  }

  /* ---------- Entscheidung 1: Preisgrenze für das Labor ---------- */
  const werteLabor = (s, g) => ({ g, stufe: stufe(g, s.grenze), d: g - s.grenze });
  const nahe = (v, x) => Math.abs(v - x) <= Math.max(.6, .006 * x);
  function berichtLabor(s, e) {
    const { L, V, N, a, grenze, rat, s: er } = s, n = L.alarm, erloes = L.fehl * V, g = e.g, plus = erloes - n * g, gut = e.stufe === 'gut', gr = Math.round(grenze * 100) / 100;
    const kopf = gut ? 'Genau an der Grenze.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Fast, aber etwas zu hoch.' : 'Fast, aber etwas zu niedrig.') : e.d > 0 ? 'Bei diesem Preis zahlst du drauf.' : 'So landen echte Paare im Müll.';
    const grund = gut ? '' : nahe(g, rat) ? `Das war der Vorschlag des Vertreters. ${pz(er)} ist aber der Anteil der Fälschungen, die erkannt werden, nicht der Anteil der Fälschungen unter den Paaren mit Alarm.`
      : nahe(g, V * a) ? `${pz(a)} aller echten Paare lösen Alarm aus. Gefragt war umgekehrt, wie viele der Paare mit Alarm echt sind.`
      : nahe(g, V * L.fehl / N) ? `Du hast die ${zahl(L.fehl)} echten Paare auf alle ${zahl(N)} bezogen. Ins Labor gehen aber nur die ${zahl(n)} mit Alarm.`
      : nahe(g, V * L.treffer / n) ? 'Du hast mit dem Anteil der Fälschungen gerechnet. Geld bringen die echten Paare.'
      : nahe(g, V) ? 'So viel wäre das Labor nur wert, wenn alle Paare mit Alarm echt wären.'
      : e.d > 0 ? 'Die echten Paare bringen weniger ein, als das Labor dann kostet.' : 'Auch ein teureres Labor hätte sich noch gelohnt.';
    const satz = `Von ${paare(n).replace('Paare', 'Paaren')} mit Alarm sind ${zahl(L.fehl)} echt. Das Labor findet sie, und sie bringen ${eur(erloes)}. ${gut ? 'Bis zu deiner Grenze lohnt sich das Labor, darüber nicht mehr.' : e.d > 0 ? `Zu deiner Grenze kostet das Labor ${eur(n * g, 0)}, also ${eur(-plus, 0)} mehr.` : `Verlangt das Labor mehr als ${eur(g)}, wirfst du alle ${zahl(n)} Paare weg, obwohl sich die Prüfung bis ${eur(gr)} noch lohnt.`}`;
    const Z = [[g, 'deine Grenze'], [gr, 'richtige Grenze'], [rat, 'Vertreter']], R = []; Z.forEach(([v, t]) => { const r = R.find(q => Math.abs(q.v - v) < .005); if (r) r.t.push(t); else R.push({ v, t: [t] }); });
    const zeilen = R.sort((x, y) => x.v - y.v).map(({ v, t }) => { const rest = Math.round(erloes - n * v), nn = Math.abs(rest) <= n * .005 + 1 ? 0 : rest; return [t.join(', '), eur(v), eur(Math.round(n * v), 0), eur(erloes), (nn > 0 ? '+' : '') + eur(nn, 0), t.includes('deine Grenze') ? 'deine' : t.includes('richtige Grenze') ? 'sgut' : '']; });
    return { kopf, wahl: `Du zahlst höchstens ${eur(g)} je Paar. ${grund}`, satz, titel: 'Was darf das Labor kosten?', spalten: ['', 'je Paar', `Labor, ${zahl(n)} Paare`, `Erlös, ${zahl(L.fehl)} echte`, 'bliebe'], zeilen,
      rechnung: `Unter den Paaren mit Alarm sind echt: $P_A(\\overline{F})=\\frac{${tz(L.fehl)}}{${tz(L.treffer)}+${tz(L.fehl)}}\\approx ${dz(s.pE, 4)}$. Ein Paar mit Alarm bringt nach der Prüfung im Schnitt $\\frac{${tz(L.fehl)}}{${tz(n)}}\\cdot ${tz(V)}\\approx ${tz(grenze, 2)}$ €.` };
  }

  /* ---------- Entscheidung 2: Forderung an Rico ---------- */
  const werteRegress = (s, x) => ({ x, stufe: stufe(x, s.soll), d: x - s.soll });
  function berichtRegress(s, e) {
    const { Q, X, an, schaden, soll, je, pR } = s, R = Q[2], schwach = s.scanner === 'schwach', x = e.x, gut = e.stufe === 'gut', ohne = schaden * R.falsch / an;
    const kopf = gut ? 'Die Forderung hält.' : e.stufe === 'brauchbar' ? 'Fast der richtige Anteil.' : e.d > 0 ? 'Das Gericht streicht die Forderung zusammen.' : 'Du bleibst auf Ricos Schaden sitzen.';
    const grund = gut ? '' : nahe(x, R.anteil * schaden) ? `Das ist Ricos Anteil an der Ware (${pz(R.anteil)}), nicht sein Anteil an den Fälschungen im Kaufhaus.`
      : schwach && nahe(x, ohne) ? 'Das ist sein Anteil an allen angelieferten Fälschungen. Seine liefen aber über das alte Handgerät, dort rutschen mehr durch.'
      : nahe(x, schaden) ? 'Auch von den anderen beiden sind Fälschungen durchgerutscht.' : nahe(x, R.f * schaden) ? `${pz(R.f)} von Ricos Ware ist gefälscht. Gefragt war, wie viele der Fälschungen von Rico stammen.`
      : nahe(x, R.falsch * je) ? 'Du hast alle seine Fälschungen gezählt, auch die vom Scanner erkannten.' : e.d > 0 ? 'So viele der Fälschungen stammen nicht von ihm.' : 'Von ihm stammen mehr der Fälschungen.';
    const satz = `${gut ? 'Der Gutachter rechnet nach und bestätigt den Betrag.' : e.d > 0 ? `Der Gutachter erkennt nur ${eur(soll)} an. Die übrigen ${eur(e.d, 0)} und den Streit darum zahlst du.` : `Der Gutachter hätte ${eur(soll)} anerkannt. Es fehlen dir ${eur(-e.d, 0)}.`} ${schwach ? `Rico liefert nur ${pz(R.anteil)} der Ware, aber ${pz(pR, 0)} der Fälschungen, die der Scanner übersieht.` : 'Der Scanner übersieht bei allen drei denselben Anteil. Deshalb zählt nur, wie viele Fälschungen jeder angeliefert hat.'}`;
    const zeilen = Q.map((q, i) => [q.name, zahl(q.falsch), pz(1 - q.s), zahl(q.durch), pz(q.durch / X, 1), eur(q.durch * je), i === 2 ? 'sgut' : '']).concat([['deine Forderung', '', '', '', pz(x / schaden, 1), eur(x), 'deine']]);
    const t = q => q.anteil * q.f * (1 - q.s), S = Q.reduce((u, q) => u + t(q), 0);
    return { kopf, wahl: `Du forderst ${eur(x)} von Rico. ${grund}`, satz, titel: 'Von wem stammen die Fälschungen im Kaufhaus?', spalten: ['Quelle', 'gefälscht', 'übersehen', 'im Kaufhaus', 'Anteil', 'Schaden'], zeilen,
      rechnung: `Pfad von Rico: $${dz(R.anteil)}\\cdot ${dz(R.f)}\\cdot ${dz(1 - R.s)}=${dz(t(R))}$, alle drei Pfade zusammen $${dz(S)}$. Sein Anteil ist $\\frac{${dz(t(R))}}{${dz(S)}}\\approx ${dz(pR, 4)}$, vom Schaden also $${tz(soll)}$ €.` };
  }

  function partie(key, seed, wunsch, letzte) { const v = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, v.quelle, v.scanner, seed); }
  return { LEUTE, FAELLE, QUELLEN, SNEAKER: PRUEFZENTRUM, ZAHLEN, ziehe, partie, fragen, rueckmeldung, stufe, werteLabor, berichtLabor, werteRegress, berichtRegress };
})();
if (typeof module !== 'undefined') module.exports = Scanner;
