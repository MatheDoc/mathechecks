'use strict';
/* Abbau der Station (key abflug), Spiellogik ohne Oberfläche (README.md). Braucht kern.js und aus ../../aussenposten-gemeinsam/ matrizen.js und posten.js.
   1. Schreibweisen und Rückmeldung, 2. Zahlenziehung, 3. Fragen, 4. Bauprogramm, 5. Bedingung der Kolonie
   Ein Bauprogramm ist immer [Wohn, Labor, Solar, Dock]. Alle Programme, die die Tanks leeren: m(t) = m0 + t·d, t ist die Zahl der Dockmodule. */
const Abflug = (() => {
  const { zufall, zahl, tz, und, KLEIN, GROSS } = Kern, { sum, spalte, mv, det3 } = Matrizen, { ROH, MODULE4: MOD, t: tonnen, cr, zeile } = Posten;

  /* ---------- 1. Schreibweisen und Rückmeldung ---------- */
  const MINUS = '−', mz = (a, b) => sum(a.map((x, i) => x * b[i])), modul = (n, j) => `${zahl(n)} ${n === 1 ? MOD[j].e : MOD[j].m}`, modulD = (n, j) => `${zahl(n)} ${n === 1 ? MOD[j].e : MOD[j].d}`;
  const programm = v => `${zahl(v[0])} Wohn-, ${zahl(v[1])} Labor-, ${zahl(v[2])} Solar- und ${modul(v[3], 3)}`;
  /* a + b·t als Text und in TeX */
  const lin = (a, b, schreibe, minus, mal) => { const f = Math.abs(b) === 1 ? 't' : schreibe(Math.abs(b)) + mal + 't'; return !b ? schreibe(a) : !a ? (b < 0 ? minus : '') + f : `${schreibe(a)}${b < 0 ? ` ${minus} ` : ' + '}${f}`; };
  const linTex = (a, b) => lin(a, b, x => tz(x), '-', '').replace(/ /g, ''), linText = (a, b) => lin(a, b, x => zahl(x), MINUS, '').replace(/ /g, Kern.NB);
  /* derselbe Term mit eingesetzter Zahl für t: 43-2\cdot 5 */
  const eingesetzt = (a, b, t) => !b ? tz(a) : `${a ? tz(a) : ''}${b < 0 ? '-' : a ? '+' : ''}${Math.abs(b) === 1 ? '' : tz(Math.abs(b)) + '\\cdot '}${tz(t)}`;
  const mvon = (s, t) => s.m0.map((a, i) => a + s.d[i] * t), mTex = s => `\\vec m(t)=(${s.m0.map((a, i) => linTex(a, s.d[i])).join('\\mid ')})`;
  const vTex = v => `(${v.map(x => tz(x)).join('\\mid ')})`, bereich = s => `${s.tmin}\\le t\\le ${s.tmax}`;
  const ggt = (a, b) => b ? ggt(b, a % b) : Math.abs(a);
  /* Lösung t = z/n einer Bedingung als gemischte Zahl, in TeX und als Text */
  function gemischt([z, n], tex) {
    const g = ggt(z, n) * Math.sign(n), p = z / g, q = n / g, w = Math.floor(Math.abs(p) / q), rest = Math.abs(p) % q; if (q === 1) return tex ? tz(p) : zahl(p);
    return tex ? `${p < 0 ? '-' : ''}${w ? tz(w) : ''}\\frac{${rest}}{${q}}` : `${p < 0 ? MINUS : ''}${w ? zahl(w) + Kern.NB : ''}${rest}/${q}`;
  }
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { nah: () => 0, schreibe: x => zahl(x), knapp: (q, x) => Math.abs(x - q.soll[0]) <= 1 ? 'Das ist knapp daneben. Rechne noch einmal nach.' : '' });

  /* ---------- 2. Zahlenziehung ---------- */
  /* n: so viele Dockmodule sind höchstens möglich */
  const ZAHLEN = { gaspra: [7, 11], ida: [14, 26], vesta: [32, 60] };
  const ASTEROIDEN = Posten.ASTEROIDEN.map(x => ({ ...x, n: ZAHLEN[x.key] }));
  /* dock: Das Dockmodul lohnt sich, lohnt sich nicht, oder ohne Dockmodule wäre eine Menge negativ (muss).
     wunsch: Die Bedingung der Kolonie ist erfüllbar, verlangt eine negative Menge (negativ) oder keine ganzen Module (bruch). Erfüllbar ist dreimal so häufig, sonst wäre Absagen eine gute Ratestrategie; ja ist doppelt so häufig, sonst wären es möglichst wenige Dockmodule. */
  const FAELLE = { dock: ['ja', 'nein', 'muss'], wunsch: ['erfuellbar', 'negativ', 'bruch'] }, oft = f => (f.dock === 'ja' ? 2 : 1) * (f.wunsch === 'erfuellbar' ? 3 : 1);
  const LEUTE = { chefin: 'Kommandantin', lager: 'Lagerist', technik: 'Technikerin', funk: 'Funker', pilot: 'Pilotin' };
  const verschieden = L => new Set(L.map(String)).size === L.length;

  function lager(z, dock, n) {
    for (let i = 0; i < 200000; i++) {
      const d = [0, 1, 2].map(() => z.einer([-3, -2, -2, -1, -1, 1, 1, 2, 2, 3])), minus = [0, 1, 2].filter(k => d[k] < 0), plus = [0, 1, 2].filter(k => d[k] > 0); if (!minus.length || (dock === 'muss' && !plus.length)) continue;
      const A = [0, 1, 2].map(() => [0, 1, 2].map(() => z.aus(0, 6))), a4 = A.map(r => -mz(r, d)), RE = A.map((r, k) => [...r, a4[k]]); if (a4.some(x => x < 1 || x > 9) || det3(A) === 0 || A.flat().filter(x => !x).length > 2) continue;
      if (!verschieden([0, 1, 2, 3].map(k => spalte(RE, k))) || [0, 1, 2, 3].some(k => sum(spalte(RE, k)) < 5 || sum(spalte(RE, k)) > 20)) continue;
      /* eng: Diese Menge begrenzt t nach oben; unten: diese nach unten (nur bei muss) */
      const tmax = z.aus(...n), tmin = dock === 'muss' ? z.aus(1, Math.floor(tmax / 3)) : 0, eng = z.einer(minus), unten = dock === 'muss' ? z.einer(plus) : -1;
      const m0 = d.map((x, k) => k === eng ? -x * tmax + z.aus(0, -x - 1) : x < 0 ? -x * tmax + z.aus(-x, tmax) : k === unten ? -x * tmin + z.aus(0, x - 1) : z.aus(1, tmax)).concat(0); d.push(1); if (!verschieden(m0.slice(0, 3))) continue;
      /* je Stück: Deckungsbeitrag g, Baukosten k. Das Dockmodul bringt je Stück mal am meisten, mal nicht. */
      const hoch = z.r() < (dock === 'ja' ? .4 : .75), g = [0, 1, 2, 3].map(() => z.aus(30, 140, 5)), k = [0, 1, 2, 3].map(() => z.aus(40, 200, 10)); if (!verschieden(g) || !verschieden(k) || (g[3] === Math.max(...g)) !== hoch) continue;
      const G0 = mz(g, m0), steig = mz(g, d), G = t => G0 + steig * t, topt = dock === 'ja' ? tmax : tmin, tschlecht = tmin + tmax - topt; if ((dock === 'ja') !== steig > 0 || Math.abs(steig) < 10 || Math.abs(steig) > 90 || G(topt) - G(tschlecht) < .04 * G(topt)) continue;
      return { RE, d, m0, r: mv(RE, m0), g, k, G0, steig, tmin, tmax, topt, tschlecht };
    }
    throw new Error('Kein Lager: ' + dock);
  }

  /* Bedingung: verhaeltnis: q-mal so viele i wie j; gesamt: soll Module; kosten: soll Credits. links(v) = rechts(v) muss gelten; a + b·t = 0 ist die Gleichung für t */
  const links = (s, b, v) => b.art === 'verhaeltnis' ? v[b.i] : b.art === 'gesamt' ? sum(v) : mz(s.k, v), rechts = (s, b, v) => b.art === 'verhaeltnis' ? b.q * v[b.j] : b.soll;
  function gleichung(s, b) { const e = v => links(s, b, v) - (b.art === 'verhaeltnis' ? b.q * v[b.j] : 0); return [e(s.m0) - (b.soll || 0), e(s.d)]; }
  /* Bedingung der gewünschten Art und Lage; tabu: Werte von t, die nicht herauskommen dürfen. null, wenn es keine gibt */
  function bedingung(z, s, art, lage, tabu) {
    const { tmin, tmax } = s, spiel = Math.max(2, Math.ceil(.45 * tmax)), passt = ([a, b]) => {
      if (!b) return null; const t = [-a, b], w = -a / b, ganz = a % b === 0, drin = w > tmin && w < tmax;
      return (lage === 'erfuellbar' ? ganz && w >= tmin && w <= tmax : lage === 'bruch' ? !ganz && drin : ganz && (w < tmin || w > tmax) && w >= tmin - spiel && w <= tmax + spiel) && !tabu.includes(w) ? t : null; };
    if (art === 'verhaeltnis') {
      const L = [0, 1, 2, 3].flatMap(i => [0, 1, 2, 3].flatMap(j => i === j ? [] : [1, 2, 3].map(q => ({ art, i, j, q })))).map(b => ({ ...b, t: passt(gleichung(s, b)) })).filter(b => b.t && (lage !== 'erfuellbar' || mvon(s, b.t[0] / b.t[1])[b.i] > 0));
      return L.length ? z.einer(L) : null;
    }
    const [a, b] = gleichung(s, { art }), schritt = art === 'kosten' ? 10 : 1;
    for (let i = 0; i < 60; i++) {
      const t = lage === 'erfuellbar' ? z.aus(tmin, tmax) : lage === 'bruch' ? tmin + (tmax - tmin) * z.r() : z.r() < .5 ? z.aus(tmax + 1, tmax + spiel) : z.aus(tmin - spiel, tmin - 1), soll = Math.round((a + b * t) / schritt) * schritt, u = soll > 0 && passt([a - soll, b]);
      if (u) return { art, soll, t: u };
    }
    return null;
  }
  const wert = ([z, n]) => z / n + 0;

  function ziehe(key, dock, wunsch, seed) {
    const st = ASTEROIDEN.find(a => a.key === key), z = zufall(seed), i0 = z.aus(0, 2);
    for (let i = 0; i < 4000; i++) {
      const s = { st, dock, wunsch, seed, ...lager(z, dock, st.n) }, arten = [0, 1, 2].map(k => ['verhaeltnis', 'gesamt', 'kosten'][(i0 + k) % 3]), innen = L => { const M = Kern.reihe(s.tmin + 1, s.tmax - 1).filter(t => !L.includes(t)); return M.length ? z.einer(M) : null; };
      s.bed = bedingung(z, s, arten[0], wunsch, [s.topt]); if (!s.bed) continue; const t = wert(s.bed.t);
      s.t3 = innen([t]); s.bed7 = bedingung(z, s, arten[1], 'erfuellbar', [t, s.t3, s.tmin, s.tmax]); if (!s.bed7 || s.t3 == null) continue;
      s.t4 = innen([s.t3]); s.t6 = innen([t, wert(s.bed7.t)]); if (s.t4 == null || s.t6 == null) continue;
      s.art6 = arten[2] === 'verhaeltnis' ? (z.r() < .5 ? 'gesamt' : 'kosten') : arten[2];
      /* Vorschlag des Lageristen: ein zulässiges Programm, dem ein paar Module fehlen */
      const v = mvon(s, innen([]) ?? s.tmin), e = v.map(x => Math.min(x, z.aus(0, 2))); s.vor = v.map((x, k) => x - e[k]); s.rest = s.r.map((x, k) => x - mz(s.RE[k], s.vor)); if (s.rest.some(x => x < 1) || !verschieden(s.rest)) continue;
      /* so viele Module einer Sorte sind mindestens gewünscht; daraus folgt eine Grenze für t im Inneren */
      const L = [0, 1, 2].flatMap(k => Kern.reihe(1, Math.max(...[s.tmin, s.tmax].map(q => mvon(s, q)[k]))).map(x => { const w = (x - s.m0[k]) / s.d[k], g = s.d[k] < 0 ? Math.floor(w + 1e-9) : Math.ceil(w - 1e-9); return { k, x, w, g, hoch: s.d[k] < 0 }; })).filter(q => q.g > s.tmin && q.g < s.tmax && ![t, s.t3, s.t4].includes(q.g)); if (!L.length) continue;
      const kl = z.einer([...new Set(L.map(q => q.k))]); s.platz = z.einer(L.filter(q => q.k === kl));
      s.wahl = [z.aus(0, 2), z.aus(0, 1), 0, z.aus(0, 1)]; s.pick = Array.from({ length: 4 }, () => z.r()); s.menge = [z.aus(3, 6), z.aus(7, 9)]; s.mehr = z.aus(2, 4); return s;
    }
    throw new Error('Keine Partie: ' + [key, dock, wunsch]);
  }

  /* ---------- Bedingung in Worten und als Gleichung ---------- */
  const MAL = ['', 'genauso viele', 'doppelt so viele', 'dreimal so viele'];
  const verlangt = b => b.art === 'verhaeltnis' ? `${MAL[b.q]} ${MOD[b.i].k}- wie ${MOD[b.j].m}` : b.art === 'gesamt' ? `insgesamt genau ${zahl(b.soll)} Module` : `Baukosten von genau ${cr(b.soll)}`;
  function loesungsweg(s, b) {
    const { m0, d, k } = s, T = i => linTex(m0[i], d[i]), kl = i => m0[i] && d[i] ? `(${T(i)})` : T(i), t = `$t=${gemischt(b.t, true)}$`;
    if (b.art === 'verhaeltnis') return `$${T(b.i)}=${b.q > 1 ? b.q + '\\cdot ' + kl(b.j) : T(b.j)}$, also ${t}`;
    const [a, c] = gleichung(s, { art: b.art }); return `${b.art === 'gesamt' ? 'Alle vier Mengen addiert' : `Baukosten: $${k.map((x, i) => `${tz(x)}\\cdot ${kl(i)}`).join('+')}$`}:<br>$${linTex(a, c)}=${tz(b.soll)}$, also ${t}`;
  }

  /* ---------- 3. Fragen ---------- frage: Anlass im Szenario, ohne Fachbegriff. tipp: nennt, was gesucht ist. weg: Rechenweg. merke: Zeile im Notizblock. bleibt: gilt auch im zweiten Teil, zwei: gehört dazu. */
  function fragen(s) {
    const { RE, d, m0, r, g, k, G0, steig, tmin, tmax, t3, t4, t6, bed7, art6, vor, rest, platz, wahl, pick, menge, mehr } = s, T = [], nimm = (i, L) => L[Math.floor(pick[i] * L.length)];
    const bek = (wert, name) => ({ wert, name }), neu = o => { const soll = [].concat(o.soll); T.push({ wert: KLEIN, einheit: 't', tol: 0, ...o, bekannt: (o.bekannt || []).filter(b => [].concat(b.wert).join() !== soll.join()), soll }); }, M = t => mvon(s, t), drei = MOD.slice(0, 3).map(x => x.m), mw = `$${mTex(s)}$`;

    /* 1: ablesen */
    { const j = nimm(0, [0, 1, 2, 3]), i = nimm(1, [0, 1, 2].filter(q => RE[q][j] > 1).length ? [0, 1, 2].filter(q => RE[q][j] > 1) : [0, 1, 2].filter(q => RE[q][j])), n = menge[0], w = spalte(RE, j), [a, b] = [j, (j + 1) % 4].sort(), [p, q] = menge;
      [() => neu({ id: 'verbrauch', wer: 'lager', frage: `Ich fülle schon einmal die Loren. Wie viel ${ROH[i].n} brauchen wir für ${modul(n, j)}?`, soll: n * RE[i][j], bekannt: [bek(RE[i][j], 'die Menge für ein einziges Modul'), bek(n * RE[i][(j + 1) % 4], `die Menge für ${modul(n, (j + 1) % 4)}`)], tipp: `Lies in der Matrix $RE$ ab, wie viel ${ROH[i].n} in einem ${MOD[j].e} steckt.`, weg: `$${n}\\cdot ${RE[i][j]}=${tz(n * RE[i][j])}$`, merke: `${modul(n, j)}: ${tonnen(n * RE[i][j])} ${ROH[i].n}` }),
       () => neu({ id: 'gewicht', wer: 'pilot', frage: `Der Greifer am Frachter ist alt. Was wiegt ein ${MOD[j].e}, alle Rohstoffe zusammen?`, soll: sum(w), bekannt: [bek(sum(RE[i]), 'die Summe einer Zeile der Matrix'), bek(sum(spalte(RE, (j + 1) % 4)), `das Gewicht eines ${MOD[(j + 1) % 4].e}s`)], tipp: `Addiere in der Matrix $RE$ die Spalte für das ${MOD[j].e}.`, weg: `$${w.join('+')}=${sum(w)}$`, merke: `Ein ${MOD[j].e} wiegt ${tonnen(sum(w))}` }),
       () => neu({ id: 'ladung', wer: 'funk', einheit: 'Credits', frage: `Ein Händler funkt mich an. Wie viel bringen uns ${modul(p, a)} und ${modul(q, b)} zusammen?`, soll: p * g[a] + q * g[b], bekannt: [bek(p * k[a] + q * k[b], 'die Summe der Baukosten'), bek(q * g[a] + p * g[b], 'der Betrag, wenn man die beiden Mengen vertauscht'), bek(g[a] + g[b], 'der Betrag für je ein Modul')], tipp: 'Lies ab, was ein Modul von jeder Sorte bringt. Rechne dann Menge mal Betrag und addiere.', weg: `$${p}\\cdot ${g[a]}+${q}\\cdot ${g[b]}=${tz(p * g[a] + q * g[b])}$`, merke: `${modul(p, a)} und ${modul(q, b)} bringen ${cr(p * g[a] + q * g[b])}` })][wahl[0]](); }

    /* 2: ein Vorschlag, nach dem etwas übrig bleibt */
    { const i = nimm(1, [0, 1, 2]), weg = mz(RE[i], vor);
      [() => neu({ id: 'rest', wer: 'lager', frage: `Mein Vorschlag: ${programm(vor)}. Wie viel ${ROH[i].n} bleibt dann im Tank?`, soll: rest[i], bekannt: [bek(weg, 'die Menge, die verbaut wird'), ...[0, 1, 2].filter(q => q !== i).map(q => bek(rest[q], `der Rest an ${ROH[q].n}`))], tipp: `Rechne aus, wie viel ${ROH[i].n} die Module brauchen, und vergleiche mit dem Tank.`, weg: `Verbaut werden $${zeile(RE[i], vor)}=${tz(weg)}$ Tonnen.<br>Es bleiben $${tz(r[i])}-${tz(weg)}=${tz(rest[i])}$ Tonnen.`, merke: `Vorschlag des Lageristen: ${tonnen(rest[i])} ${ROH[i].n} ${rest[i] === 1 ? 'bleibt' : 'bleiben'} übrig` }),
       () => neu({ id: 'bedarf', wer: 'technik', frage: `Der Lagerist schlägt ${programm(vor)} vor. Wie viel ${ROH[i].n} brauchen wir dafür?`, soll: weg, bekannt: [bek(rest[i], 'die Menge, die im Tank übrig bleibt'), ...[0, 1, 2].filter(q => q !== i).map(q => bek(mz(RE[q], vor), `der Bedarf an ${ROH[q].n}`))], tipp: `Rechne für jede Sorte: Anzahl mal ${ROH[i].n} je Modul. Dann addiere.`, weg: `$${zeile(RE[i], vor)}=${tz(weg)}$`, merke: `Vorschlag des Lageristen: ${tonnen(weg)} ${ROH[i].n}, im Tank sind ${tonnen(r[i])}` })][wahl[1]](); }

    /* 3: leere Tanks bei fester Zahl von Dockmodulen */
    { const v = M(t3);
      neu({ id: 'leer', wert: GROSS, wer: 'chefin', felder: drei, einheit: '', frage: `Nehmen wir an, wir bauen genau ${modul(t3, 3)}, und danach sind alle drei Tanks leer. Wie viele Wohn-, Labor- und Solarmodule sind es dann?`, soll: v.slice(0, 3), bekannt: [bek(M(0).slice(0, 3), 'die Zahlen ohne Dockmodule'), bek(m0.slice(0, 3).map((x, i) => x - d[i] * t3), 'die Zahlen mit vertauschten Vorzeichen bei den Dockmodulen'), bek(M(1).slice(0, 3), 'die Zahlen für ein einziges Dockmodul')],
        tipp: 'Gesucht ist $\\vec m$ mit $RE\\cdot\\vec m=\\vec r$. Das sind drei Gleichungen für vier Mengen, also bleibt eine Menge frei. Hier ist sie vorgegeben.',
        weg: `$RE\\cdot\\vec m=\\vec r$ hat mit $t$ Dockmodulen die Lösungen<br>${mw}<br>Für $t=${t3}$: ${[0, 1, 2].map(i => `$${eingesetzt(m0[i], d[i], t3)}=${tz(v[i])}$`).join(', ')}`, merke: `Leere Tanks mit t${Kern.NB}Dockmodulen: ${linText(m0[0], d[0])} Wohn-, ${linText(m0[1], d[1])} Labor-, ${linText(m0[2], d[2])} Solarmodule`, bleibt: true }); }

    /* 4: welche Zahlen von Dockmodulen möglich sind */
    { const G = [0, 1, 2].map(i => ({ i, w: -m0[i] / d[i], hoch: d[i] < 0 })), satz = G.filter(x => x.hoch || x.w > 0).map(({ i, w, hoch }) => `${MOD[i].m}: $${linTex(m0[i], d[i])}\\ge 0$, also $t${hoch ? '\\le ' : '\\ge '}${gemischt(hoch ? [m0[i], -d[i]] : [-m0[i], d[i]], true)}$`), oben = G.filter(x => x.hoch).map(x => x.w);
      neu({ id: 'bereich', wert: GROSS, wer: 'technik', felder: ['mindestens', 'höchstens'], einheit: '', frage: 'Ich muss die Halterungen für die Dockmodule vorbereiten. Wie viele Dockmodule können es überhaupt sein, wenn am Ende alle Tanks leer sind?', soll: [tmin, tmax], bekannt: [...oben.map(w => bek([tmin, Math.floor(w)], 'die Grenzen, wenn man nicht auf alle Mengen achtet')), bek([0, tmax], 'die Grenzen, wenn man die untere übersieht'), bek([tmin, Math.ceil(Math.min(...oben))], 'die Grenzen, wenn man oben aufrundet')],
        tipp: 'Keine Menge darf negativ sein. Stelle für jede Sorte eine Ungleichung auf und nimm nur ganze Zahlen, die alle erfüllen.', weg: `${mw}<br>${satz.join('<br>')}<br>Zusammen und ganzzahlig: $${bereich(s)}$`, merke: `Möglich sind ${zahl(tmin)} bis ${modul(tmax, 3)}`, bleibt: true }); }

    /* 5: eine Kennzahl eines Programms */
    { const v = M(t6), kosten = art6 === 'kosten', soll = kosten ? mz(k, v) : sum(v), n = modul(t6, 3);
      neu({ id: kosten ? 'baukosten' : 'anzahl', wer: 'lager', einheit: kosten ? 'Credits' : 'Module', frage: kosten ? `Rechnen wir einmal mit ${modulD(t6, 3)} und leeren Tanks. Was kostet es, dieses Programm zu bauen?` : `Rechnen wir einmal mit ${modulD(t6, 3)} und leeren Tanks. Wie viele Module muss ich dann insgesamt verladen?`, soll, bekannt: kosten ? [bek(mz(g, v), 'der gesamte Deckungsbeitrag'), bek(t6 * k[3], 'der Betrag für die Dockmodule allein'), bek(mz(k, m0), 'der Betrag ohne Dockmodule')] : [bek(soll - t6, 'die Zahl ohne die Dockmodule'), bek(sum(m0), 'die Zahl für ein Programm ganz ohne Dockmodule')],
        tipp: `Bestimme zuerst die drei anderen Mengen. ${kosten ? 'Multipliziere dann jede Menge mit ihren Baukosten und addiere.' : 'Addiere dann alle vier.'}`, weg: `${mw}, für $t=${t6}$ also $${vTex(v)}$<br>$${kosten ? zeile(k, v) : v.join('+')}=${tz(soll)}$`, merke: `Mit ${n.replace('Dockmodule', 'Dockmodulen')}: ${kosten ? `Baukosten ${cr(soll)}` : `${zahl(soll)} Module`}`, zwei: true }); }

    /* 6: eine Bedingung, die sich erfüllen lässt */
    { const t7 = wert(bed7.t), v = M(t7), b = bed7;
      neu({ id: 'haendler', wert: GROSS, wer: 'funk', felder: MOD.map(x => x.k), einheit: '', frage: `Ein Händler ist schneller als die Kolonie. ${`Er ${b.art === 'kosten' ? 'übernimmt' : 'will'} ${verlangt(b)}`}, und unsere Tanks sollen leer werden. Welches Programm wäre das?`, soll: v, bekannt: [bek(M(s.topt), 'das Programm, das am meisten bringt'), bek(M(t3), 'ein Programm von vorhin')],
        tipp: `Nimm die Mengen, die von der Zahl der Dockmodule abhängen, und übersetze den Wunsch in eine Gleichung.`, weg: `${mw}<br>${loesungsweg(s, b)}<br>Eingesetzt: $${vTex(v)}$`, merke: `Für den Händler: ${programm(v)}`, zwei: true }); }

    /* 7: was sich mit jedem Dockmodul ändert, oder der Wert eines Programms */
    { const i = nimm(2, [0, 1, 2]), v = M(t4), wo = d[i] < 0 ? 'weniger' : 'mehr';
      [() => neu({ id: 'tausch', wer: 'technik', einheit: MOD[i].m, frage: `Wir bauen ${modul(mehr, 3)} mehr, und die Tanks werden trotzdem leer. Wie viele ${MOD[i].m} sind es dann ${wo}?`, soll: Math.abs(d[i]) * mehr, bekannt: [bek(Math.abs(d[i]), 'die Änderung bei einem einzigen Dockmodul'), ...[0, 1, 2].filter(q => q !== i).map(q => bek(Math.abs(d[q]) * mehr, `die Änderung bei den ${MOD[q].d}`))], tipp: `Das Gleichungssystem zeigt, wie die Zahl der ${MOD[i].m} von den Dockmodulen abhängt.`, weg: `${mw}<br>Je Dockmodul ${Math.abs(d[i]) === 1 ? 'ist es ein ' + MOD[i].e : `sind es ${modul(Math.abs(d[i]), i)}`} ${wo}: $${mehr}\\cdot ${Math.abs(d[i])}=${mehr * Math.abs(d[i])}$`, merke: `${modul(mehr, 3)} mehr: ${modul(mehr * Math.abs(d[i]), i)} ${wo}`, zwei: true }),
       () => neu({ id: 'wert', wer: 'chefin', einheit: 'Credits', frage: `Die Tanks sollen leer werden. Wie viel bringt die Ladung, wenn ${t4 === 1 ? 'ein Dockmodul' : modul(t4, 3)} dabei ${t4 === 1 ? 'ist' : 'sind'}?`, soll: mz(g, v), bekannt: [bek(mz(k, v), 'die Summe der Baukosten'), bek(G0, 'der Betrag ohne Dockmodule'), bek(t4 * g[3], 'der Betrag für die Dockmodule allein')], tipp: 'Bestimme zuerst die drei anderen Mengen. Gesucht ist dann der gesamte Deckungsbeitrag.', weg: `${mw}, für $t=${t4}$ also $${vTex(v)}$<br>$${zeile(g, v)}=${tz(mz(g, v))}$`, merke: `Mit ${modulD(t4, 3)} bringt die Ladung ${cr(mz(g, v))}`, zwei: true })][wahl[3]](); }

    /* 8: eine Mindestmenge begrenzt die Dockmodule */
    { const { k: i, x, w, g: soll, hoch } = platz;
      neu({ id: 'platz', wer: 'pilot', einheit: 'Dockmodule', frage: `${x === 1 ? `Ein ${MOD[i].e} brauche` : `${modul(x, i)} brauche`} ich mindestens. Wie viele Dockmodule ${hoch ? 'dürfen es dann höchstens sein' : 'müssen es dann mindestens sein'}, wenn die Tanks leer werden?`, soll, bekannt: [bek(hoch ? tmax : tmin, `die ${hoch ? 'obere' : 'untere'} Grenze ohne diesen Wunsch`), bek(hoch ? soll + 1 : soll - 1, `eine Zahl, bei der es zu wenige ${MOD[i].m} sind`)],
        tipp: `Stelle mit der Zahl der ${MOD[i].m} eine Ungleichung auf und überlege, in welche Richtung gerundet wird.`, weg: `$${linTex(m0[i], d[i])}\\ge ${x}$, also $t${hoch ? '\\le ' : '\\ge '}${gemischt(hoch ? [m0[i] - x, -d[i]] : [x - m0[i], d[i]], true)}$${Number.isInteger(w) ? '' : `<br>Ganzzahlig: ${hoch ? 'höchstens' : 'mindestens'} ${soll}`}`, merke: `Für ${modul(x, i)}: ${hoch ? 'höchstens' : 'mindestens'} ${modul(soll, 3)}`, zwei: true }); }
    return T;
  }

  /* ---------- 4. Entscheidung 1: Bauprogramm ----------
     Alle Tanks leer und höchster Deckungsbeitrag: sehr gut. Leer, aber höchstens halb so viel verschenkt wie beim schlechtesten Programm mit leeren Tanks: brauchbar. Sonst daneben. */
  function werteProgramm(s, v) {
    const bedarf = mv(s.RE, v), rest = s.r.map((x, i) => x - bedarf[i]), leer = rest.every(x => !x), G = mz(s.g, v), B = s.G0 + s.steig * s.topt, C = s.G0 + s.steig * s.tschlecht;
    return { v, rest, leer, zuviel: rest.some(x => x < 0), G, B, stufe: !leer ? 'daneben' : G === B ? 'gut' : 2 * (B - G) <= B - C ? 'brauchbar' : 'daneben' };
  }
  const liste = (rest, zeichen) => und(rest.map((x, i) => x * zeichen > 0 ? `${tonnen(Math.abs(x))} ${ROH[i].n}` : '').filter(Boolean));
  const tankSatz = e => e.zuviel ? `Dafür fehlen ${liste(e.rest, -1)}.` : e.leer ? '' : `In den Tanks bleiben ${liste(e.rest, 1)}.`;
  function berichtProgramm(s, e) {
    const { g, steig, tmin, tmax, topt, dock } = s, { v, leer, zuviel, B, G } = e, zeileT = (name, t, cl) => { const m = mvon(s, t); return [name, ...m.map(x => zahl(x)), zahl(mz(g, m)), cl]; }, hoch = g[3] === Math.max(...g);
    const kopf = zuviel ? 'Dafür reichen die Rohstoffe nicht.' : !leer ? 'So können die Tanks nicht mitfliegen.' : e.stufe === 'gut' ? 'Die Tanks sind leer, und mehr bringt keine Ladung.' : 'Die Tanks sind leer, aber die Ladung könnte mehr bringen.';
    const wahl = `${programm(v)}. ${leer ? `Die Ladung bringt ${cr(G)}${G < B ? `, das sind ${zahl(B - G)} weniger als möglich` : ''}.` : tankSatz(e)}`;
    const satz = `Jedes weitere Dockmodul ändert die Ladung um ${steig > 0 ? '+' : MINUS}${cr(Math.abs(steig))}. ` + (steig > 0 ? `Also so viele wie möglich${hoch ? '' : ', obwohl andere Module je Stück mehr bringen'}.` : `Also so wenige wie möglich${hoch ? ', obwohl es je Stück am meisten bringt' : ''}.${dock === 'muss' ? ` Mit weniger als ${modulD(tmin, 3)} wäre eine Menge negativ.` : ''}`);
    const deine = (z, t) => leer && v[3] === t ? ['deine Wahl', ...z.slice(1)] : z, Z = [deine(zeileT(tmin ? 'wenigste Dockm.' : 'kein Dockmodul', tmin, topt === tmin ? 'sgut' : ''), tmin), deine(zeileT('meiste Dockm.', tmax, topt === tmax ? 'sgut' : ''), tmax)];
    if (!leer || (v[3] !== tmin && v[3] !== tmax)) Z.push(['deine Wahl', ...v.map(x => zahl(x)), leer ? zahl(G) : zuviel ? 'nicht baubar' : 'nicht leer', 'deine']);
    return { kopf, wahl, satz, titel: 'Programme mit leeren Tanks', spalten: ['', ...MOD.map(x => x.k), 'bringt'], zeilen: Z, rechnung: `$${mTex(s)}$ mit $${bereich(s)}$. Die Ladung bringt $${linTex(s.G0, steig)}$ Credits.` };
  }

  /* ---------- 5. Entscheidung 2: Zusagen oder absagen ----------
     Die Antwort stimmt oder nicht, brauchbar gibt es hier nicht. Absagen ist das Programm aus lauter −1. */
  const ABSAGE = [-1, -1, -1, -1], istAbsage = v => v.every(x => x === -1), besteZusage = s => s.wunsch === 'erfuellbar' ? mvon(s, wert(s.bed.t)) : ABSAGE;
  function werteZusage(s, v) {
    const absage = istAbsage(v), geht = s.wunsch === 'erfuellbar', flug = absage ? mvon(s, s.topt) : v, e = werteProgramm(s, flug), erfuellt = !absage && links(s, s.bed, v) === rechts(s, s.bed, v);
    return { ...e, v, flug, absage, erfuellt, angenommen: !absage && e.leer && erfuellt, stufe: absage ? (geht ? 'daneben' : 'gut') : e.leer && erfuellt ? 'gut' : 'daneben' };
  }
  function berichtZusage(s, e) {
    const { bed: b, wunsch, tmin, tmax } = s, { v, absage, leer, erfuellt } = e, t = wert(b.t), geht = wunsch === 'erfuellbar', wieviel = x => b.art === 'kosten' ? cr(x) : b.art === 'verhaeltnis' ? modul(x, b.i) : `${zahl(x)} ${x === 1 ? 'Modul' : 'Module'}`;
    const kopf = absage ? (geht ? 'Den Auftrag hättest du annehmen können.' : 'Richtig abgesagt.') : e.stufe === 'gut' ? 'Die Kolonie nimmt die ganze Ladung.' : 'Die Kolonie nimmt die Ladung nicht an.';
    const wahl = absage ? 'Du hast abgesagt. Die Ladung geht mit dem besten Programm von vorhin an andere Käufer.' : `Zugesagt: ${programm(v)}. ${!leer ? tankSatz(e) : ''} ${erfuellt ? (leer ? 'Die Bedingung ist erfüllt.' : 'Die Bedingung selbst wäre erfüllt.') : `Verlangt wären dabei ${wieviel(rechts(s, b, v))}, es sind ${wieviel(links(s, b, v))}.`}`.replace(/ {2,}/g, ' ');
    const m = mvon(s, t), neg = m.map((x, i) => x < 0 ? i : -1).filter(i => i >= 0);
    const satz = `Verlangt: ${verlangt(b)}. ` + (geht ? `Mit ${modulD(t, 3)} geht das, und die Tanks werden leer.` : wunsch === 'bruch' ? `Dafür wären ${gemischt(b.t)} Dockmodule nötig. Halbfertige Module nimmt niemand.` : `Rechnerisch gehört dazu eine negative Zahl von ${und(neg.map(i => MOD[i].d))}. Das lässt sich nicht bauen.`);
    const zeileT = (name, m, cl) => [name, ...m.map(x => zahl(x)), zahl(links(s, b, m)), zahl(rechts(s, b, m)), cl], gleich = (x, y) => x.join() === y.join();
    const Z = geht ? [zeileT(gleich(m, v) ? 'deine Wahl' : 'passt', m, 'sgut')] : wunsch === 'negativ' ? [zeileT('rechnerisch', m, 'sschlecht')] : [Math.floor(t), Math.ceil(t)].map(q => zeileT(gleich(mvon(s, q), v) ? 'deine Wahl' : 'leere Tanks', mvon(s, q), gleich(mvon(s, q), v) ? 'deine' : ''));
    if (!absage && !Z.some(z => z[0] === 'deine Wahl')) Z.push(zeileT('deine Wahl', v, 'deine'));
    const ist = { verhaeltnis: MOD[b.i || 0].k, gesamt: 'Module', kosten: 'Kosten' }[b.art];
    return { kopf, wahl, satz, titel: 'Passt die Bedingung?', spalten: ['', ...MOD.map(x => x.k), b.art === 'verhaeltnis' ? 'hat' : ist, 'verlangt'], zeilen: Z, rechnung: `${loesungsweg(s, b)}. Möglich ist $${bereich(s)}$, nur ganze Zahlen.` };
  }

  function partie(key, seed, wunsch, letzte) { const v = Kern.fall(FAELLE, seed, wunsch, letzte, oft); return ziehe(key, v.dock, v.wunsch, seed); }

  return { ASTEROIDEN, LEUTE, FAELLE, ABSAGE, oft, rueckmeldung, ziehe, partie, fragen, programm, modul, verlangt, mvon, links, rechts, wert, istAbsage, besteZusage, werteProgramm, berichtProgramm, werteZusage, berichtZusage };
})();
if (typeof module !== 'undefined') module.exports = Abflug;
