'use strict';
/* Abendshow, Spiellogik ohne Oberfläche (README.md). Vier Teile:
   1. Hilfen (aus dem Preiskampf übernommen), 2. Punkte und Rückmeldung, 3. Binomialverteilung, 4. Kapitel */
const Abendshow = (() => {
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
  const eur = (x, n) => zahl(x, n) + NB + '€';
  const pct = (P, n = 1) => (P < 1 && P > 0.9995 ? 'über ' + zahl(99.9, 1) : zahl(100 * P, n)) + NB + '%';
  /* Zahl im Term: bis zu sechs Nachkommastellen, Dezimalkomma und Tausendergruppen in TeX */
  function tz(x, n = 6) {
    const s = String(+Math.abs(x).toFixed(n)).includes('e') ? Math.abs(x).toFixed(n).replace(/0+$/, '') : String(+Math.abs(x).toFixed(n)), [g, k] = s.split('.');
    return (x < 0 ? '-' : '') + (g.length > 3 ? g.replace(/\B(?=(\d{3})+$)/g, '\\,') : g) + (k ? '{,}' + k : '');
  }
  function parse(s) {
    const u = String(s == null ? '' : s).replace(/[\s\u00a0€%]/g, '').replace(/Stück/i, '').replace(/−/g, '-').replace(/^\+/, '');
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

  /* ---------- 2. Punkte (wie im Preiskampf) ---------- */
  const START = 500, KLEIN = 50, GROSS = 100, STUFEN = { gut: 100, brauchbar: 50, daneben: 0 };
  const punkteFrage = (wert, wie) => wie === 'allein' ? wert : wie === 'tipp' ? wert / 2 : -wert;
  const stimmt = (f, v) => v != null && Math.abs(v - f.soll) <= f.tol + EPS;
  const mitEinheit = (v, e) => zahl(v, Math.abs(v - Math.round(v)) < 0.05 ? 0 : e === '%' ? 1 : undefined) + (e ? NB + e : '');
  /* Rückmeldung ohne eigenen Text je Frage: Der Wert ist etwas anderes (f.bekannt, nur gleiche Einheit), knapp daneben, sonst allgemein */
  function rueckmeldung(f, v) {
    const ganz = Math.abs(v - Math.round(v)) < EPS, nah = f.einheit === '%' ? (ganz ? 0.5 : 0.1) : f.einheit === '€' ? 0.6 : 0.01;
    const t = f.bekannt.filter(b => Math.abs(b.wert - v) <= nah + EPS && Math.abs(b.wert - f.soll) > f.tol).sort((a, b) => Math.abs(a.wert - v) - Math.abs(b.wert - v))[0];
    if (t) return `${mitEinheit(v, f.einheit)} ist hier ${t.name}. Gefragt ist etwas anderes.`;
    if (f.einheit === '%' && Math.abs(v - f.soll) <= 1.5) return 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.';
    if (f.ganz && Math.abs(v - f.soll) <= 1) return 'Das ist knapp daneben. Prüfe auch die Zahlen direkt daneben.';
    return 'Lies noch einmal, was gefragt ist, und prüfe deinen Ansatz.';
  }

  /* ---------- 3. Binomialverteilung ---------- */
  function verteilung(n, p) {
    const pm = [], F = []; let v = Math.pow(1 - p, n), s = 0;
    for (let k = 0; k <= n; k++) { pm.push(v); s += v; F.push(Math.min(1, s)); v *= (n - k) / (k + 1) * p / (1 - p); }
    const bis = k => k < 0 ? 0 : F[Math.min(k, n)];
    return { n, p, pm, mu: n * p, sd: Math.sqrt(n * p * (1 - p)), bis, genau: k => pm[k] || 0, ab: k => 1 - bis(k - 1), zwischen: (a, b) => b < a ? 0 : bis(b) - bis(a - 1), kleinste: q => F.findIndex(w => w >= q) };
  }

  /* ---------- 4. Kapitel ---------- */
  const reihe = (lo, hi, st = 1) => Array.from({ length: Math.round((hi - lo) / st) + 1 }, (_, i) => lo + i * st);
  /* eins, mz: Kurzname; ein: Akkusativ; dat: „mit dem …“. hit: Trefferfelder von 12, erste: Zahl der ersten Gäste in den kleinen Fragen, rand: Breite der Ansage */
  const PREISE = [
    { key: 'riese', name: 'Riesenbär', eins: 'Bär', mz: 'Bären', ein: 'einen Riesenbären', dat: 'dem Riesenbären', hit: 1, felder: '1 von 12 Feldern', text: 'Selten, aber dann schaut das ganze Zelt hin.', ns: reihe(48, 132, 6), kosten: [28, 30, 35], gut: [60, 70, 80], karton: [2, 3, 4], erste: [6, 12], rand: [1, 3] },
    { key: 'pluesch', name: 'Plüschbär', eins: 'Bär', mz: 'Bären', ein: 'einen Plüschbären', dat: 'dem Plüschbären', hit: 2, felder: '2 von 12 Feldern', text: 'Der Klassiker. Passt auf dem Heimweg unter jeden Arm.', ns: reihe(48, 96, 6), kosten: [7, 8, 9], gut: [20, 25, 30], karton: [4, 5, 6], erste: [4, 9], rand: [1, 3] },
    { key: 'herz', name: 'Lebkuchenherz', eins: 'Herz', mz: 'Herzen', ein: 'ein Lebkuchenherz', dat: 'dem Lebkuchenherz', hit: 5, felder: '5 von 12 Feldern', text: 'Fast jeder Zweite geht mit einem Herz um den Hals.', ns: reihe(48, 96, 6), kosten: [3, 4], gut: [10, 12], karton: [6, 8, 10], erste: [2, 4], rand: [2, 5] },
  ];
  /* A: etwas Restbestand, B: der Restbestand reicht schon, C: Lieferung nur in Kartons */
  const LAGEN = ['A', 'B', 'C'], EREIGNISSE = ['gaeste', 'feld'], UMSCHLAG = ['ueber', 'unter'], EINSATZ = 100;
  const LEUTE = { wirt: 'Festwirt', liefer: 'Lieferant', kellner: 'Bühnenhelferin', mod: 'Moderator', kasse: 'Kassiererin' };
  /* 100 solche Wetten: etwa so viele gewonnen und verloren, Summe in Euro */
  const hundert = (P, pU) => { const g = Math.round(100 * P); return { g, v: 100 - g, summe: g * pU - (100 - g) * EINSATZ }; };
  const fair = P => EINSATZ * (1 - P) / P, spielraum = f => Math.max(3, 0.03 * f);

  /* Gezogen wird, bis alle Bedingungen halten: keine Wahrscheinlichkeit knapp an der Schwelle, „höchstens“ und „weniger als“ klar verschieden,
     die naheliegenden falschen Wettbeträge klar neben dem fairen, der Vorteil der Wette so groß, dass ihn auch die gerundete Rechnung mit 100 Wetten zeigt. */
  function ziehe(preis, lage, ereignis, umschlag, seed) {
    const m = PREISE.find(v => v.key === preis), z = zufall(seed), D = 0.013;
    for (let i = 0; i < 100000; i++) {
      const n = z.einer(m.ns), level = z.einer([0.9, 0.95, 0.95, 0.99]), v = verteilung(n, m.hit / 12), k1 = v.kleinste(level), knapp = (w, k) => w.bis(k) - level < 0.003 || level - w.bis(k - 1) < 0.003;
      if (knapp(v, k1)) continue;
      const lager = lage === 'B' ? k1 + z.aus(0, 2) : z.aus(1, k1 - 2), Pl = v.bis(lager);
      if (lage !== 'B' && (Pl < 0.03 || Pl > (lage === 'C' ? 0.5 : 0.88) || v.genau(lager) < D || Math.abs(Pl - v.genau(lager)) < D)) continue;
      const karton = lage === 'C' ? z.einer(m.karton) : 1, fehlt = Math.max(0, k1 - lager), soll = Math.ceil(fehlt / karton);
      /* bei Kartons darf die Faustregel „Erwartungswert plus zwei σ“ die beste Bestellung nicht treffen */
      if (lage === 'C' && (soll < 2 || fehlt % karton === 0 || Math.ceil((Math.ceil(v.mu + 2 * v.sd) - lager) / karton) === soll)) continue;
      const kosten = z.einer(m.kosten), gut = z.einer(m.gut), mu = v.mu;
      const a = Math.ceil(mu) - z.aus(...m.rand), b = Math.floor(mu) + z.aus(...m.rand), Pab = v.zwischen(a, b);
      if (a < 1 || Pab < 0.35 || Pab > 0.85 || v.genau(a) < D || v.genau(b) < D) continue;
      const k0 = Math.round(mu) + z.aus(-2, 2), erste = z.aus(...m.erste), voll = lager + z.aus(3, 8), stueck = z.aus(2, 5);
      if (k0 < 1 || v.genau(k0) < 0.02 || voll === k1) continue;
      /* Samstag */
      const n2 = ereignis === 'gaeste' ? n + z.einer([12, 18, 24]) : n, hit2 = m.hit + (ereignis === 'feld' ? 1 : 0), v2 = verteilung(n2, hit2 / 12), k2 = v2.kleinste(level), Pk = v2.bis(k1);
      if (knapp(v2, k2) || Pk < 0.3 || Pk > level - 0.03 || v2.genau(k1) < D || Math.abs(Pk - (1 - Pk)) < D) continue;
      const g = Math.round(v2.mu) + z.aus(-2, 3), P = v2.ab(g), f = fair(P), S = spielraum(f);
      if (P < 0.3 || P > 0.75 || Math.abs(f - EINSATZ) < 2 * S) continue;
      const alt = fair(v.ab(g)), mehr = fair(v2.ab(g + 1));
      if (Math.abs(alt - f) < 2 * S || Math.abs(mehr - f) < 2 * S) continue;
      const [lo, hi] = umschlag === 'ueber' ? [1.08 * f, 1.3 * f] : [0.72 * f, 0.92 * f], stufen = reihe(Math.ceil(lo / 5) * 5, Math.floor(hi / 5) * 5, 5).filter(x => x !== EINSATZ);
      if (!stufen.length) continue;
      const pU = z.einer(stufen), ew = P * pU - (1 - P) * EINSATZ, h100 = hundert(P, pU);
      if (Math.abs(ew) < 4 || Math.abs(h100.summe) < 200 || Math.sign(h100.summe) !== Math.sign(ew) || Math.abs(pU - f) < S + 1) continue;
      const wahl = [z.aus(0, 2), z.aus(0, 2), z.aus(0, 2), z.aus(0, 1), z.aus(0, 1)];
      /* Je Partie fällt der Binomial-Rechner bei einer großen Frage aus. bild: einzeln (Säulen addieren, höchstens sechs) oder summe (kumuliert) */
      let ausfall = z.einer([{ frage: 'ansage', bild: 'einzeln' }, { frage: 'ansage', bild: 'summe' }, { frage: 'neuk', bild: 'summe' }]);
      if (ausfall.bild === 'einzeln' && b - a > 5) ausfall = { frage: 'ansage', bild: 'summe' };
      return { preis: m, lage, ereignis, umschlag, seed, n, hit: m.hit, v, level, k1, lager, karton, soll, kosten, gut, a, b, k0, erste, voll, stueck, n2, hit2, v2, k2, g, P, fair: f, alt, mehr, spiel: S, pU, ew, h100, wahl, ausfall };
    }
    throw new Error('Kein Zahlensatz: ' + [preis, lage, ereignis, umschlag, seed]);
  }

  /* Die acht Fragen. frage: Anlass im Szenario, ohne Fachbegriff. tipp: nennt, was gesucht ist. weg: Rechenweg. merke: Zeile im Notizblock. */
  function fragen(s) {
    const { v, v2, n, n2, hit, hit2, a, b, k0, lager, k1, k2, level, kosten, gut, erste, voll, stueck, karton, preis: m } = s, T = [], mz = m.mz, st = k => `${zahl(k)} ${k === 1 ? m.eins : mz}`;
    const pt = h => `\\frac{${h}}{12}`, q = 1 - hit / 12, bern = (N, h, k) => `\\binom{${N}}{${k}}\\cdot\\left(${pt(h)}\\right)^{${k}}\\cdot\\left(${pt(12 - h)}\\right)^{${N - k}}`;
    const w = (P, name) => ({ wert: 100 * P, name: 'die Wahrscheinlichkeit für ' + name, e: '%' });
    /* naheliegende andere Lesarten zu einer Grenze k */
    const les = (V, k, zusatz = '') => [w(V.genau(k), `genau ${st(k)}${zusatz}`), w(V.bis(k), `höchstens ${st(k)}${zusatz}`), w(V.bis(k - 1), `weniger als ${st(k)}${zusatz}`), w(V.ab(k), `mindestens ${st(k)}${zusatz}`), w(V.ab(k + 1), `mehr als ${st(k)}${zusatz}`)];
    const mittel = [{ wert: v.mu, name: 'der Durchschnitt am Freitag', e: 'Stück' }, { wert: n - v.mu, name: 'die durchschnittliche Zahl der Gäste ohne Gewinn', e: 'Stück' }, { wert: n, name: 'die Zahl der Drehs am Freitag', e: 'Stück' }, { wert: hit, name: 'die Zahl der Gewinnfelder am Freitag', e: 'Stück' }];
    const neu = o => T.push({ wert: KLEIN, einheit: '%', tol: 0.6, hinweis: 'Auf ganze Prozent gerundet genügt.', ...o, bekannt: (o.bekannt || []).filter(x => x.e === (o.einheit || '%')) });
    const STK = { einheit: 'Stück', tol: 0.01, hinweis: 'Eine Kommazahl ist erlaubt.' }, EUR = { einheit: '€', tol: 0.5, hinweis: '' };

    [() => neu({ id: 'mittel', ...STK, wer: 'kellner', frage: `Ich überreiche auf der Bühne die gewonnenen ${mz}. Mit wie vielen muss ich an so einem Abend im Schnitt rechnen?`, soll: v.mu, bekannt: mittel,
        tipp: 'Sie fragt nach dem Erwartungswert: Zahl der Drehs mal Trefferwahrscheinlichkeit.', weg: `$\\mu=n\\cdot p=${n}\\cdot ${pt(hit)}=${tz(v.mu)}$`, merke: `Im Schnitt gehen ${st(v.mu)} weg` }),
     () => neu({ id: 'nieten', ...STK, wer: 'kellner', frage: `Wer nichts gewinnt, bekommt von mir eine Breze zum Trost. Wie viele Brezen brauche ich im Schnitt?`, soll: n - v.mu, bekannt: mittel.concat({ wert: v.mu, name: `die durchschnittliche Zahl der ${mz}`, e: 'Stück' }).slice(1),
        tipp: 'Sie fragt nach dem Erwartungswert, aber für die Gäste ohne Gewinn.', weg: `$${n}\\cdot ${pt(12 - hit)}=${tz(n - v.mu)}$`, merke: `Im Schnitt gehen ${zahl(n - v.mu)} Gäste ohne Gewinn von der Bühne` }),
     () => neu({ id: 'einer', wer: 'mod', frage: 'Gleich hole ich den ersten Gast auf die Bühne. Wie wahrscheinlich gewinnt dieser eine Gast?', soll: 100 * hit / 12, bekannt: [w(q, 'eine Niete')],
        tipp: 'Er fragt nach der Trefferwahrscheinlichkeit $p$ bei einem einzelnen Dreh.', weg: `$p=${pt(hit)}\\approx ${tz(100 * hit / 12, 1)}\\,\\%$`, merke: `Ein einzelner Dreh gewinnt mit ${pct(hit / 12)}` })][s.wahl[0]]();
    [() => s.lage === 'C' ? neu({ id: 'liefern', ...EUR, wer: 'liefer', frage: `Angenommen, ich bringe dir ${stueck} Kartons. Was bezahlst du mir?`, soll: stueck * karton * kosten, bekannt: [{ wert: stueck * kosten, name: `der Preis für ${stueck} einzelne ${mz}`, e: '€' }, { wert: karton * kosten, name: 'der Preis für einen Karton', e: '€' }],
        tipp: `In jedem Karton sind ${karton} ${mz}.`, weg: `$${stueck}\\cdot ${karton}\\cdot ${kosten}=${tz(stueck * karton * kosten)}$`, merke: `${stueck} Kartons kosten ${eur(stueck * karton * kosten)}` })
      : neu({ id: 'liefern', ...EUR, wer: 'liefer', frage: `Angenommen, ich fülle dein Lager auf ${zahl(voll)} ${mz} auf. Was bezahlst du mir?`, soll: (voll - lager) * kosten, bekannt: [{ wert: voll * kosten, name: `der Preis für alle ${zahl(voll)} ${mz}`, e: '€' }, { wert: lager * kosten, name: 'der Wert des Vorrats im Lager', e: '€' }],
        tipp: `Nur die fehlenden ${mz} kosten etwas.`, weg: `$(${voll}-${lager})\\cdot ${kosten}=${tz((voll - lager) * kosten)}$`, merke: `Auffüllen auf ${zahl(voll)} ${mz} kostet ${eur((voll - lager) * kosten)}` }),
     () => neu({ id: 'gutschein', ...EUR, wer: 'kasse', frage: `Nehmen wir an, heute Abend fehlen ${stueck} ${mz}. Wie viel mehr geben wir dann für Gutscheine aus, als die ${stueck} ${mz} gekostet hätten?`, soll: stueck * (gut - kosten), bekannt: [{ wert: stueck * gut, name: `der Preis für ${stueck} Gutscheine`, e: '€' }, { wert: stueck * kosten, name: `der Preis für ${stueck} ${mz}`, e: '€' }, { wert: gut - kosten, name: 'der Unterschied bei einem einzigen Gutschein', e: '€' }],
        tipp: 'Vergleiche die Kosten je Stück und nimm den Unterschied mal die Anzahl.', weg: `$${stueck}\\cdot(${gut}-${kosten})=${tz(stueck * (gut - kosten))}$`, merke: `Fehlen ${stueck} ${mz}, kostet das ${eur(stueck * (gut - kosten))} mehr` }),
     () => neu({ id: 'wert', ...EUR, wer: 'kasse', frage: `Wie viel Geld geht an so einem Abend im Schnitt in Form von ${mz} über die Bühne?`, soll: v.mu * kosten, bekannt: [{ wert: n * kosten, name: 'der Betrag, wenn jeder Dreh gewinnt', e: '€' }, { wert: v.mu * gut, name: 'der Betrag, wenn alle einen Gutschein bekommen', e: '€' }],
        tipp: `Bestimme zuerst, wie viele ${mz} im Schnitt weggehen.`, weg: `$\\mu=${n}\\cdot ${pt(hit)}=${tz(v.mu)}$, also $${tz(v.mu)}\\cdot ${kosten}=${tz(v.mu * kosten)}$`, merke: `Im Schnitt gehen ${mz} für ${eur(v.mu * kosten)} weg` })][s.wahl[1]]();
    const qe = Math.pow(q, erste);
    [() => neu({ id: 'genau', wer: 'kasse', frage: `Voriges Jahr gingen bei ${n} Drehs genau ${st(k0)} weg. Wie wahrscheinlich ist es, dass es heute wieder genau ${zahl(k0)} sind?`, soll: 100 * v.genau(k0), bekannt: les(v, k0),
        tipp: 'Sie fragt nach einer Einzelwahrscheinlichkeit, also nach der Bernoulli-Formel.', weg: `$P(X=${k0})=${bern(n, hit, k0)}\\approx ${tz(100 * v.genau(k0), 1)}\\,\\%$`, merke: `Genau ${st(k0)}: ${pct(v.genau(k0))}` }),
     () => neu({ id: 'keiner', wer: 'mod', frage: `Ein lahmer Start wäre schlimm. Wie wahrscheinlich gewinnt von den ersten ${erste} Gästen niemand?`, soll: 100 * qe, bekannt: [w(1 - qe, 'mindestens einen Gewinn'), w(q, 'eine Niete bei einem einzelnen Dreh')],
        tipp: `Gesucht ist die Wahrscheinlichkeit für ${erste} Nieten hintereinander.`, weg: `$\\left(${pt(12 - hit)}\\right)^{${erste}}\\approx ${tz(100 * qe, 1)}\\,\\%$`, merke: `Kein Gewinn bei den ersten ${erste} Gästen: ${pct(qe)}` }),
     () => neu({ id: 'einmal', wer: 'mod', frage: `Ich brauche früh einen Gewinn, damit Stimmung aufkommt. Wie wahrscheinlich gewinnt von den ersten ${erste} Gästen wenigstens einer?`, soll: 100 * (1 - qe), bekannt: [w(qe, 'gar keinen Gewinn'), w(hit / 12, 'einen Gewinn bei einem einzelnen Dreh')],
        tipp: 'Denk an das Gegenereignis: Niemand gewinnt.', weg: `$1-\\left(${pt(12 - hit)}\\right)^{${erste}}\\approx ${tz(100 * (1 - qe), 1)}\\,\\%$`, merke: `Mindestens ein Gewinn bei den ersten ${erste} Gästen: ${pct(1 - qe)}` })][s.wahl[2]]();
    const aus = id => s.ausfall.frage === id ? s.ausfall.bild : '', pz = P => `${tz(100 * P, 1)}\\,\\%`, au = aus('ansage');
    neu({ id: 'ansage', ausfall: au, tol: au ? 0.85 : 0.6, wert: GROSS, wer: 'mod', frage: `Ich will ansagen: „Heute gehen ${a} bis ${b} ${mz} weg!“ Mit welcher Wahrscheinlichkeit behalte ich recht?`, soll: 100 * v.zwischen(a, b),
      bekannt: [w(v.zwischen(a + 1, b - 1), `mehr als ${a} und weniger als ${b} ${mz}`), w(v.zwischen(a + 1, b), `mehr als ${a} und höchstens ${b} ${mz}`), w(v.zwischen(a, b - 1), `mindestens ${a} und weniger als ${b} ${mz}`), w(v.bis(b), `höchstens ${st(b)}`), w(v.ab(a), `mindestens ${st(a)}`), w(1 - v.zwischen(a, b), 'eine falsche Ansage')],
      tipp: `Er fragt nach einer Intervallwahrscheinlichkeit. ${a} und ${b} gehören dazu.${au === 'einzeln' ? ' Fahr über die Säulen und addiere.' : au ? ` Das Diagramm zeigt die Wahrscheinlichkeit für höchstens $k$ ${mz}. Zieh ab, was unter ${a} liegt.` : ''}`,
      weg: au === 'einzeln' ? `Addiere die Säulen von ${a} bis ${b}, in Prozent: ${reihe(a, b).map(k => zahl(100 * v.genau(k), 1)).join(' + ')} ≈ ${zahl(100 * v.zwischen(a, b), 1)}.` : `$P(${a}\\le X\\le ${b})=P(X\\le ${b})-P(X\\le ${a - 1})${au ? `$<br>Abgelesen: $${pz(v.bis(b))}-${pz(v.bis(a - 1))}` : ''}\\approx ${pz(v.zwischen(a, b))}$`, merke: `${a} bis ${b} ${mz}: ${pct(v.zwischen(a, b))}` });
    neu({ id: 'vorrat', wert: GROSS, wer: 'wirt', frage: `Im Lager ${lager === 1 ? 'liegt' : 'liegen'} noch ${st(lager)}. Wie sicher ${lager === 1 ? 'reicht das' : 'reichen die'}, wenn wir nichts nachbestellen?`, soll: 100 * v.bis(lager), bekannt: les(v, lager),
      tipp: `Der Vorrat reicht, wenn höchstens ${st(lager)} gewonnen ${lager === 1 ? 'wird' : 'werden'}.`, weg: `$P(X\\le ${lager})\\approx ${tz(100 * v.bis(lager), 1)}\\,\\%$ mit $n=${n}$ und $p=${pt(hit)}$`, merke: `${st(lager)} ${lager === 1 ? 'reicht' : 'reichen'} mit ${pct(v.bis(lager))}` });
    /* Samstag */
    [() => neu({ id: 'mehr', zwei: true, ...STK, wer: 'kellner', frage: `Ich überreiche wieder die gewonnenen ${mz}. Mit wie vielen mehr als gestern muss ich heute im Schnitt rechnen?`, soll: v2.mu - v.mu, bekannt: mittel.concat({ wert: v2.mu, name: 'der Durchschnitt für heute', e: 'Stück' }, { wert: n2, name: 'die Zahl der Drehs heute', e: 'Stück' }),
        tipp: 'Vergleiche die beiden Erwartungswerte.', weg: `$${n2}\\cdot ${pt(hit2)}-${n}\\cdot ${pt(hit)}=${tz(v2.mu)}-${tz(v.mu)}=${tz(v2.mu - v.mu)}$`, merke: `Im Schnitt heute ${st(v2.mu)}, ${zahl(v2.mu - v.mu)} mehr als gestern` }),
     () => neu({ id: 'mittel2', zwei: true, ...STK, wer: 'kellner', frage: `Ich überreiche wieder die gewonnenen ${mz}. Mit wie vielen muss ich heute im Schnitt rechnen?`, soll: v2.mu, bekannt: mittel.concat({ wert: n2, name: 'die Zahl der Drehs heute', e: 'Stück' }),
        tipp: 'Sie fragt nach dem neuen Erwartungswert.', weg: `$\\mu=${n2}\\cdot ${pt(hit2)}=${tz(v2.mu)}$`, merke: `Im Schnitt gehen heute ${st(v2.mu)} weg` })][s.wahl[3]]();
    const alt = les(v, k1, ' am Freitag');
    [() => neu({ id: 'sicher2', zwei: true, wer: 'kasse', frage: `Es liegen ${st(k1)} bereit. Wie sicher reichen sie heute?`, soll: 100 * v2.bis(k1), bekannt: les(v2, k1).concat(alt),
        tipp: `Sie reichen, wenn höchstens ${st(k1)} gewonnen werden. Achte darauf, was sich geändert hat.`, weg: `$P(X\\le ${k1})\\approx ${tz(100 * v2.bis(k1), 1)}\\,\\%$ mit $n=${n2}$ und $p=${pt(hit2)}$`, merke: `${st(k1)} reichen heute mit ${pct(v2.bis(k1))}` }),
     () => neu({ id: 'leer2', zwei: true, wer: 'kasse', frage: `Es liegen ${st(k1)} bereit. Wie wahrscheinlich muss ich heute mindestens einen Gutschein ausgeben?`, soll: 100 * v2.ab(k1 + 1), bekannt: les(v2, k1).concat(alt),
        tipp: `Gutscheine gibt es, wenn mehr als ${st(k1)} gewonnen werden. Achte darauf, was sich geändert hat.`, weg: `$P(X>${k1})=1-P(X\\le ${k1})\\approx ${tz(100 * v2.ab(k1 + 1), 1)}\\,\\%$ mit $n=${n2}$ und $p=${pt(hit2)}$`, merke: `${st(k1)} reichen heute in ${pct(v2.ab(k1 + 1))} der Fälle nicht` })][s.wahl[4]]();
    neu({ id: 'neuk', ausfall: aus('neuk'), zwei: true, wert: GROSS, einheit: 'Stück', tol: 0.01, ganz: true, hinweis: 'Ganze Zahl.', wer: 'wirt', frage: `Das ist mir zu unsicher. Wie viele ${mz} müssen insgesamt mindestens bereitliegen, damit sie wieder mit einer Wahrscheinlichkeit von mindestens ${zahl(100 * level)}${NB}% reichen?`, soll: k2,
      bekannt: [{ wert: k1, name: 'die Zahl, die für Freitag galt', e: 'Stück' }, { wert: k2 - k1, name: 'nur die Zahl, die noch dazukommt', e: 'Stück' }, { wert: v2.mu, name: 'der Durchschnitt für heute', e: 'Stück' }],
      tipp: `Gesucht ist das kleinste $k$ mit $P(X\\le k)\\ge ${tz(level)}$.${aus('neuk') ? ` Such im Diagramm die erste Säule, die ${zahl(100 * level)}${NB}% erreicht.` : ''}`, weg: `$P(X\\le ${k2 - 1})\\approx ${tz(100 * v2.bis(k2 - 1), 1)}\\,\\%$ genügt nicht, $P(X\\le ${k2})\\approx ${tz(100 * v2.bis(k2), 1)}\\,\\%$ genügt.`, merke: `Für ${zahl(100 * level)}${NB}% braucht es heute ${st(k2)}` });
    return T;
  }

  /* ---------- Entscheidung 1: Bestellung (in Stück oder Kartons) ----------
     Gewertet wird nur die Bestellung, nie der Abend: genau die kleinste sichere Menge ist sehr gut, bis zu zwei Stück (ein Karton) mehr brauchbar. */
  function werteBestellung(s, x) {
    const d = x - s.soll, da = s.lager + x * s.karton;
    return { x, da, P: s.v.bis(da), kosten: x * s.karton * s.kosten, stufe: d === 0 ? 'gut' : d > 0 && d <= (s.lage === 'C' ? 1 : 2) ? 'brauchbar' : 'daneben', zuwenig: d < 0 };
  }
  const vonHundert = P => { const r = Math.round(100 * P); return r < 1 ? 'an weniger als einem von 100 Abenden' : r === 1 ? 'an etwa einem von 100 Abenden' : `an etwa ${r} von 100 Abenden`; };
  function berichtBestellung(s, e, h) {
    const { v, lage, soll, karton, lager, level, k1, gut, kosten, preis: m } = s, st = k => `${zahl(k)} ${k === 1 ? m.eins : m.mz}`, fehlt = Math.max(0, h - e.da), L = zahl(100 * level) + NB + '%';
    const kopf = e.stufe === 'gut' ? (soll ? 'Genau die richtige Bestellung.' : 'Richtig, der Vorrat genügt.') : e.zuwenig ? 'Der Festwirt ist unzufrieden.' : e.stufe === 'brauchbar' ? 'Sicher genug, aber etwas zu viel.' : 'Sicher, aber viel zu viel.';
    let satz = fehlt ? `Heute haben ${zahl(h)} Gäste gewonnen, es waren aber nur ${st(e.da)} da: ${fehlt === 1 ? 'ein Gutschein' : `${zahl(fehlt)} Gutscheine`} für zusammen ${eur(fehlt * gut)}.` : `Heute ${h === 1 ? 'ging' : 'gingen'} ${st(h)} weg, ${e.da - h === 0 ? `${m.key === 'herz' ? 'keines' : 'keiner'} blieb übrig` : `${zahl(e.da - h)} ${e.da - h === 1 ? 'blieb' : 'blieben'} übrig`}.`;
    if (fehlt && !e.zuwenig) satz += ` Das war Pech und passiert auch bei einer guten Bestellung, ${vonHundert(1 - e.P)}.`;
    if (!fehlt && e.zuwenig) satz += ` Das war Glück: ${vonHundert(1 - e.P).replace(/^a/, 'A')} reicht diese Bestellung nicht.`;
    /* wahl: die eigene Entscheidung im Szenario; zeilen: Vergleich der Mengen (Menge, Formel, Wert, Urteil, Klasse); rechnung: wie man darauf kommt */
    const menge = x => lage === 'C' ? (x === 1 ? 'einen Karton' : `${zahl(x)} Kartons`) : x === 1 ? (m.key === 'herz' ? 'ein Herz' : 'einen Bären') : st(x), lag = k => k === 1 ? 'lag' : 'lagen';
    const wahl = `Du hast ${e.x ? menge(e.x) : 'nichts'} nachbestellt. Damit ${lag(e.da)} ${st(e.da)} im Regal. Der Festwirt verlangt ${L}, dein Regal reicht ${e.zuwenig ? 'nur ' : ''}mit ${pct(e.P)}.${e.x > soll ? ` Du hättest ${eur((e.x - soll) * karton * kosten)} sparen können.` : ''}`;
    const zeilen = [...new Set([soll - 1, soll, e.x])].filter(x => x >= 0).sort((a, b) => a - b).map(x => { const k = lager + x * karton;
      return [(lage === 'C' && x ? `${x === 1 ? '1 Karton' : `${zahl(x)} Kartons`}: ` : x ? '' : 'nur der Vorrat: ') + st(k), `$P(X\\le ${k})$`, pct(v.bis(k)), x < soll ? 'zu unsicher' : x === soll ? 'genau richtig' : 'mehr als nötig', x === e.x ? 'deine' : '']; });
    const rechnung = `$X$ zählt die gewonnenen ${m.mz}. Dein Regal reicht, wenn höchstens so viele gewonnen werden, wie darin liegen. Für ${L} braucht es ${st(k1)}, im Lager ${lag(lager)} ${zahl(lager)}. ` + (!soll ? 'Das genügt schon.' : lage === 'C' ? `Es fehlten $${k1}-${lager}=${k1 - lager}$, das sind $${k1 - lager}:${karton}\\approx ${tz((k1 - lager) / karton, 1)}$ Kartons, aufgerundet ${zahl(soll)}.` : `Es fehlten $${k1}-${lager}=${soll}$.`);
    return { kopf, satz, wahl, titel: 'Wie viele braucht es?', zeilen, rechnung };
  }

  /* ---------- Entscheidung 2: Wette mit Umschlag ----------
     sehr gut: höchstens 3 € (bei hohen Beträgen 3 %) neben dem fairen Betrag; brauchbar: richtigerweise mitgemacht oder abgelehnt. */
  function werteWette(s, L) {
    const an = s.pU >= L, sollAn = s.pU >= s.fair;
    return { L, an, sollAn, stufe: Math.abs(L - s.fair) <= s.spiel ? 'gut' : an === sollAn ? 'brauchbar' : 'daneben' };
  }
  function berichtWette(s, e, h) {
    const { P, fair: f, g, pU, spiel, preis: m, n, n2, hit, hit2 } = s, won = h >= g, nah = x => Math.abs(e.L - x) <= Math.max(1.5, 0.01 * x);
    const satz = `Heute gingen ${zahl(h)} ${h === 1 ? m.eins : m.mz} weg. ` + (e.an ? (won ? `Du bekommst ${eur(pU)}.` : `Du zahlst ${eur(EINSATZ)}.`) : `Ohne Wette bleibt es bei 0${NB}€. ${won ? `Du hättest ${eur(pU)} gewonnen.` : `Du hättest ${eur(EINSATZ)} verloren.`}`)
      + (e.stufe === 'gut' && e.an && !won ? ' Trotzdem war die Entscheidung richtig.' : e.stufe === 'gut' && !e.an && won ? ' Trotzdem war Ablehnen richtig.' : e.stufe === 'daneben' && (e.an ? won : !won) ? ' Das war Glück, auf Dauer geht es anders aus.' : '');
    const grund = e.stufe === 'gut' ? '' : nah(s.alt) ? `${eur(e.L)} wäre mit den Zahlen von Freitag (${n} Drehs, ${hit} von 12 Feldern) fair gewesen. Heute gelten ${n2} Drehs und ${hit2} von 12 Feldern. ` : nah(s.mehr) ? `${eur(e.L)} wäre fair bei „mehr als ${g}“. „Mindestens ${g}“ schließt die ${g} ein. ` : nah(EINSATZ) ? `${eur(EINSATZ)} wären nur fair, wenn beide Ausgänge gleich wahrscheinlich sind. ` : nah(EINSATZ * P / (1 - P)) ? 'Du hast Gewinnen und Verlieren vertauscht. ' : '';
    const wahl = `Du wolltest ab ${eur(e.L)} mitmachen. Im Umschlag waren ${eur(pU)}, also ${e.an ? 'gilt die Wette' : 'gibt es keine Wette'}. ${grund}${e.an === e.sollAn ? (e.an ? 'Mitmachen lohnt sich.' : 'Ablehnen war richtig.') : e.an ? 'Besser hättest du abgelehnt.' : 'Mitmachen hätte sich gelohnt.'}`;
    const kopf = e.stufe === 'gut' ? 'Dein Betrag stimmt.' : e.stufe === 'brauchbar' ? 'Richtig gehandelt, aber der Betrag stimmt nicht.' : e.an ? 'Auf diese Wette zahlst du auf Dauer drauf.' : 'Eine gute Wette ist geplatzt.';
    const P3 = +P.toFixed(3), H = s.h100, zeilen = [
      [`mindestens ${zahl(g)} ${m.mz}`, `$P(X\\ge ${g})$`, pct(P), `${H.g} · ${eur(pU)} = ${eur(H.g * pU)}`, ''],
      ['weniger', `$P(X\\le ${g - 1})$`, pct(1 - P), `${H.v} · (−${eur(EINSATZ)}) = ${eur(-H.v * EINSATZ)}`, ''],
      ['zusammen', '', '', `${H.summe > 0 ? '+' : ''}${eur(H.summe)}`, H.summe > 0 ? 'sgut' : 'sschlecht']];
    const rechnung = `Heute gelten $n=${n2}$ und $p=\\frac{${hit2}}{12}$. Fair ist der Betrag $b$, bei dem sich Gewinn und Verlust ausgleichen: $b\\cdot ${tz(P3)}=${EINSATZ}\\cdot ${tz(1 - P3, 3)}$, also $b\\approx ${tz(f, 0)}$. Im Umschlag ${pU > f ? 'war mehr' : 'war weniger'}.`;
    return { kopf, satz, wahl, titel: 'Lohnt sich die Wette? 100 solche Abende', zeilen, rechnung };
  }

  const alleLagen = () => LAGEN.flatMap(l => EREIGNISSE.flatMap(e => UMSCHLAG.map(u => ({ lage: l, ereignis: e, umschlag: u }))));
  /* die nächste Partie nimmt nie denselben Fall wie die letzte */
  function partie(preis, seed, wunsch = {}, letzte = '') {
    const L = alleLagen().filter(v => Object.keys(wunsch).every(k => !wunsch[k] || v[k] === wunsch[k])), M = L.filter(v => Object.values(v).join() !== letzte), v = zufall(seed ^ 0x5bd1e995).einer(M.length ? M : L);
    return ziehe(preis, v.lage, v.ereignis, v.umschlag, seed);
  }
  /* Was an beiden Abenden passiert: jeder Dreh wird einzeln ausgelost, nichts wird geschönt */
  function erlebe(s) {
    const z = zufall(s.seed ^ 0x2545f491), folge = (n, h) => Array.from({ length: n }, () => z.r() < h / 12);
    return { folge1: folge(s.n, s.hit), folge2: folge(s.n2, s.hit2) };
  }

  return { zufall, zahl, eur, pct, tz, parse, rechne, mitEinheit, START, KLEIN, GROSS, STUFEN, EINSATZ, punkteFrage, stimmt, rueckmeldung, verteilung, PREISE, LEUTE, alleLagen, ziehe, partie, erlebe, fragen, werteBestellung, berichtBestellung, werteWette, berichtWette };
})();
if (typeof module !== 'undefined') module.exports = Abendshow;
