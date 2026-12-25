'use strict';
/* Jede Tonne zählt, Spiellogik ohne Oberfläche (README.md). Braucht kern.js und aus ../../aussenposten-gemeinsam/ matrizen.js und posten.js.
   1. Rückmeldung, 2. Zahlenziehung, 3. Fragen, 4. Mindestpreis, 5. Zukauf */
const Tonne = (() => {
  const { zufall, zahl, tz, und, KLEIN, GROSS } = Kern, { sum, spalte, mv } = Matrizen, { ROH, TEILE, MODULE, module, teil, t, zeile, cr, welt } = Posten;
  const EIN = ['einen Träger', 'eine Zelle', 'ein Paneel'], EINER = ['Ein Träger', 'Eine Zelle', 'Ein Paneel'];
  const mal = (a, b) => sum(a.map((x, i) => x * b[i])), plus = (a, b) => a.map((x, i) => x + b[i]), vm = (v, M) => M[0].map((_, j) => mal(v, spalte(M, j)));   /* Zeile mal Spalte, Zeile mal Matrix */
  const zv = v => `\\begin{pmatrix}${v.map(x => tz(x)).join('&')}\\end{pmatrix}`, sv = v => `\\begin{pmatrix}${v.map(x => tz(x)).join('\\\\')}\\end{pmatrix}`;

  /* ---------- 1. Rückmeldung ---------- */
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { nah: () => 0.006, schreibe: (x, q) => q.einheit === 'Credits' ? cr(x) : zahl(x), knapp: (q, x) => Math.abs(x - q.soll[0]) <= Math.max(1, 0.01 * Math.abs(q.soll[0])) ? 'Das ist knapp daneben. Rechne noch einmal nach.' : '' });

  /* ---------- 2. Zahlenziehung ---------- */
  const ZAHLEN = { farside: { m: [2, 6] }, tycho: { m: [7, 16] }, kepler: { m: [28, 70] } };   /* Module je Sorte */
  const STATIONEN = Posten.STATIONEN.map(x => ({ ...x, ...ZAHLEN[x.key] }));
  /* wohn: Der feste Preis der Wohnmodule deckt ihre Kosten (plus) oder nicht (minus). halle: Miete fällt nur mit dem Auftrag an oder ohnehin.
     umschlag: Das Angebot liegt über oder unter der Grenze. fracht: wird danach teurer oder billiger. */
  const FAELLE = { wohn: ['plus', 'minus'], halle: ['auftrag', 'ohnehin'], umschlag: ['ueber', 'unter'], fracht: ['teurer', 'billiger'] };
  const LEUTE = { chefin: 'Kommandantin', lager: 'Lagerist', technik: 'Technikerin', funk: 'Funker', pilot: 'Frachtpilotin' };
  const rund = (x, s) => Math.round(x / s) * s, weit = (a, b, q) => Math.abs(a - b) >= Math.max(4, q * Math.abs(b));

  /* Gezogen wird, bis die naheliegenden Irrtümer klar neben der richtigen Entscheidung liegen:
     beim Preis Halle falsch behandelt, Wohnmodule vergessen, nur Kosten je Stück, alles gleichmäßig verteilt; beim Zukauf alte Fracht und Fertigung vergessen. */
  function ziehe(station, wohn, halle, umschlag, fracht, seed) {
    const st = STATIONEN.find(v => v.key === station), z = zufall(seed), drei = (lo, hi, s) => [0, 1, 2].map(() => z.aus(lo, hi, s)), versch = v => new Set(v).size === v.length;
    for (let i = 0; i < 200000; i++) {
      const { RZ, ZE, RE } = welt(z), m = [z.aus(...st.m), z.aus(...st.m)], m2 = [z.aus(...st.m), z.aus(...st.m)]; if (m[0] === m[1] || m2[0] === m2[1] || m[0] === m2[0] || m[1] === m2[1]) continue;
      const kR = drei(6, 18, 1), kZ = drei(20, 60, 5), kE = [z.aus(40, 120, 10), z.aus(40, 120, 10)]; if (!versch(kR) || !versch(kZ) || kE[0] === kE[1]) continue;
      /* c: Kosten je Bauteil (Rohstoffe und Fertigung), kv: Kosten je Modul, g: Tonnen Rohstoff je Bauteil, w: je Modul */
      const c = plus(vm(kR, RZ), kZ), kv = plus(vm(c, ZE), kE), g = [0, 1, 2].map(k => sum(spalte(RZ, k))), w = [0, 1].map(j => sum(spalte(RE, j))); if (!weit(kv[0], kv[1], .08)) continue;
      const roh = kv[1] * m[1] * z.aus(8, 25) / 100, F = rund(roh, roh < 1000 ? 50 : roh < 10000 ? 100 : 500), p0 = rund(kv[0] * (wohn === 'plus' ? z.aus(108, 125) : z.aus(80, 93)) / 100, 10), db0 = p0 - kv[0];
      if (!F || (wohn === 'plus') !== db0 > 0 || Math.abs(db0) < 8) continue;
      const preis = (fix, wo) => kv[1] + (fix - wo) / m[1], miete = halle === 'auftrag' ? F : 0, grenze = preis(miete, db0 * m[0]);
      const falsch = { halle: preis(F - miete, db0 * m[0]), wohn: preis(miete, 0), stueck: kv[1], schnitt: (mal(kv, m) + F) / sum(m) }; if (Object.values(falsch).some(x => !weit(x, grenze, .03)) || grenze < .65 * kv[1]) continue;
      /* Angebot: wenn möglich so, dass ein Irrtum zur falschen Zusage oder Absage führt */
      const ueber = umschlag === 'ueber', L = Object.values(falsch).slice(0, 3).filter(x => ueber ? x > grenze * 1.05 : x < grenze * .95), q = grenze * (ueber ? z.aus(103, 114) : z.aus(86, 97)) / 100, x = L.length ? z.einer(L) : 0;
      const pU = Math.round(L.length ? grenze + (x - grenze) * z.aus(35, 80) / 100 : q); if (Math.abs(pU - grenze) < Math.max(3, .015 * grenze) || pU > 1.35 * grenze || pU < .7 * grenze) continue;
      /* neue Fracht */
      const d = fracht === 'teurer' ? z.aus(3, 9) : -z.aus(2, 5); if (Math.min(...kR) + d < 2) continue;
      const kR2 = kR.map(v => v + d), c2 = plus(vm(kR2, RZ), kZ), kv2 = plus(vm(c2, ZE), kE), b = mv(ZE, m2); if (mv(ZE, m).some((v, k) => v === b[k])) continue;
      /* Angebote für Bauteile: kauf sind die Sorten, die sich lohnen, bei der Sorte falle kippt es durch die neue Fracht */
      const mix = [0, 1, 2].map(k => [z.r(), k]).sort((a, b) => a[0] - b[0]).map(v => v[1]), n = fracht === 'teurer' ? z.einer([1, 1, 2, 2, 3]) : z.einer([0, 1, 1, 2]), kauf = [0, 1, 2].filter(k => mix.slice(0, n).includes(k)), falle = fracht === 'teurer' ? mix[0] : mix[2];
      const A = c2.map((v, k) => k === falle ? Math.round(v + (c[k] - v) * z.aus(25, 75) / 100) : Math.round(v * (kauf.includes(k) ? z.aus(80, 95) : z.aus(105, 120)) / 100));
      if (!versch(A) || A.some((v, k) => !weit(v, c2[k], .03) || Math.abs(v - c[k]) < 3) || (n && !kauf.some(k => A[k] > c2[k] - kZ[k] + 1))) continue;
      if (n === 1 && A[kauf[0]] === Math.min(...A) && z.r() < .7) continue;
      /* Zahlen für die Fragen: früherer Preis eines Labormoduls, Festpreis nach der neuen Fracht */
      const frueher = rund(kv[1] * z.aus(90, 118) / 100, 10), rest = mal([p0, frueher], m) - mal(kv, m); if (!weit(frueher, grenze, .03) || Math.abs(rest) < 30) continue;
      const fest = rund(kv2[1] + w[1] * z.aus(12, 60) / 10, 5), luft = (fest - kv2[1]) / w[1]; if (luft < 1) continue;
      const wahl = [z.aus(0, 3), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1), z.aus(0, 2), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1)], pick = Array.from({ length: 8 }, () => z.r());
      return { st, wohn, halle, umschlag, fracht, seed, RZ, ZE, RE, m, m2, kR, kZ, kE, c, kv, g, w, F, miete, p0, db0, grenze, falsch, pU, d, kR2, c2, kv2, b, A, kauf, falle, frueher, rest, fest, luft, wahl, pick, menge: z.aus(6, 20), stueck: z.aus(4, 12) };
    }
    throw new Error('Kein Zahlensatz: ' + [station, wohn, halle, umschlag, fracht, seed]);
  }

  /* ---------- 3. Fragen ---------- frage: Anlass im Szenario, ohne Fachbegriff. tipp: nennt, was gesucht ist. weg: Rechenweg. merke: Zeile im Notizblock.
     alt: gilt nach dem Ereignis nur noch mit der alten Fracht. zwei: gehört zum zweiten Teil. */
  function fragen(s) {
    const { RZ, ZE, m, m2, kR, kZ, kE, c, kv, g, w, p0, db0, d, kR2, c2, kv2, b, A, frueher, rest, fest, luft, st, wahl, pick, menge: n, stueck: n2 } = s, T = [], K = st.kurz, nimm = (i, L) => L[Math.floor(pick[i] * L.length)], [W, L] = MODULE;
    const bek = (wert, name) => ({ wert, name }), neu = o => T.push({ wert: KLEIN, einheit: 'Credits', bekannt: [], tol: 0, ...o, soll: [o.soll] }), mehr = d > 0;
    const bauteile = (k, r) => `$${zeile(r, spalte(RZ, k))}=${tz(mal(r, spalte(RZ, k)))}$`;
    /* Kosten eines Moduls über die Kosten der Bauteile */
    const modul = (j, r, t0, v) => `Je Bauteil, Rohstoffe und Fertigung: $${zv(r)}\\cdot RZ+${zv(kZ)}=${zv(t0)}$<br>Je ${MODULE[j].e} mit Montage: $${zeile(t0, spalte(ZE, j))}+${kE[j]}=${tz(v[j])}$`;

    /* 1: ablesen, eine Multiplikation */
    { const i = nimm(0, [0, 1, 2]), k = nimm(0, [0, 1, 2]);
      [() => neu({ id: 'fuhre', wer: 'lager', alt: true, frage: `Ich lasse schon einmal ${t(n)} ${ROH[i].n} liefern. Was kostet uns das mit Fracht?`, soll: n * kR[i], bekannt: [bek(kR[i], 'der Betrag für eine einzige Tonne')], tipp: `Lies ab, was eine Tonne ${ROH[i].n} mit Fracht kostet.`, weg: `$${n}\\cdot ${kR[i]}=${tz(n * kR[i])}$`, merke: `Eine Tonne ${ROH[i].n} kostet ${cr(kR[i])}` }),
       () => neu({ id: 'schicht', wer: 'technik', frage: `Meine Schicht hat heute ${teil(n2, k)} gefertigt. Was hat das gekostet, wenn man die Rohstoffe nicht mitzählt?`, soll: n2 * kZ[k], bekannt: [bek(kZ[k], 'der Betrag für ein einziges Stück'), bek(n2 * c[k], 'der Betrag mit Rohstoffen')], tipp: `Lies ab, was die Fertigung für ${EIN[k]} kostet.`, weg: `$${n2}\\cdot ${kZ[k]}=${tz(n2 * kZ[k])}$`, merke: `${EINER[k]} kostet ${cr(kZ[k])} Fertigung` }),
       () => neu({ id: 'festpreis', wer: 'funk', frage: `Der Preis für die Wohnmodule steht im Vertrag. Wie viel zahlt ${K} für alle ${m[0]} zusammen?`, soll: m[0] * p0, bekannt: [bek(m[1] * p0, 'der Betrag, wenn man Wohn- und Labormodule vertauscht'), bek(p0, 'der Preis für ein einziges Wohnmodul')], tipp: 'Gesucht ist der Erlös aus den Wohnmodulen: Preis mal Anzahl.', weg: `$${m[0]}\\cdot ${tz(p0)}=${tz(m[0] * p0)}$`, merke: `Die Wohnmodule bringen ${cr(m[0] * p0)} ein` }),
       () => neu({ id: 'montage', wer: 'technik', frage: `Mein Team setzt alle Module für ${K} zusammen. Was kostet allein die Montage?`, soll: mal(kE, m), bekannt: [bek(mal(kE, [m[1], m[0]]), 'der Betrag, wenn man Wohn- und Labormodule vertauscht'), bek(sum(kE), 'der Betrag für je ein Modul')], tipp: 'Rechne für beide Sorten Montage je Stück mal Anzahl und addiere.', weg: `$${zeile(kE, m)}=${tz(mal(kE, m))}$`, merke: `Montage des Auftrags: ${cr(mal(kE, m))}` })][wahl[0]](); }

    /* 2: Kosten eines Bauteils */
    { const k = nimm(1, [0, 1, 2]), r = mal(kR, spalte(RZ, k)), zeilig = bek(mal(kR, RZ[k]), 'der Wert, wenn man in der Matrix Zeile und Spalte vertauscht');
      [() => neu({ id: 'material', wer: 'lager', alt: true, frage: `Was kosten mich die Rohstoffe für ${EIN[k]}?`, soll: r, bekannt: [zeilig, bek(c[k], 'der Betrag mit Fertigung'), bek(g[k], 'das Gewicht in Tonnen')], tipp: `Gesucht sind die Rohstoffkosten für ein Stück: Tonnen mal Preis je Tonne, für jeden Rohstoff, der darin steckt.`, weg: bauteile(k, kR), merke: `Rohstoffe für ${EIN[k]}: ${cr(r)}` }),
       () => neu({ id: 'bauteil', wer: 'technik', alt: true, frage: `Mir ist gerade ${['ein Träger', 'eine Zelle', 'ein Paneel'][k]} vom Kran gefallen. Was kostet uns ein neues Stück, Rohstoffe und Fertigung zusammen?`, soll: c[k], bekannt: [bek(r, 'der Betrag für die Rohstoffe allein'), bek(kZ[k], 'der Betrag für die Fertigung allein'), bek(mal(kR, RZ[k]) + kZ[k], 'der Wert, wenn man in der Matrix Zeile und Spalte vertauscht')], tipp: 'Bestimme zuerst die Rohstoffkosten für ein Stück: Tonnen mal Preis je Tonne. Dazu kommt die Fertigung.', weg: `Rohstoffe: ${bauteile(k, kR)}<br>Mit Fertigung: $${r}+${kZ[k]}=${c[k]}$`, merke: `${EINER[k]} kostet uns ${cr(c[k])}` })][wahl[1]](); }

    /* 3: Kosten eines Wohnmoduls */
    { const ohneE = kv[0] - kE[0], nurR = mal(kR, spalte(s.RE, 0)), tip = 'Gesucht sind die variablen Stückkosten eines Wohnmoduls. Rohstoffe zählen je Tonne, Fertigung je Bauteil, Montage je Modul. Rechne alles auf ein Wohnmodul um.', B = [bek(kv[1], 'der Betrag für ein Labormodul'), bek(ohneE, 'der Betrag ohne Montage'), bek(nurR, 'der Betrag für die Rohstoffe allein'), bek(nurR + kE[0], 'der Betrag ohne Fertigung der Bauteile')], P = { wert: GROSS, wer: 'chefin', alt: true, tipp: tip };
      [() => neu({ ...P, id: 'stueck', frage: `Deckt der feste Preis, was wir ausgeben? Was kostet uns ein einziges Wohnmodul mit Rohstoffen, Fertigung und Montage, ohne die Halle?`, soll: kv[0], bekannt: B, weg: modul(0, kR, c, kv), merke: `Ein Wohnmodul kostet uns ${cr(kv[0])}` }),
       () => neu({ ...P, id: 'alle', frage: `Was kosten uns die ${m[0]} Wohnmodule zusammen, mit Rohstoffen, Fertigung und Montage, aber ohne die Halle?`, soll: kv[0] * m[0], bekannt: [...B.map(x => bek(x.wert * m[0], x.name.replace('ein Labormodul', `${m[0]} Labormodule`))), bek(kv[0], 'der Betrag für ein einziges Wohnmodul')], weg: `${modul(0, kR, c, kv)}<br>Zusammen: $${m[0]}\\cdot ${tz(kv[0])}=${tz(m[0] * kv[0])}$`, merke: `Ein Wohnmodul kostet uns ${cr(kv[0])}` })][wahl[2]](); }

    /* 4: Was bleibt von den Wohnmodulen? */
    { const P = { wer: 'funk', hinweis: 'Zahlen wir drauf, setz ein Minus davor.', vorzeichen: true }, eins = `$${tz(p0)}-${tz(kv[0])}=${tz(db0)}$`, text = v => `${cr(Math.abs(v))} ${db0 > 0 ? 'Überschuss' : 'Verlust'}`;
      [() => neu({ ...P, id: 'spanne', frage: `${K} zahlt ${cr(p0)} für ein Wohnmodul. Wie viel bleibt uns davon, wenn Rohstoffe, Fertigung und Montage bezahlt sind?`, soll: db0, bekannt: [bek(kv[0], 'der Betrag, den ein Wohnmodul uns kostet')], tipp: 'Gesucht ist der Stückdeckungsbeitrag: Preis minus Kosten je Stück.', weg: eins, merke: `Je Wohnmodul ${text(db0)}` }),
       () => neu({ ...P, id: 'spannen', frage: `Alle ${m[0]} Wohnmodule zusammen: Wie viel bleibt uns vom festen Preis, wenn Rohstoffe, Fertigung und Montage bezahlt sind?`, soll: db0 * m[0], bekannt: [bek(db0, 'der Betrag für ein einziges Wohnmodul'), bek(db0 * m[1], 'der Wert, wenn man Wohn- und Labormodule vertauscht'), bek(p0 * m[0], 'der ganze Erlös aus den Wohnmodulen')], tipp: 'Bestimme zuerst, was bei einem Wohnmodul übrig bleibt: Preis minus Kosten je Stück.', weg: `Je Stück: ${eins}<br>Zusammen: $${m[0]}\\cdot ${db0 < 0 ? `(${tz(db0)})` : tz(db0)}=${tz(db0 * m[0])}$`, merke: `Alle ${m[0]} Wohnmodule: ${text(db0 * m[0])}` })][wahl[3]](); }

    /* 5: der ganze Auftrag */
    { const Kv = mal(kv, m), erst = `${modul(1, kR, c, kv)}`, tausch = bek(mal(kv, [m[1], m[0]]), 'der Betrag, wenn man Wohn- und Labormodule vertauscht'), P = { wert: GROSS, alt: true };
      [() => neu({ ...P, id: 'gesamt', wer: 'chefin', frage: `Was geben wir für den ganzen Auftrag aus, also für Rohstoffe, Fertigung und Montage? Die Halle rechne ich extra.`, soll: Kv, bekannt: [tausch, bek(sum(kv), 'der Betrag für je ein Modul'), bek(kv[0] * m[0], 'der Betrag für die Wohnmodule'), bek(kv[1] * m[1], 'der Betrag für die Labormodule'), bek(Kv + s.F, 'der Betrag mit Halle')], tipp: 'Gesucht sind die variablen Kosten des Auftrags: Kosten je Modul mal Anzahl, für beide Sorten.', weg: `${erst}<br>Auftrag: $${zeile(kv, m)}=${tz(Kv)}$`, merke: `Der Auftrag kostet ohne Halle ${cr(Kv)}` }),
       () => neu({ ...P, id: 'labore', wer: 'chefin', frage: `Was kosten uns die ${m[1]} Labormodule zusammen, mit Rohstoffen, Fertigung und Montage?`, soll: kv[1] * m[1], bekannt: [bek(kv[1], 'der Betrag für ein einziges Labormodul'), bek(kv[1] * m[0], 'der Betrag, wenn man Wohn- und Labormodule vertauscht'), bek(kv[0] * m[1], `der Betrag für ${m[1]} Wohnmodule`), bek(Kv, 'der Betrag für den ganzen Auftrag')], tipp: 'Bestimme zuerst die variablen Stückkosten eines Labormoduls.', weg: `${erst}<br>Zusammen: $${m[1]}\\cdot ${tz(kv[1])}=${tz(kv[1] * m[1])}$`, merke: `Ein Labormodul kostet uns ${cr(kv[1])}` }),
       () => neu({ ...P, id: 'rest', wer: 'funk', vorzeichen: true, hinweis: 'Zahlen wir drauf, setz ein Minus davor.', frage: `Zuletzt zahlte ${K} für ein Labormodul ${cr(frueher)}. Angenommen, das gilt wieder: Was bleibt uns vom ganzen Auftrag, bevor die Halle bezahlt ist?`, soll: rest, bekannt: [bek(rest - s.F, 'der Betrag, wenn die Halle schon bezahlt ist'), bek((frueher - kv[1]) * m[1], 'der Betrag für die Labormodule allein'), bek(mal([p0, frueher], m), 'der Erlös, die Kosten fehlen noch'), bek(Kv, 'der Betrag, den wir ausgeben')], tipp: 'Gesucht ist der Deckungsbeitrag des Auftrags: Erlös minus variable Kosten, für beide Sorten.', weg: `${erst}<br>Je Stück bleiben $${tz(p0)}-${tz(kv[0])}=${tz(db0)}$ und $${tz(frueher)}-${tz(kv[1])}=${tz(frueher - kv[1])}$<br>Auftrag: $${m[0]}\\cdot ${db0 < 0 ? `(${tz(db0)})` : tz(db0)}+${m[1]}\\cdot ${frueher < kv[1] ? `(${tz(frueher - kv[1])})` : tz(frueher - kv[1])}=${tz(rest)}$`, merke: `Bei ${cr(frueher)} je Labormodul ${rest > 0 ? 'bleiben' : 'fehlen'} vor der Halle ${cr(Math.abs(rest))}` })][wahl[4]](); }

    /* 6: neue Fracht, neuer Auftrag */
    { const k = nimm(5, [0, 1, 2]), D = Math.abs(d);
      [() => neu({ id: 'anzahl', wer: 'technik', einheit: TEILE[k].m, frage: `Ich plane den neuen Auftrag für ${K}. Wie viele ${TEILE[k].m} brauchen wir dafür?`, soll: b[k], bekannt: [bek(mal(ZE[k], [m2[1], m2[0]]), 'der Wert, wenn man Wohn- und Labormodule vertauscht'), bek(mal(ZE[k], m), 'die Zahl für den vorigen Auftrag'), bek(sum(ZE[k]), 'die Zahl für je ein Modul')], tipp: `Gesucht ist der Bedarf an Bauteilen: ${TEILE[k].m} je Modul mal Zahl der Module.`, weg: `$${zeile(ZE[k], m2)}=${tz(b[k])}$`, merke: `Der neue Auftrag braucht ${teil(b[k], k)}` }),
       () => neu({ id: 'aufschlag', wer: 'lager', frage: `Die Fracht wird für jede Tonne ${mehr ? 'teurer' : 'billiger'}. Um wie viel ${mehr ? 'verteuert' : 'verbilligt'} sich dadurch ${EIN[k].replace('einen', 'ein')}?`, soll: D * g[k], betrag: true, bekannt: [bek(D, 'der Betrag für eine einzige Tonne'), bek(g[k], 'das Gewicht in Tonnen'), bek(D * sum(RZ[k]), 'der Wert, wenn man in der Matrix Zeile und Spalte vertauscht'), bek(c2[k], 'der ganze Betrag für ein Stück')], tipp: `Zähle, wie viele Tonnen Rohstoffe in ${['einem Träger', 'einer Zelle', 'einem Paneel'][k]} stecken. Jede kostet jetzt ${mehr ? 'mehr' : 'weniger'} Fracht.`, weg: `Gewicht: $${spalte(RZ, k).filter(x => x).join('+')}=${g[k]}$ Tonnen, also $${g[k]}\\cdot ${D}=${D * g[k]}$`, merke: `${EINER[k]}: ${cr(D * g[k])} ${mehr ? 'mehr' : 'weniger'} Fracht` })][wahl[5]](); }

    /* 7: Wie viel Fracht trägt der Preis? Was macht sie beim ganzen Auftrag aus? */
    { const D = Math.abs(d), t2 = mal(w, m2), P = { wert: GROSS, wer: 'pilot' }, wie = `Gewicht: Ein Wohnmodul wiegt ${t(w[0])}, ein Labormodul ${t(w[1])}`;
      [() => neu({ ...P, id: 'luft', tol: 0.011, frage: `Ihr verkauft ein Labormodul jetzt für ${cr(fest)}. Um wie viele Credits je Tonne dürfte die Fracht noch steigen, bis euch daran nichts mehr bleibt?`, soll: Math.round(luft * 100) / 100, hinweis: 'Runde auf zwei Nachkommastellen. Die Halle zählt nicht mit.', bekannt: [bek(Math.round((fest - kv[1]) / w[1] * 100) / 100, 'der Wert mit der alten Fracht'), bek(fest - kv2[1], 'der Betrag, der von einem Labormodul übrig bleibt'), bek(w[1], 'das Gewicht eines Labormoduls in Tonnen'), bek(kv2[1], 'der Betrag, den ein Labormodul uns kostet')],
          tipp: 'Bestimme, was mit der neuen Fracht an einem Labormodul übrig bleibt, und verteile es auf seine Tonnen.', weg: `${modul(1, kR2, c2, kv2)}<br>Übrig: $${tz(fest)}-${tz(kv2[1])}=${tz(fest - kv2[1])}$, verteilt auf ${t(w[1])}: $${tz(fest - kv2[1])}:${w[1]}${Math.abs(luft * 100 - Math.round(luft * 100)) < 1e-7 ? '=' : '\\approx '}${tz(luft, 2)}$`, merke: `Ein Labormodul kostet uns jetzt ${cr(kv2[1])}` }),
       () => neu({ ...P, id: 'frachtgeld', betrag: true, frage: `Alle Rohstoffe für den neuen Auftrag fliegen mit mir. Wie viel ${mehr ? 'mehr zahlt ihr dafür' : 'spart ihr dabei'} im Vergleich zur alten Fracht?`, soll: D * t2, bekannt: [bek(t2, 'das Gewicht aller Rohstoffe in Tonnen'), bek(D * mal(w, m), 'der Betrag für den vorigen Auftrag'), bek(D * mal(w, [m2[1], m2[0]]), 'der Betrag, wenn man Wohn- und Labormodule vertauscht'), bek(D * sum(w), 'der Betrag für je ein Modul')], tipp: 'Bestimme zuerst, wie viele Tonnen Rohstoffe der neue Auftrag insgesamt braucht. Geh dabei über die Bauteile.', weg: `${wie}<br>Auftrag: $${zeile(w, m2)}=${tz(t2)}$ Tonnen, also $${tz(t2)}\\cdot ${D}=${tz(D * t2)}$`, merke: `Der neue Auftrag braucht ${t(t2)} Rohstoffe` })][wahl[6]](); }

    /* 8: Auroras Angebot */
    { const k = nimm(7, [0, 1, 2]), r = mal(kR2, spalte(RZ, k));
      [() => neu({ id: 'eigen', wer: 'technik', frage: `Bevor wir bei Aurora kaufen: Was kostet uns ${['ein Träger', 'eine Zelle', 'ein Paneel'][k]} aus eigener Fertigung jetzt, mit Rohstoffen?`, soll: c2[k], bekannt: [bek(c[k], 'der Betrag mit der alten Fracht'), bek(r, 'der Betrag für die Rohstoffe allein'), bek(A[k], 'Auroras Preis'), bek(kZ[k], 'der Betrag für die Fertigung allein')], tipp: 'Rechne mit der neuen Fracht: Rohstoffkosten für ein Stück und dazu die Fertigung.', weg: `Rohstoffe mit neuer Fracht: ${bauteile(k, kR2)}<br>Mit Fertigung: $${r}+${kZ[k]}=${c2[k]}$`, merke: `${EINER[k]} kostet uns jetzt ${cr(c2[k])}` }),
       () => neu({ id: 'rechnung', wer: 'lager', frage: `Angenommen, wir kaufen alle ${TEILE[k].m} für den neuen Auftrag bei Aurora. Was steht dann auf der Rechnung?`, soll: A[k] * b[k], bekannt: [bek(A[k], 'der Preis für ein einziges Stück'), bek(b[k], `die Zahl der ${TEILE[k].m}`), bek(c2[k] * b[k], 'der Betrag bei eigener Fertigung'), bek(A[k] * mal(ZE[k], m), 'der Betrag für den vorigen Auftrag')], tipp: `Bestimme zuerst, wie viele ${TEILE[k].m} der neue Auftrag braucht.`, weg: `Bedarf: $${zeile(ZE[k], m2)}=${tz(b[k])}$<br>Rechnung: $${tz(b[k])}\\cdot ${A[k]}=${tz(A[k] * b[k])}$`, merke: `${teil(b[k], k)} von Aurora ${b[k] === 1 ? 'kostet' : 'kosten'} ${cr(A[k] * b[k])}` })][wahl[7]](); }
    T.slice(5).forEach(q => { q.zwei = true; });
    return T;
  }

  /* ---------- 4. Entscheidung 1: Mindestpreis für ein Labormodul ----------
     höchstens 1 Credit neben der Grenze: sehr gut; richtig zugesagt oder abgelehnt: brauchbar; sonst daneben. Verglichen wird mit dem Ablehnen des Auftrags. */
  function wertePreis(s, L) {
    const an = s.pU >= L, sollAn = s.pU >= s.grenze, G = Math.round((s.pU - s.grenze) * s.m[1]);
    return { L, an, sollAn, G, stufe: Math.abs(L - s.grenze) <= 1 + Kern.EPS ? 'gut' : an === sollAn ? 'brauchbar' : 'daneben' };
  }
  function berichtPreis(s, e) {
    const { m, kv, p0, db0, F, miete, grenze, falsch, pU, st, halle } = s, { L, an, G } = e, K = st.kurz, nahe = x => Math.abs(L - x) <= 1.01, betrag = cr(Math.abs(G)), dazu = halle === 'auftrag';
    const kopf = e.stufe === 'gut' ? 'Deine Grenze stimmt.' : e.stufe === 'brauchbar' ? 'Gut ausgegangen, aber die Grenze stimmt nicht.' : an ? 'Bei diesem Auftrag zahlt ihr drauf.' : 'Ein gutes Angebot ist geplatzt.';
    const grund = e.stufe === 'gut' ? '' : nahe(falsch.halle) ? (dazu ? 'Die Miete für die Halle fehlt darin. Sie fällt nur wegen dieses Auftrags an.' : 'Darin steckt die Miete für die Halle. Sie fällt aber auch ohne den Auftrag an.')
      : nahe(falsch.stueck) && dazu ? 'Das deckt nur die Kosten des Labormoduls selbst. Halle und Wohnmodule gehören auch zum Auftrag.' : nahe(falsch.wohn) ? `Die Wohnmodule fehlen darin. Sie ${db0 > 0 ? 'bringen Überschuss' : 'machen Verlust'}, und beide Sorten gibt es nur zusammen.`
      : nahe(falsch.schnitt) ? 'Das sind die Kosten, gleichmäßig auf alle Module verteilt. Für die Wohnmodule steht der Preis aber schon fest.' : '';
    const wahl = `Du hast mindestens ${cr(L)} verlangt, im Umschlag standen ${cr(pU)}. ${an ? 'Der Auftrag gilt.' : 'Es gibt keinen Auftrag.'} ${grund}`.trim();
    const satz = (an ? (G >= 0 ? `Der Auftrag bringt euch ${betrag} mehr, als ihn abzulehnen.` : `Der Auftrag kostet euch ${betrag} mehr, als ihn abzulehnen.`) : G > 0 ? `Euch entgehen ${betrag}.` : `Zu diesem Preis hättet ihr ${betrag} draufgezahlt.`) + ` ${dazu ? 'Die Halle zählt mit, denn ihr mietet sie nur für diesen Auftrag.' : 'Die Halle zählt nicht mit, denn sie kostet auch ohne den Auftrag Miete.'}`;
    const sg = x => (x < 0 ? '−' : x > 0 ? '+' : '') + zahl(Math.abs(x)), zeilen = [[`${zahl(m[0])} ${m[0] === 1 ? 'Wohnmodul' : 'Wohnmodule'}`, zahl(p0), zahl(kv[0]), sg(db0 * m[0]), ''], [`${zahl(m[1])} ${m[1] === 1 ? 'Labormodul' : 'Labormodule'}`, zahl(pU), zahl(kv[1]), sg((pU - kv[1]) * m[1]), ''], ['Halle', '', dazu ? zahl(F) : 'ohnehin', sg(-miete), ''], ['Auftrag in Credits', '', '', sg(G), G >= 0 ? 'sgut' : 'sschlecht']];
    const D = Math.abs(db0 * m[0]), oben = [miete ? tz(miete) : '', db0 < 0 ? (miete ? '+' : '') + tz(D) : '-' + tz(D)].join('');
    const rechnung = `Kosten je Labormodul${miete ? ' plus Anteil an der Halle' : ''}, ${db0 < 0 ? 'plus Anteil am Verlust' : 'minus Anteil am Überschuss'} der Wohnmodule: $${tz(kv[1])}+\\frac{${oben}}{${m[1]}}${Math.abs(grenze * 100 - Math.round(grenze * 100)) < 1e-7 ? '=' : '\\approx '}${tz(grenze, 2)}$. Das ist die Grenze.`;
    return { kopf, wahl, satz, titel: `Der Auftrag aus ${K}`, spalten: ['zum Angebot', 'Preis je Stück', 'Kosten je Stück', 'bleibt'], zeilen, rechnung };
  }

  /* ---------- 5. Entscheidung 2: Zukauf ----------
     genau die richtigen Sorten mit dem ganzen Bedarf: sehr gut; richtige Sorten, Menge höchstens 10 % daneben: brauchbar; sonst daneben. Was nicht zugekauft wird, fertigt die Werft selbst. */
  const besterZukauf = s => s.b.map((v, k) => s.kauf.includes(k) ? v : 0), kosten = (s, x) => sum(x.map((v, k) => s.A[k] * v + s.c2[k] * Math.max(0, s.b[k] - v)));
  function werteZukauf(s, x) {
    const best = besterZukauf(s), sorten = x.every((v, k) => (v > 0) === (best[k] > 0)), genau = x.every((v, k) => v === best[k]);
    return { x, K: kosten(s, x), best, bestK: kosten(s, best), eigenK: kosten(s, [0, 0, 0]), stufe: genau ? 'gut' : sorten && x.every((v, k) => Math.abs(v - best[k]) <= Math.ceil(.1 * best[k])) ? 'brauchbar' : 'daneben' };
  }
  function berichtZukauf(s, e) {
    const { A, c, c2, kZ, kR2, b, d, kauf, m2, ZE } = s, { x, K, bestK, eigenK, best } = e, alle = [0, 1, 2], n = v => alle.filter(k => v[k]), gleich = v => v.every((y, k) => y === x[k]), mehr = d > 0;
    const falsch = alle.filter(k => (x[k] > 0) !== (best[k] > 0)), zuviel = alle.filter(k => best[k] && x[k] > b[k]), zuwenig = alle.filter(k => x[k] && best[k] > x[k]), diff = K - bestK, wenn = f => b.map((v, k) => f(k) ? v : 0);
    const kopf = e.stufe === 'gut' ? (kauf.length ? 'Billiger geht es nicht.' : 'Richtig, selbst fertigen ist überall billiger.') : falsch.length ? 'Das kostet mehr als nötig.' : 'Die richtigen Bauteile, aber nicht die richtige Menge.';
    const N = L => und(L.map(k => TEILE[k].m)), grund = e.stufe === 'gut' ? '' : falsch.length ? (gleich(wenn(k => A[k] < c[k])) ? 'Das würde zur alten Fracht passen.' : kauf.length && gleich(wenn(k => A[k] < c2[k] - kZ[k])) ? 'Dabei fehlen die Fertigungskosten. Auch die spart ihr, wenn ihr zukauft.' : falsch.map(k => x[k] ? `${TEILE[k].m} fertigt ihr selbst billiger.` : `${TEILE[k].m} sind bei Aurora billiger.`).join(' '))
      : [zuviel.length ? `Von den überzähligen Bauteilen habt ihr nichts (${N(zuviel)}).` : '', zuwenig.length ? `Der Rest kostet in eigener Fertigung mehr (${N(zuwenig)}).` : ''].filter(Boolean).join(' ');
    const wahl = `Du hast ${sum(x) ? und(n(x).map(k => teil(x[k], k))) : 'nichts'} zugekauft. ${grund}`.trim();
    const satz = `Die Bauteile für ${module(m2)} kosten so ${cr(K)}. ` + (diff ? `Mit dem besten Einkauf wären es ${cr(diff)} weniger.` : bestK < eigenK ? `Alles selbst zu fertigen hätte ${cr(eigenK - bestK)} mehr gekostet.` : 'Jeder Zukauf hätte das verteuert.');
    const zeilen = alle.map(k => [TEILE[k].m, zahl(c2[k]), zahl(A[k]), zahl(b[k]), zahl(best[k]), zahl(x[k]), x[k] === best[k] ? 'kgut' : 'kschlecht']);
    const rechnung = `Selbst gefertigt, mit neuer Fracht: $${zv(kR2)}\\cdot RZ+${zv(kZ)}=${zv(c2)}$. Zugekauft wird, was bei Aurora weniger kostet, und zwar der ganze Bedarf.`;
    return { kopf, wahl, satz, titel: 'Selbst fertigen oder kaufen?', spalten: ['je Stück in Credits', 'selbst', 'Aurora', 'Bedarf', 'zukaufen', 'deine Wahl'], zeilen, rechnung };
  }

  function partie(station, seed, wunsch, letzte) { const v = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(station, v.wohn, v.halle, v.umschlag, v.fracht, seed); }

  return { STATIONEN, LEUTE, FAELLE, rueckmeldung, ziehe, partie, fragen, wertePreis, berichtPreis, besterZukauf, werteZukauf, berichtZukauf };
})();
if (typeof module !== 'undefined') module.exports = Tonne;
