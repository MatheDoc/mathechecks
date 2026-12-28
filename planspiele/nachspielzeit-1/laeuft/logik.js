'use strict';
/* Solange es läuft, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js, ../../nachspielzeit-gemeinsam/klienten.js und renten.js.
   Sparplan (Endwert): Ziel S am Ende von Jahr n, p und q wie immer. E: Zahlung, an die zuerst gedacht wird, EW ihr Endwert. r1: Zahlung, die genau S ergibt.
   Dann der Vertrag (Barwert): noch M Zahlungen zu A, heute B wert, am Ende V. Geboten wird X. Wer alles davon spart, hat S nach t Jahren.
   vor (Sparplan) und vorW (Vertrag): gezahlt wird zu Neujahr (vorschüssig), sonst zu Silvester. Heute ist Neujahr. */
const Laeuft = (() => {
  const { NB, zufall, eur, GROSS } = Kern, { ABPFIFF, jahre, jahren, pz, fak, qt, kurz } = Klienten, R = Renten, { stufe, fern, cent, rund, endwert, barwert, wann, art, T, EINS, nahe, d0, pm } = R;
  const LEUTE = { beraterin: 'Beraterin', bank: 'Bankberater', mila: 'Mila', rudi: 'Rudi', henk: 'Henk', ralle: 'Onkel Ralle', praktikantin: 'Praktikantin' };
  /* wer den Vertrag bezahlt: „der Verein“, „vom Verein“, „mit dem Verein“ */
  const ZAHLER = { mila: { der: 'der Verband', vom: 'vom Verband', dem: 'dem Verband' }, rudi: { der: 'die Plattenfirma', vom: 'von der Plattenfirma', dem: 'der Plattenfirma' }, henk: { der: 'der Verein', vom: 'vom Verein', dem: 'dem Verein' } }, gross = t => t[0].toUpperCase() + t.slice(1);
  const FAELLE = { zahltag: ['neujahr', 'silvester'], vertrag: ['neujahr', 'silvester'] };
  /* S in Tausend als [von, bis, Schritt]; e, a, x: Schritte für E, A und das Angebot */
  const ZAHLEN = { mila: { S: [120, 190, 10], e: 500, a: 500, x: 500 }, rudi: { S: [450, 700, 10], e: 1000, a: 1000, x: 1000 }, henk: { S: [1500, 2600, 100], e: 5000, a: 5000, x: 5000 } };

  /* Gezogen wird, bis jeder naheliegende Fehler außerhalb der Wertung liegt (README.md, „Zahlen“) */
  function ziehe(key, zahltag, vertrag, seed) {
    const wer = ABPFIFF.find(k => k.key === key), Z = ZAHLEN[key], z = zufall(seed), vor = zahltag === 'neujahr', vorW = vertrag === 'neujahr'; let abschlag;
    for (let i = 0; i < 200000; i++) {
      if (i % 4000 === 0) abschlag = (vorW ? z.aus(80, 93) : z.aus(76, 91)) / 100;   /* heutiger Wert gemessen an der Summe: breit gestreut gegen Schätzen */
      const S = 1000 * z.aus(...Z.S), n = z.aus(8, 11), p = z.aus(12, 24) / 4, q = fak(p), M = z.aus(5, n - 1), B1 = barwert(q, M, vorW); if (Math.abs(B1 / M - abschlag) > .012) continue;
      const f = endwert(q, n, vor), r1 = S / f, E = rund(r1 * z.aus(66, 88) / 100, Z.e), EW = E * f;
      if (![S / n, S / q ** n / n, E, S / q ** n, S / (f * q ** -n)].every(v => fern(v, r1))) continue;
      const A = rund(S / endwert(q, z.aus(25, 10 * M - 7) / 10, vorW), Z.a), t = R.dauert(S, A, q, vorW), B = A * B1, V = B * q ** M, X = rund(B * z.aus(70, 90) / 100, Z.x);
      if (t < 2.3 || t > M - .4 || Math.abs(t - Math.round(t)) < .12 || Math.abs(S / A - t) < .12 || Math.abs(R.dauert(S, A, q, !vorW) - t) < .07) continue;
      if (![M * A, X, V, M * A / q ** M, S].every(v => fern(v, B)) || Math.abs(V - S) < .02 * V) continue;
      return { wer, zahler: ZAHLER[key], zahltag, vertrag, vor, vorW, seed, S, n, p, q, f, r1, E, EW, M, A, B, V, X, t, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, zahltag, vertrag, seed]);
  }

  /* Die acht Fragen: vier zum Sparplan, vier zum Vertrag */
  function fragen(s) {
    const { wer, zahler, vor, vorW, S, n, p, q, E, EW, M, A, B, V, X, t, wahl } = s, L = [], ich = wer.key, Q = qt(p), i = p / 100, neu = o => L.push(R.frage(o));
    /* 0: leichter Einstieg */
    [() => neu({ id: 'eingezahlt', wer: ich, frage: `Ich dachte an ${eur(E)} im Jahr. Wie viel zahle ich dann in den ${jahren(n)} insgesamt ein?`, soll: n * E, bekannt: [[E, 'die Zahlung für ein Jahr'], [S, 'das Ziel'], [(n - 1) * E, 'der Betrag für ein Jahr weniger'], [(n + 1) * E, 'der Betrag für ein Jahr mehr']],
        tipp: `Zinsen spielen hier noch keine Rolle. Es ist jedes Jahr derselbe Betrag.`, weg: `$${n}\\cdot ${T(E)}=${T(n * E)}$`, merke: `Mit ${eur(E)} im Jahr werden ${eur(n * E)} eingezahlt` }),
     () => neu({ id: 'luecke', wer: ich, frage: `Ich dachte an ${eur(E)} im Jahr. Wie viel fehlt mir nach ${jahren(n)} zum Ziel, wenn es gar keine Zinsen gäbe?`, soll: S - n * E, bekannt: [[n * E, 'der Betrag, den du einzahlst'], [S - E, 'der Betrag nach nur einer Zahlung'], [S, 'das ganze Ziel']],
        tipp: `Rechne zuerst aus, wie viel in ${jahren(n)} eingezahlt wird.`, weg: `$${T(S)}-${n}\\cdot ${T(E)}=${T(S - n * E)}$`, merke: `Ohne Zinsen fehlen mit ${eur(E)} im Jahr ${eur(S - n * E)}` })][wahl[0]]();
    /* 1: eine einzelne Zahlung bis zum Ende; je nach Zahltag liegt sie ein Jahr länger */
    const nr = wahl[1] + 1, d = n - nr + (vor ? 1 : 0), W = E * q ** d, name = ['erste', 'zweite'][wahl[1]];
    neu({ id: name, wer: 'bank', frage: `Mit Zinsen wird es mehr! Alle Zahlungen kommen gleich dran. Zum Aufwärmen nehmen wir nur die ${name}, also ${eur(E)}: Wie viel ist sie bei ${pz(p)} am Ende von Jahr ${n} wert?`, soll: W, bekannt: [[E * q ** (d - 1), 'der Wert, wenn das Geld ein Jahr kürzer liegt'], [E * q ** (d + 1), 'der Wert, wenn das Geld ein Jahr länger liegt'], [E * (1 + d * i), 'der Betrag ohne Zinsen auf die Zinsen'], [W - E, 'nur der Betrag der Zinsen'], [E * n, 'die Summe aller Zahlungen'], [EW, 'der Wert aller Zahlungen zusammen']],
      tipp: `Eine einzelne Zahlung ist noch keine Rente. Tippe links auf ihren Punkt: So viele Jahre liegt sie. Dann hilft $K_n=K_0\\cdot q^n$.`, weg: `$${T(E)}\\cdot ${Q}^{${d}}\\approx ${T(cent(W))}$`, merke: `Die ${name} Zahlung liegt ${jahre(d)} und wird zu ${eur(cent(W))}` });
    /* 2: groß, Endwert aller Zahlungen */
    neu({ id: 'endwert', wert: GROSS, wer: ich, frage: `Und jetzt alle Zahlungen zusammen: Jedes Jahr ${wann(vor)} kommen ${eur(E)} aufs Konto. Wie viel ist am Ende von Jahr ${n} da?`, soll: EW, bekannt: [[E * endwert(q, n, !vor), 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [n * E, 'die Summe der Zahlungen ohne Zinsen'], [E * q ** n, 'der Wert einer einzigen Zahlung'], [n * E * q ** n, 'der Betrag, wenn alles schon heute eingezahlt wird'], [EW / q ** n, 'der Wert von heute (Barwert)'], [EW - n * E, 'nur der Betrag der Zinsen']],
      tipp: `Gefragt ist nach dem Ende, also nach dem Rentenendwert. Gezahlt wird ${art(vor)}.`, weg: `$${R.endT(p, E, n, vor)}\\approx ${T(cent(EW))}$`, merke: `${eur(E)} im Jahr ergeben nach ${jahren(n)} ${eur(cent(EW))}` });
    /* 3: leicht */
    [() => neu({ id: 'fehlt', wer: 'praktikantin', frage: `Reicht das? Wie viel fehlt mit den Zinsen noch bis zum Ziel?`, soll: S - EW, bekannt: [[S - n * E, 'der Betrag, der ohne Zinsen fehlt'], [EW, 'der Betrag, der dann da ist'], [EW - n * E, 'der Betrag der Zinsen']],
        tipp: `Wie viel am Ende da ist, hast du gerade bestimmt. Es steht im Notizblock.`, weg: `$${T(S)}-${T(cent(EW))}=${T(cent(S - cent(EW)))}$`, merke: `Mit ${eur(E)} im Jahr fehlen ${eur(cent(S - EW))}` }),
     () => neu({ id: 'zinsen', wer: 'praktikantin', frage: `Wie viel davon hat ${wer.name} gar nicht selbst eingezahlt, sondern von der Bank bekommen?`, soll: EW - n * E, bekannt: [[n * E, 'der Betrag, der eingezahlt wird'], [EW, 'das ganze Guthaben'], [S - EW, 'der Betrag, der zum Ziel fehlt']],
        tipp: `Vergleiche das Guthaben am Ende mit allem, was eingezahlt wird.`, weg: `$${T(cent(EW))}-${n}\\cdot ${T(E)}=${T(cent(cent(EW) - n * E))}$`, merke: `Davon sind ${eur(cent(EW - n * E))} Zinsen` })][wahl[3]]();

    /* ---------- der Vertrag soll abgelöst werden ---------- */
    const v2 = o => neu({ zwei: true, ...o });
    /* 4: leicht */
    [() => v2({ id: 'vertragssumme', wer: ich, frage: `Und wenn ich ablehne? Wie viel bekomme ich ${zahler.vom} dann noch insgesamt?`, soll: M * A, bekannt: [[A, 'die Zahlung für ein Jahr'], [X, 'das Angebot'], [M * A - X, 'der Unterschied zum Angebot'], [n * A, 'der Betrag für die Jahre im Sparplan']],
        tipp: `Der Vertrag steht links. Zinsen spielen hier noch keine Rolle.`, weg: `$${M}\\cdot ${T(A)}=${T(M * A)}$`, merke: `Der Vertrag bringt noch ${M} mal ${eur(A)}, zusammen ${eur(M * A)}` }),
     () => v2({ id: 'abstand', wer: ich, frage: `Wie viel weniger ist das Angebot als alle Zahlungen, die ich ${zahler.vom} noch bekommen würde?`, soll: M * A - X, bekannt: [[M * A, 'alle Zahlungen zusammen'], [X, 'das Angebot'], [Math.abs(X - A), 'der Unterschied zu einer Zahlung']],
        tipp: `Rechne zuerst alle Zahlungen aus dem Vertrag zusammen. Zinsen spielen hier noch keine Rolle.`, weg: `$${M}\\cdot ${T(A)}-${T(X)}=${T(M * A - X)}$`, merke: `Das Angebot liegt ${eur(M * A - X)} unter der Summe aller Zahlungen` })][wahl[4]]();
    /* 5: groß, noch einmal Endwert, damit danach heute und Ende auseinanderzuhalten sind */
    const plan = `Angenommen, ${wer.name} lehnt ab und spart alles, was noch kommt: jedes Jahr ${wann(vorW)} ${eur(A)}.`;
    [() => v2({ id: 'dauer', ...EINS, wert: GROSS, wer: 'beraterin', frage: `${plan} Nach wie vielen Jahren sind die ${eur(S)} beisammen?`, soll: t, bekannt: [[S / A, 'die Zeit ganz ohne Zinsen'], [R.dauert(S, A, q, !vorW), 'die Zeit, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [R.reicht(S, A, q, vorW), 'die Zeit, die das Geld reichen würde (Barwert)'], [Math.log(S / A) / Math.log(q), 'die Zeit für eine einzige Zahlung'], [M, 'die Zeit, die der Vertrag noch läuft']],
        tipp: `Das Ziel liegt am Ende, es ist der Rentenendwert. Gesucht ist $n$, gezahlt wird ${art(vorW)}. Löse zuerst nach $q^n$ auf.`, weg: R.endZeit(p, S, A, vorW, t), merke: `Mit ${eur(A)} im Jahr sind ${eur(S)} nach ${kurz(t, 1)}${NB}Jahren da` }),
     () => v2({ id: 'vertragsende', wert: GROSS, wer: 'beraterin', frage: `${plan} Wie viel ist dann am Ende des Vertrags auf dem Konto?`, soll: V, bekannt: [[M * A, 'die Summe der Zahlungen ohne Zinsen'], [A * endwert(q, M, !vorW), 'der Betrag, wenn zum anderen Zeitpunkt im Jahr gezahlt wird'], [B, 'der Wert von heute (Barwert)'], [A * endwert(q, n, vorW), 'der Betrag nach den Jahren aus dem Sparplan'], [A * q ** M, 'der Wert einer einzigen Zahlung'], [X * q ** M, 'das Angebot mit Zinsen'], [V - M * A, 'nur der Betrag der Zinsen']],
        tipp: `Gefragt ist nach dem Ende, also nach dem Rentenendwert. Gezahlt wird ${art(vorW)}, und zwar ${jahre(M)} lang.`, weg: `$${R.endT(p, A, M, vorW)}\\approx ${T(cent(V))}$`, merke: `Alles gespart sind am Ende des Vertrags ${eur(cent(V))} da` })][wahl[5]]();
    /* 6: leicht, eine einzelne Zahlung auf heute bezogen */
    const e = wahl[6] ? vorW ? M - 1 : M : 1, welche = wahl[6] ? 'letzte' : vorW ? 'zweite' : 'erste', H = A / q ** e;
    v2({ id: wahl[6] ? 'letztewert' : 'naechstewert', wer: 'bank', frage: `Das Angebot gibt es aber heute, und Geld von später ist heute weniger wert. Nehmen wir nur die ${welche} Zahlung, also ${eur(A)}: Wie viel ist sie bei ${pz(p)} heute wert?`, soll: H, bekannt: [[A * q ** e, 'der Wert, wenn das Geld in die Zukunft statt zurück gerechnet wird'], [A / q ** (e + 1), 'der Wert, wenn das Geld ein Jahr später kommt'], [e > 1 ? A / q ** (e - 1) : A, 'der Wert, wenn das Geld ein Jahr früher kommt'], [A * (1 - e * i), 'der Betrag, wenn die Zinsen einfach abgezogen werden'], [A - H, 'nur der Unterschied']],
      tipp: `Tippe links auf den Punkt dieser Zahlung: In so vielen Jahren kommt sie. Dann hilft $K_n=K_0\\cdot q^n$, gesucht ist $K_0$.`, weg: `$${T(A)}:${Q}^{${e}}\\approx ${T(cent(H))}$`, merke: `Die ${welche} Zahlung kommt in ${jahren(e)} und ist heute ${eur(cent(H))} wert` });
    /* 7: leicht, das Angebot auf dem Konto */
    v2({ id: 'angebotzins', wer: 'praktikantin', frage: `Und wenn ${wer.name} das Angebot annimmt und die ${eur(X)} zur Bank bringt? Wie viele Euro Zinsen gibt es dann im ersten Jahr?`, soll: X * i, bekannt: [[X * q, 'das Angebot mit den Zinsen zusammen'], [A * i, 'nur die Zinsen auf eine Zahlung aus dem Vertrag'], [A, 'die Zahlung aus dem Vertrag'], [M * X * i, 'der Betrag für alle Jahre ohne Zinsen auf die Zinsen']],
      tipp: `Gesucht sind ${pz(p)} vom Angebot.`, weg: `$${T(X)}\\cdot ${T(i)}=${T(cent(X * i))}$`, merke: `Das Angebot bringt im ersten Jahr ${eur(cent(X * i))} Zinsen` });
    return L;
  }

  /* ---------- Berichte ---------- */
  /* Entscheidung 1: Zahlung im Jahr. am: was am Ende da ist */
  const werteRate = (s, x) => ({ x, stufe: stufe(x, s.r1), d: x - s.r1, am: x * s.f });
  function berichtRate(s, e) {
    const { wer, S, n, q, p, vor, f, r1, E } = s, { x, am } = e, gut = e.stufe === 'gut', wn = wer.name;
    const kopf = gut ? 'Genau die richtige Zahlung.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu viel gespart.' : 'Etwas zu wenig gespart.') : e.d > 0 ? 'Viel zu viel gespart.' : 'Viel zu wenig gespart.';
    const grund = gut ? '' : nahe(x, S / n) ? 'Das war Onkel Ralles Vorschlag. Er hat die Zinsen vergessen.' : nahe(x, S / endwert(q, n, !vor)) ? `Diese Zahlung passt, wenn jedes Jahr ${wann(!vor)} gezahlt wird. Hier wird aber ${wann(vor)} gezahlt.` : nahe(x, S / barwert(q, n, vor)) ? 'Das kommt heraus, wenn das Ziel schon heute auf dem Konto wäre (Barwert). Es soll aber erst am Ende da sein.' : nahe(x, E) ? `Mit diesem Betrag fehlt aber noch etwas, das war schon bei den Fragen zu sehen.` : e.d > 0 ? `So viel muss ${wn} gar nicht abgeben.` : 'Damit kommt nicht genug zusammen.';
    const satz = `Am Ende von Jahr ${n} sind ${d0(am)} da, davon ${d0(am - n * x)} Zinsen. ${Math.abs(am - S) < Math.max(1, 1e-5 * S) ? 'Das ist genau das Ziel.' : `Das sind ${d0(Math.abs(am - S))} ${am > S ? 'mehr als das' : 'weniger als das'} Ziel.`}`;
    const zeilen = R.tabelle([[x, 'deine Zahlung'], [r1, 'passende Zahlung'], [S / n, 'Onkel Ralle']], v => Math.abs(v * f - S) < Math.max(1, 1e-5 * S) ? 'genau' : pm(v * f - S), 'deine Zahlung', 'passende Zahlung');
    return { kopf, wahl: `${wn} zahlt jedes Jahr ${eur(x)} ein. ${grund}`, satz, titel: `Wie kommt ${wn} auf ${eur(S)}?`, spalten: ['', 'jedes Jahr', 'am Ziel vorbei'], zeilen, rechnung: `Das Ziel ist der Rentenendwert, gezahlt wird ${art(vor)}. Nach $r$ umgestellt:<span class="rweg">$${R.endRateT(p, S, n, vor)}\\approx ${T(cent(r1))}$ €</span>` };
  }

  /* Entscheidung 2: Grenze für die Ablösung */
  const werteGrenze = (s, x) => ({ x, stufe: stufe(x, s.B), d: x - s.B, konto: R.konto(x, s.A, s.q, s.M, s.vorW) });
  function berichtGrenze(s, e) {
    const { wer, zahler, A, M, q, p, vorW, B, V, X } = s, { x, konto: k } = e, gut = e.stufe === 'gut', wn = wer.name, Der = gross(zahler.der);
    const kopf = gut ? 'Genau die richtige Grenze.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu hoch angesetzt.' : 'Etwas zu niedrig angesetzt.') : e.d > 0 ? 'Viel zu hoch angesetzt.' : 'Viel zu niedrig angesetzt.';
    const grund = gut ? 'Ab hier lohnt sich das Angebot.' : nahe(x, M * A) ? 'Das war Onkel Ralles Vorschlag. Er tut so, als wäre alles Geld schon heute da.' : nahe(x, X) ? `Das ist nur, was ${zahler.der} bietet.` : nahe(x, A * barwert(q, M, !vorW)) ? `Diese Grenze passt, wenn ${wann(!vorW)} gezahlt wird. ${Der} zahlt aber ${wann(vorW)}.` : nahe(x, V) ? 'So viel ist es erst am Ende des Vertrags (Endwert). Gefragt war der Wert von heute (Barwert).' : e.d > 0 ? 'Damit lehnst du auch gute Angebote ab.' : 'Damit verschenkst du Geld.';
    const satz = k.voll < M ? `Angelegt reicht der Betrag nur für ${k.voll} von ${M} Zahlungen. Mit dem Vertrag stünde ${wn} besser da.` : k.rest ? `Angelegt reicht der Betrag für alle ${M} Zahlungen, und am Ende sind noch ${d0(k.rest)} übrig. ${Der} müsste also mehr zahlen, als der Vertrag wert ist.` : `Angelegt reicht der Betrag genau für alle ${M} Zahlungen. ${wn} ist es dann egal, ob Vertrag oder Ablösung.`;
    const zeilen = R.tabelle([[x, 'deine Grenze'], [B, 'heute wert'], [M * A, 'Onkel Ralle'], [X, 'Angebot']], v => pm(v - B), 'deine Grenze', 'heute wert');
    return { kopf, wahl: `${wn} nimmt ab ${eur(x)} an. ${grund}`, satz, titel: 'Was ist der Vertrag heute wert?', spalten: ['', 'Betrag', 'am Wert vorbei'], zeilen, rechnung: `Gefragt ist der Rentenbarwert, gezahlt wird ${art(vorW)}.<span class="rweg">$${R.barT(p, A, M, vorW)}\\approx ${T(cent(B))}$ €</span>` };
  }

  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.zahltag, f.vertrag, seed); }
  return { LEUTE, FAELLE, KLIENTEN: ABPFIFF, ZAHLEN, wann, gross, ziehe, partie, fragen, rueckmeldung: R.rueckmeldung, stufe, cent, werteRate, berichtRate, werteGrenze, berichtGrenze };
})();
if (typeof module !== 'undefined') module.exports = Laeuft;
