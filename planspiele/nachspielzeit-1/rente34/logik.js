'use strict';
/* Rente mit 34, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js, ../../nachspielzeit-gemeinsam/klienten.js und renten.js.
   Rente (Barwert): K Erspartes. N Jahre soll es reichen, dazu gehört r1. Gewünscht und vereinbart wird mehr, W im Jahr, das reicht t Jahre (Entscheidung 1).
   Dann drei Angebote für Werbung, verglichen am Ende von Jahr M (Endwert). jaehrlich: b im Jahr, aber erst nach d Jahren Pause, also m = M - d Zahlungen, am Ende WB.
   einzeln: c1 nach a Jahren und c2 nach e Jahren, am Ende WC. sB, sC: dieselben Angebote nur addiert, S das größere davon (Onkel Ralle), falsch: er wählt das schlechtere Angebot.
   lieb: das Lieblingsangebot ohne Betrag, es zahlt von Anfang an jedes Jahr. rn: damit ist am Ende so viel da wie beim besseren Angebot, best (Entscheidung 2).
   vor (Rente) und vorW (Werbung): gezahlt wird zu Neujahr (vorschüssig, zum ersten Mal heute), sonst zu Silvester. Alle haben ALTER, heute ist Neujahr. */
const Rente34 = (() => {
  const { NB, zufall, zahl, eur, tz, GROSS } = Kern, { ABPFIFF, jahre, jahren, pz, fak, qt, kurz } = Klienten, Re = Renten, { stufe, fern, cent, rund, endwert, barwert, reicht, wann, art, T, EINS, nahe, d0 } = Re;
  const LEUTE = { beraterin: 'Beraterin', bank: 'Bankberater', mila: 'Mila', rudi: 'Rudi', henk: 'Henk', ralle: 'Onkel Ralle', praktikantin: 'Praktikantin' }, ALTER = 34;
  const TEXT = { mila: ['Turnerin · Erspartes rund 150 000 €', 'Der letzte Abgang ist gestanden. Jetzt soll das Ersparte jedes Jahr etwas zum Leben dazugeben.'], rudi: ['Schlagersänger · Erspartes rund 550 000 €', 'Der ewige Sommer ist vorbei. Das Ersparte soll noch viele Winter reichen.'], henk: ['Torwart · Erspartes rund 2 000 000 €', 'Hält jetzt nur noch die Fernbedienung. Und hoffentlich sein Geld zusammen.'] };
  const KLIENTEN = ABPFIFF.map(k => ({ ...k, unter: TEXT[k.key][0].replace(/ (?=\d{3}|€)/g, NB), text: TEXT[k.key][1] }));
  /* worauf das Werbegeld gespart wird; die drei Firmen: Liebling, jährliche Zahlung, einzelne Zahlungen; wofür geworben wird */
  const TRAUM = { mila: 'eine Weltreise', rudi: 'ein Wohnmobil', henk: 'ein Boot' };
  const FIRMEN = { mila: ['Müsliriegelfirma', 'Haarsprayfirma', 'Matratzenfirma', 'Müsliriegel, Haarspray und Matratzen'], rudi: ['Treppenliftfirma', 'Hörgerätefirma', 'Kreuzfahrtfirma', 'Treppenlifte, Hörgeräte und Kreuzfahrten'], henk: ['Handcremefirma', 'Pantoffelfirma', 'Sofafirma', 'Handcreme, Pantoffeln und Sofas'] };
  const FAELLE = { rente: ['neujahr', 'silvester'], werbung: ['neujahr', 'silvester'], bestes: ['jaehrlich', 'einzeln'] };
  /* K in Tausend als [von, bis, Schritt]; w, b, c: Schritte für Wunsch, jährliche und einzelne Zahlungen */
  const ZAHLEN = { mila: { K: [120, 190, 5], w: 500, b: 100, c: 500 }, rudi: { K: [450, 700, 10], w: 1000, b: 500, c: 1000 }, henk: { K: [1500, 2600, 50], w: 5000, b: 1000, c: 5000 } };

  /* Gezogen wird, bis jeder naheliegende Fehler außerhalb der Wertung liegt (README.md, „Zahlen“) */
  function ziehe(key, rente, werbung, bestes, seed) {
    const wer = KLIENTEN.find(k => k.key === key), Z = ZAHLEN[key], z = zufall(seed), vor = rente === 'neujahr', vorW = werbung === 'neujahr'; let zuwachs, falsch;
    for (let i = 0; i < 200000; i++) {
      if (i % 4000 === 0) { zuwachs = (vorW ? z.aus(112, 135) : z.aus(110, 130)) / 100; falsch = !!z.aus(0, 1); }   /* Endwert gemessen an den Einzahlungen: breit gestreut gegen Schätzen */
      const p = z.aus(8, 18) / 4, q = fak(p), M = z.aus(8, 12), V1 = endwert(q, M, vorW); if (Math.abs(V1 / M - zuwachs) > .012) continue;
      const K = 1000 * z.aus(...Z.K), N = z.aus(31, 43), r1 = K / barwert(q, N, vor), W = rund(r1 * z.aus(112, 175) / 100, Z.w), t = reicht(K, W, q, vor); if (!(t > 11 && t < N - 6) || Math.abs(t - Math.round(t)) < .12) continue;
      if (![K / W, N, Re.dauert(K, W, q, vor), Math.log(K / W) / Math.log(q)].every(v => fern(v, t)) || Math.abs(reicht(K, W, q, !vor) - t) < .08 || ![K / N, W, K * (q - 1), K / endwert(q, N, vor)].every(v => fern(v, r1))) continue;
      const d = z.aus(2, 5), m = M - d, b = rund(W * z.aus(15, 40) / 100, Z.b), WB = b * endwert(q, m, vorW), a = z.aus(1, M - 3), e = z.aus(a + 2, M), ziel = WB * (bestes === 'einzeln' ? z.aus(106, 118) : z.aus(84, 94)) / 100, teil = z.aus(25, 70) / 100;
      const c1 = rund(ziel * teil / q ** (M - a), Z.c), c2 = rund(ziel * (1 - teil) / q ** (M - e), Z.c), WC = c1 * q ** (M - a) + c2 * q ** (M - e), best = Math.max(WB, WC), rn = best / V1, sB = m * b, sC = c1 + c2, S = Math.max(sB, sC);
      if (m < 4 || b < 5 * Z.b || c1 < 2 * Z.c || c2 < 2 * Z.c || c1 === c2 || (WC > WB) !== (bestes === 'einzeln') || Math.abs(sB - sC) < 2 * Z.c || ((sC > sB) !== (WC > WB)) !== falsch) continue;
      if (![S / M, Math.min(WB, WC) / V1, b, best / barwert(q, M, vorW), best / q ** M].every(v => fern(v, rn)) || ![sB, b * V1, b * endwert(q, m + 1, vorW), b * endwert(q, m - 1, vorW), b * barwert(q, m, vorW)].every(v => fern(v, WB, .02))) continue;
      const [lieb, jaehrlich, einzeln, was] = FIRMEN[key];
      return { wer, traum: TRAUM[key], lieb, jaehrlich, einzeln, was, rente, werbung, bestes, vor, vorW, seed, K, W, p, q, t, N, r1, M, d, m, b, WB, a, c1, e, c2, WC, best, rn, sB, sC, S, falsch, wahl: Array.from({ length: 4 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, rente, werbung, bestes, seed]);
  }

  /* Die acht Fragen: vier zur Rente, vier zu den Angeboten */
  function fragen(s) {
    const { wer, vor, vorW, K, W, p, q, N, r1, M, d, m, b, WB, a, c1, e, c2, WC, sB, sC, jaehrlich, einzeln, wahl } = s, L = [], ich = wer.key, Q = qt(p), i = p / 100, neu = o => L.push(Re.frage(o)), eins = EINS;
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

    /* ---------- drei Angebote, verglichen am Ende von Jahr M ---------- */
    const v2 = o => neu({ zwei: true, ...o }), hoch = j => j === 1 ? Q : `${Q}^{${j}}`, teilT = (c, j) => j ? `${T(c)}\\cdot ${hoch(j)}` : T(c);
    /* 4: klein, zwei einzelne Zahlungen aufzinsen */
    v2({ id: 'einzeln', wer: 'bank', frage: `Vergleichen wir, was am Ende von Jahr ${M} auf dem Konto wäre. Zuerst die ${einzeln}: ${eur(c1)} nach ${jahren(a)} und ${eur(c2)} nach ${jahren(e)}. Wie viel wird daraus?`, soll: WC, bekannt: [[sC, 'die Summe der Zahlungen ohne Zinsen'], [c1 * q ** (M - a), 'nur die erste Zahlung mit Zinsen'], [c1 * q ** a + c2 * q ** e, 'der Betrag, wenn die Jahre von heute an zählen'], [sC * q ** M, 'der Betrag, wenn alles schon heute gezahlt wird'], [sC * q ** (M - a), 'der Betrag, wenn beide Zahlungen gleich früh kommen'], [c1 / q ** a + c2 / q ** e, 'der Wert von heute']],
      tipp: `Überlege für jede Zahlung, wie viele Jahre sie noch auf dem Konto liegt. ${e === M ? 'Die zweite kommt erst ganz am Ende.' : ''}`.trim(), weg: `$${teilT(c1, M - a)}+${teilT(c2, M - e)}\\approx ${T(cent(WC))}$`, merke: `${einzeln}: am Ende ${eur(cent(WC))}` });
    /* 5: groß, Endwert einer Rente, die später beginnt */
    v2({ id: 'spaeter', wert: GROSS, wer: ich, frage: `Und die ${jaehrlich}? Die zahlt jedes Jahr ${wann(vorW)} ${eur(b)}, aber zum ersten Mal in ${jahren(d + (vorW ? 0 : 1))}. Wie viel wäre das am Ende von Jahr ${M}?`, soll: WB, bekannt: [[sB, 'die Summe der Zahlungen ohne Zinsen'], [b * endwert(q, M, vorW), 'der Betrag, wenn von Anfang an gezahlt wird'], [b * endwert(q, m - 1, vorW), 'der Betrag mit einer Zahlung zu wenig'], [b * endwert(q, m + 1, vorW), 'der Betrag mit einer Zahlung zu viel'], [b * endwert(q, m, !vorW), 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [b * barwert(q, m, vorW), 'der Barwert, nicht der Endwert'], [WB * q ** d, 'der Betrag mit Zinsen auch für die Jahre ohne Zahlung']],
      tipp: `Zähle zuerst die Zahlungen, die Punkte links helfen dabei. Gesucht ist der Rentenendwert, gezahlt wird ${art(vorW)}.`, weg: `Zahlungen: $${M}-${d}=${m}$. $${Re.endT(p, b, m, vorW)}\\approx ${T(cent(WB))}$`, merke: `${jaehrlich}: am Ende ${eur(cent(WB))}` });
    /* 6: klein, der Vergleich */
    const hoeher = Math.max(cent(WB), cent(WC)), tiefer = Math.min(cent(WB), cent(WC));
    v2({ id: 'vorsprung', wer: 'praktikantin', frage: `Dann haben wir ja einen Sieger! Um wie viel Euro ist das bessere der beiden Angebote am Ende besser?`, soll: Math.abs(WB - WC), bekannt: [[Math.abs(sB - sC), 'der Unterschied ganz ohne Zinsen'], [WB + WC, 'die Summe der beiden Beträge'], [WB, `der Betrag der ${jaehrlich}`], [WC, `der Betrag der ${einzeln}`]],
      tipp: `Was beide Angebote am Ende bringen, steht im Notizblock.`, weg: `$${T(hoeher)}-${T(tiefer)}=${T(cent(hoeher - tiefer))}$`, merke: `Die ${WB > WC ? jaehrlich : einzeln} liegt um ${eur(cent(hoeher - tiefer))} vorn` });
    /* 7: klein, Zinsen im besseren Angebot */
    const sieger = WB > WC ? jaehrlich : einzeln, selbst = WB > WC ? sB : sC, am = cent(Math.max(WB, WC));
    v2({ id: 'davonzinsen', wer: ich, frage: `Bei der ${sieger} sind es am Ende also ${eur(am)}. Wie viel davon sind Zinsen von der Bank?`, soll: Math.max(WB, WC) - selbst, bekannt: [[selbst, 'der Betrag, den die Firma selbst zahlt'], [am, 'der ganze Betrag am Ende'], [Math.abs(WB - WC), 'der Vorsprung vor dem anderen Angebot'], [am - b, 'der Betrag, wenn nur eine Zahlung abgezogen wird']],
      tipp: `Zähle zuerst zusammen, was die Firma selbst zahlt. Der Rest sind Zinsen.`, weg: WB > WC ? `$${T(am)}-${m}\\cdot ${T(b)}=${T(cent(am - selbst))}$` : `$${T(am)}-(${T(c1)}+${T(c2)})=${T(cent(am - selbst))}$`, merke: `${sieger}: Davon sind ${eur(cent(am - selbst))} Zinsen` });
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

  /* Entscheidung 2: welche Zahlung im Jahr das Lieblingsangebot braucht, um mitzuhalten */
  const werteForderung = (s, x) => ({ x, stufe: stufe(x, s.rn), d: x - s.rn, am: x * endwert(s.q, s.M, s.vorW) });
  function berichtForderung(s, e) {
    const { lieb, jaehrlich, einzeln, M, q, p, vorW, b, WB, WC, best, rn, sB, sC, S, falsch } = s, { x, am } = e, gut = e.stufe === 'gut', V1 = endwert(q, M, vorW), genau = Math.abs(am - best) < Math.max(1, 1e-5 * best), sieger = WB > WC ? jaehrlich : einzeln;
    const kopf = gut ? 'Das hält genau mit!' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu viel verlangt.' : 'Etwas zu wenig verlangt.') : e.d > 0 ? 'Viel zu viel verlangt.' : 'Viel zu wenig verlangt.';
    const grund = gut ? `Die ${lieb} schlägt ein.` : nahe(x, S / M) ? `Das war Onkel Ralles Vorschlag. Er zählt nur zusammen${falsch ? ' und wählt so auch noch das falsche Angebot.' : ' und vergisst die Zinsen.'}` : nahe(x, Math.min(WB, WC) / V1) ? 'So hält sie nur mit dem schlechteren der beiden Angebote mit.' : nahe(x, best / endwert(q, M, !vorW)) ? `Das passt, wenn ${wann(!vorW)} gezahlt wird. Gezahlt wird aber ${wann(vorW)}.` : nahe(x, best / barwert(q, M, vorW)) ? 'Das kommt mit der Barwertformel heraus. Verglichen wird aber am Ende.' : nahe(x, b) ? `So viel zahlt die ${jaehrlich}, aber sie fängt später an.` : e.d > 0 ? 'So viel ist gar nicht nötig.' : 'Da ist ein anderes Angebot besser.';
    const satz = `Am Ende von Jahr ${M} sind ${d0(am)} auf dem Konto. ${genau ? `Genau so viel wie bei der ${sieger}.` : `Das sind ${d0(Math.abs(am - best))} ${am > best ? 'mehr' : 'weniger'} als bei der ${sieger}.`}`;
    const zeilen = [[lieb + ', deine Zahl', M * x, am, 'deine'], [jaehrlich, sB, WB, WB > WC ? 'sgut' : ''], [einzeln, sC, WC, WC > WB ? 'sgut' : '']].map(([n, v, w, k]) => [n, d0(v), d0(w), k]);
    return { kopf, wahl: `Du verlangst ${eur(x)} im Jahr. ${grund}`, satz, titel: 'Drei Angebote im Vergleich', spalten: ['', 'nur addiert', `nach ${jahren(M)}`], zeilen, rechnung: `Rentenendwert, ${vorW ? 'vorschüssig' : 'nachschüssig'}, nach $r$ umgestellt:<span class="rweg">$${Re.endRateT(p, cent(best), M, vorW)}\\approx ${T(cent(rn))}$ €</span>` };
  }

  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.rente, f.werbung, f.bestes, seed); }
  return { LEUTE, FAELLE, KLIENTEN, ZAHLEN, ALTER, wann, ziehe, partie, fragen, rueckmeldung: Re.rueckmeldung, stufe, cent, stufeZeit, werteDauer, berichtDauer, werteForderung, berichtForderung };
})();
if (typeof module !== 'undefined') module.exports = Rente34;
