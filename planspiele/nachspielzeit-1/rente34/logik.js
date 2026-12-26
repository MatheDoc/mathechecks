'use strict';
/* Rente mit 34, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../nachspielzeit-gemeinsam/klienten.js.
   K: Erspartes, W: Wunsch im Jahr, reicht t Jahre. N: so lange soll es reichen, dazu gehört r1; vereinbart wird R (r1 abgerundet).
   Dann der Werbevertrag: noch M Zahlungen zu A, heute B wert, geboten wird X. Alle haben ALTER und heute ist Neujahr.
   vor (Rente) und vorW (Werbung): gezahlt wird zu Neujahr (vorschüssig, zum ersten Mal heute), sonst zu Silvester. */
const Rente34 = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { ABPFIFF, jahre, jahren, pz, fak, qt, kurz } = Klienten;
  const LEUTE = { chefin: 'Die Chefin', bank: 'Bankberater', mila: 'Mila', rudi: 'Rudi', henk: 'Henk', ralle: 'Onkel Ralle', praktikantin: 'Praktikantin' }, ALTER = 34;
  const TEXT = { mila: ['Turnerin · Erspartes rund 150 000 €', 'Der letzte Abgang ist gestanden. Jetzt soll das Ersparte jedes Jahr etwas zum Leben dazugeben.'], rudi: ['Schlagersänger · Erspartes rund 550 000 €', 'Der ewige Sommer ist vorbei. Das Ersparte soll noch viele Winter reichen.'], henk: ['Torwart · Erspartes rund 2 000 000 €', 'Hält jetzt nur noch die Fernbedienung. Und hoffentlich sein Geld zusammen.'] };
  const KLIENTEN = ABPFIFF.map(k => ({ ...k, unter: TEXT[k.key][0].replace(/ (?=\d{3}|€)/g, NB), text: TEXT[k.key][1] }));
  const FAELLE = { rente: ['neujahr', 'silvester'], werbung: ['neujahr', 'silvester'] };
  /* K in Tausend als [von, bis, Schritt]; w, r, a, x: Schritte für Wunsch, Rente, Werbegeld und Angebot */
  const ZAHLEN = { mila: { K: [120, 190, 5], w: 500, r: 100, a: 100, x: 100 }, rudi: { K: [450, 700, 10], w: 1000, r: 500, a: 500, x: 1000 }, henk: { K: [1500, 2600, 50], w: 5000, r: 1000, a: 1000, x: 5000 } };
  const SEHR = .01, NOCH = .05;   /* sehr gut und brauchbar: höchstens so weit neben der Lösung, als Anteil */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + .01 ? 'gut' : d <= NOCH * soll + .01 ? 'brauchbar' : 'daneben'; };
  const fern = (v, soll, um = 1.08 * NOCH) => Math.abs(v - soll) > um * soll, cent = x => Math.round(x * 100 + 1e-7) / 100, rund = (x, s) => Math.round(x / s) * s;
  /* Barwert von n Zahlungen zu je 1 €; so viele Jahre reicht G bei r im Jahr (Infinity: die Zinsen genügen) */
  const faktor = (q, n, vor) => (1 - q ** -n) / (q - 1) * (vor ? q : 1), reicht = (G, r, q, vor) => { const z = r * (vor ? q : 1), d = z - G * (q - 1); return d <= 0 ? Infinity : Math.log(z / d) / Math.log(q); };

  /* Gezogen wird, bis jeder naheliegende Fehler außerhalb der Wertung liegt (README.md, „Zahlen“) */
  function ziehe(key, rente, werbung, seed) {
    const wer = KLIENTEN.find(k => k.key === key), Z = ZAHLEN[key], z = zufall(seed), vor = rente === 'neujahr', vorW = werbung === 'neujahr'; let abschlag;
    for (let i = 0; i < 200000; i++) {
      if (i % 4000 === 0) abschlag = z.aus(76, 92) / 100;   /* heutiger Wert gemessen an der Summe: breit gestreut gegen Schätzen */
      const p = z.aus(8, 18) / 4, q = fak(p), M = z.aus(5, 11), B1 = faktor(q, M, vorW); if (Math.abs(B1 / M - abschlag) > .012) continue;
      const K = 1000 * z.aus(...Z.K), N = z.aus(31, 43), r1 = K / faktor(q, N, vor), W = rund(r1 * z.aus(125, 170) / 100, Z.w), t = reicht(K, W, q, vor); if (!(t > 12 && t < N - 8) || t - K / W < 1.5) continue;
      const R = Math.floor(r1 / Z.r + 1e-9) * Z.r, A = rund((W - R) * z.aus(35, 75) / 100, Z.a), B = A * B1, X = rund(B * z.aus(70, 90) / 100, Z.x);
      if (R < .98 * r1 || A < 5 * Z.a || W - R - A < 3 * Z.a || ![K / N, W, K * (q - 1), K * q ** N / N].every(v => fern(v, r1)) || ![M * A, X, A * B1 * q ** M, M * A / q ** M].every(v => fern(v, B))) continue;
      const tX = reicht(X, A, q, vorW), mehr = X / faktor(q, N, vor); if (tX < 2 || tX > M - .4 || Math.abs(tX - Math.round(tX)) < .12 || tX - X / A < .15) continue;
      return { wer, rente, werbung, vor, vorW, seed, K, W, p, q, t, N, r1, R, M, A, B, X, tX, mehr, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, rente, werbung, seed]);
  }

  const schreibe = (v, f) => f.einheit === '€' ? eur(v) : kurz(v, 2) + NB + f.einheit;
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe, nah: (q, w, x) => q.einheit === '€' ? Math.max(.6, 2e-5 * Math.abs(x)) : .06,
    knapp: (q, w) => Math.abs(w - q.soll) <= .01 * q.soll ? 'Das ist knapp daneben. Rechne mit ungerundeten Zwischenwerten.' : '' });

  /* Zahltag im Satz; Terme der Rentenbarwertformel */
  const wann = vor => vor ? 'zu Neujahr' : 'zu Silvester', art = vor => vor ? 'am Jahresanfang, also vorschüssig' : 'am Jahresende, also nachschüssig', T = v => tz(v);
  const barT = (p, r, n, vor) => `\\dfrac{${T(r)}\\cdot ${vor ? qt(p) + '\\cdot ' : ''}(${qt(p)}^{${n}}-1)}{${qt(p)}^{${n}}\\cdot ${T(p / 100)}}`;
  const rateT = (p, G, n, vor) => `\\dfrac{${T(G)}\\cdot ${qt(p)}^{${n}}\\cdot ${T(p / 100)}}{${vor ? qt(p) + '\\cdot ' : ''}(${qt(p)}^{${n}}-1)}`;
  const zeitW = (p, G, r, vor, t) => { const Q = qt(p), z = `${T(r)}${vor ? '\\cdot ' + Q : ''}`, Y = fak(p) ** t; return `$${Q}^n=\\dfrac{${z}}{${z}-${T(G)}\\cdot ${T(p / 100)}}\\approx ${tz(Y, 5)}$. $n=\\log_{${Q}}(${tz(Y, 5)})\\approx ${tz(t, 2)}$`; };

  /* Die sieben Fragen: vier zur Wunschrente, drei zum Werbevertrag */
  function fragen(s) {
    const { wer, vor, vorW, K, W, p, q, t, N, R, M, A, X, tX, mehr, wahl } = s, L = [], ich = wer.key, Q = qt(p), i = p / 100;
    /* Fällt ein Fehlerwert zufällig mit der Lösung zusammen, gilt er als richtig und bekommt keine eigene Rückmeldung */
    const neu = o => { const f = { wert: KLEIN, einheit: '€', tol: 1, hinweis: '', ...o }, B = o.bekannt.map(([wert, name]) => ({ wert, name })); f.bekannt = B.filter(b => isFinite(b.wert) && !Kern.stimmt(f, b.wert)); f.zusammen = B.length - f.bekannt.length; L.push(f); };
    const eins = { einheit: 'Jahre', hinweis: 'Auf eine Nachkommastelle gerundet genügt.', tol: .06 };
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
    neu({ id: 'laufzeit', ...eins, wert: GROSS, wer: ich, frage: `Und wie viele Jahre reicht das Geld mit Zinsen, wenn ich mir jedes Jahr ${wann(vor)} ${eur(W)} auszahle?`, soll: t, bekannt: [[K / W, 'die Zeit ganz ohne Zinsen'], [reicht(K, W, q, !vor), 'die Zeit, wenn zum anderen Zeitpunkt im Jahr ausgezahlt wird'], [Math.log(K * i / (W * (vor ? q : 1)) + 1) / Math.log(q), 'die Zeit, bis man so viel angespart hätte (Endwert)'], [Math.log(K / W) / Math.log(q), 'die Zeit für eine einzige Zahlung'], [N, 'die Zeit, die das Geld reichen soll']],
      tipp: `Das Ersparte ist der Rentenbarwert: Es ist heute da. Gesucht ist $n$, ausgezahlt wird ${art(vor)}. Multipliziere zuerst mit dem Nenner und klammere dann $q^n$ aus.`, weg: zeitW(p, K, W, vor, t), merke: `Mit ${eur(W)} im Jahr reicht das Geld ${kurz(t, 1)}${NB}Jahre` });
    /* 3: leicht */
    [() => neu({ id: 'alter', ...eins, tol: .8, hinweis: 'Auf ein Jahr genau genügt.', wer: 'praktikantin', frage: `Ups. Wie alt ist ${wer.name} denn, wenn das Konto leer ist?`, soll: ALTER + t, bekannt: [[t, 'die Zeit, die das Geld reicht'], [ALTER + N, 'das Alter, bis zu dem es reichen soll'], [ALTER + K / W, 'das Alter ganz ohne Zinsen']],
        tipp: `${wer.name} ist heute ${ALTER}. Wie lange das Geld reicht, steht im Notizblock.`, weg: `$${ALTER}+${tz(t, 1)}=${tz(ALTER + +t.toFixed(1), 1)}$`, merke: `Mit rund ${zahl(Math.round(ALTER + t))}${NB}Jahren wäre das Konto leer` }),
     () => neu({ id: 'luecke', ...eins, wer: 'praktikantin', frage: `Ups. Das Geld soll doch ${jahre(N)} reichen. Wie viele Jahre stünde ${wer.name} ohne da?`, soll: N - t, bekannt: [[t, 'die Zeit, die das Geld reicht'], [N - K / W, 'die Zeit, die ohne Zinsen fehlt'], [N, 'die ganze Zeit']],
        tipp: `Wie lange das Geld reicht, steht im Notizblock. Vergleiche mit dem Plan.`, weg: `$${N}-${tz(t, 1)}=${tz(N - +t.toFixed(1), 1)}$`, merke: `Mit dem Wunsch fehlt das Geld für ${kurz(N - t, 1)}${NB}Jahre` })][wahl[3]]();

    /* ---------- der Werbevertrag soll abgelöst werden ---------- */
    const v2 = o => neu({ zwei: true, ...o });
    /* 4: leicht */
    [() => v2({ id: 'zusammen', wer: ich, frage: `Noch läuft der Vertrag ja. Wie viel habe ich mit Rente und Werbegeld zusammen in einem Jahr?`, soll: R + A, bekannt: [[R, 'nur die Rente'], [A, 'nur das Werbegeld'], [M * A, 'alles Werbegeld der nächsten Jahre'], [W, 'der alte Wunsch']],
        tipp: `Beides kommt einmal im Jahr. Die Beträge stehen links.`, weg: `$${T(R)}+${T(A)}=${T(R + A)}$`, merke: `Rente und Werbegeld sind zusammen ${eur(R + A)} im Jahr` }),
     () => v2({ id: 'zumwunsch', wer: ich, frage: `Noch läuft der Vertrag ja. Wie viel fehlt mir mit Rente und Werbegeld im Jahr noch zu meinem Wunsch?`, soll: W - R - A, bekannt: [[W - R, 'der Betrag, der ohne das Werbegeld fehlt'], [R + A, 'Rente und Werbegeld zusammen'], [W - A, 'der Betrag, der ohne die Rente fehlt']],
        tipp: `Rechne zuerst aus, wie viel in einem Jahr zusammenkommt. Der Wunsch steht links.`, weg: `$${T(W)}-(${T(R)}+${T(A)})=${T(W - R - A)}$`, merke: `Mit Rente und Werbegeld fehlen im Jahr noch ${eur(W - R - A)} zum Wunsch` })][wahl[4]]();
    /* 5: groß, was das Angebot bringt: noch einmal nach der Zahlung oder nach der Laufzeit */
    [() => v2({ id: 'mehrrente', wert: GROSS, wer: 'chefin', frage: `Angenommen, wir nehmen die ${eur(X)} und legen sie zum Ersparten. Um wie viel steigt dann die Rente im Jahr? Sie wird weiter ${jahre(N)} lang ${wann(vor)} gezahlt.`, soll: mehr, bekannt: [[X / N, 'der Betrag ganz ohne Zinsen'], [X / faktor(q, N, !vor), 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [X / faktor(q, M, vorW), 'der Betrag, wenn das Geld nur so lange reicht wie der Werbevertrag'], [X / (faktor(q, N, vor) * q ** N), 'der Betrag mit der Endwertformel'], [R + mehr, 'die ganze neue Rente']],
        tipp: `Rechne nur mit dem neuen Geld. Es ist der Rentenbarwert, gesucht ist die Zahlung $r$. Gezahlt wird ${art(vor)}.`, weg: `$${rateT(p, X, N, vor)}\\approx ${T(cent(mehr))}$`, merke: `Das Angebot brächte ${eur(cent(mehr))} mehr Rente im Jahr` }),
     () => v2({ id: 'angebotreicht', ...eins, wert: GROSS, wer: 'chefin', frage: `Angenommen, wir nehmen die ${eur(X)} und legen sie an. Davon zahlt sich ${wer.name} selbst jedes Jahr ${wann(vorW)} ${eur(A)} aus. Wie viele Jahre reicht das?`, soll: tX, bekannt: [[X / A, 'die Zeit ganz ohne Zinsen'], [reicht(X, A, q, !vorW), 'die Zeit, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [Math.log(X * i / (A * (vorW ? q : 1)) + 1) / Math.log(q), 'die Zeit, bis man so viel angespart hätte (Endwert)'], [M, 'die Zeit, die der Vertrag noch läuft']],
        tipp: `Das Angebot ist der Rentenbarwert, gesucht ist $n$. Gezahlt wird ${art(vorW)}. Es geht wie bei der Frage, wie lange das Ersparte reicht.`, weg: zeitW(p, X, A, vorW, tX), merke: `Das Angebot reicht nur für ${kurz(tX, 1)}${NB}Jahre Werbegeld` })][wahl[5]]();
    /* 6: leicht, eine einzelne Zahlung auf heute bezogen */
    const d = wahl[6] ? vorW ? M - 1 : M : 1, name = wahl[6] ? 'letzte' : vorW ? 'zweite' : 'erste', H = A / q ** d;
    v2({ id: wahl[6] ? 'letztewert' : 'naechstewert', wer: 'bank', frage: `Geld von später ist heute weniger wert. Nehmen wir nur die ${name} Zahlung der Firma, also ${eur(A)}: Wie viel ist sie bei ${pz(p)} heute wert?`, soll: H, bekannt: [[A * q ** d, 'der Wert, wenn das Geld in die Zukunft statt zurück gerechnet wird'], [A / q ** (d + 1), 'der Wert, wenn das Geld ein Jahr später kommt'], [d > 1 ? A / q ** (d - 1) : A, 'der Wert, wenn das Geld ein Jahr früher kommt'], [A * (1 - d * i), 'der Betrag, wenn die Zinsen einfach abgezogen werden'], [A - H, 'nur der Unterschied']],
      tipp: `Tippe links auf den Punkt dieser Zahlung: In so vielen Jahren kommt sie. Dann hilft $K_n=K_0\\cdot q^n$, gesucht ist $K_0$.`, weg: `$${T(A)}:${Q}^{${d}}\\approx ${T(cent(H))}$`, merke: `Die ${name} Zahlung kommt in ${jahren(d)} und ist heute ${eur(cent(H))} wert` });
    return L;
  }

  /* ---------- Konto für den Lauf: r wird so oft ausgezahlt, wie es geht. stand, aus: nach Jahr j; voll: volle Auszahlungen; leer: Jahr, in dem das Geld nicht mehr reicht ---------- */
  function konto(G, r, q, n, vor) {
    const stand = [], aus = []; let k = G, a = 0, voll = 0, leer = null;
    for (let j = 0; j <= n; j++) {
      if (j) k *= q;
      if (vor ? j < n : j > 0) { const z = k > r - 1 ? r : k; if (z === r) voll++; else if (leer == null) leer = j; a += z; k = Math.max(0, k - z); }
      stand.push(k); aus.push(a);
    }
    return { stand, aus, voll, leer, rest: k < Math.max(1, 1e-5 * G) ? 0 : k };
  }

  /* ---------- Berichte ---------- */
  const nahe = (v, w) => Math.abs(v - w) <= Math.max(2, .002 * w), d0 = v => eur(Math.round(v), 0), pm = v => { const r = Math.round(v); return r ? (r > 0 ? '+' : '') + eur(r, 0) : 'genau'; };
  const gruppen = L => L.reduce((A, [v, t]) => { const g = A.find(o => Math.abs(o.v - v) < .006); if (g) g.t.push(t); else A.push({ v, t: [t] }); return A; }, []).sort((a, b) => a.v - b.v);

  /* Entscheidung 1: Rente im Jahr */
  const werteRente = (s, x) => ({ x, stufe: stufe(x, s.r1), d: x - s.r1, konto: konto(s.K, x, s.q, s.N, s.vor), zeit: reicht(s.K, x, s.q, s.vor) });
  function berichtRente(s, e) {
    const { wer, K, N, q, p, vor, W, r1 } = s, { x, konto: k } = e, gut = e.stufe === 'gut', wn = wer.name, genau = Math.abs(e.zeit - N) < .02;
    const kopf = gut ? 'Genau die richtige Rente.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu viel Rente.' : 'Etwas zu wenig Rente.') : e.d > 0 ? 'Viel zu viel Rente.' : 'Viel zu wenig Rente.';
    const grund = gut ? '' : nahe(x, K / N) ? 'Das war Onkel Ralles Vorschlag. Er hat die Zinsen vergessen.' : nahe(x, K / faktor(q, N, !vor)) ? `Diese Rente passt, wenn jedes Jahr ${wann(!vor)} ausgezahlt wird. Hier ist es aber ${wann(vor)}.` : nahe(x, W) ? 'Das war der Wunsch vom Anfang. Dass er nicht reicht, war schon bei den Fragen zu sehen.' : nahe(x, K * (q - 1)) ? 'Das sind nur die Zinsen. Das Ersparte selbst bleibt dabei liegen.' : e.d > 0 ? 'So viel gibt das Konto nicht her.' : `Das Konto gibt mehr her, ${wn} spart am falschen Ende.`;
    const satz = genau ? `Nach ${jahren(N)} ist das Konto leer, genau wie geplant. Aus ${d0(K)} sind ${d0(N * x)} geworden, der Rest kam von den Zinsen.` : e.zeit < N ? `Das Geld reicht nur ${kurz(e.zeit, 1)}${NB}Jahre. ${N - e.zeit < 3 ? 'Kurz vor dem Ziel ist das Konto leer.' : `${wn} ist dann ${zahl(Math.floor(ALTER + e.zeit))} und hat noch viel vor.`}` : `Nach ${jahren(N)} liegen noch ${d0(k.rest)} auf dem Konto. ${e.zeit === Infinity ? 'Die Rente ist so klein, dass die Zinsen allein sie bezahlen.' : 'Davon hätte ' + wn + ' gern etwas gehabt.'}`;
    const zeit = v => { const z = reicht(K, v, q, vor); return z === Infinity ? 'für immer' : Math.abs(z - N) < .02 ? jahre(N) : kurz(z, 1) + NB + 'Jahre'; };
    const zeilen = gruppen([[x, 'deine Rente'], [r1, 'passende Rente'], [K / N, 'Onkel Ralle'], [W, 'Wunsch']]).map(({ v, t }) => [t.join(', '), eur(cent(v)), zeit(v), t.includes('deine Rente') ? 'deine' : t.includes('passende Rente') ? 'sgut' : '']);
    return { kopf, wahl: `${wn} bekommt jedes Jahr ${eur(x)}. ${grund}`, satz, titel: `Wie lange reichen ${eur(K)}?`, spalten: ['', 'jedes Jahr', 'reicht'], zeilen, rechnung: `Ausgezahlt wird ${art(vor)}. Nach $r$ umgestellt:<span class="rweg">$${rateT(p, K, N, vor)}\\approx ${T(cent(r1))}$ €</span>` };
  }

  /* Entscheidung 2: Grenze für die Ablösung */
  const werteGrenze = (s, x) => ({ x, stufe: stufe(x, s.B), d: x - s.B, konto: konto(x, s.A, s.q, s.M, s.vorW) });
  function berichtGrenze(s, e) {
    const { wer, A, M, q, p, vorW, B, X } = s, { x, konto: k } = e, gut = e.stufe === 'gut', wn = wer.name;
    const kopf = gut ? 'Genau die richtige Grenze.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu hoch angesetzt.' : 'Etwas zu niedrig angesetzt.') : e.d > 0 ? 'Viel zu hoch angesetzt.' : 'Viel zu niedrig angesetzt.';
    const grund = gut ? 'Ab hier lohnt sich die Ablösung.' : nahe(x, M * A) ? 'Das war Onkel Ralles Vorschlag. Er tut so, als wäre alles Geld schon heute da.' : nahe(x, X) ? 'Das ist nur, was die Firma bietet.' : nahe(x, A * faktor(q, M, !vorW)) ? `Diese Grenze passt, wenn die Firma ${wann(!vorW)} zahlt. Sie zahlt aber ${wann(vorW)}.` : nahe(x, B * q ** M) ? 'So viel wäre das Geld erst am Ende des Vertrags wert, nicht heute.' : e.d > 0 ? 'Damit lehnst du auch gute Angebote ab.' : 'Damit verschenkst du Geld.';
    const satz = k.voll < M ? `Angelegt reicht der Betrag nur für ${zahl(k.voll)} von ${zahl(M)} Zahlungen. Mit dem Vertrag stünde ${wn} besser da.` : k.rest ? `Angelegt reicht der Betrag für alle ${zahl(M)} Zahlungen, und am Ende sind noch ${d0(k.rest)} übrig. Die Firma müsste also mehr zahlen, als der Vertrag wert ist.` : `Angelegt reicht der Betrag genau für alle ${zahl(M)} Zahlungen. ${wn} ist es dann egal, ob Vertrag oder Ablösung.`;
    const zeilen = gruppen([[x, 'deine Grenze'], [B, 'heute wert'], [M * A, 'Onkel Ralle'], [X, 'Angebot der Firma']]).map(({ v, t }) => [t.join(', '), eur(cent(v)), pm(v - B), t.includes('deine Grenze') ? 'deine' : t.includes('heute wert') ? 'sgut' : '']);
    return { kopf, wahl: `${wn} nimmt ab ${eur(x)} an. ${grund}`, satz, titel: 'Was ist der Vertrag heute wert?', spalten: ['', 'Betrag', 'am Wert vorbei'], zeilen, rechnung: `Die Firma zahlt ${art(vorW)}.<span class="rweg">$${barT(p, A, M, vorW)}\\approx ${T(cent(B))}$ €</span>` };
  }

  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.rente, f.werbung, seed); }
  return { LEUTE, FAELLE, KLIENTEN, ZAHLEN, ALTER, faktor, reicht, konto, wann, ziehe, partie, fragen, rueckmeldung, stufe, cent, werteRente, berichtRente, werteGrenze, berichtGrenze };
})();
if (typeof module !== 'undefined') module.exports = Rente34;
