'use strict';
/* Rente mit 34, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js, ../../nachspielzeit-gemeinsam/klienten.js und renten.js.
   Rente (Barwert): K Erspartes, W Wunsch im Jahr, reicht t Jahre. N: so lange soll es reichen, dazu gehört r1; vereinbart wird R (r1 abgerundet).
   Dann das Werbegeld (Endwert): noch M Zahlungen zu A, alles gespart sind das am Ende V. Der Traum kostet Z, das ist nach tZ Jahren da, mit rn im Jahr schon nach m Jahren. G: Kontostand nach k Jahren, Gn ein Jahr später.
   vor (Rente) und vorW (Werbung): gezahlt wird zu Neujahr (vorschüssig, zum ersten Mal heute), sonst zu Silvester. Alle haben ALTER, heute ist Neujahr. */
const Rente34 = (() => {
  const { NB, zufall, zahl, eur, tz, GROSS } = Kern, { ABPFIFF, jahre, jahren, pz, fak, qt, kurz } = Klienten, Re = Renten, { stufe, fern, cent, rund, endwert, barwert, reicht, wann, art, T, EINS, nahe, d0, pm } = Re;
  const LEUTE = { beraterin: 'Beraterin', bank: 'Bankberater', mila: 'Mila', rudi: 'Rudi', henk: 'Henk', ralle: 'Onkel Ralle', praktikantin: 'Praktikantin' }, ALTER = 34;
  const TEXT = { mila: ['Turnerin · Erspartes rund 150 000 €', 'Der letzte Abgang ist gestanden. Jetzt soll das Ersparte jedes Jahr etwas zum Leben dazugeben.'], rudi: ['Schlagersänger · Erspartes rund 550 000 €', 'Der ewige Sommer ist vorbei. Das Ersparte soll noch viele Winter reichen.'], henk: ['Torwart · Erspartes rund 2 000 000 €', 'Hält jetzt nur noch die Fernbedienung. Und hoffentlich sein Geld zusammen.'] };
  const KLIENTEN = ABPFIFF.map(k => ({ ...k, unter: TEXT[k.key][0].replace(/ (?=\d{3}|€)/g, NB), text: TEXT[k.key][1] }));
  /* worauf das Werbegeld gespart wird: „ein Boot“, „das Boot“, „neben dem Boot“ */
  const TRAUM = { mila: ['eine Weltreise', 'die Weltreise', 'der Weltreise'], rudi: ['ein Wohnmobil', 'das Wohnmobil', 'dem Wohnmobil'], henk: ['ein Boot', 'das Boot', 'dem Boot'] }, gross = t => t[0].toUpperCase() + t.slice(1);
  const FAELLE = { rente: ['neujahr', 'silvester'], werbung: ['neujahr', 'silvester'] };
  /* K in Tausend als [von, bis, Schritt]; w, r, a, z: Schritte für Wunsch, Rente, Werbegeld und Traum */
  const ZAHLEN = { mila: { K: [120, 190, 5], w: 500, r: 100, a: 100, z: 500 }, rudi: { K: [450, 700, 10], w: 1000, r: 500, a: 500, z: 1000 }, henk: { K: [1500, 2600, 50], w: 5000, r: 1000, a: 1000, z: 5000 } };

  /* Gezogen wird, bis jeder naheliegende Fehler außerhalb der Wertung liegt (README.md, „Zahlen“) */
  function ziehe(key, rente, werbung, seed) {
    const wer = KLIENTEN.find(k => k.key === key), Z = ZAHLEN[key], z = zufall(seed), vor = rente === 'neujahr', vorW = werbung === 'neujahr'; let zuwachs;
    for (let i = 0; i < 200000; i++) {
      if (i % 4000 === 0) zuwachs = (vorW ? z.aus(109, 128) : z.aus(107, 122)) / 100;   /* Endwert gemessen an den Einzahlungen: breit gestreut gegen Schätzen */
      const p = z.aus(8, 18) / 4, q = fak(p), M = z.aus(5, 11), V1 = endwert(q, M, vorW); if (Math.abs(V1 / M - zuwachs) > .012) continue;
      const K = 1000 * z.aus(...Z.K), N = z.aus(31, 43), r1 = K / barwert(q, N, vor), W = rund(r1 * z.aus(125, 170) / 100, Z.w), t = reicht(K, W, q, vor); if (!(t > 12 && t < N - 8) || t - K / W < 1.5) continue;
      const R = Math.floor(r1 / Z.r + 1e-9) * Z.r, A = rund((W - R) * z.aus(35, 75) / 100, Z.a), V = A * V1, P = rund(A * endwert(q, z.aus(32, 10 * M - 7) / 10, vorW), Z.z), tZ = Re.dauert(P, A, q, vorW), m = Math.max(3, Math.floor(tZ) - 1), rn = P / endwert(q, m, vorW), k = z.aus(2, M - 2), G = cent(A * endwert(q, k, vorW));
      if (R < .98 * r1 || A < 5 * Z.a || W - R - A < 3 * Z.a || ![K / N, W, K * (q - 1), K * q ** N / N].every(v => fern(v, r1)) || ![K / endwert(q, N, vor)].every(v => fern(v, r1)) || ![M * A, V / q ** M, A * q ** M, M * A * q ** M, P].every(v => fern(v, V))) continue;
      if (tZ < 3.1 || tZ > M - .4 || Math.abs(tZ - Math.round(tZ)) < .12 || Math.abs(P / A - tZ) < .12 || Math.abs(Re.dauert(P, A, q, !vorW) - tZ) < .07 || Math.abs(rn - A) < 5) continue;
      return { wer, traum: TRAUM[key], rente, werbung, vor, vorW, seed, K, W, p, q, t, N, r1, R, M, A, V, Z: P, tZ, m, rn, k, G, Gn: vorW ? (G + A) * q : G * q + A, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, rente, werbung, seed]);
  }

  /* Die sieben Fragen: vier zur Wunschrente, drei zum Werbegeld */
  function fragen(s) {
    const { wer, vor, vorW, K, W, p, q, t, N, R, M, A, V, Z, tZ, m, rn, k, G, Gn, traum, wahl } = s, L = [], ich = wer.key, Q = qt(p), i = p / 100, neu = o => L.push(Re.frage(o)), eins = EINS;
    /* 0: leichter Einstieg */
    [() => neu({ id: 'summe', wer: ich, frage: `Ich hätte gern jedes Jahr ${eur(W)}. Wie viel wäre das in ${jahren(N)} zusammen?`, soll: N * W, bekannt: [[W, 'der Betrag für ein Jahr'], [K, 'das Ersparte'], [N * W - K, 'der Betrag, der über das Ersparte hinausgeht'], [(ALTER + N) * W, `der Betrag für ${jahre(ALTER + N)}`]],
        tipp: `Es ist jedes Jahr derselbe Betrag. Zinsen spielen hier noch keine Rolle.`, weg: `$${N}\\cdot ${T(W)}=${T(N * W)}$`, merke: `Der Wunsch kostet in ${jahren(N)} zusammen ${eur(N * W)}` }),
     () => neu({ id: 'ohnezinsen', ...eins, wer: ich, frage: `Ich hätte gern jedes Jahr ${eur(W)}. Wie viele Jahre reicht mein Erspartes, wenn es gar keine Zinsen gäbe?`, soll: K / W, bekannt: [[t, 'die Zeit mit Zinsen'], [N, 'die Zeit, die das Geld reichen soll'], [W / K, 'der umgekehrte Quotient']],
        tipp: `Überlege, wie oft der Jahresbetrag in das Ersparte passt.`, weg: `$${T(K)}:${T(W)}\\approx ${tz(K / W, 2)}$`, merke: `Ohne Zinsen reicht das Geld ${kurz(K / W, 1)}${NB}Jahre` })][wahl[0]]();
    /* 1: das erste Jahr */
    const Z1 = vor ? (K - W) * i : K * i, E1 = vor ? (K - W) * q : K * q - W;
    [() => neu({ id: 'zinsen1', wer: 'bank', frage: `Zum Glück gibt es bei uns Zinsen. Wie viel sind es im ersten Jahr, wenn ${wer.name} sich ${wann(vor)} ${eur(W)} auszahlt?`, soll: Z1, bekannt: [[vor ? K * i : (K - W) * i, 'der Betrag, wenn zum anderen Zeitpunkt im Jahr ausgezahlt wird'], [W * i, 'nur die Zinsen auf die Auszahlung'], [K * q, 'das Guthaben mit Zinsen'], [E1, 'der Kontostand am Ende des Jahres']],
        tipp: vor ? `Die erste Auszahlung ist schon heute, zu Neujahr. Dieses Geld bringt keine Zinsen mehr.` : `Ausgezahlt wird erst zu Silvester. Bis dahin liegt das ganze Ersparte auf dem Konto.`, weg: vor ? `$(${T(K)}-${T(W)})\\cdot ${T(i)}=${T(cent(Z1))}$` : `$${T(K)}\\cdot ${T(i)}=${T(cent(Z1))}$`, merke: `Im ersten Jahr gibt es ${eur(cent(Z1))} Zinsen` }),
     () => neu({ id: 'stand1', wer: 'bank', frage: `Zum Glück gibt es bei uns Zinsen. ${wer.name} zahlt sich ${wann(vor)} ${eur(W)} aus. Wie viel ist am Ende des ersten Jahres auf dem Konto?`, soll: E1, bekannt: [[vor ? K * q - W : (K - W) * q, 'der Betrag, wenn zum anderen Zeitpunkt im Jahr ausgezahlt wird'], [K * q, 'der Betrag ohne die Auszahlung'], [K - W, 'der Betrag ohne die Zinsen'], [Z1, 'nur der Betrag der Zinsen']],
        tipp: vor ? `Zuerst wird zu Neujahr ausgezahlt. Auf den Rest gibt es ein Jahr Zinsen.` : `Zuerst gibt es ein Jahr Zinsen auf alles. Ausgezahlt wird erst danach, zu Silvester.`, weg: vor ? `$(${T(K)}-${T(W)})\\cdot ${Q}=${T(cent(E1))}$` : `$${T(K)}\\cdot ${Q}-${T(W)}=${T(cent(E1))}$`, merke: `Nach einem Jahr sind noch ${eur(cent(E1))} da` })][wahl[1]]();
    /* 2: groß, Laufzeit: in jeder Partie */
    neu({ id: 'laufzeit', ...eins, wert: GROSS, wer: ich, frage: `Und wie viele Jahre reicht das Geld mit Zinsen, wenn ich mir jedes Jahr ${wann(vor)} ${eur(W)} auszahle?`, soll: t, bekannt: [[K / W, 'die Zeit ganz ohne Zinsen'], [reicht(K, W, q, !vor), 'die Zeit, wenn zum anderen Zeitpunkt im Jahr ausgezahlt wird'], [Re.dauert(K, W, q, vor), 'die Zeit, bis man so viel angespart hätte (Endwert)'], [Math.log(K / W) / Math.log(q), 'die Zeit für eine einzige Zahlung'], [N, 'die Zeit, die das Geld reichen soll']],
      tipp: `Das Ersparte ist der Rentenbarwert: Es ist heute da. Gesucht ist $n$, ausgezahlt wird ${art(vor)}. Multipliziere zuerst mit dem Nenner und klammere dann $q^n$ aus.`, weg: Re.barZeit(p, K, W, vor, t), merke: `Mit ${eur(W)} im Jahr reicht das Geld ${kurz(t, 1)}${NB}Jahre` });
    /* 3: leicht */
    [() => neu({ id: 'alter', ...eins, tol: .8, hinweis: 'Auf ein Jahr genau genügt.', wer: 'praktikantin', frage: `Ups. Wie alt ist ${wer.name} denn, wenn das Konto leer ist?`, soll: ALTER + t, bekannt: [[t, 'die Zeit, die das Geld reicht'], [ALTER + N, 'das Alter, bis zu dem es reichen soll'], [ALTER + K / W, 'das Alter ganz ohne Zinsen']],
        tipp: `${wer.name} ist heute ${ALTER}. Wie lange das Geld reicht, steht im Notizblock.`, weg: `$${ALTER}+${tz(t, 1)}=${tz(ALTER + +t.toFixed(1), 1)}$`, merke: `Mit rund ${zahl(Math.round(ALTER + t))}${NB}Jahren wäre das Konto leer` }),
     () => neu({ id: 'luecke', ...eins, wer: 'praktikantin', frage: `Ups. Das Geld soll doch ${jahre(N)} reichen. Wie viele Jahre stünde ${wer.name} ohne da?`, soll: N - t, bekannt: [[t, 'die Zeit, die das Geld reicht'], [N - K / W, 'die Zeit, die ohne Zinsen fehlt'], [N, 'die ganze Zeit']],
        tipp: `Wie lange das Geld reicht, steht im Notizblock. Vergleiche mit dem Plan.`, weg: `$${N}-${tz(t, 1)}=${tz(N - +t.toFixed(1), 1)}$`, merke: `Mit dem Wunsch fehlt das Geld für ${kurz(N - t, 1)}${NB}Jahre` })][wahl[3]]();

    /* ---------- das Werbegeld wird gespart ---------- */
    const v2 = o => neu({ zwei: true, ...o }), [, das] = traum;
    /* 4: leicht */
    [() => v2({ id: 'werbegeld', wer: ich, frage: `Wie viel zahlt mir die Firma in den ${jahren(M)} insgesamt?`, soll: M * A, bekannt: [[A, 'das Werbegeld für ein Jahr'], [M * R, 'die Rente für diese Jahre'], [M * (R + A), 'Rente und Werbegeld zusammen'], [Z, 'der Preis']],
        tipp: `Es ist jedes Jahr derselbe Betrag. Zinsen spielen hier noch keine Rolle.`, weg: `$${M}\\cdot ${T(A)}=${T(M * A)}$`, merke: `Die Firma zahlt in ${jahren(M)} zusammen ${eur(M * A)}` }),
     () => v2({ id: 'traumohne', ...eins, wer: ich, frage: `Nach wie vielen Jahren hätte ich das Geld für ${das} zusammen, wenn es gar keine Zinsen gäbe?`, soll: Z / A, bekannt: [[tZ, 'die Zeit mit Zinsen'], [M, 'die Zeit, die der Vertrag läuft'], [A / Z, 'der umgekehrte Quotient']],
        tipp: `Überlege, wie oft das Werbegeld eines Jahres in den Preis passt.`, weg: `$${T(Z)}:${T(A)}\\approx ${tz(Z / A, 2)}$`, merke: `Ohne Zinsen ist ${das} nach ${kurz(Z / A, 1)}${NB}Jahren bezahlt` })][wahl[4]]();
    /* 5: groß, Endwertformel umstellen: nach der Laufzeit oder nach der Zahlung */
    [() => v2({ id: 'wann', ...eins, wert: GROSS, wer: 'beraterin', frage: `Mit Zinsen geht es schneller! ${gross(das)} kostet ${eur(Z)}, und jedes Jahr kommen ${wann(vorW)} ${eur(A)} aufs Konto. Nach wie vielen Jahren reicht das Geld?`, soll: tZ, bekannt: [[Z / A, 'die Zeit ganz ohne Zinsen'], [Re.dauert(Z, A, q, !vorW), 'die Zeit, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [reicht(Z, A, q, vorW), 'die Zeit mit der Barwertformel'], [Math.log(Z / A) / Math.log(q), 'die Zeit für eine einzige Zahlung'], [M, 'die Zeit, die der Vertrag läuft']],
        tipp: `Diesmal wird gespart: Der Preis soll am Ende da sein, er ist der Rentenendwert. Gesucht ist $n$, gezahlt wird ${art(vorW)}.`, weg: Re.endZeit(p, Z, A, vorW, tZ), merke: `Nach ${kurz(tZ, 1)}${NB}Jahren reicht es für ${das}` }),
     () => v2({ id: 'schneller', wert: GROSS, wer: 'beraterin', frage: `${gross(das)} kostet ${eur(Z)}. ${wer.name} hätte das Geld gern schon nach ${jahren(m)} zusammen. Wie viel müsste die Firma dafür jedes Jahr ${wann(vorW)} zahlen?`, soll: rn, bekannt: [[Z / m, 'die Zahlung ganz ohne Zinsen'], [Z / endwert(q, m, !vorW), 'die Zahlung, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [Z / barwert(q, m, vorW), 'die Zahlung mit der Barwertformel'], [Z / endwert(q, M, vorW), 'die Zahlung für die ganze Laufzeit des Vertrags'], [A, 'das Werbegeld, das vereinbart ist'], [Z / q ** m, 'der Betrag, wenn alles heute auf einmal eingezahlt wird']],
        tipp: `Diesmal wird gespart: Der Preis soll am Ende da sein, er ist der Rentenendwert. Gesucht ist die Zahlung $r$, gezahlt wird ${art(vorW)}.`, weg: `$${Re.endRateT(p, Z, m, vorW)}\\approx ${T(cent(rn))}$`, merke: `Schon nach ${jahren(m)} ginge es mit ${eur(cent(rn))} im Jahr` })][wahl[5]]();
    /* 6: leicht, ein Jahr weiter */
    const ZJ = vorW ? (G + A) * i : G * i;
    [() => v2({ id: 'naechstes', wer: 'bank', frage: `So wächst das Konto bei uns: Am Ende von Jahr ${k} sind ${eur(G)} da, ${wann(vorW)} kommt wieder Werbegeld dazu. Wie viel ist es am Ende von Jahr ${k + 1}?`, soll: Gn, bekannt: [[G * q, 'der Betrag ohne die neue Zahlung'], [G + A, 'der Betrag ohne die Zinsen'], [vorW ? G * q + A : (G + A) * q, 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird']],
        tipp: vorW ? `Zuerst kommt zu Neujahr die neue Zahlung dazu. Dann gibt es auf alles ein Jahr Zinsen.` : `Zuerst gibt es ein Jahr Zinsen auf das Guthaben. Die neue Zahlung kommt erst zu Silvester dazu.`, weg: vorW ? `$(${T(G)}+${T(A)})\\cdot ${Q}\\approx ${T(cent(Gn))}$` : `$${T(G)}\\cdot ${Q}+${T(A)}\\approx ${T(cent(Gn))}$`, merke: `Nach Jahr ${k + 1} sind ${eur(cent(Gn))} auf dem Konto` }),
     () => v2({ id: 'jahreszinsen', wer: 'bank', frage: `So wächst das Konto bei uns: Am Ende von Jahr ${k} sind ${eur(G)} da, ${wann(vorW)} kommt wieder Werbegeld dazu. Wie viele Euro Zinsen gibt es in Jahr ${k + 1}?`, soll: ZJ, bekannt: [[vorW ? G * i : (G + A) * i, 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [Gn, 'das ganze Guthaben am Ende dieses Jahres'], [A * i, 'nur die Zinsen auf die neue Zahlung'], [G * q, 'das Guthaben mit Zinsen']],
        tipp: vorW ? `Die neue Zahlung kommt schon zu Neujahr. Auch sie bringt das ganze Jahr Zinsen.` : `Die neue Zahlung kommt erst zu Silvester. In diesem Jahr bringt sie noch keine Zinsen.`, weg: vorW ? `$(${T(G)}+${T(A)})\\cdot ${T(i)}\\approx ${T(cent(ZJ))}$` : `$${T(G)}\\cdot ${T(i)}\\approx ${T(cent(ZJ))}$`, merke: `In Jahr ${k + 1} gibt es ${eur(cent(ZJ))} Zinsen` })][wahl[6]]();
    return L;
  }

  /* ---------- Berichte ---------- */
  /* Entscheidung 1: Rente im Jahr */
  const werteRente = (s, x) => ({ x, stufe: stufe(x, s.r1), d: x - s.r1, konto: Re.konto(s.K, x, s.q, s.N, s.vor), zeit: reicht(s.K, x, s.q, s.vor) });
  function berichtRente(s, e) {
    const { wer, K, N, q, p, vor, W, r1 } = s, { x, konto: k } = e, gut = e.stufe === 'gut', wn = wer.name, genau = Math.abs(e.zeit - N) < .02;
    const kopf = gut ? 'Genau die richtige Rente.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu viel Rente.' : 'Etwas zu wenig Rente.') : e.d > 0 ? 'Viel zu viel Rente.' : 'Viel zu wenig Rente.';
    const grund = gut ? '' : nahe(x, K / N) ? 'Das war Onkel Ralles Vorschlag. Er hat die Zinsen vergessen.' : nahe(x, K / barwert(q, N, !vor)) ? `Diese Rente passt, wenn jedes Jahr ${wann(!vor)} ausgezahlt wird. Hier ist es aber ${wann(vor)}.` : nahe(x, K / endwert(q, N, vor)) ? 'Das kommt heraus, wenn das Ersparte erst am Ende da sein soll (Endwert). Es ist aber schon heute da.' : nahe(x, W) ? 'Das war der Wunsch vom Anfang. Dass er nicht reicht, war schon bei den Fragen zu sehen.' : nahe(x, K * (q - 1)) ? 'Das sind nur die Zinsen. Das Ersparte selbst bleibt dabei liegen.' : e.d > 0 ? 'So viel gibt das Konto nicht her.' : `Das Konto gibt mehr her, ${wn} spart am falschen Ende.`;
    const satz = genau ? `Nach ${jahren(N)} ist das Konto leer, genau wie geplant. Aus ${d0(K)} sind ${d0(N * x)} geworden, der Rest kam von den Zinsen.` : e.zeit < N ? `Das Geld reicht nur ${kurz(e.zeit, 1)}${NB}Jahre. ${N - e.zeit < 3 ? 'Kurz vor dem Ziel ist das Konto leer.' : `${wn} ist dann ${zahl(Math.floor(ALTER + e.zeit))} und hat noch viel vor.`}` : `Nach ${jahren(N)} liegen noch ${d0(k.rest)} auf dem Konto. ${e.zeit === Infinity ? 'Die Rente ist so klein, dass die Zinsen allein sie bezahlen.' : 'Davon hätte ' + wn + ' gern etwas gehabt.'}`;
    const zeit = v => { const z = reicht(K, v, q, vor); return z === Infinity ? 'für immer' : Math.abs(z - N) < .02 ? jahre(N) : kurz(z, 1) + NB + 'Jahre'; };
    const zeilen = Re.tabelle([[x, 'deine Rente'], [r1, 'passende Rente'], [K / N, 'Onkel Ralle'], [W, 'Wunsch']], zeit, 'deine Rente', 'passende Rente');
    return { kopf, wahl: `${wn} bekommt jedes Jahr ${eur(x)}. ${grund}`, satz, titel: `Wie lange reichen ${eur(K)}?`, spalten: ['', 'jedes Jahr', 'reicht'], zeilen, rechnung: `Das Ersparte ist der Rentenbarwert, ausgezahlt wird ${art(vor)}. Nach $r$ umgestellt:<span class="rweg">$${Re.barRateT(p, K, N, vor)}\\approx ${T(cent(r1))}$ €</span>` };
  }

  /* Entscheidung 2: Zusage, was am Ende des Vertrags da ist */
  const werteSumme = (s, x) => ({ x, stufe: stufe(x, s.V), d: x - s.V });
  function berichtSumme(s, e) {
    const { wer, traum: [, das], M, q, p, vorW, A, V, Z } = s, { x } = e, gut = e.stufe === 'gut', wn = wer.name;
    const kopf = gut ? 'Auf dich ist Verlass.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu viel versprochen.' : 'Etwas zu wenig versprochen.') : e.d > 0 ? 'Viel zu viel versprochen.' : 'Viel zu wenig versprochen.';
    const grund = gut ? '' : nahe(x, M * A) ? 'Das war Onkel Ralles Vorschlag. Er zählt nur, was eingezahlt wurde, und vergisst die Zinsen.' : nahe(x, V / q ** M) ? 'So viel ist das Werbegeld heute wert (Barwert). Gefragt war, was am Ende da ist (Endwert).' : nahe(x, A * endwert(q, M, !vorW)) ? `Das wäre es, wenn die Firma ${wann(!vorW)} zahlt.` : nahe(x, Z) ? `Das ist nur der Preis für ${das}.` : e.d > 0 ? 'So viel kommt in der Zeit nicht zusammen.' : 'Auf dem Konto liegt mehr.';
    const satz = `Am Ende von Jahr ${M} sind ${d0(V)} auf dem Konto, davon ${d0(V - M * A)} Zinsen. ${gut ? `${gross(das)} ist damit bezahlt, und ${d0(V - Z)} bleiben übrig.` : e.d > 0 ? `${wn} hat mit ${d0(e.d)} zu viel geplant.` : `${wn} hätte mit ${d0(-e.d)} mehr planen können.`}`;
    const zeilen = Re.tabelle([[x, 'deine Zusage'], [V, 'auf dem Konto'], [M * A, 'Onkel Ralle'], [Z, gross(das)]], v => pm(v - V), 'deine Zusage', 'auf dem Konto');
    return { kopf, wahl: `Du sagst ${wn} ${eur(x)} zu. ${grund}`, satz, titel: `Was ist nach ${jahren(M)} da?`, spalten: ['', 'Betrag', 'am Konto vorbei'], zeilen, rechnung: `Gefragt ist der Rentenendwert, gezahlt wird ${art(vorW)}.<span class="rweg">$${Re.endT(p, A, M, vorW)}\\approx ${T(cent(V))}$ €</span>` };
  }

  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.rente, f.werbung, seed); }
  return { LEUTE, FAELLE, KLIENTEN, ZAHLEN, ALTER, wann, gross, ziehe, partie, fragen, rueckmeldung: Re.rueckmeldung, stufe, cent, werteRente, berichtRente, werteSumme, berichtSumme };
})();
if (typeof module !== 'undefined') module.exports = Rente34;
