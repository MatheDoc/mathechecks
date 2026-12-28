'use strict';
/* Ewig ist lang, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, klienten.js, renten.js und bank.js.
   G ist im Topf, n Jahre lang wird zu Silvester r entnommen, am Ende soll Z übrig sein (Kapitalabbau).
   Dann will Phisto eine zweite Rente abkaufen: R im Jahr zu Silvester, für immer (ewig) oder N Jahre lang (befristet). Heute ist sie V wert, er bietet A = a · R. */
const Ewig = (() => {
  const { NB, zufall, eur, tz, GROSS } = Kern, { jahre, jahren, pz, fak, qt, kurz } = Klienten, B = Bank, { cent, rund, d0, fern } = B, R = Renten;
  const TOPF = { gespenst: '45 000 €', werwolf: '225 000 €', hexe: '1 150 000 €' }, KUNDEN = B.KURHAUS.map(k => ({ ...k, unter: B.euro(`im Topf rund ${TOPF[k.key]}`) }));
  const LEUTE = { ...B.PERSONAL, gespenst: 'Das Schlossgespenst', werwolf: 'Der Werwolf', hexe: 'Die Hexe' };
  const FAELLE = { rente: ['ewig', 'befristet'] };
  const ZAHLEN = { gespenst: { G: [30000, 60000, 1000], s: 50, z: 1000 }, werwolf: { G: [150000, 300000, 5000], s: 100, z: 5000 }, hexe: { G: [800000, 1500000, 10000], s: 500, z: 10000 } };
  const WOFUER = { gespenst: 'eine neue Kette', werwolf: 'einen neuen Pelz', hexe: 'einen neuen Besen' };
  function ziehe(key, rente, seed) {
    const wer = B.KURHAUS.find(k => k.key === key), D = ZAHLEN[key], z = zufall(seed), ewig = rente === 'ewig';
    for (let i = 0; i < 100000; i++) {
      const G = z.aus(...D.G), p = z.aus(8, 18) / 4, q = fak(p), n = z.aus(12, 28), Z = rund(G * z.aus(20, 60) / 100, D.z), auf = G * q ** n, r = (auf - Z) / R.endwert(q, n);
      if (![(G - Z) / n, G * (q - 1), G / R.barwert(q, n), (G - Z) / R.barwert(q, n)].every(v => fern(v, r))) continue;
      /* Kapitalaufbau: m Jahre warten und jedes Jahr E einzahlen, oder welche Einzahlung für das Ziel Y nötig ist */
      const m = z.aus(5, 14), E = rund(G * z.aus(2, 7) / 100, D.s), warte = G * q ** m + E * R.endwert(q, m), Y = rund(warte * z.aus(102, 118) / 100, D.z), EY = (Y - G * q ** m) / R.endwert(q, m); if (!fern(EY, E, .08) || !fern(G + m * E, warte, .06)) continue;
      const P = rund(r * z.aus(45, 95) / 100, D.s), N = z.aus(18, 40), V = ewig ? P / (q - 1) : P * R.barwert(q, N), a = z.aus(8, 30), A = a * P; if (A > .86 * V || A < .5 * V || !fern(N * P, V) || !fern(A, V)) continue;
      const reicht = R.reicht(A, P, q), M = rund(G * z.aus(30, 80) / 100, D.z); if (!isFinite(reicht) || Math.abs(reicht - a) < 1 || !fern(M, A, .06)) continue;
      return { wer, rente, ewig, seed, G, p, q, n, Z, auf, r, m, E, warte, Y, EY, P, N, V, a, A, reicht, M, wofuer: WOFUER[key], wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, rente, seed]);
  }

  function fragen(s) {
    const { wer, ewig, G, p, q, n, Z, auf, m, E, warte, Y, EY, P, N, A, a, reicht, M, wahl } = s, L = [], neu = o => L.push(B.frage(o)), ich = wer.key, i = p / 100, t = v => tz(v), Q = qt(p), w = rund(s.r * .8, 10);
    [() => neu({ id: 'nachjahr', wer: ich, frage: `Sagen wir, ich nehme am ersten Silvester ${eur(w)} heraus. Vorher kommen die Zinsen für das Jahr dazu. Wie viel ist danach im Topf?`, soll: G * q - w, bekannt: [[G - w, 'der Betrag ohne Zinsen'], [(G - w) * q, 'der Betrag, wenn zuerst entnommen wird'], [G * q, 'der Betrag vor der Entnahme'], [G * i, 'nur der Betrag der Zinsen']],
        tipp: 'Erst verzinsen, dann abziehen.', weg: `$${t(G)}\\cdot ${Q}-${t(w)}${B.gl(G * q - w)}${t(cent(G * q - w))}$`, merke: `Bei ${eur(w)} Rente sind nach einem Jahr ${eur(cent(G * q - w))} da` }),
     () => neu({ id: 'verbrauch', wer: ich, frage: `Am Ende sollen noch ${eur(Z)} da sein, für ${s.wofuer}. Wie viel vom Topf darf ich dann aufbrauchen, wenn man die Zinsen nicht mitzählt?`, soll: G - Z, bekannt: [[Z, 'der Betrag, der übrig bleiben soll'], [G + Z, 'die Summe aus beidem'], [(G - Z) / n, 'der Betrag für ein einziges Jahr']],
        tipp: 'Es geht nur um den Unterschied zwischen Anfang und Ende.', weg: `$${t(G)}-${t(Z)}=${t(G - Z)}$`, merke: `Aufgebraucht werden dürfen ${eur(G - Z)} und dazu die Zinsen` })][wahl[0]]();
    neu({ id: 'unberuehrt', wer: 'ewig', frage: `Einmal angenommen, niemand nimmt etwas heraus. Wie viel wäre nach ${jahren(n)} im Topf?`, soll: auf, bekannt: [[G * (1 + n * i), 'der Betrag ohne Zinsen auf die Zinsen'], [auf - G, 'nur der Betrag der Zinsen'], [auf - Z, 'der Betrag ohne den Rest, der übrig bleiben soll'], [G * q ** (n - 1), 'der Betrag ein Jahr früher']],
      tipp: 'Das ist nur ein Betrag, der liegen bleibt: Zinseszins.', weg: `$${t(G)}\\cdot ${Q}^{${n}}\\approx ${t(cent(auf))}$`, merke: `Ohne Entnahme wären es nach ${jahren(n)} ${eur(cent(auf))}` });
    [() => neu({ id: 'aufbau', wert: GROSS, wer: 'klamm', frage: `Man könnte auch erst später in Rente gehen. Angenommen, der Topf bleibt noch ${jahre(m)} zu, und jedes Jahr zu Silvester kommen ${eur(E)} dazu. Wie viel ist dann darin?`, soll: warte, bekannt: [[G + m * E, 'der Betrag ohne Zinsen'], [G * q ** m, 'der Betrag ohne die neuen Einzahlungen'], [E * R.endwert(q, m), 'nur der Betrag der neuen Einzahlungen'], [G * q ** m + m * E, 'der Betrag ohne Zinsen auf die neuen Einzahlungen'], [G * q ** m - E * R.endwert(q, m), 'der Betrag, wenn Geld entnommen statt eingezahlt wird'], [G * q ** m + E * R.endwert(q, m, true), 'der Betrag bei Einzahlung zu Neujahr'], [G + E * R.endwert(q, m), 'der Betrag, wenn der alte Topf keine Zinsen bringt']],
        tipp: 'Der Topf wächst, und dazu kommt der Endwert der Einzahlungen: Kapitalaufbau.', weg: `$${t(G)}\\cdot ${Q}^{${m}}+${R.endT(p, E, m)}\\approx ${t(cent(warte))}$`, merke: `${jahre(m)} später wären ${eur(cent(warte))} im Topf` }),
     () => neu({ id: 'aufbaurate', wert: GROSS, wer: 'klamm', frage: `Man könnte auch erst später in Rente gehen. Angenommen, in ${jahren(m)} sollen ${eur(Y)} im Topf sein. Wie viel müsste bis dahin jedes Jahr zu Silvester dazukommen?`, soll: EY, bekannt: [[(Y - G) / m, 'der Betrag ohne Zinsen'], [Y / R.endwert(q, m), 'der Betrag, wenn der Topf heute leer ist'], [(Y - G) / R.endwert(q, m), 'der Betrag, wenn der alte Topf keine Zinsen bringt'], [EY / q, 'der Betrag bei Einzahlung zu Neujahr'], [Y - G * q ** m, 'der Betrag, der am Ende insgesamt fehlt']],
        tipp: 'Rechne erst aus, was der Topf allein bringt. Den Rest müssen die Einzahlungen schaffen.', weg: `$${t(G)}\\cdot ${Q}^{${m}}\\approx ${t(cent(G * q ** m))}$, es fehlen $${t(cent(Y - G * q ** m))}$. $r=${R.endRateT(p, cent(Y - G * q ** m), m)}\\approx ${t(cent(EY))}$`, merke: `Für ${eur(Y)} in ${jahren(m)}: ${eur(cent(EY))} im Jahr` })][wahl[2]]();
    neu({ id: 'nurzinsen', wer: 'moder', frage: `Es gibt Gäste, die nehmen jedes Jahr nur die Zinsen. Deren Töpfe werden nie leer. Wie viel wäre das hier im Jahr, bei ${eur(G)}?`, soll: G * i, bekannt: [[G * q, 'der Topf mit den Zinsen zusammen'], [auf - G, `der Betrag der Zinsen in ${jahren(n)}, wenn nichts entnommen wird`], [G / n, 'der Betrag ohne Zinsen, auf die Jahre verteilt']],
      tipp: `Gesucht sind die Zinsen für ein Jahr, ${pz(p)} vom Topf.`, weg: `$${t(G)}\\cdot ${t(i)}${B.gl(G * i)}${t(cent(G * i))}$`, merke: `Nur die Zinsen: ${eur(cent(G * i))} im Jahr, und der Topf bleibt voll` });

    /* ---------- Phisto will eine Rente kaufen ---------- */
    const v2 = o => neu({ zwei: true, ...o });
    if (ewig) v2({ id: 'fuerimmer', wer: 'ewig', frage: `Ich habe einen Vergleichsfall gefunden. Dort liegen ${eur(M)} zu ${pz(p)}. Wie viel kann man davon jedes Jahr zu Silvester entnehmen, ohne dass es je weniger wird?`, soll: M * i, bekannt: [[M * q, 'der Topf mit den Zinsen zusammen'], [M / n, 'der Topf, auf Jahre verteilt'], [P, 'die Rente aus dem Vertrag']],
      tipp: 'Es darf nur herausgenommen werden, was in dem Jahr dazugekommen ist.', weg: `$${t(M)}\\cdot ${t(i)}${B.gl(M * i)}${t(cent(M * i))}$`, merke: `Aus ${eur(M)} kommen für immer ${eur(cent(M * i))} im Jahr` });
    else v2({ id: 'summe', wer: 'ewig', frage: `Der Vertrag läuft noch ${jahre(N)}, jedes Jahr ${eur(P)}. Wie viel wird insgesamt noch ausgezahlt, wenn man einfach zusammenzählt?`, soll: N * P, bekannt: [[A, 'Phistos Angebot'], [n * P, 'der Betrag für die Jahre des ersten Topfs'], [P, 'der Betrag für ein Jahr']],
      tipp: 'Es ist jedes Jahr derselbe Betrag.', weg: `$${N}\\cdot ${t(P)}=${t(N * P)}$`, merke: `Zusammen werden noch ${eur(N * P)} ausgezahlt` });
    v2({ id: 'angebotreicht', wert: GROSS, ...B.JAHRE, wer: 'klamm', frage: `Prüfen wir das Angebot. Angenommen, die ${eur(A)} liegen bei Ihnen auf dem Konto, und jedes Jahr zu Silvester gehen ${eur(P)} ab. Wie viele Jahre reicht das?`, soll: reicht, bekannt: [[a, 'die Zeit ohne Zinsen'], [R.reicht(A, P, q, true), 'die Zeit bei Auszahlung zu Neujahr'], [R.dauert(A, P, q), 'die Zeit, um so viel anzusparen'], [N, 'die Laufzeit des Vertrags']],
      tipp: `Das Angebot ist der Barwert, $r$ ist die Rente. Gesucht ist $n$.`, weg: R.barZeit(p, A, P, false, reicht), merke: `Phistos Geld wäre nach ${kurz(reicht, 1)}${NB}Jahren weg` });
    [() => v2({ id: 'angebotzins', wer: ich, frage: `Und wenn ich vom Angebot nur die Zinsen nehme? Wie viel hätte ich dann im Jahr?`, soll: A * i, bekannt: [[P, 'die Rente aus dem Vertrag'], [A * q, 'das Angebot mit den Zinsen zusammen'], [P - A * i, 'der Unterschied zur Rente']],
        tipp: `Das sind ${pz(p)} von ${eur(A)}.`, weg: `$${t(A)}\\cdot ${t(i)}${B.gl(A * i)}${t(cent(A * i))}$`, merke: `Phistos Geld bringt ${eur(cent(A * i))} Zinsen im Jahr` }),
     () => v2({ id: 'angebotluecke', wer: ich, frage: `Und wenn ich vom Angebot nur die Zinsen nehme? Wie viel weniger hätte ich dann im Jahr als mit der Rente?`, soll: P - A * i, bekannt: [[A * i, 'der Betrag der Zinsen'], [P, 'die ganze Rente'], [P + A * i, 'die Summe aus beidem']],
        tipp: `Die Zinsen sind ${pz(p)} von ${eur(A)}. Vergleiche sie mit der Rente.`, weg: `$${t(P)}-${t(A)}\\cdot ${t(i)}${B.gl(P - A * i)}${t(cent(P - A * i))}$`, merke: `Nur mit Zinsen auf Phistos Geld fehlen ${eur(cent(P - A * i))} im Jahr` })][wahl[6]]();
    v2({ id: 'naechste', wer: 'moder', frage: `Eines noch zum Vertrag: Die nächste Zahlung von ${eur(P)} kommt erst in einem Jahr. Wie viel ist sie heute wert?`, soll: P / q, bekannt: [[P * q, 'der Wert, wenn in die Zukunft statt zurück gerechnet wird'], [P * (1 - i), 'der Betrag, wenn die Zinsen einfach abgezogen werden'], [P - P / q, 'nur der Unterschied']],
      tipp: `Welcher Betrag wächst mit ${pz(p)} in einem Jahr auf ${eur(P)}?`, weg: `$\\frac{${t(P)}}{${Q}}\\approx ${t(cent(P / q))}$`, merke: `Die nächste Zahlung ist heute ${eur(cent(P / q))} wert` });
    return L;
  }

  const ab = (s, x) => { const V = [s.G]; for (let j = 1; j <= s.n; j++) V.push(V[j - 1] * s.q - x); return V; };
  const E1 = {
    id: 'entnahme', soll: s => s.r, rat: s => (s.G - s.Z) / s.n, schlecht: s => cent((s.G - s.Z) / s.n), werte: (s, x) => ({ x, stufe: B.stufe(x, s.r), V: ab(s, x) }),
    fehler: s => ({ Phisto: (s.G - s.Z) / s.n, 'nur Zinsen': s.G * (s.q - 1), 'Rest vergessen': s.G / R.barwert(s.q, s.n), 'Rest vorher abgezogen': (s.G - s.Z) / R.barwert(s.q, s.n) }),
    bericht(s, e) {
      const { G, Z, n, r, p, q, wer, wofuer, auf } = s, rest = v => { const V = ab(s, v), l = V.findIndex(x => x < -.5); return l > 0 ? `leer im ${l}.${NB}Jahr` : d0(Math.max(0, V[n])); }, gut = e.stufe === 'gut', zuviel = e.x > r, leer = e.V.findIndex(v => v < -.5);
      const g = gut ? '' : B.grund(e.x, [[(G - Z) / n, 'Das war Phistos Vorschlag. Er hat verschwiegen, dass der Topf weiter Zinsen bringt.'], [G / R.barwert(q, n), `Damit ist der Topf am Ende ganz leer. Übrig bleiben sollte aber etwas.`], [G * (q - 1), 'Das sind nur die Zinsen. Der Topf darf aber kleiner werden.'], [(G - Z) / R.barwert(q, n), `Da liegen die ${d0(Z)} nur herum. Sie bringen aber auch Zinsen.`]], zuviel ? 'So viel gibt der Topf nicht her.' : 'Es wäre mehr drin gewesen.');
      return { kopf: gut ? 'Jeder Euro am richtigen Platz.' : zuviel ? e.stufe === 'brauchbar' ? 'Am Ende fehlt ein Stück.' : 'Zu viel herausgenommen.' : e.stufe === 'brauchbar' ? 'Etwas zu vorsichtig.' : 'Viel zu vorsichtig.', wahl: `Du erlaubst ${eur(e.x)} im Jahr. ${g}`,
        satz: gut ? `Nach ${jahren(n)} sind noch ${d0(Z)} da, genau genug für ${wofuer}.` : leer > 0 ? `Im ${leer}.${NB}Jahr ist der Topf leer. Für ${wofuer} bleibt nichts.` : zuviel && e.V[n] < 1 ? `Nach ${jahren(n)} ist der Topf genau leer. Für ${wofuer} bleibt nichts.` : zuviel ? `Nach ${jahren(n)} sind nur noch ${d0(e.V[n])} da. Für ${wofuer} fehlen ${d0(Z - e.V[n])}.` : `Nach ${jahren(n)} sind noch ${d0(e.V[n])} da. Das reicht für ${wofuer} und noch viel mehr, aber die Kur war sparsam.`,
        titel: `Was ist nach ${jahren(n)} noch im Topf?`, spalten: ['', 'im Jahr', 'übrig'], zeilen: B.tabelle([[e.x, 'deine Rente'], [r, 'passt'], [(G - Z) / n, 'Phisto']], v => eur(cent(v)), v => [rest(v)], 'deine Rente', 'passt'),
        rechnung: `Kapitalabbau, nach $r$ aufgelöst:${B.rweg(`r=\\dfrac{(${tz(cent(auf))}-${tz(Z)})\\cdot ${tz(p / 100)}}{${qt(p)}^{${n}}-1}\\approx ${tz(cent(r))}`)}` };
    },
  };
  const E2 = {
    id: 'verkauf', soll: s => s.V, rat: s => s.A, schlecht: s => s.A, werte: (s, x) => ({ x, stufe: B.stufe(x, s.V), d: x - s.V }),
    fehler: s => ({ Phisto: s.A, ...(s.ewig ? { 'halb so viel': s.V / 2 } : { 'alles zusammengezählt': s.N * s.P, 'als wäre es ewig': s.P / (s.q - 1), Endwert: s.P * R.endwert(s.q, s.N) }) }),
    bericht(s, e) {
      const { ewig, P, N, V, A, a, p, q, wer } = s, gut = e.stufe === 'gut', dauer = v => { const t = R.reicht(v, P, q); return Math.abs(v - V) <= .0021 * V ? ewig ? 'für immer' : jahre(N) : t === Infinity ? 'für immer' : `${kurz(t, 1)}${NB}Jahre`; };
      const g = gut ? '' : B.grund(e.x, [[A, `Das war Phistos Angebot. Er hat ${a} Jahre bezahlt und den Rest nicht erwähnt.`], ...ewig ? [] : [[N * P, 'Da ist alles einfach zusammengezählt. Geld, das erst später kommt, ist heute weniger wert.'], [P / (q - 1), `So viel wäre die Rente wert, wenn sie für immer liefe.`]]], e.d > 0 ? 'So viel ist die Rente heute nicht wert.' : 'Die Rente ist heute mehr wert.');
      return { kopf: gut ? 'Phisto klappt den Koffer wieder zu.' : e.d > 0 ? 'Für diesen Preis kauft niemand.' : 'Phisto unterschreibt sofort.', wahl: `Verkauft wird erst ab ${eur(e.x)}. ${g}`,
        satz: gut ? ewig ? `Wer ${d0(V)} hat, bekommt jedes Jahr ${d0(P)} Zinsen, und das für immer. Darunter ist es ein schlechtes Geschäft.` : `Mit ${d0(V)} könnte sich ${wer.der} dieselbe Rente selbst auszahlen. Darunter ist es ein schlechtes Geschäft.` : e.d > 0 ? `Die Grenze liegt ${d0(e.d)} zu hoch. Auch ein gutes Angebot würde abgelehnt.` : `${B.gross(wer.der)} hätte ${d0(-e.d)} verschenkt.`,
        titel: 'Wie lange könnte man sich die Rente davon selbst zahlen?', spalten: ['', 'Betrag', 'reicht'], zeilen: B.tabelle([[e.x, 'deine Grenze'], [V, 'heute wert'], [A, 'Phisto']], v => eur(cent(v)), v => [dauer(v)], 'deine Grenze', 'heute wert'),
        rechnung: ewig ? `Die Zinsen eines Jahres müssen die Rente ergeben: $K\\cdot ${tz(p / 100)}=${tz(P)}$, also $K=\\frac{${tz(P)}}{${tz(p / 100)}}\\approx ${tz(cent(V))}$.` : `Barwert von ${N} Zahlungen zu Silvester:${B.rweg(`${R.barT(p, P, N)}\\approx ${tz(cent(V))}`)}` };
    },
  };
  const partie = (key, seed, wunsch, letzte) => ziehe(key, Kern.fall(FAELLE, seed, wunsch, letzte).rente, seed);
  return { LEUTE, FAELLE, KUNDEN, ziehe, partie, fragen, rueckmeldung: B.rueckmeldung, ab, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Ewig;
