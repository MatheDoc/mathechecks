'use strict';
/* Krauses Erbe, Spiellogik ohne Oberfläche (README.md). Braucht kern.js und ../../bude-gemeinsam/glueck.js. 1. Zahlen ziehen, 2. Fragen, 3. Entscheidungen und Berichte */
const Erbe = (() => {
  const { NB, zufall, reihe, zahl, eur, tz, ganz, KLEIN, GROSS, EPS } = Kern, { RAEDER, kennzahlen, spiel, verlust, mindestens, drehe, pct, kl, gleich } = Glueck;
  const LEUTE = { krause: 'Herr Krause', kasse: 'Mitschülerin', kind: 'Fünftklässler', lehrer: 'Klassenlehrer', wartin: 'Kassenwartin', sprecherin: 'Schülersprecherin' };
  /* erbe: Krauses Hauptgewinn ist zu hoch, zu niedrig oder passt; merkblatt: Die Schwankungsgrenze zwingt zum Senken oder nicht */
  const FAELLE = { erbe: ['hoch', 'niedrig', 'passt'], merkblatt: ['senken', 'bleibt'] };

  /* ---------- 1. Zahlen ziehen ---------- */
  /* t: Trostpreis, m: verlangter Durchschnitt pro Spiel, amax: höchster glaubhafter Hauptgewinn, cent: Schrittweite des Trostpreises am Winterfest */
  const ZAHLEN = {
    konfetti: { t: [0.5, 1], m: [0.2, 0.25, 0.3], amax: 12, cent: 0.1 },
    disco: { t: [1, 2, 3], m: [0.4, 0.5, 0.6], amax: 30, cent: 0.5 },
    loewe: { t: [3, 4, 5], m: [1, 1.2, 1.25, 1.5], amax: 60, cent: 0.5 },
  };
  const TAGE = [{ n: 200, fr: 100, vor: 30 }, { n: 240, fr: 120, vor: 40 }, { n: 300, fr: 150, vor: 50 }, { n: 160, fr: 80, vor: 20 }], RAND = 0.02;
  const vielfach = (x, st) => ganz(Math.abs(x) / st), unten = (x, st) => Math.round(Math.floor(x / st + EPS) * st * 100) / 100, glatt = x => Math.round(x * 100) / 100;

  function ziehe(key, erbe, merkblatt, seed) {
    const rad = RAEDER.find(r => r.key === key), Z = ZAHLEN[key], z = zufall(seed), { e, st } = rad;
    for (let i = 0; i < 200000; i++) {
      const N = z.einer([10, 12, 12, 16, 20]), k = z.aus(2, Math.min(6, N / 2)), t = z.einer(Z.t), m = z.einer(Z.m), tag = z.einer(TAGE), r = { e, N, k, t }, ziel = glatt(tag.n * m), K = (a, t) => kennzahlen(spiel(r, a, t));
      const roh = (N * (e - m)) - k * t, a1 = unten(roh, st);
      if (!ganz(ziel) || a1 < 2.5 * Math.max(e, t) || a1 > Z.amax) continue;
      /* Krauses Hauptgewinn: klar daneben, und auch bei „zu hoch“ bleibt im Schnitt noch etwas übrig */
      const a0 = erbe === 'passt' ? a1 : erbe === 'hoch' ? a1 + st * z.aus(2, 5) : a1 - st * z.aus(3, 6);
      if (a0 <= Math.max(e, t) + st || K(a0).E < 0.04 * e) continue;
      /* Merkblatt: Vielfaches des Einsatzes auf eine Nachkommastelle, keine Schwankung knapp an der Grenze */
      const faktor = z.aus(11, 32) / 10, grenze = glatt(faktor * e), s1 = K(a1).sd; let a2 = a1; while (K(a2).sd > grenze && a2 > t) a2 = glatt(a2 - st);
      const d = Math.round((a1 - a2) / st); if (a2 <= Math.max(e, t) + st || grenze - K(a2).sd < RAND * e) continue;
      if (merkblatt === 'senken' ? d < 2 || d > 8 || K(a2 + st).sd - grenze < RAND * e : d || grenze - s1 > 0.4 * e || Math.abs(K(a1 + st).sd - grenze) < RAND * e) continue;
      /* Pechvormittag: mehr Hauptgewinne als üblich, Verlust in der Kasse, aber kein Wunder */
      const H = z.aus(2, 8), T = Math.round(tag.vor * k / N) + z.aus(-1, 1), pech = glatt(tag.vor * e - H * a1 - T * t), selten = mindestens(tag.vor, 1 / N, H);
      if (T < 1 || H + T >= tag.vor || pech > -e || pech < -8 * e || selten < 0.04 || selten > 0.25) continue;
      /* Winterfest: kleinerer Hauptgewinn, dafür größere Trostpreise bei gleichem Durchschnitt; verrät die Lösung von Entscheidung 2 nicht */
      const aw = a1 - st * z.aus(2, 12), tw = glatt(t + (a1 - aw) / k);
      if (aw <= e || aw === a2 || tw >= aw || !vielfach(tw, Z.cent) || K(aw, tw).sd > 0.95 * s1 || Math.abs(t + (a1 - aw) / k - tw) > EPS) continue;
      const nach = tag.n - tag.fr - tag.vor;
      return { ...r, st, rad, erbe, merkblatt, seed, m, n: tag.n, fr: tag.fr, vor: tag.vor, nach, ziel, roh, a0, a1, a2, faktor, grenze, H, T, pech, selten, aw, tw, wahl: reihe(0, 4).map(() => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, erbe, merkblatt, seed]);
  }
  const K = (s, a, t) => kennzahlen(spiel(s, a, t));
  function partie(key, seed, wunsch, letzte) { const f = Kern.fall(FAELLE, seed, wunsch, letzte); return ziehe(key, f.erbe, f.merkblatt, seed); }
  /* Was an beiden Tagen passiert: jeder Dreh wird einzeln ausgelost, nichts wird geschönt */
  function erlebe(s) { const z = zufall(s.seed ^ 0x2545f491); return { freitag: drehe(z, s, s.fr), samstag: drehe(z, s, s.nach) }; }

  /* ---------- 2. Fragen ---------- */
  const fach = n => ['null', 'einen', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht'][n];
  const jedes = P => { const n = Math.round(1 / P); return `an etwa jedem ${['', '', 'zweiten', 'dritten', 'vierten', 'fünften', 'sechsten', 'siebten', 'achten', 'neunten', 'zehnten', 'elften', 'zwölften'][n] || n + '.'}`; };
  function fragen(s) {
    const { e, N, k, t, a0, a1, n, vor, H, T, pech, aw, tw } = s, F = [], q = N - k - 1, br = x => `\\frac{${x}}{${N}}`, E0 = K(s, a0).E, { E: E1, sd: s1 } = K(s, a1);
    const summe = a => `${kl(e)}\\cdot ${br(q)}+${kl(e - t)}\\cdot ${br(k)}+${kl(e - a)}\\cdot ${br(1)}`;
    const neu = o => F.push({ wert: KLEIN, einheit: '€', tol: 0.0051, ...o, bekannt: o.bekannt.map(([wert, name]) => ({ wert, name })) }), MINUS = 'Bei einem Verlust mit Minuszeichen.', CENT = 'Auf Cent gerundet.';
    const P10 = { h: 1, k: Math.max(1, Math.round(10 * k / N)) }, zehn = 10 * e - a0 - P10.k * t;

    [() => neu({ id: 'haupt', wer: 'kasse', frage: 'Gleich beim ersten Probedreh kommt der Hauptgewinn! Wie viel hat unsere Kasse an diesem einen Spiel verdient?', soll: e - a0, hinweis: MINUS, bekannt: [[a0, 'der ganze Hauptgewinn'], [e, 'nur der Einsatz'], [e - t, 'der Betrag bei einem Trostpreis'], [e + a0, 'die Summe aus Einsatz und Hauptgewinn']],
        tipp: 'Gesucht ist der Gewinn der Kasse: Einsatz minus Auszahlung.', weg: `$${tz(e)}-${tz(a0)}=${tz(e - a0)}$`, merke: `Ein Hauptgewinn bringt der Kasse ${eur(e - a0)}` }),
     () => neu({ id: 'zehn', wer: 'kasse', frage: `Zehn von uns haben gerade gespielt und den Einsatz bezahlt. Dabei gab es den Hauptgewinn einmal und ${P10.k === 1 ? 'einen Trostpreis' : `${fach(P10.k)} Trostpreise`}. Wie viel hat unsere Kasse daran verdient?`, soll: zehn, hinweis: MINUS, bekannt: [[10 * e, 'die Summe der Einsätze'], [a0 + P10.k * t, 'die Summe der Auszahlungen'], [10 * e - a0, 'der Betrag ohne die Trostpreise'], [10 * e - P10.k * t, 'der Betrag ohne den Hauptgewinn'], [e - a0, 'der Betrag bei einem einzigen Hauptgewinn']],
        tipp: 'Gesucht ist der Gewinn der Kasse: alle Einsätze minus alle Auszahlungen.', weg: `$10\\cdot ${tz(e)}-${tz(a0)}-${P10.k}\\cdot ${tz(t)}=${tz(zehn)}$`, merke: `Die ersten zehn Spiele brachten ${eur(zehn)}` })][zehn ? s.wahl[0] : 0]();
    const PROZ = { einheit: '%', tol: 0.6, hinweis: 'Auf ganze Prozent gerundet genügt.' };
    [() => neu({ id: 'niete', ...PROZ, wer: 'kind', frage: 'Ich habe nur Geld für ein Spiel. Wie wahrscheinlich gehe ich leer aus?', soll: 100 * q / N, bekannt: [[100 * (k + 1) / N, 'die Wahrscheinlichkeit für irgendeinen Preis'], [100 * k / N, 'die Wahrscheinlichkeit für einen Trostpreis'], [100 / N, 'die Wahrscheinlichkeit für den Hauptgewinn'], [100 * (N - 1) / N, 'die Wahrscheinlichkeit, den Hauptgewinn zu verpassen'], [100 * (N - k) / N, 'die Wahrscheinlichkeit für alles außer einem Trostpreis']],
        tipp: 'Gesucht ist die Wahrscheinlichkeit für eine Niete. Zähl die Felder.', weg: `$P=${br(q)}${gleich(q / N, 3)}$, also ${pct(q / N)}`, merke: `Niete: ${q} von ${N} Feldern, ${pct(q / N)}` }),
     () => neu({ id: 'preis', ...PROZ, wer: 'kind', frage: 'Ich habe nur Geld für ein Spiel. Wie wahrscheinlich gewinne ich überhaupt etwas?', soll: 100 * (k + 1) / N, bekannt: [[100 * q / N, 'die Wahrscheinlichkeit für eine Niete'], [100 * k / N, 'die Wahrscheinlichkeit für einen Trostpreis'], [100 / N, 'die Wahrscheinlichkeit für den Hauptgewinn']],
        tipp: 'Gesucht ist die Wahrscheinlichkeit für einen Trostpreis oder den Hauptgewinn.', weg: `$P=${br(k)}+${br(1)}=${br(k + 1)}${gleich((k + 1) / N, 3)}$, also ${pct((k + 1) / N)}`, merke: `Irgendein Preis: ${k + 1} von ${N} Feldern, ${pct((k + 1) / N)}` })][s.wahl[1]]();
    neu({ id: 'schnitt', wert: GROSS, wer: 'lehrer', frage: `Angenommen, wir lassen am Rad alles wie bei Herrn Krause. Wie viel bleibt unserer Kasse pro Spiel im Schnitt?`, soll: E0, hinweis: CENT, bekannt: [[(k * t + a0) / N, 'der Betrag, den wir pro Spiel im Schnitt auszahlen'], [e - a0 / N, 'der Durchschnitt ohne die Trostpreise'], [e - k * t / N, 'der Durchschnitt ohne den Hauptgewinn'], [e * q / N, 'nur der Beitrag der Nieten'], [e - (t + a0) / N, 'der Durchschnitt mit nur einem Trostpreisfeld'], [(3 * e - t - a0) / 3, 'der Durchschnitt, wenn alle drei Ausgänge gleich wahrscheinlich wären']],
      tipp: 'Er fragt nach dem Erwartungswert dessen, was ein Spiel der Kasse bringt. Welche drei Beträge sind möglich, und wie wahrscheinlich sind sie?', weg: `Ein Spiel bringt ${eur(e)} (Niete), ${eur(e - t)} (Trostpreis) oder ${eur(e - a0)} (Hauptgewinn).<br>$E(X)=${summe(a0)}${gleich(E0)}$`, merke: `Mit ${eur(a0)} Hauptgewinn bleiben im Schnitt ${eur(E0)} pro Spiel` });
    const TAG = { tol: 0.0051 * n + 0.01, hinweis: 'Auf ganze Euro gerundet genügt.' }; TAG.tol = Math.max(TAG.tol, 0.51);
    [() => neu({ id: 'alle', ...TAG, wer: 'kasse', frage: `Und wie viel wäre das im Schnitt, wenn alle ${n} Spiele gespielt sind?`, soll: n * E0, bekannt: [[n * e, `die Summe aller ${n} Einsätze`], [s.fr * E0, 'der Betrag nur für den Freitag'], [n * (e - E0), 'der Betrag, den wir im Schnitt auszahlen'], [s.ziel, 'der Betrag für die Klassenfahrt']],
        tipp: `Gesucht ist der Erwartungswert für ${n} Spiele.`, weg: `$${n}\\cdot E(X)=${n}\\cdot\\left(${tz(e)}-\\frac{${tz(k * t + a0)}}{${N}}\\right)${gleich(n * E0)}$`, merke: `Mit ${eur(a0)} Hauptgewinn bringen ${n} Spiele im Schnitt ${eur(n * E0)}` }),
     () => neu({ id: 'aus', ...TAG, wer: 'kasse', frage: `Ich muss Geld und Gutscheine bereitlegen. Wie viel zahlen wir bei allen ${n} Spielen zusammen im Schnitt aus?`, soll: n * (k * t + a0) / N, bekannt: [[n * e, `die Summe aller ${n} Einsätze`], [n * E0, 'der Betrag, der uns im Schnitt bleibt'], [n * a0 / N, 'nur der Anteil der Hauptgewinne'], [n * k * t / N, 'nur der Anteil der Trostpreise']],
        tipp: `Gesucht ist der Erwartungswert der Auszahlung, für ${n} Spiele.`, weg: `Pro Spiel zahlen wir im Schnitt $\\frac{${k}\\cdot ${tz(t)}+${tz(a0)}}{${N}}$ aus.<br>$${n}\\cdot\\frac{${tz(k * t + a0)}}{${N}}${gleich(n * (k * t + a0) / N)}$`, merke: `Mit ${eur(a0)} Hauptgewinn zahlen wir bei ${n} Spielen im Schnitt ${eur(n * (k * t + a0) / N)} aus` })][s.wahl[2]]();

    /* Samstag: Am Rad steht jetzt a1 */
    const soWeg = `$${vor}\\cdot ${tz(e)}-${H}\\cdot ${tz(a1)}-${T}\\cdot ${tz(t)}=${tz(pech)}$`;
    [() => neu({ id: 'vormittag', zwei: true, wer: 'kasse', frage: 'Ich habe nachgezählt und traue mich kaum, es zu sagen. Was hat uns der Vormittag gebracht?', soll: pech, hinweis: MINUS, bekannt: [[vor * e, 'die Summe der Einsätze'], [H * a1 + T * t, 'die Summe der Auszahlungen'], [vor * e - H * a1, 'der Betrag ohne die Trostpreise'], [vor * E1, 'der Betrag, der im Schnitt zu erwarten war']],
        tipp: 'Gesucht ist der Gewinn der Kasse: alle Einsätze minus alle Auszahlungen.', weg: soWeg, merke: `Der Vormittag brachte ${eur(pech)}` }),
     () => neu({ id: 'weniger', zwei: true, wer: 'kasse', tol: 0.0051 * vor, frage: 'Ich habe nachgezählt und traue mich kaum, es zu sagen. Wie viel Euro liegt der Vormittag unter dem, was im Schnitt zu erwarten war?', soll: vor * E1 - pech, betrag: true, bekannt: [[-pech, 'der Verlust vom Vormittag'], [vor * E1, 'der Betrag, der im Schnitt zu erwarten war'], [vor * e, 'die Summe der Einsätze'], [vor * E1 + pech, 'die Summe aus Erwartung und Ergebnis']],
        tipp: `Bestimme zuerst, was die ${vor} Spiele wirklich gebracht haben, und dann, was sie im Schnitt bringen.`, weg: `Wirklich: ${soWeg}<br>Im Schnitt: $${vor}\\cdot\\left(${tz(e)}-\\frac{${tz(k * t + a1)}}{${N}}\\right)${gleich(vor * E1)}$<br>Unterschied: $${tz(vor * E1, 2)}-(${tz(pech)})${gleich(vor * E1 - pech)}$`, merke: `Vormittag: ${eur(pech)}, erwartet ${eur(vor * E1)}` })][s.wahl[3]]();
    const V = kennzahlen(spiel(s, a1)).sd ** 2, qu = (x, w) => `(${tz(x)}-${tz(E1, 4)})^2\\cdot ${br(w)}`;
    neu({ id: 'sigma', zwei: true, wert: GROSS, tol: 0.0101, wer: 'wartin', frage: `Mal bringt euch ein Spiel ${eur(e)}, mal kostet es ${eur(a1 - e)}. Wie stark weicht das typischerweise vom Durchschnitt ab?`, soll: s1, hinweis: CENT, bekannt: [[V, 'die Varianz, ihr fehlt noch die Wurzel'], [E1, 'der Durchschnitt pro Spiel'], [Math.sqrt(V + E1 * E1), 'die Abweichung von 0 statt vom Durchschnitt'], [K(s, a0).sd, `die Abweichung mit ${eur(a0)} Hauptgewinn`], [a1 - e + E1, 'der Abstand eines Hauptgewinns vom Durchschnitt']],
      tipp: 'Sie fragt nach der Standardabweichung. Trag in die Tabelle ein, was ein Spiel der Kasse bringen kann und wie wahrscheinlich das ist.', weg: `Mit $E(X)${gleich(E1, 4)}$ ist $V(X)=${qu(e, q)}+${qu(e - t, k)}+${qu(e - a1, 1)}${gleich(V, 4)}$ und $\\sigma(X)=\\sqrt{${tz(V, 4)}}\\approx ${tz(s1, 2)}$`, merke: `Typische Abweichung bei ${eur(a1)}: ${eur(s1, 2)}` });
    const auf = `So viele Hauptgewinne wie heute früh gibt es nur ${jedes(s.selten)} Vormittag.`, dh = a1 - e + E1, dn = e - E1;
    [() => neu({ id: 'unter', zwei: true, wer: 'lehrer', frage: `${auf} Um wie viel Euro liegt ein einzelnes Spiel mit Hauptgewinn unter unserem Durchschnitt pro Spiel?`, soll: dh, betrag: true, hinweis: CENT, bekannt: [[a1 - e, 'der Verlust bei einem Hauptgewinn'], [a1, 'der ganze Hauptgewinn'], [a1 - e - E1, 'der Verlust minus der Durchschnitt'], [s1, 'die typische Abweichung'], [dn, 'der Abstand einer Niete']],
        tipp: 'Gesucht ist der Abstand zwischen zwei Zahlen: dem Durchschnitt und dem, was ein Hauptgewinn der Kasse bringt.', weg: `$${tz(E1, 4)}-(${tz(e - a1)})${gleich(dh)}$. Das ist das ${zahl(dh / s1, 1)}-Fache der Standardabweichung.`, merke: `Hauptgewinn: ${eur(dh)} unter Durchschnitt` }),
     () => neu({ id: 'ueber', zwei: true, wer: 'lehrer', frage: `${auf} Nieten sind viel häufiger. Um wie viel Euro liegt ein einzelnes Spiel mit einer Niete über unserem Durchschnitt pro Spiel?`, soll: dn, betrag: true, hinweis: CENT, bekannt: [[e, 'der Betrag, den eine Niete bringt'], [e + E1, 'die Summe aus beiden Beträgen'], [E1, 'der Durchschnitt pro Spiel'], [dh, 'der Abstand eines Hauptgewinns'], [s1, 'die typische Abweichung']],
        tipp: 'Gesucht ist der Abstand zwischen zwei Zahlen: dem Durchschnitt und dem, was eine Niete der Kasse bringt.', weg: `$${tz(e)}-${tz(E1, 4)}${gleich(dn)}$. Das ist weniger als eine Standardabweichung.`, merke: `Niete: nur ${eur(dn)} über Durchschnitt` })][s.wahl[4]]();
    neu({ id: 'winter', zwei: true, wert: GROSS, wer: 'sprecherin', frage: `Fürs Winterfest leihe ich mir das Rad. Ich will nur ${eur(aw)} als Hauptgewinn, dafür größere Trostpreise. Im Schnitt soll genauso viel übrig bleiben wie heute mit ${eur(a1)}. Wie viel ist dann jeder Trostpreis wert?`, soll: tw, bekannt: [[a1 - aw, 'der Unterschied beim Hauptgewinn'], [(a1 - aw) / k, 'nur der Betrag, der zu jedem Trostpreis dazukommt'], [t, 'der Trostpreis von heute'], [tw * k, 'der Wert aller Trostpreisfelder zusammen'], [t + a1 - aw, 'der Trostpreis, wenn es nur ein Trostpreisfeld gäbe'], [(N * e - aw) / k, 'der Trostpreis, bei dem im Schnitt nichts übrig bleibt']],
      tipp: 'Gesucht ist ein fehlender Wert der Verteilung. Der Erwartungswert ist vorgegeben, das ergibt eine Gleichung für den Trostpreis.', weg: `$${tz(e)}-\\frac{${k}\\cdot t+${tz(aw)}}{${N}}=${tz(e)}-\\frac{${k}\\cdot ${tz(t)}+${tz(a1)}}{${N}}$, also $${k}\\cdot t+${tz(aw)}=${tz(k * t + a1)}$ und $t=${tz(tw)}$`, merke: `Winterfest: ${eur(aw)} Hauptgewinn, ${eur(tw)} je Trostpreis` });
    return F;
  }
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: (x, q) => q.einheit === '%' ? zahl(x, ganz(Math.abs(x)) ? 0 : 1) + NB + '%' : eur(x), nah: (q, x) => q.einheit === '%' ? (ganz(x) ? 0.5 : 0.1) : 0.011,
    knapp: (q, x) => Math.abs(x - q.soll) <= (q.einheit === '%' ? 1.5 : Math.max(3 * q.tol, 0.03)) ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : '' });

  /* ---------- 3. Entscheidungen ----------
     Sehr gut ist genau der höchste zulässige Hauptgewinn, brauchbar eine Stufe darunter. Gewertet wird nie der Tag. */
  function werte(s, a, soll) { const d = Math.round((soll - a) / s.st); return { a, ...K(s, a), d, stufe: d === 0 ? 'gut' : d === 1 ? 'brauchbar' : 'daneben' }; }
  const werte1 = (s, a) => werte(s, a, s.a1), werte2 = (s, a) => ({ ...werte(s, a, s.a2), risiko: verlust(s, a, s.nach), deckt: K(s, a).sd <= s.grenze, reicht: a <= s.a1 });
  const tabelle = (s, L, a, zeile) => [...new Set([...L, a])].sort((x, y) => x - y).map(x => [eur(x), ...zeile(x), x === a ? 'deine' : '']);
  const inKasse = (folge, s, a) => folge.reduce((x, f) => x + s.e - (f === 2 ? a : f ? s.t : 0), 0), zaehle = folge => folge.filter(f => f === 2).length;
  const glueck = (ist, soll, sd) => Math.abs(ist - soll) < 0.35 * sd ? 'Das ist etwa so viel wie erwartet.' : ist > soll ? 'Das ist mehr als erwartet, also Glück.' : 'Das ist weniger als erwartet, also Pech.';
  const hg = n => n === 0 ? 'gar kein Hauptgewinn' : n === 1 ? 'ein Hauptgewinn' : `${zahl(n)} Hauptgewinne`, kam = n => n < 2 ? 'fiel' : 'fielen';

  function bericht1(s, w, folge) {
    const { a, E, d } = w, { a1, st, e, N, k, t, n, ziel, m, fr, a0, roh } = s, ist = inKasse(folge, s, a), h = zaehle(folge);
    const kopf = d === 0 ? (s.erbe === 'passt' ? 'Richtig, Krauses Hauptgewinn passt schon.' : 'Genau der höchste Hauptgewinn, der geht.') : d === 1 ? 'Die Klassenfahrt ist gesichert, eine Stufe mehr wäre gegangen.' : d > 1 ? 'Die Klassenfahrt ist gesichert, aber die Schlange bleibt kurz.' : 'So reicht es im Schnitt nicht für die Klassenfahrt.';
    const wahl = `Du hast ${a === a0 ? `Krauses ${eur(a)} gelassen` : `${eur(a)} ans Rad geschrieben`}. Damit bleiben im Schnitt ${eur(E)} pro Spiel, in ${n} Spielen ${eur(n * E)}. ${d < 0 ? `Gebraucht werden ${eur(ziel)}.` : d ? `Gebraucht werden nur ${eur(ziel)}. Mit ${eur(a1)} hättest du mehr Leute angelockt.` : `Gebraucht werden ${eur(ziel)}.`}`;
    const satz = `In ${fr} Spielen ${kam(h)} ${hg(h)}. In der Kasse liegen ${eur(ist)}, im Schnitt wären es ${eur(fr * E)}. ${glueck(ist, fr * E, w.sd * Math.sqrt(fr))}`;
    const zeilen = tabelle(s, [a1, a1 + st], a, x => { const g = K(s, x).E; return [eur(g), eur(n * g), x > a1 ? 'reicht nicht' : x === a1 ? 'genau richtig' : 'es geht mehr']; });
    const genau = Math.abs(roh - a1) < 1e-9, rechnung = `Nötig sind $${tz(ziel)}:${n}=${tz(m)}$ Euro pro Spiel. Aus $${tz(e)}-\\frac{${k}\\cdot ${tz(t)}+a}{${N}}=${tz(m)}$ folgt $a=${tz(roh, 2)}$. ${genau ? 'Mehr geht nicht.' : `Abgerundet sind das ${eur(a1)}, denn aufgerundet reicht es nicht.`}`;
    return { kopf, wahl, satz, titel: `Was bleibt übrig? Gebraucht: ${eur(ziel)}`, spalten: ['Hauptgewinn', 'pro Spiel', `${n} Spiele`, ''], zeilen, rechnung };
  }
  const risiko = P => P < 0.0005 ? 'unter 0,1' + NB + '%' : zahl(100 * P, P < 0.1 ? 1 : 0) + NB + '%';
  function bericht2(s, w, folge) {
    const { a, E, sd, deckt, reicht, d } = w, { a1, a2, st, grenze, faktor, nach, ziel } = s, ist = inKasse(folge, s, a), h = zaehle(folge), sen = s.merkblatt === 'senken';
    const kopf = d === 0 ? (sen ? 'Der Förderverein ist dabei, und mehr war nicht drin.' : 'Richtig, ein Pechtag ist kein Grund, etwas zu ändern.') : d === 1 ? 'Der Förderverein ist dabei, eine Stufe mehr wäre gegangen.' : d > 1 ? 'Der Förderverein ist dabei, aber du verschenkst Zulauf.' : !deckt ? 'Der Förderverein lehnt ab.' : 'So reicht es im Schnitt nicht mehr für die Klassenfahrt.';
    const wahl = `${a === a1 ? `Du hast ${eur(a)} gelassen` : `Du hast den Hauptgewinn auf ${eur(a)} ${a < a1 ? 'gesenkt' : 'erhöht'}`}. Ein Spiel weicht damit typischerweise ${eur(sd, 2)} vom Durchschnitt ab, erlaubt sind ${eur(grenze)}. ${!reicht ? `Im Schnitt bleiben nur ${eur(E)} pro Spiel, nötig sind ${eur(s.m)}.` : deckt ? (d ? `Mit ${eur(a2)} wäre das Merkblatt auch eingehalten.` : 'Das Merkblatt ist eingehalten.') : `Verluste zahlt ihr also selbst.`}`;
    const satz = `In ${nach} Spielen ${kam(h)} ${hg(h)}. Der Nachmittag bringt ${eur(ist)}, im Schnitt wären es ${eur(nach * E)}. ${ist < 0 ? (deckt ? 'Den Verlust übernimmt der Förderverein.' : 'Auf dem Verlust bleibt ihr sitzen.') : glueck(ist, nach * E, sd * Math.sqrt(nach))}`;
    const zeilen = tabelle(s, [a2, a2 + st, a1], a, x => { const g = K(s, x); return [eur(g.E), eur(g.sd, 2), risiko(verlust(s, x, nach)), x === a2 ? 'genau richtig' : x < a2 ? 'es geht mehr' : g.sd > grenze ? 'schwankt zu stark' : 'bringt zu wenig']; });
    const o = K(s, a2 + st), rechnung = `Erlaubt ist das ${zahl(faktor, ganz(faktor) ? 0 : 1)}-Fache des Einsatzes: $${tz(faktor)}\\cdot ${tz(s.e)}=${tz(grenze)}$. ${sen ? `Mit ${eur(a2)} ist $\\sigma(X)\\approx ${tz(K(s, a2).sd, 2)}$, mit ${eur(a2 + st)} schon $\\sigma(X)\\approx ${tz(o.sd, 2)}$.` : `Mit ${eur(a2)} ist $\\sigma(X)\\approx ${tz(K(s, a2).sd, 2)}$. Mehr als ${eur(a1)} geht nicht, sonst fehlt Geld für die Klassenfahrt.`}`;
    return { kopf, wahl, satz, titel: `Welcher Hauptgewinn geht noch? Erlaubt: ${eur(grenze)}`, spalten: ['Hauptgewinn', 'Durchschnitt', 'Abweichung', 'Risiko Verlust', ''], zeilen, rechnung };
  }

  return { LEUTE, FAELLE, RAEDER, ziehe, partie, erlebe, fragen, rueckmeldung, werte1, werte2, bericht1, bericht2, K, vielfach, inKasse, risiko, jedes };
})();
if (typeof module !== 'undefined') module.exports = Erbe;
