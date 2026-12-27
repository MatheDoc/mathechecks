'use strict';
/* Die Preisfrage, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js, ../../velotec-gemeinsam/kosten.js und ../markt.js.
   Teil 1, nur Graphen: Markt heute (s.h) und zur neuen Saison (s.n), dasselbe Angebot. Teil 2, ein Jahr später: Markt mit Termen (s.m). Mengen in Tausend Stück. */
const Preisfrage = (() => {
  const { EPS, NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { MODELLE, zieh } = Konzern;
  const g2 = x => zahl(x, Math.abs(x - Math.round(x)) < .005 ? 0 : 2), tsd = (x, n = 2) => (n === 2 ? g2(x) : zahl(x, n)) + NB + 'Tausend', preis = (p, n) => eur(p, n), geld = x => zahl(x, 0) + NB + 'Tsd. €';
  /* nachfrage: Zur neuen Saison steigt oder sinkt sie. deckel: Der Preisdeckel liegt unter dem Gleichgewichtspreis (luecke) oder darüber (hoch), dann ändert er nichts. form: Terme in Teil 2 */
  const FAELLE = { nachfrage: ['steigt', 'sinkt'], deckel: ['luecke', 'hoch'], form: ['quadrat', 'e'] };
  const LEUTE = { vertrieb: 'Vertriebsleiterin', logistik: 'Logistikchefin', controller: 'Controller', markt: 'Marktforscherin', einkauf: 'Einkäufer', ministerin: 'Ministerin' };

  /* ---------- Entscheidung 1: Katalogpreis für die neue Saison ---------- */
  function werteKatalog(s, v) {
    const { N, A, pG } = s.n, xN = N.menge(v), xA = v > A.p(0) ? A.menge(v) : 0, ab = Math.abs(v - pG);
    return { v, xN, xA, luecke: xN - xA, stufe: ab <= Math.max(1, .03 * pG) + EPS ? 'gut' : ab <= Math.max(2, .08 * pG) + EPS ? 'brauchbar' : 'daneben' };
  }
  /* ---------- Entscheidung 2: Importmenge. Verkauft wird höchstens s.fehlt (Nachfrage minus Angebot zum geltenden Preis s.P) ---------- */
  function werteImport(s, v) {
    const weg = Math.min(v, s.fehlt), rest = Math.max(0, v - s.fehlt), G = weg * s.P - v * s.kI, ab = Math.abs(v - s.fehlt), e = { v, weg, rest, offen: s.fehlt - weg, G };
    if (s.deckel === 'hoch') return { ...e, stufe: v === 0 ? 'gut' : 'daneben' };
    return { ...e, stufe: ab <= Math.max(.02, .01 * s.fehlt) + EPS ? 'gut' : ab <= .05 * s.fehlt + EPS ? 'brauchbar' : 'daneben' };
  }

  function ziehe(key, nachfrage, deckel, form, seed) {
    const modell = MODELLE.find(m => m.key === key), z = zufall(seed), zw = (lo, hi) => lo + (hi - lo) * z.r(), fern = (x, L, d) => L.every(y => Math.abs(x / y - 1) > d);
    for (let i = 0; i < 200000; i++) {
      /* Teil 1: gleiches Angebot, andere Nachfrage */
      const f1 = z.einer(['quadrat', 'e']), h = zieh(z, modell, f1); if (!h) continue;
      const n = zieh(z, modell, f1, h.A); if (!n || (nachfrage === 'steigt') !== (n.pG > h.pG) || Math.abs(n.pG / h.pG - 1) < .15) continue;
      const hoehe = Math.max(h.N.p(0), n.N.p(0)), breite = Math.max(h.xS, n.xS); if (hoehe > 1.6 * Math.min(h.N.p(0), n.N.p(0)) || breite > 1.7 * Math.min(h.xS, n.xS)) continue;
      if (h.A.E && h.A.c < 1.1 * hoehe) continue;   /* das Angebot erreicht jeden Preis im Bild */
      /* die Nachfrage liegt überall höher oder überall tiefer */
      let klar = true; for (let k = 0; k <= 20; k++) if ((n.N.p(k / 20 * Math.min(h.xS, n.xS)) > h.N.p(k / 20 * Math.min(h.xS, n.xS))) !== (nachfrage === 'steigt')) klar = false; if (!klar) continue;
      /* Teil 2 */
      const m = zieh(z, modell, form); if (!m || !fern(m.pG, [h.pG, n.pG], .04)) continue;
      const D = Math.round(m.pG * (deckel === 'luecke' ? zw(.6, .88) : zw(1.12, 1.35))), P = deckel === 'luecke' ? D : m.pG; if (D <= m.A.p(0) * 1.15 || D > .9 * m.N.p(0)) continue;
      const xN = m.N.menge(D), xA = m.A.menge(D), fehlt = deckel === 'luecke' ? xN - xA : 0; if (Math.abs(xN - xA) < .15 * m.xG) continue;
      const kI = Math.round(P * zw(.4, .7)), s = { modell, nachfrage, deckel, form, seed, h, n, m, D, P, xN, xA, fehlt, kI };
      /* Fragen: Überschuss heute zum Preis P0 (Graph), Zahlungsbereitschaft bei x0, liegen gebliebene Helme zum Preis P1 über dem Gleichgewicht */
      const st = modell.hoch[1] > 200 ? 10 : 5, runter = z.einer([true, false]), P0 = Math.round(h.pG * (runter ? zw(.6, .85) : zw(1.15, 1.4)) / st) * st; if (P0 <= 1.1 * h.A.p(0) || P0 > .85 * h.N.p(0)) continue;
      const u0 = h.N.menge(P0) - h.A.menge(P0); if (runter !== u0 > 0 || Math.abs(u0) < .15 * h.xS) continue;
      const sx = modell.satt[0] > 200 ? 20 : modell.satt[0] > 100 ? 10 : 2, x0 = Math.round(zw(.2, .8) * m.xS / sx) * sx, P1 = Math.round(m.pG * zw(1.1, 1.4)); if (Math.abs(x0 / m.xG - 1) < .12 || x0 <= 0) continue;
      if (P1 > .92 * m.N.p(0) || P1 === D || Math.abs(P1 / D - 1) < .05) continue; const u1 = m.A.menge(P1) - m.N.menge(P1); if (u1 < .15 * m.xG || deckel === 'hoch' && Math.abs(u1 / (xA - xN) - 1) < .06) continue;
      Object.assign(s, { P0, u0, runter, x0, P1, u1, xM: 1.06 * breite, hi: 1.08 * hoehe, xM2: 1.06 * m.xS, hi2: 1.08 * m.N.p(0), wahl: [z.aus(0, 1), z.aus(0, 1)] });
      /* naheliegende falsche Werte bringen keine Punkte */
      if ([h.pG, n.N.p(0) / 2, (n.N.p(0) + n.A.p(0)) / 2, P0, n.N.p(0), n.A.p(0)].some((x, k) => (k !== 1 && k !== 2) && werteKatalog(s, x).stufe !== 'daneben')) continue;
      if ([xN, xA, Math.abs(m.xG - xA), Math.abs(xN - m.xG), m.xG, u1, xN + xA, ...(deckel === 'hoch' ? [xA - xN] : [0])].some(x => werteImport(s, x).stufe !== 'daneben')) continue;
      return s;
    }
    throw new Error('Kein Zahlensatz: ' + [key, nachfrage, deckel, form, seed]);
  }
  /* „hoch“ kommt halb so oft vor wie „luecke“ */
  const partie = (key, seed, wunsch, letzte) => { const v = Kern.fall(FAELLE, seed, wunsch, letzte, f => f.deckel === 'luecke' ? 2 : 1); return ziehe(key, v.nachfrage, v.deckel, v.form, seed); };

  /* ---------- Rechenwege ---------- */
  /* Menge zum Preis P aus einer Funktion: Gleichung und Lösung */
  const wegMenge = (p, P, x, name) => p.E ? `$${p.formel}=${tz(P, 2)}$, also $e^{-${tz(p.k)}x}=${tz((P - p.c) / p.E, 4)}$ und $${name}=\\frac{\\ln(${tz((P - p.c) / p.E, 4)})}{-${tz(p.k)}}\\approx ${tz(x, 2)}$` : `$${p.formel}=${tz(P, 2)}$, also $${name}\\approx ${tz(x, 2)}$`;
  const wegG = m => { const { N, A, xG, pG } = m; return `Gleichsetzen: $${N.formel}=${A.formel}$. ${N.E ? `Die Terme mit $e$ zusammenfassen: $${tz(N.E - A.E)}e^{-${tz(N.k)}x}=${tz(A.c - N.c)}$, also $x_G=\\frac{\\ln(${tz((A.c - N.c) / (N.E - A.E), 4)})}{-${tz(N.k)}}\\approx ${tz(xG, 2)}$.` : `Lösung mit $x>0$: $x_G\\approx ${tz(xG, 2)}$.`} Einsetzen: $p_N(${tz(xG, 2)})\\approx ${tz(pG, 2)}$.`; };

  /* ---------- Acht Fragen: drei zu den Graphen von heute, fünf zu den Termen (zwei: true) ---------- */
  function fragen(s) {
    const { h, m, P0, u0, runter, x0, P1, u1, modell: { name, mz } } = s, F = [], Pr = (wert, na) => ({ wert, name: na, art: 'p' }), X = (wert, na) => ({ wert, name: na, art: 'x' }), T = 'Tausend Stück', E = '€';
    const H = h.N.p(0), xn0 = h.N.menge(P0), xa0 = h.A.menge(P0), xn1 = m.N.menge(P1), xa1 = m.A.menge(P1);
    const bek = [Pr(H, 'der Preis, ab dem niemand mehr kauft'), Pr(h.A.p(0), 'der Preis, bis zu dem kein Hersteller anbietet'), Pr(h.pG, 'der heutige Marktpreis'), X(h.xS, 'die Menge, die beim Verschenken weggeht'), X(h.xG, 'die Menge, die heute verkauft wird'), X(xn0, 'nur die nachgefragte Menge'), X(xa0, 'nur die angebotene Menge')];
    const bek2 = [Pr(m.N.p(0), 'der Preis, ab dem niemand mehr kauft'), Pr(m.A.c, m.A.E ? 'nur die Zahl ohne $e$-Funktion' : 'der Preis, bis zu dem kein Hersteller anbietet'), Pr(m.A.p(0), 'der Preis, bis zu dem kein Hersteller anbietet'), Pr(m.N.p(x0), 'der Preis aus einer anderen Frage'), Pr(m.A.p(x0), 'der Preis der Hersteller, nicht der Käufer'), Pr(m.xG, 'die Menge, nicht der Preis'),
      X(xn1, 'nur die nachgefragte Menge'), X(xa1, 'nur die angebotene Menge'), X(xa1 - m.xG, 'nur der Abstand zur Menge auf dem ausgeglichenen Markt'), X(m.xG, 'die Menge auf dem ausgeglichenen Markt')];
    const neu = (id, einheit, o) => { const zwei = F.length > 2; F.push({ id, zwei, wert: KLEIN, einheit, bekannt: (zwei ? bek2 : bek).filter(b => b.art === (einheit === T ? 'x' : 'p')), ...o }); }, grob = 'So genau, wie es das Diagramm zulässt.';

    /* ----- Teil 1 ----- */
    [() => neu('oben', E, { wer: 'vertrieb', soll: H, tol: .035 * s.hi, hinweis: grob, frage: `Wie weit können wir es heute treiben? Ab welchem Preis kauft überhaupt niemand mehr einen ${name}?`,
        tipp: 'Sie sucht den Höchstpreis. Das ist der $y$-Achsenabschnitt der Nachfrage.', weg: `Bei der Menge 0 liegt der Graph der Nachfrage auf der Höhe $${tz(H)}$.`, merke: `Ab ${preis(H)} kauft heute niemand mehr` }),
     () => neu('unten', E, { wer: 'vertrieb', soll: h.A.p(0), tol: .035 * s.hi, hinweis: grob, frage: `Billig geht auch nur bis zu einer Grenze. Unter welchem Preis bietet überhaupt kein Hersteller mehr einen ${name} an?`,
        tipp: 'Sie sucht den Mindestangebotspreis. Das ist der $y$-Achsenabschnitt des Angebots.', weg: `Bei der Menge 0 liegt der Graph des Angebots auf der Höhe $${tz(h.A.p(0))}$.`, merke: `Unter ${preis(h.A.p(0))} bietet niemand an` })][s.wahl[0]]();
    neu('satt', T, { wer: 'logistik', soll: h.xS, tol: .035 * s.xM, hinweis: grob, frage: `Mal angenommen, wir verschenken sie: Wie viele ${mz} würden uns die Leute heute höchstens abnehmen?`,
      tipp: 'Sie sucht die Sättigungsmenge. Beim Verschenken ist der Preis 0.', weg: `Der Graph der Nachfrage trifft die $x$-Achse bei $x\\approx ${tz(h.xS, 0)}$.`, merke: `Verschenkt gingen etwa ${tsd(h.xS, 0)} weg` });
    neu(runter ? 'fehlen' : 'liegen', T, { wer: 'controller', soll: Math.abs(u0), tol: .05 * s.xM, hinweis: grob, frage: runter ? `Eine Kette will den ${name} schon heute für ${preis(P0)} verkaufen. Wie viele Helme würden zu diesem Preis fehlen?` : `Eine Kette will schon heute ${preis(P0)} für den ${name} verlangen. Wie viele Helme würden zu diesem Preis liegen bleiben?`,
      tipp: `Er sucht den ${runter ? 'Nachfrageüberschuss' : 'Angebotsüberschuss'}. Lies auf der Höhe dieses Preises beide Mengen ab.`, weg: `Auf der Höhe $${P0}$ liest man ab: nachgefragt etwa $${tz(xn0, 0)}$, angeboten etwa $${tz(xa0, 0)}$. Unterschied: etwa $${tz(Math.abs(u0), 0)}$ Tausend Stück.`, merke: `Heute zu ${preis(P0)}: etwa ${tsd(Math.abs(u0), 0)} ${runter ? 'fehlen' : 'bleiben liegen'}` });

    /* ----- Teil 2 ----- */
    const cent = 'Auf ganze Cent gerundet.';
    [() => neu('hoechst', E, { wer: 'controller', soll: m.N.p(0), tol: .01, frage: `Mit Termen rechnet es sich leichter. Fangen wir an: Ab welchem Preis kauft jetzt niemand mehr einen ${name}?`,
        tipp: 'Er sucht den Höchstpreis $p_N(0)$.', weg: m.N.E ? `$p_N(0)=${tz(m.N.E)}\\cdot e^0-${tz(-m.N.c)}=${tz(m.N.p(0))}$` : `$p_N(0)=${tz(m.N.p(0))}$`, merke: `Ab ${preis(m.N.p(0))} kauft niemand mehr` }),
     () => neu('mindest', E, { wer: 'controller', soll: m.A.p(0), tol: .01, frage: `Mit Termen rechnet es sich leichter. Fangen wir an: Unter welchem Preis bietet jetzt kein Hersteller mehr einen ${name} an?`,
        tipp: 'Er sucht den Mindestangebotspreis $p_A(0)$.', weg: m.A.E ? `$p_A(0)=${tz(m.A.c)}-${tz(-m.A.E)}\\cdot e^0=${tz(m.A.p(0))}$` : `$p_A(0)=${tz(m.A.p(0))}$`, merke: `Unter ${preis(m.A.p(0))} bietet niemand an` })][s.wahl[1]]();
    neu('bereit', E, { wer: 'vertrieb', soll: m.N.p(x0), tol: .05, hinweis: cent, frage: `Ich will genau ${tsd(x0)} ${mz} unter die Leute bringen. Wie hoch darf der Preis dafür höchstens sein?`,
      tipp: 'Die Menge ist gegeben, gesucht ist der Preis der Käufer. Setz die Menge in $p_N$ ein.', weg: `$p_N(${tz(x0)})\\approx ${tz(m.N.p(x0), 2)}$`, merke: `${tsd(x0)} gehen für höchstens ${preis(m.N.p(x0), 2)} weg` });
    neu('gleich', E, { wert: GROSS, wer: 'markt', soll: m.pG, tol: +(.05 + .004 * m.pG).toFixed(3), hinweis: 'Rechne mit der Menge auf zwei Nachkommastellen genau.', frage: 'Bei welchem Preis geht die Rechnung für alle auf? Dann bleibt kein Helm liegen, und jeder, der zu diesem Preis kaufen will, bekommt einen.',
      tipp: `Sie sucht den Gleichgewichtspreis. Zwei Schritte: erst die Menge, bei der $p_N(x)=p_A(x)$ ist, dann der Preis dazu.${m.N.E ? ' Bring dafür beide Terme mit $e$ auf eine Seite.' : ''}`, weg: wegG(m), merke: `Ausgeglichener Markt: ${preis(m.pG, 2)} bei ${tsd(m.xG)}` });
    neu('umsatz', 'Tsd. €', { wer: 'controller', soll: m.U, tol: .01 * m.U, bekannt: [X(m.pG, 'der Preis'), X(m.xG, 'die Menge')], hinweis: 'Tausend Stück mal € ergibt Tausend €.', frage: `Und wie viel geben die Leute dann insgesamt für ${mz} aus, wenn dieser Preis gilt?`,
      tipp: 'Er sucht den Umsatz im Marktgleichgewicht: Menge mal Preis.', weg: `$x_G\\cdot p_G\\approx ${tz(m.xG, 2)}\\cdot ${tz(m.pG, 2)}\\approx ${tz(m.U, 0)}$`, merke: `Umsatz dabei: ${geld(m.U)}` });
    neu('rest', T, { wert: GROSS, wer: 'logistik', soll: u1, tol: +(.05 + .006 * u1).toFixed(3), hinweis: 'Auf zwei Nachkommastellen gerundet.', frage: `Unsere Konkurrenz träumt von ${preis(P1)} je ${name}. Angenommen, dieser Preis gilt auf dem ganzen Markt: Wie viele Helme stehen dann unverkauft in den Lagern?`,
      tipp: 'Sie sucht den Angebotsüberschuss. Berechne die angebotene und die nachgefragte Menge zu diesem Preis und bilde den Unterschied.', weg: `Angeboten: ${wegMenge(m.A, P1, xa1, 'x_A')}. Nachgefragt: ${wegMenge(m.N, P1, xn1, 'x_N')}. Überschuss: $${tz(xa1, 2)}-${tz(xn1, 2)}\\approx ${tz(u1, 2)}$.`, merke: `Zu ${preis(P1)} bleiben ${tsd(u1)} liegen` });
    return F;
  }
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: x => zahl(x), nah: (q, x, b) => Math.abs(b) * (q.zwei ? .003 : .025) + .01,
    knapp: (q, x) => Math.abs(x - q.soll) <= Math.abs(q.soll) * .02 + 1.5 * q.tol ? q.zwei ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : 'Das ist knapp daneben. Lies noch einmal genau ab.' : '' });

  /* ---------- Neue Lagen: [wer, Meldung] ---------- */
  const saison = s => ['markt', s.nachfrage === 'steigt' ? `Zur neuen Saison kippt die Stimmung: Ein Radstar trägt in jedem Video einen ${s.modell.name}, und plötzlich wollen alle einen. Ich habe die neue Nachfrage ins Diagramm eingezeichnet. Am Angebot ändert sich nichts.` : `Zur neuen Saison kippt die Stimmung: Alle reden vom Airbag für den Hals, und viele wollen keinen ${s.modell.name} mehr. Ich habe die neue Nachfrage ins Diagramm eingezeichnet. Am Angebot ändert sich nichts.`];
  const jahr = s => ['markt', `Ein Jahr ist vorbei, und der Markt für ${s.modell.mz} sieht wieder ganz anders aus. Vergiss die alten Kurven! Ich habe neu gerechnet, diesmal mit Funktionstermen für Nachfrage und Angebot.`];
  const deckel = s => ['ministerin', `Sicherheit darf nicht am Geld scheitern! Deshalb gilt ab sofort ein Preisdeckel: Ein ${s.modell.name} darf höchstens ${preis(s.D)} kosten. Weniger ist natürlich immer erlaubt.`];

  /* ---------- Berichte ---------- */
  const folge = d => Math.abs(d) < .05 ? 'geht auf' : `${zahl(Math.abs(d), 1)} ${d > 0 ? 'fehlen' : 'zu viel'}`;
  function berichtKatalog(s, e) {
    const { h, n, modell: { mz } } = s, nah = x => Math.abs(e.v / x - 1) < .03, d = e.luecke;
    const kopf = e.stufe === 'gut' ? 'Der Preis sitzt.' : e.stufe === 'brauchbar' ? 'Fast getroffen.' : d > 0 ? 'Ausverkauft, und lange Gesichter.' : 'Die Regale bleiben voll.';
    const grund = e.stufe === 'gut' ? 'Dort schneiden sich das Angebot und die neue Nachfrage.' : nah(h.pG) ? `Das ist der Marktpreis von heute. Der Katalog gilt aber für die neue Saison, und da ist die Nachfrage ${s.nachfrage === 'steigt' ? 'höher' : 'niedriger'}.` : d > 0 ? 'Das ist zu billig: Viele wollen kaufen, aber wenige Hersteller bieten an.' : 'Das ist zu teuer: Die Hersteller bieten viel an, aber wenige kaufen.';
    const Z = (name, p, art) => { const w = werteKatalog(s, p); return [name, preis(p, Math.abs(p - Math.round(p)) < .005 ? 0 : 2), zahl(w.xN, 1), zahl(w.xA, 1), folge(w.luecke), art]; };
    const zeilen = [[e.v, 'dein Katalogpreis', 'deine'], [n.pG, 'neuer Marktpreis', 'sgut'], [h.pG, 'Marktpreis von heute', '']].sort((a, b) => a[0] - b[0]).map(([p, name, art]) => Z(name, p, art));
    return { kopf, wahl: `Im Katalog stehen ${preis(e.v, Math.abs(e.v - Math.round(e.v)) < .005 ? 0 : 2)}. ${grund}`, satz: `Zu diesem Preis wollten die Leute ${tsd(e.xN, 1)} ${mz}, angeboten wurden ${tsd(e.xA, 1)}. ${Math.abs(d) < .05 ? 'Das passt genau.' : d > 0 ? `${tsd(d, 1)} Kunden gingen leer aus.` : `${tsd(-d, 1)} Helme blieben liegen.`}`,
      titel: 'Was der Preis auslöst (in Tausend)', spalten: ['', 'Preis', 'nachgefragt', 'angeboten', 'Folge'], zeilen, rechnung: `Gesucht ist der Schnittpunkt der Graphen von $p_N$ (neue Saison) und $p_A$: bei etwa $${tz(n.xG, 0)}$ Tausend Stück und $${tz(n.pG, 1)}$ €. Darunter fehlen Helme, darüber bleiben welche liegen.` };
  }
  function berichtImport(s, e) {
    const { m, D, P, xN, xA, fehlt, kI, modell: { mz } } = s, hoch = s.deckel === 'hoch', nah = x => Math.abs(e.v - x) <= .015 * Math.abs(x);
    const kopf = e.stufe === 'gut' ? hoch ? 'Gut, dass du nichts bestellt hast.' : 'Die Lücke ist gefüllt.' : hoch ? 'Diese Helme braucht niemand.' : e.stufe === 'brauchbar' ? 'Knapp daneben.' : e.v === 0 ? 'Leere Regale, keine Einnahmen.' : e.rest ? 'Container voller Ladenhüter.' : 'Da wäre mehr gegangen.';
    const grund = hoch ? `Der Markt findet seinen Preis bei ${preis(m.pG, 2)}, also unter dem Deckel. Dort wird genau so viel angeboten wie nachgefragt.${e.v && nah(xA - xN) ? ` ${tsd(e.v)} ist der Abstand der Mengen beim Deckelpreis, den verlangt aber niemand.` : ''}`
      : e.stufe === 'gut' ? 'So viele Helme fehlen beim Deckelpreis.' : nah(xN) ? 'So viele wollen die Leute insgesamt. Einen Teil davon liefern aber die anderen Hersteller.' : nah(m.xG - xA) ? 'Du hast bis zum Gleichgewicht gerechnet. Zum niedrigeren Deckelpreis wollen aber noch mehr Leute kaufen.' : nah(xN - m.xG) ? 'Du hast ab dem Gleichgewicht gerechnet. Zum Deckelpreis bieten die Hersteller aber weniger an.' : e.rest ? `${tsd(e.rest)} Helme findet niemand mehr, der sie kauft.` : `Es fehlen immer noch ${tsd(e.offen)}.`;
    const W = [['deine Wahl', e.v, 'deine'], ['kein Import', 0, hoch ? 'sgut' : ''], ...(hoch ? [['Abstand beim Deckelpreis', xA - xN, '']] : [['bis zum Gleichgewicht', m.xG - xA, ''], ['am besten', fehlt, 'sgut'], ['die ganze Nachfrage', xN, '']])], L = [];
    W.forEach(([n, v, art]) => { const r = L.find(q => Math.abs(q.v - v) < .005); if (r) r.n.push(n); else L.push({ n: [n], v, art }); });
    const zeilen = L.sort((a, b) => a.v - b.v).map(({ n, v, art }) => { const w = werteImport(s, v); return [n.join(', '), zahl(v, 2), zahl(w.weg, 2), zahl(w.rest, 2), (w.G > .5 ? '+' : '') + geld(w.G), art]; });
    const satz = `${hoch ? `Der Deckel ändert nichts, der ${s.modell.name} kostet weiter ${preis(m.pG, 2)}.` : `Zum Deckelpreis wollen die Leute ${tsd(xN)} ${mz}, die Hersteller bieten nur ${tsd(xA)} an.`} ${!e.v ? 'Du hast nichts ausgegeben und nichts eingenommen.' : `Einkauf für ${geld(e.v * kI)}, Einnahmen ${geld(e.weg * P)}: ${e.G > .5 ? `Gewinn ${geld(e.G)}` : e.G < -.5 ? `Verlust ${geld(-e.G)}` : 'nichts bleibt übrig'}.`}`;
    const rechnung = hoch ? `$p_G\\approx ${tz(m.pG, 2)}<${tz(D)}$. Der Deckel liegt über dem Gleichgewichtspreis und wirkt nicht. Der Nachfrageüberschuss ist $0$.` : `Der Deckel liegt unter $p_G\\approx ${tz(m.pG, 2)}$, also entsteht ein Nachfrageüberschuss.<br>$p_N(x)=${tz(D)}$: $x_N\\approx ${tz(xN, 2)}$ und $p_A(x)=${tz(D)}$: $x_A\\approx ${tz(xA, 2)}$<br>$x_N-x_A\\approx ${tz(fehlt, 2)}$`;
    return { kopf, wahl: `${e.v ? `Du hast ${tsd(e.v)} Helme importiert.` : 'Du hast nichts importiert.'} ${grund}`, satz, titel: 'Was wäre herausgekommen? (in Tausend)', spalten: ['', 'importiert', 'verkauft', 'übrig', 'Ergebnis'], zeilen, rechnung };
  }
  return { MODELLE, FAELLE, LEUTE, ziehe, partie, fragen, rueckmeldung, werteKatalog, werteImport, saison, jahr, deckel, berichtKatalog, berichtImport, tsd, preis };
})();
if (typeof module !== 'undefined') module.exports = Preisfrage;
