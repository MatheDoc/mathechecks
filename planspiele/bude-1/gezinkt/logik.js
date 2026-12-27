'use strict';
/* Das gezinkte Rad, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, ../../bude-gemeinsam/binomial.js und testen.js. 1. Zahlen ziehen, 2. Fragen, 3. Entscheidungen und Berichte */
const Gezinkt = (() => {
  const { NB, zufall, reihe, zahl, tz, und, ganz, KLEIN, GROSS } = Kern, { verteilung, pct } = Binomial, { still, weiter, trifft, richtung, regel, regelDativ, TeX, proz, pz } = Testen;
  const LEUTE = { direktorin: 'Casinodirektorin', sicherheit: 'Sicherheitschef', croupier: 'Croupier', aufsicht: 'Spielaufsicht', technik: 'Technikerin', gast: 'Stammgast' };
  /* seite: Gezinkte Räder treffen zu oft (rechtsseitig) oder zu selten (linksseitig); grenze: Die neue Grenze liegt über oder unter der alten */
  const FAELLE = { seite: ['oft', 'selten'], grenze: ['hoch', 'runter'] };

  /* ---------- 1. Zahlen ziehen ---------- */
  /* ns: Drehs im Probelauf, der Durchschnitt ist immer ganz; oft, selten: gezinkte Trefferchance in Prozent; dollar: Auszahlung je Treffer */
  const ZAHLEN = {
    comet: { ns: reihe(200, 500, 20), oft: reihe(8, 12), selten: [1, 1.5, 2, 2.5, 3], dollar: reihe(100, 300, 50) },
    mustang: { ns: reihe(100, 400, 10), oft: reihe(14, 20), selten: reihe(3, 7), dollar: reihe(40, 100, 10) },
    queen: { ns: reihe(60, 240, 4), oft: reihe(32, 45), selten: reihe(10, 19), dollar: reihe(10, 30, 5) },
  }, RAEDER = Testen.RAEDER.map(m => ({ ...m, ...ZAHLEN[m.key] }));
  const NIVEAUS = [0.01, 0.05, 0.1], UEBERSEHEN = [0.01, 0.02, 0.05, 0.1], abstand = L => L < 0.03 ? 0.0005 : 0.0015;
  const VERSIEGELT = 40, PROBE = 30;   /* Räder im ersten Lauf, Räder je Sorte im zweiten */

  function ziehe(key, seite, grenze, seed) {
    const m = RAEDER.find(p => p.key === key), re = seite === 'oft', d = richtung(re), z = zufall(seed), p0 = 1 / m.q;
    for (let i = 0; i < 20000; i++) {
      const n = z.einer(m.ns), level = z.einer(NIVEAUS), p1 = z.einer(m[seite]) / 100, max2 = z.einer(UEBERSEHEN); if (max2 === level) continue;
      const v0 = verteilung(n, p0), v1 = verteilung(n, p1), mu = n / m.q, alpha = k => still(v0, k, re), beta = k => weiter(v1, k, re);
      /* k1: größter Bereich, der ein ehrliches Rad höchstens mit level trifft; k2: kleinster, der ein gezinktes höchstens mit max2 weiterlaufen lässt */
      const k1 = Testen.grenzeEhrlich(v0, level, re), k2 = Testen.grenzeGezinkt(v1, max2, re), A = abstand(level), B = abstand(max2);
      if (level - alpha(k1) < A || alpha(k1 - d) - level < A || max2 - beta(k2) < B || beta(k2 + d) - max2 < B) continue;
      if (Math.min(k1, k2) < 2 || Math.abs(k2 - k1) < 2 || (k2 > k1) !== (grenze === 'hoch') || alpha(k2) > 0.3 || alpha(k2) < 0.0005) continue;
      /* kreuz: erste Trefferzahl auf der verdächtigen Seite, die gezinkt wahrscheinlicher ist als ehrlich. Sie darf die Lösung nicht verraten. */
      let x = re ? 0 : n; while (v1.genau(x) <= v0.genau(x)) x += d; if (x === k2 || v1.genau(x) / v0.genau(x) < 1.05 || v0.genau(x - d) / v1.genau(x - d) < 1.05) continue;
      /* bisherige Regel aus dem Bauch: trifft ehrliche Räder viel zu oft. Einen Treffer daneben ist deutlich ein anderer Wert. */
      const alt = reihe(1, 10).map(j => k1 - d * j).filter(k => k >= 2 && alpha(k) >= Math.max(0.06, 1.4 * level) && alpha(k) <= 0.38 && v0.genau(k) >= 0.013); if (!alt.length) continue; const k0 = z.einer(alt), a0 = alpha(k0);
      /* Vorschlag der Direktorin für das gezinkte Rad */
      const vor = reihe(2, n - 1).filter(k => ![k0, k1, k2, k2 - d].includes(k) && beta(k) >= 0.04 && beta(k) <= 0.4 && v1.genau(k) >= 0.013 && Math.abs(beta(k) - max2) >= 0.012); if (!vor.length) continue; const g = z.einer(vor), b2 = beta(g);
      /* acht Probeläufe von heute: einer genau auf der Grenze, einer knapp daneben, einer auf der falschen Seite auffällig */
      const tag = [k0, k0 - d, k0 + d * z.aus(1, 3), Math.round(mu - d * z.aus(18, 26) / 10 * v0.sd)]; while (tag.length < 8) tag.push(Math.round(mu + (2 * z.r() - 1) * 1.9 * v0.sd));
      if (tag.some(t => t < 0) || new Set(tag).size < 8) continue; for (let j = 7; j > 0; j--) { const l = z.aus(0, j);[tag[j], tag[l]] = [tag[l], tag[j]]; }
      const liste = tag.map((t, j) => trifft(t, k0, re) ? j + 1 : 0).filter(Boolean); if (liste.length < 2 || liste.length > 4) continue;
      const saal = z.aus(20, 60, 5), naechte = z.aus(3, 5), chip = z.einer([2, 5, 10]), drehs = z.aus(200, 600, 100), dollar = z.einer(m.dollar);
      /* genau q Treffer: zwei- bis neunmal so wahrscheinlich bei einem gezinkten Rad */
      const F = k => v1.genau(k) / v0.genau(k), oft = reihe(1, 6).map(j => x + d * j).filter(k => k >= 0 && F(k) > 1.8 && F(k) < 9 && v0.genau(k) >= 0.004 && Math.abs(F(k) - still(v1, k, re) / still(v0, k, re)) >= 0.12 * F(k)); const q = oft.length ? z.einer(oft) : x + d, fach = F(q);
      const wahl = [z.aus(0, 2), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1)]; if (!oft.length) wahl[2] = wahl[5] = 1; if (wahl[2] === 0) wahl[5] = 0;   /* die Frage nach allen Rädern im Saal nur einmal */
      if (Math.abs(p1 - 2 * p0) < 1e-9 || Math.abs(2 * p1 - p0) < 1e-9) wahl[3] = 1;   /* sonst wäre der Unterschied so groß wie eine der beiden Auszahlungen */
      const s = { rad: m, seite, grenze, seed, re, d, n, p0, p1, v0, v1, mu, mu1: n * p1, level, max2, k0, a0, k1, k2, g, b2, x, q, fach, tag, liste, saal, naechte, chip, drehs, dollar, wahl };
      /* kein typischer Fehler darf zufällig die richtige Zahl treffen */
      if (!fragen(s).some(f => f.bekannt.some(b => Kern.stimmt(f, b.wert)))) return s;
    }
    throw new Error('Kein Zahlensatz: ' + [key, seite, grenze, seed]);
  }
  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.seite, f.grenze, seed); }
  /* Was wirklich passiert: Jeder Dreh jedes Rades wird einzeln ausgelost, nichts wird geschönt. Je Rad der Stand nach jedem Dreh. */
  function erlebe(s) {
    const z = zufall(s.seed ^ 0x2545f491), rad = p => { const L = new Uint16Array(s.n + 1); for (let i = 1; i <= s.n; i++) L[i] = L[i - 1] + (z.r() < p); return L; }, viele = (anz, p) => Array.from({ length: anz }, () => rad(p));
    return { versiegelt: viele(VERSIEGELT, s.p0), ehrlich: viele(PROBE, s.p0), gezinkt: viele(PROBE, s.p1) };
  }

  /* ---------- 2. Fragen ---------- */
  const GANZ = 'Ganze Zahl.', RUND = 'Auf ganze Prozent gerundet genügt.', EINE = 'Eine Nachkommastelle genügt.';
  const kurz = x => zahl(x, ganz(x) ? 0 : ganz(10 * x) ? 1 : 2), chance = s => proz(s.p1), p0T = s => `\\frac{1}{${s.rad.q}}`, gleich = (x, n) => (Math.abs(x - +x.toFixed(n)) < 1e-9 ? '=' : '\\approx ') + tz(x, n);
  function fragen(s) {
    const { rad: m, re, d, n, v0, v1, mu, mu1, p0, p1, k0, a0, g, b2, x, q, fach, liste, saal, naechte, chip, drehs, dollar, wahl } = s, F = [], P0 = p0T(s), P1 = tz(p1), W = (P, name) => [100 * P, 'die Wahrscheinlichkeit für ' + name];
    const neu = o => F.push({ wert: KLEIN, einheit: '%', tol: 0.6, hinweis: RUND, ...o, bekannt: (o.bekannt || []).map(([wert, name]) => ({ wert, name })) });
    /* ehrlich und gezinkt stehen in jedem Rechenweg vor der Formel: Daran hängt, mit welcher Trefferchance gerechnet wird */
    const mitte = `Für ein ehrliches Rad gilt $\\mu=n\\cdot p=${n}\\cdot ${P0}=${mu}$.`, merkeMu = `Ehrlich im Schnitt ${zahl(mu)} Treffer`;
    [() => neu({ id: 'mittel', einheit: 'Treffer', tol: 0.01, hinweis: '', wer: 'croupier', frage: 'An meinem Tisch ist alles ehrlich. Wie viele Treffer zeigt so ein Rad im Probelauf im Schnitt?', soll: mu, bekannt: [[n, 'die Zahl der Drehs'], [n - mu, 'die durchschnittliche Zahl der Drehs ohne Treffer']],
        tipp: 'Er fragt nach dem Erwartungswert: Zahl der Drehs mal Trefferwahrscheinlichkeit.', weg: mitte, merke: merkeMu }),
     () => neu({ id: 'chips', einheit: 'Dollar', tol: 0.01, hinweis: '', wer: 'croupier', frage: `Für jeden Treffer im Probelauf lege ich einen Chip zu ${chip} Dollar auf den Tisch. Wie viel Dollar sind das bei einem ehrlichen Rad im Schnitt?`, soll: mu * chip, bekannt: [[mu, 'die durchschnittliche Zahl der Treffer'], [n * chip, 'der Betrag, wenn jeder Dreh trifft'], [(n - mu) * chip, 'der Betrag für die Drehs ohne Treffer']],
        tipp: 'Bestimme zuerst den Erwartungswert der Trefferzahl.', weg: `${mitte} Das sind $${mu}\\cdot ${chip}=${tz(mu * chip)}$ Dollar.`, merke: merkeMu }),
     () => neu({ id: 'nieten', einheit: 'Striche', tol: 0.01, hinweis: '', wer: 'croupier', frage: 'Für jeden Dreh ohne Treffer mache ich einen Strich. Wie viele Striche sind das bei einem ehrlichen Rad im Probelauf im Schnitt?', soll: n - mu, bekannt: [[n, 'die Zahl aller Drehs'], [mu, 'die durchschnittliche Zahl der Treffer']],
        tipp: 'Er fragt nach dem Erwartungswert, aber für die Drehs ohne Treffer.', weg: `${mitte} Ohne Treffer bleiben $${n}-${mu}=${n - mu}$ Drehs.`, merke: merkeMu })][wahl[0]]();

    neu({ id: 'liste', antippen: true, dinge: ['Rad', 'Räder'], hinweis: '', einheit: '', tol: 0, wer: 'sicherheit', frage: `Bisher habe ich nach Gefühl entschieden: Still steht ein Rad bei ${regelDativ(k0, re)}. Links stehen acht Probeläufe von heute. Welche Räder muss ich danach stilllegen?`, soll: liste,
      tipp: `Gesucht ist der Ablehnungsbereich: alle Trefferzahlen ${re ? `ab ${k0}. Die ${k0} gehört` : `bis ${k0}. Die ${k0} gehört`} dazu.`, weg: `Still stehen alle Räder mit ${regelDativ(k0, re)}: Rad ${und(liste)}.`, merke: `Von acht Rädern stehen ${['', '', 'zwei', 'drei', 'vier'][liste.length]} still` });

    const T0 = TeX.still(k0, re), nah = [W(v0.genau(k0), `genau ${k0} Treffer`), W(still(v0, k0 + d, re), regel(k0 + d, re)), W(still(v0, k0 - d, re), regel(k0 - d, re))], fehler1 = `Gesucht ist die Wahrscheinlichkeit für den Fehler 1. Art: Das Rad ist ehrlich, das Ergebnis liegt aber im Ablehnungsbereich. Rechne mit $p_0=${P0}$.`, merke1 = `Ehrlich und trotzdem still: bisher ${pct(a0)}`;
    [() => neu({ id: 'fehlalarm', wert: GROSS, wer: 'croupier', frage: 'Mein Rad ist ehrlich! Mit welcher Wahrscheinlichkeit legt ihr es nach der bisherigen Regel trotzdem still?', soll: 100 * a0, bekannt: [...nah, W(1 - a0, 'den Fall, dass es weiterläuft')], tipp: fehler1,
        weg: `Für ein ehrliches Rad gilt $${T0}\\approx ${pz(a0)}$ mit $n=${n}$ und $p_0=${P0}$.`, merke: merke1 }),
     () => neu({ id: 'freispruch', wert: GROSS, wer: 'croupier', frage: 'Mein Rad ist ehrlich! Mit welcher Wahrscheinlichkeit läuft es nach der bisherigen Regel auch wirklich weiter?', soll: 100 * (1 - a0), bekannt: [W(a0, 'den Fall, dass es stillsteht'), ...nah.slice(1).map(([P, t]) => [100 - P, `das Gegenteil von „${t.replace('die Wahrscheinlichkeit für ', '')}“`])],
        tipp: `Gesucht ist die Wahrscheinlichkeit des Annahmebereichs, wenn das Rad ehrlich ist, also mit $p_0=${P0}$. Die Grenze ${k0} gehört noch zum Stilllegen.`, weg: `Für ein ehrliches Rad gilt $${TeX.weiter(k0, re)}\\approx ${pz(1 - a0)}$ mit $n=${n}$ und $p_0=${P0}$.`, merke: merke1 })][wahl[1]]();

    const nie = (1 - a0) ** naechte;
    [() => neu({ id: 'saal', einheit: 'Räder', tol: 0.0055 * saal + 0.05, hinweis: EINE, wer: 'direktorin', frage: `Angenommen, alle ${saal} Räder im Saal sind ehrlich. Wie viele stehen nach der bisherigen Regel im Schnitt trotzdem still?`, soll: saal * a0, bekannt: [[saal * (1 - a0), 'die Zahl der Räder, die im Schnitt weiterlaufen'], [saal / m.q, `der Wert, wenn man mit der Trefferchance 1/${m.q} statt mit der Regel rechnet`]],
        tipp: 'Gesucht ist ein Erwartungswert: Zahl der Räder mal Wahrscheinlichkeit, dass ein ehrliches Rad stillsteht.', weg: `$${saal}\\cdot ${tz(a0, 4)}\\approx ${tz(saal * a0, 1)}$`, merke: `Bisher ${zahl(saal * a0, 1)} von ${saal} ehrlichen still` }),
     () => neu({ id: 'naechte', tol: 0.55 * naechte * (1 - a0) ** (naechte - 1) + 0.3, wer: 'croupier', frage: `Vor jeder Nacht kommt mein ehrliches Rad neu in den Probelauf. Mit welcher Wahrscheinlichkeit steht es in ${naechte} Nächten mindestens einmal still, wenn die bisherige Regel bleibt?`, soll: 100 * (1 - nie), bekannt: [[100 * nie, 'die Wahrscheinlichkeit, dass es immer weiterläuft'], [100 * a0 * naechte, `das ${zahl(naechte)}-Fache der Wahrscheinlichkeit für eine Nacht`], [100 * a0, 'die Wahrscheinlichkeit für eine einzige Nacht'], [100 * a0 ** naechte, 'die Wahrscheinlichkeit, dass es jede Nacht stillsteht']],
        tipp: 'Rechne mit dem Gegenereignis: Das Rad läuft in jeder Nacht weiter.', weg: `$1-(1-${tz(a0, 4)})^{${naechte}}\\approx ${pz(1 - nie)}$`, merke: `In ${naechte} Nächten mindestens einmal still: ${pct(1 - nie)}` })][wahl[2]]();

    /* ab hier ist der Magnet gefunden */
    const mehr = drehs * Math.abs(p1 - p0) * dollar, wort = re ? 'mehr' : 'weniger', [gr, kl] = re ? [P1, P0] : [P0, P1];
    [() => neu({ id: 'schaden', zwei: true, einheit: 'Dollar', tol: 0.01, hinweis: 'Eine Kommazahl ist erlaubt.', wer: re ? 'direktorin' : 'gast', frage: `Ein Rad wird am Abend ${drehs}-mal gedreht, ein Treffer zahlt ${dollar} Dollar. Wie viel Dollar zahlt ein gezinktes Rad im Schnitt ${wort} aus als ein ehrliches?`, soll: mehr, bekannt: [[drehs * p1 * dollar, 'die durchschnittliche Auszahlung eines gezinkten Rads'], [drehs * p0 * dollar, 'die durchschnittliche Auszahlung eines ehrlichen Rads'], [drehs * Math.abs(p1 - p0), 'der Unterschied in Treffern, noch nicht in Dollar'], [n * Math.abs(p1 - p0) * dollar, 'der Unterschied im Probelauf, nicht am Abend']],
        tipp: 'Vergleiche die Erwartungswerte der Trefferzahl und rechne in Dollar um.', weg: `$${drehs}\\cdot (${gr}-${kl})\\cdot ${dollar}=${tz(mehr)}$`, merke: `Gezinkt pro Abend: ${kurz(mehr)} Dollar ${wort}` }),
     () => neu({ id: 'mittel1', zwei: true, einheit: 'Treffer', tol: 0.01, hinweis: 'Eine Kommazahl ist erlaubt.', wer: 'technik', frage: 'Ich stelle ein gezinktes Rad auf den Prüfstand und drehe so oft wie im Probelauf. Wie viele Treffer zeigt es im Schnitt?', soll: mu1, bekannt: [[mu, 'der Durchschnitt eines ehrlichen Rads'], ...(Math.abs(mu - 2 * mu1) < 1e-9 ? [] : [[Math.abs(mu1 - mu), 'nur der Unterschied zum ehrlichen Rad']])],
        tipp: 'Sie fragt nach dem Erwartungswert mit der neuen Trefferwahrscheinlichkeit.', weg: `Für ein gezinktes Rad gilt $\\mu=${n}\\cdot ${P1}=${tz(mu1)}$.`, merke: `Gezinkt im Schnitt ${kurz(mu1)} Treffer` })][wahl[3]]();

    const TG = TeX.weiter(g, re), nahG = [W(weiter(v1, g + d, re), 'eine Grenze, die einen Treffer daneben liegt'), W(weiter(v1, g - d, re), 'eine Grenze, die einen Treffer daneben liegt')], merke2 = `Still ${re ? 'ab' : 'bis'} ${g}: ${pct(b2)} rutschen durch`;
    [() => neu({ id: 'durchrutschen', zwei: true, vorschlag: true, wert: GROSS, wer: 'direktorin', frage: `Mein Vorschlag: Still steht ein Rad bei ${regelDativ(g, re)}. Mit welcher Wahrscheinlichkeit rutscht ein gezinktes Rad dann durch?`, soll: 100 * b2, bekannt: [W(1 - b2, 'den Fall, dass es auffliegt'), W(weiter(v0, g, re), 'ein ehrliches Rad'), W(still(v0, g, re), 'ein ehrliches Rad, das stillsteht'), ...nahG],
        tipp: `Gesucht ist die Wahrscheinlichkeit für den Fehler 2. Art: Das Rad ist gezinkt, das Ergebnis liegt aber im Annahmebereich. Rechne mit $p_1=${P1}$.`, weg: `Für ein gezinktes Rad gilt $${TG}\\approx ${pz(b2)}$ mit $n=${n}$ und $p_1=${P1}$.`, merke: merke2 }),
     () => neu({ id: 'auffliegen', zwei: true, vorschlag: true, wert: GROSS, wer: 'direktorin', frage: `Mein Vorschlag: Still steht ein Rad bei ${regelDativ(g, re)}. Mit welcher Wahrscheinlichkeit erwischen wir ein gezinktes Rad damit?`, soll: 100 * (1 - b2), bekannt: [W(b2, 'den Fall, dass es durchrutscht'), W(still(v0, g, re), 'ein ehrliches Rad, das stillsteht'), W(weiter(v0, g, re), 'ein ehrliches Rad'), ...nahG.map(([P, t]) => [100 - P, t])],
        tipp: `Gesucht ist die Wahrscheinlichkeit des Ablehnungsbereichs, wenn das Rad gezinkt ist, also mit $p_1=${P1}$.`, weg: `Für ein gezinktes Rad gilt $${TeX.still(g, re)}\\approx ${pz(1 - b2)}$ mit $n=${n}$ und $p_1=${P1}$.`, merke: merke2 })][wahl[4]]();

    [() => neu({ id: 'fach', zwei: true, einheit: 'mal', tol: 0.04 * fach, hinweis: EINE, wer: 'sicherheit', frage: `Ein Rad hatte genau ${q} Treffer. Wie viel-mal so wahrscheinlich ist dieses Ergebnis bei einem gezinkten Rad wie bei einem ehrlichen?`, soll: fach, bekannt: [[1 / fach, 'der Vergleich andersherum'], [still(v1, q, re) / still(v0, q, re), `der Vergleich für ${regel(q, re)}`], [100 * v1.genau(q), 'die Wahrscheinlichkeit bei einem gezinkten Rad in Prozent'], [100 * v0.genau(q), 'die Wahrscheinlichkeit bei einem ehrlichen Rad in Prozent']],
        tipp: `Berechne $P(X=${q})$ mit beiden Trefferchancen und teile. Runde erst am Ende.`, weg: `Ehrlich: $P(X=${q})\\approx ${tz(v0.genau(q), 4)}$, gezinkt: $P(X=${q})\\approx ${tz(v1.genau(q), 4)}$. Das ist etwa das $${tz(fach, 1)}$-Fache.`, merke: `${q} Treffer: gezinkt ${zahl(fach, 1)}-mal so wahrscheinlich` }),
     () => neu({ id: 'alle', zwei: true, vorschlag: true, einheit: 'Räder', tol: 0.0055 * saal + 0.05, hinweis: EINE, wer: 'sicherheit', frage: `Schlimmster Fall: Alle ${saal} Räder im Saal sind gezinkt. Wie viele laufen mit dem Vorschlag der Direktorin im Schnitt trotzdem weiter?`, soll: saal * b2, bekannt: [[saal * (1 - b2), 'die Zahl der Räder, die im Schnitt stillstehen'], [saal * p1, 'der Wert, wenn man mit der Trefferchance statt mit der Regel rechnet']],
        tipp: 'Gesucht ist ein Erwartungswert: Zahl der Räder mal Wahrscheinlichkeit, dass ein gezinktes Rad weiterläuft.', weg: `$${saal}\\cdot ${tz(b2, 4)}\\approx ${tz(saal * b2, 1)}$`, merke: `Vorschlag: ${zahl(saal * b2, 1)} von ${saal} gezinkten laufen` })][wahl[5]]();

    const vier = (v, k) => tz(v.genau(k), 4), kl2 = re ? 'kleinste' : 'größte';
    neu({ id: 'kreuz', zwei: true, wert: GROSS, einheit: 'Treffer', tol: 0, hinweis: GANZ, wer: 'technik', frage: `Ich vergleiche die beiden Diagramme Säule für Säule. Welches ist die ${kl2} Trefferzahl, die bei einem gezinkten Rad wahrscheinlicher ist als bei einem ehrlichen?`, soll: x, bekannt: [[x - d, 'eine Trefferzahl, die bei einem ehrlichen Rad noch wahrscheinlicher ist'], [Math.round(mu1), 'der Durchschnitt eines gezinkten Rads'], [mu, 'der Durchschnitt eines ehrlichen Rads']],
      tipp: 'Schätze im Diagramm, wo sich die Höhen der Säulen ablösen. Vergleiche dort $P(X=k)$ mit beiden Trefferchancen.', weg: `Bei ${x - d} Treffern ist ehrlich $P(X=${x - d})\\approx ${vier(v0, x - d)}$ noch größer als gezinkt $P(X=${x - d})\\approx ${vier(v1, x - d)}$. Bei ${x} Treffern ist ehrlich $P(X=${x})\\approx ${vier(v0, x)}$ kleiner als gezinkt $P(X=${x})\\approx ${vier(v1, x)}$.`, merke: `${re ? `Ab ${x} Treffern` : `Bis ${x} Treffer`}: gezinkt wahrscheinlicher` });
    return F;
  }
  const rueckmeldung = (f, w) => Kern.rueckmeldung(f, w, { schreibe: (x, q) => q.einheit === 'mal' ? zahl(x, 1) : zahl(x, ganz(Math.abs(x)) ? 0 : ganz(Math.abs(10 * x)) ? 1 : 2) + NB + q.einheit, nah: (q, x) => q.einheit === '%' ? (ganz(x) ? 0.5 : 0.1) : q.einheit === 'mal' ? 0.06 : q.einheit === 'Räder' ? 0.11 : 0.011,
    knapp: (q, x) => q.einheit === '%' && Math.abs(x - q.soll) <= Math.max(1.5, 1.6 * q.tol) || q.einheit === 'mal' && Math.abs(x - q.soll) <= 0.12 * q.soll || q.einheit === 'Räder' && Math.abs(x - q.soll) <= 2 * q.tol ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : q.id === 'kreuz' && Math.abs(x - q.soll) <= 3 ? 'Das ist knapp daneben. Rechne die Trefferzahlen direkt daneben nach.' : '' });

  /* ---------- 3. Entscheidungen ----------
     Sehr gut: genau die gesuchte Grenze. Brauchbar: Die Vorgabe hält, aber die Grenze liegt einen Treffer weiter als nötig. Gewertet wird nie der Zufall. */
  const lage = (s, k) => ({ k, alpha: still(s.v0, k, s.re), beta: weiter(s.v1, k, s.re) });
  const werte1 = (s, k) => ({ ...lage(s, k), genug: (k - s.k1) * s.d >= 0, stufe: k === s.k1 ? 'gut' : k === s.k1 + s.d ? 'brauchbar' : 'daneben' });
  const werte2 = (s, k) => ({ ...lage(s, k), genug: (s.k2 - k) * s.d >= 0, stufe: k === s.k2 ? 'gut' : k === s.k2 - s.d ? 'brauchbar' : 'daneben' });

  const raeder = k => k === 0 ? 'keines' : k === 1 ? 'eines' : zahl(k), stehen = k => k === 1 ? 'steht' : 'stehen', laufen = k => k === 1 ? 'läuft' : 'laufen', schnitt = x => x < 0.05 ? 'fast keines' : zahl(x, 1), hypothese = s => `$H_1\\colon p${s.re ? '>' : '<'}${p0T(s)}$`;
  const REGEL = (k, re) => { const t = regelDativ(k, re); return t[0].toUpperCase() + t.slice(1); }, sortiert = (s, L) => [...new Set(L)].filter(k => k >= 0 && k <= s.n).sort((a, b) => a - b);
  function bericht1(s, e, h) {
    const { re, d, k1, level, v0, mu, n } = s, L = proz(level), a = k => still(v0, k, re), falsch = !e.genug && e.alpha > 0.4;
    const kopf = e.stufe === 'gut' ? 'Genau die richtige Grenze.' : e.stufe === 'brauchbar' ? 'Erlaubt, aber etwas zu nachsichtig.' : e.genug ? 'Erlaubt, aber viel zu nachsichtig.' : 'Diese Regel verbietet die Aufsicht.';
    const wahl = `Still steht ein Rad bei ${regelDativ(e.k, re)}. Ein ehrliches Rad steht damit mit einer Wahrscheinlichkeit von ${pct(e.alpha)} still, erlaubt sind höchstens ${L}.${e.stufe === 'gut' ? '' : e.genug ? ' Die Grenze dürfte näher am Durchschnitt liegen, so rutschen unnötig viele gezinkte Räder durch.' : falsch ? ` Verdächtig ist, wer zu ${re ? 'oft' : 'selten'} trifft: Die Grenze muss deutlich ${re ? 'über' : 'unter'} dem Durchschnitt ${zahl(mu)} liegen.` : e.k === k1 - d ? ' Die Grenze selbst zählt schon zum Stilllegen, das ist einen Treffer zu viel.' : ''}`;
    const satz = `Die Aufsicht hat ${VERSIEGELT} versiegelte, garantiert ehrliche Räder drehen lassen. Mit deiner Regel ${stehen(h)} davon ${raeder(h)} still. Im Schnitt ${e.alpha * VERSIEGELT < 0.05 ? 'wäre es' : 'wären es'} ${schnitt(e.alpha * VERSIEGELT)}, erlaubt sind im Schnitt ${kurz(level * VERSIEGELT)}.${!e.genug && h <= level * VERSIEGELT ? ' Heute war es also Glück.' : e.genug && h > level * VERSIEGELT + 1 ? ' Heute war es also Pech.' : ''}`;
    const zeilen = sortiert(s, [k1 - d, k1, e.k]).map(k => [REGEL(k, re), pct(a(k), 2), (k - k1) * d < 0 ? 'zu oft' : k === k1 ? 'gerade noch erlaubt' : 'nachsichtiger als nötig', k === e.k ? 'deine' : k === k1 ? 'sgut' : '']);
    const rechnung = `Nachweisen willst du ${hypothese(s)}, also ein ${re ? 'rechtsseitiger' : 'linksseitiger'} Test. Gerechnet wird ehrlich, mit $n=${n}$ und $p_0=${p0T(s)}$: $${TeX.still(k1 - d, re)}\\approx ${tz(a(k1 - d), 4)}$ ist zu viel, $${TeX.still(k1, re)}\\approx ${tz(a(k1), 4)}$ genügt.`;
    return { kopf, wahl, satz, titel: `Ehrliches Rad steht still: höchstens ${L}`, spalten: ['Still bei', 'Wahrscheinlichkeit', ''], zeilen, rechnung };
  }
  /* h: ehrliche Räder, die stillstehen; g: gezinkte Räder, die weiterlaufen */
  function bericht2(s, e, h, g) {
    const { re, d, k1, k2, max2, v0, v1, n } = s, M = proz(max2), naeher = (k2 - k1) * d < 0, b = k => weiter(v1, k, re);
    const kopf = e.stufe === 'gut' ? 'Genau die richtige Grenze.' : e.stufe === 'brauchbar' ? 'Sicher genug, aber etwas zu streng.' : e.genug ? 'Sicher, aber viel zu streng.' : 'So rutschen zu viele durch.';
    const wahl = `Still steht ein Rad bei ${regelDativ(e.k, re)}. Ein gezinktes Rad läuft damit mit einer Wahrscheinlichkeit von ${pct(e.beta)} weiter, erlaubt sind höchstens ${M}.${e.stufe === 'gut' ? '' : e.genug ? ` Dafür stehen unnötig viele ehrliche Räder still.` : e.k === k1 ? ' Die alte Grenze passt nicht zu dem, was du jetzt weißt.' : ''}`;
    const satz = `Generalprobe mit je ${PROBE} Rädern: Von den ehrlichen ${stehen(h)} ${raeder(h)} still, von den gezinkten ${laufen(g)} ${raeder(g)} weiter. Im Schnitt sind es mit deiner Regel ${schnitt(e.alpha * PROBE)} und ${schnitt(e.beta * PROBE)}.`;
    const zeilen = sortiert(s, [k1, k2 + d, k2, e.k]).map(k => [REGEL(k, re) + (k === k1 ? ' (alt)' : ''), pct(b(k), 2), pct(still(v0, k, re), 2), (k - k2) * d > 0 ? 'zu unsicher' : k === k2 ? 'reicht gerade' : 'strenger als nötig', k === e.k ? 'deine' : k === k2 ? 'sgut' : '']);
    const rechnung = `Gerechnet wird gezinkt, mit $n=${n}$ und $p_1=${tz(s.p1)}$: $${TeX.weiter(k2 + d, re)}\\approx ${tz(b(k2 + d), 4)}$ ist zu viel, $${TeX.weiter(k2, re)}\\approx ${tz(b(k2), 4)}$ genügt. ${naeher ? 'Bei gleich vielen Drehs wird der eine Fehler nur seltener, wenn der andere häufiger wird.' : 'Der Magnet ist so stark, dass jetzt beide Fehler selten sind.'}`;
    return { kopf, wahl, satz, titel: `Gezinktes Rad läuft weiter: höchstens ${M}`, spalten: ['Still bei', 'gezinkt läuft', 'ehrlich steht', ''], zeilen, rechnung };
  }

  return { LEUTE, FAELLE, RAEDER, VERSIEGELT, PROBE, ziehe, partie, erlebe, fragen, rueckmeldung, werte1, werte2, bericht1, bericht2, kurz, chance };
})();
if (typeof module !== 'undefined') module.exports = Gezinkt;
