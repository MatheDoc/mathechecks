'use strict';
/* Auf Sendung, Spiellogik ohne Oberfläche (README.md). Braucht kern.js und ../../bude-gemeinsam/binomial.js. 1. Zahlen ziehen, 2. Fragen, 3. Entscheidungen und Berichte */
const Sendung = (() => {
  const { NB, zufall, reihe, zahl, tz, ganz, KLEIN, GROSS, EPS } = Kern, { verteilung, pct } = Binomial;
  const LEUTE = { zeitung: 'Reporterin', wirt: 'Festwirt', kellner: 'Bühnenhelferin', kasse: 'Kassiererin', mod: 'Moderator', regie: 'Fernsehregisseurin' };
  /* sicherheit: Wahrscheinlichkeit in Prozent, die die Zeitung verlangt; spanne: Zusage in Stück oder in Prozent; zeit: Die geplanten Drehs der Sendung reichen oder nicht */
  const FAELLE = { sicherheit: ['90', '95', '99'], spanne: ['stueck', 'prozent'], zeit: ['knapp', 'reicht'] };
  /* 95 % ist seltener, sonst käme man mit „zwei Standardabweichungen“ zu weit; „reicht“ ist seltener, damit „nichts dazubuchen“ kein guter Tipp ist */
  const OFT = f => (f.sicherheit === '95' ? 1 : 2) * (f.zeit === 'reicht' ? 1 : 2);

  /* ---------- 1. Zahlen ziehen ---------- */
  /* ns: Drehs am Sonntag, der Durchschnitt ist immer ganz; gs: verlangte Gewinne in der Sendung; ab: Abweichung in den kleinen Fragen */
  const ZAHLEN = {
    riese: { ns: reihe(144, 360, 12), gs: [2, 3, 4] },
    pluesch: { ns: reihe(120, 300, 6), gs: reihe(3, 8) },
    herz: { ns: reihe(96, 264, 12), gs: reihe(8, 20) },
  }, PREISE = Binomial.PREISE.map(m => ({ ...m, ...ZAHLEN[m.key] }));
  const NIVEAUS = [0.9, 0.95, 0.99], abstand = L => L > 0.98 ? 0.0005 : 0.002;
  /* Wahrscheinlichkeit, dass X höchstens d vom Durchschnitt abweicht, und kleinste Abweichung, die das Niveau L erreicht */
  const um = (v, mu, d) => v.zwischen(Math.max(0, mu - d), mu + d), kleinsteAbw = (v, mu, L) => { let d = 0; while (um(v, mu, d) < L) d++; return d; };
  const ab = (n, h, g) => verteilung(n, h / 12).ab(g), kleinstesN = (h, g, L) => { let n = g; while (ab(n, h, g) < L) n++; return n; };
  /* Verlosung ohne Zurücklegen: L Lose, G Gewinne, z Züge; mit: dieselbe Rechnung, als käme jedes Los zurück */
  function verlosung(L, G, z, art) {
    const kette = (oben, ohne) => reihe(0, z - 1).reduce((p, i) => p * (oben - (ohne ? i : 0)) / (L - (ohne ? i : 0)), 1), T = ohne => art === 'alle' ? kette(G, ohne) : art === 'keiner' ? kette(L - G, ohne) : 1 - kette(L - G, ohne);
    return { L, G, z, art, P: T(true), mit: T(false) };
  }
  /* Zettel vom Vorjahr: N Felder, h Gewinnfelder, n Drehs; der Durchschnitt ist ganz, σ steht auf zwei Stellen gerundet da */
  const ZETTEL = [10, 12, 15, 16, 20].flatMap(N => reihe(2, Math.floor(N / 2)).flatMap(h => reihe(120, 600, 20).filter(n => n * h % N === 0 && n * h / N >= 30 && n * h / N <= 150).map(n => ({ N, h, n, mu: n * h / N, sd: +Math.sqrt(n * h / N * (1 - h / N)).toFixed(2) }))));

  function ziehe(key, sicherheit, spanne, zeit, seed) {
    const m = PREISE.find(p => p.key === key), h = m.hit, z = zufall(seed), level = +sicherheit / 100;
    for (let i = 0; i < 100000; i++) {
      /* Sonntag: dw ist die kleinste Abweichung in Stück, rw die kleinste ganze Prozentzahl, die sie zulässt */
      const n = z.einer(m.ns), v = verteilung(n, h / 12), mu = Math.round(n * h / 12), dw = kleinsteAbw(v, mu, level), A = abstand(level); if (um(v, mu, dw) - level < A || level - um(v, mu, dw - 1) < A) continue;
      const rw = Math.ceil(100 * dw / mu - 1e-7), soll1 = spanne === 'prozent' ? rw : dw;
      /* Entwurf der Reporterin: deutlich zu eng, in Prozent mit krummen Grenzen */
      const r0 = z.einer([5, 10, 15, 20, 25]), d0 = spanne === 'prozent' ? Math.floor(r0 * mu / 100 + EPS) : z.aus(2, dw - 2), P0 = um(v, mu, d0);
      if (d0 < 2 || d0 > dw - 2 || P0 < 0.3 || P0 > 0.82 || (spanne === 'prozent' && ganz(r0 * mu / 100))) continue;
      const x = mu + z.einer([-1, 1]) * z.aus(3, Math.ceil(2 * v.sd)), ax = 100 * Math.abs(x - mu) / mu; if (Math.abs(ax - 100 * Math.abs(x - mu) / x) < 1.3) continue;
      const rk = z.einer([5, 10, 15, 20, 25, 30]); if (ganz(rk * mu / 100)) continue;
      const alt = z.einer(ZETTEL); if (alt.N === 12 && alt.h === h || alt.mu === mu) continue;
      /* Sendung: nw ist die kleinste Zahl an Drehs, das Fernsehen verlangt eine andere Sicherheit als die Zeitung */
      const g = z.einer(m.gs), level2 = z.einer(NIVEAUS.filter(L => L !== level)), nw = kleinstesN(h, g, level2), G2 = 0.0004; if (ab(nw, h, g) - level2 < G2 || level2 - ab(nw - 1, h, g) < G2) continue;
      const drei = 12 * g / h, unten = Math.ceil(drei); if (nw > 125 || nw - 4 < unten) continue;
      const n0 = zeit === 'reicht' ? nw + z.aus(0, Math.max(2, Math.round(nw / 9))) : z.aus(unten, nw - 4), soll2 = Math.max(0, nw - n0);
      const mehr = kleinstesN(h, g + 1, level2), falsch = kleinstesN(h, g, level); if (mehr - nw < 3 || Math.abs(falsch - nw) < 3) continue;
      const P2 = ab(n0, h, g), sek = z.einer([15, 20, 30, 40]); if (n0 === n || Math.abs(100 * ab(n0, h, g + 1) - 100 * P2) < 1.2 && zeit === 'knapp') continue;
      /* Nur nk Drehs: Wie viele Felder müssten gewinnen? */
      const nk = Math.round(nw * z.aus(50, 80) / 100); if (nk <= g || nk > 0.9 * n0) continue;
      let hk = h; while (hk < 12 && ab(nk, hk, g) < level2) hk++; if (hk === h || hk > 10 || ab(nk, hk, g) - level2 < G2 || level2 - ab(nk, hk - 1, g) < G2) continue;
      const lo = verlosung(z.aus(8, 20), z.aus(3, 9), z.aus(2, 3), z.einer(['alle', 'keiner', 'einer'])); if (lo.G > lo.L - 3 || lo.P < 0.03 || lo.P > 0.95 || Math.abs(lo.P - lo.mit) < 0.025) continue;
      const wahl = [z.aus(0, 2), z.aus(0, 1), z.aus(0, 1), z.aus(0, 1), z.aus(0, 2), z.aus(0, 1)]; if (wahl[4] === 1 && n0 * sek % 30) continue;
      return { preis: m, sicherheit, spanne, zeit, seed, n, hit: h, v, mu, level, dw, rw, soll1, r0, d0, P0, x, ax, rk, alt, g, level2, nw, n0, soll2, drei, mehr, falsch, P2, sek, nk, hk, lo, wahl };
    }
    throw new Error('Kein Zahlensatz: ' + [key, sicherheit, spanne, zeit, seed]);
  }
  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte, OFT); return ziehe(key, f.sicherheit, f.spanne, f.zeit, seed); }
  /* Was wirklich passiert: Jeder Dreh wird einzeln ausgelost, nichts wird geschönt */
  function erlebe(s) { const z = zufall(s.seed ^ 0x2545f491), folge = n => Array.from({ length: n }, () => z.r() < s.hit / 12); return { folge1: folge(s.n), folge2: folge(MAX) }; }
  const MAX = 300;   /* so viele Drehs passen höchstens in die Sendung */

  /* ---------- 2. Fragen ---------- */
  const proz = L => zahl(100 * L, 0) + NB + '%', stueck = (s, k) => `${zahl(k)} ${k === 1 ? s.preis.eins : s.preis.mz}`;
  const kurz = x => zahl(x, ganz(x) ? 0 : ganz(10 * x) ? 1 : 2);
  const KOMMA = 'Eine Kommazahl ist erlaubt.', RUND = 'Auf ganze Prozent gerundet genügt.', GANZ = 'Ganze Zahl.';
  function fragen(s) {
    const { v, n, hit, mu, spanne, d0, r0, P0, x, ax, rk, alt, g, level2, n0, drei, P2, sek, nk, hk, lo, wahl, preis: m } = s, { mz } = m, F = [], st = k => stueck(s, k), pt = `\\frac{${hit}}{12}`, qt = `\\frac{${12 - hit}}{12}`, pz = (P, k = 1) => `${tz(100 * P, k)}\\,\\%`;
    const neu = o => F.push({ wert: KLEIN, einheit: '%', tol: 0.6, hinweis: RUND, ...o, bekannt: o.bekannt.map(([wert, name]) => ({ wert, name })) });
    const STK = { tol: 0.01, hinweis: KOMMA }, W = (P, name) => [100 * P, 'die Wahrscheinlichkeit für ' + name];

    const mittel = [[n, 'die Zahl der Drehs'], [hit, 'die Zahl der Gewinnfelder']], im = `$\\mu=n\\cdot p=${n}\\cdot ${pt}=${mu}$`;
    [() => neu({ id: 'mittel', ...STK, einheit: mz, wer: 'zeitung', frage: `Ich schreibe über dein Rad. Wie viele ${mz} gehen an so einem Tag im Schnitt weg?`, soll: mu, bekannt: [...mittel, [n - mu, 'die durchschnittliche Zahl der Drehs ohne Gewinn']],
        tipp: 'Sie fragt nach dem Erwartungswert: Zahl der Drehs mal Trefferwahrscheinlichkeit.', weg: im, merke: `Im Schnitt gehen heute ${st(mu)} weg` }),
     () => neu({ id: 'tueten', ...STK, einheit: 'Tüten', wer: 'kellner', frage: `Ich packe jeden Gewinn in eine Tüte. Wie viele Tüten brauche ich heute im Schnitt?`, soll: mu, bekannt: [...mittel, [n - mu, 'die durchschnittliche Zahl der Drehs ohne Gewinn']],
        tipp: 'Sie fragt nach dem Erwartungswert: Zahl der Drehs mal Trefferwahrscheinlichkeit.', weg: im, merke: `Im Schnitt gehen heute ${st(mu)} weg` }),
     () => neu({ id: 'nieten', ...STK, einheit: 'Bonbons', wer: 'kasse', frage: 'Wer nichts gewinnt, bekommt von mir ein Bonbon. Wie viele Bonbons brauche ich heute im Schnitt?', soll: n - mu, bekannt: [...mittel, [mu, `die durchschnittliche Zahl der ${mz}`]],
        tipp: 'Sie fragt nach dem Erwartungswert, aber für die Drehs ohne Gewinn.', weg: `$${n}\\cdot ${qt}=${n - mu}$`, merke: `Im Schnitt ${zahl(n - mu)} Drehs ohne Gewinn, also ${st(mu)}` })][wahl[0]]();
    neu({ id: 'schwankung', tol: 0.051, hinweis: 'Eine Nachkommastelle genügt.', einheit: mz, wer: 'wirt', frage: `Mal sind es mehr ${mz}, mal weniger. Wie stark schwankt die Zahl von Tag zu Tag um den Durchschnitt?`, soll: v.sd, bekannt: [[v.sd ** 2, 'die Varianz, es fehlt noch die Wurzel'], [Math.sqrt(mu), 'die Wurzel aus dem Durchschnitt'], [mu, 'der Durchschnitt']],
      tipp: 'Er fragt nach der Standardabweichung $\\sigma$ der Binomialverteilung.', weg: `$\\sigma=\\sqrt{n\\cdot p\\cdot(1-p)}=\\sqrt{${n}\\cdot ${pt}\\cdot ${qt}}\\approx ${tz(v.sd, 2)}$`, merke: `Die Zahl der ${mz} schwankt um etwa ${zahl(v.sd, 1)} ($\\sigma$)` });
    const mind = Math.ceil(mu * (1 - rk / 100)), seite = x > mu ? 'über' : 'unter', dx = Math.abs(x - mu);
    [() => neu({ id: 'abweichung', wer: 'kasse', frage: `Gestern wurde genauso oft gedreht, und ${st(x)} gingen weg. Um wie viel Prozent liegt das ${seite} dem Durchschnitt?`, soll: ax, bekannt: [[dx, 'der Unterschied in Stück, noch nicht in Prozent'], [100 * dx / x, 'der Unterschied, verglichen mit gestern statt mit dem Durchschnitt'], [100 * x / mu, 'der Anteil von gestern am Durchschnitt'], [100 * dx / n, 'der Unterschied, verglichen mit der Zahl der Drehs']],
        tipp: 'Gesucht ist die relative Abweichung vom Erwartungswert.', weg: `$\\frac{${dx}}{${mu}}\\approx ${pz(dx / mu)}$`, merke: `Gestern waren es ${st(x)}, das sind ${zahl(ax, 1)}${NB}% ${seite} dem Durchschnitt` }),
     () => neu({ id: 'untergrenze', tol: 0, hinweis: GANZ, einheit: mz, wer: 'kasse', frage: `Ich nehme es nicht so genau: Für mich stimmt der Durchschnitt noch, wenn heute höchstens ${rk}${NB}% weniger weggehen. Wie viele ${mz} müssten es dann mindestens sein?`, soll: mind, bekannt: [[mu * rk / 100, 'die erlaubte Abweichung'], [mind - 1, 'schon ein Stück zu wenig'], [Math.floor(mu * (1 + rk / 100)), 'die Grenze nach oben']],
        tipp: `Zieh ${rk}${NB}% vom Durchschnitt ab und überlege, in welche Richtung gerundet wird.`, weg: `$${mu}-${tz(rk / 100)}\\cdot ${mu}=${tz(mu * (1 - rk / 100))}$, aufgerundet ${zahl(mind)}. Mit ${zahl(mind - 1)} wären es schon mehr als ${rk}${NB}% weniger.`, merke: `Höchstens ${rk}${NB}% weniger als im Schnitt: mindestens ${st(mind)}` })][wahl[1]]();
    const [a, b] = [mu - d0, mu + d0], proz0 = spanne === 'prozent', ansage = `„Heute gehen ${st(mu)} weg, höchstens ${proz0 ? `${r0}${NB}%` : zahl(d0)} mehr oder weniger.“`, innen = `$P(${a}\\le X\\le ${b})`, gr = proz0 ? `${r0}${NB}% von ${mu} sind ${zahl(r0 * mu / 100, ganz(10 * r0 * mu / 100) ? 1 : 2)}, also höchstens ${d0} Stück. ` : '';
    const nah = [W(um(v, mu, d0 - 1), `weniger als ${d0} Stück Abweichung`), W(v.zwischen(a, b - 1), `${a} bis ${b - 1} ${mz}`), W(v.zwischen(a + 1, b), `${a + 1} bis ${b} ${mz}`), W(v.bis(b), `höchstens ${st(b)}`), W(v.ab(a), `mindestens ${st(a)}`), W(um(v, mu, d0 + 1), `bis zu ${d0 + 1} Stück Abweichung`)], SIG = 'Gesucht ist eine Umgebung des Erwartungswerts. Was ist die kleinste, was die größte Zahl, die noch passt?';
    [() => neu({ id: 'umgebung', wert: GROSS, wer: 'zeitung', frage: `Mein erster Entwurf: ${ansage} Mit welcher Wahrscheinlichkeit stimmt das heute Abend?`, soll: 100 * P0, bekannt: [...nah, W(1 - P0, 'eine falsche Schlagzeile')], tipp: SIG,
        weg: `${gr}${innen}\\approx ${pz(P0)}$ mit $n=${n}$ und $p=${pt}$`, merke: `Höchstens ${proz0 ? r0 + NB + '%' : zahl(d0)} Abweichung: ${pct(P0)}` }),
     () => neu({ id: 'berichtigung', wert: GROSS, wer: 'zeitung', frage: `Mein erster Entwurf: ${ansage} Mit welcher Wahrscheinlichkeit muss ich das morgen berichtigen?`, soll: 100 * (1 - P0), bekannt: [W(P0, 'eine richtige Schlagzeile'), ...nah.map(([P, t]) => [100 - P, `das Gegenteil von „${t.replace(/^die Wahrscheinlichkeit für /, '')}“`]), W(v.bis(a - 1), `weniger als ${st(a)}`), W(v.ab(b + 1), `mehr als ${st(b)}`)], tipp: SIG + ' Berichtigt wird im anderen Fall.',
        weg: `${gr}$1-P(${a}\\le X\\le ${b})\\approx 1-${tz(P0, 4)}$, also ${pct(1 - P0)}, mit $n=${n}$ und $p=${pt}$`, merke: `Höchstens ${proz0 ? r0 + NB + '%' : zahl(d0)} Abweichung: ${pct(P0)}` })][wahl[3]]();

    /* ab hier die Sendung */
    const mz0 = n0 * hit / 12;
    [() => neu({ id: 'live', zwei: true, ...STK, einheit: 'Gewinne', wer: 'mod', frage: `Für die Sendung sind ${n0} Drehs geplant. Mit wie vielen Gewinnen kann ich dabei im Schnitt rechnen?`, soll: mz0, bekannt: [[n0 - mz0, 'die durchschnittliche Zahl der Drehs ohne Gewinn'], [mu, 'der Durchschnitt vom Sonntag'], [g, 'die Zahl, die das Fernsehen verlangt']],
        tipp: 'Er fragt nach dem Erwartungswert für die Sendung.', weg: `$\\mu=${n0}\\cdot ${pt}${ganz(100 * mz0) ? '=' : '\\approx '}${tz(mz0, 2)}$`, merke: `In ${n0} Drehs gibt es im Schnitt ${kurz(mz0)} Gewinne` }),
     () => neu({ id: 'minuten', zwei: true, ...STK, einheit: 'Minuten', wer: 'mod', frage: 'Ich muss meine Sprüche planen. Wie viele Minuten Sendezeit sind bisher für das Rad vorgesehen?', soll: n0 * sek / 60, bekannt: [[n0 * sek, 'die Zeit in Sekunden'], [n0, 'die Zahl der Drehs'], [g * sek / 60, 'die Zeit nur für die verlangten Gewinne']],
        tipp: `Alle geplanten Drehs zählen, jeder dauert ${sek} Sekunden.`, weg: `$${n0}\\cdot ${sek}:60=${tz(n0 * sek / 60)}$`, merke: `Geplant sind ${kurz(n0 * sek / 60)} Minuten für ${n0} Drehs` }),
     () => neu({ id: 'dreisatz', zwei: true, ...STK, einheit: 'Drehs', wer: 'mod', frage: `Das Fernsehen will ${g} Gewinne sehen. Wie viele Drehs braucht es dafür im Schnitt?`, soll: drei, bekannt: [[g * hit / 12, `der Durchschnitt bei nur ${g} Drehs`], [n0, 'die Zahl der geplanten Drehs'], [12 * g, 'der Wert, wenn nur ein Feld gewinnt']],
        tipp: `Gesucht ist die Zahl der Drehs, deren Erwartungswert ${g} ist.`, weg: `$n\\cdot ${pt}=${g}$, also $n=${g}:${pt}=${tz(drei)}$`, merke: `Für ${g} Gewinne braucht es im Schnitt ${kurz(drei)} Drehs` })][wahl[4]]();
    /* Rückblick des Festwirts */
    const { N, h, mu: ma, sd } = alt, q = sd * sd / ma, zet = `Aus $\\mu=n\\cdot p$ und $\\sigma^2=n\\cdot p\\cdot(1-p)$ folgt $\\sigma^2=\\mu\\cdot(1-p)$, also $1-p=${tz(sd)}^2:${ma}\\approx ${tz(q, 3)}$ und $p\\approx ${tz(1 - q, 3)}$.`;
    [() => neu({ id: 'felder', zwei: true, zettel: true, wert: GROSS, einheit: 'Felder', tol: 0, hinweis: GANZ, wer: 'wirt', frage: `In der Sendung will ich auch vom Rad im vorigen Jahr erzählen. Davon habe ich nur noch diesen Zettel. Wie viele der ${N} Felder haben damals gewonnen?`, soll: h, bekannt: [[N - h, 'die Zahl der Felder ohne Gewinn'], [N, 'die Zahl aller Felder']],
        tipp: 'Gesucht ist die Trefferwahrscheinlichkeit $p$. Schreib die Formeln für $\\mu$ und $\\sigma$ auf und setz die eine in die andere ein.', weg: `${zet} Das sind $${N}\\cdot ${tz(1 - q, 3)}\\approx ${h}$ Felder.`, merke: `Voriges Jahr gewannen ${h} von ${N} Feldern` }),
     () => neu({ id: 'drehs', zwei: true, zettel: true, wert: GROSS, einheit: 'Drehs', tol: Math.ceil(0.012 * alt.n), hinweis: 'Kleine Abweichungen durch Runden sind erlaubt.', wer: 'wirt', frage: `In der Sendung will ich auch vom Rad im vorigen Jahr erzählen. Davon habe ich nur noch diesen Zettel. Wie oft wurde damals am Tag gedreht?`, soll: alt.n, bekannt: [[ma / q, 'der Wert, wenn man $p$ und $1-p$ verwechselt'], [ma * N, 'der Wert, wenn nur ein Feld gewinnt']],
        tipp: 'Gesucht ist die Versuchsanzahl $n$. Bestimme zuerst die Trefferwahrscheinlichkeit $p$ aus $\\mu$ und $\\sigma$.', weg: `${zet} Das sind ${h} von ${N} Feldern, und $n=${ma}:\\frac{${h}}{${N}}=${alt.n}$.`, merke: `Voriges Jahr gab es am Tag ${zahl(alt.n)} Drehs` })][wahl[2]]();
    const { L, G, z, art, P: Pl, mit } = lo, wer = z === 2 ? 'Zwei' : 'Drei', bruch = o => reihe(0, z - 1).map(i => `\\frac{${o - i}}{${L - i}}`).join('\\cdot '), nl = L - G, Pk = verlosung(L, G, z, 'keiner').P, Pa = verlosung(L, G, z, 'alle').P;
    neu({ id: 'verlosung', zwei: true, wer: 'kellner', frage: `Für das Kamerateam habe ich eine Trommel mit ${L} Losen, davon sind ${G} Gewinne. ${wer} Leute ziehen je ein Los und behalten es. Wie wahrscheinlich ${art === 'alle' ? `gewinnen alle ${z === 2 ? 'zwei' : 'drei'}` : art === 'keiner' ? 'gewinnt niemand von ihnen' : 'gewinnt wenigstens eine Person'}?`, soll: 100 * Pl,
      bekannt: [[100 * mit, 'der Wert, wenn jedes Los nach dem Ziehen zurück in die Trommel kommt'], W(1 - Pl, 'das Gegenteil'), ...(art === 'alle' ? [] : [W(Pa, 'lauter Gewinne')]), ...(art === 'keiner' ? [] : [W(Pk, 'lauter Nieten')]), W(G / L, 'einen Gewinn beim ersten Los')],
      tipp: `Der Binomial-Rechner passt hier nicht: Fehlt ein Los, ändert sich die Chance für das nächste. Rechne Zug für Zug${art === 'einer' ? ' mit dem Gegenereignis' : ''}.`,
      weg: art === 'einer' ? `Niemand gewinnt: $${bruch(nl)}\\approx ${tz(Pk, 4)}$. Also $1-${tz(Pk, 4)}\\approx ${pz(Pl)}$.` : `$${bruch(art === 'alle' ? G : nl)}\\approx ${pz(Pl)}$`, merke: `Verlosung: ${art === 'alle' ? `alle ${z} gewinnen` : art === 'keiner' ? 'niemand gewinnt' : 'wenigstens ein Gewinn'} mit ${pct(Pl)}, ohne Zurücklegen` });
    const vz = verteilung(n0, hit / 12), nz = proz(level2);
    [() => neu({ id: 'chance', zwei: true, wert: GROSS, wer: 'regie', frage: `Ich brauche mindestens ${g} Gewinne. Mit welcher Wahrscheinlichkeit bekomme ich sie in den ${n0} Drehs, die geplant sind?`, soll: 100 * P2, bekannt: [W(vz.genau(g), `genau ${g} Gewinne`), W(vz.ab(g + 1), `mehr als ${g} Gewinne`), W(vz.bis(g), `höchstens ${g} Gewinne`), W(1 - P2, `weniger als ${g} Gewinne`)],
        tipp: `Gesucht ist $P(X\\ge ${g})$. Nach oben ist erst bei ${n0} Gewinnen Schluss.`, weg: `$P(X\\ge ${g})\\approx ${pz(P2)}$ mit $n=${n0}$ und $p=${pt}$`, merke: `${n0} Drehs: mindestens ${g} Gewinne mit ${pct(P2)}` }),
     () => neu({ id: 'rad', zwei: true, wert: GROSS, einheit: 'Felder', tol: 0, hinweis: GANZ, wer: 'regie', frage: `Überzieht der Sport davor, bleiben nur ${nk} Drehs. Wie viele der 12 Felder müssten dann mindestens gewinnen, damit es mit einer Wahrscheinlichkeit von mindestens ${nz} wenigstens ${g} Gewinne gibt?`, soll: hk, bekannt: [[hit, 'die Zahl der Gewinnfelder, die das Rad jetzt hat'], [hk - hit, 'nur die Zahl, die dazukommt']],
        tipp: `Gesucht ist das kleinste $p$, mit dem $P(X\\ge ${g})\\ge ${tz(level2)}$ gilt. Nimm Feld für Feld dazu.`, weg: `Mit $n=${nk}$: Für $p=\\frac{${hk - 1}}{12}$ ist $P(X\\ge ${g})\\approx ${pz(ab(nk, hk - 1, g), 2)}$, das genügt nicht. Für $p=\\frac{${hk}}{12}$ sind es $${pz(ab(nk, hk, g), 2)}$.`, merke: `Bei nur ${nk} Drehs müssten ${hk} Felder gewinnen` })][wahl[5]]();
    return F;
  }
  const rueckmeldung = (f, w) => Kern.rueckmeldung(f, w, { schreibe: (x, q) => zahl(x, ganz(Math.abs(x)) ? 0 : 1) + NB + q.einheit, nah: (q, x) => q.einheit === '%' ? (ganz(x) ? 0.5 : 0.1) : q.id === 'drehs' ? q.tol : q.id === 'schwankung' ? 0.06 : 0.011,
    knapp: (q, x) => q.einheit === '%' && Math.abs(x - q.soll) <= 1.5 ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : q.id === 'schwankung' && Math.abs(x - q.soll) <= 0.15 ? 'Das ist knapp daneben. Runde erst am Ende.' : (q.id === 'rad' || q.id === 'felder') && Math.abs(x - q.soll) <= 1 ? 'Das ist knapp daneben. Prüfe auch die Zahlen direkt daneben.' : '' });

  /* ---------- 3. Entscheidungen ----------
     Sehr gut: die kleinste Zusage oder Buchung, die das verlangte Niveau erreicht. Brauchbar: Sie erreicht es, ist aber etwas zu groß. Gewertet wird nie der Zufall. */
  /* Spanne in Stück zu einer Eingabe k (Stück oder Prozent) */
  const inStueck = (s, k) => s.spanne === 'prozent' ? Math.floor(k * s.mu / 100 + 1e-7) : k;
  function werte1(s, k) {
    const d = inStueck(s, k), P = um(s.v, s.mu, d);
    return { k, d, a: Math.max(0, s.mu - d), b: Math.min(s.n, s.mu + d), P, genug: d >= s.dw, stufe: k === s.soll1 ? 'gut' : d >= s.dw && d <= s.dw + 1 ? 'brauchbar' : 'daneben' };
  }
  function werte2(s, x) { const n = s.n0 + x, d = x - s.soll2; return { x, n, P: ab(n, s.hit, s.g), genug: n >= s.nw, stufe: d === 0 ? 'gut' : d > 0 && d <= 2 ? 'brauchbar' : 'daneben' }; }

  const vonHundert = (P, was) => { const r = Math.round(100 * P); return r < 1 ? `in weniger als einem von 100 Fällen` : r === 1 ? `an etwa einem von 100 ${was}` : `an etwa ${r} von 100 ${was}`; }, gross = t => t[0].toUpperCase() + t.slice(1);
  const breite = (s, k) => s.spanne === 'prozent' ? `${zahl(k)}${NB}%` : zahl(k);
  function bericht1(s, e, h) {
    const { mu, v, n, dw, rw, soll1, level, spanne } = s, in_ = h >= e.a && h <= e.b, L = proz(level), pr = spanne === 'prozent', st = k => stueck(s, k), zwei = 2 * v.sd, ist2 = !pr ? e.k === Math.floor(zwei) || e.k === Math.round(zwei) : e.k === Math.floor(100 * zwei / mu) || e.k === Math.round(100 * zwei / mu);
    const kopf = e.stufe === 'gut' ? 'Genau die richtige Spanne.' : e.stufe === 'brauchbar' ? 'Die Zusage ist sicher genug, aber etwas zu weit.' : e.genug ? 'Die Zusage ist sicher, sagt aber wenig aus.' : 'Diese Zusage ist zu gewagt.';
    const wahl = `Du hast zugesagt: ${st(mu)}, höchstens ${breite(s, e.k)} mehr oder weniger, also ${zahl(e.a)} bis ${st(e.b)}. Die Zeitung verlangt ${L}, deine Spanne stimmt ${e.genug ? '' : 'nur '}mit ${pct(e.P)}.${e.stufe !== 'gut' && ist2 && level !== 0.95 ? ` Zwei Standardabweichungen passen zu 95${NB}%, nicht zu ${L}.` : ''}`;
    let satz = `Heute gingen ${st(h)} weg. ${in_ ? 'Die Schlagzeile stimmt.' : 'Die Schlagzeile stimmt nicht.'}`;
    if (!in_ && e.genug) satz += ` Das war Pech und passiert auch bei einer guten Zusage, ${vonHundert(1 - e.P, 'Tagen')}.`;
    if (in_ && !e.genug) satz += ` Das war Glück: ${gross(vonHundert(1 - e.P, 'Tagen'))} geht diese Zusage schief.`;
    const zeilen = [...new Set([soll1 - 1, soll1, e.k])].filter(k => k >= 0).sort((x, y) => x - y).map(k => { const w = werte1(s, k); return [`höchstens ${breite(s, k)}`, `${zahl(w.a)} bis ${zahl(w.b)}`, pct(w.P, 2), k < soll1 ? 'zu unsicher' : k === soll1 ? 'genau richtig' : 'weiter als nötig', k === e.k ? 'deine' : k === soll1 ? 'sgut' : '']; });
    const rechnung = `Probiere mit $n=${n}$ und $p=\\frac{${s.hit}}{12}$ symmetrische Grenzen um $\\mu=${mu}$: $P(${mu - dw + 1}\\le X\\le ${mu + dw - 1})\\approx ${tz(um(v, mu, dw - 1), 4)}$ genügt nicht, $P(${mu - dw}\\le X\\le ${mu + dw})\\approx ${tz(um(v, mu, dw), 4)}$ genügt.${pr ? ` Das sind ${dw} Stück, und $${dw}:${mu}${ganz(1000 * dw / mu) ? '=' : '\\approx '}${tz(100 * dw / mu, 1)}\\,\\%$${ganz(100 * dw / mu) ? '.' : `, aufgerundet ${rw}${NB}%.`}` : ''} Zum Vergleich: $\\sigma\\approx ${tz(v.sd, 1)}$.`;
    return { kopf, wahl, satz, titel: `Welche Spanne reicht? Verlangt: ${L}`, spalten: ['Abweichung', s.preis.mz, 'stimmt mit', ''], zeilen, rechnung };
  }
  function bericht2(s, e, h) {
    const { n0, nw, g, hit, level2, soll2, drei, sek } = s, ok = h >= g, L = proz(level2), dz = k => k === 1 ? 'einen Dreh' : `${zahl(k)} Drehs`, zuviel = e.x - soll2, zeit = k => k * sek < 120 ? `${zahl(k * sek)} Sekunden` : `${zahl(k * sek / 60, ganz(k * sek / 60) ? 0 : 1)} Minuten`;
    const kopf = e.stufe === 'gut' ? (soll2 ? 'Genau die richtige Sendezeit.' : 'Richtig, die geplante Zeit genügt.') : e.stufe === 'brauchbar' ? 'Sicher genug, aber etwas zu lang.' : e.genug ? 'Sicher, aber viel zu lang.' : 'So ist die Sendung zu unsicher.';
    const wahl = `Du hast ${e.x ? dz(e.x) : 'nichts'} dazugebucht, zusammen ${zahl(e.n)} Drehs. Das Fernsehen verlangt ${L}, mindestens ${zahl(g)} Gewinne gibt es damit ${e.genug ? '' : 'nur '}mit ${pct(e.P)}.${zuviel > 0 ? ` ${gross(zeit(zuviel))} Sendezeit hättest du sparen können.` : ''}${!e.genug && Math.abs(e.n - drei) < 2.5 ? ` ${zahl(e.n)} Drehs reichen nur im Schnitt, also oft auch nicht.` : ''}`;
    let satz = `In der Sendung gab es ${h === 1 ? 'einen Gewinn' : `${zahl(h)} Gewinne`}, verlangt waren mindestens ${zahl(g)}. ${ok ? 'Die Regisseurin strahlt.' : 'Die Regisseurin tobt.'}`;
    if (!ok && e.genug) satz += ` Das war Pech und passiert auch bei einer guten Buchung, ${vonHundert(1 - e.P, 'Abenden')}.`;
    if (ok && !e.genug) satz += ` Das war Glück: ${gross(vonHundert(1 - e.P, 'Abenden'))} reicht diese Buchung nicht.`;
    const zeilen = [...new Set([n0, nw - 1, nw, e.n])].sort((x, y) => x - y).map(n => [`${zahl(n)} Drehs${n === n0 ? ' (geplant)' : ''}`, pct(ab(n, hit, g), 2), n < nw ? 'zu unsicher' : n === nw ? 'reicht gerade' : n === n0 ? 'reicht' : 'mehr als nötig', n === e.n ? 'deine' : n === Math.max(nw, n0) ? 'sgut' : '']);
    const rechnung = `Das kleinste $n$ mit $P(X\\ge ${g})\\ge ${tz(level2)}$ bei $p=\\frac{${hit}}{12}$ ist $n=${nw}$. ${soll2 ? `Es fehlten $${nw}-${n0}=${soll2}$ Drehs.` : `Geplant waren ${n0}, das genügt schon.`} Im Schnitt genügen $${g}:\\frac{${hit}}{12}=${tz(drei)}$ Drehs, sicher genug ist das nicht.`;
    return { kopf, wahl, satz, titel: `Wie viele Drehs braucht es? Verlangt: ${L}`, spalten: ['Drehs', `mindestens ${g} Gewinne`, ''], zeilen, rechnung };
  }

  return { LEUTE, FAELLE, OFT, PREISE, MAX, ziehe, partie, erlebe, fragen, rueckmeldung, werte1, werte2, bericht1, bericht2, inStueck, stueck, proz };
})();
if (typeof module !== 'undefined') module.exports = Sendung;
