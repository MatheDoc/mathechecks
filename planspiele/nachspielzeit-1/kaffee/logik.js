'use strict';
/* Kaffeeflecken, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../nachspielzeit-gemeinsam/klienten.js.
   K0: Kredit am Anfang, n Jahre, A: Zahlung im Jahr. plan: alle Zeilen [Restschuld am Anfang, Zinsen, Tilgung, Zahlung, Restschuld am Ende], jede Zelle auf Cent.
   k Jahre sind vorbei. Zu sehen sind die Zeilen k − 2 bis k (Z[0] bis Z[2]), lesbar ist nur Zeile g. E: Restschuld heute (Ende von Jahr k).
   In m Jahren wird der Laden verkauft, dann ist E2 offen. */
const Kaffee = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { LEBEN, jahre, jahren, pz, fak, qt, kurz } = Klienten;
  const LEUTE = { beraterin: 'Beraterin', bank: 'Bankberater', juna: 'Juna', bo: 'Bo', viktor: 'Viktor', ralle: 'Onkel Ralle', praktikantin: 'Praktikantin' };
  /* unten: Lesbar ist die oberste Zeile, es geht zwei Zeilen vorwärts. oben: Lesbar ist die mittlere, es geht einen Schritt rückwärts und einen vorwärts. */
  const FAELLE = { fleck: ['unten', 'oben'] };
  /* K0 als [von, bis, Schritt], Laufzeit, a: Schritt für runde Zahlungen, z: Schritt für runde Restschulden */
  const ZAHLEN = { cafe: { K: [48000, 78000, 1000], n: [9, 13], a: 500, z: 1000 }, fitness: { K: [240000, 390000, 10000], n: [11, 17], a: 1000, z: 5000 }, hotel: { K: [2400000, 3900000, 100000], n: [13, 20], a: 10000, z: 50000 } };
  const SEHR = .002, NOCH = .02;   /* sehr gut und brauchbar, dieses enger als sonst: Eine Zeile zu viel oder zu wenig soll auffallen */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + .01 ? 'gut' : d <= NOCH * soll + .01 ? 'brauchbar' : 'daneben'; };
  const fern = (v, soll, um = 1.08 * NOCH) => Math.abs(v - soll) > um * soll, cent = x => Math.round(x * 100 + 1e-7) / 100, rund = (x, s) => Math.round(x / s) * s;
  const faktor = (q, n) => q ** n * (q - 1) / (q ** n - 1), rest = (K, q, A, k) => K * q ** k - A * (q ** k - 1) / (q - 1);

  /* Gezogen wird, bis jeder naheliegende Fehler außerhalb der Wertung liegt (README.md, „Zahlen“) */
  function ziehe(key, fleck, seed) {
    const laden = LEBEN.find(p => p.key === key), D = ZAHLEN[key], z = zufall(seed), unten = fleck === 'unten';
    for (let i = 0; i < 100000; i++) {
      const K0 = z.aus(...D.K), n = z.aus(...D.n), p = z.aus(14, 26) / 4, q = fak(p), A = cent(K0 * faktor(q, n)), k = z.aus(4, n - 4), m = z.aus(2, Math.min(5, n - k - 2)), rat1 = K0 - k * K0 / n;
      const plan = []; for (let j = 0, R = K0; j < k; j++) { const zi = cent(R * p / 100), t = cent(A - zi), e = cent(R - t); plan.push([R, zi, t, A, e]); R = e; }
      const Z = plan.slice(-3), g = unten ? 0 : 1, E = Z[2][4], davor = Z[2][0]; if (cent((Z[0][4] + A) / q) !== Z[0][0]) continue;
      if (!fern(rat1, E, .054) || ![davor, davor - A, davor * q, davor - Z[2][1], davor + A - Z[2][1]].every(v => fern(v, E))) continue;
      const offen = n - k - m, E2 = rest(E, q, A, m), rat2 = offen * A, T = A - E * p / 100;
      if (!fern(rat2, E2, .054) || ![E - m * A, E * q ** m, E, E - A * (q ** m - 1) / (q - 1), rest(E, q, A, m - 1), rest(E, q, A, m + 1)].every(v => fern(v, E2)) || !fern(E - m * T, E2, 1.5 * SEHR)) continue;
      /* Fragen zum Verkauf: Der Käufer übernimmt höchstens ziel Schulden, dafür wäre AZ nötig; oder es wird B statt A gezahlt, dann bleibt EB */
      const ziel = rund(E2 * z.aus(60, 88) / 100, D.z), AZ = (E * q ** m - ziel) * (q - 1) / (q ** m - 1), B = rund(A * z.aus(108, 130) / 100, D.a), EB = rest(E, q, B, m);
      if (ziel < D.z || !fern(ziel, E2, .05) || !fern(AZ, A, .02) || AZ > 1.6 * A || !fern((E - ziel) / m, AZ, .02) || !fern(B, A, .04) || EB < .08 * E || !fern(EB, E2, .05)) continue;
      return { laden, fleck, seed, unten, g, K0, n, p, q, A, k, plan, Z, E, davor, rat1, m, offen, E2, rat2, T, ziel, AZ, B, EB, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, fleck, seed]);
  }

  const schreibe = (v, f) => f.einheit === '€' ? eur(v) : kurz(v, 4) + NB + f.einheit;
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe, nah: (q, w, x) => q.einheit === '€' ? Math.max(.06, q.tol, 2e-5 * Math.abs(x)) : q.einheit === '%' ? Math.max(.0006, .01 * Math.abs(x)) : .06,
    knapp: (q, w) => Math.abs(w - q.soll) <= .01 * q.soll ? 'Das ist knapp daneben. Rechne mit ungerundeten Zwischenwerten.' : '' });

  /* Die acht Fragen: vier am fleckigen Plan, vier zum Verkauf */
  function fragen(s) {
    const { laden, unten, g, n, p, q, A, k, Z, E, m, offen, E2, T, ziel, AZ, B, EB, wahl } = s, L = [], ich = laden.wer, wn = laden.person, i = p / 100, t = v => tz(v), Q = qt(p), nr = j => k - 2 + j, [R0, z0, t0, , e0] = Z[g];
    /* Fällt ein Fehlerwert zufällig mit der Lösung zusammen, gilt er als richtig und bekommt keine eigene Rückmeldung */
    const neu = o => { const f = { wert: KLEIN, einheit: '€', tol: .05, hinweis: 'Auf den Cent genau.', ...o }, F = o.bekannt.map(([wert, name]) => ({ wert, name })); f.bekannt = F.filter(b => !Kern.stimmt(f, b.wert)); f.zusammen = F.length - f.bekannt.length; L.push(f); };
    /* 0: leichter Einstieg in der lesbaren Zeile */
    [() => neu({ id: 'zahlung', wer: ich, frage: `Ich überweise jedes Jahr denselben Betrag. Wie viel, klebt unter dem Kaffee. Kriegst du das aus Jahr ${nr(g)} heraus?`, soll: A, bekannt: [[t0, 'nur die Tilgung'], [z0, 'nur der Betrag der Zinsen'], [cent(t0 - z0), 'der Unterschied zwischen Tilgung und Zinsen'], [e0, 'die Restschuld am Jahresende']],
        tipp: `Die Zahlung im Jahr heißt Annuität. Sie besteht aus zwei Teilen: Zinsen und Tilgung.`, weg: `$${t(z0)}+${t(t0)}=${t(A)}$`, merke: `Die Annuität beträgt ${eur(A)}` }),
     () => neu({ id: 'jahresende', wer: ich, frage: `Auf Jahr ${nr(g)} klebt auch noch ein halber Keks. Wie viel war am Ende von diesem Jahr noch offen?`, soll: e0, bekannt: [[cent(R0 - A), 'die Restschuld, wenn die ganze Zahlung tilgen würde'], [cent(R0 + t0), 'die Summe aus Restschuld und Tilgung'], [cent(R0 - z0), 'die Restschuld weniger die Zinsen'], [R0, 'die Restschuld am Jahresanfang']],
        tipp: `Nur die Tilgung senkt die Schulden, die Zinsen nicht.`, weg: `$${t(R0)}-${t(t0)}=${t(e0)}$`, merke: `Am Ende von Jahr ${nr(g)} waren ${eur(e0)} offen` })][wahl[0]]();
    /* 1: Zinssatz */
    neu({ id: 'zinssatz', wer: 'bank', einheit: '%', tol: .02, hinweis: 'Zwei Nachkommastellen genügen.', frage: `Ich bin neu hier und suche Ihren Vertrag. Und die Kaffeemaschine. Wie hoch ist der Zinssatz im Jahr?`, soll: p, bekannt: [[i, 'der Zinssatz als Dezimalzahl, nicht in Prozent'], [100 * A / R0, 'der Anteil der ganzen Zahlung an der Restschuld'], [100 * t0 / R0, 'der Anteil der Tilgung an der Restschuld'], [100 * z0 / A, 'der Anteil der Zinsen an der Zahlung'], [q, 'der Zinsfaktor']],
      tipp: `Wie viel Prozent der Restschuld am Jahresanfang sind die Zinsen? Beides steht in Jahr ${nr(g)}.`, weg: `$\\frac{${t(z0)}}{${t(R0)}}\\cdot 100\\approx ${t(p)}$`, merke: `Der Zinssatz beträgt ${pz(p)}` });
    if (unten) {
      const [a, zi, ti, , e] = Z[1];
      /* 2: groß, die nächste Zeile */
      neu({ id: 'zeile', wert: GROSS, hinweis: '', wer: ich, felder: ['Zinsen', 'Tilgung', 'Restschuld am Ende'], frage: `Jahr ${nr(1)} hat der große Becher erwischt. Was stand in der Zeile, auf den Cent genau?`, soll: [zi, ti, e],
        bekannt: [[[z0, t0, e0], 'die Werte der Zeile darüber'], [[z0, t0, cent(a - t0)], 'Werte mit den Zinsen vom Vorjahr']],
        tipp: `Das Jahr beginnt mit ${eur(a)} Restschuld. Darauf kommen Zinsen, der Rest der Zahlung tilgt.`,
        weg: `Zinsen: $${t(a)}\\cdot ${t(i)}\\approx ${t(zi)}$. Tilgung: $${t(A)}-${t(zi)}=${t(ti)}$. Restschuld: $${t(a)}-${t(ti)}=${t(e)}$.`, merke: `Am Ende von Jahr ${nr(1)} waren ${eur(e)} offen` });
      /* 3: leicht */
      [() => neu({ id: 'zinsen', wer: 'praktikantin', frage: `Zinsen kann man absetzen, sagt das Steuerbüro. Kaffee nicht. Wie viele Euro Zinsen waren es in Jahr ${nr(2)}?`, soll: Z[2][1], bekannt: [[zi, `der Betrag für Jahr ${nr(1)}`], [z0, `der Betrag für Jahr ${nr(0)}`], [Z[2][2], 'die Tilgung in diesem Jahr'], [cent(e * q), 'die Restschuld mit den Zinsen zusammen']],
          tipp: `Verzinst wird, was am Anfang von Jahr ${nr(2)} noch offen war.`, weg: `$${t(e)}\\cdot ${t(i)}\\approx ${t(Z[2][1])}$`, merke: `In Jahr ${nr(2)} fielen ${eur(Z[2][1])} Zinsen an` }),
       () => neu({ id: 'mehr', wer: 'praktikantin', frage: `Komisch, die Zahlung ist doch immer gleich. Um wie viel Euro ist die Tilgung in Jahr ${nr(1)} trotzdem höher als in Jahr ${nr(0)}?`, soll: cent(ti - t0), bekannt: [[ti, 'die ganze Tilgung in diesem Jahr'], [cent(ti + t0), 'die Summe der beiden Tilgungen'], [cent(e0 - e), 'die ganze Tilgung in diesem Jahr']],
          tipp: `Vergleiche die beiden Werte in der Spalte Tilgung.`, weg: `$${t(ti)}-${t(t0)}=${t(cent(ti - t0))}$`, merke: `Tilgung in Jahr ${nr(1)}: ${eur(cent(ti - t0))} mehr` })][wahl[3]]();
    } else {
      const [a, zi, ti] = Z[0];
      /* 2: groß, ein Schritt rückwärts */
      neu({ id: 'rueckwaerts', wert: GROSS, wer: ich, frage: `Auf Jahr ${nr(0)} stand der große Becher. Wie viel war am Anfang von diesem Jahr noch offen?`, soll: a,
        bekannt: [[cent(R0 + t0), `der Betrag mit der Tilgung aus Jahr ${nr(1)}`], [cent(R0 + A), 'der Betrag, wenn die ganze Zahlung tilgen würde'], [cent(R0 / q), 'der Betrag ohne die Zahlung'], [cent(R0 * q), 'der Betrag, wenn die Schulden wachsen'], [cent((R0 - A) / q), 'der Betrag, wenn die Zahlung abgezogen wird'], [cent(R0 * q + A), 'der Betrag, wenn vorwärts verzinst wird']],
        tipp: `Vorwärts wird verzinst und dann die Zahlung abgezogen. Geh von ${eur(R0)} beide Schritte rückwärts.`, weg: `$\\frac{${t(R0)}+${t(A)}}{${Q}}\\approx ${t(a)}$`, merke: `Am Anfang von Jahr ${nr(0)} waren ${eur(a)} offen` });
      /* 3: leicht */
      [() => neu({ id: 'zinsen', wer: 'praktikantin', frage: `Zinsen kann man absetzen, sagt das Steuerbüro. Kaffee nicht. Wie viele Euro Zinsen waren es in Jahr ${nr(0)}?`, soll: zi, bekannt: [[z0, `der Betrag für Jahr ${nr(1)}`], [ti, 'die Tilgung in diesem Jahr'], [cent(a * q), 'die Restschuld mit den Zinsen zusammen']],
          tipp: `Verzinst wird, was am Anfang von Jahr ${nr(0)} noch offen war.`, weg: `$${t(a)}\\cdot ${t(i)}\\approx ${t(zi)}$`, merke: `In Jahr ${nr(0)} fielen ${eur(zi)} Zinsen an` }),
       () => neu({ id: 'getilgt', wer: 'praktikantin', frage: `Dann kennen wir ja Anfang und Ende. Um wie viel Euro sind die Schulden in Jahr ${nr(0)} gesunken?`, soll: ti, bekannt: [[t0, `die Tilgung in Jahr ${nr(1)}`], [A, 'die ganze Zahlung'], [zi, 'nur der Betrag der Zinsen']],
          tipp: `Vergleiche in dieser Zeile die Restschuld am Jahresanfang und am Jahresende.`, weg: `$${t(a)}-${t(R0)}=${t(ti)}$`, merke: `In Jahr ${nr(0)} wurden ${eur(ti)} getilgt` })][wahl[3]]();
    }

    /* ---------- der Verkauf ---------- */
    const v2 = o => neu({ zwei: true, tol: 1, hinweis: 'Auf den Euro genau genügt.', ...o });
    /* 4: leicht */
    [() => v2({ id: 'nochzahlen', wer: ich, frage: `Bis zum Verkauf zahle ich ganz normal weiter. Wie viel überweise ich der Bank in den ${jahren(m)} noch?`, soll: m * A, bekannt: [[A, 'der Betrag für ein Jahr'], [offen * A, 'der Betrag für die Jahre nach dem Verkauf'], [(offen + m) * A, 'der Betrag bis zum Ende des Kredits']],
        tipp: `Es ist jedes Jahr dieselbe Zahlung.`, weg: `$${m}\\cdot ${t(A)}=${t(cent(m * A))}$`, merke: `Bis zum Verkauf: noch ${eur(cent(m * A))}` }),
     () => v2({ id: 'offen', wer: ich, einheit: 'Zahlungen', tol: .01, hinweis: '', frage: `Ohne den Verkauf liefe der Kredit noch ${jahre(offen + m)}. Wie viele Zahlungen spare ich mir, wenn ich nach ${jahren(m)} verkaufe?`, soll: offen, bekannt: [[m, 'die Zahl der Zahlungen bis zum Verkauf'], [offen + m, 'die Zahl aller Zahlungen ab heute'], [n - m, 'die Rechnung mit der ganzen Laufzeit von Anfang an']],
        tipp: `Gezahlt wird einmal im Jahr. Zieh die Jahre bis zum Verkauf ab.`, weg: `$${offen + m}-${m}=${offen}$`, merke: `Nach dem Verkauf entfallen ${offen}${NB}Zahlungen` })][wahl[4]]();
    /* 5: groß, Restschuldformel */
    const Y = `${Q}^{${m}}`, auf = E * q ** m;
    [() => v2({ id: 'noetig', wert: GROSS, wer: 'beraterin', frage: `Der Verkauf klappt nur, wenn dann höchstens ${eur(ziel)} Schulden übrig sind. Wie viel müsste ${wn} dafür ab jetzt jedes Jahr zahlen?`, soll: AZ, bekannt: [[(E - ziel) / m, 'der Betrag ganz ohne Zinsen'], [A, 'die Zahlung bisher'], [E * faktor(q, m), 'der Betrag, wenn gar nichts übrig bleiben darf'], [(E - ziel) * faktor(q, m), 'der Betrag, wenn auf die übrigen Schulden keine Zinsen anfallen']],
        tipp: `Hier hilft die Restschuldformel. Heute sind ${eur(E)} offen, das ist $K_0$. Gesucht ist $A$.`, weg: `$${t(E)}\\cdot ${Y}-${t(ziel)}\\approx ${t(cent(auf - ziel))}$. $A=\\frac{${t(cent(auf - ziel))}\\cdot ${t(i)}}{${Y}-1}\\approx ${t(cent(AZ))}$`, merke: `Für ${eur(ziel)} Rest: ${eur(cent(AZ))} im Jahr` }),
     () => v2({ id: 'mehrzahlen', wert: GROSS, wer: 'beraterin', frage: `Vielleicht zahlt ${wn} bis dahin etwas mehr, nämlich ${eur(B)} im Jahr. Wie viel wäre beim Verkauf in ${jahren(m)} dann noch offen?`, soll: EB, bekannt: [[E - m * B, 'der Betrag ganz ohne Zinsen'], [E2, 'der Betrag mit der alten Zahlung'], [auf, 'der Betrag, wenn gar nichts gezahlt wird'], [E - B * (q ** m - 1) / (q - 1), 'der Betrag, wenn auf die Restschuld von heute keine Zinsen anfallen'], [rest(E, q, B, m - 1), 'der Betrag nach einem Jahr weniger'], [rest(E, q, B, m + 1), 'der Betrag nach einem Jahr mehr']],
        tipp: `Hier hilft die Restschuldformel. Heute sind ${eur(E)} offen, das ist $K_0$.`, weg: `$${t(E)}\\cdot ${Y}-\\frac{${t(B)}\\cdot (${Y}-1)}{${t(i)}}\\approx ${t(cent(EB))}$`, merke: `Mit ${eur(B)} im Jahr: Rest ${eur(cent(EB))}` })][wahl[5]]();
    /* 6: leicht */
    const zn = E * i;
    [() => v2({ id: 'zinsneu', wer: 'bank', frage: `Ich habe die Kaffeemaschine gefunden! Und Ihren Kontoauszug: Heute sind ${eur(E)} offen. Wie viele Euro Zinsen fallen dafür im nächsten Jahr an?`, soll: zn, bekannt: [[E * q, 'die Restschuld mit den Zinsen zusammen'], [T, 'nur die Tilgung'], [Z[2][1], 'der Betrag für das vergangene Jahr']],
        tipp: `Verzinst wird, was heute noch offen ist.`, weg: `$${t(E)}\\cdot ${t(i)}\\approx ${t(cent(zn))}$`, merke: `Nächstes Jahr: ${eur(cent(zn))} Zinsen` }),
     () => v2({ id: 'tilgungneu', wer: 'bank', frage: `Ich habe die Kaffeemaschine gefunden! Und Ihren Kontoauszug: Heute sind ${eur(E)} offen. Wie viel davon tilgt die nächste Zahlung von ${eur(A)}?`, soll: T, bekannt: [[A, 'die ganze Zahlung'], [zn, 'nur der Betrag der Zinsen'], [Z[2][2], 'die Tilgung im vergangenen Jahr'], [E - T, 'die Restschuld nach einem Jahr']],
        tipp: `Von der Zahlung gehen zuerst die Zinsen für dieses Jahr ab.`, weg: `Zinsen: $${t(E)}\\cdot ${t(i)}\\approx ${t(cent(zn))}$. Tilgung: $${t(A)}-${t(cent(zn))}=${t(cent(A - cent(zn)))}$.`, merke: `Nächstes Jahr: ${eur(cent(T))} Tilgung` })][wahl[6]]();
    /* 7: leicht */
    v2({ id: 'geschafft', wer: 'praktikantin', frage: `Am Anfang waren es ${eur(s.K0)} Schulden, das habe ich im alten Vertrag gefunden. Wie viel davon hat ${wn} bis heute schon getilgt?`, soll: s.K0 - E, bekannt: [[E, 'der Betrag, der noch offen ist'], [k * A, 'die Summe aller Zahlungen, darin stecken auch Zinsen'], [s.K0 + E, 'die Summe der beiden Beträge']],
      tipp: `Vergleiche den Kredit am Anfang mit dem, was heute noch offen ist.`, weg: `$${t(s.K0)}-${t(E)}=${t(cent(s.K0 - E))}$`, merke: `Bis heute sind ${eur(cent(s.K0 - E))} getilgt` });
    return L;
  }

  /* ---------- Berichte ---------- */
  const nahe = (v, w) => Math.abs(v - w) <= Math.max(1, .0005 * Math.abs(w)), d0 = v => eur(Math.round(v), 0), pm = v => { const r = Math.round(v); return r ? (r > 0 ? '+' : '') + eur(r, 0) : 'genau'; };
  const gruppen = L => L.reduce((A, [v, t]) => { const g = A.find(o => Math.abs(o.v - v) < .006); if (g) g.t.push(t); else A.push({ v, t: [t] }); return A; }, []).sort((a, b) => a.v - b.v);
  const tabelle = (x, soll, dein, wahr, L) => gruppen([[x, dein], [soll, wahr], ...L]).map(({ v, t }) => [t.join(', '), eur(cent(v)), pm(v - soll), t.includes(dein) ? 'deine' : t.includes(wahr) ? 'sgut' : '']);

  /* Entscheidung 1: Restschuld heute */
  const werteMeldung = (s, x) => ({ x, stufe: stufe(x, s.E), d: x - s.E });
  function berichtMeldung(s, e) {
    const { laden, K0, k, p, A, plan, E, davor, Z, rat1 } = s, { x } = e, gut = e.stufe === 'gut', wn = laden.person, zins = plan.reduce((a, z) => a + z[1], 0);
    const kopf = gut ? 'Das Steuerbüro nickt.' : e.stufe === 'brauchbar' ? 'Das Steuerbüro fragt noch einmal nach.' : 'Das Steuerbüro schickt alles zurück.';
    const grund = gut ? '' : nahe(x, rat1) ? 'Das war Onkel Ralles Vorschlag. Er tilgt jedes Jahr gleich viel. In den ersten Jahren gehen aber mehr Zinsen ab, und die Tilgung ist kleiner.' : nahe(x, davor) ? `So viel war am Anfang von Jahr ${k} offen. Gefragt ist das Ende.` : nahe(x, davor - A) ? 'Da tilgt die ganze Zahlung. Ein Teil davon sind aber Zinsen.' : nahe(x, davor - Z[1][2]) ? 'Das ist die Tilgung vom Vorjahr. Sie wächst aber jedes Jahr ein Stück.' : nahe(x, davor - Z[2][1]) ? 'Da wurden die Zinsen abgezogen. Die Schulden senkt aber die Tilgung.' : nahe(x, davor * s.q) ? 'Da fehlt noch die Zahlung am Jahresende.' : e.d > 0 ? 'So viel ist nicht mehr offen.' : 'Es ist noch mehr offen.';
    return { kopf, wahl: `Du meldest ${eur(x)}. ${grund}`, satz: `Nach ${jahren(k)} sind noch ${d0(E)} offen. ${wn} hat ${d0(k * A)} gezahlt: ${d0(K0 - E)} Tilgung und ${d0(zins)} Zinsen.`, titel: `Was ist nach Jahr ${k} noch offen?`, spalten: ['', 'Betrag', 'neben dem Plan'], zeilen: tabelle(x, E, 'deine Meldung', 'Tilgungsplan', [[rat1, 'Onkel Ralle'], [davor, 'ein Jahr davor']]),
      rechnung: `Ein Jahr verzinsen, dann die Zahlung abziehen: $${tz(davor)}\\cdot ${qt(p)}-${tz(A)}\\approx ${tz(E)}$ €` };
  }

  /* Entscheidung 2: Ablösesumme beim Verkauf */
  const werteAbloese = (s, x) => ({ x, stufe: stufe(x, s.E2), d: x - s.E2 });
  function berichtAbloese(s, e) {
    const { laden, p, q, A, E, m, offen, E2, rat2, T } = s, { x } = e, gut = e.stufe === 'gut', wn = laden.person;
    const kopf = gut ? 'Schlüssel übergeben, Schulden weg!' : e.stufe === 'brauchbar' ? 'Fast. Die Bank rechnet noch einmal nach.' : e.d > 0 ? 'So viel will die Bank gar nicht.' : 'Das reicht der Bank nicht.';
    const grund = gut ? '' : nahe(x, rat2) ? 'Das war Onkel Ralles Vorschlag. In den Zahlungen stecken aber Zinsen für Jahre, die es nach dem Verkauf nicht mehr gibt.' : nahe(x, E - m * A) ? 'Da tilgt jede Zahlung ganz. Ein Teil davon sind aber Zinsen.' : nahe(x, E * q ** m) ? 'So viel wäre es ohne die Zahlungen bis zum Verkauf.' : nahe(x, E) ? 'So viel ist heute offen. Bis zum Verkauf wird aber weiter getilgt.' : nahe(x, E - m * T) ? 'Da bleibt die Tilgung jedes Jahr gleich. Sie wächst aber.' : nahe(x, rest(E, q, A, m - 1)) ? 'Da fehlt ein Jahr.' : nahe(x, rest(E, q, A, m + 1)) ? 'Das ist ein Jahr zu viel.' : e.d > 0 ? 'Offen ist weniger.' : 'Offen ist noch mehr.';
    return { kopf, wahl: `Du nennst ${eur(x)}. ${grund}`, satz: `In ${jahren(m)} sind noch ${d0(E2)} offen. Die zahlt ${wn} aus dem Verkaufspreis. ${offen}${NB}Zahlungen fallen weg und mit ihnen ${d0(rat2 - E2)} Zinsen.`, titel: `Was ist in ${jahren(m)} noch offen?`, spalten: ['', 'Betrag', 'neben der Bank'], zeilen: tabelle(x, E2, 'deine Summe', 'Restschuld', [[rat2, 'Onkel Ralle'], [E, 'heute']]),
      rechnung: `Restschuldformel mit $K_0=${tz(E)}$ und $k=${m}$.<span class="rweg">$${tz(E)}\\cdot ${qt(p)}^{${m}}-\\dfrac{${tz(A)}\\cdot (${qt(p)}^{${m}}-1)}{${tz(p / 100)}}\\approx ${tz(cent(E2))}$ €</span>` };
  }

  function partie(key, seed, wunsch, letzte) { return ziehe(key, Kern.fall(FAELLE, seed, wunsch, letzte).fleck, seed); }
  return { LEUTE, FAELLE, LAEDEN: LEBEN, ZAHLEN, ziehe, partie, fragen, rueckmeldung, stufe, cent, faktor, rest, werteMeldung, berichtMeldung, werteAbloese, berichtAbloese };
})();
if (typeof module !== 'undefined') module.exports = Kaffee;
