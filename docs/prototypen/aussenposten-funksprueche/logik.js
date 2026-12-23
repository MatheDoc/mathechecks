'use strict';
/* Zwei Funksprüche, Spiellogik ohne Oberfläche (README.md). Vier Teile:
   1. Hilfen (aus der Abendshow übernommen), 2. Punkte und Rückmeldung, 3. Matrizen und Tanks, 4. Kapitel */
const Funksprueche = (() => {
  const EPS = 1e-9;

  /* ---------- 1. Hilfen ---------- */
  function zufall(seed) {
    let s = seed >>> 0;
    const r = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    return { r, einer: L => L[Math.floor(r() * L.length)], aus: (lo, hi, st = 1) => lo + st * Math.floor(r() * (Math.floor((hi - lo) / st + EPS) + 1)) };
  }
  const NB = '\u00a0';
  function zahl(x, n) {
    const d = n != null ? n : Math.abs(x - Math.round(x)) < 0.005 ? 0 : 2, [g, k] = Math.abs(x).toFixed(d).split('.');
    const null_ = Number(Math.abs(x).toFixed(d)) === 0;
    return (x < 0 && !null_ ? '−' : '') + (g.length > 3 ? g.replace(/\B(?=(\d{3})+$)/g, NB) : g) + (k ? ',' + k : '');
  }
  /* Zahl im Term: bis zu sechs Nachkommastellen, Dezimalkomma und Tausendergruppen in TeX */
  function tz(x, n = 6) {
    const s = String(+Math.abs(x).toFixed(n)).includes('e') ? Math.abs(x).toFixed(n).replace(/0+$/, '') : String(+Math.abs(x).toFixed(n)), [g, k] = s.split('.');
    return (x < 0 ? '-' : '') + (g.length > 3 ? g.replace(/\B(?=(\d{3})+$)/g, '\\,') : g) + (k ? '{,}' + k : '');
  }
  function parse(s) {
    const u = String(s == null ? '' : s).replace(/[\s\u00a0]/g, '').replace(/(t|Tonnen|Stück|Pakete)$/i, '').replace(/−/g, '-').replace(/^\+/, '');
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(u)) return parseFloat(u.replace(/\./g, '').replace(',', '.'));   /* 132.000 meint 132000 */
    return /^-?\d*[.,]?\d+$/.test(u) ? parseFloat(u.replace(',', '.')) : null;
  }
  /* Term ausrechnen: + - * / ^ mit Klammern, Dezimalkomma, x als Platzhalter; „2x“ heißt 2·x. null bei ungültigem Term */
  function rechne(text, x) {
    const s = String(text).replace(/[\s\u00a0]/g, '').replace(/,/g, '.').replace(/[·×]/g, '*').replace(/[:÷]/g, '/').replace(/−/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').toLowerCase();
    if (!s || /[^0-9.+\-*/()^x]/.test(s) || (/x/.test(s) && x == null)) return null;
    let i = 0;
    const basis = () => { if (s[i] === '(') { i++; const v = summe(); if (s[i] !== ')') throw 0; i++; return v; } if (s[i] === 'x') { i++; return x; }
      const m = /^\d*\.?\d+/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return parseFloat(m[0]); };
    const potenz = () => { const b = basis(); if (s[i] !== '^') return b; i++; let v = 1; if (s[i] === '-') { i++; v = -1; } return Math.pow(b, v * potenz()); };
    const vz = () => s[i] === '-' ? (i++, -vz()) : s[i] === '+' ? (i++, vz()) : potenz();
    const produkt = () => { let v = vz(); for (;;) { if (s[i] === '*') { i++; v *= vz(); } else if (s[i] === '/') { i++; v /= vz(); } else if (s[i] === '(' || s[i] === 'x') v *= potenz(); else return v; } };
    const summe = () => { let v = produkt(); while (s[i] === '+' || s[i] === '-') { const op = s[i++], w = produkt(); v = op === '+' ? v + w : v - w; } return v; };
    try { const v = summe(); return i === s.length && isFinite(v) ? v : null; } catch (e) { return null; }
  }

  /* ---------- 2. Punkte (wie im Preiskampf) und Rückmeldung ---------- */
  const START = 500, KLEIN = 50, GROSS = 100, STUFEN = { gut: 100, brauchbar: 50, daneben: 0 };
  const punkteFrage = (wert, wie) => wie === 'allein' ? wert : wie === 'tipp' ? wert / 2 : -wert;
  /* v ist immer eine Liste: eine Zahl oder drei (Bauteile). Alle Antworten sind ganze Zahlen. */
  const stimmt = (f, v) => f.soll.length === v.length && f.soll.every((x, i) => v[i] === x);
  const mitEinheit = (x, e) => zahl(x) + (e ? NB + e : '');
  /* Rückmeldung ohne eigenen Text je Frage. Bei drei Zahlen heißt es, wie viele stimmen, aber nicht, welche. */
  function rueckmeldung(f, v) {
    const t = f.bekannt.find(b => b.wert.length === v.length && b.wert.every((x, i) => x === v[i]) && !stimmt(f, b.wert));
    if (v.length > 1) {
      if (t) return `Das sind hier ${t.name}. Gefragt ist etwas anderes.`;
      const n = f.soll.filter((x, i) => x === v[i]).length;
      return n ? `${n === 1 ? 'Eine' : 'Zwei'} der drei Zahlen ${n === 1 ? 'stimmt' : 'stimmen'}. Rechne alle drei noch einmal nach.` : 'Keine der drei Zahlen stimmt. Prüfe deinen Ansatz.';
    }
    if (t) return `${mitEinheit(v[0], f.einheit)} ist hier ${t.name}. Gefragt ist etwas anderes.`;
    if (f.runden && Math.abs(v[0] - f.soll[0]) === 1) return 'Das ist knapp daneben. Prüfe, ob du richtig gerundet hast.';
    if (Math.abs(v[0] - f.soll[0]) <= Math.max(1, 0.02 * f.soll[0])) return 'Das ist knapp daneben. Rechne noch einmal nach.';
    return 'Lies noch einmal, was gefragt ist, und prüfe deinen Ansatz.';
  }

  /* ---------- 3. Matrizen und Tanks ---------- */
  const sum = v => v.reduce((a, b) => a + b, 0), spalte = (M, j) => M.map(r => r[j]);
  const mal = (A, B) => A.map(r => B[0].map((_, j) => sum(r.map((x, k) => x * B[k][j])))), mv = (A, v) => A.map(r => sum(r.map((x, k) => x * v[k])));
  const det3 = M => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
  /* Produkt für den Matrizenrechner: Zahl der Spalten links muss zur Zahl der Zeilen rechts passen */
  function produkt(A, B) {
    const s = A[0].length, z = B.length, w = (n, e, m) => `${n} ${n === 1 ? e : m}`;
    return s === z ? { M: mal(A, B) } : { fehler: `Passt nicht: links ${w(s, 'Spalte', 'Spalten')}, rechts ${w(z, 'Zeile', 'Zeilen')}.` };
  }
  /* Die Linie baut Stück für Stück, die Module im Verhältnis des Auftrags. Sobald ein Vorrat für das nächste Stück nicht reicht, ist Schluss. */
  function baue(RE, tanks, m) {
    const da = tanks.slice(), n = m.map(() => 0), schritte = [{ da: da.slice(), n: n.slice() }]; let eng = [];
    for (let i = 0; i < sum(m); i++) {
      const j = m.map((x, k) => [n[k] < x ? (n[k] + 1) / x : 9, k]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0][1];
      eng = RE.map((r, k) => k).filter(k => RE[k][j] > da[k]); if (eng.length) break;
      RE.forEach((r, k) => { da[k] -= r[j]; }); n[j]++; schritte.push({ da: da.slice(), n: n.slice() });
    }
    return { n, da, eng, schritte };
  }

  /* ---------- 4. Kapitel ---------- */
  const ROH = [{ n: 'Erz', lager: 'Erzlager', tun: 'einschmelzen' }, { n: 'Eis', lager: 'Eislager', tun: 'auftauen' }, { n: 'Silikat', lager: 'Silikatlager', tun: 'trocknen' }];
  const TEILE = [{ e: 'Träger', m: 'Träger' }, { e: 'Zelle', m: 'Zellen' }, { e: 'Paneel', m: 'Paneele' }];
  const MODULE = [{ e: 'Wohnmodul', m: 'Wohnmodule', d: 'Wohnmodulen' }, { e: 'Labormodul', m: 'Labormodule', d: 'Labormodulen' }];
  /* m: Module je Sorte im ersten Auftrag, saetze: höchste Zusage im zweiten, st: Schrittweite der Tanks im zweiten Teil */
  const STATIONEN = [
    { key: 'farside', name: 'Observatorium Farside', kurz: 'Farside', zwei: { name: 'Basis Tycho', kurz: 'Tycho' }, groesse: 'Eine Handvoll Module', text: 'Ein paar Leute und ein großes Teleskop auf der Rückseite des Mondes.', m: [2, 6], saetze: [6, 12], st: 5 },
    { key: 'tycho', name: 'Basis Tycho', kurz: 'Tycho', zwei: { name: 'Siedlung Kepler', kurz: 'Kepler' }, groesse: 'Ein bis zwei Dutzend Module', text: 'Forschungsbasis am Kraterrand. Es wird langsam eng.', m: [7, 16], saetze: [13, 28], st: 10 },
    { key: 'kepler', name: 'Siedlung Kepler', kurz: 'Kepler', zwei: { name: 'Hafen Aurora', kurz: 'Aurora' }, groesse: 'Mehr als fünfzig Module', text: 'Die größte Siedlung auf dem Mond. Hier wird in Straßenzügen bestellt.', m: [28, 70], saetze: [35, 80], st: 50 },
  ];
  /* A: zwei Rohstoffe fehlen, B: das Lager reicht, C: einer fehlt.
     leck: der Einschlag senkt die höchste Zusage, harmlos: es ändert sie nicht, verh: anderes Mengenverhältnis.
     klein: der kleinste Bestand ist der Engpass, anders: er ist es nicht. */
  const LAGEN = ['A', 'B', 'C'], EREIGNISSE = ['leck', 'harmlos', 'verh'], ENGPASS = ['klein', 'anders'];
  const LEUTE = { chefin: 'Kommandantin', lager: 'Lagerist', technik: 'Technikerin', funk: 'Funker', pilot: 'Frachtpilotin' };
  const VERH = [[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]];
  const spielraumBestellung = bedarf => Math.ceil(0.1 * sum(bedarf)), spielraumZusage = s => Math.ceil(0.1 * s);

  function welt(z) {
    for (;;) {
      const mat = (n, m, hi) => Array.from({ length: n }, () => Array.from({ length: m }, () => z.aus(0, hi))), RZ = mat(3, 3, 5), ZE = mat(3, 2, 3), nullen = RZ.flat().filter(x => !x).length;
      const gleich = (a, b) => a.join() === b.join();
      if (nullen < 2 || nullen > 3 || det3(RZ) === 0 || ZE.flat().filter(x => !x).length > 1 || ZE.some(r => !sum(r)) || [0, 1, 2].some(i => gleich(RZ[i], spalte(RZ, i)))) continue;
      if (gleich(spalte(ZE, 0), spalte(ZE, 1)) || gleich(ZE[0], ZE[1]) || gleich(ZE[1], ZE[2]) || gleich(ZE[0], ZE[2])) continue;
      const RE = mal(RZ, ZE); if (RE.flat().some(x => x < 2) || RE.some(r => r[0] === r[1])) continue;
      /* genug Stoff für die Fragen: Einträge über 1, ein Rohstoff mit mehreren Wegen in ein Modul, ein Bauteil in beiden Modulen */
      if (!ZE.flat().some(x => x > 1) || !ZE.some(r => r[0] && r[1]) || !RZ.some((r, i) => r.some((x, j) => x > 1 && x !== RZ[j][i])) || !RZ.some(r => [0, 1].some(j => r.filter((x, k) => x && ZE[k][j]).length > 1))) continue;
      return { RZ, ZE, RE };
    }
  }
  const arg = (v, f) => v.indexOf(f(...v)), rest1 = q => q - Math.floor(q);

  /* Gezogen wird, bis alle Bedingungen halten: kein Quotient knapp an einer ganzen Zahl, Engpass eindeutig,
     die naheliegenden falschen Zusagen (kleinster Bestand, Summe durch Summe, Stand vor dem Ereignis) sind falsch. */
  function ziehe(station, lage, ereignis, engpass, seed) {
    const st = STATIONEN.find(v => v.key === station), z = zufall(seed);
    for (let i = 0; i < 200000; i++) {
      const { RZ, ZE, RE } = welt(z), m = [z.aus(...st.m), z.aus(...st.m)]; if (Math.abs(m[0] - m[1]) < 2) continue;
      const bedarf = mv(RE, m), teile = mv(ZE, m); if (Math.min(...bedarf) < 10) continue;
      const wieViele = { A: 2, B: 0, C: 1 }[lage], mix = [0, 1, 2].map(k => [z.r(), k]).sort((a, b) => a[0] - b[0]).map(x => x[1]), knapp = mix.slice(0, wieViele);
      const lager = bedarf.map((b, k) => { const s = b < 80 ? 1 : b < 400 ? 5 : 10, x = knapp.includes(k) ? b * (1 - z.aus(10, 45) / 100) : b * (1 + z.aus(4, lage === 'B' ? 40 : 90) / 100); return Math.round(x / s) * s; });
      const fehlt = bedarf.map((b, k) => Math.max(0, b - lager[k]));
      if (bedarf.some((b, k) => knapp.includes(k) ? b - lager[k] < 2 : lager[k] - b < 2)) continue;
      /* meist täuscht die Summe: insgesamt liegt genug im Lager */
      if (lage === 'A' && sum(lager) < sum(bedarf) && z.r() < 0.75) continue;
      /* zweiter Funkspruch */
      const v0 = z.einer(VERH), v1 = ereignis === 'verh' ? z.einer(VERH) : v0; if (ereignis === 'verh' && v0.join() === v1.join()) continue;
      const satz0 = mv(RE, v0), satz1 = mv(RE, v1), leck = ereignis === 'verh' ? -1 : z.aus(0, 2), T0 = satz0.map(b => Math.round(b * z.aus(100 * st.saetze[0], 170 * st.saetze[1]) / 100 / st.st) * st.st);
      const T1 = T0.map((t, k) => k === leck ? Math.round(t * z.aus(60, 90) / 100 / st.st) * st.st : t), q0 = T0.map((t, k) => t / satz0[k]), q1 = T1.map((t, k) => t / satz1[k]);
      if (q0.concat(q1).some(q => rest1(q) < 0.08 || rest1(q) > 0.92) || new Set(T0).size < 3 || new Set(T1).size < 3) continue;
      const soll = Math.floor(Math.min(...q1)), vorher = Math.floor(Math.min(...q0)), eng = arg(q1, Math.min), kl = arg(T1, Math.min), spiel = spielraumZusage(soll);
      if (soll < st.saetze[0] || soll > st.saetze[1] || q1.some((q, k) => k !== eng && Math.floor(q) <= soll) || Math.max(...q1) > 3 * soll) continue;
      if ((engpass === 'klein') !== (eng === kl) || Math.floor(sum(T1) / sum(satz1)) <= soll) continue;
      if (ereignis === 'leck' && (eng !== leck || vorher <= soll)) continue;
      if (ereignis === 'harmlos' && (eng === leck || vorher !== soll)) continue;
      if (ereignis === 'verh' && vorher <= soll && vorher >= soll - spiel) continue;
      /* Frage 7 und 8 lassen das getroffene Lager aus: Das prüft man selbst */
      const frei = [0, 1, 2].filter(k => k !== leck), k7 = z.einer(frei), k8 = z.einer(frei.filter(k => k !== k7)), y = Math.max(2, Math.round(soll * z.aus(40, 70) / 100)); if (y >= soll - spiel) continue;
      const platz = z.einer([[1, 2], [2, 3], [2, 5], [3, 4], [3, 2]]), plaetze = platz[0] * m[0] + platz[1] * m[1];
      const wahl = [z.aus(0, 2), z.aus(0, 2), z.aus(0, 2), z.aus(0, 1), z.aus(0, 2), z.aus(0, 1), z.aus(0, 1)], pick = Array.from({ length: 8 }, () => z.r());
      const ausfall = z.einer(['teile', 'bedarf', 'saetze']);
      return { st, lage, ereignis, engpass, seed, RZ, ZE, RE, m, bedarf, teile, lager, fehlt, v0, v1, satz0, satz1, T0, T1, q0, q1, leck, soll, vorher, eng, kl, k7, k8, y, platz, plaetze, wahl, pick, ausfall, frei: plaetze + z.aus(2, 5) * Math.ceil(plaetze / 20) + z.aus(1, 4), rate: z.aus(20, 60, 10), stueck: z.aus(3, 6) };
    }
    throw new Error('Kein Zahlensatz: ' + [station, lage, ereignis, engpass, seed]);
  }

  const mod = (n, j) => `${zahl(n)} ${n === 1 ? MODULE[j].e : MODULE[j].m}`, module = v => `${mod(v[0], 0)} und ${mod(v[1], 1)}`, teil = (n, k) => `${zahl(n)} ${n === 1 ? TEILE[k].e : TEILE[k].m}`;
  const t = x => zahl(x) + NB + 't', und = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' und ' + L[L.length - 1];
  /* Zeile mal Spalte in TeX: 0·2 + 3·1 + 1·3; ohne die Summanden mit 0 */
  const zeile = (a, b) => a.map((x, i) => [x, b[i]]).filter(([x, y]) => x && y).map(([x, y]) => `${tz(x)}\\cdot ${tz(y)}`).join('+');

  /* Die acht Fragen. frage: Anlass im Szenario, ohne Fachbegriff. tipp: nennt, was gesucht ist. weg: Rechenweg. merke: Zeile im Notizblock. */
  function fragen(s) {
    const { RZ, ZE, RE, m, bedarf, teile, lager, v0, v1, satz0, satz1, T0, T1, q0, k7, k8, y, platz, plaetze, stueck: n, st, pick } = s, T = [], K = st.kurz, K2 = st.zwei.kurz, tausch = [m[1], m[0]];
    const nimm = (i, L) => L[Math.floor(pick[i] * L.length)];
    const b = (wert, name) => ({ wert: [].concat(wert), name });
    const neu = o => T.push({ wert: KLEIN, einheit: 't', bekannt: [], ...o, soll: [].concat(o.soll) });

    /* 1: ablesen (Check 1) */
    { const paare = [0, 1, 2].flatMap(k => [0, 1].map(j => [k, j])).filter(([k, j]) => ZE[k][j] > 1), [k, j] = nimm(0, paare.length ? paare : [[0, 0]]), rz = [0, 1, 2].flatMap(i => [0, 1, 2].map(p => [i, p])).filter(([i, p]) => RZ[i][p] > 1 && RZ[i][p] !== RZ[p][i]), [i, p] = nimm(0, rz), sp = spalte(RZ, k);
      [() => neu({ id: 'ersatz', wer: 'technik', einheit: TEILE[k].m, frage: `In ${n} alten ${MODULE[j].d} sind alle ${TEILE[k].m} verschlissen. Wie viele neue brauche ich?`, soll: n * ZE[k][j], bekannt: [b(ZE[k][j], `die Zahl für ein einziges ${MODULE[j].e}`), b(n * ZE[k][1 - j], `die Zahl für ${n} ${MODULE[1 - j].m}`)],
          tipp: `Lies am Pfeil ab, wie viele ${TEILE[k].m} in einem ${MODULE[j].e} stecken.`, weg: `Am Pfeil von ${TEILE[k].e} zu ${MODULE[j].e} steht ${ZE[k][j]}: $${n}\\cdot ${ZE[k][j]}=${n * ZE[k][j]}$`, merke: `Ein ${MODULE[j].e} enthält ${teil(ZE[k][j], k)}` }),
       () => neu({ id: 'probe', wer: 'technik', frage: `Ich fertige ${n} ${TEILE[p].m} als Probestücke. Wie viel ${ROH[i].n} holst du mir dafür?`, soll: n * RZ[i][p], bekannt: [b(RZ[i][p], `die Menge für ein einziges Stück`), b(n * RZ[p][i], `der Wert, wenn man in der Matrix Zeile und Spalte vertauscht`)],
          tipp: `Lies am Pfeil ab, wie viel ${ROH[i].n} in ${p === 0 ? 'einem Träger' : p === 1 ? 'einer Zelle' : 'einem Paneel'} steckt.`, weg: `Am Pfeil von ${ROH[i].n} zu ${TEILE[p].e} steht ${RZ[i][p]}: $${n}\\cdot ${RZ[i][p]}=${n * RZ[i][p]}$`, merke: `${teil(1, p)} braucht ${t(RZ[i][p])} ${ROH[i].n}` }),
       () => neu({ id: 'gewicht', wer: 'technik', frage: `Mein Kran muss ${n} ${TEILE[k].m} auf einmal heben. Wie schwer sind sie zusammen? Beim Fertigen geht nichts verloren.`, soll: n * sum(sp), bekannt: [b(sum(sp), 'das Gewicht für ein einziges Stück'), b(n * sum(RZ[k]), 'der Wert, wenn man in der Matrix Zeile und Spalte vertauscht')],
          tipp: `Zähle zusammen, was an Rohstoffen in ${k === 0 ? 'einem Träger' : k === 1 ? 'einer Zelle' : 'einem Paneel'} steckt.`, weg: `Rohstoffe für ein Stück: $${sp.filter(x => x).join('+')}=${sum(sp)}$, also $${n}\\cdot ${sum(sp)}=${n * sum(sp)}$`, merke: `${teil(1, k)} wiegt ${t(sum(sp))}` })][s.wahl[0]](); }

    /* 2: Fracht */
    { const bek = [b(sum(m), 'die Zahl der Module'), b(platz[0] * m[1] + platz[1] * m[0], 'der Wert, wenn man Wohn- und Labormodule vertauscht')], P = { wer: 'pilot', einheit: 'Plätze', bekannt: bek }, weg = `$${zeile(platz, m)}=${tz(plaetze)}$`;
      [() => neu({ ...P, id: 'platz', frage: `Der ganze Auftrag für ${K} kommt in meinen Frachter. Wie viele Stellplätze muss ich freihalten?`, soll: plaetze, tipp: 'Rechne für beide Sorten Stellplätze mal Anzahl und addiere.', weg, merke: `Der Auftrag belegt ${zahl(plaetze)} Stellplätze` }),
       () => neu({ ...P, id: 'leer', frage: `Mein Frachter hat ${zahl(s.frei)} Stellplätze. Wie viele kann ich noch vergeben, wenn der ganze Auftrag für ${K} an Bord ist?`, soll: s.frei - plaetze, bekannt: bek.concat(b(plaetze, 'die Zahl der belegten Plätze')), tipp: 'Bestimme zuerst, wie viele Plätze der Auftrag belegt.', weg: `${weg}, frei bleiben $${tz(s.frei)}-${tz(plaetze)}=${s.frei - plaetze}$`, merke: `Der Auftrag belegt ${zahl(plaetze)} Stellplätze` }),
       () => neu({ ...P, id: 'fracht', einheit: 'Credits', frage: `Ich nehme ${s.rate} Credits für jeden Stellplatz, den der Auftrag belegt. Was schreibe ich ${K} auf die Rechnung?`, soll: s.rate * plaetze, bekannt: [b(s.rate * sum(m), 'der Betrag, wenn jedes Modul nur einen Platz braucht'), b(plaetze, 'die Zahl der belegten Plätze')], tipp: 'Bestimme zuerst, wie viele Plätze der Auftrag belegt.', weg: `${weg} Plätze, also $${tz(plaetze)}\\cdot ${s.rate}=${tz(s.rate * plaetze)}$`, merke: `Die Fracht kostet ${zahl(s.rate * plaetze)} Credits` })][s.wahl[1]](); }

    /* 3: Rohstoffe je Modul, der Weg über die Bauteile (Check 2) */
    { const wege = (i, j) => [0, 1, 2].filter(k => RZ[i][k] && ZE[k][j]).length, L = [0, 1, 2].flatMap(i => [0, 1].map(j => [i, j])).filter(([i, j]) => wege(i, j) > 1), [i, j] = nimm(2, L), g = RE[i][0] > RE[i][1] ? 0 : 1, E = c => `${zeile(RZ[i], spalte(ZE, c))}=${RE[i][c]}`, w = [0, 1].map(c => sum(spalte(RE, c)));
      const bek = [b(RE[i][1 - j], `der Wert für ein ${MODULE[1 - j].e}`), b(sum(RZ[i]), `der Wert, wenn jedes Bauteil nur einmal verbaut wäre`)], tip = `Gesucht ist der Rohstoffbedarf je Modul. Geh über alle Bauteile, in denen ${ROH[i].n} steckt.`;
      [() => neu({ id: 'steckt', wer: 'funk', frage: i === 1 ? `${K} will im Notfall Module einschmelzen und das Wasser nutzen. Wie viel Eis steckt insgesamt in einem ${MODULE[j].e}?` : `${K} will ausgediente Module wiederverwerten. Wie viel ${ROH[i].n} steckt insgesamt in einem ${MODULE[j].e}?`, soll: RE[i][j], bekannt: bek, tipp: tip, weg: `Über die Bauteile: $${E(j)}$`, merke: `Ein ${MODULE[j].e} enthält ${t(RE[i][j])} ${ROH[i].n}` }),
       () => neu({ id: 'mehr', wer: 'funk', frage: `${ROH[i].n} ist in ${K} knapp. Wie viel mehr davon steckt in einem ${MODULE[g].e} als in einem ${MODULE[1 - g].e}?`, soll: RE[i][g] - RE[i][1 - g], bekannt: [b(RE[i][g], `die ganze Menge in einem ${MODULE[g].e}`), b(RE[i][1 - g], `die ganze Menge in einem ${MODULE[1 - g].e}`)], tipp: `Bestimme für beide Module den Rohstoffbedarf und geh dabei über alle Bauteile.`, weg: `${MODULE[g].e}: $${E(g)}$<br>${MODULE[1 - g].e}: $${E(1 - g)}$<br>Unterschied: $${RE[i][g]}-${RE[i][1 - g]}=${RE[i][g] - RE[i][1 - g]}$`, merke: `${ROH[i].n}: ${t(RE[i][0])} je Wohnmodul, ${t(RE[i][1])} je Labormodul` }),
       () => { const G = TEILE.map((_, k) => sum(spalte(RZ, k))); neu({ id: 'masse', wer: 'funk', frage: `Für die Landung will ${K} wissen, wie schwer ein ${MODULE[j].e} ist. Beim Bauen geht nichts verloren. Was funke ich?`, soll: w[j], bekannt: [b(w[1 - j], `das Gewicht für ein ${MODULE[1 - j].e}`), b(sum(spalte(ZE, j)), 'die Zahl der Bauteile')], tipp: 'Bestimme, wie schwer jedes Bauteil ist, und zähle dann alle Bauteile zusammen.', weg: `Träger, Zelle und Paneel wiegen ${und(G.map(t))}: $${zeile(G, spalte(ZE, j))}=${w[j]}$`, merke: `Ein ${MODULE[j].e} wiegt ${t(w[j])}` }); }][s.wahl[2]](); }

    /* 4: Bauteile für den Auftrag, drei Zahlen */
    neu({ id: 'teile', wert: GROSS, wer: 'technik', einheit: 'Stück', felder: TEILE.map(x => x.m), ausfall: s.ausfall === 'teile', frage: `Ich lege alle Bauteile für den Auftrag bereit. Wie viele Träger, Zellen und Paneele brauche ich?`, soll: teile,
      bekannt: [b(mv(ZE, tausch), 'die Bauteile, wenn man Wohn- und Labormodule vertauscht'), b(bedarf, 'die Rohstoffe in Tonnen'), b(ZE.map(sum), 'die Bauteile für je ein Modul')],
      tipp: `Gesucht ist der Bedarf an Bauteilen für den ganzen Auftrag: Bauteile je Modul mal Zahl der Module.${s.ausfall === 'teile' ? ' Folge den Pfeilen zu beiden Modulen.' : ' Welche Matrix enthält die Bauteile je Modul?'}`,
      weg: `$ZE\\cdot\\begin{pmatrix}${m[0]}\\\\${m[1]}\\end{pmatrix}=\\begin{pmatrix}${ZE.map((r, i) => `${zeile(r, m)}`).join('\\\\')}\\end{pmatrix}=\\begin{pmatrix}${teile.map(x => tz(x)).join('\\\\')}\\end{pmatrix}$`, merke: `Der Auftrag braucht ${und(teile.map(teil))}` });

    /* 5: ein Rohstoff für den ganzen Auftrag, oder was davon übrig bleibt */
    { const uebrig = [0, 1, 2].filter(i => lager[i] > bedarf[i]), rest = s.wahl[3] === 1, i = rest ? nimm(4, uebrig) : nimm(4, [0, 1, 2]), au = s.ausfall === 'bedarf', w = `Über die Bauteile: $${zeile(RZ[i], teile)}=${tz(bedarf[i])}$<br>Oder über den Bedarf je Modul: $${zeile(RE[i], m)}=${tz(bedarf[i])}$`;
      const bek = [b(sum(RE[i].map((x, j) => x * tausch[j])), 'der Wert, wenn man Wohn- und Labormodule vertauscht'), b(sum(RE[i]), 'die Menge für je ein Modul'), b(lager[i], 'der Bestand im Lager')], tip = `Gesucht ist der Rohstoffbedarf für den ganzen Auftrag. Wie viele Bauteile er braucht, weißt du schon.${au ? ` Such im Diagramm die Pfeile, die von ${ROH[i].n} ausgehen.` : ''}`;
      if (rest) neu({ id: 'rest', wert: GROSS, ausfall: au, wer: 'lager', frage: `Sobald der Auftrag fertig ist, räume ich das ${ROH[i].lager} auf. Wie viel liegt dann noch darin?`, soll: lager[i] - bedarf[i], bekannt: bek.concat(b(bedarf[i], 'der Verbrauch für den ganzen Auftrag')), tipp: tip + ' Den Rest bekommst du, wenn du ihn vom Bestand abziehst.', weg: `${w}<br>Rest: $${tz(lager[i])}-${tz(bedarf[i])}=${tz(lager[i] - bedarf[i])}$`, merke: `${ROH[i].n}: Der Auftrag braucht ${t(bedarf[i])}, ${t(lager[i] - bedarf[i])} bleiben übrig` });
      else neu({ id: 'bedarf', wert: GROSS, ausfall: au, wer: 'lager', frage: `${ROH[i].n} muss ich vor dem Bauen in einem Rutsch ${ROH[i].tun}. Wie viel brauchst du für den ganzen Auftrag?`, soll: bedarf[i], bekannt: bek, tipp: tip, weg: w, merke: `Der Auftrag braucht ${t(bedarf[i])} ${ROH[i].n}` }); }

    /* 6: ein Paket */
    { const k = nimm(5, [0, 1, 2].filter(x => ZE[x][0] && ZE[x][1])), i = k8, tv = [v0[1], v0[0]];
      [() => neu({ id: 'satzteile', wer: 'technik', einheit: TEILE[k].m, frage: `Ich staple die ${TEILE[k].m} gleich paketweise. Wie viele gehören zu einem Paket?`, soll: sum(ZE[k].map((x, j) => x * v0[j])), bekannt: [b(sum(ZE[k]), 'die Zahl für je ein Modul'), b(sum(ZE[k].map((x, j) => x * tv[j])), 'der Wert, wenn man Wohn- und Labormodule vertauscht')], tipp: `Ein Paket: ${module(v0)}. Zähle die ${TEILE[k].m} aller Module zusammen.`, weg: `$${zeile(ZE[k], v0)}=${sum(ZE[k].map((x, j) => x * v0[j]))}$`, merke: `Ein Paket enthält ${teil(sum(ZE[k].map((x, j) => x * v0[j])), k)}` }),
       () => neu({ id: 'satzroh', wer: 'lager', frage: `Ich wiege ${ROH[i].n} gleich paketweise ab. Wie viel gehört zu einem Paket?`, soll: satz0[i], bekannt: [b(sum(RE[i]), 'die Menge für je ein Modul'), b(sum(RE[i].map((x, j) => x * tv[j])), 'der Wert, wenn man Wohn- und Labormodule vertauscht')], tipp: `Gesucht ist der Rohstoffbedarf je Paket. Ein Paket: ${module(v0)}.`, weg: `Je Modul: $${zeile(RZ[i], spalte(ZE, 0))}=${RE[i][0]}$ und $${zeile(RZ[i], spalte(ZE, 1))}=${RE[i][1]}$<br>Je Paket: $${zeile(RE[i], v0)}=${satz0[i]}$`, merke: `Ein Paket braucht ${t(satz0[i])} ${ROH[i].n}` }),
       () => { const p = sum(platz.map((x, j) => x * v0[j])); neu({ id: 'satzplatz', wer: 'pilot', einheit: 'Plätze', frage: `Ich verlade nur ganze Pakete. Wie viele Stellplätze belegt eins?`, soll: p, bekannt: [b(sum(platz), 'der Platz für je ein Modul'), b(sum(platz.map((x, j) => x * tv[j])), 'der Wert, wenn man Wohn- und Labormodule vertauscht')], tipp: `Ein Paket: ${module(v0)}.`, weg: `$${zeile(platz, v0)}=${p}$`, merke: `Ein Paket belegt ${p} Stellplätze` }); }][s.wahl[4]](); }

    /* 7: wie weit reicht ein Rohstoff? */
    { const i = k7, q = Math.floor(q0[i]), N = q + 2 + Math.floor(pick[6] * 3), au = s.ausfall === 'saetze', je = `Je Modul: $${zeile(RZ[i], spalte(ZE, 0))}=${RE[i][0]}$ und $${zeile(RZ[i], spalte(ZE, 1))}=${RE[i][1]}$<br>Je Paket: $${zeile(RE[i], v0)}=${satz0[i]}$`, P = { wert: GROSS, ausfall: au, wer: 'chefin' };
      if (s.wahl[5] === 0) neu({ ...P, id: 'saetze', einheit: 'Pakete', runden: true, frage: `${i === 1 ? 'Beim Eis' : i === 0 ? 'Beim Erz' : 'Beim Silikat'} bin ich nervös. Für wie viele vollständige Pakete reicht es?`, soll: q, bekannt: [b(satz0[i], 'der Bedarf für ein Paket'), b(Math.floor(T0[i] / sum(RE[i])), 'der Wert, wenn ein Paket nur aus je einem Modul besteht')], tipp: `Bestimme zuerst, wie viel ${ROH[i].n} ein Paket braucht. Ein angefangenes Paket zählt nicht.`, weg: `${je}<br>$${tz(T0[i])}:${satz0[i]}\\approx ${tz(q0[i], 2)}$, also ${zahl(q)} vollständige Pakete`, merke: `${ROH[i].n} reicht für ${zahl(q)} Pakete (je Paket ${t(satz0[i])})` });
      else neu({ ...P, id: 'zuviel', frage: `${K2} hofft auf ${zahl(N)} Pakete. Wie viel ${ROH[i].n} würde uns dafür fehlen?`, soll: N * satz0[i] - T0[i], bekannt: [b(N * satz0[i], 'der ganze Bedarf dafür'), b(satz0[i], 'der Bedarf für ein Paket'), b(T0[i], 'der Bestand im Lager')], tipp: `Bestimme zuerst, wie viel ${ROH[i].n} ein Paket braucht, und vergleiche dann mit dem Lager.`, weg: `${je}<br>$${N}\\cdot ${satz0[i]}-${tz(T0[i])}=${tz(N * satz0[i] - T0[i])}$`, merke: `Für ${zahl(N)} Pakete fehlen ${t(N * satz0[i] - T0[i])} ${ROH[i].n} (je Paket ${t(satz0[i])})` }); }

    /* 8: nach dem Ereignis */
    { const i = k8, neuV = s.ereignis === 'verh', w = `${neuV ? 'Je Paket jetzt' : 'Je Paket'}: $${zeile(RE[i], v1)}=${satz1[i]}$<br>Für ${y} Pakete: $${y}\\cdot ${satz1[i]}=${tz(y * satz1[i])}$`, bek = neuV ? [b(y * satz0[i], 'der Verbrauch mit dem alten Mengenverhältnis'), b(T1[i] - y * satz0[i], 'der Rest mit dem alten Mengenverhältnis')] : [], tip = `Bestimme zuerst, wie viel ${ROH[i].n} ein Paket ${neuV ? 'jetzt ' : ''}braucht.`;
      if (s.wahl[6] === 0) neu({ id: 'danach', wer: 'lager', frage: `Angenommen, wir bauen ${y} Pakete. Wie viel ${ROH[i].n} ist danach noch im Lager?`, soll: T1[i] - y * satz1[i], bekannt: bek.concat(b(y * satz1[i], 'der Verbrauch, nicht der Rest')), tipp: tip, weg: `${w}<br>Rest: $${tz(T1[i])}-${tz(y * satz1[i])}=${tz(T1[i] - y * satz1[i])}$`, merke: `Nach ${y} Paketen sind noch ${t(T1[i] - y * satz1[i])} ${ROH[i].n} da (je Paket ${t(satz1[i])})` });
      else neu({ id: 'vorab', wer: 'lager', frage: `Die ersten ${y} Pakete sollen heute noch gebaut werden. Wie viel ${ROH[i].n} hole ich dafür aus dem Lager?`, soll: y * satz1[i], bekannt: bek.concat(b(T1[i] - y * satz1[i], 'der Rest im Lager')), tipp: tip, weg: w, merke: `${y} Pakete brauchen ${t(y * satz1[i])} ${ROH[i].n} (je Paket ${t(satz1[i])})` }); }
    T.slice(5).forEach(q => { q.zwei = true; }); T[7].nach = true;
    return T;
  }

  /* ---------- Entscheidung 1: Bestellung ----------
     genau die Fehlmengen: sehr gut; alles gedeckt, zusammen höchstens 10 % des Bedarfs zu viel: brauchbar; etwas fehlt oder viel zu viel: daneben */
  function werteBestellung(s, x) {
    const da = s.lager.map((l, i) => l + x[i]), mangel = s.bedarf.map((b, i) => Math.max(0, b - da[i])), zuviel = sum(x.map((v, i) => Math.max(0, v - s.fehlt[i])));
    return { x, da, mangel, zuviel, stufe: sum(mangel) ? 'daneben' : !zuviel ? 'gut' : zuviel <= spielraumBestellung(s.bedarf) ? 'brauchbar' : 'daneben', bau: baue(s.RE, da, s.m) };
  }
  function berichtBestellung(s, e) {
    const { bedarf, lager, fehlt, m, RE, st } = s, { x, mangel, bau } = e, fehlend = [0, 1, 2].filter(i => mangel[i]), viel = [0, 1, 2].filter(i => x[i] > fehlt[i]), gleich = (a, b) => a.every((v, i) => v === b[i]), noetig = sum(fehlt) > 0;
    const kopf = e.stufe === 'gut' ? (noetig ? 'Genau die richtige Bestellung.' : 'Richtig, das Lager reicht.') : fehlend.length ? 'Der Bau stockt.' : e.stufe === 'brauchbar' ? 'Alles da, aber etwas zu viel.' : 'Alles da, aber viel zu viel.';
    const rest = `Alle ${zahl(sum(m))} Module sind fertig und unterwegs nach ${st.kurz}.`;
    const satz = fehlend.length ? `Gebaut sind ${module(bau.n)}, bestellt waren ${module(m)}. Dann ${bau.eng.length > 1 ? 'gingen' : 'ging'} ${und(bau.eng.map(i => ROH[i].n))} aus. Den Rest liefert ihr nach, sobald Nachschub da ist.` : rest;
    const grund = gleich(x, bedarf) && sum(lager) ? 'Das ist der ganze Bedarf. Was schon im Lager liegt, musst du nicht noch einmal bestellen.'
      : gleich(x, mv(RE, [m[1], m[0]]).map((b, i) => Math.max(0, b - lager[i]))) && !gleich(x, fehlt) ? 'Das würde passen, wenn man Wohn- und Labormodule vertauscht.'
      : fehlend.length ? `Damit ${sum(mangel) === 1 ? 'fehlt' : 'fehlen'} noch ${und(fehlend.map(i => `${t(mangel[i])} ${ROH[i].n}`))}.${viel.length ? ` Dafür ${sum(viel.map(i => x[i] - fehlt[i])) === 1 ? 'ist' : 'sind'} ${und(viel.map(i => `${t(x[i] - fehlt[i])} ${ROH[i].n}`))} überflüssig.` : ''}`
      : viel.length ? `${und(viel.map(i => `${t(x[i] - fehlt[i])} ${ROH[i].n}`))} davon ${e.zuviel === 1 ? 'ist' : 'sind'} überflüssig.` : noetig ? 'Kein Rohstoff fehlt, nichts ist zu viel.' : 'Von jedem Rohstoff liegt genug im Lager.';
    const wahl = `Du hast ${sum(x) ? und([0, 1, 2].filter(i => x[i]).map(i => `${t(x[i])} ${ROH[i].n}`)) : 'nichts'} bestellt. ${grund}`;
    const zeilen = ROH.map((r, i) => [r.n, t(bedarf[i]), t(lager[i]), fehlt[i] ? t(fehlt[i]) : `nichts, ${t(lager[i] - bedarf[i])} übrig`, t(x[i]), mangel[i] ? 'zu wenig' : x[i] === fehlt[i] ? 'richtig' : 'zu viel', mangel[i] ? 'sschlecht' : x[i] === fehlt[i] ? 'sgut' : 'sgelb']);
    const L = sum(lager), B = sum(bedarf), rechnung = `Bedarf: $RE\\cdot\\vec m$ mit $RE=RZ\\cdot ZE$ und dem Auftrag $\\vec m$. ` + (noetig ? (L >= B ? `Zusammen liegen ${t(L)} im Lager, gebraucht werden ${t(B)}. Trotzdem fehlt etwas, denn kein Rohstoff ersetzt den anderen.` : `Verglichen wird jeder Rohstoff für sich, denn keiner ersetzt den anderen.`) : 'In jeder Zeile ist der Bestand größer als der Bedarf, also fehlt nichts.');
    return { kopf, satz, wahl, titel: 'Rohstoff für Rohstoff', spalten: ['', 'Bedarf', 'im Lager', 'fehlt', 'bestellt', ''], zeilen, rechnung };
  }

  /* ---------- Entscheidung 2: höchste Zusage ----------
     genau die größte Zahl: sehr gut; bis zu 10 % (aufgerundet) darunter: brauchbar; darüber oder weit darunter: daneben */
  function werteZusage(s, x) {
    const d = s.soll - x;
    return { x, gebaut: Math.min(x, s.soll), stufe: d === 0 ? 'gut' : d > 0 && d <= spielraumZusage(s.soll) ? 'brauchbar' : 'daneben' };
  }
  function berichtZusage(s, e) {
    const { satz0, satz1, T0, T1, q1, soll, eng, kl, leck, st, k7, q0 } = s, { x } = e, K = st.zwei.kurz, pn = n => `${zahl(n)} ${n === 1 ? 'Paket' : 'Paketen'}`, sz = n => `${zahl(n)} ${n === 1 ? 'Paket' : 'Pakete'}`, E = ROH[eng];
    const kopf = e.stufe === 'gut' ? 'Mehr geht nicht.' : x > soll ? 'Zu viel versprochen.' : e.stufe === 'brauchbar' ? 'Haltbar, aber es ging noch mehr.' : 'Haltbar, aber viel zu vorsichtig.';
    const satz = x > soll ? `Nach ${pn(soll)} ist Schluss, ${E.n} reicht nicht für das nächste. ${K} wartet vergeblich auf ${x - soll === 1 ? 'ein Paket' : sz(x - soll)}.` : x === soll ? `Alle ${sz(x)} sind auf dem Weg nach ${K}.` : `${x ? `Alle ${sz(x)} sind auf dem Weg nach ${K}` : 'Der Frachter bleibt am Boden'}. Für ${soll - x === 1 ? 'ein weiteres' : `${zahl(soll - x)} weitere`} hätte das Lager noch gereicht.`;
    const f = v => Math.floor(v), sumQ = sum(T1) / sum(satz1), alt = Math.min(...T0.map((v, i) => v / satz0[i])), altNeu = Math.min(...T1.map((v, i) => v / satz0[i]));
    const grund = e.stufe === 'gut' ? `Zuerst leer wäre das ${E.lager}, es bestimmt die Zahl.` : (x > soll ? `${sz(x)} brauchen ${t(x * satz1[eng])} ${E.n}, im Lager sind ${t(T1[eng])}.` : '')
      + (x === soll ? '' : s.ereignis === 'verh' && (x === f(alt) || x === f(altNeu)) ? ' Diese Zahl passt zum alten Mengenverhältnis.' : leck >= 0 && x === f(alt) && x > soll ? ' Vor dem Einschlag hätte das gestimmt.' : x === soll + 1 ? ' Aufrunden geht hier nicht: Das letzte Paket bliebe unfertig.' : eng !== kl && x === f(q1[kl]) ? ` Von ${ROH[kl].n} ist zwar am wenigsten da, ein Paket braucht davon aber auch weniger.` : x === f(sumQ) || x === Math.round(sumQ) ? ' Alle Rohstoffe zusammen würden reichen, aber kein Rohstoff ersetzt den anderen.' : x > soll && [0, 1, 2].some(i => i !== eng && x === f(q1[i])) ? ` So weit reicht nur ${ROH[[0, 1, 2].find(i => i !== eng && x === f(q1[i]))].n}.` : x < soll ? 'Auch der knappste Rohstoff ist noch nicht ausgereizt.' : '');
    const wahl = `Du hast ${sz(x)} zugesagt. ${grund.trim()}`;
    const zeilen = ROH.map((r, i) => [r.n, t(satz1[i]), t(T1[i]), zahl(q1[i], 2) + ' Pakete', x * satz1[i] > T1[i] ? `${t(x * satz1[i] - T1[i])} fehlen` : `${t(T1[i] - x * satz1[i])} übrig`, i === eng ? 'Engpass' : '', i === eng ? 'deine' : '']);
    const rechnung = `$${tz(T1[eng])}:${satz1[eng]}\\approx ${tz(q1[eng], 2)}$ ist der kleinste Wert, also höchstens ${sz(soll)}. ` + (eng === kl ? `Hier ist der kleinste Bestand auch der Engpass. Das ist nicht immer so, es zählt Bestand durch Bedarf.` : `Von ${ROH[kl].n} ist am wenigsten da, trotzdem ist zuerst das ${E.lager} leer. Es zählt Bestand durch Bedarf.`)
      + (s.ereignis === 'harmlos' ? ` Der Einschlag im ${ROH[leck].lager} ändert daran nichts.` : '');
    return { kopf, satz, wahl, titel: `Ein Paket: ${module(s.v1)}`, spalten: ['', 'je Paket', 'im Lager', 'reicht für', `bei ${pn(x)}`, ''], zeilen, rechnung };
  }

  const alleLagen = () => LAGEN.flatMap(l => EREIGNISSE.flatMap(e => ENGPASS.map(g => ({ lage: l, ereignis: e, engpass: g }))));
  /* die nächste Partie nimmt nie denselben Fall wie die letzte. „anders“ kommt doppelt so oft vor wie „klein“: Wer nur auf den kleinsten Bestand schaut, liegt meist falsch. */
  function partie(station, seed, wunsch = {}, letzte = '') {
    const L = alleLagen().filter(v => Object.keys(wunsch).every(k => !wunsch[k] || v[k] === wunsch[k])), M = L.filter(v => Object.values(v).join() !== letzte), v = zufall(seed ^ 0x5bd1e995).einer((M.length ? M : L).flatMap(f => f.engpass === 'anders' ? [f, f] : [f]));
    return ziehe(station, v.lage, v.ereignis, v.engpass, seed);
  }

  return { NB, zufall, zahl, tz, t, und, parse, rechne, START, KLEIN, GROSS, STUFEN, ROH, TEILE, MODULE, STATIONEN, LEUTE, punkteFrage, stimmt, rueckmeldung, sum, mv, mal, produkt, baue, module, mod, teil, alleLagen, ziehe, partie, fragen, werteBestellung, berichtBestellung, werteZusage, berichtZusage };
})();
if (typeof module !== 'undefined') module.exports = Funksprueche;
