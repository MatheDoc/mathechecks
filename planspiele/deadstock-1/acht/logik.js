'use strict';
/* Acht von acht, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../deadstock-gemeinsam/ware.js.
   Bezeichnungen: n geprüfte, e echte Paare je Liste (M Mai, J Juni, dazu acht vom Samstag); T, E, p alle Listen zusammen; N Paare, die Rico verkauft.
   Teil 2: v verkaufte, r reklamierte Paare je Monat; S, R Summen; G Grenze des Siegels in Prozent (ganze Zahl). */
const Acht = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { FLOHMARKT, paare, faelsch, pz, dz } = Ware;
  const LEUTE = { rico: 'Rico', schuster: 'Schuhmacherin', nebenan: 'Händlerin von nebenan', stamm: 'Stammkundin', blog: 'Bloggerin', markt: 'Marktleiterin' };
  /* zettel: die acht Paare vom Samstag alle echt oder alle gefälscht; siegel: Grenze überschritten (Rechnung geht auf oder nicht) oder eingehalten */
  const FAELLE = { zettel: ['gut', 'schlecht'], siegel: ['glatt', 'krumm', 'sicher'] }, MONATE = ['Juli', 'August', 'September'];
  /* Erlös je echtem Paar und Ricos Preis gehören paarweise zusammen */
  const PREISE = { block: [[25, 22], [30, 27], [35, 32]], runner: [[50, 45], [60, 55], [70, 65]], retro: [[100, 90], [120, 110], [140, 130]] };
  const SEHR = .02, NOCH = .1;   /* Preis: sehr gut und brauchbar, höchstens so weit neben der Lösung, als Anteil */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + 1e-6 ? 'gut' : d <= NOCH * soll + 1e-6 ? 'brauchbar' : 'daneben'; };
  const stufeSiegel = (k, soll) => k === soll ? 'gut' : soll > 0 && (k === soll - 1 || k > soll && k <= 1.1 * soll + 1e-9) ? 'brauchbar' : 'daneben';
  const fern = (v, soll) => Math.abs(v - soll) > 1.2 * NOCH * soll, cent = x => Math.round(x * 100) / 100, summe = L => L.reduce((a, b) => a + b, 0);
  /* n Paare in zufälliger Reihenfolge, davon genau e mit 1 */
  function folge(z, n, e) { const L = Array.from({ length: n }, (_, i) => i < e ? 1 : 0); for (let i = n - 1; i > 0; i--) { const j = Math.floor(z.r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; }

  /* Gezogen wird, bis alle Bedingungen halten (README.md, „Zahlen“): Die Listen passen zusammen, jeder naheliegende Fehler liegt außerhalb der Wertung. */
  function zieheListen(key, gut, z) {
    const maiLang = z.r() < .5, e8 = gut ? 8 : 0;   /* vorab auslosen, sonst ist der Juni meist die längste Liste */
    for (let i = 0; i < 400000; i++) {
      const nM = z.einer([20, 25, 40, 50, 60, 75, 80, 100]), nJ = z.aus(20, 130), T = nM + nJ + 8; if (nM > nJ !== maiLang || Math.abs(nM - nJ) < 5 || T < 70 || T > 160) continue;
      const eM = z.aus(3, nM - 3), eJ = z.aus(3, nJ - 3), E = eM + eJ + e8, p = E / T; if (100 * eM % nM || (gut ? p <= .56 || p > .75 : p < .35 || p >= .45)) continue;
      if (![[eM, nM], [eJ, nJ]].every(([e, n]) => Math.abs(e / n - p) <= 1.6 * Math.sqrt(p * (1 - p) / n))) continue;
      const [V, rat] = z.einer(PREISE[key]), mittel = (eM / nM + eJ / nJ + e8 / 8) / 3; if (![eM / nM, eJ / nJ, mittel, .5, rat / V].every(q => fern(q, p))) continue;
      return { V, rat, nM, eM, nJ, eJ, e8, T, E, p, mittel, N: 2 * T, grenze: V * E / T };
    }
    throw new Error('Keine Listen: ' + [key, gut]);
  }
  function zieheSaison(art, z) {
    for (let i = 0; i < 400000; i++) {
      const G = z.einer([3, 4, 5, 6, 8]), teil = z.einer([4, 5, 10]), v = [z.aus(40, 80, 5), z.aus(40, 80, 5), z.einer([10, 15, 20])], r = [z.aus(1, 4), z.aus(1, 4), v[2] / teil];
      if (!Number.isInteger(r[2]) || r[2] < 2 || r[0] > .06 * v[0] || r[1] > .06 * v[1]) continue;
      const S = summe(v), R = summe(r); if (S % teil || S / teil === R || summe(v.map((n, j) => 100 * r[j] / n)) / 3 <= 1.2 * G) continue;
      const noetig = Math.ceil(100 * R / G), soll = Math.max(0, noetig - S);
      if (art === 'sicher') { if (100 * R < .8 * G * S || 100 * R > .97 * G * S) continue; }
      else {
        if ((100 * R % G === 0) !== (art === 'glatt') || soll < 15 || soll > 60) continue;
        if (![noetig, Math.ceil(R - G * S / 100), Math.floor(R - G * S / 100), Math.max(0, Math.ceil(100 * r[2] / G) - v[2]), 0].every(k => stufeSiegel(k, soll) === 'daneben')) continue;
      }
      const ricos = []; for (let n = 200; n <= 600; n += 50) if (n * G % 100 === 0 && n !== S + soll && n * G / 100 !== R) ricos.push(n);
      return { G, teil, v, r, S, R, noetig, soll, ricoN: z.einer(ricos) };
    }
    throw new Error('Keine Saison: ' + art);
  }
  function ziehe(key, zettel, siegel, seed) {
    const z = zufall(seed), gut = zettel === 'gut', L = zieheListen(key, gut, z), A = zieheSaison(siegel, z), y = zufall(seed ^ 0x2f6e2b1);
    return { sneaker: FLOHMARKT.find(p => p.key === key), zettel, siegel, seed, gut, ...L, ...A, k: z.einer([1, 2, 4]), pp: z.einer([2, 1, .5, .4, .25]), wahl: [z.aus(0, 1), z.aus(0, 1), z.aus(0, 1)],
      /* Reihenfolgen für die Kurven: 1 heißt echt, in der Saison reklamiert */
      mai: folge(y, L.nM, L.eM), juni: folge(y, L.nJ, L.eJ), samstag: folge(y, 8, L.e8), kauf: folge(y, L.N, 2 * L.E), saison: A.v.flatMap((n, j) => folge(y, n, A.r[j])) };
  }
  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.zettel, f.siegel, seed); }

  /* ---------- Schreibweisen ---------- */
  const EINZAHL = { Paare: 'Paar', Reklamationen: 'Reklamation', Fälschungen: 'Fälschung' }, rekl = n => `${zahl(n)}${NB}${n === 1 ? 'Reklamation' : 'Reklamationen'}`;
  const mitEinheit = (v, f) => f.einheit === '%' ? zahl(v, Number.isInteger(v) ? 0 : 1) + NB + '%' : zahl(v) + NB + (v === 1 && EINZAHL[f.einheit] || f.einheit);
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: mitEinheit, nah: (q, x) => q.einheit === '%' ? (Number.isInteger(x) ? .5 : .1) : q.einheit === '€' ? .6 : .01,
    knapp: (q, x) => q.einheit === '%' && Math.abs(x - q.soll) <= 1.5 ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : '' });
  /* Anteil als Bruch mit Dezimalzahl, danach in ganzen Prozent */
  const genau = x => Math.abs(x * 1e4 - Math.round(x * 1e4)) < 1e-7, bruch = (a, b) => `\\frac{${tz(a)}}{${tz(b)}}${genau(a / b) ? '=' : '\\approx '}${dz(a / b, 4)}`;
  const rund = x => (Math.abs(100 * x - Math.round(100 * x)) < 1e-7 ? '' : 'rund ') + pz(x, 0), komma = x => String(x).replace('.', ','), punkt = x => `${komma(x)}${NB}${x === 1 ? 'Prozentpunkt' : 'Prozentpunkte'}`;
  /* Quoten einer Tabelle mit so vielen Stellen, dass „knapp drüber“ und „genau erreicht“ verschieden aussehen */
  const stellen = (L, G) => [2, 3, 4].find(n => L.every(q => Math.abs(100 * q - G) < 1e-9 || Number((100 * q).toFixed(n)) !== G)) || 5;

  /* ---------- Die acht Fragen: vier zu Ricos Listen, vier zur Saison ---------- */
  function fragen(s) {
    const { V, nM, eM, nJ, eJ, gut, k, v, r, S, R, G, wahl } = s, fJ = nJ - eJ, T = [], P = 100;
    const w = (wert, name, e = 'Paare') => ({ wert, name, e }), neu = o => T.push({ wert: KLEIN, einheit: 'Paare', tol: .01, hinweis: '', ...o, bekannt: o.bekannt.filter(b => b.e === (o.einheit || 'Paare')) });
    const PROZ = { einheit: '%', tol: .6, hinweis: 'Auf ganze Prozent gerundet genügt.' };

    /* 1: leichter Einstieg, Juni-Liste lesen */
    [() => neu({ id: 'geprueft', wer: 'schuster', frage: 'Im Juni saß ich den ganzen Tag an Ricos Schuhen. Wie viele Paare habe ich da geprüft?', soll: nJ, bekannt: [w(eJ, 'nur die Zahl der echten Paare'), w(fJ, 'nur die Zahl der gefälschten Paare'), w(nJ + 8, 'die Zahl der Paare vom Juni und vom Samstag zusammen')],
        tipp: 'Die Liste nennt echte und gefälschte Paare getrennt. Geprüft habe ich beide.', weg: `$${eJ}+${fJ}=${nJ}$`, merke: `Im Juni wurden ${paare(nJ)} geprüft` }),
     () => neu({ id: 'umsatz', einheit: '€', tol: .5, wer: 'nebenan', frage: 'Stell dir vor, du hättest alle echten Paare vom Juni verkauft. Wie viel Geld wäre das gewesen?', soll: eJ * V, bekannt: [w(nJ * V, 'der Betrag, wenn alle geprüften Paare echt gewesen wären', '€'), w(fJ * V, 'der Betrag für die gefälschten Paare', '€'), w(V, 'der Preis für ein einziges Paar', '€')],
        tipp: 'Nur die echten Paare bringen Geld. Wie viele das im Juni waren, steht in der Liste.', weg: `$${eJ}\\cdot ${V}=${tz(eJ * V)}$`, merke: `Die echten Paare vom Juni bringen ${eur(eJ * V)}` })][wahl[0]]();

    /* 2: relative Häufigkeit */
    const juni = [w(P * eJ / nJ, 'der Anteil der echten Paare', '%'), w(P * fJ / nJ, 'der Anteil der gefälschten Paare', '%'), w(P * eJ / fJ, 'das Verhältnis der echten zu den gefälschten Paaren', '%'), w(P * fJ / eJ, 'das Verhältnis der gefälschten zu den echten Paaren', '%')], [a2, wort] = wahl[1] ? [fJ, 'gefälscht'] : [eJ, 'echt'];
    neu({ id: wahl[1] ? 'falsch' : 'echt', ...PROZ, wer: 'stamm', frage: `Ich habe im Juni ein Paar von Rico gekauft. Wie viel Prozent der geprüften Paare waren an dem Tag ${wort}?`, soll: P * a2 / nJ, bekannt: juni,
      tipp: 'Gesucht ist die relative Häufigkeit. Geteilt wird durch alle Paare, die an dem Tag geprüft wurden.', weg: `Geprüft wurden $${eJ}+${fJ}=${nJ}$ Paare, davon waren ${a2} ${wort}: $${bruch(a2, nJ)}$, also ${rund(a2 / nJ)}`, merke: `Im Juni waren ${rund(a2 / nJ)} ${wort}` });

    /* 3: groß, rückwärts rechnen */
    neu({ id: 'kaffee', wert: GROSS, wer: 'schuster', frage: `Über meine Mai-Liste ist Kaffee gelaufen. Ich weiß nur noch: ${eM} Paare waren echt, das waren ${pz(eM / nM, 0)}. Wie viele Fälschungen waren dabei?`, feld: 'Fälschungen', soll: nM - eM, bekannt: [w(nM, 'die Zahl aller Paare, die im Mai geprüft wurden'), w(eM, 'die Zahl der echten Paare im Mai')],
      tipp: `${pz(eM / nM, 0)} ist die relative Häufigkeit der echten Paare. Bestimme daraus zuerst, wie viele Paare insgesamt geprüft wurden.`, weg: `Geprüft wurden $${eM}:${dz(eM / nM)}=${nM}$ Paare. Davon waren gefälscht: $${nM}-${eM}=${nM - eM}$.`, merke: `Im Mai waren ${faelsch(nM - eM)} dabei` });

    /* 4: Eine kurze Liste schwankt. Der Rechenweg vergleicht mit der Juni-Liste. */
    const da = gut ? 8 : k, neueJ = gut ? eJ : eJ + k, naechste = k === 1 ? `das nächste Paar ist ${gut ? 'gefälscht' : 'echt'}` : `die nächsten ${{ 2: 'zwei', 4: 'vier' }[k]} Paare sind ${gut ? 'gefälscht' : 'echt'}`;
    neu({ id: 'zettel', ...PROZ, wer: gut ? 'nebenan' : 'rico', frage: `${gut ? 'Acht von acht, na und?' : 'Acht Fälschungen, das war Pech!'} Angenommen, ${naechste}. Wie viel Prozent echte stehen dann auf dem Zettel vom Samstag?`, soll: P * da / (8 + k),
      bekannt: [w(P - P * da / (8 + k), 'der Anteil der gefälschten Paare', '%'), w(P * (gut ? 8 - k : k) / 8, 'der Anteil, wenn es bei acht Paaren bliebe', '%'), w(gut ? P : 0, 'der Anteil, der bisher auf dem Zettel steht', '%')],
      tipp: k === 1 ? 'Auch das neue Paar zählt zu den geprüften.' : 'Auch die neuen Paare zählen zu den geprüften.',
      weg: `Auf dem Zettel stehen dann $8+${k}=${8 + k}$ Paare, davon ${da === 1 ? 'ist eins' : `sind ${da}`} echt: $${bruch(da, 8 + k)}$, also ${rund(da / (8 + k))}. In der Juni-Liste mit ${nJ} Paaren ${k === 1 ? 'hätte dasselbe Paar' : 'hätten dieselben Paare'} weniger bewegt: ${rund(neueJ / (nJ + k))} statt ${rund(eJ / nJ)}.`, merke: `${paare(k)} mehr, und auf dem Zettel stehen ${rund(da / (8 + k))} echte` });

    /* ---------- Die Saison ---------- */
    const z2 = o => neu({ zwei: true, ...o }), q = r[2] / v[2], viel = { 4: 'vierte', 5: 'fünfte', 10: 'zehnte' }[s.teil];
    /* 5: leicht */
    [() => z2({ id: 'kosten', einheit: '€', tol: .5, wer: 'stamm', frage: `Du gibst doch jedem sein Geld zurück, oder? Wie viel kosten dich alle Reklamationen zusammen, bei ${eur(V)} je Paar?`, soll: R * V, bekannt: [w(V, 'der Preis für ein einziges Paar', '€'), w(S * V, 'der Betrag für alle verkauften Paare', '€'), ...MONATE.map((m, j) => w(r[j] * V, `der Betrag nur für den ${m}`, '€'))],
        tipp: 'Zähle zuerst alle Reklamationen der Saison.', weg: `Reklamiert wurden $${r.join('+')}=${R}$ Paare, das macht $${R}\\cdot ${V}=${tz(R * V)}$.`, merke: `Die Reklamationen kosten ${eur(R * V)}` }),
     () => z2({ id: 'zufrieden', wer: 'stamm', frage: 'Es gab doch auch zufriedene Kunden! Wie viele deiner Paare aus Juli und August wurden nicht reklamiert?', soll: v[0] + v[1] - r[0] - r[1], bekannt: [w(v[0] + v[1], 'die Zahl aller Paare, die im Juli und August verkauft wurden'), w(r[0] + r[1], 'die Zahl der reklamierten Paare'), w(S - R, 'die Zahl für die ganze Saison'), w(v[0] - r[0], 'die Zahl nur für den Juli'), w(v[1] - r[1], 'die Zahl nur für den August')],
        tipp: 'Lass den September weg. Zieh von den verkauften Paaren die reklamierten ab.', weg: `Verkauft: $${v[0]}+${v[1]}=${v[0] + v[1]}$. Reklamiert: $${r[0]}+${r[1]}=${r[0] + r[1]}$. Bleiben $${v[0] + v[1]}-${r[0] + r[1]}=${v[0] + v[1] - r[0] - r[1]}$.`, merke: `Juli und August: ${paare(v[0] + v[1] - r[0] - r[1])} ohne Reklamation` })][wahl[2]]();

    /* 6: groß, Gewicht eines einzelnen Paars */
    const n6 = Math.round(100 / s.pp), mal = 12.5 / s.pp;
    z2({ id: 'gewicht', wert: GROSS, wer: 'schuster', frage: `Wäre bei Ricos acht Paaren nur eines ${gut ? 'falsch' : 'echt'} gewesen, wäre die Quote gleich um 12,5 Prozentpunkte ${gut ? 'gefallen' : 'gestiegen'}. Künftig soll ein einzelnes Paar höchstens ${punkt(s.pp)} ausmachen. Wie viele Paare muss ich dafür mindestens prüfen?`, soll: n6,
      bekannt: [w(8, 'die Zahl der Paare vom Samstag'), ...(Number.isInteger(mal) ? [w(mal, 'der Faktor, um den die Liste länger werden muss')] : [])],
      tipp: 'Bei $n$ Paaren macht ein einzelnes Paar den Anteil $1:n$ aus. Je länger die Liste, desto weniger bewegt ein Paar die relative Häufigkeit.', weg: `${punkt(s.pp)} ${s.pp === 1 ? 'ist' : 'sind'} der Anteil ${komma(s.pp / 100)}. Aus $1:n=${dz(s.pp / 100)}$ folgt $n=\\frac{1}{${dz(s.pp / 100)}}=${n6}$. Bei weniger Paaren wiegt jedes einzelne mehr.`, merke: `Bei ${n6} Paaren zählt eines nur ${punkt(s.pp)}` });

    /* 7: Hochrechnung aus wenigen Verkäufen */
    z2({ id: 'hochrechnung', einheit: 'Reklamationen', wer: 'blog', frage: `Im September kam jedes ${viel} Paar zurück! Wie viele Reklamationen wären das, wenn es die ganze Saison so gewesen wäre?`, soll: S / s.teil, bekannt: [w(R, 'die Zahl der Reklamationen, die es wirklich gab', 'Reklamationen'), w(r[2], 'nur die Zahl für den September', 'Reklamationen'), w(S, 'die Zahl aller verkauften Paare', 'Reklamationen')],
      tipp: 'Nimm den Anteil vom September für alle Verkäufe der Saison. Zähle dafür zuerst alle verkauften Paare zusammen.', weg: `Verkauft hast du $${v.join('+')}=${S}$ Paare. Jedes ${viel} davon: $${S}\\cdot ${dz(q)}=${S / s.teil}$. In Wirklichkeit waren es nur ${R}.`, merke: `Wie im September wären es ${rekl(S / s.teil)}` });

    /* 8: führt an die Entscheidung heran */
    const n8 = s.ricoN, x8 = n8 * G / 100;
    z2({ id: 'ricosiegel', wer: 'rico', frage: `So ein Siegel will ich auch! Ich verkaufe ${n8} Paare in der Saison. Wie viele dürfen höchstens reklamiert werden?`, soll: x8, bekannt: [w(n8, 'die Zahl aller Paare, die er verkauft'), w(n8 - x8, 'die Zahl der Paare, die nicht reklamiert werden'), w(R, 'die Zahl deiner eigenen Reklamationen')],
      tipp: 'Die Grenze ist ein Anteil an allen verkauften Paaren.', weg: `$${n8}\\cdot ${dz(G / 100)}=${x8}$`, merke: `Von ${n8} Paaren dürfen ${x8} reklamiert werden` });
    return T;
  }

  /* ---------- Entscheidung 1: Höchstpreis je Paar ---------- */
  const wertePreis = (s, g) => ({ g, stufe: stufe(g, s.grenze), d: g - s.grenze });
  function berichtPreis(s, e) {
    const { V, N, E, T, eM, nM, eJ, nJ, e8, gut: echt8, grenze, rat } = s, g = e.g, echt = 2 * E, erloes = echt * V, gr = cent(grenze), gut = e.stufe === 'gut', nahe = x => Math.abs(g - x) <= Math.max(.3, .015 * x);
    const kopf = gut ? 'Genau an der Grenze.' : e.stufe === 'brauchbar' ? (e.d > 0 ? 'Fast, aber etwas zu hoch.' : 'Fast, aber etwas zu niedrig.') : e.d > 0 ? 'Bei diesem Preis zahlst du drauf.' : 'So entgeht dir ein guter Kauf.';
    const grund = e.stufe !== 'daneben' ? '' : echt8 && nahe(rat) ? 'Das war Ricos Preis. Er lohnt sich nur, wenn fast alle Paare echt sind.'
      : echt8 && nahe(V) || !echt8 && g < .3 ? `So sah es nur bei den acht Paaren vom Samstag aus. Auf den anderen Listen waren ${echt8 ? 'auch viele Fälschungen' : 'auch viele echte Paare'}.`
      : nahe(V * eJ / nJ) ? 'Du hast nur die Liste vom Juni benutzt. Auch die anderen beiden sagen etwas über Ricos Ware.' : nahe(V * eM / nM) ? 'Du hast nur die Liste vom Mai benutzt. Auch die anderen beiden sagen etwas über Ricos Ware.'
      : nahe(V * s.mittel) ? `Du hast die drei Prozentsätze gemittelt. Dabei zählen acht Paare so viel wie ${Math.max(nJ, nM)}.`
      : e.d > 0 ? 'So viele Paare sind auf den Listen zusammen nicht echt.' : 'Auf den Listen zusammen sind mehr Paare echt, als dieser Preis annimmt.';
    const satz = `Von ${zahl(N)} Paaren sind ${zahl(echt)} echt, sie bringen ${eur(erloes)}. ${gut ? 'Bis zu deinem Preis lohnt sich der Kauf, darüber nicht mehr.' : e.d > 0 ? `Zu deinem Preis zahlst du Rico ${eur(N * g, 0)}, also ${eur(N * g - erloes, 0)} mehr.` : g === 0 ? `Du kaufst nichts, obwohl sich der Kauf bis ${eur(gr)} je Paar lohnt.` : `Verlangt Rico mehr als ${eur(g)}, kaufst du nicht, obwohl sich der Kauf bis ${eur(gr)} je Paar noch lohnt.`} ${echt8 ? 'Und acht von acht echt am Samstag?' : 'Und acht von acht gefälscht am Samstag?'} Bei nur acht Paaren kommt so etwas vor.`;
    const R = []; [[g, 'dein Preis'], [gr, 'richtige Grenze'], [echt8 ? rat : 0, echt8 ? 'Ricos Preis' : 'Rat der Händlerin']].forEach(([v, t]) => { const q = R.find(x => Math.abs(x.v - v) < .005); if (q) q.t.push(t); else R.push({ v, t: [t] }); });
    const zeilen = R.sort((a, b) => a.v - b.v).map(({ v, t }) => { const rest = Math.round(erloes - N * v), n = !v || Math.abs(rest) <= N * .005 + 1 ? 0 : rest; return [t.join(', '), eur(v), v ? eur(N * v, 0) : 'kein Kauf', v ? eur(erloes) : '–', (n > 0 ? '+' : '') + eur(n, 0), t.includes('dein Preis') ? 'deine' : t.includes('richtige Grenze') ? 'sgut' : '']; });
    return { kopf, wahl: `Du zahlst höchstens ${eur(g)} je Paar. ${grund}`, satz, titel: 'Was darf Ricos Ware kosten?', spalten: ['', 'je Paar', `Einkauf, ${zahl(N)} Paare`, `Erlös, ${zahl(echt)} echte`, 'bliebe'], zeilen,
      rechnung: `Alle Listen zusammen: $${eM}+${eJ}+${e8}=${E}$ von $${nM}+${nJ}+8=${T}$ Paaren waren echt, also $${bruch(E, T)}$. Ein Paar bringt im Schnitt $\\frac{${E}}{${T}}\\cdot ${V}${genau(grenze) && Math.abs(cent(grenze) - grenze) < 1e-9 ? '=' : '\\approx '}${tz(grenze, 2)}$ €.` };
  }

  /* ---------- Entscheidung 2: geprüfte Paare bis zum Siegel ---------- */
  const werteSiegel = (s, k) => ({ k, stufe: stufeSiegel(k, s.soll), d: k - s.soll, haelt: 100 * s.R <= s.G * (s.S + k) });
  function berichtSiegel(s, e) {
    const { S, R, G, v, r, soll, noetig, siegel } = s, k = e.k, sicher = siegel === 'sicher', gut = e.stufe === 'gut', g = G / 100;
    const kopf = sicher ? (gut ? 'Das Siegel ist nicht in Gefahr.' : 'Das Siegel bleibt, aber die Mühe war unnötig.') : gut ? 'Siegel gerettet, und kein Paar zu viel.' : k === soll - 1 ? 'Ein einziges Paar zu wenig.' : e.d < 0 ? 'Das Siegel ist weg.' : e.stufe === 'brauchbar' ? 'Siegel gerettet, mit etwas Reserve.' : 'Siegel gerettet, aber mit viel zu viel Aufwand.';
    const grund = e.stufe !== 'daneben' ? '' : sicher ? 'Das war nicht nötig, die Quote lag schon unter der Grenze.'
      : k === noetig ? `So viele Paare müssen es in der ganzen Saison sein. ${zahl(S)} davon hast du schon verkauft.` : k === 0 ? 'Die Quote lag schon über der Grenze.'
      : k === Math.ceil(100 * r[2] / G) - v[2] ? 'Das passt zum September allein. Das Siegel schaut auf die ganze Saison.' : k <= Math.ceil(R - g * S) ? 'So viele Reklamationen hast du zu viel. Mit jedem verkauften Paar steigt die erlaubte Zahl aber nur um einen kleinen Bruchteil.'
      : e.d < 0 ? 'So weit sinkt die Quote damit noch nicht.' : 'Schon vorher war die Quote niedrig genug.';
    const n = stellen([k, soll, Math.max(0, soll - 1)].map(x => R / (S + x)), G), Q = []; [[k, 'deine Wahl'], [soll, 'richtig'], ...(sicher ? [] : [[soll - 1, 'ein Paar weniger']])].forEach(([x, t]) => { const q = Q.find(y => y.x === x); if (q) q.t.push(t); else Q.push({ x, t: [t] }); });
    const zeilen = Q.sort((a, b) => a.x - b.x).map(({ x, t }) => [t.join(', '), zahl(x), zahl(S + x), zahl(R), pz(R / (S + x), n), 100 * R <= G * (S + x) ? 'ja' : 'nein', t.includes('deine Wahl') ? 'deine' : t.includes('richtig') ? 'sgut' : '']);
    const satz = sicher ? `Von ${zahl(S)} Paaren wurden ${zahl(R)} reklamiert. Das sind weniger als ${G}${NB}%. Der September fiel nur auf, weil es da so wenige Verkäufe gab.`
      : e.d < 0 ? `Mit ${zahl(S + k)} Paaren liegt die Quote noch über ${G}${NB}%. ${rekl(R)} sind erst ab ${zahl(S + soll)} Paaren erlaubt.` : `Mit ${zahl(S + k)} Paaren liegt die Quote ${100 * R === G * (S + k) ? `genau bei ${G}${NB}%, das ist erlaubt` : `unter ${G}${NB}%`}.${gut ? ' Ein Paar weniger hätte nicht gereicht.' : ` Dafür hätten auch ${zahl(soll)} geprüfte Paare genügt.`}`;
    return { kopf, wahl: `Du verkaufst noch ${k === 0 ? 'keine geprüften Paare' : k === 1 ? 'ein geprüftes Paar' : `${zahl(k)} geprüfte Paare`}. ${grund}`, satz, titel: 'Bleibt das Siegel?', spalten: ['', 'noch', 'verkauft', 'reklamiert', 'Quote', 'Siegel'], zeilen,
      rechnung: sicher ? `$${r.join('+')}=${R}$ von $${v.join('+')}=${S}$ Paaren: $${bruch(R, S)}$. Erlaubt ist höchstens $${dz(g)}$. Es fehlt kein Paar.`
        : `$${R}:${dz(g)}${siegel === 'glatt' ? '=' : '\\approx '}${tz(R / g, 2)}$. ${siegel === 'glatt' ? `Bei ${noetig} Paaren sind ${rekl(R)} genau ${G}${NB}%.` : `Ab ${noetig} Paaren sind ${rekl(R)} weniger als ${G}${NB}%.`} Davon hast du ${S} schon verkauft: $${noetig}-${S}=${soll}$.` };
  }

  return { LEUTE, FAELLE, MONATE, SNEAKER: FLOHMARKT, PREISE, ziehe, partie, fragen, rueckmeldung, stufe, stufeSiegel, cent, wertePreis, berichtPreis, werteSiegel, berichtSiegel };
})();
if (typeof module !== 'undefined') module.exports = Acht;
