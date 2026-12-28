'use strict';
/* Zwei Verträge, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../nachspielzeit-gemeinsam/klienten.js.
   Vertrag B zahlt b0 sofort und b1 in n Jahren, K ist sein heutiger Wert. Vertrag A zahlt alles sofort: a0 im Umschlag, G vereinbart.
   Danach zahlt A nur so sofort, off bleibt offen, soll ist die passende Restzahlung in m Jahren. p, q: Zinssatz und Zinsfaktor der Bank. */
const Vertraege = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { ANPFIFF, jahre, jahren, pz, fak, qt, kurz } = Klienten;
  const LEUTE = { beraterin: 'Beraterin', bank: 'Bankberater', mika: 'Mika', dario: 'Dario', leni: 'Leni', ralle: 'Onkel Ralle', praktikantin: 'Praktikantin', verhandler: 'Unterhändler von A' };
  /* besser: welcher Vertrag heute mehr wert ist, sobald der Umschlag offen ist. In der Summe zahlt B immer mehr. */
  const FAELLE = { besser: ['a', 'b'] };
  /* wer dahintersteckt: art „zwei Teams“, a und b die Namen */
  const PARTNER = {
    mika: { art: 'Teams', a: 'Team Pixelsturm', b: 'Team Nachteule' },
    dario: { art: 'Labels', a: 'Label Goldrille', b: 'Label Tiefton' },
    leni: { art: 'Vereine', a: 'FC Abendrot', b: 'SV Nebelhorn' },
  };
  /* Beträge in Tausend: b0, b1 als [von, bis, Schritt]; r: Schritt für Umschlag und Teilzahlung in Euro */
  const ZAHLEN = {
    mika: { b0: [20, 45, 5], b1: [50, 90, 5], r: 1000 },
    dario: { b0: [50, 110, 10], b1: [130, 230, 10], r: 1000 },
    leni: { b0: [150, 300, 10], b1: [350, 650, 10], r: 5000 },
  };
  const SEHR = .002, NOCH = .05;   /* sehr gut und brauchbar: höchstens so weit neben der Lösung, als Anteil */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + .01 ? 'gut' : d <= NOCH * soll + .01 ? 'brauchbar' : 'daneben'; };
  const fern = (v, soll, um = 1.08 * NOCH) => Math.abs(v - soll) > um * soll, cent = x => Math.round(x * 100 + 1e-7) / 100, rund = (x, s) => Math.round(x / s) * s;

  /* Anderes Angebot: b0 liegt t Jahre zu p1 und r Jahre zu p2, am Ende sind es X. lock: erst viel, dann wenig, sonst umgekehrt.
     Es bringt immer weniger als die eigene Bank. Deshalb bleibt deren Zinssatz der Maßstab.
     Ist t gesucht, dauert es nicht n Jahre: Sonst ließe sich t am Zeitstrahl abzählen. */
  function angebot(z, lock, b0, n, p) {
    for (let i = 0; i < 40; i++) {
      const t = lock ? z.aus(2, 7) : z.aus(2, n - 2), r = lock ? z.aus(2, 4) : n - t, tief = z.aus(2, 10) / 4, hoch = z.aus(18, 32) / 4, p1 = lock ? hoch : tief, p2 = lock ? tief : hoch, q1 = fak(p1), q2 = fak(p2), Z = b0 * q1 ** t, X = Math.round(Z * q2 ** r), E = b0 * fak(p) ** (t + r);
      if (t === r || (lock && (t + r === n || t === n || n - r < 2)) || hoch < p + .5 || tief > p - .5 || X > .985 * E || X < .85 * E) continue;
      const v = lock ? Math.log(X / q2 ** r / b0) / Math.log(q1) : 100 * ((X / Z) ** (1 / r) - 1), einfach = lock ? 100 * (X / q2 ** r / b0 - 1) / p1 : 100 * (X / Z - 1) / r;
      if (Math.abs(einfach - v) < .08) continue;
      return { t, r, p1, p2, q1, q2, Z, X, v, einfach };
    }
    return null;
  }

  /* Gezogen wird, bis jeder naheliegende Fehler außerhalb der Wertung liegt (README.md, „Zahlen“) */
  function ziehe(key, besser, seed) {
    const wer = ANPFIFF.find(p => p.key === key), Z = ZAHLEN[key], z = zufall(seed); let anteil, wachs;   /* Wert von B gemessen an der Summe und Restzahlung gemessen am offenen Rest: breit gestreut gegen Schätzen */
    for (let i = 0; i < 200000; i++) {
      if (i % 4000 === 0) { anteil = z.aus(75, 87) / 100; wachs = z.aus(117, 142) / 100; }
      const b0 = 1000 * z.aus(...Z.b0), b1 = 1000 * z.aus(...Z.b1), n = z.aus(4, 8), p = z.einer([3, 3.25, 3.5, 3.75, 4, 4.25, 4.5, 4.75, 5, 5.25, 5.5]), q = fak(p), summe = b0 + b1, B1 = b1 / q ** n, K = b0 + B1;
      if (b1 === 2 * b0 || Math.abs(K / summe - anteil) > .01) continue;
      if (![summe, summe / q ** n, B1, b0 * q ** n + b1, b0 + b1 / q].every(v => fern(v, K)) || !fern(b0 + b1 / (1 + n * p / 100), K, .012) || !fern(b0 + b1 * (1 - n * p / 100), K, .012)) continue;
      const a0 = rund(K * z.aus(...besser === 'a' ? [104, 110] : [88, 96]) / 100, Z.r); if (besser === 'a' ? a0 < 1.03 * K || a0 > .97 * summe : a0 > .97 * K) continue;
      const G = besser === 'a' ? a0 : Math.ceil(K / Z.r) * Z.r; if (G >= .985 * summe) continue;
      /* zweiter Teil */
      const so = rund(G * z.aus(35, 65) / 100, 5 * Z.r), off = G - so, m = z.aus(4, 8), soll = off * q ** m;
      if (m === n || so === b0 || so === off || Math.abs(q ** m - wachs) > .02 || ![off, G * q ** m - so, G * q ** m, off * q, off / q ** m, so, so * q ** m].every(v => fern(v, soll)) || !fern(off * (1 + m * p / 100), soll, .0105)) continue;
      /* Nebenfragen: anderes Angebot für b0 mit Zinswechsel; Vorschlag x für den Rest in h Jahren */
      if (Math.abs(b0 * q ** n - b1) < .02 * b1) continue;
      const lock = z.aus(0, 1), an = angebot(z, lock, b0, n, p); if (!an) continue;
      const h = z.aus(3, 7), x = rund(off * (1 + z.aus(4, 22) / 100), Z.r / 2), ps = 100 * ((x / off) ** (1 / h) - 1), hn = Math.log(x / off) / Math.log(q), lin = 100 * (x - off) / off;
      if (h === m || ps < .8 || ps > p - .6 || Math.abs(lin / h - ps) < .13 || hn < 1.6 || Math.abs(lin / p - hn) < .13 || Math.abs(hn - Math.round(hn)) < .08 || !fern(x, soll)) continue;
      return { wer, bei: PARTNER[key], besser, seed, b0, b1, n, p, q, summe, B1, K, a0, G, so, off, m, soll, an, h, x, ps, hn, wahl: Array.from({ length: 7 }, (_, j) => j === 2 ? lock : z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, besser, seed]);
  }

  const schreibe = (v, f) => f.einheit === '€' ? eur(v) : kurz(v, 2) + NB + f.einheit;
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe, nah: (q, w, x) => q.einheit === '€' ? Math.max(.6, 2e-5 * Math.abs(x)) : .06,
    knapp: (q, w) => Math.abs(w - q.soll) <= .01 * q.soll ? 'Das ist knapp daneben. Rechne mit ungerundeten Zwischenwerten.' : '' });

  /* Die acht Fragen: vier vor dem Umschlag, vier zur Ratenzahlung */
  function fragen(s) {
    const { wer, bei, b0, b1, n, p, q, summe, G, so, off, an, h, x, ps, hn, wahl } = s, T = [], ich = wer.key, t = v => tz(v), Q = `${qt(p)}`;
    const neu = o => T.push({ wert: KLEIN, einheit: '€', tol: 1, hinweis: '', ...o, bekannt: o.bekannt.map(([wert, name]) => ({ wert, name })) }), eins = { hinweis: 'Auf eine Nachkommastelle gerundet genügt.', tol: .06 };
    /* 0: leichter Einstieg */
    [() => neu({ id: 'summe', wer: ich, frage: `Ich mag ja große Zahlen. Wie viel zahlt Vertrag B insgesamt?`, soll: summe, bekannt: [[b0, 'nur die Zahlung, die sofort kommt'], [b1, 'nur die spätere Zahlung'], [b1 - b0, 'der Unterschied der beiden Zahlungen']],
        tipp: `Links stehen zwei Zahlungen auf dem Zeitstrahl. Hier sollst du sie nur zusammenzählen.`, weg: `$${t(b0)}+${t(b1)}=${t(summe)}$`, merke: `Vertrag B zahlt insgesamt ${eur(summe)}` }),
     () => neu({ id: 'mehr', wer: ich, frage: `Vertrag B zahlt zweimal. Wie viel mehr kommt beim zweiten Mal als beim ersten?`, soll: b1 - b0, bekannt: [[summe, 'die Summe der beiden Zahlungen'], [b0, 'nur die Zahlung, die sofort kommt'], [b1, 'nur die spätere Zahlung']],
        tipp: `Beide Zahlungen stehen links auf dem Zeitstrahl. Gesucht ist der Unterschied.`, weg: `$${t(b1)}-${t(b0)}=${t(b1 - b0)}$`, merke: `Bei Vertrag B kommen später ${eur(b1 - b0)} mehr als sofort` })][wahl[0]]();
    /* 1: aufzinsen */
    const E = b0 * q ** n, ET = `$${t(b0)}\\cdot ${Q}^{${n}}\\approx ${t(cent(E))}$`;
    [() => neu({ id: 'auf', wer: 'bank', frage: `Geld, das sofort kommt, kann bei uns arbeiten. Nehmen wir die ${eur(b0)} aus Vertrag B: Wie viel sind sie bei ${pz(p)} nach ${jahren(n)} wert?`, soll: E, bekannt: [[b0 * (1 + n * p / 100), 'der Betrag ohne Zinsen auf die Zinsen'], [E - b0, 'nur der Betrag der Zinsen'], [b0 / q ** n, 'der Wert in die falsche Richtung gerechnet'], [b0 * q, 'der Betrag nach einem Jahr']],
        tipp: `Gegeben sind $K_0$, $q$ und $n$, gesucht ist $K_n$: $K_n=K_0\\cdot q^n$.`, weg: ET, merke: `${eur(b0)} von heute sind in ${jahren(n)} ${eur(cent(E))} wert` }),
     () => neu({ id: 'aufzins', wer: 'bank', frage: `Geld, das sofort kommt, kann bei uns arbeiten. Nehmen wir die ${eur(b0)} aus Vertrag B: Wie viele Euro Zinsen bringen sie bei ${pz(p)} in ${jahren(n)}?`, soll: E - b0, bekannt: [[b0 * n * p / 100, 'der Betrag ohne Zinsen auf die Zinsen'], [E, 'das ganze Guthaben'], [b0 * p / 100, 'nur die Zinsen im ersten Jahr']],
        tipp: `Bestimme zuerst das Guthaben mit $K_n=K_0\\cdot q^n$. Davon sind nur die Zinsen gefragt.`, weg: `${ET}. Zinsen: $${t(cent(E))}-${t(b0)}=${t(cent(cent(E) - b0))}$.`, merke: `${eur(b0)} bringen in ${jahren(n)} ${eur(cent(E - b0))} Zinsen` })][wahl[1]]();
    /* 2: groß, Zinswechsel; gesucht ist der zweite Zinssatz oder die Dauer der ersten Phase */
    const { t: t1, r, p1, p2, q1, X, v, einfach } = an, Q1 = qt(p1), Q2 = qt(p2), S = cent(an.Z), Zt = cent(X / an.q2 ** r), ende = `Das andere Angebot macht aus ${eur(b0)} in ${jahren(t1 + r)} nur ${eur(X)}`;
    [() => neu({ id: 'phase2', ...eins, einheit: '%', wert: GROSS, wer: 'praktikantin', frage: `Eine andere Bank will die ${eur(b0)} aus Vertrag B: ${jahre(t1)} lang ${pz(p1)}, danach ${jahre(r)} lang einen höheren Zinssatz. Am Ende sind es ${eur(X)}. Wie hoch ist der zweite Zinssatz?`, soll: v,
        bekannt: [[einfach, 'der Zinssatz ohne Zinsen auf die Zinsen'], [100 * ((X / b0) ** (1 / r) - 1), 'der Zinssatz ohne Zinsen in der ersten Zeit'], [100 * ((X / b0) ** (1 / n) - 1), 'der durchschnittliche Zinssatz über die ganze Zeit'], [100 * (X / an.Z - 1), 'das Wachstum über die ganze zweite Zeit'], [1 + v / 100, 'der Zinsfaktor']],
        tipp: `Bestimme zuerst das Guthaben nach ${jahren(t1)}. Es ist das $K_0$ für die zweite Zeit. Das nennt man Zinssatzwechsel.`, weg: `$${t(b0)}\\cdot ${Q1}^{${t1}}\\approx ${t(S)}$. $q=\\sqrt[${r}]{\\frac{${t(X)}}{${t(S)}}}\\approx ${tz(1 + v / 100, 4)}$, also $p\\approx ${tz(v, 2)}$`, merke: ende }),
     () => neu({ id: 'phase1', ...eins, einheit: 'Jahre', wert: GROSS, wer: 'praktikantin', frage: `Eine andere Bank will die ${eur(b0)} aus Vertrag B: Erst gibt es ${pz(p1)}, in den letzten ${jahren(r)} nur noch ${pz(p2)}. Am Ende sind es ${eur(X)}. Wie viele Jahre lang gibt es die ${pz(p1)}?`, soll: v,
        bekannt: [[einfach, 'die Zeit ohne Zinsen auf die Zinsen'], [Math.log(X / b0) / Math.log(q1), `die Zeit, wenn es immer ${pz(p1)} gäbe`], [n, 'die Laufzeit von Vertrag B'], [r, 'die Dauer der zweiten Zeit'], [n - r, 'der Rest der Laufzeit von Vertrag B']],
        tipp: `Rechne vom Ende zurück: Bestimme zuerst das Guthaben vor den letzten ${jahren(r)}. Das ist das $K_n$ für die erste Zeit.`, weg: `$\\frac{${t(X)}}{${Q2}^{${r}}}\\approx ${t(Zt)}$. $n=\\log_{${Q1}}(\\frac{${t(Zt)}}{${t(b0)}})\\approx ${tz(v, 2)}$`, merke: ende })][wahl[2]]();
    /* 3: leicht, die spätere Zahlung aus Vertrag B ein Jahr zurück; die Entscheidung geht den ganzen Weg */
    [() => neu({ id: 'frueher', wer: 'bank', frage: `Dann doch lieber zu uns. Übrigens: Vertrag B könnte die ${eur(b1)} auch ein Jahr früher zahlen, dann aber etwas weniger. Welcher Betrag wäre genauso viel wert?`, soll: b1 / q, bekannt: [[b1 * q, 'der Wert in die falsche Richtung gerechnet'], [b1 * (1 - p / 100), 'der Betrag, wenn die Zinsen einfach abgezogen werden'], [b1 - b1 / q, 'nur der Unterschied'], [b1 / q ** n, 'der Wert von heute']],
        tipp: `Aus dem gesuchten Betrag werden in einem Jahr mit ${pz(p)} Zinsen ${eur(b1)}. Er ist also $K_0$.`, weg: `$\\frac{${t(b1)}}{${Q}}\\approx ${t(cent(b1 / q))}$`, merke: `Ein Jahr früher sind die ${eur(b1)} aus Vertrag B ${eur(cent(b1 / q))} wert` }),
     () => neu({ id: 'wenigerfrueher', wer: 'bank', frage: `Dann doch lieber zu uns. Übrigens: Vertrag B könnte die ${eur(b1)} auch ein Jahr früher zahlen. Wie viel weniger dürfte es dann sein, ohne dass ${wer.name} etwas verliert?`, soll: b1 - b1 / q, bekannt: [[b1 / q, 'der Betrag selbst, nicht der Unterschied'], [b1 * p / 100, 'der Betrag, wenn die Zinsen auf die ganze Zahlung gerechnet werden']],
        tipp: `Bestimme zuerst den Betrag, aus dem in einem Jahr mit ${pz(p)} Zinsen ${eur(b1)} werden.`, weg: `$\\frac{${t(b1)}}{${Q}}\\approx ${t(cent(b1 / q))}$ und $${t(b1)}-${t(cent(b1 / q))}=${t(cent(b1 - cent(b1 / q)))}$`, merke: `Ein Jahr früher sind die ${eur(b1)} aus Vertrag B ${eur(cent(b1 / q))} wert` })][wahl[3]]();

    /* ---------- nur ein Teil kommt sofort ---------- */
    const v2 = o => neu({ zwei: true, ...o });
    /* 4: Zwischenwert, braucht die Entscheidung */
    v2({ id: 'offen', wer: ich, frage: `Moment. Wie viel vom vereinbarten Geld fehlt mir denn dann heute?`, soll: off, bekannt: [[so, 'der Teil, der sofort kommt'], [G, 'das ganze vereinbarte Geld'], [G + so, 'die Summe statt des Unterschieds']],
      tipp: `Vereinbart ist eine Zahlung, die ganz heute kommen sollte. Ein Teil davon kommt auch.`, weg: `$${t(G)}-${t(so)}=${t(off)}$`, merke: `Heute bleiben ${eur(off)} offen` });
    /* 5: groß, Zinssatz oder Laufzeit */
    [() => v2({ id: 'zinssatz', ...eins, einheit: '%', wert: GROSS, wer: 'beraterin', frage: `Der Unterhändler schlägt vor: „Statt ${eur(off)} heute gibt es ${eur(x)} in ${jahren(h)}.“ Das klingt großzügig. Wie viel Prozent Zinsen im Jahr sind das?`, soll: ps, bekannt: [[100 * (x - off) / off / h, 'der Zinssatz ohne Zinsen auf die Zinsen'], [100 * (x - off) / off, 'das Wachstum über die ganze Zeit'], [1 + ps / 100, 'der Zinsfaktor'], [p, 'der Zinssatz der Bank']],
        tipp: `Gegeben sind $K_0$, $K_n$ und $n$. Bestimme zuerst den Zinsfaktor $q$, daraus den Zinssatz.`, weg: `$q=\\sqrt[${h}]{\\frac{${t(x)}}{${t(off)}}}\\approx ${tz(1 + ps / 100, 4)}$, also $p\\approx ${tz(ps, 2)}$`, merke: `Der Vorschlag bringt nur ${kurz(ps, 1)}${NB}%, die Bank zahlt ${pz(p)}` }),
     () => v2({ id: 'dauer', ...eins, einheit: 'Jahre', wert: GROSS, wer: 'beraterin', frage: `Der Unterhändler schlägt vor: „Statt ${eur(off)} heute gibt es später ${eur(x)}.“ Wann, sagt er nicht. Nach wie vielen Jahren hätte man das bei der Bank auch?`, soll: hn, bekannt: [[100 * (x - off) / off / p, 'die Zeit ohne Zinsen auf die Zinsen'], [x / off, 'das Verhältnis der beiden Beträge']],
        tipp: `Gegeben sind $K_0$, $K_n$ und $q$, gesucht ist $n$. Teile zuerst durch $K_0$.`, weg: `$${Q}^n=\\frac{${t(x)}}{${t(off)}}$. $n=\\log_{${Q}}(\\frac{${t(x)}}{${t(off)}})\\approx ${tz(hn, 2)}$`, merke: `Bei der Bank werden aus ${eur(off)} in ${kurz(hn, 1)}${NB}Jahren ${eur(x)}` })][wahl[5]]();
    /* 6: leicht, ein Jahr */
    [() => v2({ id: 'einjahr', wer: ich, frage: `Angenommen, ich warte nur ein einziges Jahr auf die ${eur(off)}. Wie viel müsste dann kommen, damit ich nichts verliere?`, soll: off * q, bekannt: [[off * p / 100, 'nur der Betrag der Zinsen'], [off, 'der Betrag, der heute fehlt'], [off / q, 'der Wert in die falsche Richtung gerechnet']],
        tipp: `Bei der Bank kämen in dem Jahr ${pz(p)} Zinsen dazu.`, weg: `$${t(off)}\\cdot ${Q}=${t(off * q)}$`, merke: `Nach einem Jahr müssten es ${eur(off * q)} sein` }),
     () => v2({ id: 'entgeht', wer: ich, frage: `Die ${eur(off)} könnten ja auch auf meinem Konto liegen. Wie viele Euro Zinsen entgehen mir im ersten Jahr?`, soll: off * p / 100, bekannt: [[off * q, 'der Betrag mit den Zinsen zusammen'], [G * p / 100, 'der Betrag für das ganze vereinbarte Geld'], [so * p / 100, 'der Betrag für den Teil, der sofort kommt']],
        tipp: `Gesucht sind die Zinsen für ein Jahr: ${pz(p)} von ${eur(off)}.`, weg: `$${t(off)}\\cdot ${t(p / 100)}=${t(off * p / 100)}$`, merke: `Im ersten Jahr entgehen ${eur(off * p / 100)} Zinsen` })][wahl[6]]();
    /* 7: leicht */
    v2({ id: 'anteil', ...eins, einheit: '%', wer: 'praktikantin', frage: `Mal ehrlich: Wie viel Prozent vom vereinbarten Geld kommen heute wirklich?`, soll: 100 * so / G, bekannt: [[100 * off / G, 'der Anteil, der noch fehlt'], [so / G, 'der Anteil als Dezimalzahl, nicht in Prozent'], [100 * G / so, 'das vereinbarte Geld gemessen an der Zahlung heute, nicht umgekehrt'], [100 * so / off, 'die Zahlung heute, gemessen am offenen Rest']],
      tipp: `Das ganze vereinbarte Geld sind 100${NB}%.`, weg: `$\\frac{${t(so)}}{${t(G)}}\\cdot 100\\approx ${tz(100 * so / G, 2)}$`, merke: `Heute kommen ${kurz(100 * so / G, 1)}${NB}% vom vereinbarten Geld` });
    return T;
  }

  /* ---------- Berichte ---------- */
  const nahe = (v, w) => Math.abs(v - w) <= Math.max(2, .002 * w), d0 = v => eur(Math.round(v), 0);
  const gruppen = L => L.reduce((R, [v, t]) => { const r = R.find(o => Math.abs(o.v - v) < .006); if (r) r.t.push(t); else R.push({ v, t: [t] }); return R; }, []).sort((a, b) => a.v - b.v);

  /* Entscheidung 1: Grenze für Vertrag A. nimmt: Der Umschlag erreicht deine Grenze */
  const werteGrenze = (s, x) => ({ x, stufe: stufe(x, s.K), d: x - s.K, nimmt: s.a0 >= x });
  function berichtGrenze(s, e) {
    const { wer, b0, b1, n, p, q, K, a0, summe, besser } = s, { x, nimmt } = e, gut = e.stufe === 'gut', wn = wer.name, richtig = nimmt === (besser === 'a');
    const kopf = gut ? 'Genau die richtige Grenze.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu hoch angesetzt.' : 'Etwas zu niedrig angesetzt.') : e.d > 0 ? 'Die Grenze liegt viel zu hoch.' : 'Die Grenze liegt viel zu niedrig.';
    const grund = gut ? '' : nahe(x, summe) ? `Das war Onkel Ralles Vorschlag. Er zählt Geld von heute und Geld in ${jahren(n)} zusammen, als wäre es gleich viel wert.` : nahe(x, summe / q ** n) ? 'Die erste Zahlung kommt aber sofort. Sie ist heute genau so viel wert, wie draufsteht.'
      : nahe(x, b1 / q ** n) ? `Dabei fehlt die Zahlung, die sofort kommt.` : nahe(x, b0 * q ** n + b1) ? `So viel ist Vertrag B in ${jahren(n)} wert. Vertrag A zahlt aber heute.` : nahe(x, b0 + b1 / (1 + n * p / 100)) || nahe(x, b0 + b1 * (1 - n * p / 100)) ? 'Auch die Zinsen bringen Zinsen.'
      : e.d > 0 ? 'So viel ist Vertrag B heute nicht wert.' : 'Vertrag B ist heute mehr wert.';
    const satz = `Im Umschlag stehen ${eur(a0)}. ${besser === 'a' ? `Das ist heute ${d0(a0 - K)} mehr wert als Vertrag B, obwohl B in der Summe mehr zahlt.` : `Das ist heute ${d0(K - a0)} weniger wert als Vertrag B.`} ${richtig ? `Mit deiner Grenze ${nimmt ? 'greifst du zu' : 'lehnst du ab'}, und das ist richtig.` : nimmt ? `Mit deiner Grenze greifst du trotzdem zu.` : `Mit deiner Grenze lehnst du das bessere Angebot ab.`}`;
    const zeilen = gruppen([[x, 'deine Grenze'], [K, 'heutiger Wert von B'], [summe, 'Onkel Ralle']]).map(({ v, t }) => [t.join(', '), eur(cent(v)), a0 >= v ? 'annehmen' : 'ablehnen', t.includes('deine Grenze') ? 'deine' : t.includes('heutiger Wert von B') ? 'sgut' : '']);
    return { kopf, wahl: `Du gibst Vertrag A ab ${eur(x)} den Vorzug. ${grund}`, satz, titel: 'Ab wann ist Vertrag A besser?', spalten: ['', 'Grenze', `bei ${eur(a0)}`], zeilen, rechnung: `Die spätere Zahlung ist heute $\\frac{${tz(b1)}}{${qt(p)}^{${n}}}\\approx ${tz(cent(s.B1))}$ € wert. Dazu kommt, was sofort gezahlt wird: $${tz(b0)}+${tz(cent(s.B1))}=${tz(cent(b0 + cent(s.B1)))}$ €` };
  }

  /* Entscheidung 2: Restzahlung */
  const werteRest = (s, x) => ({ x, stufe: stufe(x, s.soll), d: x - s.soll });
  function berichtRest(s, e) {
    const { wer, G, so, off, m, p, q, soll } = s, { x } = e, gut = e.stufe === 'gut', wn = wer.name;
    const kopf = gut ? 'Warten kostet nichts mehr.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Etwas zu viel verlangt.' : 'Etwas zu wenig verlangt.') : e.d > 0 ? 'Viel zu viel verlangt.' : 'Das Warten wird teuer.';
    const grund = gut ? '' : nahe(x, off) ? `Das war Onkel Ralles Vorschlag. ${eur(off)} in ${jahren(m)} sind aber weniger wert als ${eur(off)} heute.` : nahe(x, off * (1 + m * p / 100)) ? 'Auch die Zinsen bringen Zinsen.' : nahe(x, G * q ** m) ? 'Das wäre richtig, wenn heute gar nichts gezahlt würde.'
      : nahe(x, G * q ** m - so) ? `Die Zahlung von heute bringt aber auch ${jahre(m)} lang Zinsen.` : nahe(x, off / q ** m) ? 'Du hast in die falsche Richtung gerechnet. Wer wartet, bekommt mehr.' : nahe(x, off * q) ? `Das passt für ein Jahr. Gewartet wird ${jahre(m)}.` : e.d > 0 ? 'So viel macht das Warten nicht aus.' : 'Das gleicht das Warten nicht aus.';
    const satz = gut ? `Aus ${eur(off)} wären bei der Bank in ${jahren(m)} ${d0(soll)} geworden. Genau das bekommt ${wn}.` : `Aus ${eur(off)} wären bei der Bank in ${jahren(m)} ${d0(soll)} geworden. ${e.d > 0 ? `Du verlangst ${d0(e.d)} mehr. Da lacht der Unterhändler und geht.` : `${wn} bekommt ${d0(-e.d)} zu wenig.`}`;
    const zeilen = gruppen([[x, 'deine Forderung'], [soll, 'passende Restzahlung'], [off, 'Onkel Ralle'], [off * (1 + m * p / 100), 'ohne Zinseszins']]).map(({ v, t }) => { const r = Math.round(v - soll); return [t.join(', '), eur(cent(v)), r ? (r > 0 ? '+' : '') + eur(r, 0) : 'genau', t.includes('deine Forderung') ? 'deine' : t.includes('passende Restzahlung') ? 'sgut' : '']; });
    return { kopf, wahl: `Du verlangst ${eur(x)} in ${jahren(m)}. ${grund}`, satz, titel: 'Welche Restzahlung passt?', spalten: ['', `in ${jahren(m)}`, 'gegenüber der Bank'], zeilen, rechnung: `Offen sind heute $${tz(G)}-${tz(so)}=${tz(off)}$ €. Mit Zinsen: $${tz(off)}\\cdot ${qt(p)}^{${m}}\\approx ${tz(cent(soll))}$ €` };
  }

  function partie(key, seed, wunsch, letzte) { return ziehe(key, Kern.fall(FAELLE, seed, wunsch, letzte).besser, seed); }
  return { LEUTE, FAELLE, KLIENTEN: ANPFIFF, PARTNER, ZAHLEN, ziehe, partie, fragen, rueckmeldung, stufe, cent, werteGrenze, berichtGrenze, werteRest, berichtRest };
})();
if (typeof module !== 'undefined') module.exports = Vertraege;
