'use strict';
/* Preiskampf, Spiellogik ohne Oberfläche (README.md). Braucht ../kapitel-baustein/kern.js. Zwei Teile:
   1. Terme, Gleichungen, Rückmeldung
   2. Kapitel: Modelle, Lagen, Zahlen ziehen, Fragen, Entscheidungen
   Gerechnet wird durchgehend in € und Stück: K(x) = a x^3 - b x^2 + c x + d. */
const Preiskampf = (() => {
  const { EPS, NB, zufall, reihe, zahl, eur, tz, KLEIN, GROSS } = Kern;

  /* ---------- 1. Terme, Gleichungen, Rückmeldung ---------- */
  const sgn = x => (x > 0 ? '+' : '') + eur(x, 0);
  function poly(teile) {
    let s = '';
    teile.forEach(([k, v]) => { if (Math.abs(k) < EPS) return; const b = Math.abs(k); s += (k < 0 ? '-' : s ? '+' : '') + (Math.abs(b - 1) < EPS && v ? '' : tz(b)) + v; });
    return s || '0';
  }
  /* reelle Lösungen von a x^3 + b x^2 + c x + d = 0, aufsteigend */
  function loese(a, b, c, d) {
    const f = x => ((a * x + b) * x + c) * x + d, out = [];
    if (Math.abs(a) < 1e-14) {
      if (Math.abs(b) < 1e-14) return Math.abs(c) < 1e-14 ? [] : [-d / c];
      const D = c * c - 4 * b * d; if (D < 0) return []; if (D === 0) return [-c / (2 * b)];
      return [(-c - Math.sqrt(D)) / (2 * b), (-c + Math.sqrt(D)) / (2 * b)].sort((u, v) => u - v);
    }
    const R = 1 + Math.max(Math.abs(b), Math.abs(c), Math.abs(d)) / Math.abs(a), D = 4 * b * b - 12 * a * c;
    const st = [-R, ...(D > 0 ? [(-2 * b - Math.sqrt(D)) / (6 * a), (-2 * b + Math.sqrt(D)) / (6 * a)].sort((u, v) => u - v) : []), R];
    for (let i = 0; i < st.length - 1; i++) {
      let lo = st[i], hi = st[i + 1], fl = f(lo); const fh = f(hi);
      if (Math.abs(fl) < 1e-7) { out.push(lo); continue; }
      if (Math.abs(fh) < 1e-7 || fl * fh > 0) continue;
      for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2, fm = f(m); if (fl * fm <= 0) hi = m; else { lo = m; fl = fm; } }
      out.push((lo + hi) / 2);
    }
    return out.filter((v, i) => i === 0 || Math.abs(v - out[i - 1]) > 1e-6);
  }
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: x => zahl(x), nah: (q, x, b) => Math.max(0.6, Math.abs(b) * 0.0005),
    knapp: (q, x) => Math.abs(x - q.soll) <= Math.abs(q.soll) * 0.02 ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : '' });

  /* ---------- 2. Kapitel ---------- */
  /* Alle Namen sind männlich (der Kolibri, einen Kolibri); mz: Mehrzahl, mzD: Mehrzahl im Dativ (mit 300 Packeseln). a, xm (Stückzahl mit den geringsten variablen Stückkosten), bm (kurzfristige Preisuntergrenze), d: Bereiche der Zahlen */
  const MODELLE = [
    { key: 'kolibri', name: 'Kolibri', mz: 'Kolibris', mzD: 'Kolibris', unter: 'Kinderanhänger', text: 'Große Stückzahlen, niedriger Preis. Steht vor jeder zweiten Kita.', a: [0.0002, 0.00025, 0.0004], xm: reihe(700, 1100, 50), bm: reihe(140, 220, 5), d: reihe(90000, 220000, 5000) },
    { key: 'streuner', name: 'Streuner', mz: 'Streuner', mzD: 'Streunern', unter: 'Hundeanhänger', text: 'Mittlere Serie, treue Kundschaft. Wer einen hat, kauft wieder einen.', a: [0.0005, 0.001], xm: reihe(350, 600, 25), bm: reihe(120, 200, 5), d: reihe(30000, 90000, 2000) },
    { key: 'packesel', name: 'Packesel', mz: 'Packesel', mzD: 'Packeseln', unter: 'Lastenanhänger', text: 'Wenige Stück, aufwendige Fertigung, hoher Preis. Trägt eine Waschmaschine.', a: [0.004, 0.005, 0.008], xm: reihe(125, 250, 25), bm: reihe(260, 400, 10), d: reihe(30000, 80000, 2000) },
  ];
  /* Preis gegen die beiden Preisuntergrenzen: A dazwischen, B unter beiden, C über beiden */
  const FAELLE = { lage: ['A', 'B', 'C'], ereignis: ['miete', 'material'], umschlag: ['ueber', 'unter'] };

  class Kosten {
    constructor(a, b, c, d) { Object.assign(this, { a, b, c, d }); }
    K(x) { return ((this.a * x - this.b) * x + this.c) * x + this.d; }
    Kv(x) { return this.K(x) - this.d; }
    Ks(x) { return (3 * this.a * x - 2 * this.b) * x + this.c; }
    k(x) { return this.K(x) / x; }
    kv(x) { return (this.a * x - this.b) * x + this.c; }
    G(x, p) { return p * x - this.K(x); }
    get xBM() { return this.b / (2 * this.a); }
    get BM() { return this.kv(this.xBM); }
    get xBO() { return loese(2 * this.a, -this.b, 0, -this.d).filter(x => x > 0).pop(); }
    get BO() { return this.k(this.xBO); }
    /* beste ganze Stückzahl, wenn gebaut wird; null, wenn der Preis nirgends die Grenzkosten erreicht */
    best(p) {
      const x = loese(0, 3 * this.a, -2 * this.b, this.c - p).pop(); if (x == null || x <= 0) return null;
      const n = this.G(Math.floor(x), p) >= this.G(Math.ceil(x), p) ? Math.floor(x) : Math.ceil(x); return { x: n, G: this.G(n, p), genau: x };
    }
    get tex() { return poly([[this.a, 'x^3'], [-this.b, 'x^2'], [this.c, 'x'], [this.d, '']]); }
    get text() { return `${zahl0(this.a)}x^3-${zahl0(this.b)}x^2+${zahl0(this.c)}x+${zahl0(this.d)}`; }
  }
  const zahl0 = x => tz(x).replace('{,}', ',').replace(/\\,/g, '');

  /* Ein Zahlensatz zu Modell und Lage. Gezogen wird, bis alle Bedingungen halten: einfache Koeffizienten, deutlicher Abstand der beiden Preisuntergrenzen,
     krumme beste Menge, die naheliegenden falschen Mengen (geringste Stückkosten, geringste variable Stückkosten) klar neben der besten, der Preis im Umschlag klar neben der neuen Grenze. */
  function ziehe(modell, lage, ereignis, umschlag, seed) {
    const m = MODELLE.find(v => v.key === modell), z = zufall(seed), neben = (u, v, s) => Math.abs(u - v) / v >= s;
    for (let i = 0; i < 100000; i++) {
      const a = z.einer(m.a), xm = z.einer(m.xm), bm = z.einer(m.bm), d = z.einer(m.d), b = +(2 * a * xm).toFixed(6), c = +(bm + a * xm * xm).toFixed(6);
      if (Math.abs(c - Math.round(c)) > EPS || Math.abs(b * 100 - Math.round(b * 100)) > 1e-6 || b * b >= 3 * a * c) continue;
      const f = new Kosten(a, b, c, d), BO = f.BO, xBO = f.xBO;
      if (BO < 1.3 * bm || BO > 2.6 * bm) continue;
      const [lo, hi] = lage === 'A' ? [bm + .35 * (BO - bm), bm + .75 * (BO - bm)] : lage === 'B' ? [.82 * bm, .93 * bm] : [1.05 * BO, 1.13 * BO];
      const p = z.aus(Math.ceil(lo), Math.floor(hi)), w = f.best(p);
      if (p % 5 === 0 || !w || w.x % 10 === 0) continue;
      if (lage === 'A' ? w.G < -.85 * d || w.G > -.15 * d : lage === 'B' ? w.G > -1.08 * d : w.G < .05 * d) continue;
      if (lage !== 'B' && !(neben(xBO, w.x, .04) && neben(xm, w.x, .04))) continue;
      const dl = ereignis === 'miete' ? z.aus(5000, 60000, 1000) : z.aus(10, 60, 2), g = ereignis === 'miete' ? new Kosten(a, b, c, d + dl) : new Kosten(a, b, c + dl, d), BO2 = g.BO;
      if (ereignis === 'miete' ? dl < .2 * d || dl > .4 * d : dl < .07 * BO || dl > .16 * BO) continue;
      if (BO2 - BO < 16) continue;
      const [l2, h2] = umschlag === 'ueber' ? [1.05 * BO2, 1.12 * BO2] : [BO + .3 * (BO2 - BO), BO2 - .35 * (BO2 - BO)];
      if (Math.ceil(l2) > Math.floor(h2)) continue;
      const pU = z.aus(Math.ceil(l2), Math.floor(h2)), v = g.best(pU);
      if (!v || Math.abs(pU - BO2) < 8 || pU - BO < 6) continue;
      const cap = Math.ceil(1.35 * Math.max(w.x, v.x, xBO) / 50) * 50, p0 = Math.max(Math.ceil(1.18 * BO / 10) * 10, Math.ceil((p + 15) / 10) * 10);
      /* Stückzahlen für die kleinen Fragen: Zehner, abseits der Kennzahlen und nicht so groß, dass ein weiterer Anhänger ein Vielfaches des Preises kostet */
      const frei = reihe(Math.ceil(.55 * xm / 10) * 10, Math.floor(1.15 * xBO / 10) * 10, 10).filter(n => [xm, xBO, w.x, g.xBO].every(y => neben(n, y, .04)));
      if (frei.length < 4) continue;
      const n1 = z.einer(frei), n2 = z.einer(frei.filter(n => n !== n1)), n3 = z.einer(frei.filter(n => n !== n1 && n !== n2));
      return { modell: m, lage, ereignis, umschlag, seed, f, g, p, p0, w, dl, pU, v, cap, n1, n2, n3, wahl: [z.aus(0, 2), z.aus(0, 2), z.aus(0, 2), z.aus(0, 1)] };
    }
    throw new Error('Kein Zahlensatz: ' + [modell, lage, ereignis, umschlag, seed]);
  }

  /* Leute, die Fragen stellen */
  const LEUTE = { buch: 'Buchhalterin', meister: 'Meister', vertrieb: 'Vertriebsleiterin', einkauf: 'Einkäufer', chefin: 'Gesellschafterin', bank: 'Hausbank', miete: 'Vermieterin', stahl: 'Stahlhändler', kette: 'Handelskette' };

  /* Die acht Fragen des Kapitels. frage: Anlass im Szenario, ohne Fachbegriff. tipp: nennt, was gesucht ist. weg: vollständiger Rechenweg. merke: Zeile im Notizblock. */
  function fragen(s) {
    const { f, g, p, p0, n1, n2, n3, dl, modell: { name, mz, mzD } } = s, miete = s.ereignis === 'miete', T = [], N = n => zahl(n, 0);
    const xm = f.xBM, BM = f.BM, BO = f.BO, xBO = f.xBO, kvTex = h => poly([[h.a, 'x^2'], [-h.b, 'x'], [h.c, '']]), KvTex = poly([[f.a, 'x^3'], [-f.b, 'x^2'], [f.c, 'x']]);
    const bek = [[f.d, 'der feste Teil der Kosten'], [f.K(n1), `das, was ${N(n1)} Stück insgesamt kosten`], [f.Kv(n1), `das, was bei ${N(n1)} Stück für Material und Lohn anfällt`], [f.K(n2), `das, was ${N(n2)} Stück insgesamt kosten`],
      [f.Kv(n2), `das, was bei ${N(n2)} Stück für Material und Lohn anfällt`], [p * n1, `die Einnahme aus ${N(n1)} Stück zum neuen Preis`], [p0 * n1, `die Einnahme aus ${N(n1)} Stück zum alten Preis`], [f.G(n1, p0), `das Ergebnis bei ${N(n1)} Stück zum alten Preis`],
      [f.k(n2), `das, was ein Stück bei ${N(n2)} Stück im Schnitt insgesamt kostet`], [f.kv(n2), `Material und Lohn je Stück bei ${N(n2)} Stück`], [f.Ks(n2), `das, was bei ${N(n2)} Stück ein zusätzliches kostet`],
      [xm, 'eine Stückzahl, kein Betrag'], [xBO, 'eine Stückzahl, kein Betrag'], [f.K(xm), `das, was ${N(xm)} Stück zusammen kosten`], [f.Kv(xm), `das, was bei ${N(xm)} Stück zusammen für Material und Lohn anfällt`],
      [f.k(xm), `das, was ein Stück bei ${N(xm)} Stück insgesamt kostet`], [BM, 'die Grenze, ab der Material und Lohn gedeckt sind'], [BO, 'die Grenze, ab der auf Dauer alle Kosten gedeckt sind']];
    const bek2 = [[BM, 'die Grenze vor der Änderung'], [BM + dl / xm, `die alte Grenze, wenn man die Erhöhung auf ${N(xm)} Stück verteilt`], [g.BO, 'die Grenze, ab der auf Dauer alle Kosten gedeckt sind'], [dl, 'nur die Erhöhung'], [miete ? f.d : f.c, 'die Zahl vor der Änderung'],
      [f.K(n3), 'der Betrag vor der Änderung'], ...bek.filter(b => b[0] !== BM)];
    const neu = (id, o) => T.push({ id, wert: KLEIN, tol: 1, einheit: '€', hinweis: { Stück: 'Ganze Stückzahl.', '': '' }[o.einheit] ?? 'Auf ganze Euro gerundet genügt.', bekannt: (o.zwei ? bek2 : bek).map(([wert, name]) => ({ wert, name })), ...o });
    const setze = (h, n) => `${tz(h.a)}\\cdot ${tz(n)}^3-${tz(h.b)}\\cdot ${tz(n)}^2+${tz(h.c)}\\cdot ${tz(n)}`;

    /* Block 1: Kosten insgesamt */
    [() => neu('gesamt', { wer: 'buch', frage: `Letztes Quartal haben wir ${N(n1)} ${mz} gebaut. Welche Summe schreibe ich dafür als Kosten in die Bücher?`, soll: f.K(n1),
        tipp: 'Sie braucht die Gesamtkosten. Setz die Stückzahl in die Kostenfunktion ein.', weg: `$K(${tz(n1)})=${setze(f, n1)}+${tz(f.d)}=${tz(f.K(n1), 2)}$`, merke: `${N(n1)} Stück kosten ${eur(f.K(n1))}` }),
     () => neu('fest', { wer: 'miete', frage: 'Man hört, die Preise fallen. Angenommen, ihr baut ein Quartal lang nichts: Welche Kosten hättet ihr trotzdem?', soll: f.d, betrag: true,
        tipp: 'Sie fragt nach den Fixkosten. Welcher Teil der Kostenfunktion bleibt übrig, wenn die Stückzahl 0 ist?', weg: `$K(0)=${tz(f.d)}$. Dieser Teil fällt auch bei Stillstand an.`, merke: `Kosten bei Stillstand: ${eur(f.d)}` }),
     () => neu('budget', { wer: 'einkauf', frage: `Für Material und Lohn sind ${eur(f.Kv(n1), 0)} freigegeben. Wie viele ${mz} können wir damit bauen?`, soll: n1, einheit: 'Stück',
        tipp: 'Material und Lohn sind die variablen Kosten: die Kostenfunktion ohne den festen Teil. Sie sollen genau diesen Betrag ergeben.',
        weg: `$K_v(x)=${KvTex}$. Aus $K_v(x)=${tz(f.Kv(n1), 0)}$ wird $${KvTex}-${tz(f.Kv(n1), 0)}=0$ mit der einzigen Lösung $x\\approx ${tz(n1)}$.`, merke: `${eur(f.Kv(n1), 0)} Material und Lohn reichen für ${N(n1)} Stück` })][s.wahl[0]]();
    /* Block 2: der neue Preis */
    [() => neu('einnahme', { wer: 'vertrieb', frage: `Angenommen, wir verkaufen ${N(n1)} ${mz} zum neuen Preis. Wie viel nehmen wir ein?`, soll: p * n1,
        tipp: 'Sie fragt nach dem Erlös: Preis mal Stückzahl.', weg: `$E(${tz(n1)})=${tz(p)}\\cdot ${tz(n1)}=${tz(p * n1)}$`, merke: `${N(n1)} Stück bringen ${eur(p * n1)} ein` }),
     () => neu('ergebnis', { wer: 'chefin', frage: `Nehmen wir an, wir bauen und verkaufen ${N(n1)} ${mz} zum neuen Preis. Was bleibt unterm Strich? Einen Verlust bitte mit Minus.`, soll: f.G(n1, p),
        tipp: 'Sie fragt nach dem Gewinn: Erlös minus Gesamtkosten. Er kann negativ sein.', weg: `$G(${tz(n1)})=${tz(p)}\\cdot ${tz(n1)}-K(${tz(n1)})=${tz(p * n1)}-${tz(f.K(n1), 2)}=${tz(f.G(n1, p), 2)}$`, merke: `Ergebnis bei ${N(n1)} Stück: ${eur(f.G(n1, p))}` }),
     () => neu('einbusse', { wer: 'vertrieb', frage: `Bei ${N(n1)} ${mzD}: Wie viel weniger nehmen wir ein als zum alten Preis?`, soll: (p0 - p) * n1, betrag: true,
        tipp: 'Vergleiche den Erlös vorher und nachher bei derselben Stückzahl.', weg: `$(${tz(p0)}-${tz(p)})\\cdot ${tz(n1)}=${tz((p0 - p) * n1)}$`, merke: `Bei ${N(n1)} Stück fehlen ${eur((p0 - p) * n1)} Einnahmen` })][s.wahl[1]]();
    /* Block 3: je Stück */
    const extra = Math.max(Math.abs(f.K(n2 + 1) - f.K(n2) - f.Ks(n2)), Math.abs(f.K(n2) - f.K(n2 - 1) - f.Ks(n2)));
    [() => neu('schnitt', { wer: 'buch', frage: `Wenn wir ${N(n2)} ${mz} bauen: Was kostet uns einer im Schnitt, alles eingerechnet?`, soll: f.k(n2),
        tipp: 'Sie meint die Stückkosten: die Gesamtkosten, verteilt auf alle gebauten Anhänger.', weg: `$k(${tz(n2)})=\\frac{K(${tz(n2)})}{${tz(n2)}}=\\frac{${tz(f.K(n2), 2)}}{${tz(n2)}}\\approx ${tz(f.k(n2), 2)}$`, merke: `Bei ${N(n2)} Stück kostet einer im Schnitt ${eur(f.k(n2))}` }),
     () => neu('material', { wer: 'meister', frage: `Die Halle mal außen vor: Wie viel Material und Lohn steckt im Schnitt in einem ${name}, wenn wir ${N(n2)} Stück bauen?`, soll: f.kv(n2),
        tipp: 'Er meint die variablen Stückkosten: die Kosten ohne den festen Teil, verteilt auf alle gebauten Anhänger.', weg: `$k_v(x)=${kvTex(f)}$, also $k_v(${tz(n2)})\\approx ${tz(f.kv(n2), 2)}$`, merke: `Bei ${N(n2)} Stück: ${eur(f.kv(n2))} Material und Lohn je Stück` }),
     () => neu('zusatz', { wer: 'vertrieb', frage: `${N(n2)} ${mz} sind geplant. Ein Stammkunde will noch einen zusätzlich. Was kostet uns dieser eine ungefähr?`, soll: f.Ks(n2), tol: Math.max(1, extra + 0.6),
        tipp: 'Sie fragt nach den Grenzkosten: Um wie viel steigen die Gesamtkosten durch einen Anhänger mehr?', weg: `$K'(x)=${poly([[3 * f.a, 'x^2'], [-2 * f.b, 'x'], [f.c, '']])}$, also $K'(${tz(n2)})\\approx ${tz(f.Ks(n2), 2)}$`, merke: `Bei ${N(n2)} Stück kostet ein zusätzlicher etwa ${eur(f.Ks(n2))}` })][s.wahl[2]]();
    /* die beiden Preisuntergrenzen */
    neu('kurz', { wert: GROSS, wer: 'meister', frage: 'Wie tief darf der Preis fallen, bis er nicht einmal mehr Material und Lohn deckt? Nimm an, wir bauen die Stückzahl, bei der das am günstigsten ist.', soll: BM,
      tipp: 'Er sucht die kurzfristige Preisuntergrenze: den kleinsten Wert der variablen Stückkosten.',
      weg: `$k_v(x)=${kvTex(f)}$. Aus $k_v'(x)=${poly([[2 * f.a, 'x'], [-f.b, '']])}=0$ folgt $x=${tz(xm)}$. Wegen $k_v^{\\prime\\prime}(x)=${tz(2 * f.a)}>0$ ist das ein Minimum. $k_v(${tz(xm)})=${tz(BM, 2)}$.`, merke: `Material und Lohn gedeckt ab ${eur(BM)}` });
    neu('lang', { wert: GROSS, wer: 'bank', frage: 'Der Kredit läuft noch Jahre. Welchen Preis braucht Velotec mindestens, damit auf Dauer alle Kosten gedeckt sind?', soll: BO,
      tipp: 'Die Bank fragt nach der langfristigen Preisuntergrenze: dem kleinsten Wert der Stückkosten. Jetzt zählt auch der feste Teil.', weg: wegLang(f), merke: `Auf Dauer alles gedeckt ab ${eur(BO, 0)}` });
    /* nach der Änderung */
    neu('term', { zwei: true, wer: 'buch', einheit: '', frage: `Wenn ${miete ? 'die Miete steigt' : 'das Material teurer wird'}, stimmt unsere Kostenfunktion nicht mehr. Genau eine Zahl darin ändert sich. Wie lautet sie jetzt?`, soll: miete ? g.d : g.c, tol: 0.5,
      tipp: 'Fällt die Erhöhung auch an, wenn nichts gebaut wird, oder nur für jeden gebauten Anhänger?',
      weg: miete ? `Die Miete fällt auch bei Stillstand an, sie gehört zum festen Teil: $${tz(f.d)}+${tz(dl)}=${tz(g.d)}$.` : `Das Material kostet je Anhänger ${eur(dl)} mehr, bei $x$ Stück also $${tz(dl)}x$. Damit ändert sich die Zahl vor $x$: $${tz(f.c)}+${tz(dl)}=${tz(g.c)}$.`, merke: `Neue Zahl in $K(x)$: ${zahl(miete ? g.d : g.c)}` });
    [() => neu('gesamt2', { zwei: true, wer: 'chefin', frage: `Was kosten uns ${N(n3)} ${mz} ab jetzt insgesamt?`, soll: g.K(n3), tipp: 'Sie fragt nach den Gesamtkosten mit der neuen Kostenfunktion.',
        weg: `$K(${tz(n3)})=${setze(g, n3)}+${tz(g.d)}=${tz(g.K(n3), 2)}$`, merke: `${N(n3)} Stück kosten jetzt ${eur(g.K(n3))}` }),
     () => miete ? neu('anteil', { zwei: true, wer: 'vertrieb', frage: `Wenn wir ${N(n3)} ${mz} bauen: Um wie viel verteuert die Miete jeden einzelnen?`, soll: dl / n3, tol: 0.6, tipp: 'Verteile die Erhöhung auf alle gebauten Anhänger.',
        weg: `$\\frac{${tz(dl)}}{${tz(n3)}}\\approx ${tz(dl / n3, 2)}$`, merke: `Bei ${N(n3)} Stück: ${eur(dl / n3)} mehr Miete je Stück` })
      : neu('mehr', { zwei: true, wer: 'chefin', frage: `Bei ${N(n3)} ${mzD} im Quartal: Wie viel mehr als bisher zahlen wir dann insgesamt?`, soll: dl * n3, tipp: 'Die Erhöhung fällt bei jedem Anhänger an.', weg: `$${tz(dl)}\\cdot ${tz(n3)}=${tz(dl * n3)}$`, merke: `Bei ${N(n3)} Stück: ${eur(dl * n3)} Mehrkosten im Quartal` })][s.wahl[3]]();
    neu('kurz2', { zwei: true, wert: GROSS, wer: 'meister', frage: 'Und meine Grenze vom letzten Mal? Ab welchem Preis lohnt es sich jetzt, wenigstens für ein Quartal weiterzubauen?', soll: g.BM,
      tipp: miete ? 'Er meint wieder die kurzfristige Preisuntergrenze. Überlege, ob die Miete zu den variablen Kosten gehört.' : 'Er meint wieder die kurzfristige Preisuntergrenze. Überlege, ob das Material zu den variablen Kosten gehört.',
      weg: miete ? `Die Miete fällt auch bei Stillstand an. $k_v(x)=${kvTex(f)}$ ändert sich nicht, also bleibt es bei ${eur(BM)}.` : `Das Material gehört zu den variablen Kosten: $k_v(x)=${kvTex(g)}$. Jeder Wert steigt um ${eur(dl)}, auch der kleinste: $${tz(BM)}+${tz(dl)}=${tz(g.BM, 2)}$.`,
      merke: `Material und Lohn jetzt gedeckt ab ${eur(g.BM)}` });
    return T;
  }
  function wegLang(f) {
    return `$k(x)=${poly([[f.a, 'x^2'], [-f.b, 'x'], [f.c, '']])}+\\frac{${tz(f.d)}}{x}$. Aus $k'(x)=0$ wird nach Multiplikation mit $x^2$ die Gleichung $${poly([[2 * f.a, 'x^3'], [-f.b, 'x^2'], [-f.d, '']])}=0$ mit $x\\approx ${tz(f.xBO, 1)}$. Dort hat $k$ sein Minimum: $k(${tz(f.xBO, 1)})\\approx ${tz(f.BO, 2)}$.`;
  }

  /* ---------- Entscheidung 1: Stückzahl (0 = Stillstand) ----------
     sehr gut: höchstens 2 % neben der besten Stückzahl; brauchbar: gebaut und mindestens der halbe mögliche Vorteil gegenüber Stillstand. */
  const FENSTER = 0.02, SPIEL = 5;
  function werteMenge(s, x) {
    const { f, p, w, lage } = s, G = f.G(x, p), still = -f.d, bauen = lage !== 'B', best = bauen ? w : { x: 0, G: still };
    const stufe = !bauen ? (x === 0 ? 'gut' : 'daneben') : x > 0 && Math.abs(x - w.x) <= Math.max(1, FENSTER * w.x) ? 'gut' : x > 0 && G >= still + (w.G - still) / 2 ? 'brauchbar' : 'daneben';
    return { x, G, best, still, stufe, bauen };
  }
  /* wahl: die eigene Entscheidung; satz: was der Preis bedeutet; zeilen: Stillstand, beste und eigene Stückzahl im Vergleich; rechnung: wie man darauf kommt */
  function berichtMenge(s, e) {
    const { f, p, w, lage, modell: { name, mz } } = s, BM = eur(f.BM), BO = eur(f.BO, 0), unterschied = Math.round(e.best.G - e.G), diff = eur(unterschied), nahe = (x, y) => Math.abs(x - y) <= 0.02 * y;
    const kopf = e.stufe === 'gut' ? (unterschied ? 'So gut wie perfekt.' : 'Besser ging es nicht.') : !e.x ? 'Stillstand war hier die teurere Wahl.' : !e.bauen ? 'Stillstand wäre besser gewesen.' : e.stufe === 'brauchbar' ? 'Bauen war richtig, die Stückzahl noch nicht.' : 'Bauen war richtig, aber nicht mit dieser Stückzahl.';
    const grund = e.stufe === 'gut' ? (!e.bauen ? 'Jede Produktion hätte den Verlust vergrößert.' : unterschied ? `Mit ${zahl(w.x)} wären es nur ${diff} mehr gewesen.` : 'Mehr war in diesem Quartal nicht zu holen.')
      : !e.x ? `Mit ${zahl(w.x)} Stück wäre das Ergebnis um ${diff} besser gewesen.` : !e.bauen ? `Das kostet ${diff} mehr als Stillstand.`
      : (nahe(e.x, f.xBO) ? 'Dort sind die Stückkosten am kleinsten, gesucht war aber das beste Ergebnis.' : nahe(e.x, f.xBM) ? 'Dort kosten Material und Lohn je Stück am wenigsten, gesucht war aber das beste Ergebnis.' : e.x > w.x ? 'Die letzten Anhänger haben mehr gekostet, als sie eingebracht haben.' : 'Weitere Anhänger hätten noch mehr eingebracht als gekostet.') + ` Mit ${zahl(w.x)} Stück wären es ${diff} mehr gewesen.`;
    const wahl = `Du hast ${e.x ? `${zahl(e.x)} ${e.x === 1 ? name : mz} bauen lassen` : 'das Werk stillstehen lassen'}. ${grund}`;
    const satz = lage === 'A' ? `Der Preis von ${eur(p)} liegt unter der Grenze der Bank (${BO}), aber über der des Meisters (${BM}). Für ein Quartal zählt die des Meisters, denn die festen Kosten fallen ohnehin an.`
      : lage === 'B' ? `Der Preis von ${eur(p)} liegt sogar unter der Grenze des Meisters (${BM}). Er deckt bei keiner Stückzahl Material und Lohn.` : `Der Preis ist gefallen, liegt mit ${eur(p)} aber über den Grenzen des Meisters (${BM}) und der Bank (${BO}).`;
    /* in Lage B zeigt die Zeile zu w.x, dass selbst die günstigste Produktion mehr kostet als Stillstand */
    const zeilen = [...new Set([0, w.x, e.x])].sort((a, b) => a - b).map(x => [x ? `${zahl(x)} Stück` : 'Stillstand', eur(p * x), eur(f.Kv(x), 0), eur(f.d), sgn(Math.round(f.G(x, p))), x === e.best.x ? 'am besten' : '', x === e.x ? 'deine' : '']);
    const rechnung = lage === 'B' ? `Kleinster Wert von $k_v$: ${BM}. Der Marktpreis von ${eur(p)} liegt darunter, also bleibt das Werk zu.`
      : `Ein weiterer Anhänger lohnt sich, solange er weniger kostet, als er einbringt. Am besten ist es, wo beides gleich ist: $K'(x)=${tz(p)}$, also $${poly([[3 * f.a, 'x^2'], [-2 * f.b, 'x'], [f.c - p, '']])}=0$. Die größere Lösung ist $x\\approx ${tz(w.genau, 1)}$, also ${zahl(w.x)} Stück.`;
    return { kopf, wahl, satz, titel: 'Welche Stückzahl bringt am meisten?', spalten: ['', 'Einnahmen', 'Material, Lohn', 'feste Kosten', 'Ergebnis', ''], zeilen, rechnung };
  }

  /* ---------- Entscheidung 2: Mindestpreis für den Jahresvertrag ----------
     sehr gut: höchstens 5 € neben der neuen langfristigen Preisuntergrenze; brauchbar: Vertrag kommt richtigerweise zustande oder eben nicht; sonst daneben. */
  function werteVertrag(s, L) {
    const { g, pU, v } = s, grenze = g.BO, an = pU >= L, sollAn = pU >= grenze;
    return { L, an, sollAn, grenze, G: an ? v.G : 0, jahr: an ? 4 * v.G : 0, vertrag: 4 * v.G, stufe: Math.abs(L - grenze) <= SPIEL ? 'gut' : an === sollAn ? 'brauchbar' : 'daneben' };
  }
  function berichtVertrag(s, e) {
    const { f, g, pU, v, cap } = s, gr = eur(e.grenze, 0), alt = Math.abs(e.L - f.BO) <= 2, kurz = Math.abs(e.L - g.BM) <= 2, jahr = Math.round(Math.abs(e.vertrag));
    const kopf = e.stufe === 'gut' ? 'Deine Grenze stimmt.' : e.stufe === 'brauchbar' ? 'Gut ausgegangen, aber die Grenze stimmt nicht.' : e.an ? 'Dieser Vertrag ist ein Verlustgeschäft.' : 'Ein gutes Angebot ist geplatzt.';
    const grund = e.stufe === 'gut' ? '' : alt ? `${eur(e.L, 0)} war die Grenze vor der Erhöhung. Jetzt liegt sie bei ${gr}.` : kurz ? `${eur(e.L, 0)} deckt nur Material und Lohn. Du brauchst aber ${gr}.`
      : `Die richtige Grenze war ${gr}.` + (e.stufe === 'brauchbar' ? ' Bei einem anderen Preis im Umschlag wäre es schiefgegangen.' : '');
    const wahl = `Du hast mindestens ${eur(e.L)} verlangt, im Umschlag standen ${eur(pU)}. ${e.an ? 'Der Vertrag gilt.' : 'Es gibt keinen Vertrag.'} ${grund}`.trim();
    const satz = (e.an ? (e.vertrag >= 0 ? `Der Vertrag bringt im Jahr ${eur(jahr)} Gewinn.` : `Der Vertrag kostet im Jahr ${eur(jahr)}. Verpachten hätte nichts gekostet.`) : e.vertrag > 0 ? `Dir entgehen im Jahr ${eur(jahr)} Gewinn.` : `Zu diesem Preis hättest du im Jahr ${eur(jahr)} verloren. Verpachten ist besser.`)
      + ' Für ein ganzes Jahr zählt die Grenze der Bank, denn beim Verpachten entfallen auch die festen Kosten.';
    /* je Preis die beste Stückzahl und was sie im Jahr bringt */
    const zeilen = [[pU, 'Angebot'], [g.BO, 'richtige Grenze'], [e.L, 'dein Mindestpreis']].sort((a, b) => a[0] - b[0]).map(([p, n]) => { const b = g.best(p), x = b && Math.min(b.x, cap), G = b && Math.round(4 * g.G(x, p)), auf0 = n === 'richtige Grenze';
      return [n, eur(p, auf0 ? 0 : undefined), b ? `${zahl(x)} Stück` : 'keine', auf0 ? eur(0) : b ? sgn(G) : '–', n === 'dein Mindestpreis' ? 'deine' : '']; });
    const x = tz(g.xBO, 1), rechnung = `Gesucht ist der kleinste Wert der Stückkosten mit den neuen Zahlen: $k'(x)=0$ führt auf $x\\approx ${x}$ und $k(${x})\\approx ${tz(g.BO, 2)}$. ${s.ereignis === 'miete' ? 'Die höhere Miete verschiebt nur diese Grenze, nicht die des Meisters.' : `Das teurere Material verschiebt beide Grenzen um ${eur(s.dl)}.`}`;
    return { kopf, wahl, satz, titel: 'Was bringt welcher Preis?', spalten: ['', 'Preis je Stück', 'beste Stückzahl', 'Ergebnis im Jahr'], zeilen, rechnung };
  }

  function partie(modell, seed, wunsch, letzte) { const v = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(modell, v.lage, v.ereignis, v.umschlag, seed); }

  return { sgn, loese, rueckmeldung, MODELLE, LEUTE, FAELLE, ziehe, partie, fragen, werteMenge, berichtMenge, werteVertrag, berichtVertrag };
})();
if (typeof module !== 'undefined') module.exports = Preiskampf;
