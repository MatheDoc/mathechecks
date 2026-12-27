'use strict';
/* Die krumme Naht, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../deadstock-gemeinsam/ware.js.
   Bezeichnungen: F Fälschung, K krumme Naht, Ü Übergröße, S Ersatzsenkel fehlen. f = P(F), k = P(K), q = P_F(K), u = P(Ü), e = P_F̄(Ü), se = P(S). Alle Anzahlen gehen auf, damit Rechnung und Lauf dieselben Zahlen zeigen. */
const Naht = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { PRUEFZENTRUM, paare, faelsch, dz } = Ware;
  const LEUTE = { buch: 'Buchhalter', verkauf: 'Verkäuferin', fremder: 'Unbekannter Anrufer', labor: 'Laborchefin', anwalt: 'Anwältin', sammlerin: 'Sammlerin', lager: 'Lagerchefin', liga: 'Trainer der Basketball-Liga', nord: 'Chef vom Großhandel Nord' };
  /* liste: Die krumme Naht hängt mit Fälschungen zusammen oder nicht (dann ist die Liste 0 € wert); groesse: Fälschungen haben öfter Übergröße oder gleich oft (dann stimmt der Rat des Großhändlers) */
  const FAELLE = { liste: ['nuetzlich', 'wertlos'], groesse: ['mehr', 'gleich'] };
  /* N: erste Lieferung, c: Labor je Paar, S: Schaden je verkaufter Fälschung, M: Paare für die Liga */
  const ZAHLEN = {
    mondfahrer: { N: [1000, 2000], c: [14, 15, 16, 18, 20, 24], S: [220, 240, 250, 260, 280], M: [2000, 3000, 4000] },
    goldrausch: { N: [400, 500, 600], c: [40, 45, 50, 60, 70], S: [640, 660, 700, 750, 800], M: [1000, 1500, 2000] },
    nullserie: { N: [200, 300, 400, 500], c: [120, 140, 150, 160, 180, 200], S: [2100, 2200, 2400, 2500], M: [600, 800, 1000] },
  };
  const ANTEILE = { f: [.05, .06, .08, .1, .12, .15], k: [.15, .2, .25, .3], q: [.6, .7, .75, .8, .85, .9], u: [.1, .12, .15, .2], e: [.04, .05, .06, .08, .1, .12, .15], se: [.2, .25, .3, .35, .4] };
  const SEHR = .02, NOCH = .1;   /* sehr gut und brauchbar: höchstens so weit neben der Lösung, als Anteil */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + 1e-6 ? 'gut' : d <= NOCH * soll + 1e-6 ? 'brauchbar' : 'daneben'; };
  const ganz = x => Math.abs(x - Math.round(x)) < 1e-7, gleich = (a, b) => Math.abs(a - b) < 1e-9, fern = (v, soll) => Math.abs(v - soll) > 1.2 * NOCH * soll + 1e-9;
  /* Prozent mit so vielen Nachkommastellen, wie die Angabe hat, höchstens zwei */
  const pz = (p, n) => zahl(100 * p, n != null ? n : ganz(100 * p) ? 0 : ganz(1000 * p) ? 1 : 2) + NB + '%', pz1 = p => pz(p, ganz(100 * p) ? 0 : 1), echte = n => n === 1 ? `1${NB}echtes Paar` : `${zahl(n)}${NB}echte Paare`;

  /* Gezogen wird, bis alle Bedingungen halten (README.md, „Zahlen“): Anzahlen gehen auf, jeder naheliegende Fehler liegt außerhalb der Wertung. */
  function ziehe(key, liste, groesse, seed) {
    const paar = PRUEFZENTRUM.find(p => p.key === key), Z = ZAHLEN[key], A = ANTEILE, z = zufall(seed), nutzt = liste === 'nuetzlich', mehr = groesse === 'mehr';
    for (let i = 0; i < 400000; i++) {
      const N = z.einer(Z.N), c = z.einer(Z.c), S = z.einer(Z.S), f = z.einer(A.f), k = z.einer(A.k), q = nutzt ? z.einer(A.q) : k;
      if (gleich(f, k) || ![N * f, N * k, N * f * q, N * k * f].every(ganz)) continue;
      const falsch = Math.round(N * f), drauf = Math.round(N * k), treffer = Math.round(falsch * q), fehl = drauf - treffer, durch = falsch - treffer, rest = N - drauf, blind = Math.round(N * k * f);
      if (treffer < 2 || durch < 2 || fehl < 1) continue;
      const alle = N * c, nichts = falsch * S, mit = drauf * c + durch * S, wert = alle - mit;
      if (nichts <= 1.15 * alle) continue;   /* sonst wäre auch eine ausgeloste Liste etwas wert */
      if (nutzt ? wert < .1 * alle : wert > -.1 * alle) continue;
      if (nutzt && ![rest * c, alle - durch * S, nichts - mit, treffer * S, alle, nichts, nichts - alle, mit, drauf * c, alle - drauf * c - treffer * S].every(v => fern(v, wert))) continue;
      const pEcht = fehl / (N - falsch), pKrumm = treffer / drauf;
      if (nutzt && (pEcht < .03 || Math.abs(pEcht - fehl / N) < .012 || pKrumm > .9)) continue;
      /* Teil 2: M Paare für die Liga, dieselben Anteile f, k, q */
      const M = z.einer(Z.M), u = z.einer(A.u), e = mehr ? z.einer(A.e) : u, se = z.einer(A.se);
      if (mehr && e >= u || [f, k].some(v => gleich(v, u)) || [f, k, u].some(v => gleich(v, se))) continue;
      if (![M * f, M * u, M * (1 - f) * e, M * f * se, M * (1 - f) * se, M * f * u].every(ganz)) continue;
      const mf = Math.round(M * f), mu = Math.round(M * u), ue = Math.round(M * (1 - f) * e), soll = mu - ue, rat = Math.round(M * f * u);
      if (soll < 5 || soll >= .8 * mf) continue;
      if (![mf, mf / 2, ue, mu, mu / 2, ...(mehr ? [rat, M * f * e] : [])].every(v => fern(v, soll) && Math.abs(v - soll) >= 3 - 1e-9)) continue;
      return { paar, liste, groesse, seed, N, c, S, f, k, q, falsch, drauf, treffer, fehl, durch, rest, blind, alle, nichts, mit, wert: nutzt ? wert : 0, vorschlag: rest * c, pEcht, pKrumm,
        M, u, e, se, mf, mu, ue, soll, rat, senkelF: Math.round(M * f * se), senkelE: Math.round(M * (1 - f) * se), wahl: [z.aus(0, 1), z.aus(0, 1), z.aus(0, 1)] };
    }
    throw new Error('Kein Zahlensatz: ' + [key, liste, groesse, seed]);
  }

  const mitEinheit = (v, f) => f.einheit === '%' ? zahl(v, Number.isInteger(v) ? 0 : 1) + NB + '%' : f.einheit === '€' ? eur(v) : zahl(v) + NB + (v === 1 ? 'Paar' : 'Paare');
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: mitEinheit, nah: (q, x) => q.einheit === '%' ? (Number.isInteger(x) ? .5 : .1) : q.einheit === '€' ? .6 : .01,
    knapp: (q, x) => q.einheit === '%' && Math.abs(x - q.soll) <= 1.5 ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : '' });

  /* Die neun Fragen: fünf zur ersten Lieferung, vier zur Liga. Zwischen den großen steht immer eine leichte. */
  function fragen(s) {
    const { N, c, S, f, k, q, falsch, drauf, treffer, fehl, durch, blind, M, u, e, se, mf, mu, senkelF, senkelE, wahl } = s, T = [], P = 100, echt = N - falsch, mEcht = M - mf;
    const w = (p, n) => ({ wert: P * p, name: n, e: '%' }), st = (n, t) => ({ wert: n, name: t, e: 'Paare' }), g = (n, t) => ({ wert: n, name: t, e: '€' });
    const neu = o => T.push({ wert: KLEIN, einheit: 'Paare', tol: .01, hinweis: '', ...o, bekannt: o.bekannt.filter(b => b.e === (o.einheit || 'Paare')) }), PROZ = { einheit: '%', tol: .6, hinweis: 'Auf ganze Prozent gerundet genügt.' }, EURO = { einheit: '€', tol: .5 };
    const bruch = (x, y) => `\\frac{${x}}{${y}}`, rund = x => (ganz(1e4 * x) ? '=' : '\\approx ') + dz(x, 4);

    /* 0 und 1: beide Muster, aus denen Entscheidung 1 besteht */
    neu({ id: 'alle', ...EURO, wer: 'buch', frage: 'Im Moment geht jedes Paar ins Labor. Was kostet uns das bei dieser Lieferung?', soll: s.alle, bekannt: [g(falsch * c, 'der Preis nur für die gefälschten Paare'), g(echt * c, 'der Preis nur für die echten Paare'), g(s.nichts, 'der Schaden, wenn alle Fälschungen verkauft werden')],
      tipp: 'Jedes Paar der Lieferung kostet denselben Betrag.', weg: `$${tz(N)}\\cdot ${tz(c)}=${tz(s.alle)}$`, merke: `Alle Paare ins Labor: ${eur(s.alle)}` });
    neu({ id: 'nichts', ...EURO, wer: 'verkauf', frage: 'Und wenn wir uns das Labor sparen und alles sofort verkaufen? Was kosten uns dann die Fälschungen?', soll: s.nichts, bekannt: [g(s.alle, 'der Preis des Labors für alle Paare'), g(N * S, 'der Schaden, wenn jedes Paar gefälscht wäre'), g(falsch * c, 'der Preis des Labors für die gefälschten Paare')],
      tipp: 'Bestimme zuerst, wie viele Fälschungen in der Lieferung stecken.', weg: `Gefälscht sind $${tz(N)}\\cdot ${dz(f)}=${tz(falsch)}$ Paare, der Schaden ist $${tz(falsch)}\\cdot ${tz(S)}=${tz(s.nichts)}$.`, merke: `Alles ungeprüft verkaufen: ${eur(s.nichts)} Schaden` });

    /* ---------- Die Liste ---------- */
    const zahlen = [st(falsch, 'die Zahl aller Fälschungen in der Lieferung'), st(echt, 'die Zahl aller echten Paare in der Lieferung'), st(drauf, 'die Zahl aller Paare auf der Liste'), st(treffer, 'die Zahl der Fälschungen auf der Liste'), st(fehl, 'die Zahl der echten Paare auf der Liste'), st(N, 'die ganze Lieferung'), st(drauf * q, 'der Anteil aus dem Labor, angewendet auf die ganze Liste. Er gilt aber nur für Fälschungen')];
    const weg3 = `Gefälscht sind $${tz(N)}\\cdot ${dz(f)}=${tz(falsch)}$ Paare, davon haben ${pz(q)} eine krumme Naht: $${tz(falsch)}\\cdot ${dz(q)}=${tz(treffer)}$.`;
    /* 2: leicht */
    [() => neu({ id: 'drauf', wer: 'labor', frage: 'Ich gehe nach den Fälschungen, die wir früher aufgeschnitten haben. Wie viele Fälschungen stehen dann wohl auf seiner Liste?', soll: treffer, bekannt: zahlen,
        tipp: 'Gesucht sind Paare, die gefälscht sind und eine krumme Naht haben. Der Anteil aus dem Labor gilt nur für die Fälschungen.', weg: weg3, merke: `Auf der Liste: wohl ${faelsch(treffer)}` }),
     () => neu({ id: 'echtdrauf', wer: 'anwalt', frage: 'Auf der Liste stehen auch echte Paare. Wie viele sind es wohl?', soll: fehl, bekannt: zahlen,
        tipp: 'Bestimme zuerst die Paare, die gefälscht sind und eine krumme Naht haben. Der Anteil aus dem Labor gilt nur für die Fälschungen. Alles andere auf der Liste ist echt.', weg: `${weg3} Echt sind die übrigen: $${tz(drauf)}-${tz(treffer)}=${tz(fehl)}$.`, merke: `Auf der Liste: wohl ${echte(fehl)}` })][wahl[0]]();
    /* 3: groß, bedingt mit den echten Paaren als Ganzem */
    neu({ id: 'sammlerin', ...PROZ, wert: GROSS, wer: 'sammlerin', frage: 'Mein Paar ist nachweislich echt, und trotzdem ist die Naht krumm! Bei wie viel Prozent der echten Paare kommt das vor?', soll: P * s.pEcht,
      bekannt: [w(fehl / N, 'der Anteil der echten Paare mit krummer Naht an allen Paaren'), w(fehl / drauf, 'der Anteil der echten Paare an der Liste'), w(q, 'der Anteil bei den Fälschungen'), w(k, 'der Anteil bei allen Paaren zusammen'), w(1 - f, 'der Anteil der echten Paare an der Lieferung'), w(1 - q, 'der Anteil der Fälschungen ohne krumme Naht')],
      tipp: 'Gesucht ist $P_{\\overline{F}}(K)$. Das Ganze sind nur die echten Paare. Trage die Anzahlen in die Vier-Felder-Tafel ein.', weg: `Gefälscht und krumm: $${tz(N)}\\cdot ${dz(f)}\\cdot ${dz(q)}=${tz(treffer)}$. Echt und krumm: $${tz(drauf)}-${tz(treffer)}=${tz(fehl)}$. Echt insgesamt: $${tz(N)}-${tz(falsch)}=${tz(echt)}$. $P_{\\overline{F}}(K)=${bruch(tz(fehl), tz(echt))}${rund(s.pEcht)}$, also ${pz1(s.pEcht)}`, merke: `Krumme Naht bei ${pz1(s.pEcht)} der echten Paare` });
    /* 4: leicht, Unabhängigkeit in Alltagssprache */
    neu({ id: 'blind', wer: 'lager', frage: `Vielleicht hat er nie einen Schuh gesehen und die ${paare(drauf)} blind ausgelost. Wie viele Fälschungen stünden dann im Schnitt auf der Liste?`, soll: blind, bekannt: zahlen.concat(st(drauf / 2, 'die Hälfte der Liste')),
      tipp: 'Beim Auslosen sind Naht und Echtheit stochastisch unabhängig: Auf der Liste ist der Anteil der Fälschungen so groß wie in der ganzen Lieferung.', weg: `$${tz(drauf)}\\cdot ${dz(f)}=${tz(blind)}$`, merke: `Ausgeloste Liste: im Schnitt ${faelsch(blind)}` });

    /* ---------- Die Liga ---------- */
    const z2 = o => neu({ zwei: true, ...o }), liga = [st(mf, 'die Zahl aller Fälschungen'), st(mEcht, 'die Zahl aller echten Paare'), st(mu, 'die Zahl aller Paare in Übergröße'), st(M - mu, 'die Zahl aller Paare ohne Übergröße'), st(M * k, 'die Zahl aller Paare mit krummer Naht'), st(senkelF, 'die Zahl der Fälschungen ohne Ersatzsenkel'), st(mf - senkelF, 'die Zahl der Fälschungen mit Ersatzsenkeln'), st(senkelE, 'die Zahl der echten Paare ohne Ersatzsenkel'), st(mEcht - senkelE, 'die Zahl der echten Paare mit Ersatzsenkeln'), st(M * se, 'die Zahl aller Paare ohne Ersatzsenkel'), st(M * (1 - se), 'die Zahl aller Paare mit Ersatzsenkeln'), st(M, 'die ganze Lieferung')];
    const weg7 = `Der Anteil ohne Ersatzsenkel ist bei allen Paaren $${bruch(dz(f * se), dz(f))}=${dz(se)}$, bei den echten genauso.`;
    /* 5: leicht */
    [() => z2({ id: 'warten', feld: 'Personen', wer: 'liga', frage: 'Wie viele von uns müssen auf ein Ersatzpaar warten?', soll: mf, bekannt: liga,
        tipp: 'Warten muss, wem ein gefälschtes Paar zugeteilt ist.', weg: `$${tz(M)}\\cdot ${dz(f)}=${tz(mf)}$`, merke: `In der Lieferung an die Liga: ${faelsch(mf)}` }),
     () => z2({ id: 'regal', wer: 'verkauf', frage: 'Die Übergrößen kommen in ein eigenes Regal. Wie viele Paare haben keine Übergröße?', soll: M - mu, bekannt: liga,
        tipp: 'Gesucht ist das Gegenteil von Übergröße.', weg: `$${tz(M)}\\cdot (1-${dz(u)})=${tz(M - mu)}$`, merke: `Ohne Übergröße: ${paare(M - mu)}` })][wahl[1]]();
    /* 6: groß, Unabhängigkeit rückwärts */
    z2({ id: 'senkel', ...PROZ, wert: GROSS, wer: 'lager', frage: 'Ich muss Ersatzsenkel nachbestellen. Bei wie viel Prozent aller Paare fehlen sie?', soll: P * se,
      bekannt: [w(f * se, 'der Anteil der Paare, die gefälscht sind und keine Ersatzsenkel haben'), w(1 - se, 'der Anteil der Paare mit Ersatzsenkeln'), w((1 - f) * se, 'der Anteil der Paare, die echt sind und keine Ersatzsenkel haben'), w(f, 'der Anteil der Fälschungen'), w(u, 'der Anteil der Paare in Übergröße'), w(k, 'der Anteil der Paare mit krummer Naht'), w(f * (1 - se), 'der Anteil der Paare, die gefälscht sind und Ersatzsenkel haben')],
      tipp: 'Die Merkmale sind stochastisch unabhängig: Der Anteil ohne Senkel ist bei den Fälschungen derselbe wie bei allen Paaren. Am Baum ist der Pfad gegeben, gesucht ist der zweite Ast.', weg: `Von allen Paaren sind ${pz(f)} gefälscht, und ${pz(f * se)} sind gefälscht und ohne Ersatzsenkel. Der Anteil ohne Ersatzsenkel ist bei den Fälschungen also $${bruch(dz(f * se), dz(f))}=${dz(se)}$. Bei allen Paaren ist er genauso groß: ${pz(se)}`, merke: `Ersatzsenkel fehlen bei ${pz(se)} aller Paare` });
    /* 7: leicht */
    [() => z2({ id: 'sofort', wer: 'verkauf', frage: 'Wie viele Paare sind echt und haben Ersatzsenkel? Die gehen sofort raus.', soll: mEcht - senkelE, bekannt: liga,
        tipp: 'Bei echten Paaren fehlen die Senkel genauso oft wie bei allen. Multipliziere entlang des Pfades.', weg: `${weg7} $${tz(M)}\\cdot ${dz(1 - f)}\\cdot ${dz(1 - se)}=${tz(mEcht - senkelE)}$`, merke: `Echt und mit Ersatzsenkeln: ${paare(mEcht - senkelE)}` }),
     () => z2({ id: 'beilegen', wer: 'verkauf', frage: 'Wie viele Paare sind echt, aber ohne Ersatzsenkel? Denen lege ich welche bei.', soll: senkelE, bekannt: liga,
        tipp: 'Bei echten Paaren fehlen die Senkel genauso oft wie bei allen. Multipliziere entlang des Pfades.', weg: `${weg7} $${tz(M)}\\cdot ${dz(1 - f)}\\cdot ${dz(se)}=${tz(senkelE)}$`, merke: `Echt, aber ohne Ersatzsenkel: ${paare(senkelE)}` })][wahl[2]]();
    /* 8: groß, bedingt vom Merkmal zurück */
    z2({ id: 'sohle', ...PROZ, wert: GROSS, wer: 'liga', frage: 'Bei einem Paar hat sich die Sohle gelöst, und die Naht ist krumm! Wie wahrscheinlich ist es gefälscht?', soll: P * s.pKrumm,
      bekannt: [w(f * q, 'der Anteil der Paare, die gefälscht sind und eine krumme Naht haben, an allen Paaren'), w(q, 'umgekehrt der Anteil der Fälschungen, bei denen die Naht krumm ist'), w(f, 'der Anteil der Fälschungen an allen Paaren'), w(k, 'der Anteil aller Paare mit krummer Naht'), w(1 - s.pKrumm, 'die Wahrscheinlichkeit, dass das Paar echt ist'), w(s.pEcht, 'der Anteil der echten Paare, bei denen die Naht krumm ist')],
      tipp: 'Gesucht ist $P_K(F)$. Das Ganze sind nur die Paare mit krummer Naht.', weg: `Gefälscht und krumm: $${dz(f)}\\cdot ${dz(q)}=${dz(f * q)}$. $P_K(F)=${bruch(dz(f * q), dz(k))}${rund(s.pKrumm)}$, also ${pz1(s.pKrumm)}`, merke: `Von den Paaren mit krummer Naht sind ${pz1(s.pKrumm)} gefälscht` });
    return T;
  }

  /* Vier-Felder-Tafel im Fließtext des Berichts (Aussehen: index.html). zeilen: [Name, gefälscht, echt, Summe] */
  const tafel = zeilen => `<span class="vft">${[['', 'gefälscht', 'echt', 'Summe'], ...zeilen].flat().map(v => `<span>${typeof v === 'number' ? zahl(v) : v}</span>`).join('')}</span>`;
  const nahe = (v, x) => Math.abs(v - x) <= Math.max(.6, .006 * Math.abs(x));

  /* ---------- Entscheidung 1: Höchstpreis der Liste ---------- */
  const werteListe = (s, p) => ({ p, d: p - s.wert, stufe: s.wert ? stufe(p, s.wert) : p < .005 ? 'gut' : 'daneben' });
  function berichtListe(s, e) {
    const { N, c, S, drauf, durch, rest, treffer, fehl, falsch, alle, nichts, mit, wert } = s, { p } = e, nutzt = wert > 0, gut = e.stufe === 'gut';
    const kopf = !nutzt ? gut ? 'Richtig: Die Liste nützt dir nichts.' : 'Diese Liste ist nichts wert.' : gut ? 'Das ist der richtige Höchstpreis.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Fast, aber etwas zu hoch.' : 'Fast, aber etwas zu niedrig.') : e.d > 0 ? 'Zu diesem Preis zahlst du drauf.' : 'Die Liste ist mehr wert.';
    const grund = !nutzt ? gut ? 'Auf der Liste sind Fälschungen nicht häufiger als in der ganzen Lieferung.' : 'Die Paare, die nicht auf der Liste stehen, sind genauso oft gefälscht wie alle anderen. Du müsstest sie weiter prüfen, also hilft die Liste nicht.'
      : gut ? 'Verlangt der Anrufer weniger, sparst du Geld. Verlangt er mehr, prüfst du besser weiter alle Paare.'
      : p < .005 ? 'Die Liste hätte Kosten gespart.'
      : nahe(p, rest * c) ? 'Das war der Vorschlag des Anrufers. Die Fälschungen, die nicht auf der Liste stehen, sind dabei vergessen.'
      : nahe(p, alle - durch * S) ? 'Auch die Paare auf der Liste müssen ins Labor.'
      : nahe(p, nichts - mit) ? 'Du hast mit dem ungeprüften Verkauf verglichen. Ohne Liste würdest du aber alle prüfen, das ist günstiger.'
      : nahe(p, treffer * S) ? 'Die Fälschungen auf der Liste hätte das Labor auch ohne Liste gefunden.'
      : e.d > 0 ? 'Mit Liste kommst du dann teurer weg als ohne.' : 'Auch ein höherer Preis hätte sich noch gelohnt.';
    const satz = `Mit Liste gehen ${paare(drauf)} ins Labor. ${zahl(rest)} verkaufst du ungeprüft, darunter ${faelsch(durch)}. ${nutzt ? `Ohne den Preis der Liste sparst du ${eur(wert)}. Mehr darf sie nicht kosten.` : `Das kostet ${eur(mit - alle)} mehr als ohne Liste, selbst wenn sie geschenkt ist.`} Am nächsten Tag ist der Anrufer verschwunden.${tafel([['auf der Liste', treffer, fehl, drauf], ['nicht darauf', durch, rest - durch, rest], ['Summe', falsch, N - falsch, N]])}`;
    return { kopf, wahl: `${p < .005 ? 'Du gibst für die Liste kein Geld aus.' : `Du zahlst höchstens ${eur(p)} für die Liste.`} ${grund}`, satz, titel: 'Was kostet dich die Lieferung?', spalten: ['', 'Labor', 'Schaden', 'Liste', 'zusammen'],
      zeilen: [['ohne Liste', eur(alle), eur(0), '–', eur(alle), ''], ['mit Liste', eur(drauf * c), eur(durch * S), eur(p), eur(mit + p), 'deine']],
      rechnung: `Ohne Liste: $${tz(N)}\\cdot ${tz(c)}=${tz(alle)}$ €. Mit Liste, ohne ihren Preis: $${tz(drauf)}\\cdot ${tz(c)}+${tz(durch)}\\cdot ${tz(S)}=${tz(mit)}$ €. ${nutzt ? `Höchstpreis: $${tz(alle)}-${tz(mit)}=${tz(wert)}$ €.` : `Das ist mehr als ohne Liste, der Höchstpreis ist also ${eur(0)}.`}` };
  }

  /* ---------- Entscheidung 2: Ersatzpaare in Übergröße ---------- */
  const werteGroesse = (s, n) => { const t = stufe(n, s.soll); return { n, d: n - s.soll, stufe: t === 'daneben' && Math.abs(n - s.soll) <= 1 ? 'brauchbar' : t }; };
  function berichtGroesse(s, e) {
    const { M, f, u, e: ee, mf, mu, ue, soll, rat } = s, { n, d } = e, mehr = s.groesse === 'mehr', gut = e.stufe === 'gut', echt = M - mf;
    const kopf = d === 0 ? 'Alle bekommen ein passendes Paar.' : gut ? 'Bis auf wenige Paare genau richtig.' : e.stufe === 'brauchbar' ? (d > 0 ? 'Fast, aber etwas zu viel.' : 'Fast, aber etwas zu wenig.') : d > 0 ? 'Du bleibst auf Riesenschuhen sitzen.' : 'Da stehen Leute ohne Schuhe.';
    const grund = gut ? mehr ? 'Fälschungen haben öfter Übergröße als echte Paare. Der Vorschlag des Großhändlers hätte nicht gereicht.' : 'Der Großhändler hatte recht: Echte und gefälschte Paare haben gleich oft Übergröße.'
      : mehr && nahe(n, rat) ? 'Das war der Vorschlag des Großhändlers. Bei echten Paaren ist Übergröße aber seltener als insgesamt, bei Fälschungen also häufiger.'
      : mehr && nahe(n, M * f * ee) ? `Die ${pz(ee)} gelten für echte Paare, nicht für Fälschungen.`
      : nahe(n, mf) ? 'Nicht jede Fälschung hat Übergröße.'
      : nahe(n, ue) ? 'So viele echte Paare haben Übergröße. Ersatz brauchst du aber nur für die Fälschungen.'
      : nahe(n, mu) ? 'So viele Paare haben insgesamt Übergröße. Ersatz brauchst du aber nur für die Fälschungen.'
      : d > 0 ? 'So viele Fälschungen in Übergröße gibt es nicht.' : 'Es gibt mehr Fälschungen in Übergröße.';
    const satz = `Das Labor findet ${faelsch(mf)}, davon ${zahl(soll)} in Übergröße. ${d === 0 ? 'Dein Ersatz reicht genau.' : d > 0 ? `${paare(d)} ${d === 1 ? 'bleibt' : 'bleiben'} übrig.` : `Für ${zahl(-d)}${NB}${d === -1 ? 'Person' : 'Personen'} fehlt der Ersatz.`} Der Großhändler wollte ${paare(rat)} schicken.`;
    return { kopf, wahl: `Du bestellst ${paare(n)} in Übergröße. ${grund}`, satz, titel: 'Wie viele Fälschungen haben Übergröße?', spalten: ['Paare', 'gefälscht', 'echt', 'Summe'],
      zeilen: [['Übergröße', `<b class="treffer">${zahl(soll)}</b>`, zahl(ue), zahl(mu), 'deine'], ['andere Größe', zahl(mf - soll), zahl(echt - ue), zahl(M - mu), ''], ['Summe', zahl(mf), zahl(echt), zahl(M), '']],
      rechnung: `Paare in Übergröße: $${tz(M)}\\cdot ${dz(u)}=${tz(mu)}$. Davon echt: $${tz(echt)}\\cdot ${dz(ee)}=${tz(ue)}$. Die übrigen sind gefälscht: $${tz(mu)}-${tz(ue)}=${tz(soll)}$.` };
  }

  function partie(key, seed, wunsch, letzte) { const v = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, v.liste, v.groesse, seed); }
  return { LEUTE, FAELLE, SNEAKER: PRUEFZENTRUM, ZAHLEN, ziehe, partie, fragen, rueckmeldung, stufe, pz, werteListe, berichtListe, werteGroesse, berichtGroesse };
})();
if (typeof module !== 'undefined') module.exports = Naht;
