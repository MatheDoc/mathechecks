'use strict';
/* Das Kleingedruckte, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, ../../bude-gemeinsam/binomial.js und testen.js. 1. Zahlen ziehen, 2. Fragen, 3. Entscheidungen und Berichte */
const Kleingedruckt = (() => {
  const { NB, zufall, reihe, zahl, tz, und, ganz, KLEIN, GROSS } = Kern, { pct } = Binomial, { still, weiter, trifft, richtung, regel, regelDativ, TeX, proz, pz } = Testen;
  const LEUTE = { versicherung: 'Versicherer', direktorin: 'Casinodirektorin', sicherheit: 'Sicherheitschef', croupier: 'Croupier', technik: 'Technikerin', gast: 'Stammgast' };
  /* seite: Gezinkte Räder treffen zu oft (rechtsseitig) oder zu selten (linksseitig); drehs: Der Probelauf wird für Entscheidung 2 kürzer oder länger */
  const FAELLE = { seite: ['oft', 'selten'], drehs: ['kurz', 'lang'] };

  /* ---------- 1. Zahlen ziehen ---------- */
  /* oft, selten: gezinkte Trefferchance in Prozent. fein: Schrittweite der Trefferchance im Protokoll (letzte Frage) in Prozent; links ist zwischen 0 und 5 oder 10 % wenig Platz, dort Zehntel. */
  const ZAHLEN = {
    comet: { oft: reihe(9, 14), selten: [0.5, 1, 1.5, 2], fein: { oft: 1, selten: 0.1 } },
    mustang: { oft: reihe(15, 22), selten: [2, 2.5, 3, 3.5, 4, 4.5, 5], fein: { oft: 1, selten: 0.1 } },
    queen: { oft: reihe(32, 45), selten: reihe(10, 18), fein: { oft: 1, selten: 1 } },
  }, RAEDER = Testen.RAEDER.map(m => ({ ...m, ...ZAHLEN[m.key] }));
  const NIVEAUS = [0.01, 0.05, 0.1], UEBERSEHEN = [0.02, 0.05, 0.1, 0.2], SERIE = 10, ZEHNTEL = 0.1, MEHR = 30, MAXN = 1000, PROBE = 30, JE = 40;   /* MEHR: so viele Drehs zu viel sind noch brauchbar; PROBE: Räder je Sorte im Lauf; JE: Räder je Stärke im zweiten Lauf */
  const nur = x => Math.round(1000 * x) / 1000;   /* Trefferchancen haben höchstens drei Nachkommastellen */
  const speicher = new Map(), vert = (n, p) => { const k = n + '/' + p; if (!speicher.has(k)) { if (speicher.size > 3000) speicher.clear(); speicher.set(k, Binomial.verteilung(n, p)); } return speicher.get(k); };
  /* Bei n Drehs die Grenze, die §1 gerade noch erlaubt, und beide Fehler dazu. offen: So wenige Drehs, dass es gar keine erlaubte Grenze gibt */
  function lage(s, n, p = s.p1) { const v0 = vert(n, s.p0), k = Testen.grenzeEhrlich(v0, s.level, s.re); return { n, k, alpha: still(v0, k, s.re), beta: weiter(vert(n, p), k, s.re), offen: k < 0 || k > n }; }
  const reicht = (s, n) => lage(s, n).beta <= s.max2;

  function ziehe(key, seite, drehs, seed) {
    const m = RAEDER.find(p => p.key === key), re = seite === 'oft', d = richtung(re), z = zufall(seed), p0 = 1 / m.q, st = ZEHNTEL, sf = m.fein[seite], fern = (x, y, a) => Math.abs(x - y) >= a;
    for (let i = 0; i < 40000; i++) {
      const level = z.einer(NIVEAUS), max2 = z.einer(UEBERSEHEN), p1 = nur(z.einer(m[seite]) / 100); if (level === max2) continue;
      const g = { re, p0, p1, level, max2 };
      /* n1: kleinste Zahl in Zehnerschritten, mit der beide Vorgaben zugleich einzuhalten sind */
      let n1 = SERIE; while (n1 <= 400 && !reicht(g, n1)) n1 += SERIE; if (n1 < 60 || n1 > 400) continue;
      /* na: Angebot des Versicherers, mal zu knapp, mal großzügiger als nötig */
      const knapp = z.r() < 0.5, na = n1 + (knapp ? -1 : 1) * SERIE * z.aus(3, Math.max(4, Math.round(n1 * (knapp ? 0.05 : 0.07)))); if (na < 30 || reicht(g, na) === knapp) continue;
      const n2 = SERIE * Math.round(n1 * (drehs === 'kurz' ? z.aus(50, 78) : z.aus(135, 200)) / 100 / SERIE); if (n2 < 40 || n2 === na || Math.abs(n2 - n1) < 20) continue;
      /* Rund um die Lösung und das Angebot liegt keine Wahrscheinlichkeit so knapp an der Vorgabe, dass vier Nachkommastellen in die Irre führen */
      const sauber = n => { const v = vert(n, p0), k = lage(g, n).k; return fern(still(v, k, re), level, 0.0001) && fern(still(v, k - d, re), level, 0.0001) && fern(lage(g, n).beta, max2, 0.0001); };
      if (!reihe(Math.max(30, Math.min(na, n1 - 60)), Math.max(na, n1 + 50), SERIE).every(sauber) || !fern(lage(g, n1).beta, max2, 0.0005) || !fern(lage(g, n1 - SERIE).beta, max2, 0.0005)) continue;
      const a = lage(g, na), b = lage(g, n1), { k: k2, alpha: a2 } = lage(g, n2), v2 = vert(n2, p0); if (Math.min(a.k, b.k, k2) < 2 || a.beta < 0.015 || a.beta > 0.75) continue;
      if (!fern(a2, level, 0.0002) || !fern(still(v2, k2 - d, re), level, 0.0002)) continue;
      /* pg: schwächste Trefferchance auf der gezinkten Seite, bei der höchstens max2 durchrutschen, in Zehntelprozent */
      const raster = j => nur((100 * p0 + d * j * st) / 100), beta2 = p => weiter(vert(n2, p), k2, re); let j = 1; while (raster(j) > 0 && raster(j) < 0.9 && beta2(raster(j)) > max2) j++; const pg = raster(j);
      if (j < 5 || pg < 0.002 || pg > 0.8 || pg === p1 || !fern(beta2(pg), max2, 0.0003) || !fern(beta2(raster(j - 1)), max2, 0.0003)) continue;
      /* Wer beide Vorgaben vertauscht oder in Entscheidung 2 die letzte verbotene Grenze nimmt, soll dafür keine Punkte bekommen */
      const tausch = (n, p) => weiter(vert(n, p), Testen.grenzeEhrlich(vert(n, p0), max2, re), re) <= level, stark = f => { let i = 1; while (raster(i) > 0 && raster(i) < 0.9 && !f(raster(i))) i++; return i; }; let nt = SERIE; while (nt <= n1 + MEHR && !tausch(nt, p1)) nt += SERIE;
      if (nt === n1) continue; const jt = stark(p => tausch(n2, p)); if (jt === j) continue;
      if (stark(p => weiter(vert(n2, p), k2 - d, re) <= max2) === j) continue;
      /* ps: Magnet, der als erster gefunden wird, schwächer als p1 */
      const mitte = reihe(1, 400).map(raster).filter(p => p > 0 && (p1 - p) * d > 0.2 * Math.abs(p1 - p0) && (p - p0) * d > 0.3 * Math.abs(p1 - p0) && p !== pg); if (!mitte.length) continue; const ps = z.einer(mitte);
      /* Alte Grenze bei neuer Drehzahl: Entweder stehen viel zu viele ehrliche still, oder es rutschen zu viele durch */
      const streng = re === (drehs === 'lang'), alt = streng ? still(v2, b.k, re) : weiter(vert(n2, p1), b.k, re); if (alt < Math.max(0.03, 1.5 * (streng ? level : max2)) || alt > 0.96) continue;
      const t = protokoll(z, m, g, sf); if (!t || t.p === pg || t.p === p1 || t.n === n1 || t.n === n2) continue;
      const s = { rad: m, seite, drehs, seed, re, d, p0, p1, st, sf, level, max2, n1, k1: b.k, na, ka: a.k, a0: a.alpha, ba: a.beta, knapp, n2, k2, a2, pg, ps, streng, alt, t, tafel: angebote(z, level, max2),
        saal: z.aus(20, 60, 5), preis: z.einer([0.5, 1.5, 2, 2.5, 3]), w: z.aus(3, 6), viele: level < 0.03 ? z.aus(10, 30, 5) : z.aus(4, 8), wahl: [z.aus(0, 2), 0, z.aus(0, 1)] };
      s.wahl[1] = s.wahl[0] === 1 ? 1 + z.aus(0, 1) : s.wahl[0] === 2 ? z.aus(0, 1) : z.einer([0, 2]);   /* nach dem Ereignis eine andere Art Frage als davor */
      /* kein typischer Fehler darf zufällig die richtige Zahl treffen */
      if (!fragen(s).some(f => f.bekannt.some(x => Kern.stimmt(f, x.wert)))) return s;
    }
    throw new Error('Kein Zahlensatz: ' + [key, seite, drehs, seed]);
  }
  /* Protokoll aus einem anderen Casino mit einer unleserlichen Stelle: die gezinkte Trefferchance p (was: 'chance') oder die Zahl der Drehs n ('drehs').
     Angegeben ist die Wahrscheinlichkeit P auf zwei Nachkommastellen in Prozent; die Nachbarwerte liegen deutlich daneben. */
  function protokoll(z, m, { re, p0 }, st) {
    const raster = j => nur((100 * p0 + richtung(re) * j * st) / 100);
    for (let i = 0; i < 60; i++) {
      const was = z.einer(['chance', 'drehs']), P2 = P => Math.round(1e4 * P) / 1e4;
      if (was === 'chance') {
        const n = z.aus(80, 300, 10), p = raster(z.aus(3, st < 1 ? 45 : 18)); if (!(p > 0.002 && p < 0.7)) continue; const v = vert(n, p), k = Math.round((n * p0 + n * p) / 2), P = weiter(v, k, re);
        if (k < 2 || P < 0.03 || P > 0.4 || [st, -st].some(x => Math.abs(weiter(vert(n, nur(p + x / 100)), k, re) - P) < 0.0012)) continue; return { was, n, k, p, P: P2(P) };
      }
      const n = z.aus(60, 300); if (n % 10 === 0) continue; const k = Math.round(n * p0 + (re ? 1 : -1) * z.aus(9, 20) / 10 * Math.sqrt(n * p0 * (1 - p0))), P = still(vert(n, p0), k, re);
      if (k < 2 || P < 0.015 || P > 0.25 || [1, -1].some(x => Math.abs(still(vert(n + x, p0), k, re) - P) < 0.0008)) continue; return { was, n, k, p: p0, P: P2(P) };
    }
    return null;
  }
  /* Sechs Angebote anderer Prüffirmen, beide Fehler in Prozent: zwei oder drei halten beide Vorgaben ein, eines davon trifft eine Vorgabe genau; eines passt nur, wenn man beide vertauscht */
  function angebote(z, level, max2) {
    const L = 100 * level, M = 100 * max2, x = (a, b) => Math.round(z.aus(Math.round(10 * a), Math.round(10 * b))) / 10, gut = () => [x(.3 * L, .9 * L), x(.3 * M, .9 * M)];
    const T = [z.r() < .5 ? [L, x(.4 * M, .9 * M)] : [x(.3 * L, .9 * L), M], gut(), L < M ? [x(L + .3 * (M - L), M - .1), x(.3 * L, .9 * L)] : [x(.3 * M, .9 * M), x(M + .3 * (L - M), L - .1)], [x(1.1 * L, 1.8 * L), x(.3 * M, .8 * M)], [x(.3 * L, .8 * L), x(1.1 * M, 1.8 * M)], z.r() < .5 ? gut() : [x(1.2 * L, 2 * L), x(1.2 * M, 2 * M)]];
    for (let j = 5; j > 0; j--) { const l = z.aus(0, j); [T[j], T[l]] = [T[l], T[j]]; } return T.map(([a, b]) => [Math.max(.1, a), Math.max(.1, b)]);
  }
  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.seite, f.drehs, seed); }
  /* Was wirklich passiert: Jeder Dreh jedes Rades wird einzeln ausgelost, nichts wird geschönt. Je Rad der Stand nach jedem Dreh. */
  function raeder(seed, anz, n, p) { const z = zufall(seed ^ 0x2545f491); return Array.from({ length: anz }, () => { const L = new Uint16Array(n + 1); for (let i = 1; i <= n; i++) L[i] = L[i - 1] + (z.r() < p); return L; }); }
  /* Stärken für den zweiten Lauf: ehrlich und acht Magnete, gleichmäßig bis etwas über die gesuchte und die eingetragene Trefferchance hinaus */
  function staerken(s, p) {
    const u = s.st / 100, weit = Math.max(Math.abs(s.pg - s.p0) * 1.4, Math.min(Math.abs(p - s.p0) * 1.1, Math.abs(s.pg - s.p0) * 2.2)), h = Math.max(1, Math.ceil(weit / u / 8 - 1e-9)), alle = reihe(0, 8).map(i => nur(s.p0 + s.d * i * h * u));
    const T = alle.filter(q => q > 0 && q < 1); return (T[T.length - 1] - s.pg) * s.d < 0 ? [...T, s.pg] : T;
  }

  /* ---------- 2. Fragen ---------- */
  const GANZ = 'Ganze Zahl.', RUND = 'Auf ganze Prozent gerundet genügt.';
  const geld = x => zahl(x, ganz(x) ? 0 : 2), kurz = x => zahl(x, ganz(x) ? 0 : ganz(10 * x) ? 1 : 2), p0T = s => `\\frac{1}{${s.rad.q}}`;
  /* „ab 23“ und „bis 9“ für Tabellen */
  const abbis = (k, re) => `${re ? 'ab' : 'bis'} ${k}`;
  function fragen(s) {
    const { rad: m, re, d, p0, p1, level, max2, na, ka, a0, ba, n1, k1, n2, k2, ps, streng, alt, t, tafel, saal, preis, w, viele, wahl } = s, F = [], P0 = p0T(s), P1 = tz(p1), PS = tz(ps), W = (P, name) => [100 * P, 'die Wahrscheinlichkeit für ' + name], art = re ? 'mehr' : 'weniger';
    const neu = o => F.push({ wert: KLEIN, einheit: '%', tol: 0.6, hinweis: RUND, ...o, bekannt: (o.bekannt || []).map(([wert, name]) => ({ wert, name })) }), dezimal = 'Eine Kommazahl ist erlaubt.';
    const kosten = (n, zwei) => ({ zwei, einheit: 'Dollar', tol: 0.01, hinweis: '', weg: `$${saal}\\cdot ${n}\\cdot ${tz(preis)}=${tz(saal * n * preis)}$` });
    [() => neu({ ...kosten(na), id: 'kosten', wer: 'direktorin', frage: `Das Angebot sieht ${na} Probedrehs je Rad vor. Jeder Probedreh kostet mich ${geld(preis)} Dollar. Was kostet ein Probelauf für alle ${saal} Räder im Saal?`, soll: saal * na * preis, bekannt: [[na * preis, 'der Preis für ein einziges Rad'], [saal * na, 'die Zahl aller Drehs'], [saal * preis, 'der Preis für einen Dreh an jedem Rad']],
        tipp: 'Zahl der Räder mal Zahl der Drehs mal Preis je Dreh.', merke: `${zahl(na)} Drehs je Rad kosten ${geld(saal * na * preis)} Dollar` }),
     () => neu({ id: 'mittel', einheit: 'Treffer', tol: 0.01, hinweis: dezimal, wer: 'technik', frage: `Mit dem Magneten trifft ein Rad mit einer Wahrscheinlichkeit von ${proz(p1)}. Wie viele Treffer zeigt es bei den angebotenen ${na} Probedrehs im Schnitt?`, soll: na * p1, bekannt: [[na * p0, 'der Durchschnitt eines ehrlichen Rads'], [na * (1 - p1), 'die durchschnittliche Zahl der Drehs ohne Treffer']],
        tipp: 'Sie fragt nach dem Erwartungswert: Zahl der Drehs mal Trefferwahrscheinlichkeit.', weg: `Für ein gezinktes Rad gilt $\\mu=${na}\\cdot ${P1}=${tz(na * p1)}$.`, merke: `${na} Drehs: gezinkt im Schnitt ${kurz(na * p1)} Treffer` }),
     () => neu({ id: 'abstand', einheit: 'Treffer', tol: 0.01, hinweis: dezimal, wer: 'croupier', frage: `Bei ${na} Probedrehs: Wie viele Treffer zeigt ein gezinktes Rad im Schnitt ${art} als ein ehrliches?`, soll: na * Math.abs(p1 - p0), bekannt: [[na * p1, 'der Durchschnitt eines gezinkten Rads'], [na * p0, 'der Durchschnitt eines ehrlichen Rads']],
        tipp: 'Berechne für beide Räder den Erwartungswert der Trefferzahl und vergleiche.', weg: `Ehrlich: $${na}\\cdot ${P0}=${tz(na * p0)}$, gezinkt: $${na}\\cdot ${P1}=${tz(na * p1)}$. Der Unterschied beträgt $${tz(na * Math.abs(p1 - p0))}$.`, merke: `${na} Drehs: gezinkt im Schnitt ${kurz(na * Math.abs(p1 - p0))} Treffer ${art}` })][wahl[0]]();

    const passt = tafel.map(([a, b], i) => a <= 100 * level && b <= 100 * max2 ? i + 1 : 0).filter(Boolean);
    neu({ id: 'tafel', antippen: true, dinge: ['Firma', 'Firmen'], hinweis: '', einheit: '', tol: 0, wer: 'direktorin', frage: 'Links liegen sechs Angebote von Prüffirmen. Welche Firmen halten beide Paragrafen der Versicherung ein?', soll: passt,
      tipp: '§1 begrenzt die Wahrscheinlichkeit für den Fehler 1. Art, §2 die für den Fehler 2. Art. „Höchstens“ schließt den genannten Wert ein.', weg: `Ehrlich steht still: höchstens ${proz(level)}. Gezinkt läuft weiter: höchstens ${proz(max2)}. Beides erfüllen nur die Firmen ${und(passt)}.`, merke: `${['', '', 'Zwei', 'Drei'][passt.length]} von sechs Prüffirmen passen` });

    const Ta = TeX.still(ka, re), va = vert(na, p0), vb = vert(na, p1), kx = Testen.grenzeEhrlich(va, max2, re);
    neu({ id: 'grenze', wert: GROSS, einheit: 'Treffer', tol: 0, hinweis: 'Schon bei genau dieser Zahl steht das Rad still.', wer: 'sicherheit', frage: `Ich will möglichst viele gezinkte Räder erwischen, aber §1 einhalten. Bei welcher Trefferzahl liegt die Grenze, wenn jedes Rad ${na}-mal dreht?`, soll: ka,
      bekannt: [[ka - d, 'eine Grenze, die §1 knapp verletzt'], ...(kx === ka || kx === ka - d ? [] : [[kx, 'die Grenze, die zu der Wahrscheinlichkeit aus §2 gehört']])],
      tipp: `Gesucht ist der größte Ablehnungsbereich, bei dem die Wahrscheinlichkeit für den Fehler 1. Art höchstens ${proz(level)} beträgt. Rechne mit $p_0=${P0}$ und probiere Grenzen aus.`,
      weg: `Für ein ehrliches Rad gilt mit $n=${na}$: $${TeX.still(ka - d, re)}\\approx ${tz(still(va, ka - d, re), 4)}$ ist zu viel, $${Ta}\\approx ${tz(a0, 4)}$ genügt.`, merke: `${na} Drehs: still bei ${regelDativ(ka, re)}` });

    neu({ id: 'luecke', wert: GROSS, wer: 'versicherung', frage: `Gut, ${na} Drehs und still bei ${regelDativ(ka, re)}. Mit welcher Wahrscheinlichkeit rutscht ein gezinktes Rad dann durch den Probelauf?`, soll: 100 * ba,
      bekannt: [W(1 - ba, 'den Fall, dass es auffliegt'), W(a0, 'den Fall, dass ein ehrliches Rad stillsteht'), W(1 - a0, 'ein ehrliches Rad, das weiterläuft'), W(weiter(vb, ka + d, re), 'eine Grenze, die einen Treffer daneben liegt'), W(weiter(vb, ka - d, re), 'eine Grenze, die einen Treffer daneben liegt')],
      tipp: `Gesucht ist die Wahrscheinlichkeit für den Fehler 2. Art: Das Rad ist gezinkt, das Ergebnis liegt aber im Annahmebereich. Rechne mit $p_1=${P1}$.`, weg: `Für ein gezinktes Rad gilt $${TeX.weiter(ka, re)}\\approx ${pz(ba)}$ mit $n=${na}$ und $p_1=${P1}$.`, merke: `${na} Drehs: ${pct(ba)} rutschen durch` });

    /* ab hier neue Magnete und neue Drehzahl */
    [() => neu({ id: 'mittel2', zwei: true, einheit: 'Treffer', tol: 0.01, hinweis: dezimal, wer: 'technik', frage: `Das Rad mit dem ersten neuen Magneten steht auf meinem Prüfstand. Wie viele Treffer zeigt es bei ${n2} Drehs im Schnitt?`, soll: n2 * ps, bekannt: [[n2 * p0, 'der Durchschnitt eines ehrlichen Rads'], [n2 * p1, 'der Durchschnitt mit dem alten Magneten'], [n1 * ps, 'der Durchschnitt bei der alten Zahl an Drehs']],
        tipp: 'Sie fragt nach dem Erwartungswert mit der neuen Trefferwahrscheinlichkeit und der neuen Zahl an Drehs.', weg: `Für dieses Rad gilt $\\mu=${n2}\\cdot ${PS}=${tz(n2 * ps)}$.`, merke: `Neuer Magnet: im Schnitt ${kurz(n2 * ps)} Treffer` }),
     () => neu({ ...kosten(n2, true), id: 'kosten2', wer: 'direktorin', frage: `Jeder Probedreh kostet ${geld(preis)} Dollar. Was kostet der neue Probelauf mit ${n2} Drehs je Rad für alle ${saal} Räder im Saal?`, soll: saal * n2 * preis, bekannt: [[n2 * preis, 'der Preis für ein einziges Rad'], [saal * n2, 'die Zahl aller Drehs'], [saal * n1 * preis, 'der Preis für die alte Zahl an Drehs']],
        tipp: 'Zahl der Räder mal Zahl der Drehs mal Preis je Dreh.', merke: `${zahl(n2)} Drehs je Rad kosten ${geld(saal * n2 * preis)} Dollar` }),
     () => neu({ id: 'abstand2', zwei: true, einheit: 'Treffer', tol: 0.01, hinweis: dezimal, wer: 'croupier', frage: `Wie viele Treffer zeigt das Rad mit dem neuen Magneten bei ${n2} Drehs im Schnitt ${art} als ein ehrliches?`, soll: n2 * Math.abs(ps - p0), bekannt: [[n2 * ps, 'der Durchschnitt mit dem neuen Magneten'], [n2 * p0, 'der Durchschnitt eines ehrlichen Rads'], [n2 * Math.abs(p1 - p0), 'der Unterschied mit dem alten Magneten'], [n1 * Math.abs(ps - p0), 'der Unterschied bei der alten Zahl an Drehs']],
        tipp: 'Vergleiche die beiden Erwartungswerte bei der neuen Zahl an Drehs.', weg: `Ehrlich: $${n2}\\cdot ${P0}=${tz(n2 * p0)}$, gezinkt: $${n2}\\cdot ${PS}=${tz(n2 * ps)}$. Der Unterschied beträgt $${tz(n2 * Math.abs(ps - p0))}$.`, merke: `Neuer Magnet: im Schnitt ${kurz(n2 * Math.abs(ps - p0))} Treffer ${art}` })][wahl[1]]();

    const ve = vert(n2, p0), vg = vert(n2, p1);
    if (streng) neu({ id: 'altstill', zwei: true, alteGrenze: true, wer: 'croupier', frage: `Bleibt es auch bei ${n2} Drehs dabei, dass ein Rad bei ${regelDativ(k1, re)} stillsteht? Dann sorge ich mich um mein ehrliches Rad. Mit welcher Wahrscheinlichkeit legt ihr es still?`, soll: 100 * alt,
      bekannt: [W(1 - alt, 'den Fall, dass es weiterläuft'), W(still(vert(n1, p0), k1, re), 'die alte Zahl an Drehs'), W(still(vg, k1, re), 'ein gezinktes Rad mit dem alten Magneten'), W(ve.genau(k1), `genau ${k1} Treffer`), W(still(ve, k1 + d, re), regel(k1 + d, re))],
      tipp: `Gesucht ist die Wahrscheinlichkeit für den Fehler 1. Art bei der neuen Zahl an Drehs. Rechne mit $p_0=${P0}$.`, weg: `Für ein ehrliches Rad gilt $${TeX.still(k1, re)}\\approx ${pz(alt)}$ mit $n=${n2}$ und $p_0=${P0}$. Erlaubt sind höchstens ${proz(level)}: Die Grenze passt nur zu ihrer Zahl an Drehs.`, merke: `Alte Grenze bei ${n2} Drehs: ${pct(alt)} ehrliche still` });
    else neu({ id: 'altdurch', zwei: true, alteGrenze: true, wer: 'sicherheit', frage: `Ich würde auch bei ${n2} Drehs dabei bleiben, dass ein Rad bei ${regelDativ(k1, re)} stillsteht. Mit welcher Wahrscheinlichkeit rutscht dann sogar ein Rad mit dem alten, starken Magneten durch?`, soll: 100 * alt,
      bekannt: [W(1 - alt, 'den Fall, dass es auffliegt'), W(weiter(vert(n1, p1), k1, re), 'die alte Zahl an Drehs'), W(weiter(ve, k1, re), 'ein ehrliches Rad'), W(weiter(vert(n2, ps), k1, re), 'ein Rad mit dem neuen Magneten'), W(weiter(vg, k1 - d, re), 'eine Grenze, die einen Treffer daneben liegt')],
      tipp: `Gesucht ist die Wahrscheinlichkeit für den Fehler 2. Art bei der neuen Zahl an Drehs. Rechne mit $p_1=${P1}$.`, weg: `Für ein gezinktes Rad gilt $${TeX.weiter(k1, re)}\\approx ${pz(alt)}$ mit $n=${n2}$ und $p_1=${P1}$. Erlaubt waren höchstens ${proz(max2)}: Die Grenze passt nur zu ihrer Zahl an Drehs.`, merke: `Alte Grenze bei ${n2} Drehs: ${pct(alt)} rutschen durch` });

    const alle = (P, a) => 1 - (1 - P) ** a, mehrere = (P, a, einmal, nie, jedes) => ({ einheit: '%', soll: 100 * alle(P, a), bekannt: [[100 * (1 - P) ** a, nie], [100 * P * a, `das ${zahl(a)}-Fache der Wahrscheinlichkeit für ein Rad`], [100 * P, einmal], [100 * P ** a, jedes]], weg: `$1-(1-${tz(P)})^{${a}}\\approx ${pz(alle(P, a))}$` });
    [() => neu({ ...mehrere(max2, w, 'die Wahrscheinlichkeit für ein einziges Rad', 'die Wahrscheinlichkeit, dass keines durchrutscht', 'die Wahrscheinlichkeit, dass alle durchrutschen'), id: 'bande', zwei: true, wer: 'gast', frage: `Angenommen, die Fälscher schicken ${w} Räder in den Probelauf, und jedes rutscht mit einer Wahrscheinlichkeit von genau ${proz(max2)} durch. Mit welcher Wahrscheinlichkeit schafft es mindestens eines?`,
        tipp: 'Rechne mit dem Gegenereignis: Alle Räder fliegen auf.', merke: `${w} gezinkte, mindestens eines durch: ${pct(alle(max2, w))}` }),
     () => neu({ ...mehrere(level, viele, 'die Wahrscheinlichkeit für ein einziges Rad', 'die Wahrscheinlichkeit, dass alle weiterlaufen', 'die Wahrscheinlichkeit, dass alle stillstehen'), id: 'schicht', zwei: true, wer: 'croupier', frage: `Meine Schicht betreut ${viele} Räder, alle ehrlich. Jedes steht nach dem Probelauf mit einer Wahrscheinlichkeit von genau ${proz(level)} still. Mit welcher Wahrscheinlichkeit trifft es mindestens eines?`,
        tipp: 'Rechne mit dem Gegenereignis: Alle Räder laufen weiter.', merke: `${viele} ehrliche, mindestens eines still: ${pct(alle(level, viele))}` })][wahl[2]]();

    if (t.was === 'chance') { const b = p => weiter(vert(t.n, p), t.k, re), p = t.p, u = d * s.sf / 100, A = nur(p - u), B = nur(p + u);
      neu({ id: 'fleckchance', zwei: true, protokoll: true, wert: GROSS, tol: s.sf < 1 ? 0.001 : 0, hinweis: s.sf < 1 ? 'Auf Zehntelprozent genau.' : 'Ganze Prozent.', wer: 'technik', frage: 'Links liegt ein Protokoll vom Casino Mirador, über der Trefferchance ist ein Kaffeefleck. Welche Trefferchance hatte das gezinkte Rad?', soll: nur(100 * p), bekannt: [[100 * p0, 'die Trefferchance eines ehrlichen Rads'], [100 * t.k / t.n, 'der Anteil der Treffer genau an der Grenze'], [100 * t.P, 'die Wahrscheinlichkeit, dass das Rad durchrutscht']],
        tipp: `Gegeben ist die Wahrscheinlichkeit für den Fehler 2. Art. Schreibe sie als Wahrscheinlichkeit des Annahmebereichs und probiere Werte für $p_1$ aus.`, weg: `Es muss $${TeX.weiter(t.k, re)}\\approx ${tz(t.P, 4)}$ gelten, mit $n=${t.n}$. Probieren: $p_1=${tz(A)}$ ergibt $${tz(b(A), 4)}$, $p_1=${tz(p)}$ ergibt $${tz(b(p), 4)}$, $p_1=${tz(B)}$ ergibt $${tz(b(B), 4)}$.`, merke: `Mirador: gezinkt mit ${proz(p)}` }); }
    else { const a = n => still(vert(n, p0), t.k, re), n = t.n;
      neu({ id: 'fleckdrehs', zwei: true, protokoll: true, wert: GROSS, einheit: 'Drehs', tol: 0, hinweis: GANZ, wer: 'technik', frage: 'Links liegt ein Protokoll vom Casino Mirador, über der Zahl der Drehs ist ein Kaffeefleck. Wie oft wurde jedes Rad gedreht?', soll: n, bekannt: [[t.k * m.q, 'die Zahl der Drehs, bei der ein ehrliches Rad die Grenze im Schnitt genau erreicht'], [t.k, 'die Grenze, ab der ein Rad stillsteht']],
        tipp: 'Gegeben ist die Wahrscheinlichkeit für den Fehler 1. Art. Schreibe sie als Wahrscheinlichkeit des Ablehnungsbereichs und probiere Werte für $n$ aus.', weg: `Es muss $${TeX.still(t.k, re)}\\approx ${tz(t.P, 4)}$ gelten, mit $p_0=${P0}$. Probieren: $n=${n - 1}$ ergibt $${tz(a(n - 1), 4)}$, $n=${n}$ ergibt $${tz(a(n), 4)}$, $n=${n + 1}$ ergibt $${tz(a(n + 1), 4)}$.`, merke: `Mirador: ${n} Drehs je Rad` }); }
    return F;
  }
  const proz2 = P => zahl(100 * P, 2) + NB + '%';
  const rueckmeldung = (f, w) => Kern.rueckmeldung(f, w, { schreibe: (x, q) => zahl(x, ganz(Math.abs(x)) ? 0 : ganz(Math.abs(10 * x)) ? 1 : 2) + NB + q.einheit, nah: (q, x) => q.einheit !== '%' ? 0.011 : ganz(x) && !q.protokoll ? 0.5 : 0.1,
    knapp: (q, x) => q.id === 'grenze' && Math.abs(x - q.soll) <= 3 || q.id === 'fleckdrehs' && Math.abs(x - q.soll) <= 5 || q.id === 'fleckchance' && Math.abs(x - q.soll) <= (q.tol ? 0.31 : 1) ? 'Das ist knapp daneben. Rechne die Werte direkt daneben nach.' : q.einheit === '%' && !q.protokoll && Math.abs(x - q.soll) <= 1.5 ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : '' });

  /* ---------- 3. Entscheidungen ----------
     Sehr gut ist genau die gesuchte Zahl. Brauchbar: Beide Vorgaben halten, aber es kostet etwas mehr (bis 30 Drehs) oder es wird etwas weniger zugesagt als möglich. Eine größere Zahl an Drehs, bei der die Vorgaben wieder verletzt sind, ist daneben. */
  const werte1 = (s, n) => { const l = lage(s, n), genug = l.beta <= s.max2; return { ...l, genug, stufe: n === s.n1 ? 'gut' : genug && n > s.n1 && n <= s.n1 + MEHR ? 'brauchbar' : 'daneben' }; };
  const nachsicht = s => s.sf < 1 ? 3 : 10;   /* Zehntelprozent, die eine Zusage zu vorsichtig sein darf: Wer in die sichere Richtung auf ganze Prozent rundet, bekommt die halbe Punktzahl; links ist dafür kein Platz */
  const werte2 = (s, x) => { const p = nur(x / 100), l = lage(s, s.n2, p), genug = l.beta <= s.max2, mehr = Math.round((p - s.pg) * s.d * 100 / s.st); return { ...l, p, genug, mehr, stufe: mehr === 0 ? 'gut' : genug && mehr > 0 && mehr <= nachsicht(s) ? 'brauchbar' : 'daneben' }; };

  const anzahl = k => k === 0 ? 'keines' : k === 1 ? 'eines' : zahl(k), stehen = k => k < 2 ? 'steht' : 'stehen', laufen = k => k < 2 ? 'läuft' : 'laufen', schnitt = x => x < 0.05 ? 'fast keines' : zahl(x, 1);
  const grenzeText = (s, l) => l.offen ? 'keine' : abbis(l.k, s.re), ohne = 'Bei so wenigen Drehs verletzt jede Grenze §1, also stünde nie ein Rad still.';
  /* h: ehrliche Räder, die stillstehen; g: gezinkte, die weiterlaufen */
  function bericht1(s, e, h, g) {
    const { re, n1, level, max2, p1 } = s, M = proz(max2), vor = lage(s, n1 - SERIE), da = lage(s, n1), nach = lage(s, n1 + SERIE), springt = nach.beta > max2, wieder = !e.genug && e.n > n1;
    const kopf = e.stufe === 'gut' ? 'Genau so viele wie nötig.' : e.stufe === 'brauchbar' ? 'Der Vertrag gilt, aber es ginge kürzer.' : e.genug ? 'Der Vertrag gilt, aber viel zu viele Drehs.' : wieder ? 'Mehr Drehs, und trotzdem reicht es nicht.' : 'So unterschreibt der Versicherer nicht.';
    const wahl = `Du lässt jedes Rad ${zahl(e.n)}-mal drehen. ${e.offen ? ohne : `§1 erlaubt dann, ein Rad bei ${regelDativ(e.k, re)} stillzulegen. Ein gezinktes Rad rutscht mit einer Wahrscheinlichkeit von ${pct(e.beta)} durch, erlaubt sind höchstens ${M}.`}${e.stufe === 'gut' ? '' : e.genug ? ` Schon ${n1} Drehs hätten genügt.` : wieder ? ` Mit ${n1} Drehs hätte es geklappt: Die Grenze springt in ganzen Treffern mit.` : ''}`;
    const satz = `Abnahme mit je ${PROBE} Rädern: Von den ehrlichen ${stehen(h)} ${anzahl(h)} still, von den gezinkten ${laufen(g)} ${anzahl(g)} weiter. Im Schnitt sind es bei so vielen Drehs ${schnitt(e.alpha * PROBE)} und ${schnitt(e.beta * PROBE)}.`;
    const zeile = l => [zahl(l.n), grenzeText(s, l), pct(l.alpha, 2), pct(l.beta, 2), l.n === e.n ? 'deine' : l.n === n1 ? 'sgut' : ''];
    const zeilen = [vor, da, [n1 - SERIE, n1].includes(e.n) ? nach : lage(s, e.n)].sort((a, b) => a.n - b.n).map(zeile);
    const rechnung = `Zu jeder Zahl gehört eine neue Grenze. Bei $n=${vor.n}$ gilt für ein gezinktes Rad mit $p_1=${tz(p1)}$: $${TeX.weiter(vor.k, re)}\\approx ${tz(vor.beta, 4)}$, das ist zu viel. Bei $n=${n1}$ genügt gezinkt $${TeX.weiter(da.k, re)}\\approx ${tz(da.beta, 4)}$. ${springt ? `Bei $n=${nach.n}$ springt die Grenze, und es reicht wieder nicht.` : 'Mit mehr Drehs lassen sich beide Fehler zugleich klein halten.'}`;
    return { kopf, wahl, satz, titel: `Höchstens ${proz(level)} und ${M}`, spalten: ['Drehs', 'still', 'ehrlich steht', 'gezinkt läuft'], zeilen, rechnung };
  }
  /* g: von PROBE Rädern mit genau der zugesagten Trefferchance laufen g weiter */
  function bericht2(s, e, g) {
    const { re, d, n2, k2, pg, max2, level, a2, p1, st } = s, M = proz(max2), S = proz(1 - max2), u = d * st / 100, b = p => lage(s, n2, p).beta, davor = nur(pg - u), danach = nur(pg + u), ab = p => `${re ? 'ab' : 'bis'} ${proz(p)}`;
    const kopf = e.stufe === 'gut' ? 'Genau die richtige Zusage.' : e.stufe === 'brauchbar' ? 'Die Zusage hält, aber da geht mehr.' : e.genug ? 'Die Zusage hält, sagt aber viel zu wenig zu.' : 'Du hast zu viel versprochen.';
    const wahl = `Zugesagt: Räder ${ab(e.p)} Trefferchance findest du mit einer Wahrscheinlichkeit von mindestens ${S}. Bei genau ${proz(e.p)} rutscht ein Rad mit ${pct(e.beta)} durch, erlaubt sind höchstens ${M}.${e.stufe === 'gut' ? '' : e.genug ? ` Möglich gewesen wäre die Zusage schon ${ab(pg)}.` : ' So schwache Magnete entgehen dem Probelauf zu oft.'}`;
    const satz = `Von ${PROBE} Rädern mit genau ${proz(e.p)} Trefferchance ${g === 0 ? 'lief keines' : g === 1 ? 'lief eines' : `liefen ${zahl(g)}`} weiter. Im Schnitt ${e.beta * PROBE < 0.05 ? 'ist es' : 'sind es'} ${schnitt(e.beta * PROBE)}, zugesagt ${max2 * PROBE === 1 ? 'ist' : 'sind'} höchstens ${kurz(max2 * PROBE)}. ${(p1 - pg) * d < 0 ? 'Mit so wenigen Drehs lässt sich nicht einmal der alte Magnet zusagen.' : 'Mehr Drehs machen auch schwächere Magnete sichtbar.'}`;
    const zeilen = [davor, pg, [davor, pg].includes(e.p) ? danach : e.p].filter(p => p > 0).sort((x, y) => (x - y) * d).map(p => [proz(p), pct(b(p), 2), b(p) > max2 ? 'zu unsicher' : p === pg ? 'reicht gerade' : 'reicht', p === e.p ? 'deine' : p === pg ? 'sgut' : '']);
    const rechnung = `Zuerst die Grenze für $n=${n2}$: Ehrlich gilt $${TeX.still(k2 - d, re)}\\approx ${tz(still(vert(n2, s.p0), k2 - d, re), 4)}$, zu viel, und $${TeX.still(k2, re)}\\approx ${tz(a2, 4)}$, höchstens ${proz(level)}. Ein gezinktes Rad rutscht also mit $${TeX.weiter(k2, re)}$ durch. Damit probierst du Trefferchancen aus.`;
    return { kopf, wahl, satz, titel: `Gezinktes Rad läuft weiter: höchstens ${M}`, spalten: ['Trefferchance', 'läuft weiter', ''], zeilen, rechnung };
  }

  return { LEUTE, FAELLE, RAEDER, PROBE, JE, SERIE, MAXN, MEHR, ziehe, partie, raeder, staerken, fragen, rueckmeldung, lage, vert, werte1, werte2, bericht1, bericht2, kurz, proz2, abbis, nur, nachsicht };
})();
if (typeof module !== 'undefined') module.exports = Kleingedruckt;
