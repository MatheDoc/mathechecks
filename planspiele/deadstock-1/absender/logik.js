'use strict';
/* Zurück an Absender, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../deadstock-gemeinsam/ware.js.
   Anteile stehen als ganze Prozentzahlen im Szenario: p, q auf Rechnung (letzter Monat, Aktion), v, v2 Vorkasse, r, k, w Rücksendequote bei Rechnung, Karte, Vorkasse,
   a, b getragen unter den Rücksendungen, D Deckel. alt und neu sind die Quoten insgesamt in Prozent, x ist der höchste Anteil auf Rechnung. */
const Absender = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { ONLINESHOP, paare, dz } = Ware;
  const LEUTE = { managerin: 'Shop-Managerin', buch: 'Buchhalter', lager: 'Lagerchefin', kartenfirma: 'Vertreterin der Kartenfirma', paketdienst: 'Chef vom Paketdienst', paketbote: 'Paketbote', putzer: 'Schuhputzer', kundin: 'Kundin' };
  /* aktion: lockt zur Rechnung (q > p) oder zur Karte (q < p); deckel: x liegt unter oder über q */
  const FAELLE = { aktion: ['rechnung', 'karte'], gruppen: ['zwei', 'drei'], deckel: ['verletzt', 'eingehalten'] };
  const AKTION = { rechnung: 'Erst tragen, dann zahlen', karte: `10${NB}% Rabatt bei Kartenzahlung` };
  /* V Kaufpreis, N Bestellungen letzten Monat, M in der Aktion, O nächsten Monat */
  const ZAHLEN = {
    novalite: { V: [50, 55, 60], N: [4000, 5000, 6000], M: [6000, 8000, 10000] },
    wavepro: { V: [110, 120, 130], N: [1000, 1200, 1500, 2000], M: [2000, 2500, 3000] },
    onyxhigh: { V: [280, 300, 320], N: [200, 300, 400, 500], M: [400, 500, 600, 800] },
  };
  const PORTO = 6, SEHR = .02, NOCH = .1;   /* sehr gut und brauchbar: höchstens so weit neben der Lösung, als Anteil */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + 1e-6 ? 'gut' : d <= NOCH * soll + 1e-6 ? 'brauchbar' : 'daneben'; };
  const r9 = x => Math.round(x * 1e9) / 1e9, ganz = x => Math.abs(x - Math.round(x)) < 1e-7, rund = x => Math.round(r9(x)), eins = x => Math.round(r9(10 * x)) / 10, neben = (v, soll, um = .105) => Math.abs(v - soll) > um * soll;
  /* Quote insgesamt in Prozent bei Anteil x auf Rechnung und v Vorkasse; höchster Anteil auf Rechnung zum Deckel D */
  const quote = (x, v, { r, k, w }) => r9((x * r + (100 - x - v) * k + v * w) / 100), hoechst = (D, v, { r, k, w }) => r9((100 * D - (100 - v) * k - v * w) / (r - k));

  /* ---------- Ziehung (README.md, „Zahlen“): zuerst die Anteile, gleichverteilt unter allen zulässigen, dann die Anzahlen ---------- */
  const listen = {};
  function anteile(aktion, deckel, v, v2, w) {
    const id = [aktion, deckel, v, v2, w].join(); if (listen[id]) return listen[id]; const L = [], drei = v > 0;
    for (const r of [20, 25, 30, 35, 40]) for (const k of [4, 5, 6, 8, 10, 12]) { if (r - k < 12 || drei && w >= k) continue; const Q = { r, k, w };
      for (let p = 10; p <= 80; p += 5) for (let q = 20; q <= 80; q += 5) {
        if ((aktion === 'rechnung' ? q - p : p - q) < 15 || p + v > 90 || q + v2 > 90) continue; const alt = quote(p, v, Q), neu = quote(q, v2, Q);
        if (![alt, q * r / 100, (r + k) / 2, r, ...(drei ? [(r + k + w) / 3] : [])].every(f => neben(f, neu)) || drei && !neben(neu - v2 * w / 100, neu, .021)) continue;
        if (Math.abs((100 - p - v) * k / alt - k) < 1 || Math.abs(alt - k) < 1) continue;   /* die Kartenquote darf nicht mit der alten Quote oder dem Anteil der Karte an den Rücksendungen zusammenfallen (Frage 3) */
        for (let D = 7; D <= 32; D++) {
          if (deckel === 'verletzt' ? D > neu - 1.5 : D < neu + 1) continue; const x = hoechst(D, v2, Q); if (x < 15 || x > 95 - v2 || !ganz(10 * x)) continue;
          if ([100 * D / r, q * D / neu, q - (neu - D), 100 * (D - k) / r, q, D, 50].every(f => neben(f, x)) && (!drei || neben(hoechst(D, 0, Q), x, .021))) L.push([p, q, r, k, D]);
        }
      } }
    return listen[id] = L;
  }
  function ziehe(key, aktion, gruppen, deckel, seed) {
    const Z = ZAHLEN[key], z = zufall(seed), drei = gruppen === 'drei';
    for (let i = 0; i < 4000; i++) {
      const v = drei ? z.einer([10, 15, 20]) : 0, v2 = drei ? z.einer([10, 15, 20]) : 0, w = drei ? z.einer([2, 3, 4, 5]) : 0, L = anteile(aktion, deckel, v, v2, w); if (!L.length) continue;
      const [p, q, r, k, D] = z.einer(L), Q = { r, k, w }, alt = quote(p, v, Q), neu = quote(q, v2, Q), x = hoechst(D, v2, Q);
      for (let j = 0; j < 60; j++) {
        const V = z.einer(Z.V), N = z.einer(Z.N), M = z.einer(Z.M), O = z.einer(Z.M), a = z.einer([10, 20, 25, 30]), b = z.einer([5, 10, 20]); if (a <= b) continue;
        /* alles geht auf, auch jede Zahl im Rechenweg zu Entscheidung 2 */
        const teile = (n, u, t) => [[u, r], [100 - u - t, k], [t, w]].flatMap(([c, f]) => [n * c / 100, n * c * f / 1e4]);
        if (![...teile(N, p, v), ...teile(M, q, v2), M * q * r * a / 1e6, M * (100 - q - v2) * k * b / 1e6, O * D / 100, O * q / 100, O * neu / 100, O * x / 100, M * alt / 100].every(ganz)) continue;
        /* auch gerundet darf kein naheliegender Fehler Punkte bringen; N · alt ist die Anzahl vom letzten Monat */
        const S = M * neu / 100; if ([N * alt / 100, M * alt / 100, M * q * r / 1e4, M * (r + k) / 200, M * r / 100, ...(drei ? [M * (r + k + w) / 300] : [])].some(e => stufe(rund(e), S) !== 'daneben' || !neben(e, S))) continue;
        return baue({ key, aktion, gruppen, deckel, seed, V, N, M, O, p, q, v, v2, r, k, w, a, b, D, wahl: Array.from({ length: 5 }, () => z.aus(0, 1)) });
      }
    }
    throw new Error('Kein Zahlensatz: ' + [key, aktion, gruppen, deckel, seed]);
  }
  /* Szenario aus fertigen Zahlen, auch für die beiden Beispielpartien der Prüfung */
  function baue(o) {
    const { N, M, O, p, q, v, v2, r, k, w, a, b, D } = o, R = x => Math.round(r9(x)), gruppe = (n, c, f) => ({ n: R(n * c / 100), zur: R(n * c * f / 1e4) });
    const alt = { quote: quote(p, v, o), r: gruppe(N, p, r), k: gruppe(N, 100 - p - v, k), v: gruppe(N, v, w) }, neu = { quote: quote(q, v2, o), r: gruppe(M, q, r), k: gruppe(M, 100 - q - v2, k), v: gruppe(M, v2, w) };
    for (const g of [alt, neu]) g.zur = g.r.zur + g.k.zur + g.v.zur;
    return { ...o, paar: ONLINESHOP.find(m => m.key === o.key), drei: o.gruppen === 'drei', alt, neu, S: neu.zur, rat: R(M * alt.quote / 100), getragen: [R(neu.r.zur * a / 100), R(neu.k.zur * b / 100)], deckelZahl: R(O * D / 100), ohne: R(O * neu.quote / 100), soll: hoechst(D, v2, o) };
  }

  /* ---------- Schreibweisen ---------- */
  /* t ist schon in Prozent; höchstens zwei Nachkommastellen, so viele haben alle Quoten */
  const proz = t => zahl(t, ganz(t) ? 0 : ganz(10 * t) ? 1 : 2) + NB + '%', d = t => dz(t / 100);
  const EINZAHL = { Paare: 'Paar', Rücksendungen: 'Rücksendung', Rechnungen: 'Rechnung', Bestellungen: 'Bestellung', Pakete: 'Paket' };
  const mitEinheit = (v, f) => f.einheit === '%' ? proz(Math.round(100 * v) / 100) : zahl(v) + NB + (v === 1 && EINZAHL[f.einheit] || f.einheit);
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: mitEinheit, nah: (q, x) => q.einheit === '%' ? (Number.isInteger(x) ? .5 : .1) : q.einheit === '€' ? .6 : .01,
    knapp: (q, x) => q.einheit === '%' && Math.abs(x - q.soll) <= 1.5 ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : '' });

  /* Die neun Fragen: vier zum letzten Monat und zur Aktion, fünf nach der Ansage des Paketdienstes. Zwischen zwei großen steht immer eine kleine oder eine Entscheidung. */
  function fragen(s) {
    const { V, N, M, O, p, q, v, v2, r, k, w, a, b, D, alt, neu, S, drei, getragen: [ga, gb], deckelZahl, wahl } = s, T = [], c = 100 - p - v, c2 = 100 - q - v2;
    const an = (x, name) => ({ wert: r9(x), name, e: 'n' }), pr = (x, name) => ({ wert: r9(x), name, e: '%' }), geld = (x, name) => ({ wert: r9(x), name, e: '€' }), art = e => e === '%' || e === '€' ? e : 'n';
    const neue = o => T.push({ wert: KLEIN, einheit: 'Paare', tol: .01, hinweis: '', ...o, soll: r9(o.soll), bekannt: o.bekannt.filter(x => x.e === art(o.einheit)) });
    const vorher = [an(N, 'die Zahl aller Bestellungen im letzten Monat'), an(alt.zur, 'die Zahl aller Rücksendungen im letzten Monat'), an(alt.r.n, 'die Zahl der Käufe auf Rechnung im letzten Monat'), an(alt.k.n, 'die Zahl der Käufe mit Karte im letzten Monat')];
    const aktion = [an(M, 'die Zahl aller Bestellungen in der Aktion'), an(S, 'die Zahl aller Rücksendungen aus der Aktion'), an(neu.r.n, 'die Zahl der Käufe auf Rechnung in der Aktion'), an(neu.k.n, 'die Zahl der Käufe mit Karte in der Aktion'), an(neu.r.zur, 'die Zahl der Rücksendungen auf Rechnung'), an(neu.k.zur, 'die Zahl der Rücksendungen mit Karte'), an(M - S, 'die Zahl der Paare, die die Kunden behalten haben')];

    /* 0: leichter Einstieg */
    wahl[0] ? neue({ id: 'ohnerechnung', wer: 'buch', einheit: 'Bestellungen', feld: '', frage: 'Die Aktion ist vorbei. Wie viele Bestellungen wurden nicht auf Rechnung bezahlt?', soll: M - neu.r.n, bekannt: aktion.concat(vorher),
        tipp: `Gesucht ist der Rest: Von ${proz(100)} geht der Anteil auf Rechnung ab.`, weg: `Nicht auf Rechnung: $1-${d(q)}=${d(100 - q)}$. Das sind $${tz(M)}\\cdot ${d(100 - q)}=${tz(M - neu.r.n)}$ Bestellungen.`, merke: `Aktion: ${zahl(M - neu.r.n)} nicht auf Rechnung` })
      : neue({ id: 'rechnungen', wer: 'buch', einheit: 'Rechnungen', feld: '', frage: 'Die Aktion ist vorbei, ich schreibe die Rechnungen. Wie viele werden das?', soll: neu.r.n, bekannt: aktion.concat(vorher, an(M - neu.r.n, 'die Zahl der Käufe, die nicht auf Rechnung liefen')),
        tipp: 'Gesucht ist ein Anteil von allen Bestellungen der Aktion.', weg: `$${tz(M)}\\cdot ${d(q)}=${tz(neu.r.n)}$ Rechnungen`, merke: `Aktion: ${zahl(neu.r.n)} Käufe auf Rechnung` });
    /* 1: Pfad multiplizieren */
    neue({ id: 'aufrechnung', wer: 'lager', frage: `Hier liegen die ${zahl(alt.zur)} Rücksendungen vom letzten Monat. Wie viele davon waren auf Rechnung gekauft?`, soll: alt.r.zur, bekannt: vorher.concat(an(alt.zur - alt.r.zur, 'die Zahl der übrigen Rücksendungen'), an(alt.zur * p / 100, 'der Anteil der Käufe auf Rechnung, angewendet auf die Rücksendungen'), an(N * r / 100, 'das Ergebnis, wenn alle auf Rechnung gekauft hätten')),
      tipp: 'Zwei Schritte: erst auf Rechnung gekauft, dann zurückgeschickt. Multipliziere entlang des Pfades.', weg: `$${tz(N)}\\cdot ${d(p)}\\cdot ${d(r)}=${tz(alt.r.zur)}$ Paare`, merke: `Letzter Monat: ${zahl(alt.r.zur)} zurück auf Rechnung` });
    /* 2: groß, fehlender Ast aus der Summe der Pfade */
    neue({ id: 'kartenquote', wer: 'kartenfirma', wert: GROSS, einheit: '%', tol: .05, frage: 'Wer mit Karte zahlt, weiß, was er will! Wie viel Prozent der Kartenkäufe kamen letzten Monat zurück?', soll: k,
      bekannt: [pr(alt.quote, 'der Anteil der Rücksendungen an allen Bestellungen'), pr(r, 'die Rücksendequote bei Käufen auf Rechnung'), pr(c, 'der Anteil der Kartenkäufe an allen Bestellungen'), pr(p, 'der Anteil der Käufe auf Rechnung'), pr(100 * alt.k.zur / N, 'der Anteil der Rücksendungen mit Karte an allen Bestellungen'), pr(100 * alt.k.zur / alt.zur, 'der Anteil der Kartenkäufe an allen Rücksendungen'), pr(100 - k, 'der Anteil der Kartenkäufe, die nicht zurückkamen'), ...(drei ? [pr(w, 'die Rücksendequote bei Vorkasse'), pr(100 * (alt.k.zur + alt.v.zur) / alt.k.n, 'das Ergebnis, wenn man die Rücksendungen mit Vorkasse nicht abzieht'), pr(100 * (alt.k.zur + alt.v.zur) / (alt.k.n + alt.v.n), 'die Rücksendequote für Karte und Vorkasse zusammen')] : [])],
      tipp: 'Alle Rücksendungen zusammen sind die Summe der Pfade. Ziehe ab, was du kennst, und beziehe den Rest nur auf die Kartenkäufe.',
      weg: `Auf Rechnung kamen $${tz(N)}\\cdot ${d(p)}\\cdot ${d(r)}=${tz(alt.r.zur)}$ zurück${drei ? `, mit Vorkasse $${tz(N)}\\cdot ${d(v)}\\cdot ${d(w)}=${tz(alt.v.zur)}$` : ''}. Mit Karte bleiben $${tz(alt.zur)}-${tz(alt.r.zur)}${drei ? '-' + tz(alt.v.zur) : ''}=${tz(alt.k.zur)}$. Mit Karte gekauft wurden $${tz(N)}\\cdot ${d(c)}=${tz(alt.k.n)}$ Paare. $${tz(alt.k.zur)}:${tz(alt.k.n)}=${d(k)}$, also ${proz(k)}`, merke: `Kartenkäufe: ${proz(k)} kommen zurück` });
    /* 3: leicht */
    wahl[1] ? neue({ id: 'behalten', wer: 'lager', frage: 'Und wie viele Paare vom letzten Monat haben die Kunden behalten?', soll: N - alt.zur, bekannt: vorher.concat(an(alt.r.n - alt.r.zur, 'die Zahl der behaltenen Paare auf Rechnung'), an(alt.k.n - alt.k.zur, 'die Zahl der behaltenen Paare mit Karte')),
        tipp: 'Jedes Paar wird entweder behalten oder zurückgeschickt.', weg: `$${tz(N)}-${tz(alt.zur)}=${tz(N - alt.zur)}$ Paare`, merke: `Letzter Monat: ${zahl(N - alt.zur)} Paare behalten` })
      : neue({ id: 'erstattet', wer: 'buch', einheit: '€', tol: .5, frage: 'Für jedes Paar, das letzten Monat zurückkam, haben wir den Kaufpreis erstattet. Wie viel war das?', soll: alt.zur * V, bekannt: [geld(N * V, 'der Kaufpreis aller Bestellungen'), geld((N - alt.zur) * V, 'der Kaufpreis der behaltenen Paare'), geld(alt.r.zur * V, 'nur der Betrag für Käufe auf Rechnung'), geld(alt.k.zur * V, 'nur der Betrag für Kartenkäufe')],
        tipp: 'Jede Rücksendung kostet einmal den Kaufpreis.', weg: `$${tz(alt.zur)}\\cdot ${tz(V)}=${tz(alt.zur * V)}$ €`, merke: `Letzter Monat: ${eur(alt.zur * V)} erstattet` });

    /* ---------- nach der Ansage des Paketdienstes ---------- */
    const z2 = o => neue({ zwei: true, ...o });
    /* 4: leicht */
    z2({ id: 'erlaubt', wer: 'paketbote', einheit: 'Pakete', frage: `Nächsten Monat fahre ich ${zahl(O)}${NB}Pakete aus. Wie viele dürfen höchstens zurückkommen?`, soll: deckelZahl, bekannt: aktion.concat(an(O, 'die Zahl aller Pakete im nächsten Monat'), an(O - deckelZahl, 'die Zahl der Pakete, die mindestens bei den Kunden bleiben müssen'), an(M * D / 100, `das Ergebnis für die ${zahl(M)} Bestellungen der Aktion`)),
      tipp: 'Der Deckel ist ein Anteil an allen Paketen.', weg: `$${tz(O)}\\cdot ${d(D)}=${tz(deckelZahl)}$ Pakete`, merke: `Nächster Monat: höchstens ${zahl(deckelZahl)} zurück` });
    /* 5: groß, dritte Stufe, behaltene Paare enden früher */
    z2({ id: 'getragen', wer: 'putzer', wert: GROSS, frage: 'Zurückgeschickte Paare, die schon getragen sind, landen bei mir. Wie viele sind das aus der Aktion?', soll: ga + gb, bekannt: aktion.concat(an(ga, 'nur die Zahl der getragenen Paare, die auf Rechnung gekauft wurden'), an(gb, 'nur die Zahl der getragenen Paare, die mit Karte gekauft wurden'), an(S - ga - gb, 'die Zahl der Rücksendungen, die nicht getragen sind'), an((neu.r.n * a + neu.k.n * b) / 100, 'das Ergebnis, wenn jedes verkaufte Paar zurückkäme'), an(S * (a + b) / 100, 'das Ergebnis, wenn man beide Prozentzahlen addiert')),
      tipp: 'Der Baum bekommt eine dritte Stufe, aber nur hinter „zurück“. Addiere die Pfade, die mit „getragen“ enden.',
      weg: `Rechnung: $${tz(M)}\\cdot ${d(q)}\\cdot ${d(r)}\\cdot ${d(a)}=${tz(ga)}$. Karte: $${tz(M)}\\cdot ${d(c2)}\\cdot ${d(k)}\\cdot ${d(b)}=${tz(gb)}$. Zusammen $${tz(ga)}+${tz(gb)}=${tz(ga + gb)}$ Paare.`, merke: `Aktion: ${zahl(ga + gb)} getragene Paare zurück` });
    /* 6: leicht */
    wahl[2] ? z2({ id: 'geblieben', wer: 'lager', frage: `Wie viele der ${paare(M)} aus der Aktion sind bei den Kunden geblieben?`, soll: M - S, bekannt: aktion, tipp: 'Jedes Paar wird entweder behalten oder zurückgeschickt.', weg: `$${tz(M)}-${tz(S)}=${tz(M - S)}$ Paare`, merke: `Aktion: ${zahl(M - S)} Paare behalten` })
      : z2({ id: 'porto', wer: 'buch', einheit: '€', tol: .5, frage: `Jede Rücksendung kostet uns ${eur(PORTO)} Porto. Was macht das bei den ${zahl(S)} aus der Aktion?`, soll: S * PORTO, bekannt: [geld(M * PORTO, 'das Porto, wenn alle Paare zurückkämen'), geld(neu.r.zur * PORTO, 'nur das Porto für Käufe auf Rechnung'), geld(neu.k.zur * PORTO, 'nur das Porto für Kartenkäufe'), geld(S * V, 'der Kaufpreis der zurückgeschickten Paare')],
        tipp: 'Rechne Anzahl mal Porto.', weg: `$${tz(S)}\\cdot ${PORTO}=${tz(S * PORTO)}$ €`, merke: `Porto für die Rücksendungen: ${eur(S * PORTO)}` });
    /* 7: groß, zwei unabhängige Käufe */
    const beide = r * k / 100, genau = r + k - 2 * beide, mind = r + k - beide, eine = wahl[3] ? 'mindestens eine' : 'genau eine';
    const zwei = [pr(r, 'die Wahrscheinlichkeit, dass die Kundin zurückschickt'), pr(k, 'die Wahrscheinlichkeit, dass die Schwester zurückschickt'), pr(beide, 'die Wahrscheinlichkeit, dass beide zurückschicken'), pr(100 - mind, 'die Wahrscheinlichkeit, dass keine zurückschickt'), pr(100 - beide, 'die Wahrscheinlichkeit, dass höchstens eine zurückschickt'), pr(r + k, 'die Summe der beiden Quoten'), pr(r - beide, 'die Wahrscheinlichkeit, dass nur die Kundin zurückschickt'), pr(k - beide, 'die Wahrscheinlichkeit, dass nur die Schwester zurückschickt'), wahl[3] ? pr(genau, 'die Wahrscheinlichkeit, dass genau eine zurückschickt') : pr(mind, 'die Wahrscheinlichkeit, dass mindestens eine zurückschickt')];
    z2({ id: wahl[3] ? 'mindestens' : 'genau', wer: 'kundin', wert: GROSS, einheit: '%', tol: .6, hinweis: 'Auf ganze Prozent gerundet genügt.', frage: `Ich kaufe auf Rechnung, meine Schwester mit Karte, und jede entscheidet für sich. Wie wahrscheinlich schickt ${eine} von uns zurück?`, bekannt: zwei,
      ...(wahl[3] ? { soll: mind, tipp: '„Mindestens eine“ ist das Gegenteil von „keine“. Rechne mit der Gegenwahrscheinlichkeit.', weg: `Beide behalten ihr Paar: $${d(100 - r)}\\cdot ${d(100 - k)}=${d(100 - mind)}$. Mindestens eine schickt zurück: $1-${d(100 - mind)}=${d(mind)}$, also ${proz(mind)}`, merke: `Mindestens eine schickt zurück: ${proz(mind)}` }
        : { soll: genau, tipp: '„Genau eine“ passt zu zwei Pfaden: nur die Kundin oder nur die Schwester.', weg: `Nur die Kundin: $${d(r)}\\cdot ${d(100 - k)}=${d(r - beide)}$. Nur die Schwester: $${d(100 - r)}\\cdot ${d(k)}=${d(k - beide)}$. Zusammen $${d(r - beide)}+${d(k - beide)}=${d(genau)}$, also ${proz(genau)}`, merke: `Genau eine schickt zurück: ${proz(genau)}` }) });
    /* 8: leicht, führt an Entscheidung 2 heran; die Fassung ist unabhängig vom Deckel, sonst verriete sie den Fall */
    const wechsel = [an(r, 'die Zahl der Rücksendungen bei 100 Käufen auf Rechnung'), an(k, 'die Zahl der Rücksendungen bei 100 Kartenkäufen'), an(r + k, 'die Summe der beiden Anzahlen')], tipp = 'Wie viele von 100 schicken bei jeder der beiden Zahlungsarten zurück? Vergleiche.', weg = `Von 100 Käufen kommen auf Rechnung ${zahl(r)} zurück, mit Karte ${zahl(k)}. Der Unterschied ist $${r}-${k}=${r - k}$.`;
    wahl[4] ? z2({ id: 'dazu', wer: 'managerin', einheit: 'Rücksendungen', feld: '', frage: 'Angenommen, 100 Leute zahlen auf Rechnung statt mit Karte und schicken so oft zurück wie andere Käufer auf Rechnung. Wie viele Rücksendungen kommen im Schnitt dazu?', soll: r - k, bekannt: wechsel, tipp, weg, merke: `100-mal Rechnung statt Karte: ${r - k} mehr` })
      : z2({ id: 'spart', wer: 'managerin', einheit: 'Rücksendungen', feld: '', frage: 'Angenommen, 100 Leute zahlen mit Karte statt auf Rechnung und schicken so selten zurück wie andere Kartenkunden. Wie viele Rücksendungen spart uns das im Schnitt?', soll: r - k, bekannt: wechsel, tipp, weg, merke: `100-mal Karte statt Rechnung: ${r - k} weniger` });
    return T;
  }

  /* der am besten passende Satz zu einem erkannten Fehler; L: [Wert, Satz], nah: erlaubter Abstand */
  const erkenne = (x, L, nah) => (L.filter(([v]) => Math.abs(v - x) <= nah(v)).sort((a, c) => Math.abs(a[0] - x) - Math.abs(c[0] - x))[0] || [0, ''])[1];

  /* ---------- Entscheidung 1: Regalfächer für die Rücksendungen der Aktion ---------- */
  const werteFaecher = (s, x) => ({ x, d: x - s.S, stufe: stufe(x, s.S) });
  function berichtFaecher(s, e) {
    const { M, N, q, v2, r, k, w, alt, neu, S, rat, drei } = s, { x } = e, gut = e.stufe === 'gut', c2 = 100 - q - v2, mehr = s.aktion === 'rechnung';
    const kopf = e.d === 0 ? 'Jedes Paket hat sein Fach.' : gut ? 'Fast genau getroffen.' : e.d < 0 ? 'Der Flur steht voll.' : 'Viele Fächer bleiben leer.';
    const mittel = 'Du hast die Quoten einfach gemittelt. Die Gruppen sind aber nicht gleich groß.';
    const grund = gut ? '' : erkenne(x, [[rat, `Das war der Rat des Buchhalters. In der Aktion kauften aber ${mehr ? 'mehr' : 'weniger'} Kunden auf Rechnung als letzten Monat, deshalb passt die alte Quote nicht mehr.`], [neu.r.zur, `Das sind nur die Rücksendungen auf Rechnung. Auch ${drei ? 'die anderen Kunden' : 'Kartenkunden'} schicken zurück.`], [M * (r + k) / 200, mittel], ...(drei ? [[M * (r + k + w) / 300, mittel], [neu.r.zur + neu.k.zur, 'Dabei fehlt die Vorkasse. Auch diese Kunden schicken manchmal zurück.']] : []), [M * r / 100, `So oft schicken nur Kunden auf Rechnung zurück. Die anderen behalten ihr Paar öfter.`], [alt.zur, 'So viele Paare kamen letzten Monat zurück. Gefragt war die Aktion.'], [M, 'Dann müsste jedes einzelne Paar zurückkommen.']], v => Math.max(1, .004 * v))
      || (e.d < 0 ? 'Es kommen mehr Paare zurück.' : 'So viele Paare kommen nicht zurück.');
    const n = Math.abs(e.d), satz = `Aus der Aktion kommen im Schnitt ${paare(S)} zurück. ${e.d === 0 ? 'Jedes bekommt ein Fach, und keins bleibt leer.' : e.d < 0 ? `${n === 1 ? `Ein Paket hat` : `${zahl(n)}${NB}Pakete haben`} kein Fach und ${n === 1 ? 'steht' : 'stapeln sich'} im Flur.` : `${n === 1 ? 'Ein Fach bleibt' : `${zahl(n)}${NB}Fächer bleiben`} leer und ${n === 1 ? 'kostet' : 'kosten'} trotzdem Miete.`}`;
    const zeile = (name, g, f) => [name, zahl(g.n), proz(f), zahl(g.zur), ''];
    const zeilen = [zeile('Rechnung', neu.r, r), zeile('Karte', neu.k, k), ...(drei ? [zeile('Vorkasse', neu.v, w)] : []), ['zusammen', zahl(M), proz(neu.quote), zahl(S), 'sgut'], ['dein Plan', '', '', zahl(x), 'deine'], ['Buchhalter', zahl(M), proz(alt.quote), zahl(rat), '']];
    return { kopf, wahl: `Du planst mit ${zahl(x)}${NB}${x === 1 ? 'Rücksendung' : 'Rücksendungen'}. ${grund}`, satz, titel: 'Wer schickt wie viel zurück?', spalten: ['', 'Bestellungen', 'Quote', 'Rücksendungen'], zeilen,
      rechnung: `Quote insgesamt: $${d(q)}\\cdot ${d(r)}+${d(c2)}\\cdot ${d(k)}${drei ? `+${d(v2)}\\cdot ${d(w)}` : ''}=${d(neu.quote)}$, also ${proz(neu.quote)}.` };
  }

  /* ---------- Entscheidung 2: höchster Anteil auf Rechnung ---------- */
  /* ein Monat mit x % auf Rechnung, Schnittwerte: insgesamt und auf Rechnung gerundet, Karte und Vorkasse teilen sich den Rest */
  function monat(s, x) { const { O, v2, r, w } = s, zur = rund(O * quote(x, v2, s) / 100), R = rund(O * x * r / 1e4), K = Math.max(0, zur - R - rund(O * v2 * w / 1e4)); return { zur, r: R, k: K, v: zur - R - K, quote: quote(x, v2, s), ueber: zur - s.deckelZahl }; }
  const werteRechnung = (s, v) => { const x = eins(v); return { x, ...monat(s, x), d: r9(x - s.soll), stufe: stufe(x, s.soll) }; };
  function berichtRechnung(s, e) {
    const { O, D, q, v2, r, k, w, neu, soll, ohne, deckelZahl, drei } = s, { x } = e, gut = e.stufe === 'gut', zuviel = e.d > 0, senken = soll < q;
    const kopf = e.d === 0 ? 'Genau am Deckel.' : gut ? 'Fast genau getroffen.' : e.stufe === 'brauchbar' ? (zuviel ? 'Fast, aber etwas zu viel auf Rechnung.' : 'Fast, aber etwas zu vorsichtig.') : zuviel ? 'Der Paketdienst kündigt.' : 'Da wäre mehr möglich gewesen.';
    const grund = gut ? '' : erkenne(x, [[100 * D / r, `Dabei fehlen die anderen Kunden: Auch wer ${drei ? 'mit Karte oder Vorkasse' : 'mit Karte'} zahlt, schickt manchmal zurück.`], [q * D / neu.quote, 'Das ist ein Dreisatz. Die Quote ändert sich aber nicht im selben Verhältnis wie der Anteil auf Rechnung, denn auch Kartenkunden schicken manchmal zurück.'],
      [q - (neu.quote - D), `Ein Prozentpunkt ${senken ? 'weniger' : 'mehr'} auf Rechnung ${senken ? 'senkt' : 'erhöht'} die Quote insgesamt nur um ${zahl((r - k) / 100, ganz((r - k) / 10) ? 1 : 2)} Prozentpunkte.`], [100 * (D - k) / r, `Wer von der Karte zur Rechnung wechselt, bringt nicht ${r}, sondern nur ${r - k} zusätzliche Rücksendungen je 100 Käufe. Es zählt der Unterschied der beiden Quoten.`],
      [q, senken ? 'So viele kaufen auch ohne Eingriff auf Rechnung, und das sind zu viele.' : 'So viele kaufen auch ohne Eingriff auf Rechnung. Der Deckel lässt mehr zu.'], [D, 'Das ist der Deckel selbst. Er gilt für die Rücksendungen, nicht für die Käufe auf Rechnung.'], ...(drei ? [[hoechst(D, 0, s), 'Dabei fehlt die Vorkasse. Diese Kunden schicken seltener zurück als Kartenkunden, deshalb dürfen mehr auf Rechnung kaufen.']] : [])], () => .11)
      || (zuviel ? 'Bei so vielen Käufen auf Rechnung kommen zu viele Pakete zurück.' : 'Der Deckel lässt mehr Käufe auf Rechnung zu.');
    const offen = rund(O * (soll - x) / 100), n = e.ueber, satz = `Von ${zahl(O)}${NB}Paketen kommen im Schnitt ${zahl(e.zur)} zurück, erlaubt sind ${zahl(deckelZahl)}. ${e.d === 0 ? 'Der Deckel hält genau.' : zuviel ? (n <= 0 ? 'Der Deckel hält gerade noch.' : `${n === 1 ? 'Das ist eins' : `Das sind ${zahl(n)}`} zu viel. ${gut ? 'Bei so wenigen drückt der Paketdienst ein Auge zu.' : 'Der Paketdienst kündigt den Vertrag.'}`) : `Der Deckel hält.${offen ? ` ${offen === 1 ? 'Ein Kauf' : `${zahl(offen)}${NB}Käufe`} auf Rechnung ${offen === 1 ? 'wäre' : 'wären'} noch möglich gewesen.` : ''}`}`;
    const G = []; [[x, 'deine Wahl'], [soll, 'höchstens möglich'], [q, 'ohne Eingriff']].forEach(([t, name]) => { const g = G.find(y => Math.abs(y.t - t) < 1e-6); if (g) g.n.push(name); else G.push({ t, n: [name] }); });
    const zeilen = G.map(({ t, n: L }) => { const m = monat(s, t); return [L.join(', '), proz(t), proz(r9(100 - t - v2)), ...(drei ? [proz(v2)] : []), zahl(m.zur), ganz(100 * m.quote) ? proz(m.quote) : zahl(m.quote, 1) + NB + '%', L.includes('deine Wahl') ? 'deine' : L.includes('höchstens möglich') ? 'sgut' : '']; });
    const vor = O * q / 100, nach = rund(O * soll / 100), diff = Math.abs(ohne - deckelZahl), um = Math.abs(rund(vor) - nach);
    const rest = drei ? `(${d(100 - v2)}-x)+${d(v2)}\\cdot ${d(w)}` : '(1-x)';
    return { kopf, wahl: `Höchstens ${proz(x)} dürfen auf Rechnung kaufen. ${grund}`, satz, titel: `Hält der Deckel von ${proz(D)}?`, spalten: ['', 'Rechnung', 'Karte', ...(drei ? ['Vorkasse'] : []), 'zurück', 'Quote'], zeilen,
      rechnung: `Ohne Eingriff kämen $${tz(O)}\\cdot ${d(neu.quote)}=${tz(ohne)}$ Pakete zurück, also ${zahl(diff)} ${senken ? 'zu viel' : 'weniger als erlaubt'}. Je 100 Käufe, die ${senken ? 'zur Karte' : 'zur Rechnung'} wechseln, kommen ${r - k} ${senken ? 'weniger' : 'mehr'} zurück. Es ${senken ? 'müssen' : 'dürfen'} also $${tz(diff)}:${d(r - k)}=${tz(um)}$ Käufe wechseln. Auf Rechnung ${senken ? 'bleiben' : 'laufen dann'} $${tz(vor)}${senken ? '-' : '+'}${tz(um)}=${tz(nach)}$ von ${zahl(O)}, das sind ${proz(soll)}. Oder als Gleichung: $${d(r)}x+${d(k)}\\cdot ${rest}=${d(D)}$.` };
  }

  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.aktion, f.gruppen, f.deckel, seed); }
  return { LEUTE, FAELLE, AKTION, SNEAKER: ONLINESHOP, ZAHLEN, PORTO, anteile, quote, ziehe, baue, partie, fragen, rueckmeldung, proz, werteFaecher, berichtFaecher, monat, werteRechnung, berichtRechnung };
})();
if (typeof module !== 'undefined') module.exports = Absender;
