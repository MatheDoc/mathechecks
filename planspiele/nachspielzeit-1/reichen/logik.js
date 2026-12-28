'use strict';
/* Das muss reichen, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../nachspielzeit-gemeinsam/klienten.js.
   K: heute auf dem Konto, R: Entnahme im Jahr, N Jahre lang, danach ist E da. Z: Preis des Traums, nach t Jahren liegt genau so viel auf dem Konto.
   Nach k Jahren kommt ein neuer Beruf: Jetzt liegt G auf dem Konto, M Jahre lang wird A eingezahlt, danach ist E2 da. Z2: neuer Preis des Traums.
   vor, vor2: gezahlt wird zu Neujahr (vorschüssig, zum ersten Mal heute), sonst zu Silvester. Heute ist jeweils Neujahr. */
const Reichen = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { ABPFIFF, jahre, jahren, pz, fak, qt, kurz } = Klienten;
  const LEUTE = { beraterin: 'Beraterin', bank: 'Bankberater', mila: 'Mila', rudi: 'Rudi', henk: 'Henk', ralle: 'Onkel Ralle', praktikantin: 'Praktikantin' }, ALTER = 34;
  /* traum: Nominativ, Akkusativ, „für eine eigene …“, Satzanfang im zweiten Teil */
  const TEXT = { mila: { unter: 'Turnerin · Erspartes rund 150 000 €', text: 'Träumt von einer eigenen Turnhalle. Bis dahin wird gelebt, und zwar vom Ersparten.', traum: ['die Turnhalle', 'die Turnhalle', 'eine eigene Turnhalle', 'Die größere Turnhalle'] }, rudi: { unter: 'Schlagersänger · Erspartes rund 550 000 €', text: 'Träumt von einem Ausflugsschiff mit Bühne. Das Publikum kann dann nicht mehr weg.', traum: ['das Schiff', 'das Schiff', 'ein eigenes Ausflugsschiff', 'Das größere Schiff'] }, henk: { unter: 'Torwart · Erspartes rund 2 000 000 €', text: 'Träumt von einer eigenen Torwartschule. Alle Kinder sollen dort ins Tor dürfen.', traum: ['die Torwartschule', 'die Torwartschule', 'eine eigene Torwartschule', 'Die größere Torwartschule'] } };
  const KLIENTEN = ABPFIFF.map(k => ({ ...k, ...TEXT[k.key], unter: TEXT[k.key].unter.replace(/ (?=\d{3}|€)/g, NB) }));
  /* mehr: Entnahme größer als die Zinsen, das Konto schrumpft; weniger: es wächst trotzdem */
  const FAELLE = { entnahme: ['mehr', 'weniger'], zahltag: ['neujahr', 'silvester'] };
  /* K in Tausend als [von, bis, Schritt]; r: Schritt für Entnahme und Einzahlung, z: für den Preis des Traums */
  const ZAHLEN = { mila: { K: [120, 190, 5], r: 500, z: 5000 }, rudi: { K: [450, 700, 10], r: 1000, z: 10000 }, henk: { K: [1500, 2600, 50], r: 5000, z: 50000 } };
  const SEHR = .002, NOCH = .05;   /* sehr gut und brauchbar: höchstens so weit neben der Lösung, als Anteil */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + .01 ? 'gut' : d <= NOCH * soll + .01 ? 'brauchbar' : 'daneben'; };
  const fern = (v, soll, um = 1.08 * NOCH) => Math.abs(v - soll) > um * soll, cent = x => Math.round(x * 100 + 1e-7) / 100, rund = (x, s) => Math.round(x / s) * s;
  /* Endwert von n Zahlungen zu je 1 €; Guthaben nach n Jahren, r negativ bei Entnahmen; Jahre bis zum Guthaben Z */
  const faktor = (q, n, vor) => (q ** n - 1) / (q - 1) * (vor ? q : 1), ende = (K, r, q, n, vor) => K * q ** n + r * faktor(q, n, vor), bis = (K, r, q, Z, vor) => { const c = r * (vor ? q : 1), i = q - 1; return Math.log((Z * i + c) / (K * i + c)) / Math.log(q); };

  /* Gezogen wird, bis jeder naheliegende Fehler außerhalb der Wertung liegt (README.md, „Zahlen“) */
  function ziehe(key, entnahme, zahltag, seed) {
    const wer = KLIENTEN.find(k => k.key === key), D = ZAHLEN[key], z = zufall(seed), vor = zahltag === 'neujahr', mehr = entnahme === 'mehr'; let anteil;
    for (let i = 0; i < 200000; i++) {
      if (i % 4000 === 0) anteil = z.aus(...(mehr ? [105, 140] : [130, 200])) / 100;   /* Rest gemessen an der Rechnung ohne Zinsen: breit gestreut gegen Schätzen */
      const p = z.aus(...(mehr ? [10, 19] : [14, 20])) / 4, q = fak(p), N = z.aus(9, 14), K = 1000 * z.aus(...D.K), R = rund(K * (q - 1) * z.aus(...(mehr ? [135, 260] : [60, 88])) / 100, D.r), E = ende(K, -R, q, N, vor), ohne = K - N * R;
      if (R < 2 * D.r || ohne < .12 * K || Math.abs(E / ohne - (mehr ? 1 + (anteil - 1) * 2 : anteil)) > .03 || (mehr ? E > .92 * K : E < 1.06 * K)) continue;
      if (![ohne, K, K * q ** N, ende(K, R, q, N, vor), K * q ** N - N * R].every(v => fern(v, E)) || !fern(ende(K, -R, q, N, !vor), E, .012)) continue;
      const Z = rund(ende(K, -R, q, z.aus(30, 10 * N - 15) / 10, vor), D.z), t = bis(K, -R, q, Z, vor); if (!(t > 2.5 && t < N - 1.2) || Math.abs(Z - K) < 2 * D.z || !fern(Z, E, 1.04 * NOCH) || Math.abs(t - Math.round(t)) < .1 || Math.abs(bis(K, -R, q, Z, !vor) - t) < .08) continue;
      /* neuer Beruf */
      const vor2 = !!z.aus(0, 1), k = z.aus(3, N - 4), G = Math.round(ende(K, -R, q, k, vor)), M = z.aus(6, 12), A = rund(G * z.aus(6, 14) / 100, D.r), E2 = ende(G, A, q, M, vor2);
      if (A < 2 * D.r || A === R || ![G + M * A, G * q ** M, A * faktor(q, M, vor2), ende(G, -A, q, M, vor2), G * q ** M + M * A].every(v => fern(v, E2)) || !fern(ende(G, A, q, M, !vor2), E2, .012)) continue;
      const Z2 = rund(E2 * z.aus(108, 130) / 100, D.z), r2 = (Z2 - G * q ** M) / faktor(q, M, vor2), K2 = (Z2 - A * faktor(q, M, vor2)) / q ** M; if (!fern(Z2, E2, .07) || Z2 <= Z || K2 < G) continue;
      return { wer, entnahme, zahltag, mehr, vor, vor2, seed, K, R, p, q, N, E, Z, t, k, G, M, A, E2, Z2, r2, K2, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, entnahme, zahltag, seed]);
  }

  const schreibe = (v, f) => f.einheit === '€' ? eur(v) : kurz(v, 2) === '1' ? '1' + NB + 'Jahr' : kurz(v, 2) + NB + f.einheit;
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe, nah: (q, w, x) => q.einheit === '€' ? Math.max(.6, 2e-5 * Math.abs(x)) : .06,
    knapp: (q, w) => Math.abs(w - q.soll) <= .01 * q.soll ? 'Das ist knapp daneben. Rechne mit ungerundeten Zwischenwerten.' : '' });

  /* Zahltag im Satz; Terme: verzinstes Kapital, Rentenendwert */
  const wann = vor => vor ? 'zu Neujahr' : 'zu Silvester', art = vor => vor ? 'am Jahresanfang, also vorschüssig' : 'am Jahresende, also nachschüssig', T = v => tz(v);
  const kapT = (p, K, n) => `${T(K)}\\cdot ${qt(p)}^{${n}}`, vorT = (p, vor) => vor ? '\\cdot ' + qt(p) : '', endT = (p, r, n, vor) => `\\dfrac{${T(r)}${vorT(p, vor)}\\cdot (${qt(p)}^{${n}}-1)}{${T(p / 100)}}`;

  /* Die acht Fragen: vier zum Entnahmeplan, vier zum neuen Beruf */
  function fragen(s) {
    const { wer, mehr, vor, vor2, K, R, p, q, N, E, Z, t, G, M, A, E2, Z2, r2, K2, wahl } = s, L = [], ich = wer.key, Q = qt(p), i = p / 100, [, traum] = wer.traum, neuerTraum = wer.traum[3];
    /* Fällt ein Fehlerwert zufällig mit der Lösung zusammen, gilt er als richtig und bekommt keine eigene Rückmeldung */
    const neu = o => { const f = { wert: KLEIN, einheit: '€', tol: 1, hinweis: '', ...o }, B = o.bekannt.map(([wert, name]) => ({ wert, name })); f.bekannt = B.filter(b => isFinite(b.wert) && b.wert > 0 && !Kern.stimmt(f, b.wert)); f.zusammen = B.filter(b => Kern.stimmt(f, b.wert)).length; L.push(f); };
    const eins = { einheit: 'Jahre', hinweis: 'Auf eine Nachkommastelle gerundet genügt.', tol: .06 };
    /* 0: leichter Einstieg */
    [() => neu({ id: 'anteil', einheit: '%', tol: .06, hinweis: 'Auf eine Nachkommastelle gerundet genügt.', wer: ich, frage: `Jedes Jahr ${eur(R)} zum Leben, das klingt doch bescheiden. Wie viel Prozent von meinem Geld sind das heute?`, soll: 100 * R / K, bekannt: [[R / K, 'der Anteil als Dezimalzahl, nicht in Prozent'], [K / R, 'der umgekehrte Quotient'], [p, 'der Zinssatz'], [100 * N * R / K, 'der Anteil für alle Jahre zusammen']],
        tipp: `Das ganze Geld auf dem Konto sind 100${NB}%.`, weg: `$\\frac{${T(R)}}{${T(K)}}\\cdot 100\\approx ${tz(100 * R / K, 2)}$`, merke: `Die Entnahme ist ${zahl(100 * R / K, 1)}${NB}% vom Guthaben` }),
     () => neu({ id: 'nurzinsen', wer: ich, frage: `Jedes Jahr ${eur(R)} zum Leben. Zahlt mir das nicht die Bank? Wie viel Zinsen gibt es im ersten Jahr, wenn ich nichts abhebe?`, soll: K * i, bekannt: [[K * q, 'das Guthaben mit Zinsen'], [R * i, 'nur die Zinsen auf die Entnahme'], [K * p, 'hundertmal so viel'], [K * i * 10, 'zehnmal so viel']],
        tipp: `Gesucht sind ${pz(p)} vom Guthaben.`, weg: `$${T(K)}\\cdot ${T(i)}=${T(cent(K * i))}$`, merke: `Ohne Entnahme gibt es im ersten Jahr ${eur(cent(K * i))} Zinsen` })][wahl[0]]();
    /* 1: das erste Jahr */
    const E1 = ende(K, -R, q, 1, vor), Ea = ende(K, -R, q, 1, !vor), d = Math.abs(E1 - K), erst = vor ? `$(${T(K)}-${T(R)})\\cdot ${Q}=${T(cent(E1))}$` : `$${T(K)}\\cdot ${Q}-${T(R)}=${T(cent(E1))}$`, wie = mehr ? 'weniger' : 'mehr';
    [() => neu({ id: 'stand1', wer: 'bank', frage: `Rechnen wir das erste Jahr durch: ${wer.name} hebt ${wann(vor)} ${eur(R)} ab, und zu Silvester gibt es Zinsen. Wie viel ist am Ende des ersten Jahres auf dem Konto?`, soll: E1, bekannt: [[Ea, 'der Betrag, wenn zum anderen Zeitpunkt im Jahr abgehoben wird'], [K * q, 'der Betrag ohne die Entnahme'], [K - R, 'der Betrag ohne die Zinsen'], [ende(K, R, q, 1, vor), 'der Betrag, wenn eingezahlt statt abgehoben wird']],
        tipp: vor ? `Zuerst wird zu Neujahr abgehoben. Auf den Rest gibt es ein Jahr Zinsen.` : `Zuerst gibt es ein Jahr Zinsen auf alles. Abgehoben wird erst danach, zu Silvester.`, weg: erst, merke: `Nach einem Jahr sind ${eur(cent(E1))} auf dem Konto` }),
     () => neu({ id: 'aenderung', wer: 'bank', frage: `Rechnen wir das erste Jahr durch: ${wer.name} hebt ${wann(vor)} ${eur(R)} ab, und zu Silvester gibt es Zinsen. Wie viel Euro ${wie} als heute sind am Ende des ersten Jahres auf dem Konto?`, soll: d, bekannt: [[R, 'die Entnahme'], [Math.abs(Ea - K), 'der Betrag, wenn zum anderen Zeitpunkt im Jahr abgehoben wird'], [K * i, 'die Zinsen auf das ganze Guthaben'], [E1, 'der Kontostand am Ende des Jahres']],
        tipp: `Vergleiche die Zinsen im ersten Jahr mit der Entnahme. ${vor ? 'Abgehoben wird schon zu Neujahr, dieses Geld bringt keine Zinsen mehr.' : 'Abgehoben wird erst zu Silvester, bis dahin bringt alles Zinsen.'}`, weg: `${erst}, Unterschied zu heute: $${mehr ? `${T(K)}-${T(cent(E1))}` : `${T(cent(E1))}-${T(K)}`}=${T(cent(d))}$`, merke: `Nach einem Jahr sind ${eur(cent(d))} ${wie} auf dem Konto` })][wahl[1]]();
    /* 2: groß, Laufzeit: in jeder Partie */
    const c = `${T(R)}${vorT(p, vor)}`, Y = q ** t, bruch = mehr ? `\\dfrac{${c}-${T(Z)}\\cdot ${T(i)}}{${c}-${T(K)}\\cdot ${T(i)}}` : `\\dfrac{${T(Z)}\\cdot ${T(i)}-${c}}{${T(K)}\\cdot ${T(i)}-${c}}`;
    neu({ id: 'laufzeit', ...eins, wert: GROSS, wer: ich, frage: `Für ${traum} brauche ich ${eur(Z)}. Ich hebe weiter jedes Jahr ${wann(vor)} ${eur(R)} ab. Nach wie vielen Jahren ${mehr ? 'ist nur noch so viel' : 'ist so viel'} auf dem Konto?`, soll: t, bekannt: [[Math.abs(K - Z) / R, 'die Zeit ganz ohne Zinsen'], [bis(K, -R, q, Z, !vor), 'die Zeit, wenn zum anderen Zeitpunkt im Jahr abgehoben wird'], [Math.log(Z / K) / Math.log(q), 'die Zeit ganz ohne Entnahmen'], [bis(K, R, q, Z, vor), 'die Zeit, wenn eingezahlt statt abgehoben wird'], [N, 'die Zeit, die der Plan läuft']],
      tipp: `Jedes Jahr geht etwas ab: ein Kapitalabbau. Gesucht ist $n$, abgehoben wird ${art(vor)}. Multipliziere zuerst mit $(q-1)$.`, weg: `$${Q}^n=${bruch}\\approx ${tz(Y, 5)}$. $n=\\log_{${Q}}(${tz(Y, 5)})\\approx ${tz(t, 2)}$`, merke: `Nach ${kurz(t, 1)}${NB}Jahren sind ${mehr ? 'noch ' : ''}${eur(Z)} auf dem Konto` });
    /* 3: leicht */
    [() => neu({ id: 'alter', ...eins, tol: .8, hinweis: 'Auf ein Jahr genau genügt.', wer: 'praktikantin', frage: `Wie alt ist ${wer.name} denn dann?`, soll: ALTER + t, bekannt: [[t, 'die Zeit bis dahin'], [ALTER + N, 'das Alter am Ende des Plans']],
        tipp: `${wer.name} ist heute ${ALTER}. Wie lange es dauert, steht im Notizblock.`, weg: `$${ALTER}+${tz(t, 1)}=${tz(ALTER + +t.toFixed(1), 1)}$`, merke: `${wer.name} ist dann rund ${zahl(Math.round(ALTER + t))}${NB}Jahre alt` }),
     () => neu({ id: 'davor', ...eins, wer: 'praktikantin', frage: `Der Plan läuft doch ${jahre(N)}. Wie viele Jahre vor dem Ende ist das?`, soll: N - t, bekannt: [[t, 'die Zeit von heute an'], [N, 'die ganze Zeit']],
        tipp: `Wie lange es dauert, steht im Notizblock. Vergleiche mit dem Plan.`, weg: `$${N}-${tz(t, 1)}=${tz(N - +t.toFixed(1), 1)}$`, merke: `Das ist ${kurz(N - t, 1)}${NB}Jahre vor dem Ende des Plans` })][wahl[3]]();

    /* ---------- ein neuer Beruf: Jetzt wird eingezahlt ---------- */
    const v2 = o => neu({ zwei: true, ...o });
    /* 4: leicht */
    [() => v2({ id: 'wechsel', wer: ich, frage: `Bisher habe ich jedes Jahr ${eur(R)} abgehoben, jetzt zahle ich ${eur(A)} ein. Wie viel macht das für mein Konto im Jahr aus, ohne Zinsen?`, soll: R + A, bekannt: [[Math.abs(A - R), 'der Unterschied der beiden Zahlen, aber erst fällt das Abheben weg und dann kommt das Einzahlen dazu'], [A, 'nur die neue Einzahlung'], [R, 'nur die alte Entnahme'], [M * A, 'alle Einzahlungen zusammen']],
        tipp: `Zwei Dinge ändern sich: Das Abheben fällt weg, und das Einzahlen kommt dazu.`, weg: `$${T(R)}+${T(A)}=${T(R + A)}$`, merke: `Der neue Beruf macht im Jahr ${eur(R + A)} aus` }),
     () => v2({ id: 'einzahlungen', wer: ich, frage: `Endlich geht mal etwas aufs Konto statt runter! Wie viel zahle ich in den ${jahren(M)} insgesamt ein?`, soll: M * A, bekannt: [[A, 'der Betrag für ein Jahr'], [G + M * A, 'der Betrag zusammen mit dem, was schon da ist'], [M * R, 'der Betrag mit der alten Entnahme']],
        tipp: `Gefragt sind nur die neuen Einzahlungen, ohne Zinsen.`, weg: `$${M}\\cdot ${T(A)}=${T(M * A)}$`, merke: `In ${jahren(M)} werden ${eur(M * A)} eingezahlt` })][wahl[4]]();
    /* 5: groß, Kapitalaufbau rückwärts: nach der Zahlung oder nach dem Startkapital */
    [() => v2({ id: 'zahlung', wert: GROSS, wer: 'beraterin', frage: `${neuerTraum} kostet ${eur(Z2)}. Wie viel müsste ${wer.name} jedes Jahr ${wann(vor2)} einzahlen, damit nach ${jahren(M)} genau so viel da ist?`, soll: r2, bekannt: [[(Z2 - G) / M, 'der Betrag ganz ohne Zinsen'], [(Z2 - G * q ** M) / faktor(q, M, !vor2), 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [Z2 / faktor(q, M, vor2), 'der Betrag, wenn heute noch nichts auf dem Konto wäre'], [(Z2 - G) / faktor(q, M, vor2), 'der Betrag, wenn das Geld von heute keine Zinsen bringt'], [A, 'die geplante Einzahlung']],
        tipp: `Es ist schon Geld da, und jedes Jahr kommt etwas dazu: ein Kapitalaufbau. Gesucht ist $r$, gezahlt wird ${art(vor2)}.`, weg: `$${T(Z2)}-${kapT(p, G, M)}\\approx ${T(cent(Z2 - G * q ** M))}$. $\\dfrac{${T(cent(Z2 - G * q ** M))}\\cdot ${T(i)}}{${vor2 ? Q + '\\cdot ' : ''}(${Q}^{${M}}-1)}\\approx ${T(cent(r2))}$`, merke: `Für ${eur(Z2)} wären ${eur(cent(r2))} im Jahr nötig` }),
     () => v2({ id: 'startkapital', wert: GROSS, wer: 'beraterin', frage: `${neuerTraum} kostet ${eur(Z2)}. Eingezahlt werden ${jahre(M)} lang ${wann(vor2)} ${eur(A)}. Wie viel müsste heute schon auf dem Konto sein, damit es am Ende genau reicht?`, soll: K2, bekannt: [[Z2 - M * A, 'der Betrag ganz ohne Zinsen'], [(Z2 - A * faktor(q, M, !vor2)) / q ** M, 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [Z2 / q ** M, 'der Betrag, wenn gar nichts eingezahlt wird'], [Z2 - A * faktor(q, M, vor2), 'der Betrag, wenn das Geld von heute keine Zinsen bringt'], [G, 'der Betrag, der heute da ist']],
        tipp: `Es ist schon Geld da, und jedes Jahr kommt etwas dazu: ein Kapitalaufbau. Gesucht ist $K_0$, gezahlt wird ${art(vor2)}.`, weg: `$${endT(p, A, M, vor2)}\\approx ${T(cent(A * faktor(q, M, vor2)))}$. $(${T(Z2)}-${T(cent(A * faktor(q, M, vor2)))}):${Q}^{${M}}\\approx ${T(cent(K2))}$`, merke: `Für ${eur(Z2)} müssten heute ${eur(cent(K2))} da sein` })][wahl[5]]();
    /* 6: leicht */
    const G1 = ende(G, A, q, 1, vor2), GM = G * q ** M;
    [() => v2({ id: 'neuesjahr', wer: 'bank', frage: `Schauen wir auf das erste Jahr: Heute sind ${eur(G)} da, ${wann(vor2)} kommen ${eur(A)} dazu. Wie viel ist am Ende des Jahres auf dem Konto?`, soll: G1, bekannt: [[ende(G, A, q, 1, !vor2), 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [G * q, 'der Betrag ohne die Einzahlung'], [G + A, 'der Betrag ohne die Zinsen'], [ende(G, -A, q, 1, vor2), 'der Betrag, wenn abgehoben statt eingezahlt wird']],
        tipp: vor2 ? `Zuerst kommt zu Neujahr die Einzahlung dazu. Dann gibt es auf alles ein Jahr Zinsen.` : `Zuerst gibt es ein Jahr Zinsen auf das Guthaben. Eingezahlt wird erst danach, zu Silvester.`, weg: vor2 ? `$(${T(G)}+${T(A)})\\cdot ${Q}\\approx ${T(cent(G1))}$` : `$${T(G)}\\cdot ${Q}+${T(A)}\\approx ${T(cent(G1))}$`, merke: `Nach einem Jahr sind ${eur(cent(G1))} auf dem Konto` }),
     () => v2({ id: 'nurheute', wer: 'bank', frage: `Schauen wir nur auf das Geld, das schon da ist, also ${eur(G)}. Wie viel wird daraus in ${jahren(M)}, ganz ohne die neuen Einzahlungen?`, soll: GM, bekannt: [[G * (1 + M * i), 'der Betrag ohne die Zinsen auf die Zinsen'], [GM - G, 'nur der Betrag der Zinsen'], [E2, 'der Betrag mit den Einzahlungen'], [G + M * A, 'das Geld mit den Einzahlungen, aber ohne Zinsen']],
        tipp: `Ein Betrag, viele Jahre: Hier hilft $K_n=K_0\\cdot q^n$.`, weg: `$${kapT(p, G, M)}\\approx ${T(cent(GM))}$`, merke: `Das Geld von heute wird in ${jahren(M)} zu ${eur(cent(GM))}` })][wahl[6]]();
    /* 7: leicht */
    v2({ id: 'fehltnoch', wer: 'praktikantin', frage: `${neuerTraum} kostet ${eur(Z2)}. Wie viel fehlt dafür heute noch?`, soll: Z2 - G, bekannt: [[Z2, 'der ganze Preis'], [G, 'das Geld, das schon da ist'], [Z2 + G, 'die Summe der beiden Beträge'], [Z2 - M * A, 'der Preis weniger alle Einzahlungen']],
      tipp: `Vergleiche den Preis mit dem Geld, das heute auf dem Konto ist.`, weg: `$${T(Z2)}-${T(G)}=${T(Z2 - G)}$`, merke: `Zum größeren Traum fehlen heute ${eur(Z2 - G)}` });
    return L;
  }

  /* ---------- Berichte ---------- */
  const nahe = (v, w) => Math.abs(v - w) <= Math.max(2, .002 * w), d0 = v => eur(Math.round(v), 0), pm = v => { const r = Math.round(v); return r ? (r > 0 ? '+' : '') + eur(r, 0) : 'genau'; };
  const gruppen = L => L.reduce((A, [v, t]) => { const g = A.find(o => Math.abs(o.v - v) < .006); if (g) g.t.push(t); else A.push({ v, t: [t] }); return A; }, []).sort((a, b) => a.v - b.v);
  const kopf = e => e.stufe === 'gut' ? 'Auf dich ist Verlass.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu viel versprochen.' : 'Etwas zu wenig versprochen.') : e.d > 0 ? 'Viel zu viel versprochen.' : 'Viel zu wenig versprochen.';
  const tabelle = (x, soll, L) => gruppen([[x, 'deine Zusage'], [soll, 'auf dem Konto'], ...L]).map(({ v, t }) => [t.join(', '), eur(cent(v)), pm(v - soll), t.includes('deine Zusage') ? 'deine' : t.includes('auf dem Konto') ? 'sgut' : '']);

  /* Entscheidung 1: Rest nach N Jahren mit Entnahmen */
  const werteRest = (s, x) => ({ x, stufe: stufe(x, s.E), d: x - s.E });
  function berichtRest(s, e) {
    const { wer, K, R, p, q, N, vor, E, Z } = s, { x } = e, gut = e.stufe === 'gut', wn = wer.name, zins = E - K + N * R;
    const grund = gut ? '' : nahe(x, K - N * R) ? 'Das war Onkel Ralles Vorschlag. Er zieht nur ab, was entnommen wird, und vergisst die Zinsen.' : nahe(x, K * q ** N) ? 'So viel wäre es ganz ohne Entnahmen.' : nahe(x, ende(K, R, q, N, vor)) ? 'So viel wäre es, wenn eingezahlt statt abgehoben würde.' : nahe(x, K * q ** N - N * R) ? 'Das Geld, das abgehoben wird, bringt danach keine Zinsen mehr. Das fehlt in der Rechnung.' : nahe(x, ende(K, -R, q, N, !vor)) ? `Das wäre es, wenn jedes Jahr ${wann(!vor)} abgehoben wird.` : nahe(x, K) ? 'So viel ist heute da. Zinsen und Entnahmen gleichen sich hier aber nicht aus.' : e.d > 0 ? 'So viel bleibt nicht übrig.' : 'Auf dem Konto bleibt mehr übrig.';
    const satz = `Nach ${jahren(N)} sind ${d0(E)} da. ${wn} hat ${d0(N * R)} abgehoben, und ${d0(zins)} kamen als Zinsen dazu. ${E < Z ? `Für ${wer.traum[1]} reicht das nicht.` : `Für ${wer.traum[1]} reicht das sogar.`}`;
    return { kopf: kopf(e), wahl: `Du sagst ${wn} ${eur(x)} zu. ${grund}`, satz, titel: `Was ist nach ${jahren(N)} noch da?`, spalten: ['', 'Betrag', 'am Konto vorbei'], zeilen: tabelle(x, E, [[K - N * R, 'Onkel Ralle'], [K, 'heute']]), rechnung: `Kapitalabbau, abgehoben wird ${art(vor)}.<span class="rweg">$${kapT(p, K, N)}-${endT(p, R, N, vor)}\\approx ${T(cent(E))}$ €</span>` };
  }

  /* Entscheidung 2: Guthaben nach M Jahren mit Einzahlungen */
  const werteGuthaben = (s, x) => ({ x, stufe: stufe(x, s.E2), d: x - s.E2 });
  function berichtGuthaben(s, e) {
    const { wer, G, A, p, q, M, vor2, E2, Z2 } = s, { x } = e, gut = e.stufe === 'gut', wn = wer.name;
    const grund = gut ? '' : nahe(x, G + M * A) ? 'Das war Onkel Ralles Vorschlag. Er zählt nur zusammen und vergisst die Zinsen.' : nahe(x, G * q ** M) ? 'Das ist nur das Geld von heute mit Zinsen. Die Einzahlungen fehlen.' : nahe(x, A * faktor(q, M, vor2)) ? 'Das sind nur die Einzahlungen mit Zinsen. Das Geld, das heute schon da ist, fehlt.' : nahe(x, ende(G, -A, q, M, vor2)) ? 'So wäre es, wenn weiter abgehoben würde. Jetzt wird aber eingezahlt.' : nahe(x, G * q ** M + M * A) ? 'Auch die Einzahlungen bringen Zinsen. Das fehlt in der Rechnung.' : nahe(x, ende(G, A, q, M, !vor2)) ? `Das wäre es, wenn jedes Jahr ${wann(!vor2)} eingezahlt wird.` : nahe(x, Z2) ? `So viel kostet ${wer.traum[3].replace(/^D/, 'd')}. Zusammen kommt aber weniger.` : e.d > 0 ? 'So viel kommt in der Zeit nicht zusammen.' : 'Auf dem Konto liegt mehr.';
    const satz = `Nach ${jahren(M)} sind ${d0(E2)} da, davon ${d0(E2 - G - M * A)} neue Zinsen. Zu ${eur(Z2)} fehlen noch ${d0(Z2 - E2)}. Für den Rest gibt es Banken, und ${wn} hat jetzt etwas vorzuweisen.`;
    return { kopf: kopf(e), wahl: `Du sagst ${wn} ${eur(x)} zu. ${grund}`, satz, titel: `Was ist nach ${jahren(M)} da?`, spalten: ['', 'Betrag', 'am Konto vorbei'], zeilen: tabelle(x, E2, [[G + M * A, 'Onkel Ralle'], [Z2, 'Preis des Traums']]), rechnung: `Kapitalaufbau, eingezahlt wird ${art(vor2)}.<span class="rweg">$${kapT(p, G, M)}+${endT(p, A, M, vor2)}\\approx ${T(cent(E2))}$ €</span>` };
  }

  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.entnahme, f.zahltag, seed); }
  return { LEUTE, FAELLE, KLIENTEN, ZAHLEN, ALTER, faktor, ende, wann, ziehe, partie, fragen, rueckmeldung, stufe, cent, werteRest, berichtRest, werteGuthaben, berichtGuthaben };
})();
if (typeof module !== 'undefined') module.exports = Reichen;
