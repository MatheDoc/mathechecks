'use strict';
/* Nasse Kartons, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../deadstock-gemeinsam/ware.js.
   Teil 1, Liste L aus 25 Paaren { n, gr, K, E, G }: Originalkarton, Ersatzsenkel, Größe 42 oder größer.
   Teil 2, N Paare in der Garage, Anteile in ganzen Prozent: F Flecken, S Sohle lose (im Spiel heißt das Ereignis L), h heil, u mindestens ein Schaden, b beide, x genau einer. */
const Kartons = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { FLOHMARKT, paare, dz } = Ware;
  const LEUTE = { mia: 'Mia', ben: 'Ben', los: 'Nachbarin', buch: 'Buchhalter', vers: 'Versicherer', nebenan: 'Händlerin von nebenan', rico: 'Rico', trainer: 'Fußballtrainer', schuster: 'Schuhmacherin' };
  /* auftrag: welche Paare der Trainer nimmt, immer ab Größe 42; annahme: welche Paare die Schuhmacherin nimmt */
  const FAELLE = { auftrag: ['und', 'oder', 'weder'], annahme: ['genau', 'beide'] }, ANZ = 25;
  /* V: Preis eines heilen Paars, rest: Preis eines beschädigten, platz: Kosten je angemeldetem Platz */
  const ZAHLEN = { block: { V: [25, 30, 35], rest: 10, platz: 5, N: [600, 800, 1000] }, runner: { V: [50, 60, 70], rest: 20, platz: 10, N: [300, 400, 500] }, retro: { V: [100, 120, 140], rest: 40, platz: 20, N: [100, 200] } };
  const SEHR = .02, NOCH = .1;   /* Werkstatt: höchstens so weit neben der Lösung, als Anteil; ein Paar daneben ist immer brauchbar */
  const stufeTrainer = (g, soll) => g === soll ? 'gut' : Math.abs(g - soll) === 1 ? 'brauchbar' : 'daneben';
  const stufeWerkstatt = (k, soll) => { const d = Math.abs(k - soll); return d <= SEHR * soll + 1e-9 ? 'gut' : d <= Math.max(1, NOCH * soll) + 1e-9 ? 'brauchbar' : 'daneben'; };
  const verschieden = L => new Set(L).size === L.length, WUNSCH = { und: p => p.G && p.K && p.E, oder: p => p.G && (p.K || p.E), weder: p => p.G && !p.K && !p.E };

  /* ---------- Teil 1: Liste ---------- */
  /* alle Anzahlen, die in Fragen, Rat und Berichten vorkommen */
  function zaehle(L) {
    const z = f => L.filter(f).length, K = z(p => p.K), E = z(p => p.E), G = z(p => p.G), beide = z(p => p.K && p.E), GK = z(p => p.G && p.K), GE = z(p => p.G && p.E), GKE = z(p => p.G && p.K && p.E);
    return { K, E, G, beide, nurK: K - beide, nurE: E - beide, eins: K + E - beide, keins: ANZ - (K + E - beide), GK, GE, GKE, und: GKE, oder: GK + GE - GKE, weder: G - (GK + GE - GKE) };
  }
  /* Werte, auf die naheliegende Fehler bei Entscheidung 1 führen */
  const fehlerTrainer = (auftrag, c) => auftrag === 'und' ? [c.beide, c.oder, c.GK, c.GE]
    : auftrag === 'oder' ? [c.GK + c.GE, c.eins, c.K + c.GE, c.K + c.GE - c.GKE, c.GK + c.E - c.GKE, c.GKE, c.oder - c.GKE]
    : [c.keins, 2 * c.G - c.GK - c.GE, c.G - c.GKE, c.G - c.GK, c.G - c.GE, c.GKE];
  const ratTrainer = (auftrag, c) => fehlerTrainer(auftrag, c)[auftrag === 'weder' ? 1 : 0];
  /* Zuerst die Lösung von Entscheidung 1 auslosen, sonst lohnt es sich, immer dieselbe Zahl zu raten. */
  function zieheListe(auftrag, z) {
    const soll = auftrag === 'oder' ? z.aus(7, 12) : z.aus(4, 7), genau = z.r() < .5;
    for (let i = 0; i < 400000; i++) {
      const L = Array.from({ length: ANZ }, (_, j) => { const gr = z.aus(38, 45); return { n: j + 1, gr, K: z.r() < .54, E: z.r() < .46, G: gr >= 42 }; }), c = zaehle(L), zw = (v, a, b) => v >= a && v <= b;
      if (c[auftrag] !== soll || !zw(c.K, 10, 17) || !zw(c.E, 8, 15) || !zw(c.G, 11, 16) || c.K === c.E || !zw(c.nurK, 4, 8) || !zw(c.nurE, 4, 8) || c.nurK === c.nurE || c.beide < 3 || c.keins < 3) continue;
      const einzeln = c.nurK + c.nurE, s3 = genau ? einzeln : ANZ - c.beide; if ([c.beide, c.eins, c.keins, c.K + c.E, ANZ - s3, ...(genau ? [] : [einzeln])].includes(s3)) continue;
      if (fehlerTrainer(auftrag, c).some(v => Math.abs(v - soll) < 2) || ratTrainer(auftrag, c) > ANZ) continue;
      return { L, c, soll1: soll, frage3: genau ? 'genau' : 'fehlt', soll3: s3, rat1: ratTrainer(auftrag, c) };
    }
    throw new Error('Keine Liste: ' + auftrag);
  }

  /* ---------- Teil 2: Garage ---------- */
  function garage(F, S, h) { const u = 100 - h, b = F + S - u; return { F, S, h, u, b, x: u - b, nurF: F - b, nurS: S - b, mal: F * S / 100 }; }
  const fehlerWerkstatt = (annahme, g) => annahme === 'genau' ? [g.u, g.F + g.S, g.F + g.S - g.mal, g.F + g.S - 2 * g.mal, g.u - g.mal, g.nurF, g.nurS, g.h, g.F, g.S, g.b, 50] : [g.mal, g.u, g.F + g.S, Math.abs(g.F - g.S), g.nurF, g.nurS, g.h, g.x, g.F, g.S, 50];
  function garageOk(annahme, g, N) {
    const { F, S, h, u, b } = g; if (F === S || F % 5 && S % 5 || b < 4 || b > Math.min(F, S) - 4 || h < 35 || h > 70 || Math.abs(h - u) < 3) return false;
    const soll = N * (annahme === 'genau' ? g.x : b) / 100; return soll >= 8 && fehlerWerkstatt(annahme, g).every(p => Math.abs(N * p / 100 - soll) > Math.max(.11 * soll, 1) && [Math.floor, Math.ceil].every(r => stufeWerkstatt(r(N * p / 100), soll) === 'daneben'));
  }
  const GARAGEN = {};
  /* alle zulässigen Zahlentripel, einmal je Fall und Anzahl */
  const garagen = (annahme, N) => GARAGEN[annahme + N] ||= Kern.reihe(20, 45).flatMap(F => Kern.reihe(12, 40).flatMap(S => Kern.reihe(35, 70).map(h => garage(F, S, h)))).filter(g => garageOk(annahme, g, N));
  /* Ricos eigene Ware für Frage 7: Lösung und naheliegende Fehler sind paarweise verschieden */
  const RICOS = Kern.reihe(25, 55, 5).flatMap(F => Kern.reihe(15, 45, 5).flatMap(S => Kern.reihe(5, 40, 5).map(b => ({ F, S, b, kaputt: F + S - b, heil: 100 - F - S + b })))).filter(r => r.b < Math.min(r.F, r.S) && r.heil >= 30 && r.heil <= 70 && verschieden([r.heil, r.kaputt, 100 - r.F - r.S, 100 - r.F - r.S + 2 * r.b, r.F, r.S, r.b]));

  function ziehe(key, auftrag, annahme, seed) {
    const z = zufall(seed), Z = ZAHLEN[key], V = z.einer(Z.V), N = z.einer(Z.N), A = zieheListe(auftrag, z), g = z.einer(garagen(annahme, N)), anz = p => Math.round(N * p / 100);
    return { sneaker: FLOHMARKT.find(p => p.key === key), auftrag, annahme, seed, V, rest: Z.rest, platz: Z.platz, ersatz: 1.5 * V, N, ...A, g, n: { F: anz(g.F), S: anz(g.S), h: anz(g.h), u: anz(g.u), b: anz(g.b), x: anz(g.x), nurF: anz(g.nurF), nurS: anz(g.nurS) },
      soll2: anz(annahme === 'genau' ? g.x : g.b), rat2: anz(annahme === 'genau' ? g.F + g.S : g.mal), rico: z.einer(RICOS), kleber: z.aus(2, 4), spray: z.aus(2, 3), wahl: [0, 1, 2, 3, 4].map(() => z.aus(0, 1)) };
  }
  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.auftrag, f.annahme, seed); }

  /* ---------- Schreibweisen ---------- */
  const proz = (p, n) => zahl(p, n != null ? n : Number.isInteger(p) ? 0 : 2).replace(/(,\d)0$/, '$1') + NB + '%';
  const mitEinheit = (v, f) => f.einheit === '%' ? proz(v) : zahl(v) + NB + (v === 1 && f.einheit === 'Paare' ? 'Paar' : f.einheit);
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: mitEinheit, nah: q => q.einheit === '€' ? .6 : q.einheit === '%' ? .5 : .01, knapp: () => '' });
  const NICHT = { K: '\\overline{K}', E: '\\overline{E}', F: '\\overline{F}', L: '\\overline{L}' }, nummern = L => L.map(p => p.n), d = p => dz(p / 100);

  /* ---------- Die acht Fragen: vier zur Liste, vier zur Garage ---------- */
  function fragen(s) {
    const { L, c, V, N, g, n, rico: r, wahl } = s, T = [], P = 100 / ANZ;
    const w = (wert, name, e = 'Paare') => ({ wert, name, e }), neu = o => T.push({ wert: KLEIN, einheit: 'Paare', tol: .01, hinweis: '', ...o, bekannt: (o.bekannt || []).filter(b => b.e === (o.einheit || 'Paare')) }), PROZ = { einheit: '%', tol: .6 };
    const listen = [w(c.K, 'die Zahl der Paare mit Originalkarton'), w(c.E, 'die Zahl der Paare mit Ersatzsenkeln'), w(ANZ - c.K, 'die Zahl der Paare, bei denen der Karton fehlt'), w(ANZ - c.E, 'die Zahl der Paare, bei denen die Ersatzsenkel fehlen'), w(c.beide, 'die Zahl der Paare, bei denen beides dabei ist'), w(c.G, 'die Zahl der Paare ab Größe 42'), w(ANZ, 'die Zahl aller Paare in der Liste')];

    /* 1: leichter Einstieg, zählen */
    [() => neu({ id: 'karton', wer: 'mia', frage: 'Wie viele unserer 25 Paare haben noch ihren Originalkarton?', soll: c.K, bekannt: listen, tipp: 'Zähle in der Liste oder tippe im Filter auf $K$.', weg: `In der Liste haben ${c.K} Paare das Zeichen für den Originalkarton. Der Filter zählt sie mit $K$.`, merke: `${c.K} Paare haben einen Karton` }),
     () => neu({ id: 'senkel', wer: 'mia', frage: 'Bei wie vielen unserer 25 Paare sind Ersatzsenkel dabei?', soll: c.E, bekannt: listen, tipp: 'Zähle in der Liste oder tippe im Filter auf $E$.', weg: `In der Liste haben ${c.E} Paare das Zeichen für die Ersatzsenkel. Der Filter zählt sie mit $E$.`, merke: `Bei ${c.E} Paaren sind Ersatzsenkel dabei` })][wahl[0]]();

    /* 2: Menge aufzählen, Antwort durch Antippen */
    const antippen = (id, A, B, frage, merke) => { const M = nummern(L.filter(p => p[A] && !p[B])); neu({ id, wer: 'mia', antippen: true, dinge: ['Paar', 'Paare'], einheit: '', tol: 0, frage, soll: M, tipp: `„aber“ heißt hier „und zugleich“. Gesucht ist die Menge $${A}\\cap${NICHT[B]}$.`, weg: `$${A}\\cap${NICHT[B]}=\\{${M.join(';\\,')}\\}$, das sind ${M.length} Paare.`, merke: `${merke}: ${M.length} Paare` }); };
    wahl[1] ? antippen('nursenkel', 'E', 'K', 'Ich packe um. Welche Paare haben Ersatzsenkel, aber keinen Karton? Tipp sie in der Liste an.', 'Ersatzsenkel ohne Karton') : antippen('nurkarton', 'K', 'E', 'Ich packe um. Welche Paare haben einen Karton, aber keine Ersatzsenkel? Tipp sie in der Liste an.', 'Karton ohne Ersatzsenkel');

    /* 3: groß, Wahrscheinlichkeit in Worten */
    const ziehen = [w(P * c.beide, 'die Wahrscheinlichkeit, dass beides dabei ist', '%'), w(P * c.keins, 'die Wahrscheinlichkeit, dass beides fehlt', '%'), w(P * c.eins, 'die Wahrscheinlichkeit, dass mindestens eins von beidem dabei ist', '%'), w(P * (ANZ - c.beide), 'die Wahrscheinlichkeit, dass mindestens eins von beidem fehlt', '%'), w(P * (c.nurK + c.nurE), 'die Wahrscheinlichkeit, dass genau eins von beidem dabei ist', '%'), w(P * c.K, 'die Wahrscheinlichkeit, dass der Karton dabei ist', '%'), w(P * c.E, 'die Wahrscheinlichkeit, dass Ersatzsenkel dabei sind', '%'), w(P * c.nurK, 'die Wahrscheinlichkeit, dass nur der Karton dabei ist', '%'), w(P * c.nurE, 'die Wahrscheinlichkeit, dass nur die Ersatzsenkel dabei sind', '%')];
    s.frage3 === 'genau'
      ? neu({ id: 'genau', ...PROZ, wert: GROSS, wer: 'los', frage: 'Bei meiner Verlosung zieht jemand blind eines deiner 25 Paare. Ist genau eins von beidem dabei, nur der Karton oder nur die Ersatzsenkel, lege ich das andere dazu. Wie wahrscheinlich muss ich das tun?', soll: P * s.soll3, bekannt: ziehen,
        tipp: `Gesucht ist $P(K\\cap${NICHT.E})+P(${NICHT.K}\\cap E)$. Paare, bei denen beides dabei ist, zählen nicht mit.`, weg: `Nur den Karton haben ${c.nurK} Paare, nur die Ersatzsenkel ${c.nurE}. $\\frac{${c.nurK}+${c.nurE}}{${ANZ}}=\\frac{${s.soll3}}{${ANZ}}=${d(P * s.soll3)}$, also ${proz(P * s.soll3)}`, merke: `Genau eins von beidem dabei: ${proz(P * s.soll3)}` })
      : neu({ id: 'fehlt', ...PROZ, wert: GROSS, wer: 'los', frage: 'Bei meiner Verlosung zieht jemand blind eines deiner 25 Paare. Ich ergänze, was fehlt: den Karton, die Ersatzsenkel oder beides. Wie wahrscheinlich muss ich etwas ergänzen?', soll: P * s.soll3, bekannt: ziehen,
        tipp: 'Gesucht ist $P(\\overline{K\\cap E})$, das Gegenteil von „beides ist dabei“.', weg: `Beides ist bei ${c.beide} Paaren dabei, bei den übrigen fehlt etwas. $\\frac{${ANZ}-${c.beide}}{${ANZ}}=\\frac{${s.soll3}}{${ANZ}}=${d(P * s.soll3)}$, also ${proz(P * s.soll3)}`, merke: `Mindestens eins von beidem fehlt: ${proz(P * s.soll3)}` });

    /* 4: leicht, daneben */
    const geld = (id, da, wort, merke) => neu({ id, einheit: '€', tol: .5, wer: 'buch', frage: `Angenommen, wir verkaufen alle Paare, bei denen ${wort}, für je ${eur(V)}. Wie viel kommt herein?`, soll: (ANZ - da) * V, bekannt: [w(da * V, `der Betrag für die anderen ${da} Paare`, '€'), w(ANZ * V, 'der Betrag für alle 25 Paare', '€'), w(V, 'der Preis für ein einziges Paar', '€')],
      tipp: 'Bestimme zuerst, wie viele Paare das sind.', weg: `Das sind $${ANZ}-${da}=${ANZ - da}$ Paare, also $${ANZ - da}\\cdot ${V}=${tz((ANZ - da) * V)}$.`, merke: `${merke} bringen ${eur((ANZ - da) * V)}` });
    wahl[2] ? geld('ohnesenkel', c.E, 'die Ersatzsenkel fehlen', 'Paare ohne Ersatzsenkel') : geld('ohnekarton', c.K, 'der Karton fehlt', 'Paare ohne Karton');

    /* ---------- Nach dem Regen ---------- */
    const z2 = o => neu({ zwei: true, ...o });
    /* 5: Gegenwahrscheinlichkeit */
    z2({ id: 'schaden', ...PROZ, wer: 'vers', frage: 'Wie viel Prozent der Paare haben überhaupt etwas abbekommen?', soll: g.u, bekannt: [w(g.h, 'der Anteil der Paare, die ganz heil sind', '%'), w(g.F, 'der Anteil der Paare mit Flecken', '%'), w(g.S, 'der Anteil der Paare mit loser Sohle', '%'), w(g.F + g.S, 'die Summe der Zahlen von Mia und Ben', '%')],
      tipp: `Das Gegenteil von „hat etwas abbekommen“ ist „ganz heil“. Gesucht ist also $1-P(${NICHT.F}\\cap${NICHT.L})$.`, weg: `$1-P(${NICHT.F}\\cap${NICHT.L})=1-${d(g.h)}=${d(g.u)}$, also ${proz(g.u)}`, merke: `${proz(g.u)} haben mindestens einen Schaden` });

    /* 6: Venn-Diagramm lesen; aus: außerhalb dieses Kreises ist alles grau */
    const sohle = !!wahl[3], q = sohle ? g.S : g.F, da = sohle ? n.S : n.F;
    z2({ id: 'grau', aus: sohle ? 'L' : 'F', wer: 'nebenan', frage: 'Ich kaufe dir Paare ab. Welche ich nehme, habe ich auf dem Zettel grau ausgemalt. Wie viele sind das?', soll: N - da, bekannt: [w(n.h, 'die Zahl der Paare, die ganz heil sind. Grau ist aber auch ein Teil des anderen Kreises'), w(da, sohle ? 'die Zahl der Paare mit loser Sohle' : 'die Zahl der Paare mit Flecken'), w(sohle ? n.F : n.S, sohle ? 'die Zahl der Paare mit Flecken' : 'die Zahl der Paare mit loser Sohle'), w(n.u, 'die Zahl der Paare mit mindestens einem Schaden'), w(N, 'die Zahl aller Paare in der Garage')],
      tipp: sohle ? `Grau ist alles außerhalb des Kreises „Sohle lose“. Das ist $${NICHT.L}$, das Gegenteil von „die Sohle ist lose“.` : `Grau ist alles außerhalb des Kreises „Flecken“. Das ist $${NICHT.F}$, das Gegenteil von „hat Flecken“.`,
      weg: `Grau ist $${sohle ? NICHT.L : NICHT.F}$: $1-${d(q)}=${d(100 - q)}$. Das sind $${tz(N)}\\cdot ${d(100 - q)}=${N - da}$ Paare.`, merke: sohle ? `Bei ${N - da} Paaren ist die Sohle fest` : `${N - da} Paare haben keine Flecken` });

    /* 7: groß, Satz von Sylvester mit Ricos Zahlen */
    z2({ id: 'ricosware', ...PROZ, wert: GROSS, wer: 'rico', frage: `Bei mir hat es auch reingeregnet! ${proz(r.F)} meiner Paare haben Flecken, bei ${proz(r.S)} ist die Sohle lose. In beiden Zahlen stecken die ${proz(r.b)}, die beides haben. Wie viel Prozent sind heil geblieben?`, soll: r.heil,
      bekannt: [w(r.kaputt, 'der Anteil der Paare mit mindestens einem Schaden', '%'), w(100 - r.F - r.S, 'der Rest, wenn du die Paare mit beiden Schäden doppelt zählst', '%'), w(r.F, 'der Anteil der Paare mit Flecken', '%'), w(r.S, 'der Anteil der Paare mit loser Sohle', '%'), w(r.b, 'der Anteil der Paare mit beiden Schäden', '%')],
      tipp: `Bestimme zuerst den Anteil mit mindestens einem Schaden: $P(F\\cup L)=P(F)+P(L)-P(F\\cap L)$. Gesucht ist das Gegenteil.`, weg: `$P(F\\cup L)=${d(r.F)}+${d(r.S)}-${d(r.b)}=${d(r.kaputt)}$. Heil geblieben sind $1-${d(r.kaputt)}=${d(r.heil)}$, also ${proz(r.heil)}`, merke: `Bei Rico blieben ${proz(r.heil)} heil` });

    /* 8: leicht, daneben */
    const material = (id, je, p, m, frage, name, merke) => z2({ id, einheit: '€', tol: .5, wer: 'ben', frage, soll: m * je, bekannt: [w(N * je, 'der Betrag für alle Paare in der Garage', '€'), w((N - m) * je, `der Betrag für die Paare ohne ${name}`, '€'), w(n.u * je, 'der Betrag für alle Paare mit mindestens einem Schaden', '€'), w(je, 'der Betrag für ein einziges Paar', '€')],
      tipp: `Bestimme zuerst, wie viele der ${zahl(N)} Paare das sind.`, weg: `Das sind $${tz(N)}\\cdot ${d(p)}=${m}$ Paare, also $${m}\\cdot ${je}=${tz(m * je)}$.`, merke: `${merke}: ${eur(m * je)}` });
    wahl[4] ? material('spray', s.spray, g.F, n.F, `Fleckenspray kostet ${eur(s.spray)} je Paar. Was kostet es für alle unsere Paare mit Flecken?`, 'Flecken', 'Spray gegen die Flecken') : material('kleber', s.kleber, g.S, n.S, `Kleber kostet ${eur(s.kleber)} je Paar. Was kostet er für alle unsere Paare mit loser Sohle?`, 'lose Sohle', 'Kleber für lose Sohlen');
    return T;
  }

  /* ---------- Entscheidung 1: Paare für den Trainer ---------- */
  const passende = s => nummern(s.L.filter(WUNSCH[s.auftrag]));
  const werteTrainer = (s, g) => { const fehlt = Math.max(0, g - s.soll1); return { g, stufe: stufeTrainer(g, s.soll1), d: g - s.soll1, fehlt, stehen: Math.max(0, s.soll1 - g), bleibt: g * s.V - fehlt * s.ersatz }; };
  function berichtTrainer(s, e) {
    const { c, auftrag, soll1: soll, V, ersatz, rat1 } = s, g = e.g, M = passende(s), W = { und: 'Karton und Ersatzsenkel', oder: 'Karton oder Ersatzsenkel', weder: 'weder Karton noch Ersatzsenkel' }[auftrag];
    const kopf = e.d === 0 ? 'Jedes zugesagte Paar passt.' : e.d === 1 ? 'Ein Paar zu viel versprochen.' : e.d === -1 ? 'Ein passendes Paar bleibt stehen.' : e.d > 0 ? 'Du hast zu viel versprochen.' : 'Da hätten noch mehr Paare gepasst.';
    const ohne = { und: c.beide, oder: c.eins, weder: c.keins }[auftrag], grund = e.stufe !== 'daneben' ? ''
      : g === rat1 ? { und: 'Das war Ricos Zahl. Er hat die Größe vergessen.', oder: 'Das war Ricos Zahl. Er hat Paare, bei denen beides dabei ist, doppelt gezählt.', weder: 'Das war Ricos Zahl. Er hat Paare, bei denen beides fehlt, doppelt gezählt.' }[auftrag]
      : g === ohne ? 'So viele Paare sind es ohne Rücksicht auf die Größe. Der Trainer nimmt nur Paare ab Größe 42.'
      : auftrag === 'oder' && g === c.GKE ? 'So oft ist beides dabei. Ihm reicht aber eins von beidem.' : auftrag === 'und' && g === c.oder ? 'So oft ist mindestens eins von beidem dabei. Er will aber beides.' : auftrag === 'oder' && g === c.oder - c.GKE ? 'So oft ist genau eins von beidem dabei. Paare mit beidem nimmt er aber auch.'
      : auftrag === 'oder' && [c.K + c.GE - c.GKE, c.GK + c.E - c.GKE].includes(g) ? 'So viele zählt der Filter, wenn die Klammer falsch sitzt. Die Größe muss für alle Paare gelten.'
      : auftrag === 'weder' && g === c.G - c.GKE ? 'So oft fehlt mindestens eins von beidem. Er will aber Paare, bei denen beides fehlt.' : auftrag === 'weder' && g === c.GKE ? 'So oft ist beides dabei. Er will aber Paare, bei denen beides fehlt.'
      : g === c.G ? 'So viele Paare haben Größe 42 oder mehr. Der Trainer will aber nicht alle davon.' : e.d < 0 ? 'Zu seinem Wunsch passen mehr Paare.' : 'So viele passende Paare hast du nicht.';
    const satz = `Ab Größe 42, ${W}: Das passt auf ${soll} Paare, nämlich Nummer ${Kern.und(M)}.${e.fehlt ? ` Für ${e.fehlt === 1 ? 'das fehlende Paar' : `die ${e.fehlt} fehlenden`} kaufst du Ersatz.` : e.stehen ? ` ${e.stehen === 1 ? 'Eins davon hast' : `${e.stehen} davon hast`} du ihm nicht zugesagt.` : ''}`;
    const R = []; [[g, 'deine Zusage'], [soll, 'am besten'], [rat1, 'Ricos Rat']].forEach(([v, t]) => { const q = R.find(x => x.v === v); if (q) q.t.push(t); else R.push({ v, t: [t] }); });
    const zeilen = R.sort((a, b) => a.v - b.v).map(({ v, t }) => { const w = werteTrainer(s, v); return [t.join(', '), zahl(v), eur(v * V), zahl(w.fehlt), w.fehlt ? eur(w.fehlt * ersatz) : '–', eur(w.bleibt), t.includes('deine Zusage') ? 'deine' : t.includes('am besten') ? 'sgut' : '']; });
    const rechnung = { und: `Gesucht ist $G\\cap K\\cap E$. Karton und Ersatzsenkel haben ${c.beide} Paare, davon ${c.beide - soll === 1 ? 'ist eins' : `sind ${c.beide - soll}`} kleiner als 42: $${c.beide}-${c.beide - soll}=${soll}$.`,
      oder: `Gesucht ist $G\\cap(K\\cup E)$. Ab Größe 42 haben ${c.GK} Paare einen Karton und ${c.GE} Ersatzsenkel. ${c.GKE === 1 ? 'Eins davon hat' : `${c.GKE} davon haben`} beides und ${c.GKE === 1 ? 'zählt' : 'zählen'} nur einmal: $${c.GK}+${c.GE}-${c.GKE}=${soll}$.`,
      weder: `Gesucht ist $G\\cap${NICHT.K}\\cap${NICHT.E}$. Von den ${c.G} Paaren ab Größe 42 haben ${c.oder} mindestens eins von beidem: $${c.G}-${c.oder}=${soll}$.` }[auftrag];
    return { kopf, wahl: `Du sagst ihm ${g === 0 ? 'kein Paar' : paare(g)} zu. ${grund}`, satz, titel: 'Was bringt die Zusage?', spalten: ['', 'Paare', 'Verkauf', 'fehlen', 'Ersatz', 'bleibt'], zeilen, rechnung };
  }

  /* ---------- Entscheidung 2: Plätze bei der Schuhmacherin ---------- */
  function werteWerkstatt(s, k) { const fertig = Math.min(k, s.soll2); return { k, stufe: stufeWerkstatt(k, s.soll2), d: k - s.soll2, fertig, leer: k - fertig, warten: s.soll2 - fertig, bleibt: fertig * (s.V - s.rest) - k * s.platz }; }
  function berichtWerkstatt(s, e) {
    const { g, n, N, annahme, soll2: soll, V, rest, platz } = s, k = e.k, genau = annahme === 'genau', ist = p => Math.abs(k - N * p / 100) <= .5 + 1e-9, plaetze = m => `${zahl(m)}${NB}${m === 1 ? 'Platz' : 'Plätze'}`;
    const kopf = e.d === 0 ? 'Jeder Platz ist besetzt, kein Paar muss warten.' : e.stufe === 'gut' ? 'Fast genau getroffen.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Fast, ein paar Plätze zu viel.' : 'Fast, ein paar Plätze zu wenig.').replace('ein paar Plätze', Math.abs(e.d) === 1 ? 'ein Platz' : 'ein paar Plätze') : e.d > 0 ? 'Du hast zu viele Plätze bezahlt.' : 'Nicht jedes passende Paar bekommt einen Platz.';
    const malText = `Du hast ${proz(g.F)} mit ${proz(g.S)} malgenommen. Das ginge nur, wenn Flecken und lose Sohlen nichts miteinander zu tun hätten.`;
    const sonst = e.d < 0 ? 'Zu ihr passen mehr Paare.' : 'So viele passende Paare gibt es nicht.', grund = e.stufe !== 'daneben' ? '' : genau
      ? ist(g.F + g.S) ? 'Das war Mias Rechnung. Sie zählt Paare mit beiden Schäden sogar doppelt, dabei nimmt die Schuhmacherin sie gar nicht.' : ist(g.u) ? 'So viele Paare haben mindestens einen Schaden. Darunter sind auch die mit beiden.' : ist(g.b) ? 'So viele Paare haben beide Schäden. Genau die nimmt sie nicht.' : [g.F + g.S - g.mal, g.F + g.S - 2 * g.mal, g.u - g.mal].some(ist) ? malText : ist(g.nurF) || ist(g.nurS) ? 'Das ist nur eine der beiden Gruppen mit genau einem Schaden.' : ist(g.h) ? 'So viele Paare sind heil geblieben.' : ist(g.F) || ist(g.S) ? 'Darin stecken auch Paare mit beiden Schäden.' : sonst
      : ist(g.mal) ? 'Das war Mias Rechnung. Malnehmen ginge nur, wenn Flecken und lose Sohlen nichts miteinander zu tun hätten.' : ist(g.x) ? 'So viele Paare haben genau einen Schaden. Sie nimmt aber nur Paare mit beiden.' : ist(g.u) ? 'So viele Paare haben mindestens einen Schaden. Sie nimmt aber nur Paare mit beiden.' : ist(g.F + g.S) ? 'Du hast beide Zahlen addiert. Sie nimmt aber nur Paare mit beiden Schäden.' : ist(g.F) || ist(g.S) ? 'Darin stecken auch Paare mit nur einem Schaden.' : ist(g.nurF) || ist(g.nurS) ? 'Diese Paare haben nur einen Schaden.' : ist(g.h) ? 'So viele Paare sind heil geblieben.' : sonst;
    const best = werteWerkstatt(s, soll), satz = `${e.leer ? `${plaetze(e.leer)} ${e.leer === 1 ? 'bleibt' : 'bleiben'} leer.` : e.warten ? `${paare(e.warten)} ${e.warten === 1 ? 'findet' : 'finden'} keinen Platz.` : 'Alles passt genau.'} Ein repariertes Paar verkaufst du für ${eur(V)} statt ${eur(rest)}, jeder Platz kostet ${eur(platz)}. ${e.bleibt < 0 ? `Du verlierst ${eur(-e.bleibt)}` : `Dir bleiben ${eur(e.bleibt)}`}${e.d ? `, mit ${plaetze(soll).replace('Plätze', 'Plätzen')} wären es ${eur(best.bleibt)}` : ''}.`;
    const feld = (name, p, m, da) => [name, proz(p), zahl(m), da ? 'ja' : 'nein', ''];
    const zeilen = [feld('nur Flecken', g.nurF, n.nurF, genau), feld('nur lose Sohle', g.nurS, n.nurS, genau), feld('beide Schäden', g.b, n.b, !genau), feld('heil', g.h, n.h, false), ...(e.d ? [['am besten', proz(genau ? g.x : g.b), zahl(soll), '', 'sgut']] : []), ['deine Plätze', proz(100 * k / N, Number.isInteger(100 * k / N) ? 0 : 1), zahl(k), '', 'deine']];
    const rechnung = `Mindestens ein Schaden: ${proz(g.u)}. Beide: $${d(g.F)}+${d(g.S)}-${d(g.u)}=${d(g.b)}$. ${genau ? `Genau einer: $${d(g.u)}-${d(g.b)}=${d(g.x)}$. ` : ''}Das sind $${tz(N)}\\cdot ${d(genau ? g.x : g.b)}=${soll}$ Paare.`;
    return { kopf, wahl: `Du meldest ${k === 0 ? 'kein Paar' : paare(k)} an. ${grund}`, satz, titel: 'Welche Schäden gibt es?', spalten: ['', 'Anteil', 'Paare', 'nimmt sie'], zeilen, rechnung };
  }

  return { LEUTE, FAELLE, ANZ, SNEAKER: FLOHMARKT, ZAHLEN, WUNSCH, RICOS, garagen, zaehle, garage, fehlerTrainer, fehlerWerkstatt, ziehe, partie, fragen, rueckmeldung, proz, passende, stufeTrainer, stufeWerkstatt, werteTrainer, berichtTrainer, werteWerkstatt, berichtWerkstatt };
})();
if (typeof module !== 'undefined') module.exports = Kartons;
