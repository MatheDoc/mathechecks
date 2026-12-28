'use strict';
/* Das Handgeld, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../nachspielzeit-gemeinsam/klienten.js.
   Bezeichnungen: K0 heute angelegt, q1 und q2 Zinsfaktoren vor und nach dem Zinswechsel, n Jahre bis zum Karriereende, m Jahre bis zum Wechsel, Km der Zwischenwert. */
const Handgeld = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { ANPFIFF, jahre, jahren, pz, fak, qt, kurz } = Klienten;
  const LEUTE = { beraterin: 'Beraterin', bank: 'Bankberater', mika: 'Mika', dario: 'Dario', leni: 'Leni', ralle: 'Onkel Ralle', praktikantin: 'Praktikantin', mutter: 'Mutter' };
  const FAELLE = { zins: ['faellt', 'steigt'] };
  /* H: ausgezahlter Betrag, Z: Ziel am Karriereende, schritt: auf so viel rundet die Beraterin den angelegten Betrag auf, W: Preis des Wunsches, X: runder Betrag für die erste Frage */
  const ZAHLEN = {
    mika: { H: [90, 95, 100, 105, 110], Z: [70, 80, 90, 100, 110], schritt: 1000, W: [6, 7, 8, 9, 12], X: [10, 15, 20, 25] },
    dario: { H: [230, 240, 250, 260, 270], Z: [160, 180, 200, 220, 240, 260], schritt: 1000, W: [18, 22, 25, 28, 32], X: [20, 30, 40, 50] },
    leni: { H: [650, 680, 700, 720, 750], Z: [450, 500, 550, 600, 650, 700, 750], schritt: 5000, W: [95, 110, 120, 140, 160], X: [50, 60, 80, 100] },
  };
  const SEHR = .002, NOCH = .05;   /* sehr gut und brauchbar: höchstens so weit neben der Lösung, als Anteil */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + .01 ? 'gut' : d <= NOCH * soll + .01 ? 'brauchbar' : 'daneben'; };
  const fern = (v, soll, um = 1.08 * NOCH) => Math.abs(v - soll) > um * soll, cent = x => Math.round(x * 100) / 100;

  /* Gezogen wird, bis jeder naheliegende Fehler außerhalb der Wertung liegt (README.md, „Zahlen“) */
  function ziehe(key, zins, seed) {
    const wer = ANPFIFF.find(p => p.key === key), B = ZAHLEN[key], z = zufall(seed), hoch = zins === 'steigt', anteil = z.aus(53, hoch ? 69 : 65) / 100;   /* Anteil vom Ziel, der heute nötig ist: breit gestreut, sonst träfe ein fester Prozentsatz zu oft */
    for (let i = 0; i < 100000; i++) {
      const H = 1000 * z.einer(B.H), Z = 1000 * z.einer(B.Z), n = z.aus(10, 17), p1 = z.einer(hoch ? [2.5, 2.75, 3, 3.25, 3.5, 3.75, 4] : [3.25, 3.5, 3.75, 4, 4.25, 4.5]), q1 = fak(p1), K0 = Z / q1 ** n, bauch = Z * (1 - n * p1 / 100);
      if (K0 < .4 * H || K0 > .78 * H || Math.abs(K0 / Z - anteil) > .01) continue;
      if (![bauch, Z / (1 + n * p1 / 100), Z, Z / 2, H, H / 2, Z / q1].every(v => fern(v, K0))) continue;
      const A = Math.ceil(K0 / B.schritt) * B.schritt; if (A > 1.02 * K0) continue;
      const m = z.aus(4, n - 5), rest = n - m, p2 = z.einer(hoch ? [4.25, 4.5, 4.75, 5, 5.25] : [1.25, 1.5, 1.75, 2, 2.25]), q2 = fak(p2), Km = A * q1 ** m, soll = Km * q2 ** rest;
      if (Math.abs(p2 - p1) === Math.min(p1, p2)) continue;   /* sonst ist der Unterschied der Zinsen so groß wie die Zinsen selbst */
      if (![Z, A * q1 ** n, A * q2 ** n, Km, Km * q2 ** n, Km * q2, A * q2 ** rest, A * q2 ** m * q1 ** rest].every(v => fern(v, soll)) || !fern(Km * (1 + rest * p2 / 100), soll, .012)) continue;
      /* Zahlen für die Leute mit Nebenfragen */
      const X = 1000 * z.einer(B.X), W = 1000 * z.einer(B.W), pA = z.einer([1.25, 1.75, 2.25, 2.75, 3.75].filter(p => p !== p1)), a = 1000 * z.aus(8, 30, 2), b = a + 1000 * z.aus(3, 9), c = 1000 * z.aus(8, 30, 2), d = c + 1000 * z.aus(2, 8), k = z.aus(5, 9), pd = 100 * ((d / c) ** (1 / k) - 1), nb = Math.log(b / a) / Math.log(q1);
      const linN = 100 * (b - a) / a / p1, linP = 100 * (d - c) / c / k;   /* ohne Zinseszins gerechnet, muss danebenliegen */
      if (pd < 2 || pd > 6 || Math.abs(pd - p1) < .15 || Math.abs(linP - pd) < .25 || nb < 6 || nb > 25 || Math.abs(linN - nb) < .4) continue;
      return { wer, zins, seed, H, Z, n, p1, q1, K0, bauch, A, m, rest, p2, q2, Km, soll, X, W, pA, a, b, nb, c, d, k, pd, wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, zins, seed]);
  }

  const schreibe = (v, f) => f.einheit === '€' ? eur(v) : f.einheit === '%' ? kurz(v, 2) + NB + '%' : f.einheit ? kurz(v, 2) + NB + f.einheit : kurz(v, 4);
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe, nah: (q, w, x) => q.einheit === '€' ? Math.max(.6, 2e-5 * Math.abs(x)) : q.einheit === '%' || q.einheit === 'Jahre' ? .06 : 5e-5,
    knapp: (q, w) => q.einheit && Math.abs(w - q.soll) <= .01 * q.soll ? 'Das ist knapp daneben. Rechne mit ungerundeten Zwischenwerten.' : '' });

  /* Die acht Fragen: vier zum neuen Vertrag, vier nach dem Zinswechsel. Vor und nach jeder großen steht eine leichte oder eine Entscheidung. */
  function fragen(s) {
    const { wer, n, p1, q1, A, m, rest, p2, q2, Km, X, W, pA, a, b, nb, c, d, k, pd, wahl } = s, T = [], ich = wer.key, E = tz(X * p1 / 100);
    const neu = o => T.push({ wert: KLEIN, einheit: '€', tol: 1, hinweis: '', ...o, bekannt: o.bekannt.map(([wert, name]) => ({ wert, name })) }), JZ = { einheit: 'Jahre', tol: .06, hinweis: 'Auf eine Nachkommastelle gerundet genügt.' }, PZ = { einheit: '%', tol: .06, hinweis: 'Auf eine Nachkommastelle gerundet genügt.' };
    /* 0: leichter Einstieg */
    [() => neu({ id: 'zinsen', wer: ich, frage: `Fangen wir klein an: Ich lege ${eur(X)} an. Wie viel schenkt mir die Bank dafür im ersten Jahr?`, soll: X * p1 / 100, bekannt: [[X * q1, 'das ganze Guthaben nach einem Jahr'], [X * p1 / 10, 'zehnmal so viel wie die Zinsen'], [X * p1, 'hundertmal so viel wie die Zinsen']],
        tipp: `Gesucht sind die Zinsen für ein Jahr: ${pz(p1)} von ${eur(X)}.`, weg: `$${tz(X)}\\cdot ${tz(p1 / 100)}=${E}$`, merke: `${eur(X)} bringen im ersten Jahr ${eur(X * p1 / 100)} Zinsen` }),
     () => neu({ id: 'einjahr', wer: ich, frage: `Fangen wir klein an: Ich lege ${eur(X)} an. Wie viel ist nach einem Jahr auf dem Konto?`, soll: X * q1, bekannt: [[X * p1 / 100, 'nur der Betrag der Zinsen'], [X * q1 * q1, 'das Guthaben nach zwei Jahren']],
        tipp: `Die Zinsen kommen zum angelegten Geld dazu.`, weg: `Zinsen: $${tz(X)}\\cdot ${tz(p1 / 100)}=${E}$. Guthaben: $${tz(X)}+${E}=${tz(X * q1)}$.`, merke: `Aus ${eur(X)} werden in einem Jahr ${eur(X * q1)}` })][wahl[0]]();
    /* 1: Zinsfaktor und Zinssatz */
    [() => neu({ id: 'faktor', einheit: '', feld: '', tol: 5e-6, wer: 'bank', frage: `Ich richte das Konto ein. Das Programm will nur eine Zahl: Womit wird das Guthaben jedes Jahr multipliziert?`, soll: q1, bekannt: [[p1 / 100, 'nur der Anteil der Zinsen'], [p1, 'der Zinssatz in Prozent'], [1 + p1 / 10, 'der Faktor für den zehnfachen Zinssatz'], [1 + p1, 'die Zahl ohne das Teilen durch 100']],
        tipp: `Diese Zahl heißt Zinsfaktor $q$. Es gilt $q=1+\\frac{p}{100}$.`, weg: `$q=1+\\frac{${tz(p1)}}{100}=${qt(p1)}$`, merke: `Zinsfaktor bei ${pz(p1)}: $q=${qt(p1)}$` }),
     () => neu({ id: 'satz', einheit: '%', tol: .004, wer: 'beraterin', frage: `Eine andere Bank wirbt so: „Wir multiplizieren dein Geld jedes Jahr mit ${kurz(fak(pA), 4)}!“ Klingt gewaltig. Welcher Zinssatz ist das?`, soll: pA, bekannt: [[100 * fak(pA), 'der Prozentsatz, auf den das Guthaben wächst'], [fak(pA), 'der Faktor selbst'], [pA / 100, 'der Zinssatz als Dezimalzahl']],
        tipp: `Die Zahl ist der Zinsfaktor $q$. Es gilt $q=1+\\frac{p}{100}$, gesucht ist $p$.`, weg: `$p=(${qt(pA)}-1)\\cdot 100=${tz(pA)}$`, merke: `Der Faktor ${kurz(fak(pA), 4)} bedeutet ${pz(pA)} Zinsen` })][wahl[1]]();
    /* 2: Endwert */
    const Wn = W * q1 ** n, WT = `${tz(W)}\\cdot ${qt(p1)}^{${n}}`;
    [() => neu({ id: 'wunsch', wer: ich, frage: `${wer.wunsch} kostet ${eur(W)}. Nur mal angenommen, ich lege das Geld stattdessen bis zum Karriereende an: Wie viel wird daraus?`, soll: Wn, bekannt: [[W * (1 + n * p1 / 100), 'der Betrag ohne Zinsen auf die Zinsen'], [W * q1 ** (n - 1), 'der Betrag ein Jahr zu früh'], [W * q1 ** (n + 1), 'der Betrag ein Jahr zu spät'], [Wn - W, 'nur der Betrag der Zinsen'], [W * q1, 'der Betrag nach einem Jahr'], [W * q1 * n, 'ein Vielfaches vom Guthaben nach einem Jahr']],
        tipp: `Gegeben sind $K_0$, $q$ und $n$, gesucht ist $K_n$: $K_n=K_0\\cdot q^n$.`, weg: `$${WT}\\approx ${tz(cent(Wn))}$`, merke: `${eur(W)} werden in ${jahren(n)} zu ${eur(cent(Wn))}` }),
     () => neu({ id: 'wunschzins', wer: ich, frage: `${wer.wunsch} kostet ${eur(W)}. Nur mal angenommen, ich lege das Geld stattdessen bis zum Karriereende an: Wie viele Euro Zinsen kommen dazu?`, soll: Wn - W, bekannt: [[W * n * p1 / 100, 'der Betrag ohne Zinsen auf die Zinsen'], [Wn, 'das ganze Guthaben am Ende'], [W * p1 / 100, 'nur die Zinsen im ersten Jahr'], [W * q1 ** (n - 1) - W, 'die Summe der Zinsen ein Jahr zu früh']],
        tipp: `Bestimme zuerst das Guthaben am Karriereende mit $K_n=K_0\\cdot q^n$. Davon sind nur die Zinsen gefragt.`, weg: `$${WT}\\approx ${tz(cent(Wn))}$. Zinsen: $${tz(cent(Wn))}-${tz(W)}=${tz(cent(Wn - W))}$.`, merke: `${eur(W)} bringen in ${jahren(n)} ${eur(cent(Wn - W))} Zinsen` })][wahl[2]]();
    /* 3: groß, Laufzeit. Die Entscheidung stellt dieselbe Formel nach dem Anfangskapital um. */
    const ln2 = Math.log(2) / Math.log(q1), log = (x, w) => `n=\\log_{${qt(p1)}}(${x})\\approx ${tz(w, 2)}`;
    [() => neu({ id: 'doppelt', ...JZ, wert: GROSS, wer: 'bank', frage: `Mein Lieblingssatz im Verkauf: „Irgendwann verdoppelt sich Ihr Geld.“ Nach wie vielen Jahren ist das bei diesem Konto denn so weit?`, soll: ln2, bekannt: [[100 / p1, 'die Zeit ohne Zinsen auf die Zinsen'], [Math.log(3) / Math.log(q1), 'die Zeit bis zum Dreifachen']],
        tipp: `Nimm einen beliebigen Betrag, etwa $K_0=100$. Welches $K_n$ gehört dazu? Gesucht ist $n$.`, weg: `Verdoppelt heißt $K_n=2\\cdot K_0$, also $${qt(p1)}^n=2$. $${log(2, ln2)}$`, merke: `Bei ${pz(p1)} verdoppelt sich Geld in ${kurz(ln2, 1)}${NB}Jahren` }),
     () => neu({ id: 'dauer', ...JZ, wert: GROSS, wer: 'praktikantin', frage: `Darf ich auch etwas fragen? Ich habe ${eur(a)} geerbt und will damit eine Wohnung anzahlen. Dafür brauche ich ${eur(b)}. Wie viele Jahre muss mein Geld auf so einem Konto liegen?`, soll: nb, bekannt: [[100 * (b - a) / a / p1, 'die Zeit ohne Zinsen auf die Zinsen'], [b / a, 'das Verhältnis der beiden Beträge']],
        tipp: `Gegeben sind $K_0$, $K_n$ und $q$, gesucht ist $n$. Teile zuerst durch $K_0$.`, weg: `$${qt(p1)}^n=\\frac{${tz(b)}}{${tz(a)}}$. $${log(`\\frac{${tz(b)}}{${tz(a)}}`, nb)}$`, merke: `Aus ${eur(a)} werden in ${kurz(nb, 1)}${NB}Jahren ${eur(b)}` })][wahl[3]]();

    /* ---------- nach dem Zinswechsel ---------- */
    const z2 = o => neu({ zwei: true, ...o }), Kt = tz(cent(Km)), mehr = p2 > p1;
    /* 4: Zwischenwert, braucht die Entscheidung */
    z2({ id: 'zwischen', wer: ich, frage: `Schon ${jahre(m)} rum? Wie viel ist denn jetzt auf dem Konto?`, soll: Km, bekannt: [[A * (1 + m * p1 / 100), 'der Betrag ohne Zinsen auf die Zinsen'], [A * q2 ** m, 'der Betrag mit dem neuen Zinssatz'], [A * q1 ** n, 'der Betrag am Karriereende ohne Zinswechsel'], [A * q1 ** (m - 1), 'der Betrag ein Jahr früher'], [A * q1 ** (m + 1), 'der Betrag ein Jahr später'], [Km - A, 'nur der Betrag der Zinsen'], [A * q1 ** rest, 'der Betrag nach den falschen Jahren']],
      tipp: `Bis heute galt der alte Zinssatz. Angelegt wurden ${eur(A)}.`, weg: `$${tz(A)}\\cdot ${qt(p1)}^{${m}}\\approx ${Kt}$`, merke: `Nach ${jahren(m)} sind ${eur(cent(Km))} auf dem Konto` });
    /* 5: leicht */
    [() => z2({ id: 'naechstes', wer: 'beraterin', frage: `Und mit dem neuen Zinssatz: Wie viele Euro Zinsen gibt es dann im nächsten Jahr?`, soll: Km * p2 / 100, bekannt: [[Km * p1 / 100, 'der Betrag mit dem alten Zinssatz'], [Km * q2, 'das ganze Guthaben nach dem nächsten Jahr'], [A * p2 / 100, 'der Betrag für das zuerst angelegte Geld']],
        tipp: `Verzinst wird, was jetzt auf dem Konto ist, nicht der Betrag vom Anfang.`, weg: `$${Kt}\\cdot ${tz(p2 / 100)}\\approx ${tz(cent(Km * p2 / 100))}$`, merke: `Zinsen im nächsten Jahr: ${eur(cent(Km * p2 / 100))}` }),
     () => z2({ id: 'unterschied', wer: 'beraterin', frage: `Was macht das aus? Wie viele Euro Zinsen gibt es im nächsten Jahr ${mehr ? 'mehr' : 'weniger'}, als es mit dem alten Zinssatz gewesen wären?`, soll: Km * Math.abs(p2 - p1) / 100, bekannt: [[Km * p2 / 100, 'der Betrag aller Zinsen im nächsten Jahr'], [Km * p1 / 100, 'der Betrag aller Zinsen mit dem alten Zinssatz'], [A * Math.abs(p2 - p1) / 100, 'der Unterschied für das zuerst angelegte Geld']],
        tipp: `Die Zinssätze ${pz(p1)} und ${pz(p2)} gelten beide für das Geld, das jetzt auf dem Konto ist. Gesucht ist nur der Unterschied.`, weg: `$${Kt}\\cdot (${tz(Math.max(p1, p2) / 100)}-${tz(Math.min(p1, p2) / 100)})\\approx ${tz(cent(Km * Math.abs(p2 - p1) / 100))}$`, merke: `Im nächsten Jahr gibt es ${eur(cent(Km * Math.abs(p2 - p1) / 100))} ${mehr ? 'mehr' : 'weniger'} Zinsen` })][wahl[5]]();
    /* 6: groß, Zinssatz */
    const fremd = wahl[6], qd = 1 + pd / 100;
    z2({ id: 'zinssatz', ...PZ, wert: GROSS, wer: fremd ? 'praktikantin' : 'mutter', frage: fremd ? `Eine andere Bank wirbt mit einem Plakat: „Bei uns werden aus ${eur(c)} in ${jahren(k)} ganze ${eur(d)}!“ Der Zinssatz steht nirgends, nicht einmal klein gedruckt. Wie hoch ist er?` : `Mein Sparbrief war auch nicht schlecht! Aus ${eur(c)} sind in ${jahren(k)} ${eur(d)} geworden. Welcher Zinssatz war das eigentlich?`, soll: pd,
      bekannt: [[100 * (d - c) / c / k, 'der Zinssatz ohne Zinsen auf die Zinsen'], [100 * (d - c) / c, 'das Wachstum über die ganze Zeit'], [qd, 'der Zinsfaktor'], [pd / 100, 'der Zinssatz als Dezimalzahl'], [100 * qd, 'der Prozentsatz, auf den das Guthaben in einem Jahr wächst']],
      tipp: `Gegeben sind $K_0$, $K_n$ und $n$. Bestimme zuerst den Zinsfaktor $q$, daraus den Zinssatz.`, weg: `$q=\\sqrt[${k}]{\\frac{${tz(d)}}{${tz(c)}}}\\approx ${tz(qd, 4)}$, also $p\\approx ${tz(pd, 2)}$`, merke: `${fremd ? 'Die andere Bank zahlt' : 'Der Sparbrief brachte'} rund ${kurz(pd, 1)}${NB}%` });
    /* 7: leicht */
    z2({ id: 'bisher', wer: 'bank', frage: `${fremd ? 'Plakate kann jeder drucken.' : 'Kein schlechter Sparbrief!'} Unser Konto war aber auch fleißig: Angelegt wurden ${eur(A)}. Wie viele Euro Zinsen sind bis heute dazugekommen?`, soll: Km - A, bekannt: [[Km, 'das ganze Guthaben von heute'], [A * p1 / 100, 'nur die Zinsen im ersten Jahr'], [m * A * p1 / 100, 'der Betrag ohne Zinsen auf die Zinsen']],
      tipp: `Wie viel heute auf dem Konto ist, steht im Notizblock.`, weg: `$${Kt}-${tz(A)}=${tz(cent(cent(Km) - A))}$`, merke: `Bis heute sind ${eur(cent(Km - A))} Zinsen dazugekommen` });
    return T;
  }

  /* ---------- Entscheidung 1: heute weglegen ---------- */
  const nahe = (v, x) => Math.abs(v - x) <= Math.max(2, .002 * x), d0 = x => eur(Math.round(x), 0);
  const werteAnlage = (s, x) => ({ x, stufe: stufe(x, s.K0), d: x - s.K0, ende: x * s.q1 ** s.n });
  function berichtAnlage(s, e) {
    const { wer, Z, n, p1, q1, K0, bauch, H } = s, { x, ende } = e, gut = e.stufe === 'gut', wn = wer.name;
    const kopf = gut ? 'Punktlandung am Karriereende.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Das reicht, sogar mit etwas Luft.' : 'Knapp am Ziel vorbei.') : e.d > 0 ? 'Viel mehr als nötig liegt fest.' : 'Am Karriereende fehlt Geld.';
    const grund = gut ? '' : nahe(x, bauch) ? `Das war Onkel Ralles Vorschlag. Er zieht ${zahl(n)}-mal ${pz(p1)} vom Ziel ab. Die Zinsen gibt es aber auf den angelegten Betrag, und der ist kleiner als das Ziel.`
      : nahe(x, Z / (1 + n * p1 / 100)) ? 'So wäre es, wenn nur der Betrag vom Anfang Zinsen brächte. Auch die Zinsen bringen aber Zinsen.' : nahe(x, Z) ? 'Das ist schon das ganze Ziel. Die Zinsen helfen aber mit.'
      : e.d > 0 ? `So bleibt ${wn} heute weniger übrig als möglich.` : 'Die Zinsen gleichen das nicht aus.';
    const satz = `Aus ${eur(x)} werden in ${jahren(n)} ${d0(ende)}. ${gut ? `Damit ist das Ziel erreicht, und ${d0(H - x)} bleiben heute frei.` : ende < Z ? `Zum Ziel fehlen ${d0(Z - ende)}.` : `Das sind ${d0(ende - Z)} mehr als gebraucht. Dafür fehlen heute ${d0(e.d)}.`}`;
    const Q = [[x, 'dein Betrag'], [K0, 'richtiger Betrag'], [bauch, 'Onkel Ralle']], R = []; Q.forEach(([v, t]) => { const r = R.find(o => Math.abs(o.v - v) < .006); if (r) r.t.push(t); else R.push({ v, t: [t] }); });
    const zeilen = R.sort((u, v) => u.v - v.v).map(({ v, t }) => { const E = v * q1 ** n, r = Math.round(E - Z); return [t.join(', '), eur(cent(v)), d0(E), r ? (r > 0 ? '+' : '') + eur(r, 0) : 'genau', t.includes('dein Betrag') ? 'deine' : t.includes('richtiger Betrag') ? 'sgut' : '']; });
    return { kopf, wahl: `Du legst ${eur(x)} weg. ${grund}`, satz, titel: 'Was muss heute weggelegt werden?', spalten: ['', 'heute', `nach ${jahren(n)}`, 'gegenüber dem Ziel'], zeilen,
      rechnung: `Gesucht ist $K_0$: $K_0=\\frac{K_n}{q^n}=\\frac{${tz(Z)}}{${qt(p1)}^{${n}}}\\approx ${tz(cent(K0))}$ €` };
  }

  /* ---------- Entscheidung 2: neue Zusage ---------- */
  const werteZusage = (s, x) => ({ x, stufe: stufe(x, s.soll), d: x - s.soll });
  function berichtZusage(s, e) {
    const { wer, Z, A, n, m, rest, p1, p2, q1, q2, Km, soll } = s, x = e.x, gut = e.stufe === 'gut', wn = wer.name;
    const kopf = gut ? 'Die Zusage hält.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu viel versprochen.' : 'Etwas zu vorsichtig.') : e.d > 0 ? 'Zu viel versprochen.' : 'Unnötig tief gestapelt.';
    const grund = gut ? '' : nahe(x, Z) || nahe(x, A * q1 ** n) ? `Die alte Zusage gilt nur, wenn der Zinssatz ${zahl(n)}${NB}Jahre lang gleich bleibt.` : nahe(x, A * q2 ** n) ? `Du hast ${zahl(n)}${NB}Jahre lang mit ${pz(p2)} gerechnet. In den ersten ${jahren(m)} galten aber ${pz(p1)}.`
      : nahe(x, Km * (1 + rest * p2 / 100)) ? 'Auch die Zinsen der letzten Jahre bringen wieder Zinsen.' : nahe(x, Km * q2 ** n) ? `Der neue Zinssatz gilt nur noch ${jahre(rest)}, nicht ${zahl(n)}.` : nahe(x, Km) ? 'So viel ist schon heute da. Bis zum Karriereende kommen noch Zinsen dazu.'
      : e.d > 0 ? 'So viel kommt mit dem neuen Zinssatz nicht zusammen.' : 'Es kommt mehr zusammen, als du zusagst.';
    const satz = `Am Karriereende sind ${d0(soll)} auf dem Konto. ${gut ? `${wn} kann fest damit planen.` : e.d > 0 ? `Es fehlen ${d0(e.d)}, die ${wn} schon verplant hat.` : `${d0(-e.d)} mehr als zugesagt. ${wn} hat dafür umsonst verzichtet.`}`;
    const Q = [[x, 'deine Zusage'], [soll, `erst ${pz(p1)}, dann ${pz(p2)}`], [Z, 'Onkel Ralle: alles bleibt'], [A * q2 ** n, `immer ${pz(p2)}`]], R = []; Q.forEach(([v, t]) => { const r = R.find(o => Math.abs(o.v - v) < .006); if (r) r.t.push(t); else R.push({ v, t: [t] }); });
    const zeilen = R.sort((u, v) => u.v - v.v).map(({ v, t }) => { const r = Math.round(v - soll); return [t.join(', '), eur(cent(v)), r ? (r > 0 ? '+' : '') + eur(r, 0) : 'genau', t.includes('deine Zusage') ? 'deine' : Math.abs(v - soll) < .006 ? 'sgut' : '']; });
    return { kopf, wahl: `Du sagst ${wn} ${eur(x)} zu. ${grund}`, satz, titel: 'Wie viel ist am Karriereende da?', spalten: ['', 'Summe', 'gegenüber dem Konto'], zeilen,
      rechnung: `Zwischenwert nach ${jahren(m)}: $K_{${m}}\\approx ${tz(cent(Km))}$ €. Danach noch ${jahre(rest)} mit ${pz(p2)}: $${tz(cent(Km))}\\cdot ${qt(p2)}^{${rest}}\\approx ${tz(cent(soll))}$ €` };
  }

  function partie(key, seed, wunsch, letzte) { return ziehe(key, Kern.fall(FAELLE, seed, wunsch, letzte).zins, seed); }
  return { LEUTE, FAELLE, KLIENTEN: ANPFIFF, ZAHLEN, ziehe, partie, fragen, rueckmeldung, stufe, cent, werteAnlage, berichtAnlage, werteZusage, berichtZusage };
})();
if (typeof module !== 'undefined') module.exports = Handgeld;
