'use strict';
/* Die Eröffnung, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../nachspielzeit-gemeinsam/klienten.js.
   Bezeichnungen: A höchste Zahlung im Jahr, n Laufzeit, q Zinsfaktor, K0 höchster Kredit; B der Kredit im Vertrag, n2 seine Laufzeit, soll die Zahlung dazu.
   Kleiner Kredit mit Tilgungsplan über drei Jahre: G, Zinssatz pm, Zahlung Am, plan = Zeilen [Restschuld am Anfang, Zinsen, Tilgung, Annuität, Restschuld am Ende]. */
const Eroeffnung = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { LEBEN, jahre, jahren, pz, fak, qt, kurz } = Klienten;
  const LEUTE = { beraterin: 'Beraterin', bank: 'Bankberater', juna: 'Juna', bo: 'Bo', viktor: 'Viktor', ralle: 'Onkel Ralle', praktikantin: 'Praktikantin' };
  /* reicht: Der höchste Kredit deckt, was fehlt, der Vertrag läuft kürzer. knapp: Er reicht nicht, die Bank verlängert die Laufzeit. */
  const FAELLE = { kredit: ['reicht', 'knapp'] };
  /* A in A-Schritten, B gerundet auf b, G Preis der Anschaffung, aw Schritt für runde Zahlungen */
  const ZAHLEN = {
    cafe: { A: [7000, 10000, 500], n: [7, 12], b: 1000, G: [6000, 12000, 1000], aw: 100 },
    fitness: { A: [26000, 38000, 1000], n: [10, 17], b: 5000, G: [18000, 36000, 3000], aw: 500 },
    hotel: { A: [230000, 330000, 10000], n: [13, 20], b: 50000, G: [60000, 90000, 5000], aw: 5000 },
  };
  const SEHR = .002, NOCH = .05;   /* sehr gut und brauchbar: höchstens so weit neben der Lösung, als Anteil */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + .01 ? 'gut' : d <= NOCH * soll + .01 ? 'brauchbar' : 'daneben'; };
  const fern = (v, soll, um = 1.08 * NOCH) => Math.abs(v - soll) > um * soll, cent = x => Math.round(x * 100 + 1e-7) / 100, rund = (x, s) => Math.round(x / s) * s;
  const faktor = (q, n) => q ** n * (q - 1) / (q ** n - 1), rest = (K, q, A, k) => K * q ** k - A * (q ** k - 1) / (q - 1), dauer = (K, q, A) => A > K * (q - 1) ? Math.log(A / (A - K * (q - 1))) / Math.log(q) : Infinity;

  /* Gezogen wird, bis jeder naheliegende Fehler außerhalb der Wertung liegt (README.md, „Zahlen“) */
  function ziehe(key, kredit, seed) {
    const laden = LEBEN.find(p => p.key === key), Z = ZAHLEN[key], z = zufall(seed), knapp = kredit === 'knapp';
    for (let i = 0; i < 100000; i++) {
      const A = z.aus(...Z.A), n = z.aus(...Z.n), p = z.einer([3.5, 3.75, 4, 4.25, 4.5, 4.75, 5, 5.25, 5.5, 5.75, 6]), q = fak(p), K0 = A / faktor(q, n), bauch1 = n * A;
      if (![bauch1, A * (q ** n - 1) / (q - 1), bauch1 / (1 + n * p / 100), bauch1 * (1 - n * p / 100), A / (q - 1), A * q ** n].every(v => fern(v, K0))) continue;
      const B = rund(K0 * z.aus(knapp ? 108 : 70, knapp ? 128 : 92) / 100, Z.b), n2 = knapp ? n + z.aus(2, 8) : n - z.aus(1, 4), soll = B * faktor(q, n2); if (n2 < 5 || soll > .96 * A) continue;
      const bauch2 = B / n2 + B * p / 100;
      if (![bauch2, B / n2, B * q ** n2 / n2, B * faktor(q, n), A, B * p / 100, B / n2 * q].every(v => fern(v, soll))) continue;
      /* was der Laden kostet: Kaufpreis und Umbau, abzüglich des eigenen Geldes, ergeben B */
      const E = rund(B * z.aus(20, 45) / 100, Z.b), U = rund(B * z.aus(12, 25) / 100, Z.b), P = B + E - U; if (U < Z.b || E === U || U === P) continue;
      /* kleiner Kredit für die Anschaffung */
      const G = z.aus(...Z.G), pm = z.einer([4, 5, 6, 7, 8].filter(v => v !== p)), Am = Math.ceil(G * faktor(fak(pm), 3) / 10) * 10, plan = []; let R = G;
      for (let j = 0; j < 3; j++) { const zi = cent(R * pm / 100), a = j < 2 ? Am : cent(R + zi), t = cent(a - zi), e = cent(R - t); plan.push([R, zi, t, a, e]); R = e; }
      if (Am - plan[2][3] < 1) continue;
      /* Nebenfragen im zweiten Teil: gewünschte Zahlung aw, Angebot einer anderen Bank mit n3 Zahlungen x */
      const aw = rund(A * z.aus(70, 96) / 100, Z.aw), t1 = aw - B * p / 100, nw = dauer(B, q, aw); if (!isFinite(nw) || nw < 4 || nw > 30 || Math.abs(nw - n2) < 1 || Math.abs(nw - Math.round(nw)) < .08 || !fern(aw, soll) || aw >= A || Math.abs(B / aw - nw) < .5 || t1 < .15 * aw || !fern(t1, B * p / 100)) continue;
      const n3 = n2 + z.aus(4, 9), p3 = p + z.einer([.5, .75, 1]), x = rund(B * faktor(fak(p3), n3), Z.aw / 10), zg = n3 * x - B; if (!fern(x, soll) || x === aw) continue;
      return { laden, kredit, seed, A, n, p, q, K0, bauch1, B, n2, soll, bauch2, E, U, P, G, pm, Am, plan, aw, t1, nw, n3, x, zg, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, kredit, seed]);
  }

  const schreibe = (v, f) => f.einheit === '€' ? eur(v) : f.einheit ? kurz(v, 2) + NB + f.einheit : kurz(v, 4);
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe, nah: (q, w, x) => q.einheit === '€' ? Math.max(.06, q.tol, 2e-5 * Math.abs(x)) : .06,
    knapp: (q, w) => Math.abs(w - q.soll) <= .01 * q.soll ? 'Das ist knapp daneben. Rechne mit ungerundeten Zwischenwerten.' : '' });

  /* Die acht Fragen: vier vor dem Kredit (drei davon am Tilgungsplan), vier zum Vertrag */
  function fragen(s) {
    const { laden, p, q, B, E, U, P, G, pm, Am, plan, aw, t1, nw, n3, x, zg, wahl } = s, T = [], ich = laden.wer, [z1, z2, z3] = plan, D = laden.ding, zi = B * p / 100;
    const neu = o => T.push({ wert: KLEIN, einheit: '€', tol: .5, hinweis: '', ...o, bekannt: o.bekannt.map(([wert, name]) => ({ wert, name })) }), t = v => tz(v);
    /* 0: leichter Einstieg */
    [() => neu({ id: 'kosten', wer: ich, frage: `Einmal alles zusammen, ich setze mich schon mal hin: Wie viel kosten Kauf und Umbau?`, soll: P + U, bekannt: [[P, 'nur der Kaufpreis'], [U, 'nur der Umbau'], [B, 'der Betrag, der nach Abzug des eigenen Geldes fehlt']],
        tipp: `Beide Beträge stehen links. Das eigene Geld spielt hier noch keine Rolle.`, weg: `$${t(P)}+${t(U)}=${t(P + U)}$`, merke: `Kauf und Umbau kosten ${eur(P + U)}` }),
     () => neu({ id: 'fehlt', wer: ich, frage: `Mein Erspartes kommt komplett rein, bis auf ein Trinkgeld. Ach was, das auch. Wie viel fehlt mir dann noch für Kauf und Umbau?`, soll: B, bekannt: [[P + U, 'der Preis ohne das eigene Geld'], [Math.abs(P - E), 'der Betrag ohne den Umbau'], [P + U + E, 'die Summe aller drei Beträge']],
        tipp: `Zähle Kauf und Umbau zusammen und zieh das eigene Geld ab.`, weg: `$${t(P)}+${t(U)}-${t(E)}=${t(B)}$`, merke: `Für Kauf und Umbau fehlen ${eur(B)}` })][wahl[0]]();
    /* 1: erste Zeile im Tilgungsplan */
    const c = { tol: .05, hinweis: 'Auf den Cent genau.' };
    [() => neu({ ...c, id: 'zinsen', wer: 'beraterin', frage: `Fangen wir klein an, mit dem kleinen Kredit für ${D}. Wie viele Euro Zinsen fallen im ersten Jahr an?`, soll: z1[1], bekannt: [[z1[2], 'der Teil der Zahlung, der die Schulden senkt'], [Am, 'die ganze Zahlung'], [cent(G * fak(pm)), 'der Kredit mit den Zinsen zusammen'], [z1[4], 'die Restschuld nach einem Jahr']],
        tipp: `Im ersten Jahr wird der ganze Kredit verzinst: ${pz(pm)} von ${eur(G)}.`, weg: `$${t(G)}\\cdot ${t(pm / 100)}=${t(z1[1])}$`, merke: `Im ersten Jahr kostet der kleine Kredit ${eur(z1[1])} Zinsen` }),
     () => neu({ ...c, id: 'tilgung', wer: 'beraterin', frage: `Fangen wir klein an, mit dem kleinen Kredit für ${D}. Die Bank bekommt jährlich ${eur(Am)}. Wie viel davon senkt im ersten Jahr wirklich die Schulden?`, soll: z1[2], bekannt: [[z1[1], 'nur der Betrag der Zinsen'], [Am, 'die ganze Zahlung'], [z1[4], 'die Restschuld nach einem Jahr'], [cent(Am + z1[1]), 'die Zahlung mit den Zinsen zusammen']],
        tipp: `Dieser Teil heißt Tilgung. Von der Zahlung gehen zuerst die Zinsen ab: ${pz(pm)} von ${eur(G)}.`, weg: `Zinsen: $${t(G)}\\cdot ${t(pm / 100)}=${t(z1[1])}$. Tilgung: $${t(Am)}-${t(z1[1])}=${t(z1[2])}$.`, merke: `Im ersten Jahr werden ${eur(z1[2])} vom kleinen Kredit getilgt` })][wahl[1]]();
    /* 2: groß, zweite Zeile */
    const alt = cent(z1[4] - z1[2]);
    neu({ ...c, hinweis: '', id: 'zeile', wert: GROSS, wer: 'bank', felder: ['Zinsen', 'Tilgung', 'Restschuld am Ende'], frage: `Verzeihung, unser Drucker hat nach der ersten Zeile aufgegeben. Wie geht die zweite weiter, auf den Cent genau?`, soll: [z2[1], z2[2], z2[4]],
      bekannt: [[[z1[1], z1[2], z1[4]], 'die Werte der ersten Zeile'], [[z1[1], z1[2], alt], 'Werte mit den Zinsen vom Anfang']],
      tipp: `Verzinst wird nur noch die Restschuld von ${eur(z1[4])}. Was von ${eur(Am)} nach den Zinsen übrig ist, tilgt.`,
      weg: `Zinsen: $${t(z1[4])}\\cdot ${t(pm / 100)}\\approx ${t(z2[1])}$. Tilgung: $${t(Am)}-${t(z2[1])}=${t(z2[2])}$. Restschuld: $${t(z1[4])}-${t(z2[2])}=${t(z2[4])}$.`, merke: `Nach zwei Jahren sind vom kleinen Kredit noch ${eur(z2[4])} offen` });
    /* 3: Abschluss des Plans */
    const zs = cent(z1[1] + z2[1] + z3[1]);
    [() => neu({ ...c, id: 'schluss', wer: ich, frage: `Und im dritten Jahr mache ich den Deckel drauf. Wie viel muss ich dann noch zahlen, damit alles weg ist?`, soll: z3[3], bekannt: [[Am, 'die Zahlung der ersten beiden Jahre'], [z3[0], 'nur die Restschuld, noch ohne Zinsen'], [z3[1], 'nur der Betrag der Zinsen']],
        tipp: `Im letzten Jahr wird die ganze Restschuld getilgt. Dazu kommen die Zinsen für dieses Jahr.`, weg: `Zinsen: $${t(z3[0])}\\cdot ${t(pm / 100)}\\approx ${t(z3[1])}$. Letzte Zahlung: $${t(z3[0])}+${t(z3[1])}=${t(z3[3])}$.`, merke: `Die letzte Zahlung für den kleinen Kredit beträgt ${eur(z3[3])}` }),
     () => neu({ ...c, id: 'zinssumme', wer: ich, frage: `Jetzt ist der Plan komplett. Wie viele Euro Zinsen kostet mich der Spaß in allen drei Jahren zusammen?`, soll: zs, bekannt: [[z1[1], 'nur der Betrag für das erste Jahr'], [cent(3 * z1[1]), 'dreimal der Betrag für das erste Jahr'], [cent(G + zs), 'die Summe aller drei Zahlungen']],
        tipp: `Zähle die Spalte mit den Zinsen zusammen.`, weg: `$${t(z1[1])}+${t(z2[1])}+${t(z3[1])}=${t(zs)}$`, merke: `Der kleine Kredit kostet insgesamt ${eur(zs)} Zinsen` })][wahl[3]]();

    /* ---------- der Vertrag ---------- */
    const v2 = o => neu({ zwei: true, ...o });
    /* 4: Zinsen oder Tilgung im ersten Jahr, Zwischenschritt für die Laufzeit */
    [() => v2({ id: 'zinsen1', wer: 'beraterin', frage: `Bevor wir über Zahlungen reden: Wie viele Euro Zinsen verlangt die Bank für diesen Kredit allein im ersten Jahr?`, soll: zi, bekannt: [[B * q, 'der Kredit mit den Zinsen zusammen'], [zi * 10, 'zehnmal so viel wie die Zinsen']],
        tipp: `Im ersten Jahr wird der ganze Kredit verzinst.`, weg: `$${t(B)}\\cdot ${t(p / 100)}=${t(zi)}$`, merke: `Im ersten Jahr verlangt die Bank ${eur(zi)} Zinsen` }),
     () => v2({ id: 'tilgung1', wer: 'beraterin', frage: `${laden.person} würde gern ${eur(aw)} im Jahr zahlen. Wie viel davon senkt im ersten Jahr wirklich die Schulden?`, soll: t1, bekannt: [[zi, 'nur der Betrag der Zinsen'], [aw, 'die ganze Zahlung'], [B - t1, 'die Restschuld nach einem Jahr']],
        tipp: `Gesucht ist die Tilgung $T_1$. Von der Zahlung gehen zuerst die Zinsen ab.`, weg: `Zinsen: $${t(B)}\\cdot ${t(p / 100)}=${t(zi)}$. Tilgung: $T_1=${t(aw)}-${t(zi)}=${t(t1)}$.`, merke: `Von ${eur(aw)} senken im ersten Jahr ${eur(t1)} die Schulden` })][wahl[4]]();
    /* 5: groß, Laufzeit mit A = T1 · q^n */
    v2({ id: 'dauer', wert: GROSS, einheit: 'Jahre', tol: .06, hinweis: 'Auf eine Nachkommastelle gerundet genügt.', wer: ich, frage: `Angenommen, ich zahle jedes Jahr genau ${eur(aw)}. Nach wie vielen Jahren bin ich schuldenfrei?`, soll: nw, bekannt: [[B / aw, 'die Zeit ohne Zinsen'], [aw / t1, 'das Verhältnis von Zahlung und Tilgung'], [B / t1, 'die Zeit, wenn die Tilgung nie wächst']],
      tipp: `Bestimme zuerst die Tilgung im ersten Jahr: $T_1=A-K_0\\cdot \\frac{p}{100}$. Dann hilft $A=T_1\\cdot q^n$.`, weg: `$T_1=${t(aw)}-${t(B)}\\cdot ${t(p / 100)}=${t(t1)}$. $${qt(p)}^n=\\frac{${t(aw)}}{${t(t1)}}$. $n=\\log_{${qt(p)}}(\\frac{${t(aw)}}{${t(t1)}})\\approx ${tz(nw, 2)}$`, merke: `Mit ${eur(aw)} im Jahr dauert es ${kurz(nw, 1)}${NB}Jahre` });
    /* 6: leicht, anderes Angebot */
    [() => v2({ id: 'gesamt', wer: 'praktikantin', frage: `Eine andere Bank wirbt so: „Derselbe Kredit, ${zahl(n3)}${NB}Jahre lang nur ${eur(x)}!“ Das klingt nach wenig. Wie viele Euro Zinsen zahlt man da insgesamt?`, soll: zg, bekannt: [[n3 * x, 'die Summe aller Zahlungen'], [n3 * zi, 'der Betrag ohne die sinkende Restschuld']],
        tipp: `Zähle alle Zahlungen zusammen. Was über den Kredit hinausgeht, sind Zinsen.`, weg: `$${zahl(n3)}\\cdot ${t(x)}-${t(B)}=${t(zg)}$`, merke: `Die andere Bank nimmt insgesamt ${eur(zg)} Zinsen` }),
     () => v2({ id: 'rate', wer: 'praktikantin', frage: `Eine andere Bank wirbt so: „Derselbe Kredit, ${zahl(n3)} gleiche Zahlungen, insgesamt nur ${eur(zg)} Zinsen!“ Wie viel wäre das im Jahr?`, soll: x, bekannt: [[zg / n3, 'nur der Anteil der Zinsen'], [B / n3, 'nur der Anteil des Kredits'], [B + zg, 'die Summe aller Zahlungen']],
        tipp: `Alle Zahlungen zusammen ergeben den Kredit und sämtliche Zinsen.`, weg: `$\\frac{${t(B)}+${t(zg)}}{${zahl(n3)}}=${t(x)}$`, merke: `Die andere Bank verlangt ${eur(x)} im Jahr` })][wahl[6]]();
    /* 7: leicht, zurück zum eigenen Wunsch */
    v2({ id: 'monat', wer: ich, frage: `Dann lieber wieder zu uns. ${eur(aw)} im Jahr würde ich gern zahlen. Wie viel muss ich dafür jeden Monat zur Seite legen?`, soll: aw / 12, bekannt: [[aw * 12, 'der Betrag für zwölf Jahre'], [aw / 10, 'ein Zehntel davon'], [aw / 52, 'der Betrag für eine Woche'], [x / 12, 'der Betrag für das Angebot der anderen Bank']],
      tipp: `Ein Jahr hat zwölf Monate.`, weg: `$${t(aw)}:12${Number.isInteger(aw / 12) ? '=' : '\\approx '}${t(cent(aw / 12))}$`, merke: `${eur(aw)} im Jahr sind ${eur(cent(aw / 12))} im Monat` });
    return T;
  }

  /* ---------- Berichte ---------- */
  const nahe = (v, w) => Math.abs(v - w) <= Math.max(2, .002 * w), d0 = v => eur(Math.round(v), 0), jn = v => { const t = kurz(v, 1); return `${t}${NB}${t === '1' ? 'Jahr' : 'Jahren'}`; };
  /* Stand nach n Jahren als Text: offener Rest oder wann es geschafft war */
  const stand = (K, q, A, n) => { const r = rest(K, q, A, n); return Math.abs(r) < .002 * K ? 'abbezahlt' : r > 0 ? `${d0(r)} offen` : `fertig nach ${jn(dauer(K, q, A))}`; };
  /* gleiche Werte in einer Zeile zusammenfassen */
  const gruppen = L => L.reduce((R, [v, t]) => { const r = R.find(o => Math.abs(o.v - v) < .006); if (r) r.t.push(t); else R.push({ v, t: [t] }); return R; }, []).sort((a, b) => a.v - b.v);

  /* Entscheidung 1: höchster Kredit */
  const werteKredit = (s, x) => ({ x, stufe: stufe(x, s.K0), d: x - s.K0, offen: rest(x, s.q, s.A, s.n), dauer: dauer(x, s.q, s.A) });
  function berichtKredit(s, e) {
    const { laden, A, n, p, q, K0, bauch1 } = s, { x, offen } = e, gut = e.stufe === 'gut', wn = laden.person;
    const kopf = gut ? 'Genau der richtige Rahmen.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Ein bisschen zu mutig.' : 'Ein bisschen zu vorsichtig.') : e.d > 0 ? 'Der Kredit ist zu groß.' : 'Da wäre mehr drin gewesen.';
    const grund = gut ? '' : nahe(x, bauch1) ? `Das war Onkel Ralles Vorschlag. ${zahl(n)}-mal ${eur(A)} zahlt ${wn} zwar, aber ein großer Teil davon sind Zinsen.`
      : nahe(x, A * (q ** n - 1) / (q - 1)) ? 'So viel käme zusammen, wenn das Geld gespart würde. Ein Kredit wird aber sofort ausgezahlt.' : e.d > 0 ? 'Die Zinsen brauchen mehr von der Zahlung, als dafür Platz ist.' : 'Die Jahreszahlung könnte mehr tragen.';
    const satz = gut ? `Nach ${jahren(n)} mit je ${eur(A)} ist alles abbezahlt.` : offen > 0 ? `${wn} zahlt ${jahre(n)} lang je ${eur(A)}. Trotzdem sind am Ende noch ${d0(offen)} offen.` : `Der Kredit wäre schon nach ${jn(e.dauer)} abbezahlt. Es wären ${d0(-e.d)} mehr möglich gewesen.`;
    const zeilen = gruppen([[x, 'dein Kredit'], [K0, 'höchster Kredit'], [bauch1, 'Onkel Ralle']]).map(({ v, t }) => [t.join(', '), eur(cent(v)), stand(v, q, A, n), t.includes('dein Kredit') ? 'deine' : t.includes('höchster Kredit') ? 'sgut' : '']);
    const Q = `${qt(p)}^{${n}}`;
    return { kopf, wahl: `Du gehst bis ${eur(x)}. ${grund}`, satz, titel: 'Welcher Kredit passt?', spalten: ['', 'Kredit', `nach ${jahren(n)}`], zeilen, rechnung: `Gesucht ist $K_0$: $K_0=\\frac{${tz(A)}\\cdot (${Q}-1)}{${Q}\\cdot ${tz(p / 100)}}\\approx ${tz(cent(K0))}$ €` };
  }

  /* Entscheidung 2: Zahlung im Jahr */
  const werteVertrag = (s, x) => ({ x, stufe: stufe(x, s.soll), d: x - s.soll, offen: rest(s.B, s.q, x, s.n2), dauer: dauer(s.B, s.q, x) });
  function berichtVertrag(s, e) {
    const { laden, B, n, n2, p, q, soll, bauch2, A } = s, { x, offen } = e, gut = e.stufe === 'gut', wn = laden.person;
    const kopf = gut ? `Vertrag unterschrieben, Laden offen!` : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas mehr als nötig.' : 'Etwas zu wenig.') : e.d > 0 ? 'Viel mehr als nötig.' : 'Am Ende bleibt zu viel offen.';
    const grund = gut ? '' : nahe(x, bauch2) ? 'Das war Onkel Ralles Vorschlag. Er nimmt jedes Jahr die Zinsen vom ersten Jahr. Mit jeder Tilgung werden sie aber kleiner.'
      : nahe(x, B / n2) ? 'So wäre es ganz ohne Zinsen.' : nahe(x, B * q ** n2 / n2) ? 'So wäre es, wenn der ganze Kredit bis zum Schluss offen bliebe.' : nahe(x, B * faktor(q, n)) ? `Das passt zu ${jahren(n)}. Im Vertrag stehen aber ${jahre(n2)}.` : nahe(x, A) ? 'Das ist die höchste Zahlung, die drin ist. So viel ist aber nicht nötig.'
      : x <= B * (q - 1) ? 'Das deckt nicht einmal die Zinsen, die Schulden sinken nie.' : e.d > 0 ? 'So viel verlangt der Kredit nicht.' : 'Für die Tilgung bleibt zu wenig übrig.';
    const satz = gut ? `Nach ${jahren(n2)} gehört ${laden.der} ganz ${wn}. Die Bank bekommt insgesamt ${d0(n2 * soll - B)} Zinsen.` : offen > 0 ? `Nach ${jahren(n2)} sind noch ${d0(offen)} offen. So lange gehört ein Teil der Bank.` : `Abbezahlt ist schon nach ${jn(e.dauer)}. Dafür fehlen im Laden jedes Jahr ${d0(e.d)}.`;
    const zeilen = gruppen([[x, 'deine Annuität'], [soll, 'passende Annuität'], [bauch2, 'Onkel Ralle'], [B / n2, 'ohne Zinsen']]).map(({ v, t }) => [t.join(', '), eur(cent(v)), stand(B, q, v, n2), t.includes('deine Annuität') ? 'deine' : t.includes('passende Annuität') ? 'sgut' : '']);
    const Q = `${qt(p)}^{${n2}}`;
    return { kopf, wahl: `Du unterschreibst ${eur(x)} im Jahr. ${grund}`, satz, titel: 'Welche Annuität passt zum Vertrag?', spalten: ['', 'im Jahr', `nach ${jahren(n2)}`], zeilen, rechnung: `Gesucht ist $A$: $A=\\frac{${tz(B)}\\cdot ${Q}\\cdot ${tz(p / 100)}}{${Q}-1}\\approx ${tz(cent(soll))}$ €` };
  }

  function partie(key, seed, wunsch, letzte) { return ziehe(key, Kern.fall(FAELLE, seed, wunsch, letzte).kredit, seed); }
  return { LEUTE, FAELLE, LAEDEN: LEBEN, ZAHLEN, ziehe, partie, fragen, rueckmeldung, stufe, cent, faktor, rest, dauer, werteKredit, berichtKredit, werteVertrag, berichtVertrag };
})();
if (typeof module !== 'undefined') module.exports = Eroeffnung;
