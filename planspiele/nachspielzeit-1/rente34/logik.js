'use strict';
/* Rente mit 34, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js, ../../nachspielzeit-gemeinsam/klienten.js und renten.js.
   Rente (Barwert): K Erspartes. N Jahre soll es reichen, dazu gehört r1. Gewünscht und vereinbart wird mehr, W im Jahr, das reicht t Jahre (Entscheidung 1).
   Dann das Werbegeld (Endwert): Die Firma bietet M Zahlungen zu A, alles gespart sind das am Ende V. Der Traum kostet Z, mehr als V, dazu gehört rn im Jahr (Entscheidung 2). G: Kontostand nach k Jahren, Gn ein Jahr später.
   vor (Rente) und vorW (Werbung): gezahlt wird zu Neujahr (vorschüssig, zum ersten Mal heute), sonst zu Silvester. Alle haben ALTER, heute ist Neujahr. */
const Rente34 = (() => {
  const { NB, zufall, zahl, eur, tz, GROSS } = Kern, { ABPFIFF, jahre, jahren, pz, fak, qt, kurz } = Klienten, Re = Renten, { stufe, fern, cent, rund, endwert, barwert, reicht, wann, art, T, EINS, nahe, d0 } = Re;
  const LEUTE = { beraterin: 'Beraterin', bank: 'Bankberater', mila: 'Mila', rudi: 'Rudi', henk: 'Henk', ralle: 'Onkel Ralle', praktikantin: 'Praktikantin' }, ALTER = 34;
  const TEXT = { mila: ['Turnerin · Erspartes rund 150 000 €', 'Der letzte Abgang ist gestanden. Jetzt soll das Ersparte jedes Jahr etwas zum Leben dazugeben.'], rudi: ['Schlagersänger · Erspartes rund 550 000 €', 'Der ewige Sommer ist vorbei. Das Ersparte soll noch viele Winter reichen.'], henk: ['Torwart · Erspartes rund 2 000 000 €', 'Hält jetzt nur noch die Fernbedienung. Und hoffentlich sein Geld zusammen.'] };
  const KLIENTEN = ABPFIFF.map(k => ({ ...k, unter: TEXT[k.key][0].replace(/ (?=\d{3}|€)/g, NB), text: TEXT[k.key][1] }));
  /* worauf das Werbegeld gespart wird: „ein Boot“, „das Boot“ */
  const TRAUM = { mila: ['eine Weltreise', 'die Weltreise'], rudi: ['ein Wohnmobil', 'das Wohnmobil'], henk: ['ein Boot', 'das Boot'] }, gross = t => t[0].toUpperCase() + t.slice(1);
  const FAELLE = { rente: ['neujahr', 'silvester'], werbung: ['neujahr', 'silvester'] };
  /* K in Tausend als [von, bis, Schritt]; w, a, z: Schritte für Wunsch, Werbegeld und Traum */
  const ZAHLEN = { mila: { K: [120, 190, 5], w: 500, a: 100, z: 500 }, rudi: { K: [450, 700, 10], w: 1000, a: 500, z: 1000 }, henk: { K: [1500, 2600, 50], w: 5000, a: 1000, z: 5000 } };

  /* Gezogen wird, bis jeder naheliegende Fehler außerhalb der Wertung liegt (README.md, „Zahlen“) */
  function ziehe(key, rente, werbung, seed) {
    const wer = KLIENTEN.find(k => k.key === key), Z = ZAHLEN[key], z = zufall(seed), vor = rente === 'neujahr', vorW = werbung === 'neujahr'; let zuwachs;
    for (let i = 0; i < 200000; i++) {
      if (i % 4000 === 0) zuwachs = (vorW ? z.aus(109, 128) : z.aus(107, 122)) / 100;   /* Endwert gemessen an den Einzahlungen: breit gestreut gegen Schätzen */
      const p = z.aus(8, 18) / 4, q = fak(p), M = z.aus(5, 11), V1 = endwert(q, M, vorW); if (Math.abs(V1 / M - zuwachs) > .012) continue;
      const K = 1000 * z.aus(...Z.K), N = z.aus(31, 43), r1 = K / barwert(q, N, vor), W = rund(r1 * z.aus(112, 175) / 100, Z.w), t = reicht(K, W, q, vor); if (!(t > 11 && t < N - 6) || Math.abs(t - Math.round(t)) < .12) continue;
      if (![K / W, N, Re.dauert(K, W, q, vor), Math.log(K / W) / Math.log(q)].every(v => fern(v, t)) || Math.abs(reicht(K, W, q, !vor) - t) < .08 || ![K / N, W, K * (q - 1), K / endwert(q, N, vor)].every(v => fern(v, r1))) continue;
      const A = rund(W * z.aus(12, 30) / 100, Z.a), V = A * V1, P = rund(V * z.aus(112, 150) / 100, Z.z), rn = P / V1, k = z.aus(2, M - 2), G = cent(A * endwert(q, k, vorW));
      if (A < 5 * Z.a || ![M * A, V / q ** M, A * q ** M, P].every(v => fern(v, V)) || ![P / M, A, P / barwert(q, M, vorW), P / q ** M].every(v => fern(v, rn))) continue;
      return { wer, traum: TRAUM[key], rente, werbung, vor, vorW, seed, K, W, p, q, t, N, r1, M, A, V, Z: P, rn, k, G, Gn: vorW ? (G + A) * q : G * q + A, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, rente, werbung, seed]);
  }

  /* Die sieben Fragen: vier zur Rente, drei zum Werbegeld */
  function fragen(s) {
    const { wer, vor, vorW, K, W, p, q, N, r1, M, A, V, Z, k, G, Gn, traum, wahl } = s, L = [], ich = wer.key, Q = qt(p), i = p / 100, neu = o => L.push(Re.frage(o)), eins = EINS;
    /* 0: leichter Einstieg */
    [() => neu({ id: 'monat', wer: ich, frage: `Ich hätte gern jedes Jahr ${eur(W)}. Klingt nach viel! Wie viel ist das im Monat?`, soll: W / 12, bekannt: [[W * 12, 'der Betrag für zwölf Jahre'], [W / 10, 'ein Zehntel davon'], [W / 52, 'der Betrag für eine Woche']],
        tipp: `Ein Jahr hat zwölf Monate.`, weg: `$${T(W)}:12${Number.isInteger(W / 12) ? '=' : '\\approx '}${T(cent(W / 12))}$`, merke: `Der Wunsch sind ${eur(cent(W / 12))} im Monat` }),
     () => neu({ id: 'nurzinsen', wer: ich, frage: `Kann ich vielleicht von den Zinsen leben? Wie viel Zinsen gibt es im ersten Jahr, wenn ich nichts vom Konto nehme?`, soll: K * i, bekannt: [[K * q, 'das Guthaben mit Zinsen'], [W * i, 'nur die Zinsen auf den Wunsch'], [K * p, 'hundertmal so viel'], [K * i * 10, 'zehnmal so viel']],
        tipp: `Gesucht sind ${pz(p)} vom Ersparten.`, weg: `$${T(K)}\\cdot ${T(i)}=${T(cent(K * i))}$`, merke: `Alles liegen lassen bringt im ersten Jahr ${eur(cent(K * i))} Zinsen` })][wahl[0]]();
    /* 1: das erste Jahr */
    const Z1 = vor ? (K - W) * i : K * i, E1 = vor ? (K - W) * q : K * q - W;
    [() => neu({ id: 'zinsen1', wer: 'bank', frage: `So läuft das bei uns: ${wer.name} zahlt sich ${wann(vor)} ${eur(W)} aus, und zu Silvester gibt es Zinsen. Wie viele Euro Zinsen sind das im ersten Jahr?`, soll: Z1, bekannt: [[vor ? K * i : (K - W) * i, 'der Betrag, wenn zum anderen Zeitpunkt im Jahr ausgezahlt wird'], [W * i, 'nur die Zinsen auf die Auszahlung'], [K * q, 'das Guthaben mit Zinsen'], [E1, 'der Kontostand am Ende des Jahres']],
        tipp: vor ? `Die erste Auszahlung ist schon heute, zu Neujahr. Dieses Geld bringt keine Zinsen mehr.` : `Ausgezahlt wird erst zu Silvester. Bis dahin liegt das ganze Ersparte auf dem Konto.`, weg: vor ? `$(${T(K)}-${T(W)})\\cdot ${T(i)}=${T(cent(Z1))}$` : `$${T(K)}\\cdot ${T(i)}=${T(cent(Z1))}$`, merke: `Im ersten Jahr gibt es ${eur(cent(Z1))} Zinsen` }),
     () => neu({ id: 'stand1', wer: 'bank', frage: `So läuft das bei uns: ${wer.name} zahlt sich ${wann(vor)} ${eur(W)} aus, und zu Silvester gibt es Zinsen. Wie viel ist am Ende des ersten Jahres auf dem Konto?`, soll: E1, bekannt: [[vor ? K * q - W : (K - W) * q, 'der Betrag, wenn zum anderen Zeitpunkt im Jahr ausgezahlt wird'], [K * q, 'der Betrag ohne die Auszahlung'], [K - W, 'der Betrag ohne die Zinsen'], [Z1, 'nur der Betrag der Zinsen']],
        tipp: vor ? `Zuerst wird zu Neujahr ausgezahlt. Auf den Rest gibt es ein Jahr Zinsen.` : `Zuerst gibt es ein Jahr Zinsen auf alles. Ausgezahlt wird erst danach, zu Silvester.`, weg: vor ? `$(${T(K)}-${T(W)})\\cdot ${Q}=${T(cent(E1))}$` : `$${T(K)}\\cdot ${Q}-${T(W)}=${T(cent(E1))}$`, merke: `Nach einem Jahr sind noch ${eur(cent(E1))} da` })][wahl[0] ? 1 : wahl[1]]();   /* nach „nurzinsen“ nicht noch einmal nur die Zinsen */
    /* 2: groß, Barwertformel nach der Rente */
    neu({ id: 'rente', wert: GROSS, wer: ich, frage: `Das Geld soll ${jahre(N)} reichen, dann bin ich ${ALTER + N}. Wie viel kann ich mir dafür jedes Jahr ${wann(vor)} höchstens auszahlen?`, soll: r1, bekannt: [[K / N, 'der Betrag ganz ohne Zinsen'], [K / barwert(q, N, !vor), 'der Betrag, wenn zum anderen Zeitpunkt im Jahr ausgezahlt wird'], [K / endwert(q, N, vor), 'der Betrag mit der Endwertformel'], [K * i, 'nur der Betrag der Zinsen'], [W, 'der Wunsch']],
      tipp: `Das Ersparte ist der Rentenbarwert: Es ist heute da. Gesucht ist die Zahlung $r$, ausgezahlt wird ${art(vor)}.`, weg: `$${Re.barRateT(p, K, N, vor)}\\approx ${T(cent(r1))}$`, merke: `Damit das Geld ${jahre(N)} reicht, gehen höchstens ${eur(cent(r1))} im Jahr` });
    /* 3: leicht */
    const wenig = `Ups. Das ist ja weniger als die ${eur(W)} aus dem Wunsch.`;
    [() => neu({ id: 'weniger', wer: 'praktikantin', frage: `${wenig} Wie viel fehlt da im Jahr?`, soll: W - r1, bekannt: [[r1, 'die Rente, die geht'], [(W - r1) / 12, 'der Betrag für einen Monat'], [N * (W - r1), 'der Betrag für alle Jahre'], [W + r1, 'die Summe der beiden Beträge']],
        tipp: `Welche Rente geht, steht im Notizblock. Vergleiche mit dem Wunsch.`, weg: `$${T(W)}-${T(cent(r1))}=${T(cent(W - cent(r1)))}$`, merke: `Zum Wunsch fehlen ${eur(cent(W - cent(r1)))} im Jahr` }),
     () => neu({ id: 'anteil', einheit: '%', tol: .06, hinweis: 'Auf eine Nachkommastelle gerundet genügt.', wer: 'praktikantin', frage: `${wenig} Wie viel Prozent vom Wunsch sind das nur?`, soll: 100 * r1 / W, bekannt: [[100 * W / r1, 'der Wunsch gemessen an der Rente, nicht umgekehrt'], [100 - 100 * r1 / W, 'der Anteil, der zum Wunsch fehlt'], [r1 / W, 'der Anteil als Dezimalzahl, nicht in Prozent']],
        tipp: `Welche Rente geht, steht im Notizblock. Der Wunsch sind 100${NB}%.`, weg: `$\\frac{${T(cent(r1))}}{${T(W)}}\\cdot 100\\approx ${tz(100 * r1 / W, 2)}$`, merke: `Das sind ${zahl(100 * r1 / W, 1)}${NB}% vom Wunsch` })][wahl[3]]();

    /* ---------- das Werbegeld wird gespart ---------- */
    const v2 = o => neu({ zwei: true, ...o }), [, das] = traum;
    /* 4: leicht, ein Jahr auf dem neuen Konto */
    const ZJ = vorW ? (G + A) * i : G * i;
    [() => v2({ id: 'naechstes', wer: 'bank', frage: `So wächst das neue Konto: Am Ende von Jahr ${k} sind ${eur(G)} da, ${wann(vorW)} kommt wieder Werbegeld dazu. Wie viel ist es am Ende von Jahr ${k + 1}?`, soll: Gn, bekannt: [[G * q, 'der Betrag ohne die neue Zahlung'], [G + A, 'der Betrag ohne die Zinsen'], [vorW ? G * q + A : (G + A) * q, 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird']],
        tipp: vorW ? `Zuerst kommt zu Neujahr die neue Zahlung dazu. Dann gibt es auf alles ein Jahr Zinsen.` : `Zuerst gibt es ein Jahr Zinsen auf das Guthaben. Die neue Zahlung kommt erst zu Silvester dazu.`, weg: vorW ? `$(${T(G)}+${T(A)})\\cdot ${Q}\\approx ${T(cent(Gn))}$` : `$${T(G)}\\cdot ${Q}+${T(A)}\\approx ${T(cent(Gn))}$`, merke: `Nach Jahr ${k + 1} sind ${eur(cent(Gn))} auf dem Konto` }),
     () => v2({ id: 'jahreszinsen', wer: 'bank', frage: `So wächst das neue Konto: Am Ende von Jahr ${k} sind ${eur(G)} da, ${wann(vorW)} kommt wieder Werbegeld dazu. Wie viele Euro Zinsen gibt es in Jahr ${k + 1}?`, soll: ZJ, bekannt: [[vorW ? G * i : (G + A) * i, 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [Gn, 'das ganze Guthaben am Ende dieses Jahres'], [A * i, 'nur die Zinsen auf die neue Zahlung'], [G * q, 'das Guthaben mit Zinsen']],
        tipp: vorW ? `Die neue Zahlung kommt schon zu Neujahr. Auch sie bringt das ganze Jahr Zinsen.` : `Die neue Zahlung kommt erst zu Silvester. In diesem Jahr bringt sie noch keine Zinsen.`, weg: vorW ? `$(${T(G)}+${T(A)})\\cdot ${T(i)}\\approx ${T(cent(ZJ))}$` : `$${T(G)}\\cdot ${T(i)}\\approx ${T(cent(ZJ))}$`, merke: `In Jahr ${k + 1} gibt es ${eur(cent(ZJ))} Zinsen` })][wahl[4]]();
    /* 5: groß, Endwert */
    v2({ id: 'endwert', wert: GROSS, wer: ich, frage: `Und nach ${jahren(M)} ist der Vertrag zu Ende. Wie viel habe ich dann auf dem neuen Konto?`, soll: V, bekannt: [[M * A, 'die Summe der Zahlungen ohne Zinsen'], [A * endwert(q, M, !vorW), 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [A * barwert(q, M, vorW), 'der Barwert, also der Wert von heute'], [A * q ** M, 'der Wert einer einzigen Zahlung'], [M * A * q ** M, 'der Betrag, wenn alles schon heute eingezahlt wird']],
      tipp: `Diesmal wird gespart, gesucht ist der Betrag am Ende. Gezahlt wird ${art(vorW)}.`, weg: `$${Re.endT(p, A, M, vorW)}\\approx ${T(cent(V))}$`, merke: `Mit dem Angebot sind nach ${jahren(M)} ${eur(cent(V))} da` });
    /* 6: leicht */
    [() => v2({ id: 'fehlt', wer: 'praktikantin', frage: `Oh. ${gross(das)} kostet doch ${eur(Z)}. Wie viel fehlt dann noch?`, soll: Z - V, bekannt: [[V, 'der Betrag, der am Ende da ist'], [Z - M * A, 'der Betrag, der ohne Zinsen fehlt'], [Z + V, 'die Summe der beiden Beträge']],
        tipp: `Wie viel am Ende da ist, steht im Notizblock. Vergleiche mit dem Preis.`, weg: `$${T(Z)}-${T(cent(V))}=${T(cent(Z - cent(V)))}$`, merke: `Für ${das} fehlen noch ${eur(cent(Z - cent(V)))}` }),
     () => v2({ id: 'zinsanteil', wer: 'praktikantin', frage: `Oh. So viel hat die Firma doch gar nicht eingezahlt. Wie viel davon sind Zinsen?`, soll: V - M * A, bekannt: [[M * A, 'der Betrag, den die Firma einzahlt'], [V, 'das ganze Guthaben'], [A * i, 'nur die Zinsen auf eine Zahlung in einem Jahr'], [Z - V, 'der Betrag, der zum Preis fehlt']],
        tipp: `Was am Ende da ist, steht im Notizblock. Vergleiche mit allen Zahlungen der Firma.`, weg: `$${T(cent(V))}-${M}\\cdot ${T(A)}=${T(cent(cent(V) - M * A))}$`, merke: `Davon sind ${eur(cent(cent(V) - M * A))} Zinsen` })][wahl[6]]();
    return L;
  }

  /* ---------- Berichte ---------- */
  /* Entscheidung 1: wie lange der Wunsch bezahlt wird. Eine Nachkommastelle genügt */
  const stufeZeit = (v, t) => Math.abs(v - t) <= .051 ? 'gut' : stufe(v, t) === 'daneben' ? 'daneben' : 'brauchbar', nah = (x, w) => Math.abs(x - w) <= .06, ja = v => kurz(v, 1) === '1' ? '1' + NB + 'Jahr' : kurz(v, 1) + NB + 'Jahre';
  const jahreBild = (s, x) => Math.ceil(Math.max(s.t, Math.min(x, s.t + 8)));
  const werteDauer = (s, x) => { const n = jahreBild(s, x); return { x, stufe: stufeZeit(x, s.t), d: x - s.t, n, konto: Re.konto(s.K, s.W, s.q, n, s.vor), zeit: s.t }; };
  function berichtDauer(s, e) {
    const { wer, K, W, N, q, p, vor, t } = s, { x } = e, gut = e.stufe === 'gut', wn = wer.name, alt = Math.floor(ALTER + t);
    const kopf = gut ? 'Auf den Punkt genau.' : e.stufe === 'brauchbar' ? 'Fast genau.' : e.d > 0 ? 'So lange reicht es nicht.' : 'Es reicht viel länger.';
    const grund = gut ? '' : nah(x, K / W) ? 'Das war Onkel Ralles Vorschlag. Er hat die Zinsen vergessen.' : nah(x, reicht(K, W, q, !vor)) ? `Das passt, wenn jedes Jahr ${wann(!vor)} ausgezahlt wird. Hier ist es aber ${wann(vor)}.` : nah(x, Re.dauert(K, W, q, vor)) ? 'So lange dauert es, bis man so viel angespart hat (Endwert). Das Geld ist aber schon heute da.' : nah(x, N) ? 'So lange reicht es nur mit der kleineren Rente.' : nah(x, ALTER + t) ? 'Das ist das Alter. Gefragt war die Zeit ab heute.' : e.d > 0 ? 'Jedes Jahr geht mehr ab, als an Zinsen dazukommt.' : 'Die Zinsen strecken das Geld.';
    const satz = `Mit ${alt} ist das Konto leer. Aus ${d0(K)} sind dann ${d0(e.konto.aus[e.n])} geworden, der Rest kam von den Zinsen. Danach heißt es für ${wn}: wieder arbeiten.`;
    /* Wer auf eine Nachkommastelle gerundet hat, steht in derselben Zeile wie der genaue Wert */
    const genau = [t, K / W, N].find(w => zahl(w, 1) === zahl(x, 1)) ?? x, Z = [[genau, 'deine Antwort'], [t, 'Konto leer'], [K / W, 'Onkel Ralle'], [N, 'mit der kleineren Rente']].reduce((L, [v, n]) => { const g = L.find(o => Math.abs(o.v - v) < .006); if (g) g.t.push(n); else L.push({ v, t: [n] }); return L; }, []).sort((a, b) => a.v - b.v);
    const zeilen = Z.map(({ v, t: n }) => [n.join(', '), ja(v), zahl(Math.floor(ALTER + v), 0), n.includes('deine Antwort') ? 'deine' : n.includes('Konto leer') ? 'sgut' : '']);
    return { kopf, wahl: `Du sagst ${ja(x)}. ${grund}`, satz, titel: `Wie lange gibt es ${eur(W)} im Jahr?`, spalten: ['', 'Zeit', 'Alter dann'], zeilen, rechnung: `Rentenbarwert, ${vor ? 'vorschüssig' : 'nachschüssig'}, nach $n$ umgestellt:<span class="rweg">${Re.barZeit(p, K, W, vor, t).replace('. $n', '<br>$n')}</span>` };
  }

  /* Entscheidung 2: welche Zahlung im Jahr die Firma leisten muss */
  const werteForderung = (s, x) => ({ x, stufe: stufe(x, s.rn), d: x - s.rn, am: x * endwert(s.q, s.M, s.vorW) });
  function berichtForderung(s, e) {
    const { wer, traum: [, das], M, q, p, vorW, A, V, Z, rn } = s, { x, am } = e, gut = e.stufe === 'gut', wn = wer.name, f = V / A, genau = v => Math.abs(v - Z) < Math.max(1, 1e-5 * Z);
    const kopf = gut ? 'Punktlandung!' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu viel verlangt.' : 'Etwas zu wenig verlangt.') : e.d > 0 ? 'Viel zu viel verlangt.' : 'Viel zu wenig verlangt.';
    const grund = gut ? 'Die Firma schlägt ein.' : nahe(x, Z / M) ? 'Das war Onkel Ralles Vorschlag. Er hat die Zinsen vergessen.' : nahe(x, Z / endwert(q, M, !vorW)) ? `Das passt, wenn die Firma ${wann(!vorW)} zahlt. Sie zahlt aber ${wann(vorW)}.` : nahe(x, Z / barwert(q, M, vorW)) ? 'Das kommt heraus, wenn der Preis schon heute bezahlt wird (Barwert). Das Geld soll aber erst am Ende da sein.' : nahe(x, A) ? 'Das ist nur das alte Angebot.' : nahe(x, A + (Z - V) / M) ? 'Auch auf die zusätzlichen Zahlungen gibt es Zinsen.' : e.d > 0 ? 'So viel ist gar nicht nötig, die Firma schluckt.' : `Damit kommt nicht genug zusammen.`;
    const satz = `Am Ende von Jahr ${M} sind ${d0(am)} auf dem Konto. ${genau(am) ? `${gross(das)} ist damit genau bezahlt.` : am > Z ? `${gross(das)} ist bezahlt, und ${d0(am - Z)} bleiben übrig.` : `Für ${das} fehlen ${d0(Z - am)}.`}`;
    const zeilen = Re.tabelle([[x, 'deine Forderung'], [rn, 'passende Zahlung'], [Z / M, 'Onkel Ralle'], [A, 'altes Angebot']], v => genau(v * f) ? 'genau' : Re.pm(v * f - Z), 'deine Forderung', 'passende Zahlung');
    return { kopf, wahl: `Du forderst ${eur(x)} im Jahr. ${grund}`, satz, titel: `Was bezahlt ${das}?`, spalten: ['', 'jedes Jahr', 'am Preis vorbei'], zeilen, rechnung: `Rentenendwert, ${vorW ? 'vorschüssig' : 'nachschüssig'}, nach $r$ umgestellt:<span class="rweg">$${Re.endRateT(p, Z, M, vorW)}\\approx ${T(cent(rn))}$ €</span>` };
  }

  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.rente, f.werbung, seed); }
  return { LEUTE, FAELLE, KLIENTEN, ZAHLEN, ALTER, wann, gross, ziehe, partie, fragen, rueckmeldung: Re.rueckmeldung, stufe, cent, stufeZeit, werteDauer, berichtDauer, werteForderung, berichtForderung };
})();
if (typeof module !== 'undefined') module.exports = Rente34;
