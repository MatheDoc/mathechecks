'use strict';
/* Solange es läuft, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../nachspielzeit-gemeinsam/klienten.js.
   Ziel S am Ende von Jahr n, p und q wie immer. E: Zahlung, an die zuerst gedacht wird, EW ihr Endwert. r1: Zahlung, die genau S ergibt, R: vereinbart (r1 aufgerundet).
   Dann endet die Karriere nach m statt n Jahren, soll ist der Endwert von R nach m Jahren. vor: gezahlt wird zu Neujahr (vorschüssig), sonst zu Silvester. Heute ist Neujahr. */
const Laeuft = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { ABPFIFF, jahre, jahren, pz, fak, qt, kurz } = Klienten;
  const LEUTE = { chefin: 'Die Chefin', bank: 'Bankberater', mila: 'Mila', rudi: 'Rudi', henk: 'Henk', ralle: 'Onkel Ralle', praktikantin: 'Praktikantin' };
  const FAELLE = { zahltag: ['neujahr', 'silvester'], ende: ['frueher', 'spaeter'] };
  /* S in Tausend als [von, bis, Schritt]; e, r, x: Schritte für E, R und den Betrag aus Frage 6 */
  const ZAHLEN = { mila: { S: [120, 190, 10], e: 500, r: 100, x: 5000 }, rudi: { S: [450, 700, 10], e: 1000, r: 500, x: 10000 }, henk: { S: [1500, 2600, 100], e: 5000, r: 1000, x: 50000 } };
  const SEHR = .01, NOCH = .05;   /* sehr gut und brauchbar: höchstens so weit neben der Lösung, als Anteil */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + .01 ? 'gut' : d <= NOCH * soll + .01 ? 'brauchbar' : 'daneben'; };
  const fern = (v, soll, um = 1.08 * NOCH) => Math.abs(v - soll) > um * soll, cent = x => Math.round(x * 100 + 1e-7) / 100, rund = (x, s) => Math.round(x / s) * s;
  /* Endwert von n Zahlungen zu je 1 € */
  const faktor = (q, n, vor) => (q ** n - 1) / (q - 1) * (vor ? q : 1);

  /* Gezogen wird, bis jeder naheliegende Fehler außerhalb der Wertung liegt (README.md, „Zahlen“) */
  function ziehe(key, zahltag, ende, seed) {
    const wer = ABPFIFF.find(k => k.key === key), Z = ZAHLEN[key], z = zufall(seed), vor = zahltag === 'neujahr'; let zuwachs;
    for (let i = 0; i < 200000; i++) {
      if (i % 4000 === 0) zuwachs = (ende === 'frueher' ? z.aus(107, 123) : z.aus(120, 146)) / 100;   /* Endwert gemessen an den Einzahlungen: breit gestreut gegen Schätzen */
      const S = 1000 * z.aus(...Z.S), n = z.aus(8, 11), p = z.aus(12, 24) / 4, q = fak(p), f = faktor(q, n, vor), r1 = S / f, m = ende === 'frueher' ? z.aus(5, n - 2) : z.aus(n + 2, 13);
      const E = rund(r1 * z.aus(66, 88) / 100, Z.e), EW = E * f, R = Math.ceil(r1 / Z.r - 1e-9) * Z.r, soll = R * faktor(q, m, vor);
      if (Math.abs(soll / (m * R) - zuwachs) > .012) continue;
      if (R > 1.02 * r1 || ![S / n, S / q ** n / n, E, S / faktor(q, m, vor), S / q ** n].every(v => fern(v, r1))) continue;
      if (![m * R, S, S * m / n, R * q ** m, m * R * q ** m].every(v => fern(v, soll)) || !fern(m * R * (1 + p / 100), soll, 1.2 * SEHR)) continue;
      /* Nebenfragen: Betrag X, der nach t Jahren da ist; Kontostand nach k Jahren und ein Jahr später */
      const X = rund(R * faktor(q, z.aus(32, 10 * (Math.min(m, n) - 1)) / 10, vor), Z.x), t = Math.log(X * (q - 1) / (R * (vor ? q : 1)) + 1) / Math.log(q), k = z.aus(2, Math.min(m, n) - 2), G = cent(R * faktor(q, k, vor));
      if (t < 3 || t > Math.min(m, n) - .3 || Math.abs(t - Math.round(t)) < .12 || Math.abs(X / R - t) < .12 || !fern(X, soll) || Math.abs(X - G) < .03 * G) continue;
      return { wer, zahltag, ende, vor, seed, S, n, p, q, f, r1, E, EW, R, m, soll, X, t, k, G, Gn: vor ? (G + R) * q : G * q + R, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, zahltag, ende, seed]);
  }

  const schreibe = (v, f) => f.einheit === '€' ? eur(v) : kurz(v, 2) + NB + f.einheit;
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe, nah: (q, w, x) => q.einheit === '€' ? Math.max(.6, 2e-5 * Math.abs(x)) : .06,
    knapp: (q, w) => Math.abs(w - q.soll) <= .01 * q.soll ? 'Das ist knapp daneben. Rechne mit ungerundeten Zwischenwerten.' : '' });

  /* Zahltag im Satz; Endwert als Term: r (q^n − 1) / (q − 1), vorschüssig mal q */
  const wann = s => s.vor ? 'zu Neujahr' : 'zu Silvester', art = s => s.vor ? 'am Jahresanfang, also vorschüssig' : 'am Jahresende, also nachschüssig', T = v => tz(v);
  const endT = (s, r, n) => `\\dfrac{${T(r)}\\cdot ${s.vor ? qt(s.p) + '\\cdot ' : ''}(${qt(s.p)}^{${n}}-1)}{${T(s.p / 100)}}`;
  const rateT = (s, S, n) => `\\dfrac{${T(S)}\\cdot ${T(s.p / 100)}}{${s.vor ? qt(s.p) + '\\cdot ' : ''}(${qt(s.p)}^{${n}}-1)}`;

  /* Die sieben Fragen: vier zum Sparplan, drei nach der Nachricht über das Karriereende */
  function fragen(s) {
    const { wer, vor, S, n, p, q, E, EW, R, m, X, t, k, G, Gn, wahl } = s, L = [], ich = wer.key, Q = qt(p), i = p / 100, weniger = m < n;
    const neu = o => L.push({ wert: KLEIN, einheit: '€', tol: 1, hinweis: '', ...o, bekannt: o.bekannt.map(([wert, name]) => ({ wert, name })) }), eins = { hinweis: 'Auf eine Nachkommastelle gerundet genügt.', tol: .06 };
    /* 0: leichter Einstieg */
    [() => neu({ id: 'eingezahlt', wer: ich, frage: `Ich dachte an ${eur(E)} im Jahr. Wie viel zahle ich dann in den ${jahren(n)} insgesamt ein?`, soll: n * E, bekannt: [[E, 'die Zahlung für ein Jahr'], [S, 'das Ziel'], [(n - 1) * E, 'der Betrag für ein Jahr weniger'], [(n + 1) * E, 'der Betrag für ein Jahr mehr']],
        tipp: `Zinsen spielen hier noch keine Rolle. Es ist jedes Jahr derselbe Betrag.`, weg: `$${n}\\cdot ${T(E)}=${T(n * E)}$`, merke: `Mit ${eur(E)} im Jahr werden ${eur(n * E)} eingezahlt` }),
     () => neu({ id: 'luecke', wer: ich, frage: `Ich dachte an ${eur(E)} im Jahr. Wie viel fehlt mir nach ${jahren(n)} zum Ziel, wenn es gar keine Zinsen gäbe?`, soll: S - n * E, bekannt: [[n * E, 'der Betrag, den du einzahlst'], [S - E, 'der Betrag nach nur einer Zahlung'], [S, 'das ganze Ziel']].filter(b => b[0] !== S - n * E),
        tipp: `Rechne zuerst aus, wie viel in ${jahren(n)} eingezahlt wird.`, weg: `$${T(S)}-${n}\\cdot ${T(E)}=${T(S - n * E)}$`, merke: `Ohne Zinsen fehlen mit ${eur(E)} im Jahr ${eur(S - n * E)}` })][wahl[0]]();
    /* 1: eine einzelne Zahlung bis zum Ende; je nach Zahltag liegt sie ein Jahr länger */
    const nr = wahl[1] + 1, d = n - nr + (vor ? 1 : 0), W = E * q ** d;
    neu({ id: ['erste', 'zweite'][wahl[1]], wer: 'bank', frage: `Jede Zahlung liegt verschieden lange bei uns. Nehmen wir nur die ${['erste', 'zweite'][wahl[1]]}, also ${eur(E)}: Wie viel ist sie bei ${pz(p)} am Ende von Jahr ${n} wert?`, soll: W, bekannt: [[E * q ** (d - 1), 'der Wert, wenn das Geld ein Jahr kürzer liegt'], [E * q ** (d + 1), 'der Wert, wenn das Geld ein Jahr länger liegt'], [E * (1 + d * i), 'der Betrag ohne Zinsen auf die Zinsen'], [W - E, 'nur der Betrag der Zinsen'], [E * n, 'die Summe aller Zahlungen']],
      tipp: `Tippe links auf den Punkt dieser Zahlung: So viele Jahre liegt sie. Dann hilft $K_n=K_0\\cdot q^n$.`, weg: `$${T(E)}\\cdot ${Q}^{${d}}\\approx ${T(cent(W))}$`, merke: `Die ${['erste', 'zweite'][wahl[1]]} Zahlung liegt ${jahre(d)} und wird zu ${eur(cent(W))}` });
    /* 2: groß, Endwert aller Zahlungen */
    const F = faktor(q, n, false);
    neu({ id: 'endwert', wert: GROSS, wer: ich, frage: `Und alle Zahlungen zusammen? Jedes Jahr ${wann(s)} ${eur(E)}: Wie viel ist am Ende von Jahr ${n} auf dem Konto?`, soll: EW, bekannt: [[E * F * (vor ? 1 : q), 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [n * E, 'die Summe der Zahlungen ohne Zinsen'], [E * q ** n, 'der Wert einer einzigen Zahlung'], [n * E * q ** n, 'der Betrag, wenn alles schon heute eingezahlt wird'], [EW / q ** n, 'der Wert von heute'], [EW - n * E, 'nur der Betrag der Zinsen']],
      tipp: `Gesucht ist der Rentenendwert. Gezahlt wird ${art(s)}.`, weg: `$${endT(s, E, n)}\\approx ${T(cent(EW))}$`, merke: `${eur(E)} im Jahr ergeben nach ${jahren(n)} ${eur(cent(EW))}` });
    /* 3: leicht */
    [() => neu({ id: 'fehlt', wer: 'praktikantin', frage: `Reicht das? Wie viel fehlt mit den Zinsen noch bis zum Ziel?`, soll: S - EW, bekannt: [[S - n * E, 'der Betrag, der ohne Zinsen fehlt'], [EW, 'der Betrag, der dann da ist'], [EW - n * E, 'der Betrag der Zinsen']],
        tipp: `Wie viel am Ende da ist, hast du gerade bestimmt. Es steht im Notizblock.`, weg: `$${T(S)}-${T(cent(EW))}=${T(cent(S - cent(EW)))}$`, merke: `Mit ${eur(E)} im Jahr fehlen ${eur(cent(S - EW))}` }),
     () => neu({ id: 'zinsen', wer: 'praktikantin', frage: `Wie viel davon hat ${wer.name} gar nicht selbst eingezahlt, sondern von der Bank bekommen?`, soll: EW - n * E, bekannt: [[n * E, 'der Betrag, der eingezahlt wird'], [EW, 'das ganze Guthaben'], [S - EW, 'der Betrag, der zum Ziel fehlt']],
        tipp: `Vergleiche das Guthaben am Ende mit allem, was eingezahlt wird.`, weg: `$${T(cent(EW))}-${n}\\cdot ${T(E)}=${T(cent(cent(EW) - n * E))}$`, merke: `Davon sind ${eur(cent(EW - n * E))} Zinsen` })][wahl[3]]();

    /* ---------- die Karriere endet früher oder später ---------- */
    const v2 = o => neu({ zwei: true, ...o }), D = Math.abs(n - m);
    /* 4: leicht */
    [() => v2({ id: 'unterschied', wer: ich, frage: `Wie viel zahle ich dann insgesamt ${weniger ? 'weniger' : 'mehr'} ein als geplant?`, soll: D * R, bekannt: [[m * R, 'alles, was jetzt eingezahlt wird'], [n * R, 'alles, was geplant war'], [R, 'die Zahlung für ein Jahr']].filter(b => b[0] !== D * R),
        tipp: `Geplant waren ${jahre(n)}, jetzt sind es ${m}. In jedem Jahr sind es ${eur(R)}.`, weg: `$${D}\\cdot ${T(R)}=${T(D * R)}$`, merke: `Es werden ${eur(D * R)} ${weniger ? 'weniger' : 'mehr'} eingezahlt` }),
     () => v2({ id: 'zweijahre', wer: ich, frage: `Bis dahin heißt es weiter sparen. Wie viel habe ich nach den ersten ${jahren(k)} selbst eingezahlt?`, soll: k * R, bekannt: [[R, 'die Zahlung für ein Jahr'], [m * R, 'alles, was insgesamt eingezahlt wird'], [G, 'der Betrag mit den Zinsen']],
        tipp: `Gefragt sind nur die eigenen Zahlungen, ohne Zinsen.`, weg: `$${k}\\cdot ${T(R)}=${T(k * R)}$`, merke: `In ${jahren(k)} werden ${eur(k * R)} eingezahlt` })][wahl[4]]();
    /* 5: groß, Laufzeit oder Zahlung */
    const rn = S / faktor(q, m, vor), Y = X * i / (R * (vor ? q : 1)) + 1;
    [() => v2({ id: 'dauer', ...eins, einheit: 'Jahre', wert: GROSS, wer: 'chefin', frage: `Für die erste Zeit danach braucht ${wer.name} mindestens ${eur(X)}. Nach wie vielen Jahren ist so viel auf dem Konto, wenn jedes Jahr ${eur(R)} dazukommen?`, soll: t, bekannt: [[X / R, 'die Zeit ganz ohne Zinsen'], [Math.log(X * i / (R * (vor ? 1 : q)) + 1) / Math.log(q), 'die Zeit, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [Math.log(X / R) / Math.log(q), 'die Zeit für eine einzige Zahlung']].filter(b => Math.abs(b[0] - t) > .07),
        tipp: `Gegeben sind Rentenendwert, Zahlung und $q$, gesucht ist $n$. Gezahlt wird ${art(s)}. Löse zuerst nach $q^n$ auf.`, weg: `$${Q}^n=\\dfrac{${T(X)}\\cdot ${T(i)}}{${T(R)}${vor ? '\\cdot ' + Q : ''}}+1\\approx ${tz(Y, 5)}$. $n=\\log_{${Q}}(${tz(Y, 5)})\\approx ${tz(t, 2)}$`, merke: `Nach ${kurz(t, 1)}${NB}Jahren sind ${eur(X)} da` }),
     () => v2({ id: 'neuezahlung', wert: GROSS, wer: 'chefin', frage: `Hätten wir das nur früher gewusst! Welche Zahlung im Jahr hätte ${weniger ? 'es gebraucht' : 'gereicht'}, um schon mit ${jahren(m)} auf ${eur(S)} zu kommen?`.replace('schon mit', weniger ? 'schon in' : 'in'), soll: rn, bekannt: [[S / m, 'die Zahlung ganz ohne Zinsen'], [S / faktor(q, m, !vor), 'die Zahlung, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [s.r1, `die Zahlung bei ${jahren(n)}`], [R, 'die vereinbarte Zahlung']],
        tipp: `Gegeben sind Rentenendwert, $q$ und $n$, gesucht ist die Zahlung $r$. Gezahlt wird ${art(s)}.`, weg: `$${rateT(s, S, m)}\\approx ${T(cent(rn))}$`, merke: `Für ${eur(S)} in ${jahren(m)} wären ${eur(cent(rn))} im Jahr nötig` })][wahl[5]]();
    /* 6: leicht, ein Jahr weiter */
    [() => v2({ id: 'naechstes', wer: 'bank', frage: `Am Ende von Jahr ${k} stehen ${eur(G)} auf dem Konto. Wie viel sind es am Ende von Jahr ${k + 1}?`, soll: Gn, bekannt: [[G * q, 'der Betrag ohne die neue Zahlung'], [G + R, 'der Betrag ohne die Zinsen'], [vor ? G * q + R : (G + R) * q, 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird']],
        tipp: vor ? `Zuerst kommt zu Neujahr die neue Zahlung dazu. Dann gibt es auf alles ein Jahr Zinsen.` : `Zuerst gibt es ein Jahr Zinsen auf das Guthaben. Die neue Zahlung kommt erst zu Silvester dazu.`, weg: vor ? `$(${T(G)}+${T(R)})\\cdot ${Q}\\approx ${T(cent(Gn))}$` : `$${T(G)}\\cdot ${Q}+${T(R)}\\approx ${T(cent(Gn))}$`, merke: `Nach Jahr ${k + 1} sind ${eur(cent(Gn))} da` }),
     () => v2({ id: 'jahreszinsen', wer: 'bank', frage: `Am Ende von Jahr ${k} stehen ${eur(G)} auf dem Konto. Wie viele Euro Zinsen gibt es im Jahr danach?`, soll: vor ? (G + R) * i : G * i, bekannt: [[vor ? G * i : (G + R) * i, 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [Gn, 'das ganze Guthaben ein Jahr später'], [R * i, 'nur die Zinsen auf die neue Zahlung'], [G * q, 'das Guthaben mit Zinsen']].filter(b => Math.abs(b[0] - (vor ? (G + R) * i : G * i)) > 1.5),
        tipp: vor ? `Die neue Zahlung kommt schon zu Neujahr. Auch sie bringt das ganze Jahr Zinsen.` : `Die neue Zahlung kommt erst zu Silvester. In diesem Jahr bringt sie noch keine Zinsen.`, weg: vor ? `$(${T(G)}+${T(R)})\\cdot ${T(i)}\\approx ${T(cent((G + R) * i))}$` : `$${T(G)}\\cdot ${T(i)}\\approx ${T(cent(G * i))}$`, merke: `In Jahr ${k + 1} gibt es ${eur(cent(vor ? (G + R) * i : G * i))} Zinsen` })][wahl[6]]();
    return L;
  }

  /* ---------- Berichte ---------- */
  const nahe = (v, w) => Math.abs(v - w) <= Math.max(2, .002 * w), d0 = v => eur(Math.round(v), 0), pm = v => { const r = Math.round(v); return r ? (r > 0 ? '+' : '') + eur(r, 0) : 'genau'; };
  const gruppen = L => L.reduce((A, [v, t]) => { const g = A.find(o => Math.abs(o.v - v) < .006); if (g) g.t.push(t); else A.push({ v, t: [t] }); return A; }, []).sort((a, b) => a.v - b.v);

  /* Entscheidung 1: Zahlung im Jahr. am: was am Ende da ist */
  const werteRate = (s, x) => ({ x, stufe: stufe(x, s.r1), d: x - s.r1, am: x * s.f });
  function berichtRate(s, e) {
    const { wer, S, n, q, vor, f, r1, E } = s, { x, am } = e, gut = e.stufe === 'gut', wn = wer.name;
    const kopf = gut ? 'Genau die richtige Zahlung.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu viel gespart.' : 'Etwas zu wenig gespart.') : e.d > 0 ? 'Viel zu viel gespart.' : 'Viel zu wenig gespart.';
    const grund = gut ? '' : nahe(x, S / n) ? 'Das war Onkel Ralles Vorschlag. Er hat die Zinsen vergessen.' : nahe(x, S / (faktor(q, n, !vor))) ? `Diese Zahlung passt, wenn jedes Jahr ${vor ? 'zu Silvester' : 'zu Neujahr'} gezahlt wird. Hier wird aber ${wann(s)} gezahlt.` : nahe(x, E) ? `Mit diesem Betrag fehlt aber noch etwas, das war schon bei den Fragen zu sehen.` : e.d > 0 ? `So viel muss ${wn} gar nicht abgeben.` : 'Damit kommt nicht genug zusammen.';
    const satz = `Am Ende von Jahr ${n} sind ${d0(am)} da, davon ${d0(am - n * x)} Zinsen. ${Math.abs(am - S) < Math.max(1, 1e-5 * S) ? 'Das ist genau das Ziel.' : `Das sind ${d0(Math.abs(am - S))} ${am > S ? 'mehr als das' : 'weniger als das'} Ziel.`}`;
    const zeilen = gruppen([[x, 'deine Zahlung'], [r1, 'passende Zahlung'], [S / n, 'Onkel Ralle']]).map(({ v, t }) => [t.join(', '), eur(cent(v)), Math.abs(v * f - S) < Math.max(1, 1e-5 * S) ? 'genau' : pm(v * f - S), t.includes('deine Zahlung') ? 'deine' : t.includes('passende Zahlung') ? 'sgut' : '']);
    return { kopf, wahl: `${wn} zahlt jedes Jahr ${eur(x)} ein. ${grund}`, satz, titel: `Wie kommt ${wn} auf ${eur(S)}?`, spalten: ['', 'jedes Jahr', 'am Ziel vorbei'], zeilen, rechnung: `Gezahlt wird ${art(s)}. Nach $r$ umgestellt:<span class="rweg">$${rateT(s, S, n)}\\approx ${T(cent(r1))}$ €</span>` };
  }

  /* Entscheidung 2: Zusage für das neue Karriereende */
  const werteSumme = (s, x) => ({ x, stufe: stufe(x, s.soll), d: x - s.soll });
  function berichtSumme(s, e) {
    const { wer, S, n, m, q, vor, R, soll } = s, { x } = e, gut = e.stufe === 'gut', wn = wer.name;
    const kopf = gut ? 'Auf dich ist Verlass.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu viel versprochen.' : 'Etwas zu wenig versprochen.') : e.d > 0 ? 'Viel zu viel versprochen.' : 'Viel zu wenig versprochen.';
    const grund = gut ? '' : nahe(x, m * R) ? 'Das war Onkel Ralles Vorschlag. Er zählt nur, was eingezahlt wurde, und vergisst die Zinsen.' : nahe(x, S) || nahe(x, R * faktor(q, n, vor)) ? `So viel war nach ${jahren(n)} geplant. Jetzt sind es aber ${m}.` : nahe(x, S * m / n) ? `${m} von ${n} Jahren sind nicht einfach ${m} von ${n} Teilen: Die Zinsen kommen vor allem am Ende.` : nahe(x, R * faktor(q, m, !vor)) ? `Das wäre es, wenn jedes Jahr ${vor ? 'zu Silvester' : 'zu Neujahr'} gezahlt wird.` : e.d > 0 ? 'So viel kommt in der Zeit nicht zusammen.' : 'Auf dem Konto liegt mehr.';
    const satz = `Am Ende von Jahr ${m} liegen ${d0(soll)} auf dem Konto, davon ${d0(soll - m * R)} Zinsen. ${gut ? `Genau damit kann ${wn} planen.` : e.d > 0 ? `${wn} hat mit ${d0(e.d)} zu viel geplant.` : `${wn} hätte mit ${d0(-e.d)} mehr planen können.`}`;
    const zeilen = gruppen([[x, 'deine Zusage'], [soll, 'auf dem Konto'], [m * R, 'Onkel Ralle'], [S, 'altes Ziel']]).map(({ v, t }) => [t.join(', '), eur(cent(v)), pm(v - soll), t.includes('deine Zusage') ? 'deine' : t.includes('auf dem Konto') ? 'sgut' : '']);
    return { kopf, wahl: `Du sagst ${wn} ${eur(x)} zu. ${grund}`, satz, titel: `Was ist nach ${jahren(m)} da?`, spalten: ['', 'Betrag', 'am Konto vorbei'], zeilen, rechnung: `Gezahlt wird ${art(s)}.<span class="rweg">$${endT(s, R, m)}\\approx ${T(cent(soll))}$ €</span>` };
  }

  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.zahltag, f.ende, seed); }
  return { LEUTE, FAELLE, KLIENTEN: ABPFIFF, ZAHLEN, faktor, wann, ziehe, partie, fragen, rueckmeldung, stufe, cent, werteRate, berichtRate, werteSumme, berichtSumme };
})();
if (typeof module !== 'undefined') module.exports = Laeuft;
