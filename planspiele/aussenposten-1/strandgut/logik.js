'use strict';
/* Strandgut, Spiellogik ohne Oberfläche (README.md). Braucht kern.js und aus ../../aussenposten-gemeinsam/ matrizen.js und posten.js.
   1. Rückmeldung, 2. Zahlenziehung, 3. Fragen, 4. Wrack öffnen, 5. Eis einschmelzen */
const Strandgut = (() => {
  const { zufall, zahl, tz, und, KLEIN, GROSS } = Kern, { sum, spalte, mal, mv, det3, inverse } = Matrizen, { ROH, TEILE, MODULE, teil, t, zeile } = Posten;
  const FREMD = [{ e: 'Kern', m: 'Kerne', d: 'Kernen' }, { e: 'Ring', m: 'Ringe', d: 'Ringen' }], HECK = [{ e: 'Frachtmodul', m: 'Frachtmodule', d: 'Frachtmodulen' }, { e: 'Funkmodul', m: 'Funkmodule', d: 'Funkmodulen' }];
  const stueck = (n, x) => `${zahl(n)} ${n === 1 ? x.e : x.m}`, fremd = (n, k) => stueck(n, FREMD[k]), modul = (n, j) => stueck(n, MODULE[j]), teile = v => und(v.map((x, k) => teil(x, k)));
  const mat = M => `\\begin{pmatrix}${M.map(r => r.map(x => tz(x)).join('&')).join('\\\\')}\\end{pmatrix}`, auf = (a, b) => Math.ceil(a / b - 1e-9), zehntel = n => Math.ceil(.1 * n);

  /* ---------- 1. Rückmeldung ---------- */
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { nah: () => 0, schreibe: x => zahl(x), knapp: (q, x) => Math.abs(x - q.soll[0]) <= 1 ? 'Das ist knapp daneben. Rechne noch einmal nach.' : '' });

  /* ---------- 2. Zahlenziehung ---------- */
  /* n: so viele Module sind zu öffnen, v: Vorrat an Kernen und Ringen */
  const ZAHLEN = { gaspra: { n: [4, 9], v: [6, 14] }, ida: { n: [11, 26], v: [16, 36] }, vesta: { n: [40, 90], v: [50, 110] } };
  const ASTEROIDEN = Posten.ASTEROIDEN.map(x => ({ ...x, ...ZAHLEN[x.key] }));
  /* beute: welche Sorte weniger Module braucht, null: das Depot reicht. wasser: eine Sorte Bauteile reicht, beide sind nötig, null: der Tank reicht. Nichtstun ist halb so häufig. */
  const FAELLE = { beute: ['wohn', 'labor', 'null'], wasser: ['eine', 'beide', 'null'] }, oft = f => (f.beute === 'null' ? 1 : 2) * (f.wasser === 'null' ? 1 : 2);
  const LEUTE = { chefin: 'Kommandantin', lager: 'Lagerist', technik: 'Technikerin', funk: 'Funker', pilot: 'Pilotin' };

  /* so viele Module einer Sorte (Spalte z von ZE) decken den Bedarf f; Infinity, wenn ein nötiges Bauteil darin fehlt */
  const noetig = (f, z) => Math.max(...f.map((x, k) => !x ? 0 : z[k] ? auf(x, z[k]) : Infinity));
  /* wenigste Teile für M Tonnen Eis: zuerst die Sorte mit mehr Eis je Stück. Reicht der Vorrat nicht, alles. */
  function wenigste(M, e, v) { const a = e[0] >= e[1] ? 0 : 1, x = [0, 0]; if (M <= 0) return x; x[a] = Math.min(v[a], auf(M, e[a])); const rest = M - x[a] * e[a]; if (rest > 0) x[1 - a] = Math.min(v[1 - a], auf(rest, e[1 - a])); return x; }

  function wrack(z, beute, bereich) {
    const M = (n, m, lo, hi) => Array.from({ length: n }, () => Array.from({ length: m }, () => z.aus(lo, hi))), gleich = (a, b) => a.join() === b.join(), schwer = z.r() < .5;
    for (let i = 0; i < 300000; i++) {
      const RZ = M(3, 3, 0, 5), d = Math.abs(det3(RZ)), nullen = RZ.flat().filter(x => !x).length; if (d < 2 || d > 12 || nullen < 1 || nullen > 3 || [0, 1, 2].some(k => gleich(RZ[k], spalte(RZ, k)))) continue;
      const ZE = M(3, 2, 0, 4), Z = [spalte(ZE, 0), spalte(ZE, 1)]; if (ZE.flat().filter(x => !x).length > 1 || Z.some(s => sum(s) < 4) || ZE.filter(r => r[0] === r[1]).length > 1) continue;
      const RE = mal(RZ, ZE), w = [0, 1].map(j => sum(spalte(RE, j))); if (RE.flat().some(x => x < 3) || RE.some(r => r[0] === r[1]) || w[0] === w[1]) continue;
      /* fehl: was nach dem Depot noch fehlt; n0 Module der Sorte b reichen gerade so, ein Bauteil ist der Engpass */
      const b = beute === 'labor' ? 1 : 0, n0 = z.aus(...bereich), eng = z.aus(0, 2); if (!Z[b][eng]) continue;
      const deckt = [0, 1, 2].map(k => k === eng ? n0 * Z[b][k] - z.aus(0, Z[b][k] - 1) : Math.floor(n0 * Z[b][k] * z.aus(35, 97) / 100)), depot = [0, 1, 2].map(() => z.aus(Math.ceil(n0 * .4), Math.ceil(n0 * 1.6)));
      if (beute === 'null') {
        const bedarf = depot.map(x => Math.max(1, x - z.aus(0, Math.ceil(x * .3)))); if (new Set(bedarf).size < 3 || gleich(bedarf, depot)) continue;
        return { RZ, ZE, RE, w, bedarf, depot, fehl: [0, 0, 0], n: [0, 0] };
      }
      const satt = z.r() < .3 ? (eng + 1) % 3 : -1, bedarf = deckt.map((x, k) => k === satt ? Math.max(1, depot[k] - z.aus(0, 2)) : x + depot[k]), fehl = bedarf.map((x, k) => Math.max(0, x - depot[k])), n = Z.map(s => noetig(fehl, s));
      /* die andere Sorte braucht klar mehr; die schwerere Sorte ist mal besser, mal schlechter; das Depot zu vergessen fällt auf */
      if (n[b] !== n0 || n[1 - b] <= n0 + zehntel(n0) || (n[1 - b] !== Infinity && n[1 - b] > 3 * n0) || (w[b] > w[1 - b]) !== schwer || new Set(bedarf).size < 3) continue;
      if (Math.min(...Z.map(s => noetig(bedarf, s))) <= n0 + zehntel(n0) || auf(sum(fehl), sum(Z[b])) >= n0) continue;
      return { RZ, ZE, RE, w, bedarf, depot, fehl, n };
    }
    throw new Error('Kein Wrack: ' + beute);
  }
  function eis(z, wasser, bereich) {
    for (let i = 0; i < 300000; i++) {
      const zwei = (lo, hi) => [0, 1].map(() => [z.aus(lo, hi), z.aus(lo, hi)]), RZ2 = zwei(2, 9), ZE2 = zwei(1, 4), d = Math.abs(ZE2[0][0] * ZE2[1][1] - ZE2[0][1] * ZE2[1][0]); if (d < 2 || d > 6) continue;
      /* falsch: das Produkt in der falschen Reihenfolge. Es ist ebenfalls ganzzahlig, sonst verriete es sich. */
      const RE2 = mal(RZ2, ZE2), falsch = mal(inverse(ZE2), RE2).map(r => r.map(x => Math.round(x * 1e6) / 1e6)), e = RZ2[1], a = e[0] > e[1] ? 0 : 1; if (falsch.flat().some(x => !Number.isInteger(x) || x < 1) || Math.abs(e[0] - e[1]) < 2 || RZ2[0][0] === RZ2[0][1] || RZ2[0][1] === RZ2[1][0]) continue;
      const v = [z.aus(...bereich), z.aus(...bereich)]; if (v[0] === v[1]) continue;
      const tank = z.aus(Math.ceil(.3 * v[a] * e[a]), Math.ceil(.9 * v[a] * e[a])), rest = z.aus(0, e[a] - 1), x1 = Math.ceil(v[a] * z.aus(45, 90) / 100), x2 = Math.ceil(v[1 - a] * z.aus(20, 80) / 100);
      const M = wasser === 'null' ? -z.aus(0, Math.ceil(.2 * tank)) : wasser === 'eine' ? x1 * e[a] - rest : v[a] * e[a] + x2 * e[1 - a] - rest, best = wenigste(M, e, v), menge = x => x[0] * e[0] + x[1] * e[1];
      if (M > 0) {
        if ((wasser === 'eine') !== !best[1 - a] || M > menge(v)) continue;
        /* nur eine beste Wahl: Ein Teil der ergiebigen Sorte gegen eins der anderen getauscht reicht nicht mehr */
        const tausch = best.map((x, k) => k === a ? x - 1 : x + 1); if (menge(tausch) >= M) continue;
      }
      const s = { eisFehlt: M, e, vorrat: v, best2: best }; if (M > 0 && (werteEis(s, wenigste(M, falsch[1], v)).stufe !== 'daneben' || werteEis(s, wenigste(M + tank, e, v)).stufe !== 'daneben')) continue;
      return { RZ2, ZE2, RE2, falsch2: falsch, e, vorrat: v, tank, eisSoll: tank + M, eisFehlt: M, best2: best };
    }
    throw new Error('Kein Eis: ' + wasser);
  }
  function ziehe(key, beute, wasser, seed) {
    const st = ASTEROIDEN.find(a => a.key === key), z = zufall(seed), W = wrack(z, beute, st.n), E = eis(z, wasser, st.v), wahl = [z.aus(0, 2), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1)], pick = Array.from({ length: 8 }, () => z.r());
    const s = { st, beute, wasser, seed, ...W, ...E, wahl, pick, sorte: z.aus(0, 1), menge: z.aus(3, 9), menge2: z.aus(4, 9), auswahl: [z.aus(2, 6), z.aus(7, 11)] };
    /* Vermutung über den Inhalt eines Moduls: zwei Einträge falsch */
    const Z = spalte(s.ZE, s.sorte), a = z.aus(0, 2); s.tippt = Z.map((x, k) => k === a ? x : x ? x - 1 : 1).map((x, k, L) => sum(L) < 2 && k === a ? x + 1 : x);
    /* Bedarf der Nachbarstation, gedeckt aus einer Sorte ohne fehlendes Bauteil */
    const j = [s.sorte, 1 - s.sorte].find(q => spalte(s.ZE, q).every(x => x)), S = spalte(s.ZE, j), eng = z.aus(0, 2);
    for (;;) { const n = z.aus(...st.n), q = S.map((x, k) => k === eng ? n * x - z.aus(0, x - 1) : Math.max(1, Math.floor(n * x * z.aus(30, 85) / 100))); if (new Set(q).size === 3 && n !== s.n[j] && noetig(q, S) === n) { s.nachbar = { j, q, n }; break; } }
    s.eilig = z.aus(...st.v) * 5 + z.aus(1, 4); return s;
  }

  /* ---------- 3. Fragen ---------- frage: Anlass im Szenario, ohne Fachbegriff. tipp: nennt, was gesucht ist. weg: Rechenweg. merke: Zeile im Notizblock. zwei: gehört zum zweiten Teil. */
  function fragen(s) {
    const { RZ, ZE, RE, w, RZ2, ZE2, RE2, falsch2, e, vorrat, wahl, pick, sorte: j, menge: n, menge2, auswahl: m, tippt, nachbar } = s, T = [], nimm = (i, L) => L[Math.floor(pick[i] * L.length)], mz = (a, b) => sum(a.map((x, i) => x * b[i])), ANDERE = 1 - j;
    const bek = (wert, name) => ({ wert, name }), neu = o => T.push({ wert: KLEIN, einheit: 't', bekannt: [], tol: 0, ...o, soll: [].concat(o.soll) }), Z = [spalte(ZE, 0), spalte(ZE, 1)], drei = TEILE.map(x => x.m);
    const inhalt = `Im Rechner: $ZE=RZ^{-1}\\cdot RE=${mat(ZE)}$`, satzTeile = q => `Ein ${MODULE[q].e}: ${teile(Z[q])}`;

    /* 1: ablesen */
    { const i = nimm(0, [0, 1, 2]), k = nimm(0, [0, 1, 2].filter(q => RZ[i][q] > 1).length ? [0, 1, 2].filter(q => RZ[i][q] > 1) : [0, 1, 2].filter(q => RZ[i][q]));
      [() => neu({ id: 'scan', wer: 'funk', frage: `Der Scanner hat ein ${MODULE[j].e} durchleuchtet. Wie viel ${ROH[i].n} steckt in ${n} solchen Modulen?`, soll: n * RE[i][j], bekannt: [bek(RE[i][j], 'die Menge in einem einzigen Modul'), bek(n * RE[i][ANDERE], `die Menge in ${n} ${MODULE[ANDERE].d}`)], tipp: `Lies in der Matrix $RE$ ab, wie viel ${ROH[i].n} in einem ${MODULE[j].e} steckt.`, weg: `$${n}\\cdot ${RE[i][j]}=${tz(n * RE[i][j])}$`, merke: `In einem ${MODULE[j].e} stecken ${t(RE[i][j])} ${ROH[i].n}` }),
       () => neu({ id: 'gewicht', wer: 'pilot', frage: `Kann der Rover ein ganzes ${MODULE[j].e} ziehen? Was wiegt eins, alle Rohstoffe zusammen?`, soll: w[j], bekannt: [bek(w[ANDERE], `das Gewicht eines ${MODULE[ANDERE].e}s`)], tipp: `Addiere, was der Scanner für ein ${MODULE[j].e} anzeigt.`, weg: `$${spalte(RE, j).join('+')}=${w[j]}$`, merke: `Ein ${MODULE[j].e} wiegt ${t(w[j])}` }),
       () => neu({ id: 'bauteil', wer: 'lager', frage: `${teil(n, k)} im Depot sind verbogen und kommen in den Ofen. Wie viel ${ROH[i].n} gewinne ich daraus?`, soll: n * RZ[i][k], bekannt: [bek(RZ[i][k], 'die Menge in einem einzigen Stück'), bek(n * RZ[k][i], 'der Wert, wenn man in der Matrix Zeile und Spalte vertauscht')], tipp: `Lies am Pfeil von ${ROH[i].n} ab, wie viel in einem Stück steckt.`, weg: `$${n}\\cdot ${RZ[i][k]}=${tz(n * RZ[i][k])}$`, merke: `${['In einem Träger', 'In einer Zelle', 'In einem Paneel'][k]} ${RZ[i][k] === 1 ? 'steckt' : 'stecken'} ${t(RZ[i][k])} ${ROH[i].n}` })][wahl[0]](); }

    /* 2: von Bauteilen zu Rohstoffen, die Richtung, die man schon kennt */
    { const i = nimm(1, [0, 1, 2].filter(q => RZ[q].filter(x => x).length > 1 && mz(RZ[q], tippt) > 0)), p = mz(RZ[i], tippt), q = [m[0], menge2, 2 + n % 5], g = mz(RZ[i], q);
      [() => neu({ id: 'vermutung', wer: 'technik', frage: `Ich wette, in einem ${MODULE[j].e} stecken ${teile(tippt)}. Wie viel ${ROH[i].n} müsste der Scanner dann anzeigen?`, soll: p, bekannt: [bek(RE[i][j], 'der Wert, den der Scanner wirklich anzeigt')].filter(b => b.wert !== p), tipp: `Rechne für jedes Bauteil: Anzahl mal ${ROH[i].n} je Stück. Dann addiere.`, weg: `$${zeile(RZ[i], tippt)}=${p}$. Der Scanner zeigt ${RE[i][j]}${p === RE[i][j] ? ', das würde also passen' : ', die Wette ist verloren'}.`, merke: `${teile(tippt)} enthalten ${t(p)} ${ROH[i].n}` }),
       () => neu({ id: 'luke', wer: 'lager', frage: `Für eine neue Luke habe ich ${teile(q)} verbaut. Wie viel ${ROH[i].n} steckt darin?`, soll: g, bekannt: [bek(sum(RZ[i]), 'die Menge für je ein Bauteil'), bek(mz(spalte(RZ, i), q), 'der Wert, wenn man in der Matrix Zeile und Spalte vertauscht')].filter(b => b.wert !== g), tipp: `Rechne für jedes Bauteil: Anzahl mal ${ROH[i].n} je Stück. Dann addiere.`, weg: `$${zeile(RZ[i], q)}=${g}$`, merke: `Die Luke enthält ${t(g)} ${ROH[i].n}` })][wahl[1]](); }

    /* 3: Was steckt in einem Modul? */
    neu({ id: 'inhalt', wert: GROSS, wer: 'technik', felder: drei, einheit: '', frage: `Der Bauplan ist verloren, wir kennen nur die Werte des Scanners. Wie viele Träger, Zellen und Paneele stecken in einem ${MODULE[j].e}?`, soll: Z[j], bekannt: [bek(Z[ANDERE], `die Bauteile in einem ${MODULE[ANDERE].e}`), bek(spalte(RE, j), 'die Tonnen Erz, Eis und Silikat'), bek(spalte(mal(RZ, RE), j), 'Werte aus dem Produkt $RZ\\cdot RE$')],
      tipp: 'Gesucht ist eine Spalte von $ZE$. Bekannt sind $RZ$ und $RE$, und es gilt $RZ\\cdot ZE=RE$.', weg: `Aus $RZ\\cdot ZE=RE$ wird, von links mit $RZ^{-1}$ multipliziert:<br>$ZE=RZ^{-1}\\cdot RE=${mat(ZE)}$<br>Das ${MODULE[j].e} ist die ${j ? 'zweite' : 'erste'} Spalte.`, merke: satzTeile(j) });

    /* 4: die andere Sorte */
    { const k = nimm(3, [0, 1, 2].filter(q => Z[ANDERE][q] && Z[ANDERE][q] !== Z[j][q])), v = Z[ANDERE], alle = sum(v);
      [() => neu({ id: 'ausbeute', wer: 'pilot', einheit: TEILE[k].m, frage: `Jetzt zur anderen Sorte. Angenommen, ich öffne ${n} ${MODULE[ANDERE].m}: Wie viele ${TEILE[k].m} bringe ich mit?`, soll: n * v[k], bekannt: [bek(v[k], 'die Zahl in einem einzigen Modul'), bek(n * Z[j][k], `die Zahl aus ${n} ${MODULE[j].d}`)], tipp: `Bestimme zuerst, wie viele ${TEILE[k].m} in einem ${MODULE[ANDERE].e} stecken. Das steht in $ZE$.`, weg: `${inhalt}<br>Ausbeute: $${n}\\cdot ${v[k]}=${n * v[k]}$`, merke: satzTeile(ANDERE) }),
       () => neu({ id: 'anzahl', wer: 'lager', einheit: 'Bauteile', frage: `Ich räume Regale frei. Wie viele Bauteile kommen aus einem einzigen ${MODULE[ANDERE].e}, alle Sorten zusammen?`, soll: alle, bekannt: [bek(sum(Z[j]), `die Zahl aus einem ${MODULE[j].e}`), bek(w[ANDERE], 'das Gewicht des Moduls in Tonnen')].filter(b => b.wert !== alle), tipp: `Gesucht ist die Summe einer Spalte von $ZE$.`, weg: `${inhalt}<br>Zusammen: $${v.join('+')}=${alle}$`, merke: satzTeile(ANDERE) })][wahl[3]](); }

    /* 5: vom Inhalt zur Zahl der Module */
    { const { j: a, q, n: soll } = nachbar, S = Z[a], je = q.map((x, k) => auf(x, S[k])), beute = mv(ZE, m);
      [() => neu({ id: 'nachbarn', wert: GROSS, wer: 'funk', einheit: 'Module', frage: `Eine Nachbarstation ist auch am Wrack. Sie braucht ${teile(q)} und kommt nur an die ${MODULE[a].m}. Wie viele davon muss sie mindestens öffnen?`, soll, bekannt: [bek(auf(sum(q), sum(S)), 'das Ergebnis, wenn man alle Bauteile zusammenzählt'), bek(Math.min(...je), 'die Zahl für ein einzelnes Bauteil'), bek(sum(je), 'die Summe über alle drei Bauteile'), ...je.map((x, k) => bek(x, `die Zahl, die für die ${TEILE[k].m} reicht`))].filter(b => b.wert !== soll), tipp: 'Bestimme für jedes Bauteil einzeln, wie viele Module nötig sind. Erst dann ist klar, wie viele es insgesamt sein müssen.',
          weg: `In einem ${MODULE[a].e}: ${teile(S)}<br>${q.map((x, k) => `${TEILE[k].m}: $${x}:${S[k]}${x % S[k] ? '\\approx ' : '='}${tz(x / S[k], 2)}$, also ${je[k]}`).join('<br>')}<br>Das größte Ergebnis zählt.`, merke: `Nachbarstation: mindestens ${modul(soll, a)}` }),
       () => neu({ id: 'beute', wert: GROSS, wer: 'chefin', felder: drei, einheit: '', frage: `Ein anderer Trupp hat ${modul(m[0], 0)} und ${modul(m[1], 1)} dieser Bauart geöffnet. Wie viele Träger, Zellen und Paneele hat er jetzt?`, soll: beute, bekannt: [bek(mv(ZE, [m[1], m[0]]), 'die Zahlen, wenn man Wohn- und Labormodule vertauscht'), bek(mv(RE, m), 'die Tonnen Erz, Eis und Silikat'), bek(mv(ZE, [1, 1]), 'die Zahlen für je ein Modul')], tipp: 'Gesucht ist der Output an Bauteilen: Inhalt je Modul mal Zahl der Module, für beide Sorten.', weg: `${inhalt}<br>Dann: $ZE\\cdot ${mat([[m[0]], [m[1]]])}=${mat(beute.map(x => [x]))}$`, merke: `Der andere Trupp hat ${teile(beute)}` })][wahl[4]](); }

    /* 6: neue Module aus fremden Bauteilen */
    { const k = nimm(5, [0, 1]), q = nimm(5, [1, 0]), v = [m[0], menge2];
      [() => neu({ id: 'fremd', wer: 'technik', einheit: FREMD[k].m, frage: `Im Heck liegen noch ${stueck(menge2, HECK[q])}. Wie viele ${FREMD[k].m} stecken darin?`, soll: menge2 * ZE2[k][q], bekannt: [bek(ZE2[k][q], 'die Zahl in einem einzigen Modul'), bek(menge2 * ZE2[q][k], 'der Wert, wenn man in der Matrix Zeile und Spalte vertauscht'), bek(menge2 * ZE2[k][1 - q], `die Zahl für ${stueck(menge2, HECK[1 - q])}`)], tipp: `Lies in $ZE$ ab, wie viele ${FREMD[k].m} in einem ${HECK[q].e} stecken.`, weg: `$${menge2}\\cdot ${ZE2[k][q]}=${menge2 * ZE2[k][q]}$`, merke: `In einem ${HECK[q].e}: ${fremd(ZE2[k][q], k)}` }),
       () => neu({ id: 'heck', wer: 'pilot', frage: `Ich könnte noch ${stueck(v[0], HECK[0])} und ${stueck(v[1], HECK[1])} abschleppen. Wie viel Eis steckt darin?`, soll: mz(RE2[1], v), bekannt: [bek(mz(RE2[0], v), 'die Menge Erz'), bek(mz(RE2[1], [v[1], v[0]]), 'der Wert, wenn man die beiden Sorten vertauscht'), bek(sum(RE2[1]), 'die Menge für je ein Modul')], tipp: 'Lies in $RE$ ab, wie viel Eis in einem Modul steckt. Rechne für beide Sorten Menge mal Anzahl und addiere.', weg: `$${zeile(RE2[1], v)}=${tz(mz(RE2[1], v))}$`, merke: `${stueck(v[0], HECK[0])} und ${stueck(v[1], HECK[1])}: ${t(mz(RE2[1], v))} Eis` })][wahl[5]](); }

    /* 7: Was steckt in einem fremden Bauteil? */
    { const k = nimm(6, [0, 1]), P = { wert: GROSS, einheit: '', tipp: 'Gesucht sind Einträge von $RZ$. Diesmal sind $ZE$ und $RE$ bekannt, und wieder gilt $RZ\\cdot ZE=RE$. Auf die Seite kommt es an.' }, weg = `Aus $RZ\\cdot ZE=RE$ wird, von rechts mit $ZE^{-1}$ multipliziert:<br>$RZ=RE\\cdot ZE^{-1}=${mat(RZ2)}$`, dreh = 'Werte aus dem Produkt $ZE^{-1}\\cdot RE$';
      [() => neu({ ...P, id: 'stoffe', wer: 'lager', felder: ['Erz in t', 'Eis in t'], frage: `Solche Bauteile habe ich noch nie gesehen. Wie viel Erz und wie viel Eis steckt in einem einzigen ${FREMD[k].e}?`, soll: spalte(RZ2, k), bekannt: [bek(spalte(falsch2, k), dreh), bek(spalte(RZ2, 1 - k), `die Mengen in einem ${FREMD[1 - k].e}`), bek(spalte(RE2, k), `die Mengen in einem ganzen ${HECK[k].e}`)], weg: `${weg}<br>Der ${FREMD[k].e} ist die ${k ? 'zweite' : 'erste'} Spalte.`, merke: `Ein ${FREMD[k].e}: ${t(RZ2[0][k])} Erz und ${t(RZ2[1][k])} Eis` }),
       () => neu({ ...P, id: 'eis', wer: 'technik', felder: ['Kern in t', 'Ring in t'], frage: `Der Scanner misst nur ganze Module. Wie viel Eis steckt in einem einzigen Kern und wie viel in einem einzigen Ring?`, soll: e, bekannt: [bek(falsch2[1], dreh), bek([e[1], e[0]], 'die beiden Werte in vertauschter Reihenfolge'), bek(RZ2[0], 'die Mengen Erz'), bek(RE2[1], 'die Mengen in ganzen Modulen')], weg: `${weg}<br>Eis ist die zweite Zeile.`, merke: `Eis: Ein Kern enthält ${t(e[0])}, ein Ring ${t(e[1])}` })][wahl[6]](); }

    /* 8: vom Bauteil zum Eis */
    { const k = nimm(7, [0, 1]), q = s.eilig, eins = `Eis je ${FREMD[k].e}: ${t(e[k])}, aus $RZ=RE\\cdot ZE^{-1}$`, soll = auf(q, e[k]);
      [() => neu({ id: 'vorrat', wer: 'lager', frage: `Angenommen, ich schmelze alle ${zahl(vorrat[k])} ${FREMD[k].m} aus dem Depot ein. Wie viel Eis gibt das?`, soll: vorrat[k] * e[k], bekannt: [bek(e[k], 'die Menge aus einem einzigen Stück'), bek(vorrat[k] * RZ2[0][k], 'die Menge Erz'), bek(vorrat[k] * e[1 - k], `das Ergebnis mit dem Eis eines ${FREMD[1 - k].e}s`)], tipp: `Du brauchst das Eis in einem ${FREMD[k].e}. Es steht in $RZ$.`, weg: `${eins}<br>Zusammen: $${vorrat[k]}\\cdot ${e[k]}=${tz(vorrat[k] * e[k])}$`, merke: `Alle ${FREMD[k].m} zusammen: ${t(vorrat[k] * e[k])} Eis` }),
       () => neu({ id: 'eilig', wer: 'funk', einheit: FREMD[k].m, frage: `Ein Frachter in Not bittet um ${t(q)} Eis und schickt uns dafür eigene ${FREMD[k].m} zum Einschmelzen. Wie viele braucht er mindestens?`, soll, bekannt: [bek(soll - 1, 'eine Zahl, die noch nicht ganz reicht'), bek(auf(q, e[1 - k]), `die Zahl bei ${FREMD[1 - k].d}`)].filter(b => b.wert !== soll), tipp: `Teile durch das Eis in einem ${FREMD[k].e} und überlege, in welche Richtung gerundet wird.`, weg: `${eins}<br>$${tz(q)}:${e[k]}${q % e[k] ? '\\approx ' : '='}${tz(q / e[k], 2)}$, also ${fremd(soll, k)}`, merke: `Ein ${FREMD[k].e} enthält ${t(e[k])} Eis` })][wahl[7]](); }
    T.slice(5).forEach(x => { x.zwei = true; });
    return T;
  }

  /* ---------- 4. Entscheidung 1: Wrack öffnen ----------
     x: geöffnete Wohn- und Labormodule, eins davon ist 0. Am wenigsten Module, die reichen: sehr gut; reicht mit höchstens 10 % (aufgerundet) mehr: brauchbar; sonst daneben. */
  const besteBeute = s => { const [a, b] = s.n; return a <= b ? [a, 0] : [0, b]; };
  function werteWrack(s, x) {
    const best = besteBeute(s), N = sum(x), B = sum(best), geborgen = mv(s.ZE, x), luecke = s.fehl.map((f, k) => Math.max(0, f - geborgen[k])), reicht = !sum(luecke);
    return { x, N, best, B, geborgen, luecke, reicht, stufe: !reicht ? 'daneben' : N === B ? 'gut' : B && N <= B + zehntel(B) ? 'brauchbar' : 'daneben' };
  }
  function berichtWrack(s, e) {
    const { ZE, fehl, bedarf, n, w, beute } = s, { x, N, best, B, luecke, reicht } = e, a = x[1] ? 1 : 0, b = best[1] ? 1 : 0, leer = beute === 'null', falscheSorte = N && !leer && a !== b, ohneDepot = N && N === noetig(bedarf, spalte(ZE, a));
    const kopf = !reicht ? 'Die Reparatur bleibt liegen.' : e.stufe === 'gut' ? (leer ? 'Richtig, das Depot reicht.' : 'Weniger Einsätze gehen nicht.') : leer ? 'Diese Einsätze waren unnötig.' : 'Repariert, aber mit mehr Einsätzen als nötig.';
    const grund = e.stufe === 'gut' ? '' : ohneDepot ? 'Das wäre ohne die Bauteile im Depot nötig.' : !reicht ? `Es fehlen noch ${und(luecke.map((v, k) => v ? teil(v, k) : '').filter(Boolean))}.` : falscheSorte ? `Mit den ${MODULE[b].d} geht es schneller${w[a] > w[b] ? ', obwohl sie leichter sind' : ''}.` : '';
    const wahl = `Du hast ${N ? modul(N, a) : 'kein Modul'} geöffnet. ${grund}`.trim();
    const satz = leer ? 'Im Depot lag von jedem Bauteil genug. Das Wrack konnte weitertreiben.' : `Nötig waren ${modul(B, b)}. ` + (n[1 - b] === Infinity ? `Mit ${MODULE[1 - b].d} ginge es gar nicht, ein nötiges Bauteil fehlt darin.` : `Mit ${MODULE[1 - b].d} wären es ${zahl(n[1 - b])}.`);
    const je = (f, z) => !f ? '0' : z ? zahl(auf(f, z)) : 'nie', ges = q => n[q] === Infinity ? 'nie' : zahl(n[q]);
    const zeilen = TEILE.map((T, k) => [T.m, zahl(fehl[k]), zahl(ZE[k][0]), je(fehl[k], ZE[k][0]), zahl(ZE[k][1]), je(fehl[k], ZE[k][1]), '']).concat([['nötige Module', '', '', ges(0), '', ges(1), 'summe']]);
    return { kopf, wahl, satz, titel: 'Wie viele Module sind nötig?', spalten: ['', 'es fehlen', 'je Wohnm.', 'nötig', 'je Laborm.', 'nötig'], zeilen, rechnung: `Den Inhalt der Module liefert $RZ^{-1}\\cdot RE$. Für jede Sorte zählt das Bauteil, das die meisten Module verlangt.` };
  }

  /* ---------- 5. Entscheidung 2: Kerne und Ringe einschmelzen ----------
     am wenigsten Teile, die reichen: sehr gut; reicht mit höchstens 10 % (aufgerundet) mehr: brauchbar; sonst daneben */
  function werteEis(s, x) {
    const { e, eisFehlt, best2: best } = s, N = sum(x), B = sum(best), eis = x[0] * e[0] + x[1] * e[1], reicht = eis >= eisFehlt;
    return { x, N, best, B, eis, reicht, stufe: !reicht ? 'daneben' : N === B ? 'gut' : B && N <= B + zehntel(B) ? 'brauchbar' : 'daneben' };
  }
  function berichtEis(s, w) {
    const { e, vorrat, eisFehlt, eisSoll, tank, falsch2, best2: best, wasser, RZ2 } = s, { x, N, eis, reicht } = w, a = e[0] > e[1] ? 0 : 1, leer = wasser === 'null', gleich = y => y.join() === x.join(), menge = y => y[0] * e[0] + y[1] * e[1], liste = y => und(y.map((v, k) => v ? fremd(v, k) : '').filter(Boolean));
    const kopf = !reicht ? 'Das Wasser reicht nicht.' : w.stufe === 'gut' ? (leer ? 'Richtig, der Tank reicht.' : 'Weniger Teile gehen nicht.') : leer ? 'Diese Teile waren umsonst geopfert.' : 'Das Wasser reicht, aber du hast mehr Teile geopfert als nötig.';
    const grund = w.stufe === 'gut' ? '' : !leer && gleich(wenigste(eisFehlt, falsch2[1], vorrat)) ? 'Das passt zu $ZE^{-1}\\cdot RE$. Gesucht war $RE\\cdot ZE^{-1}$.' : N && gleich(wenigste(eisSoll, e, vorrat)) ? 'Das Eis, das noch im Tank ist, hast du nicht abgezogen.' : !reicht ? `Es fehlen noch ${t(eisFehlt - eis)} Eis.` : !leer && x[1 - a] > best[1 - a] ? `In einem ${FREMD[a].e} steckt mehr Eis, davon war noch etwas da.` : '';
    const wahl = `Du hast ${N ? liste(x) : 'nichts'} eingeschmolzen. ${grund.includes('davon war') && x[a] >= best[a] ? '' : grund}`.trim();
    const satz = leer ? `Gebraucht werden ${t(eisSoll)}, im Tank sind ${t(tank)}.` : `Es fehlten ${t(eisFehlt)} Eis. ${sum(best) === 1 ? 'Nötig war' : 'Nötig waren'} ${liste(best)}, zusammen ${t(menge(best))}.`;
    const zeilen = FREMD.map((q, k) => [q.m, t(e[k]), zahl(vorrat[k]), zahl(best[k]), zahl(x[k]), x[k] === best[k] ? 'kgut' : 'kschlecht']).concat([['Eis zusammen', '', '', t(menge(best)), t(eis), 'summe']]);
    return { kopf, wahl, satz, titel: 'Welche Teile opfern?', spalten: ['', 'Eis je Stück', 'im Depot', 'am besten', 'deine Wahl'], zeilen, rechnung: `$RZ=RE\\cdot ZE^{-1}=${mat(RZ2)}$, das Eis steht in der zweiten Zeile. Zuerst kommt die Sorte mit mehr Eis je Stück an die Reihe.` };
  }

  function partie(key, seed, wunsch, letzte) { const v = Kern.fall(FAELLE, seed, wunsch, letzte, oft); return ziehe(key, v.beute, v.wasser, seed); }

  return { ASTEROIDEN, FREMD, HECK, LEUTE, FAELLE, oft, rueckmeldung, ziehe, partie, fragen, fremd, noetig, wenigste, besteBeute, werteWrack, berichtWrack, werteEis, berichtEis };
})();
if (typeof module !== 'undefined') module.exports = Strandgut;
