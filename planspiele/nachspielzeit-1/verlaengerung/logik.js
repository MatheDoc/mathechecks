'use strict';
/* Verlängerung, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../nachspielzeit-gemeinsam/klienten.js.
   K0: Kredit am Anfang, n Jahre, p und q: Zinssatz und Zinsfaktor bis heute, A: Annuität bis heute. k Jahre sind vorbei, so lange galt die Zinsbindung, m Jahre sind es noch.
   R: Restschuld heute, p2 und q2: neuer Zinssatz. A2: Annuität, mit der es bei m Jahren bleibt. Bleibt stattdessen A, tilgt sie im nächsten Jahr T1, und nach N Jahren ist alles abbezahlt. */
const Verlaengerung = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { LEBEN, jahre, jahren, pz, fak, qt, kurz } = Klienten;
  const LEUTE = { beraterin: 'Beraterin', bank: 'Bankberater', juna: 'Juna', bo: 'Bo', viktor: 'Viktor', ralle: 'Onkel Ralle', praktikantin: 'Praktikantin' };
  const FAELLE = { zins: ['hoeher', 'niedriger'] };
  /* K0 als [von, bis, Schritt], Laufzeit */
  const ZAHLEN = { cafe: { K: [48000, 78000, 1000], n: [15, 21] }, fitness: { K: [240000, 390000, 10000], n: [15, 22] }, hotel: { K: [2400000, 3900000, 100000], n: [16, 25] } };
  const SEHR = .002, NOCH = .05;   /* sehr gut und brauchbar: höchstens so weit neben der Lösung, als Anteil */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + 1e-9 ? 'gut' : d <= NOCH * soll + 1e-9 ? 'brauchbar' : 'daneben'; };
  /* Auf ganze Jahre aufgerundet ist brauchbar: In diesem Jahr kommt die letzte Zahlung */
  const stufeJahre = (v, N) => { const w = Math.abs(v - N) <= .051 ? 'gut' : stufe(v, N); return w === 'daneben' && v === Math.ceil(N) ? 'brauchbar' : w; };
  const fern = (v, soll, um = 1.08 * NOCH) => Math.abs(v - soll) > um * soll, cent = x => Math.round(x * 100 + 1e-7) / 100;
  const faktor = (q, n) => q ** n * (q - 1) / (q ** n - 1), rest = (K, q, A, k) => K * q ** k - A * (q ** k - 1) / (q - 1), dauer = (K, q, A) => A > K * (q - 1) ? Math.log(A / (A - K * (q - 1))) / Math.log(q) : Infinity;

  /* Gezogen wird, bis jeder naheliegende Fehler außerhalb der Wertung liegt (README.md, „Zahlen“) */
  function ziehe(key, zins, seed) {
    const laden = LEBEN.find(p => p.key === key), D = ZAHLEN[key], z = zufall(seed), hoeher = zins === 'hoeher', r1 = v => Math.round(v * 10) / 10;
    /* weit: wie stark sich die Annuität ändern soll. Vorher gezogen, damit alle Größen gleich oft vorkommen und sich kein fester Zuschlag lohnt */
    let weit = 1; const neuWeit = () => hoeher ? 1.065 + .175 * z.r() : .935 - .135 * z.r();
    for (let i = 0; i < 400000; i++) {
      if (i % 4000 === 0) weit = neuWeit();
      const K0 = z.aus(...D.K), n = z.aus(...D.n), k = z.aus(5, 10), m = n - k, d = z.aus(4, 14) / 4, p = z.aus(hoeher ? 4 : 11, hoeher ? 14 : 24) / 4, p2 = hoeher ? p + d : p - d; if (m < 7 || p2 < 1 || p2 > 6) continue;
      const q = fak(p), q2 = fak(p2), A = cent(K0 * faktor(q, n)), R = cent(rest(K0, q, A, k)), A2 = R * faktor(q2, m), zn = R * p2 / 100, T1 = A - zn; if (T1 < .2 * A || Math.abs(A2 / A - weit) > .008) continue;
      const rat1 = A * p2 / p, mehr = A + R * (p2 - p) / 100;
      if (![rat1, A, mehr, R / m, R / m + zn, R * q2 ** m / m, K0 * faktor(q2, n), K0 * faktor(q2, m), R * faktor(q2, n)].every(v => fern(v, A2))) continue;
      const N = dauer(R, q2, A), rat2 = R / A;
      if (Math.abs(N - m) < 1.15 || N > 24 || ![rat2, Math.round(rat2), Math.ceil(rat2), m, R / T1, R / A2, n, Math.log(A / (A - R * (q - 1))) / Math.log(q2), Math.log(A / T1) / Math.log(q)].every(v => stufeJahre(v, N) === 'daneben' && stufeJahre(r1(v), N) === 'daneben' && fern(v, N))) continue;
      const j = z.aus(3, 5); if (j > Math.min(m, N) - 3) continue; const Rj = rest(R, q2, A, j);
      return { laden, zins, seed, hoeher, K0, n, k, m, p, q, A, R, p2, q2, A2, zn, T1, rat1, mehr, N, rat2, j, Rj, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, zins, seed]);
  }

  const schreibe = (v, f) => f.einheit === '€' ? eur(v) : kurz(v, 2) + NB + f.einheit;
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe, nah: (q, w, x) => q.einheit === '€' ? Math.max(.06, q.tol, 2e-5 * Math.abs(x)) : .06,
    knapp: (q, w) => Math.abs(w - q.soll) <= .01 * q.soll ? 'Das ist knapp daneben. Rechne mit ungerundeten Zwischenwerten.' : '' });

  /* Die acht Fragen: drei zum Stand des Kredits, eine zum neuen Zinssatz, vier zur alten Annuität */
  function fragen(s) {
    const { laden, hoeher, K0, n, k, m, p, q, A, R, p2, q2, A2, zn, T1, j, Rj, wahl } = s, L = [], ich = laden.wer, wn = laden.person, i = p / 100, i2 = p2 / 100, t = v => tz(v), a2 = cent(A2);
    /* Fällt ein Fehlerwert zufällig mit der Lösung zusammen, gilt er als richtig und bekommt keine eigene Rückmeldung */
    const neu = o => { const f = { wert: KLEIN, einheit: '€', tol: 1, hinweis: 'Auf den Euro genau genügt.', ...o }, F = o.bekannt.map(([wert, name]) => ({ wert, name })); f.bekannt = F.filter(b => !Kern.stimmt(f, b.wert)); f.zusammen = F.length - f.bekannt.length; L.push(f); };
    /* 0: leichter Einstieg, die Restlaufzeit braucht die erste Entscheidung */
    neu({ id: 'nochjahre', wer: ich, einheit: 'Jahre', tol: 0, hinweis: '', frage: `Nach ${jahren(n)} sollte alles abbezahlt sein, so war es geplant. ${jahre(k)} habe ich hinter mir. Wie lange läuft der Kredit noch?`, soll: m, bekannt: [[n, 'die ganze Laufzeit'], [k, 'die Zeit, die schon vorbei ist'], [n + k, 'die Summe der beiden Zeiten']],
      tipp: `Beide Angaben stehen links. Gesucht ist, was von der Laufzeit übrig ist.`, weg: `$${n}-${k}=${m}$`, merke: `Der Kredit läuft noch ${jahre(m)}` });
    /* 1: leicht, bereitet die Restschuld vor */
    const z1 = K0 * i, t1 = A - z1;
    [() => neu({ id: 'gezahlt', wer: 'praktikantin', frage: `Da ist ja schon einiges an die Bank gegangen. Wie viel hat ${wn} in den ${jahren(k)} insgesamt gezahlt?`, soll: k * A, bekannt: [[A, 'der Betrag für ein Jahr'], [n * A, 'der Betrag für die ganze Laufzeit'], [m * A, 'der Betrag für die Jahre, die noch kommen'], [K0, 'der Kredit am Anfang']],
        tipp: `Es war jedes Jahr dieselbe Annuität.`, weg: `$${k}\\cdot ${t(A)}=${t(cent(k * A))}$`, merke: `Bis heute gezahlt: ${eur(cent(k * A))}` }),
     () => neu({ id: 'tilgungalt', wer: 'praktikantin', frage: `${eur(A)} sind jedes Jahr an die Bank gegangen. Wie viel davon hat im ersten Jahr wirklich die Schulden gesenkt?`, soll: t1, bekannt: [[z1, 'nur der Betrag der Zinsen'], [A, 'die ganze Zahlung'], [K0 - t1, 'die Restschuld nach einem Jahr'], [K0 - A, 'der Kredit weniger die ganze Zahlung']],
        tipp: `Von der Annuität gehen zuerst die Zinsen auf den ganzen Kredit ab. Der Rest ist die Tilgung.`, weg: `Zinsen: $${t(K0)}\\cdot ${t(i)}=${t(cent(z1))}$. Tilgung: $${t(A)}-${t(cent(z1))}=${t(cent(t1))}$.`, merke: `Im ersten Jahr wurden ${eur(cent(t1))} getilgt` })][wahl[1]]();
    /* 2: groß, Restschuldformel mit dem alten Zinssatz */
    const Y = `${qt(p)}^{${k}}`;
    neu({ id: 'restschuld', wert: GROSS, wer: 'beraterin', frage: `Ein Teil jeder Zahlung waren aber Zinsen. Wie viel ist heute, nach ${jahren(k)}, noch offen?`, soll: R,
      bekannt: [[K0 - k * A, 'der Betrag, wenn die ganze Zahlung tilgen würde'], [K0 * q ** k, 'der Betrag, wenn gar nichts gezahlt worden wäre'], [K0 - k * t1, 'der Betrag, wenn die Tilgung nie wächst'], [K0 * m / n, 'der Betrag, wenn jedes Jahr gleich viel getilgt wird'], [rest(K0, q, A, k - 1), 'der Betrag ein Jahr früher'], [rest(K0, q, A, m), `der Betrag nach ${jahren(m)}`], [K0 - R, 'der Betrag, der schon getilgt ist'], [K0 - A * (q ** k - 1) / (q - 1), 'der Betrag, wenn auf den Kredit keine Zinsen anfallen']],
      tipp: `Hier hilft die Restschuldformel mit $K_0$, $A$ und $k=${k}$. Welcher Zinssatz galt in dieser Zeit?`, weg: `$${t(K0)}\\cdot ${Y}-\\frac{${t(A)}\\cdot (${Y}-1)}{${t(i)}}\\approx ${t(R)}$`, merke: `Heute sind noch ${eur(R)} offen` });
    /* 3: leicht, der neue Zinssatz */
    const alt = R * i, um = Math.abs(zn - alt);
    [() => neu({ id: 'zinsneu', wer: ich, frage: `${pz(p2)} also. Wie viele Euro Zinsen kostet mich das im nächsten Jahr?`, soll: zn, bekannt: [[alt, 'der Betrag mit dem alten Zinssatz'], [K0 * i2, 'der Betrag, wenn noch der ganze Kredit offen wäre'], [R * q2, 'die Restschuld mit den Zinsen zusammen']],
        tipp: `Verzinst wird, was heute noch offen ist.`, weg: `$${t(R)}\\cdot ${t(i2)}\\approx ${t(cent(zn))}$`, merke: `Nächstes Jahr: ${eur(cent(zn))} Zinsen` }),
     () => neu({ id: 'unterschied', wer: ich, frage: `${pz(p2)} statt ${pz(p)}, das klingt nach wenig. Wie viele Euro Zinsen sind das im nächsten Jahr ${hoeher ? 'mehr' : 'weniger'} als mit dem alten Zinssatz?`, soll: um, betrag: true, bekannt: [[zn, 'der ganze Betrag mit dem neuen Zinssatz'], [alt, 'der ganze Betrag mit dem alten Zinssatz'], [K0 * Math.abs(i2 - i), 'der Betrag, wenn noch der ganze Kredit offen wäre']],
        tipp: `Verzinst wird, was heute noch offen ist. Berechne die Zinsen mit beiden Zinssätzen.`, weg: `Neu: $${t(R)}\\cdot ${t(i2)}\\approx ${t(cent(zn))}$. Alt: $${t(R)}\\cdot ${t(i)}\\approx ${t(cent(alt))}$. Unterschied: $${t(cent(Math.max(zn, alt)))}-${t(cent(Math.min(zn, alt)))}=${t(cent(Math.abs(cent(zn) - cent(alt))))}$.`, merke: `Nächstes Jahr: ${eur(cent(um))} ${hoeher ? 'mehr' : 'weniger'} Zinsen` })][wahl[3]]();

    /* ---------- die alte Annuität bleibt ---------- */
    const v2 = o => neu({ zwei: true, ...o });
    /* 4: leicht */
    [() => v2({ id: 'abstand', wer: 'praktikantin', frage: hoeher ? `Dann fehlt der Bank ja jedes Jahr etwas. Wie viel zahlt ${wn} im Jahr weniger, als die Bank für ${jahre(m)} bräuchte?` : `Das ist ja freiwillig. Wie viel zahlt ${wn} im Jahr mehr, als die Bank für ${jahre(m)} bräuchte?`, soll: Math.abs(A - A2), betrag: true, bekannt: [[A, 'die ganze Annuität'], [A2, 'die ganze Annuität für das alte Ende'], [m * Math.abs(A - A2), `der Betrag für alle ${jahre(m)}`]],
        tipp: `Vergleiche die beiden Annuitäten, die links stehen.`, weg: `$${t(Math.max(A, a2))}-${t(Math.min(A, a2))}=${t(cent(Math.abs(A - a2)))}$`, merke: `${wn} zahlt im Jahr ${eur(cent(Math.abs(A - a2)))} ${hoeher ? 'weniger' : 'mehr'} als nötig` }),
     () => v2({ id: 'summeneu', wer: 'praktikantin', tol: 1, frage: `Nur zum Vergleich: Wie viel hätte die Bank mit der neuen Annuität von ${eur(a2)} in den ${jahren(m)} zusammen bekommen?`, soll: m * a2, bekannt: [[m * A, 'der Betrag mit der alten Annuität'], [m * a2 - R, 'nur der Betrag der Zinsen'], [n * a2, 'der Betrag für die ganze Laufzeit von Anfang an']],
        tipp: `Es wäre jedes Jahr dieselbe Zahlung.`, weg: `$${m}\\cdot ${t(a2)}=${t(cent(m * a2))}$`, merke: `Mit ${eur(a2)} im Jahr: zusammen ${eur(cent(m * a2))}` })][wahl[4]]();
    /* 5: groß, Restschuldformel mit dem neuen Zinssatz */
    const Y2 = `${qt(p2)}^{${j}}`;
    v2({ id: 'zwischenstand', wert: GROSS, wer: 'bank', frage: `Einverstanden, es bleibt bei ${eur(A)}. In ${jahren(j)} sehen wir nach, ob alles nach Plan läuft. Wie viel sollte dann noch offen sein?`, soll: Rj,
      bekannt: [[R - j * A, 'der Betrag ganz ohne Zinsen'], [rest(R, q2, A2, j), `der Betrag mit der Annuität für das alte Ende`], [rest(R, q, A, j), 'der Betrag mit dem alten Zinssatz'], [R * q2 ** j, 'der Betrag, wenn gar nichts gezahlt wird'], [R - j * T1, 'der Betrag, wenn die Tilgung nie wächst'], [rest(R, q2, A, j - 1), 'der Betrag ein Jahr früher'], [rest(R, q2, A, j + 1), 'der Betrag ein Jahr später'], [R - A * (q2 ** j - 1) / (q2 - 1), 'der Betrag, wenn auf die Restschuld von heute keine Zinsen anfallen'], [rest(K0, q2, A, j), 'der Betrag, wenn noch der ganze Kredit offen wäre']],
      tipp: `Hier hilft die Restschuldformel. Heute sind ${eur(R)} offen, das ist jetzt $K_0$.`, weg: `$${t(R)}\\cdot ${Y2}-\\frac{${t(A)}\\cdot (${Y2}-1)}{${t(i2)}}\\approx ${t(cent(Rj))}$`, merke: `In ${jahren(j)} sind noch ${eur(cent(Rj))} offen` });
    /* 6: leicht, die Tilgung braucht die zweite Entscheidung */
    v2({ id: 'tilgungneu', wer: 'beraterin', frage: `Wann Schluss ist, hängt davon ab, wie viel getilgt wird. Wie viel von den ${eur(A)} senkt im nächsten Jahr wirklich die Schulden?`, soll: T1, bekannt: [[zn, 'nur der Betrag der Zinsen'], [A, 'die ganze Zahlung'], [A - alt, 'die Tilgung mit dem alten Zinssatz'], [A2 - zn, 'die Tilgung mit der Annuität für das alte Ende'], [R - T1, 'die Restschuld nach einem Jahr'], [t1, 'die Tilgung im allerersten Jahr']],
      tipp: `Gesucht ist die Tilgung $T_1$. Von der Annuität gehen zuerst die Zinsen ab, jetzt mit dem neuen Zinssatz.`, weg: `Zinsen: $${t(R)}\\cdot ${t(i2)}\\approx ${t(cent(zn))}$. Tilgung: $T_1=${t(A)}-${t(cent(zn))}=${t(cent(A - cent(zn)))}$.`, merke: `Tilgung im nächsten Jahr: ${eur(cent(A - cent(zn)))}` });
    /* 7: leicht, die Tilgung wächst mit dem Zinsfaktor */
    const Tc = cent(A - cent(zn));
    v2({ id: 'tilgungdanach', wer: ich, frage: `Und im Jahr darauf? Dann sind die Schulden kleiner, also gehen weniger Zinsen ab. Wie viel von meinen ${eur(A)} tilgt dann?`, soll: T1 * q2, bekannt: [[T1, 'die Tilgung im nächsten Jahr'], [T1 * i2, 'nur der Zuwachs'], [T1 * q, 'der Betrag mit dem alten Zinssatz'], [A - T1 * q2, 'der Betrag der Zinsen im Jahr darauf'], [A, 'die ganze Zahlung']],
      tipp: `Die Tilgung wächst jedes Jahr mit dem Zinsfaktor, hier mit $${qt(p2)}$.`, weg: `$${t(Tc)}\\cdot ${qt(p2)}\\approx ${t(cent(Tc * q2))}$`, merke: `Tilgung im Jahr darauf: ${eur(cent(Tc * q2))}` });
    return L;
  }

  /* ---------- Berichte ---------- */
  const nahe = (v, w) => Math.abs(v - w) <= Math.max(2, .001 * Math.abs(w)), d0 = v => eur(Math.round(v), 0), jn = v => { const t = zahl(v, 1).replace(',0', ''); return `${t}${NB}${t === '1' ? 'Jahr' : 'Jahren'}`; }, ja = v => jn(v).replace('Jahren', 'Jahre');
  /* Stand nach n Jahren als Text: offener Rest oder wann es geschafft war */
  const stand = (K, q, A, n) => { const r = rest(K, q, A, n); return Math.abs(r) < .002 * K ? 'abbezahlt' : r > 0 ? `${d0(r)} offen` : `fertig nach ${jn(dauer(K, q, A))}`; };
  /* gleiche Werte in einer Zeile zusammenfassen */
  const gruppen = L => L.reduce((R, [v, t]) => { const r = R.find(o => Math.abs(o.v - v) < .006); if (r) r.t.push(t); else R.push({ v, t: [t] }); return R; }, []).sort((a, b) => a.v - b.v);

  /* Entscheidung 1: neue Annuität */
  const werteAnnuitaet = (s, x) => ({ x, stufe: stufe(x, s.A2), d: x - s.A2, offen: rest(s.R, s.q2, x, s.m), dauer: dauer(s.R, s.q2, x) });
  function berichtAnnuitaet(s, e) {
    const { laden, hoeher, K0, n, m, A, R, p2, q2, A2, rat1, mehr, zn } = s, { x, offen } = e, gut = e.stufe === 'gut', wn = laden.person;
    const kopf = gut ? 'Neuer Zinssatz, altes Ende.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas mehr als nötig.' : 'Etwas zu wenig.') : e.d > 0 ? 'Viel mehr als nötig.' : 'Am Ende bleibt zu viel offen.';
    const grund = gut ? '' : nahe(x, rat1) ? 'Das war Onkel Ralles Vorschlag. Er ändert die ganze Zahlung mit dem Zinssatz. Der bestimmt aber nur die Zinsen, die Schulden bleiben gleich.' : nahe(x, A) ? `Das ist die alte Annuität. Sie passt nicht mehr zum neuen Zinssatz.` : nahe(x, mehr) ? `Da ändert sich die Zahlung jedes Jahr um die Zinsen vom nächsten Jahr. Mit jeder Tilgung wird dieser Unterschied aber kleiner.`
      : nahe(x, K0 * faktor(q2, n)) ? 'So wäre es, wenn der neue Zinssatz von Anfang an gegolten hätte.' : nahe(x, R * faktor(q2, n)) ? `Das passt zu ${jahren(n)}. Übrig sind aber nur noch ${jahre(m)}.` : nahe(x, K0 * faktor(q2, m)) ? 'Da ist noch der ganze Kredit offen. Ein Teil ist aber schon getilgt.' : nahe(x, R / m) ? 'So wäre es ganz ohne Zinsen.' : x <= zn ? 'Das deckt nicht einmal die Zinsen, die Schulden sinken nie.' : e.d > 0 ? 'So viel verlangt der Kredit nicht.' : 'Für die Tilgung bleibt zu wenig übrig.';
    const satz = gut ? `Nach ${jahren(m)} ist alles abbezahlt, wie geplant. Die Annuität ${hoeher ? 'steigt' : 'sinkt'} um ${d0(Math.abs(A2 - A))} im Jahr.` : offen > 0 ? `Nach ${jahren(m)} sind noch ${d0(offen)} offen.` : `Abbezahlt ist schon nach ${jn(e.dauer)}. Dafür fehlen im Laden jedes Jahr ${d0(e.d)}.`;
    const zeilen = gruppen([[x, 'deine Annuität'], [A2, 'passende Annuität'], [rat1, 'Onkel Ralle'], [A, 'wie bisher']]).map(({ v, t }) => [t.join(', '), eur(cent(v)), stand(R, q2, v, m), t.includes('deine Annuität') ? 'deine' : t.includes('passende Annuität') ? 'sgut' : '']), Q = `${qt(p2)}^{${m}}`;
    return { kopf, wahl: `Du nimmst ${eur(x)} im Jahr. ${grund}`, satz, titel: 'Welche Annuität passt?', spalten: ['', 'im Jahr', `nach ${jahren(m)}`], zeilen, rechnung: `Die Restschuld ist das neue $K_0$: $A=\\frac{${tz(R)}\\cdot ${Q}\\cdot ${tz(p2 / 100)}}{${Q}-1}\\approx ${tz(cent(A2))}$ €` };
  }

  /* Entscheidung 2: Laufzeit mit der alten Annuität */
  const werteEnde = (s, x) => ({ x, stufe: stufeJahre(x, s.N), d: x - s.N });
  function berichtEnde(s, e) {
    const { laden, hoeher, m, A, R, p2, q2, T1, N, rat2, n } = s, { x } = e, gut = e.stufe === 'gut', wn = laden.person, nah = w => Math.abs(x - w) <= .06, letztes = Math.ceil(N);
    const kopf = gut ? 'Auf den Punkt genau.' : e.stufe === 'brauchbar' ? 'Fast genau.' : e.d > 0 ? 'So lange dauert es nicht.' : 'So schnell geht es nicht.';
    const grund = gut ? '' : x === letztes ? `Im ${letztes}.${NB}Jahr kommt wirklich die letzte Zahlung. Genauer sind es ${ja(N)}.` : nah(rat2) ? 'Das war Onkel Ralles Vorschlag. Er lässt die Zinsen weg, die jedes Jahr dazukommen.' : nah(m) ? `Das alte Ende passt nur zu einer Annuität von ${eur(cent(s.A2))}.` : nah(n) ? 'Das ist die ganze Laufzeit von Anfang an.' : nah(R / T1) ? 'Da bleibt die Tilgung jedes Jahr gleich. Sie wächst aber.' : nah(R / s.A2) ? 'Da fehlen die Zinsen, die jedes Jahr dazukommen.'
      : e.d > 0 ? 'Mit jedem Jahr wird mehr getilgt, das beschleunigt.' : 'Ein Teil jeder Zahlung geht für Zinsen drauf.';
    const satz = `Im ${letztes}.${NB}Jahr zahlt ${wn} zum letzten Mal, dann gehört ${laden.der} ganz ${wn}. Das ist rund ${ja(Math.abs(N - m))} ${hoeher ? 'später' : 'früher'} als geplant, weil der Zinssatz ${hoeher ? 'gestiegen' : 'gesunken'} und die Annuität gleich geblieben ist.`;
    /* Wer auf eine Nachkommastelle gerundet hat, steht in derselben Zeile wie der genaue Wert */
    const genau = [N, rat2, m].find(w => zahl(w, 1) === zahl(x, 1)), zeilen = gruppen([[genau || x, 'deine Antwort'], [N, 'abbezahlt'], [rat2, 'Onkel Ralle'], [m, 'altes Ende']]).map(({ v, t }) => { const r = rest(R, q2, A, v); return [t.join(', '), ja(v), r > .002 * R ? `${d0(r)} offen` : 'abbezahlt', t.includes('deine Antwort') ? 'deine' : t.includes('abbezahlt') ? 'sgut' : '']; });
    const bruch = `\\frac{${tz(A)}}{${tz(cent(T1))}}`;
    return { kopf, wahl: `Du sagst ${/^1$/.test(kurz(x, 2)) ? `1${NB}Jahr` : `${kurz(x, 2)}${NB}Jahre`}. ${grund}`, satz, titel: 'Wann ist Schluss?', spalten: ['', 'Zeit', 'Stand dann'], zeilen, rechnung: `Aus $A=T_1\\cdot q^n$ wird $${qt(p2)}^n=${bruch}$, also $n=\\log_{${qt(p2)}}(${bruch})\\approx ${tz(N, 2)}$.` };
  }

  function partie(key, seed, wunsch, letzte) { return ziehe(key, Kern.fall(FAELLE, seed, wunsch, letzte).zins, seed); }
  return { LEUTE, FAELLE, LAEDEN: LEBEN, ZAHLEN, ziehe, partie, fragen, rueckmeldung, stufe, stufeJahre, cent, faktor, rest, dauer, werteAnnuitaet, berichtAnnuitaet, werteEnde, berichtEnde };
})();
if (typeof module !== 'undefined') module.exports = Verlaengerung;
