'use strict';
/* Das Plakat, Spiellogik ohne Oberfläche (README.md). Braucht kern.js und ../../bude-gemeinsam/glueck.js. 1. Zahlen ziehen, 2. Fragen, 3. Entscheidungen und Berichte */
const Plakat = (() => {
  const { NB, zufall, reihe, zahl, eur, tz, ganz, KLEIN, GROSS, EPS } = Kern, { RAEDER, pct, gleich } = Glueck;
  const LEUTE = { brandt: 'Frau Brandt, Sponsorin', kasse: 'Mitschülerin', kind: 'Fünftklässler', lehrer: 'Klassenlehrer', krause: 'Herr Krause', sprecherin: 'Schülersprecherin' };
  /* plakat: Es nennt den Anteil der Gewinnfelder oder der Nieten; zweit: zweiter Dreh am eigenen Rad oder an einem mit anderer Felderzahl */
  const FAELLE = { plakat: ['gewinne', 'nieten'], zweit: ['eigen', 'anderes'] };

  /* ---------- 1. Zahlen ziehen ---------- */
  /* a: kleiner Preis, b: großer Preis, amax: höchster glaubhafter Preis für zwei Treffer, kx: Krauses Preis für zwei Treffer */
  const ZAHLEN = {
    konfetti: { a: [0.5, 1, 1.5], b: [2, 2.5, 3, 4, 5, 6], amax: 12, kx: reihe(3, 8) },
    disco: { a: [1, 2, 3], b: [4, 5, 6, 7, 8, 10, 12], amax: 25, kx: reihe(5, 16) },
    loewe: { a: [2, 3, 4, 5, 6], b: [10, 12, 15, 20, 25, 30], amax: 60, kx: reihe(12, 40, 2) },
  };
  const ST = 0.5, SPIELE = [120, 150, 160, 180, 200, 240], glatt = x => Math.round(x * 100) / 100, rauf = x => glatt(Math.ceil(x / ST - 1e-7) * ST), dezimal = (x, n) => Math.round(x * 10 ** n) / 10 ** n;
  const treffer = (p, r) => ({ beide: p * r, eins: p * (1 - r) + (1 - p) * r, keiner: (1 - p) * (1 - r) });

  function ziehe(key, plakat, zweit, seed) {
    const rad = RAEDER.find(r => r.key === key), Z = ZAHLEN[key], z = zufall(seed), { e } = rad;
    for (let i = 0; i < 400000; i++) {
      /* Vormittag: g Gewinnfelder, davon x mit dem kleinen und y mit dem großen Preis; S Euro liegen dann auf dem ganzen Rad */
      const N = z.einer([20, 20, 25]), g = z.aus(Math.ceil(N * 0.24), Math.floor(N * 0.45)), y = z.aus(2, g - 2), x = g - y, a = z.einer(Z.a), b = z.einer(Z.b), q = z.einer([60, 65, 70, 75, 80, 85]) / 100, S = a * x + b * y, p = g / N;
      if (Math.abs(S - q * e * N) > EPS) continue; if (z.r() < (Math.abs(x - y) < 2 ? 0.7 : y > x ? 0.5 : 0)) continue;   /* „halb und halb“ und viele große Preise sollen selten stimmen */
      /* Probe des Fünftklässlers: richtige Zahl an Gewinnfeldern, aber klar falsch aufgeteilt */
      const y0 = z.aus(1, g - 1), x0 = g - y0; if (Math.abs(y0 - y) < 2 || a * x0 + b * y0 > 0.97 * N * e) continue;
      /* Nachmittag: ein Treffer bringt den kleinen Preis, gesucht ist der Preis für zwei Treffer */
      const N2 = zweit === 'eigen' ? N : z.einer([8, 10, 12, 16]), g2 = zweit === 'eigen' ? g : z.aus(2, N2 / 2), r = g2 / N2; if (zweit === 'anderes' && Math.abs(r - p) < 0.06) continue;
      const P = treffer(p, r), roh = (q * e - a * P.eins) / P.beide, a2 = rauf(roh); if (a2 < 1.5 * a || a2 < a + 2 * ST || a2 > Z.amax) continue;
      /* gerundete Wahrscheinlichkeiten dürfen das Ergebnis nicht kippen */
      if ([3, 4].some(n => rauf((q * e - a * dezimal(P.eins, n)) / dezimal(P.beide, n)) !== a2)) continue;
      const pfad = rauf((q * e - a * p * (1 - r)) / P.beide), pfad2 = rauf((q * e - a * (1 - p) * r) / P.beide), fair = rauf((e - a * P.eins) / P.beide);
      if ([pfad, pfad2, fair, 2 * a].some(v => Math.abs(v - a2) < 2 * ST - EPS)) continue;
      /* Krause zahlt nur bei zwei Treffern und viel weniger zurück als das Plakat */
      const Nk = z.einer([10, 12, 16]), gk = z.aus(3, Nk / 2), pk = gk / Nk, X = z.einer(Z.kx), qk = X * pk * pk / e; if (pk === p || qk < 0.2 || qk > q - 0.12 || X < 2 * a || Math.abs(X - a2) < 2 * ST - EPS || X === b) continue;
      const n1 = z.einer(SPIELE), n2 = z.einer(SPIELE); if (!ganz(n1 * q * e) || n1 === n2) continue;
      return { rad, e, st: ST, plakat, zweit, seed, N, g, x, y, a, b, q, p, S, x0, y0, N2, g2, r, P, roh, a2, pfad, pfad2, fair, Nk, gk, pk, X, qk, n1, n2, wahl: reihe(0, 4).map(() => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, plakat, zweit, seed]);
  }
  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.plakat, f.zweit, seed); }
  /* Jeder Dreh wird einzeln ausgelost, nichts wird geschönt. Vormittag mit dem eigenen Rad: 0 Niete, 1 kleiner, 2 großer Preis; Nachmittag: Zahl der Treffer, dazu beide Drehs */
  function vormittag(s, x, y) { const z = zufall(s.seed ^ 0x2545f491); return reihe(1, s.n1).map(() => { const f = Math.floor(z.r() * s.N); return f < y ? 2 : f < x + y ? 1 : 0; }); }
  function nachmittag(s) { const z = zufall(s.seed ^ 0x1b873593); return reihe(1, s.n2).map(() => [z.r() < s.p, z.r() < s.r]); }

  /* ---------- 2. Fragen ---------- */
  function fragen(s) {
    const { e, N, g, a, b, q, p, x0, y0, N2, g2, r, P, Nk, gk, pk, X, n1, n2, wahl } = s, F = [], br = (o, u) => `\\frac{${o}}{${u}}`, Q = pct(q), anteil = Math.round(100 * p), eigen = s.zweit === 'eigen';
    const neu = o => F.push({ wert: KLEIN, tol: 0.0051, ...o, bekannt: o.bekannt.map(([wert, name]) => ({ wert, name })) }), CENT = 'Auf Cent gerundet.', PROZ = { einheit: '%', tol: 0.6, hinweis: 'Auf ganze Prozent gerundet genügt.' };
    const nieten = s.plakat === 'nieten', nr = N - g, FELD = { einheit: 'Felder', tol: 0 };
    [() => neu({ id: 'gewinnfelder', ...FELD, wer: 'kind', frage: `Unser Rad hat ${N} Felder. Auf wie viele davon soll ich einen Preis kleben, damit das Plakat stimmt?`, soll: g, bekannt: [[nr, 'die Zahl der Nieten'], [anteil, 'der Anteil in Prozent'], [100 - anteil, 'der Anteil der Nieten in Prozent'], [N, 'die Zahl aller Felder']],
        tipp: 'Gesucht ist die Zahl der Gewinnfelder. Lies genau, welchen Anteil das Plakat nennt.', weg: nieten ? `$${N}\\cdot(1-${tz(1 - p)})=${N}\\cdot ${tz(p)}=${g}$` : `$${N}\\cdot ${tz(p)}=${g}$`, merke: `${g} von ${N} Feldern gewinnen` }),
     () => neu({ id: 'nieten', ...FELD, wer: 'kind', frage: `Unser Rad hat ${N} Felder. Wie viele davon bleiben ohne Preis, damit das Plakat stimmt?`, soll: nr, bekannt: [[g, 'die Zahl der Gewinnfelder'], [anteil, 'der Anteil der Gewinnfelder in Prozent'], [100 - anteil, 'der Anteil der Nieten in Prozent'], [N, 'die Zahl aller Felder']],
        tipp: 'Gesucht ist die Zahl der Nieten. Lies genau, welchen Anteil das Plakat nennt.', weg: nieten ? `$${N}\\cdot ${tz(1 - p)}=${nr}$` : `$${N}\\cdot(1-${tz(p)})=${N}\\cdot ${tz(1 - p)}=${nr}$`, merke: `${nr} von ${N} Feldern sind Nieten` })][wahl[0]]();
    [() => neu({ id: 'zurueck', einheit: '€', wer: 'kasse', frage: `Heute Vormittag rechnen wir mit ${n1} Spielen. Wie viel müssen wir dabei im Schnitt mindestens als Preise herausgeben?`, soll: n1 * q * e, bekannt: [[n1 * e, 'die Summe der Einsätze'], [n1 * e * (1 - q), 'der Betrag, der in der Kasse bleibt'], [q * e, 'der Betrag für ein einziges Spiel'], [n1 * q, 'der Betrag bei 1' + NB + '€ Einsatz']],
        tipp: `Gesucht ist der versprochene Anteil von allen Einsätzen.`, weg: `$${n1}\\cdot ${tz(e)}\\cdot ${tz(q)}=${tz(n1 * q * e)}$`, merke: `Bei ${n1} Spielen gehen im Schnitt mindestens ${eur(n1 * q * e)} zurück` }),
     () => neu({ id: 'bleibt', einheit: '€', wer: 'kasse', frage: `Heute Vormittag rechnen wir mit ${n1} Spielen. Wie viel bleibt davon im Schnitt höchstens in unserer Kasse?`, soll: n1 * e * (1 - q), bekannt: [[n1 * e, 'die Summe der Einsätze'], [n1 * q * e, 'der Betrag, den wir herausgeben'], [(1 - q) * e, 'der Betrag für ein einziges Spiel'], [n1 * (1 - q), 'der Betrag bei 1' + NB + '€ Einsatz']],
        tipp: 'Gesucht ist der Teil der Einsätze, den das Plakat nicht verspricht.', weg: `$${n1}\\cdot ${tz(e)}\\cdot(1-${tz(q)})=${tz(n1 * e * (1 - q))}$`, merke: `Bei ${n1} Spielen bleiben im Schnitt höchstens ${eur(n1 * e * (1 - q))} in der Kasse` })][wahl[1]]();
    const ein = q * e * N / g;
    neu({ id: 'einpreis', einheit: '€', wer: 'lehrer', frage: `Einfacher wäre auf allen Gewinnfeldern derselbe Preis. Wie viel müsste er wert sein, damit im Schnitt genau ${Q} der Einsätze zurückgehen?`, soll: ein, hinweis: CENT, bekannt: [[q * e, 'der Betrag, den ein Spiel im Schnitt zurückgibt'], [e * N / g, 'der Preis, wenn alle Einsätze zurückgehen'], [q * N / g, 'der Preis bei 1' + NB + '€ Einsatz'], [q * e * N / nr, 'der Preis, wenn die Nieten gewinnen würden'], [(a + b) / 2, 'die Mitte zwischen den beiden Preisen'], [(1 - q) * e * N / g, 'der Preis, wenn nur der Rest zurückgeht']],
      tipp: 'Gesucht ist ein fehlender Wert der Verteilung. Die Wahrscheinlichkeit für einen Gewinn kennst du, der Erwartungswert der Auszahlung steht indirekt auf dem Plakat.', weg: `Im Schnitt gehen $${tz(q)}\\cdot ${tz(e)}=${tz(q * e)}$ Euro zurück.<br>$${br(g, N)}\\cdot w=${tz(q * e)}$, also $w=${tz(q * e)}\\cdot ${br(N, g)}${gleich(ein)}$`, merke: `Mit nur einem Preis wäre er ${eur(ein)} wert` });
    const probe = (a * x0 + b * y0) / N, qp = 100 * probe / e;
    neu({ id: 'probe', ...PROZ, wert: GROSS, wer: 'kind', frage: `Ich habe zur Probe schon geklebt: ${x0 === 1 ? 'ein Feld' : x0 + ' Felder'} mit ${eur(a)} und ${y0 === 1 ? 'ein Feld' : y0 + ' Felder'} mit ${eur(b)}. Wie viel Prozent der Einsätze gehen damit im Schnitt zurück?`, soll: qp, bekannt: [[100 * probe, 'der Betrag pro Spiel in Cent, noch nicht der Anteil am Einsatz'], [100 - qp, 'der Anteil, der in der Kasse bleibt'], [100 * (a * x0 + b * y0) / (g * e), 'der Anteil, wenn es keine Nieten gäbe'], [100 * a * x0 / (N * e), 'nur der Anteil der kleinen Preise'], [100 * b * y0 / (N * e), 'nur der Anteil der großen Preise'], [100 * (a * y0 + b * x0) / (N * e), 'der Anteil mit vertauschten Preisen'], [100 * q, 'der Anteil auf dem Plakat']],
      tipp: 'Er fragt nach dem Erwartungswert der Auszahlung, verglichen mit dem Einsatz.', weg: `Ein Spiel zahlt im Schnitt $${tz(a)}\\cdot ${br(x0, N)}+${tz(b)}\\cdot ${br(y0, N)}=${tz(probe)}$ Euro aus.<br>$${br(tz(probe), tz(e))}${gleich(qp / 100, 4)}$, also ${pct(qp / 100)}`, merke: `Probe mit ${x0}-mal ${eur(a)} und ${y0}-mal ${eur(b)}: ${pct(qp / 100)} zurück` });

    /* Nachmittag: zuerst Krauses Doppeldreh, dann der eigene */
    const kq = x => 100 * x, KB = [[kq(pk), 'die Wahrscheinlichkeit bei einem einzelnen Dreh'], [kq(1 - pk), 'die Wahrscheinlichkeit für eine Niete bei einem einzelnen Dreh'], [kq(2 * pk * (1 - pk)), 'die Wahrscheinlichkeit für genau einen Treffer'], [kq(2 * pk), 'die Summe statt des Produkts']];
    [() => neu({ id: 'kbeide', zwei: true, ...PROZ, wer: 'kind', frage: 'Herr Krause zahlt nur, wenn beide Drehs treffen. Wie wahrscheinlich schaffe ich das?', soll: kq(pk * pk), bekannt: [...KB, [kq((1 - pk) ** 2), 'die Wahrscheinlichkeit für zwei Nieten'], [kq(gk * (gk - 1) / (Nk * (Nk - 1))), 'die Wahrscheinlichkeit, wenn jedes Feld nur einmal kommen dürfte']],
        tipp: 'Gesucht ist die Wahrscheinlichkeit eines Pfades: erst Treffer, dann noch einmal Treffer.', weg: `$${br(gk, Nk)}\\cdot ${br(gk, Nk)}${gleich(pk * pk, 4)}$, also ${pct(pk * pk)}`, merke: `Krause: zwei Treffer mit ${pct(pk * pk)}` }),
     () => neu({ id: 'kkeiner', zwei: true, ...PROZ, wer: 'kind', frage: 'Ich habe bei Herrn Krause zweimal gedreht und nicht ein Mal getroffen! Wie wahrscheinlich ist so ein Pech?', soll: kq((1 - pk) ** 2), bekannt: [...KB, [kq(pk * pk), 'die Wahrscheinlichkeit für zwei Treffer'], [kq(1 - pk * pk), 'die Wahrscheinlichkeit für höchstens einen Treffer']],
        tipp: 'Gesucht ist die Wahrscheinlichkeit eines Pfades: erst Niete, dann noch einmal Niete.', weg: `$${br(Nk - gk, Nk)}\\cdot ${br(Nk - gk, Nk)}${gleich((1 - pk) ** 2, 4)}$, also ${pct((1 - pk) ** 2)}`, merke: `Krause: gar kein Treffer mit ${pct((1 - pk) ** 2)}` })][wahl[2]]();
    const EB = [[kq(p), 'die Wahrscheinlichkeit für einen Treffer beim ersten Dreh'], [kq(1 - p), 'die Wahrscheinlichkeit für eine Niete beim ersten Dreh'], [kq(r), 'die Wahrscheinlichkeit für einen Treffer beim zweiten Dreh'], [kq(1 - r), 'die Wahrscheinlichkeit für eine Niete beim zweiten Dreh'], [kq(P.eins), 'die Wahrscheinlichkeit für genau einen Treffer']], ERST = eigen ? [] : [[kq(p * p), 'die Wahrscheinlichkeit für zwei Treffer, wenn beide Drehs am großen Rad wären'], [kq((1 - p) ** 2), 'die Wahrscheinlichkeit für zwei Nieten, wenn beide Drehs am großen Rad wären']];
    [() => neu({ id: 'keiner', zwei: true, ...PROZ, wer: 'kasse', frage: 'Und an unserer Bude? Wie wahrscheinlich geht jemand trotz zwei Drehs leer aus?', soll: kq(P.keiner), bekannt: [...EB, ...ERST, [kq(P.beide), 'die Wahrscheinlichkeit für zwei Treffer'], [kq(1 - P.keiner), 'die Wahrscheinlichkeit für wenigstens einen Treffer']],
        tipp: 'Gesucht ist die Wahrscheinlichkeit für zwei Nieten hintereinander.', weg: `$${br(nr, N)}\\cdot ${br(N2 - g2, N2)}${gleich(P.keiner, 4)}$, also ${pct(P.keiner)}`, merke: `Bei uns: gar kein Treffer mit ${pct(P.keiner)}` }),
     () => neu({ id: 'beide', zwei: true, ...PROZ, wer: 'kasse', frage: 'Und an unserer Bude? Wie wahrscheinlich holt jemand den großen Preis?', soll: kq(P.beide), bekannt: [...EB, ...ERST, [kq(P.keiner), 'die Wahrscheinlichkeit für zwei Nieten'], [kq(p + r), 'die Summe statt des Produkts']],
        tipp: 'Gesucht ist die Wahrscheinlichkeit für zwei Treffer hintereinander.', weg: `$${br(g, N)}\\cdot ${br(g2, N2)}${gleich(P.beide, 4)}$, also ${pct(P.beide)}`, merke: `Bei uns: zwei Treffer mit ${pct(P.beide)}` })][wahl[2]]();
    const w1 = p * (1 - r), w2 = (1 - p) * r, wege = `$${br(g, N)}\\cdot ${br(N2 - g2, N2)}+${br(nr, N)}\\cdot ${br(g2, N2)}${gleich(P.eins, 4)}$`, EIN = m => [[m * w1, 'nur der Weg „erst Treffer, dann Niete“'], [m * w2, 'nur der Weg „erst Niete, dann Treffer“'], [m * P.beide, 'der Wert für zwei Treffer'], [m * P.keiner, 'der Wert für gar keinen Treffer'], [m * (1 - P.keiner), 'der Wert für wenigstens einen Treffer'], [m * p, 'der Wert für einen einzelnen Dreh am großen Rad']];
    [() => neu({ id: 'eins', zwei: true, ...PROZ, wert: GROSS, wer: 'lehrer', frage: 'Wie wahrscheinlich bekommt jemand bei uns den kleinen Preis?', soll: kq(P.eins), bekannt: EIN(100),
        tipp: 'Gesucht ist die Wahrscheinlichkeit für genau einen Treffer. Zeichne ein Baumdiagramm: Welche Pfade gehören dazu?', weg: `Erst Treffer, dann Niete oder erst Niete, dann Treffer:<br>${wege}, also ${pct(P.eins)}`, merke: `Bei uns: genau ein Treffer mit ${pct(P.eins)}` }),
     () => neu({ id: 'vorrat', zwei: true, einheit: 'Preise', tol: 0.51, hinweis: 'Auf ganze Preise gerundet genügt.', wert: GROSS, wer: 'lehrer', frage: `Ich lege die kleinen Preise bereit. Mit wie vielen müssen wir bei ${n2} Spielen im Schnitt rechnen?`, soll: n2 * P.eins, bekannt: [...EIN(n2), [kq(P.eins), 'die Wahrscheinlichkeit in Prozent']],
        tipp: `Bestimme zuerst die Wahrscheinlichkeit für genau einen Treffer. Welche Pfade im Baumdiagramm gehören dazu?`, weg: `Erst Treffer, dann Niete oder erst Niete, dann Treffer:<br>${wege}<br>$${n2}\\cdot\\left(${br(g, N)}\\cdot ${br(N2 - g2, N2)}+${br(nr, N)}\\cdot ${br(g2, N2)}\\right)${gleich(n2 * P.eins)}$`, merke: `Bei uns: im Schnitt ${zahl(n2 * P.eins, ganz(dezimal(n2 * P.eins, 6)) ? 0 : 1)} kleine Preise in ${n2} Spielen` })][wahl[3]]();
    const kSoll = q * e / (pk * pk);
    [() => neu({ id: 'kquote', zwei: true, ...PROZ, wert: GROSS, wer: 'sprecherin', frage: `Alle rennen zu Herrn Krause, wegen der ${eur(X)} für zwei Treffer. Wie viel Prozent der Einsätze gehen bei ihm im Schnitt zurück?`, soll: 100 * s.qk, bekannt: [[kq(pk * pk), 'die Wahrscheinlichkeit für zwei Treffer'], [100 * X * pk * pk, 'der Betrag pro Spiel in Cent, noch nicht der Anteil am Einsatz'], [100 * X * pk / e, 'der Anteil, wenn ein einzelner Treffer reichen würde'], [100 - 100 * s.qk, 'der Anteil, den er behält'], [100 * q, 'der Anteil auf eurem Plakat']],
        tipp: 'Gesucht ist der Erwartungswert der Auszahlung, verglichen mit dem Einsatz. Nur zwei Treffer bringen bei ihm etwas.', weg: `Im Schnitt zahlt er $${tz(X)}\\cdot ${br(gk, Nk)}\\cdot ${br(gk, Nk)}${gleich(X * pk * pk, 4)}$ Euro aus.<br>$${tz(X)}\\cdot ${br(gk, Nk)}\\cdot ${br(gk, Nk)}:${tz(e)}${gleich(s.qk, 4)}$, also ${pct(s.qk)}`, merke: `Bei Krause gehen nur ${pct(s.qk)} zurück` }),
     () => neu({ id: 'kpreis', zwei: true, einheit: '€', tol: 0.0101, wert: GROSS, hinweis: CENT, wer: 'sprecherin', frage: `Alle rennen zu Herrn Krause, wegen der ${eur(X)} für zwei Treffer. Wie viel müsste er dafür zahlen, damit bei ihm im Schnitt auch ${Q} der Einsätze zurückgehen?`, soll: kSoll, bekannt: [[q * e / pk, 'der Preis, wenn ein einzelner Treffer reichen würde'], [q * e, 'der Betrag, den ein Spiel im Schnitt zurückgibt'], [e / (pk * pk), 'der Preis, wenn alle Einsätze zurückgehen'], [q / (pk * pk), 'der Preis bei 1' + NB + '€ Einsatz'], [X, 'der Preis, den er jetzt zahlt']],
        tipp: 'Gesucht ist ein fehlender Wert der Verteilung. Der Erwartungswert der Auszahlung ist vorgegeben, und nur zwei Treffer bringen bei ihm etwas.', weg: `$w\\cdot ${br(gk, Nk)}\\cdot ${br(gk, Nk)}=${tz(q)}\\cdot ${tz(e)}$, also $w=${tz(q * e)}:\\left(${br(gk, Nk)}\\cdot ${br(gk, Nk)}\\right)${gleich(kSoll)}$`, merke: `Krause müsste für zwei Treffer ${eur(kSoll)} zahlen, nicht ${eur(X)}` })][wahl[4]]();
    return F;
  }
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: (x, q) => q.einheit === '€' ? eur(x) : zahl(x, ganz(Math.abs(x)) ? 0 : 1) + NB + q.einheit, nah: (q, x) => q.einheit === '€' ? 0.011 : q.einheit === 'Felder' ? 0 : ganz(x) ? 0.5 : 0.1,
    knapp: (q, x) => q.einheit !== 'Felder' && Math.abs(x - q.soll) <= (q.einheit === '€' ? 0.03 : 1.5) ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : '' });

  /* ---------- 3. Entscheidungen ----------
     Sehr gut: Das Plakat stimmt, und es kostet nicht mehr als nötig. Brauchbar: Es stimmt, aber eine Stufe zu großzügig. Gewertet wird nie der Zufall. */
  function werte1(s, x, y) { const E = (s.a * x + s.b * y) / s.N, felder = x + y === s.g, d = y - s.y; return { x, y, E, quote: E / s.e, felder, genug: E / s.e >= s.q - EPS, stimmt: felder && d >= 0, stufe: !felder || d < 0 || d > 1 ? 'daneben' : d ? 'brauchbar' : 'gut' }; }
  const E2 = (s, w) => s.a * s.P.eins + w * s.P.beide;
  function werte2(s, w) { const E = E2(s, w), d = Math.round((w - s.a2) / ST); return { w, E, quote: E / s.e, d, stimmt: d >= 0, stufe: d === 0 ? 'gut' : d === 1 ? 'brauchbar' : 'daneben' }; }
  const glueck = (ist, soll, sd) => Math.abs(ist - soll) < 0.35 * sd ? 'Das ist etwa so viel wie erwartet.' : ist > soll ? 'Diesmal hatten die Leute Glück.' : 'Diesmal hatte eure Kasse Glück.';
  const f = n => n === 1 ? 'ein Feld' : `${n} Felder`, streu = (V, n) => { const E = V.reduce((u, [v, p]) => u + v * p, 0); return Math.sqrt(n * V.reduce((u, [v, p]) => u + (v - E) ** 2 * p, 0)); };

  function bericht1(s, w, folge) {
    const { a, b, e, N, g, q, S, n1 } = s, { x, y, E } = w, Q = pct(q), ist = glatt(folge.reduce((u, k) => u + (k === 2 ? b : k ? a : 0), 0)), sd = streu([[a, x / N], [b, y / N], [0, 1 - (x + y) / N]], n1);
    const kopf = w.stufe === 'gut' ? 'Das Plakat stimmt, und zwar genau.' : w.stufe === 'brauchbar' ? 'Das Plakat stimmt, aber ein Feld ist teurer als nötig.' : w.stimmt ? 'Das Plakat stimmt, aber ihr verschenkt viel Geld.' : !w.felder ? 'Die Zahl der Gewinnfelder passt nicht zum Plakat.' : 'So geht weniger zurück, als das Plakat verspricht.';
    const wahl = `Du hast ${f(x)} mit ${eur(a)} und ${f(y)} mit ${eur(b)} beklebt. Im Schnitt gehen damit ${pct(w.quote)} der Einsätze zurück, versprochen sind mindestens ${Q}. ${w.felder ? '' : `Preise stehen auf ${x + y} von ${N} Feldern, es müssten ${g} sein.`}`.trim();
    const satz = `In ${n1} Spielen gingen Preise für ${eur(ist)} weg, im Schnitt wären es ${eur(n1 * E)}. ${glueck(ist, n1 * E, sd)} ${w.stimmt ? 'Frau Brandt ist zufrieden.' : 'Frau Brandt ist sauer. Bis zum Nachmittag klebt ihr um.'}`;
    const urteil = (u, v) => u + v !== g ? 'falsche Felderzahl' : v < s.y ? 'zu wenig zurück' : v === s.y ? 'genau richtig' : 'mehr als nötig', L = [[s.x + 1, s.y - 1], [s.x, s.y], [s.x - 1, s.y + 1]]; if (!L.some(([u, v]) => u === x && v === y)) L.push([x, y]);
    const zeilen = L.sort((m, n) => a * m[0] + b * m[1] - a * n[0] - b * n[1]).map(([u, v]) => [`${u}-mal ${eur(a)}, ${v}-mal ${eur(b)}`, u + v, pct((a * u + b * v) / (N * e)), urteil(u, v), u === x && v === y ? 'deine' : v === s.y && u === s.x ? 'sgut' : '']);
    const m = t => t === 1 ? '' : tz(t);
    return { kopf, wahl, satz, titel: `Welche Aufteilung passt? Versprochen: ${Q}`, spalten: ['Preise', 'Gewinnfelder', 'zurück', ''], zeilen, rechnung: `$x+y=${g}$ und $${m(a)}x+${m(b)}y=${tz(q)}\\cdot ${tz(e)}\\cdot ${N}=${tz(S)}$. Mit $x=${g}-y$ folgt $${m(b - a)}y=${tz(S - a * g)}$, also $y=${s.y}$ und $x=${s.x}$.` };
  }
  function bericht2(s, w, folge) {
    const { a, e, q, P, a2, roh, n2, pfad, pfad2, b, N, g, N2, g2 } = s, Q = pct(q), ein = folge.filter(([u, v]) => u !== v).length, zw = folge.filter(([u, v]) => u && v).length, ist = glatt(ein * a + zw * w.w), sd = streu([[a, P.eins], [w.w, P.beide], [0, P.keiner]], n2), weg = Math.abs(w.w - pfad) < EPS || Math.abs(w.w - pfad2) < EPS;
    const kopf = w.stufe === 'gut' ? 'Das Plakat stimmt, und weniger ging nicht.' : w.stufe === 'brauchbar' ? 'Das Plakat stimmt, eine Stufe weniger hätte gereicht.' : w.stimmt ? 'Das Plakat stimmt, aber ihr verschenkt viel Geld.' : 'So geht weniger zurück, als das Plakat verspricht.';
    const wahl = `Für zwei Treffer gibt es bei dir ${eur(w.w)}. Im Schnitt gehen damit ${pct(w.quote)} der Einsätze zurück, versprochen sind mindestens ${Q}. ${weg ? 'Zum kleinen Preis führen zwei Wege: erst Treffer, dann Niete oder umgekehrt. Du hast wohl nur einen gezählt.' : ''}`.trim();
    const satz = `In ${n2} Spielen gab es ${ein}-mal den kleinen und ${zw}-mal den großen Preis, zusammen ${eur(ist)}. Im Schnitt wären es ${eur(n2 * w.E)}. ${glueck(ist, n2 * w.E, sd)} ${w.stimmt ? 'Die Trikots bezahlt Frau Brandt.' : 'Die Trikots bezahlt Frau Brandt so nicht.'}`;
    const L = [...new Set([glatt(a2 - ST), a2, b, w.w])].filter(v => v > a).sort((u, v) => u - v);
    const zeilen = L.map(v => { const E = E2(s, v); return [eur(v) + (v === b && v !== w.w && v !== a2 ? ' (wie vorher)' : ''), eur(E, 2), pct(E / e), v < a2 ? 'zu wenig zurück' : v === a2 ? 'genau richtig' : 'mehr als nötig', v === w.w ? 'deine' : v === a2 ? 'sgut' : '']; });
    const br = (o, u) => `\\frac{${o}}{${u}}`, kurz = Math.abs(roh - a2) < 1e-7;
    return { kopf, wahl, satz, titel: `Welcher Preis reicht? Versprochen: ${Q}`, spalten: ['Zwei Treffer', 'pro Spiel', 'zurück', ''], zeilen, rechnung: `Ein Treffer: $${br(g, N)}\\cdot ${br(N2 - g2, N2)}+${br(N - g, N)}\\cdot ${br(g2, N2)}${gleich(P.eins, 4)}$, zwei Treffer: $${br(g, N)}\\cdot ${br(g2, N2)}${gleich(P.beide, 4)}$. Aus $${tz(a)}\\cdot ${tz(P.eins, 4)}+w\\cdot ${tz(P.beide, 4)}=${tz(q * e)}$ folgt $w${gleich(roh)}$${kurz ? '.' : `, aufgerundet ${eur(a2)}.`}` };
  }

  return { LEUTE, FAELLE, RAEDER, ST, ziehe, partie, vormittag, nachmittag, fragen, rueckmeldung, werte1, werte2, bericht1, bericht2, treffer };
})();
if (typeof module !== 'undefined') module.exports = Plakat;
