'use strict';
/* Verschollen im Zoll, Spiellogik ohne Oberfläche (README.md). Braucht ../../kapitel-baustein/kern.js und ../../deadstock-gemeinsam/ware.js.
   Bezeichnungen: z beschlagnahmt, d = 1 − z durch den Zoll, b beschädigt (Ast, bezogen auf geladene Paare), e = d·b beschädigt (Pfadende, bezogen auf bestellte Paare), p = d·(1 − b) heil angekommen. */
const Zoll = (() => {
  const { NB, zufall, zahl, eur, tz, KLEIN, GROSS } = Kern, { ONLINESHOP, paare, pz, dz } = Ware;
  const LEUTE = { managerin: 'Shop-Managerin', fahrerin: 'Fahrerin', vers: 'Versicherer', konkurrentin: 'Konkurrentin', buch: 'Buchhalter', rico: 'Rico', spediteurin: 'Neue Spediteurin', beraterin: 'Zollberaterin', influencerin: 'Influencerin', service: 'Kundenservice' };
  /* angabe: Die Spedition nennt den Ast oder das eigene Lager das Pfadende; angebot: b oder z sinkt auf q */
  const FAELLE = { angabe: ['ast', 'ende'], angebot: ['transport', 'zoll'] };
  /* V Verkaufspreis, EK Einkaufspreis, B Preis als Bastlerware, N richtige Bestellung [von, bis, Schritt], n0 Testlieferung, M nächster Drop */
  const ZAHLEN = {
    novalite: { V: [40, 45, 50, 55, 60], EK: [15, 20, 25], B: [5, 8], N: [1000, 3000, 50], n0: [400, 500, 600], M: [2000, 3000, 4000, 5000] },
    wavepro: { V: [90, 100, 110, 120, 130], EK: [40, 45, 50, 55], B: [12, 15, 20], N: [400, 1200, 20], n0: [200, 300], M: [1000, 1200, 1500, 2000] },
    onyxhigh: { V: [250, 280, 300, 320, 350, 400], EK: [120, 140, 150, 160], B: [40, 50, 60], N: [150, 600, 10], n0: [100, 200], M: [400, 500, 600, 800, 1000] },
  };
  const PROBE = [120, 150, 160, 180, 240, 250, 300, 320, 350, 400, 450], Q = { transport: [2, 3, 4, 5, 6, 8, 10], zoll: [5, 8, 10, 12, 15, 20] }, R = [15, 20, 25, 30, 35, 40, 45, 60];
  /* sehr gut und brauchbar: höchstens so weit neben der Lösung, als Anteil. Bei der Bestellung strenger, sonst bekämen Denkfehler Punkte. */
  const GRENZEN = { bestellung: [.01, .05], aufpreis: [.02, .1] };
  const stufe = (v, soll, [sehr, noch]) => { const d = Math.abs(v - soll); return d <= sehr * soll + 1e-6 ? 'gut' : d <= noch * soll + 1e-6 ? 'brauchbar' : 'daneben'; };
  const r9 = x => Math.round(x * 1e9) / 1e9, ganz = x => Math.abs(x - Math.round(x)) < 1e-7, drei = x => ganz(1000 * x), rund = x => Math.round(r9(x)), cent = x => Math.round(r9(100 * x)) / 100;
  const neben = (v, soll, um) => Math.abs(v - soll) > um * soll;

  /* ---------- Ziehung (README.md, „Zahlen“): zuerst die Quoten z und b, gleichverteilt unter allen zulässigen, dann der Rest ---------- */
  const PAARE = Object.fromEntries(FAELLE.angabe.map(angabe => {
    const L = new Map(), nimm = (zs, bs) => zs.forEach(z => bs.forEach(b => L.set(z + '/' + b, [z / 100, b / 100])));
    nimm(Kern.reihe(15, 40, 5), Kern.reihe(10, 30, 5)); nimm(Kern.reihe(16, 40, 2), Kern.reihe(10, 30, 2));
    return [angabe, [...L.values()].filter(([z, b]) => {
      const d = 1 - z, e = d * b, p = d - e, ast = angabe === 'ast';
      return Math.abs(z - b) > 1e-9 && Math.abs(z - e) > 1e-9 && drei(e)
        && [1 + z + (ast ? b : e), 2 - p, 1 / d, 2, 1.5, ast ? 1 / (1 - z - b) : 1 / (d * (1 - e))].every(v => neben(v, 1 / p, .06));   /* Denkfehler bei der Bestellung, als Vielfaches der Vorbestellungen */
    })];
  }));
  function ziehe(key, angabe, angebot, seed) {
    const paar = ONLINESHOP.find(m => m.key === key), Z = ZAHLEN[key], w = zufall(seed), transport = angebot === 'transport', ast = angabe === 'ast', gleich = (x, y) => Math.abs(x - y) < 1e-9;
    let z, b, d, e, p;
    for (let i = 0; i < 400000; i++) {
      if (i % 400 === 0) { [z, b] = w.einer(PAARE[angabe]); d = r9(1 - z); e = r9(d * b); p = r9(d - e); }
      const V = w.einer(Z.V), EK = w.einer(Z.EK), B = w.einer(Z.B), N = w.aus(...Z.N), n0 = w.einer(Z.n0), M = w.einer(Z.M), T = r9(N * p);
      if (![N * d, N * e, T, n0 * d, M * d, M * e].every(ganz) || Math.round(T) % 10 === 0) continue;
      /* Konkurrentin */
      const k = w.aus(10, 35, 5) / 100, c = w.aus(5, 20, 5) / 100, h = r9((1 - k) * (1 - c));
      if (gleich(k, z) || gleich(k, c) || gleich(c, b) || gleich(h, p) || !drei(h) || Math.abs(k - (1 - h - c)) < .01 - 1e-9 || Math.abs(k - (1 - h)) < .02 - 1e-9) continue;
      /* Angebot */
      const q = w.einer(Q[angebot]) / 100, probe = w.einer(PROBE), alt = transport ? b : z, treffer = probe * q; if (alt - q < .08 - 1e-9 || !ganz(treffer) || treffer < 3.5) continue;
      const zus = r9(transport ? d * (b - q) : (z - q) * (1 - b));
      if (!ganz(M * zus) || !(transport ? [M * d * q] : [M * q, M * (1 - q) * b]).every(ganz)) continue;
      if (!(transport ? [b - q, p * (b - q), b, e, d * q, ...(ast ? [] : [Math.abs(e - q)])] : [z - q, z, p * (z - q), z * (1 - b)]).every(v => neben(v, zus, .12))) continue;
      if (!transport && !ast && !neben((z - q) * (1 - e), zus, .03)) continue;   /* Ausnahme: liegt oft nah, darf nur nie sehr gut sein */
      /* Fotos */
      const r = w.einer(R) / 100, foto = r9(M * p * r);
      if (!ganz(foto) || r - foto / M < .03 - 1e-9 || [z, b, q].some(x => gleich(x, r)) || [M * d, M * e, M * z, T, probe].some(x => ganz(x - foto) && Math.round(x - foto) === 0)) continue;
      const zwei = r9(d * d * (1 - b)); if (!neben(zwei, p, .05) || Math.abs(zwei - e) < .01 || Math.abs(zwei - (1 - 2 * z - b)) < .01) continue;
      return { paar, angabe, angebot, seed, z, d, b, e, p, V, EK, B, N, n0, M, T: Math.round(T), k, c, h, q, probe, treffer: Math.round(treffer), r, foto: Math.round(foto), zus, zwei, ricoAnteil: r9(z + (ast ? b : e)), rico: rund(T * (1 + z + (ast ? b : e))), soll: r9(zus * V),
        alt: weg(M, z, p), neu: weg(M, transport ? z : q, r9(p + zus)), wahl: [w.aus(0, 1), w.aus(0, 1)] };
    }
    throw new Error('Kein Zahlensatz: ' + [key, angabe, angebot, seed]);
  }
  /* Schnittwerte für x bestellte Paare: beschlagnahmt und heil auf ganze Paare gerundet, beschädigt ist der Rest */
  function weg(x, z, p) { const zoll = rund(x * z), heil = rund(x * p); return { x, zoll, kaputt: x - zoll - heil, heil }; }

  /* ---------- Schreibweisen ---------- */
  const mitEinheit = (v, f) => f.einheit === '%' ? zahl(v, Number.isInteger(v) ? 0 : 1) + NB + '%' : f.einheit === 'Paare' ? zahl(v) + NB + (v === 1 ? 'Paar' : 'Paare') : zahl(v) + NB + f.einheit;
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: mitEinheit, nah: (q, x) => q.einheit === '%' ? (Number.isInteger(x) ? .5 : .1) : q.einheit === '€' ? .6 : .01,
    knapp: (q, x) => q.einheit === '%' && Math.abs(x - q.soll) <= 1.5 ? 'Das ist knapp daneben. Rechne genauer oder runde erst am Ende.' : '' });
  /* Was die Spedition oder das Lager zählt, in beiden Teilen gleich */
  const schaden = s => s.angabe === 'ast' ? { wer: 'Spedition', text: `Von den Paaren, die sie lädt, kommen <b class="hell">${pz(s.b)}</b> beschädigt an.` } : { wer: 'Unser Lager', text: `Von allen Paaren, die wir bestellen, kommen <b class="hell">${pz(s.e)}</b> beschädigt bei uns an.` };
  /* Anteil heiler Paare und Ast zu B, wie sie sich aus der Angabe der Partie ergeben */
  const heilWeg = s => s.angabe === 'ast' ? `${dz(s.d)}\\cdot ${dz(1 - s.b)}=${dz(s.p)}` : `${dz(s.d)}-${dz(s.e)}=${dz(s.p)}`, astWeg = s => `${dz(s.e)}:${dz(s.d)}=${dz(s.b)}`;

  /* Die acht Fragen: vier zur Testlieferung, vier zum nächsten Drop. Zwischen zwei großen steht immer eine kleine oder eine Entscheidung. */
  function fragen(s) {
    const { z, d, b, e, p, V, EK, B, n0, M, k, c, h, q, probe, treffer, r, foto, zwei, wahl } = s, P = 100, T = [], ast = s.angabe === 'ast', transport = s.angebot === 'transport';
    const w = (x, name) => ({ wert: r9(P * x), name, e: '%' }), st = (x, name) => ({ wert: r9(x), name, e: 'Paare' }), geld = (x, name) => ({ wert: r9(x), name, e: '€' });
    const neu = o => T.push({ wert: KLEIN, einheit: 'Paare', tol: .01, hinweis: '', ...o, soll: r9(o.soll), bekannt: o.bekannt.filter(x => x.e === (o.einheit || 'Paare')) });
    const PROZ = { einheit: '%', tol: .6, hinweis: 'Auf ganze Prozent gerundet genügt.' };
    const quoten = [w(z, 'der Anteil der bestellten Paare, die der Zoll beschlagnahmt'), w(d, 'der Anteil der bestellten Paare, die durch den Zoll kommen'), w(b, 'der Anteil der geladenen Paare, die beschädigt ankommen'), w(1 - b, 'der Anteil der geladenen Paare, die heil ankommen'), w(e, 'der Anteil der bestellten Paare, die beschädigt ankommen'), w(p, 'der Anteil der bestellten Paare, die heil ankommen')];

    /* 0: leichter Einstieg, Gegenwahrscheinlichkeit */
    neu({ id: 'laden', wer: 'fahrerin', frage: 'Ich lade nur, was der Zoll freigibt. Mit wie vielen Paaren rechne ich bei eurer Testlieferung?', soll: n0 * d, bekannt: [st(n0, 'die ganze Testlieferung'), st(n0 * z, 'die Zahl der beschlagnahmten Paare'), st(n0 * p, 'die Zahl der Paare, die heil ankommen'), st(n0 * e, 'die Zahl der Paare, die beschädigt ankommen')],
      tipp: 'Der Zoll nennt den Anteil, der beschlagnahmt wird. Gesucht ist der Rest.', weg: `Durch den Zoll kommen $1-${dz(z)}=${dz(d)}$, also ${pz(d)}. Das sind $${n0}\\cdot ${dz(d)}=${tz(n0 * d)}$ Paare.`, merke: `Durch den Zoll kommen ${paare(r9(n0 * d))}` });
    /* 1: Ast und Pfadende, immer das, was links nicht steht */
    ast ? neu({ id: 'pfadende', ...PROZ, wer: 'vers', frage: 'Ich zahle für Transportschäden. Wie viel Prozent aller Paare, die ihr bestellt, kommen beschädigt bei euch an?', soll: P * e, bekannt: quoten,
        tipp: 'Gesucht ist $P(Z\\cap B)$: Ein Paar kommt durch den Zoll ($Z$) und dann beschädigt an ($B$). Das ist das Ende des Pfads. Entlang des Pfads wird multipliziert.', weg: `$P(Z\\cap B)=${dz(d)}\\cdot ${dz(b)}=${dz(e)}$, also ${pz(e)}`, merke: `Beschädigt: ${pz(e)} aller bestellten Paare` })
      : neu({ id: 'ast', ...PROZ, wer: 'vers', frage: 'Ich zahle nur für Paare, die eure Spedition geladen hat. Wie viel Prozent davon kommen beschädigt an?', soll: P * b, bekannt: quoten,
        tipp: 'Gesucht ist der Ast von $Z$ (kommt durch den Zoll) zu $B$ (kommt beschädigt an). Das Pfadende und der erste Ast sind bekannt.', weg: `Durch den Zoll kommen ${pz(d)}. Ast von $Z$ zu $B$: $${astWeg(s)}$, also ${pz(b)}`, merke: `Beschädigt: ${pz(b)} der geladenen Paare` });
    /* 2: groß, fehlender Ast vor dem bekannten */
    neu({ id: 'konkurrenz', ...PROZ, wert: GROSS, wer: 'konkurrentin', frage: `Bei mir kommen ${pz(h)} aller bestellten Paare heil an. Dabei macht mein Spediteur ${pz(c)} der Paare kaputt, die er lädt. Wie viel Prozent nimmt mir also der Zoll weg?`, soll: P * k,
      bekannt: [w(h, 'der Anteil ihrer Paare, die heil ankommen'), w(1 - h, 'der Anteil ihrer Paare, die beschlagnahmt oder beschädigt werden'), w(c, 'der Anteil, den ihr Spediteur beschädigt'), w(1 - c, 'der Anteil der geladenen Paare, die heil bleiben'), w(1 - k, 'der Anteil ihrer Paare, die durch den Zoll kommen'), w(z, 'der Anteil, den der Zoll bei dir beschlagnahmt')],
      tipp: 'Heil heißt: durch den Zoll und dann nicht beschädigt. Das Pfadende kennst du, gesucht ist zuerst der Ast davor.', weg: `Von den geladenen Paaren bleiben $1-${dz(c)}=${dz(1 - c)}$ heil. Durch den Zoll kommen $${dz(h)}:${dz(1 - c)}=${dz(1 - k)}$. Beschlagnahmt werden $1-${dz(1 - k)}=${dz(k)}$, also ${pz(k)}`, merke: `Zoll bei der Konkurrentin: ${pz(k)}` });
    /* 3: leicht, daneben */
    const betrag = [geld(n0 * EK, 'der Einkaufspreis der ganzen Testlieferung'), geld(n0 * z * EK, 'der Einkaufspreis der beschlagnahmten Paare'), geld(n0 * d * EK, 'der Einkaufspreis der Paare, die durch den Zoll kommen'), geld(n0 * z * V, 'der Verkaufspreis der beschlagnahmten Paare'), geld(n0 * e * EK, 'der Einkaufspreis der beschädigten Paare'), geld(n0 * e * V, 'der Verkaufspreis der beschädigten Paare')];
    s.bastler ? neu({ id: 'bastler', einheit: '€', tol: .5, wer: 'buch', frage: `Die beschädigten Paare der Testlieferung verkaufe ich als Bastlerware, für ${eur(B)} das Paar. Wie viel kommt da herein?`, soll: n0 * e * B, bekannt: betrag.concat(geld(n0 * b * B, 'der Betrag, wenn alle bestellten Paare geladen würden')),
        tipp: 'Bestimme zuerst, wie viele Paare der Testlieferung beschädigt ankommen.', weg: `Beschädigt kommen $${n0}\\cdot ${dz(e)}=${tz(n0 * e)}$ Paare an. Das bringt $${tz(n0 * e)}\\cdot ${B}=${tz(n0 * e * B)}$ €.`, merke: `Bastlerware bringt ${eur(r9(n0 * e * B))}` })
      : neu({ id: 'verlust', einheit: '€', tol: .5, wer: 'buch', frage: 'Was haben wir für die Paare bezahlt, die der Zoll aus der Testlieferung beschlagnahmt?', soll: n0 * z * EK, bekannt: betrag,
        tipp: 'Bestimme zuerst, wie viele Paare das sind. Bezahlt hast du für jedes den Einkaufspreis.', weg: `Beschlagnahmt werden $${n0}\\cdot ${dz(z)}=${tz(n0 * z)}$ Paare. Bezahlt hast du dafür $${tz(n0 * z)}\\cdot ${EK}=${tz(n0 * z * EK)}$ €.`, merke: `Im Zoll verloren: Ware für ${eur(r9(n0 * z * EK))}` });

    /* ---------- nächster Drop ---------- */
    /* 4: leicht, Quote aus den Belegzahlen */
    neu({ id: 'quote', zwei: true, ...PROZ, wer: 'buch', frage: transport ? 'Wie viel Prozent ihrer Paare kamen beschädigt an?' : 'Wie viel Prozent ihrer Paare wurden beschlagnahmt?', soll: P * q, bekannt: quoten.concat(w(1 - q, transport ? 'der Anteil ihrer Paare, die heil ankamen' : 'der Anteil ihrer Paare, die durch den Zoll kamen')),
      tipp: `Teile die Zahl der ${transport ? 'beschädigten' : 'beschlagnahmten'} Paare durch die Zahl aller Paare, die sie ${transport ? 'geladen' : 'angemeldet'} hat.`, weg: `$${treffer}:${probe}=${dz(q)}$, also ${pz(q)}`, merke: transport ? `Neue Spediteurin: ${pz(q)} beschädigt` : `Zollberaterin: ${pz(q)} beschlagnahmt` });
    /* 5: groß, dritte Stufe, letzter Ast gesucht */
    neu({ id: 'fotos', zwei: true, ...PROZ, hinweis: '', wert: GROSS, wer: 'influencerin', frage: `Ich brauche ${zahl(foto)} Fotos von Leuten, die ihr Paar aus diesem Drop tragen. Jedes heile Paar geht an eine andere Person. Wie viel Prozent von ihnen müssen ein Foto posten, wenn ${transport ? 'ihr bei der alten Spedition bleibt' : 'beim Zoll alles so bleibt wie bisher'}?`, soll: P * r,
      bekannt: quoten.concat(w(foto / M, 'der Anteil der Fotos an allen bestellten Paaren'), w(foto / (M * d), 'der Anteil der Fotos an allen Paaren, die durch den Zoll kommen')),
      tipp: 'Der Baum bekommt eine dritte Stufe. Bestimme zuerst, wie viele Personen ein heiles Paar bekommen.', weg: `Heil kommen $${heilWeg(s)}$ der Paare an, das sind $${tz(M)}\\cdot ${dz(p)}=${tz(M * p)}$. Gesucht: $${foto}:${tz(M * p)}=${dz(r)}$, also ${pz(r)}`, merke: `Ein Foto posten müssen ${pz(r)}` });
    /* 6: klein, zwei Pfadenden oder Gegenereignis */
    const tipp = 'Verloren geht ein Paar auf zwei Wegen. Es zählen zwei Pfadenden, oder du nimmst das Gegenereignis.', verlust = `$${dz(z)}+${dz(e)}=${dz(1 - p)}$`;
    s.umsatz ? neu({ id: 'umsatz', zwei: true, einheit: '€', tol: .5, wer: 'buch', frage: 'Wie viel Umsatz entgeht uns bei diesem Drop bisher, weil Paare beschlagnahmt werden oder beschädigt ankommen?', soll: M * (1 - p) * V, bekannt: [geld(M * V, 'der Umsatz, wenn alle Paare heil ankämen'), geld(M * p * V, 'der Umsatz mit den heilen Paaren'), geld(M * z * V, 'nur der Umsatz der beschlagnahmten Paare'), geld(M * e * V, 'nur der Umsatz der beschädigten Paare')],
        tipp, weg: `Verloren gehen ${verlust} der Paare, das sind $${tz(M)}\\cdot ${dz(1 - p)}=${tz(M * (1 - p))}$ Paare. Entgangener Umsatz: $${tz(M * (1 - p))}\\cdot ${V}=${tz(M * (1 - p) * V)}$ €.`, merke: `Entgangener Umsatz: ${eur(r9(M * (1 - p) * V))}` })
      : neu({ id: 'verloren', zwei: true, ...PROZ, wer: 'service', frage: 'Wie wahrscheinlich geht ein bestelltes Paar bisher unterwegs verloren, also beschlagnahmt oder beschädigt?', soll: P * (1 - p), bekannt: quoten.concat(w(z + b, 'die Summe zweier Anteile, die sich auf Verschiedenes beziehen')),
        tipp, weg: `${verlust}, also ${pz(1 - p)}. Oder mit dem Gegenereignis: $1-${dz(p)}=${dz(1 - p)}$.`, merke: `Bisher verloren: ${pz(1 - p)} aller Paare` });
    /* 7: groß, drei Stufen */
    neu({ id: 'schweiz', zwei: true, einheit: '%', tol: .15, hinweis: 'Auf eine Nachkommastelle genau.', wert: GROSS, wer: 'fahrerin', frage: `Fahren wir doch durch die Schweiz! Dann geht es zweimal durch den Zoll, und jedes Mal werden ${pz(z)} beschlagnahmt. Wie viel Prozent der Paare kämen mit unserer ${transport ? 'alten ' : ''}Spedition heil an?`, soll: P * zwei,
      bekannt: quoten.concat(w(d * d, 'der Anteil der Paare, die zweimal durch den Zoll kommen'), w(1 - zwei, 'der Anteil der Paare, die dabei verloren gehen'), w(d * d * b, 'der Anteil der Paare, die dabei beschädigt ankommen'), w(1 - 2 * z - b, 'das Ergebnis, wenn man alle drei Verluste einfach abzieht')),
      tipp: 'Ein Paar muss dreimal Glück haben. Zeichne den Pfad mit drei Ästen.', weg: `${ast ? '' : `Beschädigt werden $${astWeg(s)}$ der geladenen Paare, heil bleiben $1-${dz(b)}=${dz(1 - b)}$. `}$${dz(d)}\\cdot ${dz(d)}\\cdot ${dz(1 - b)}=${dz(zwei)}$, also ${pz(zwei)}`, merke: `Durch die Schweiz: ${pz(zwei)} heil` });
    return T;
  }

  /* der erste zutreffende Satz zu einem erkannten Fehler; L: [Wert, Satz], nah: erlaubter Abstand */
  const erkenne = (x, L, nah) => (L.filter(([v]) => Math.abs(v - x) <= nah(v)).sort((a, c) => Math.abs(a[0] - x) - Math.abs(c[0] - x))[0] || [0, ''])[1];
  const vz = (n, t) => (n > 0 ? '+' : '') + t(n);
  /* Zeilen mit gleichem Wert zusammenlegen: [[wert, name], …] */
  const sammle = L => { const G = []; L.forEach(([v, t]) => { const g = G.find(x => Math.abs(x.v - v) < .005); if (g) g.t.push(t); else G.push({ v, t: [t] }); }); return G; };

  /* ---------- Entscheidung 1: Bestellung ---------- */
  function werteBestellung(s, x) { const L = weg(x, s.z, s.p); return { x, ...L, d: L.heil - s.T, stufe: stufe(x, s.N, GRENZEN.bestellung) }; }
  function berichtBestellung(s, a) {
    const { z, d, b, e, p, N, T, EK } = s, { x } = a, gut = a.stufe === 'gut', ast = s.angabe === 'ast';
    const kopf = a.d === 0 ? 'Alle bekommen ihr Paar, keins bleibt übrig.' : gut ? 'Fast genau getroffen.' : a.d < 0 ? 'Zu wenige Paare kommen heil an.' : 'Es bleiben Paare übrig.';
    const auf = 'Die Verluste gehen von der Bestellung ab, nicht von den Vorbestellungen.';
    const grund = gut ? '' : erkenne(x, [[s.rico, auf], [T * (2 - p), auf], [T / d, 'Dabei fehlt der Transport: Auch von den Paaren, die durch den Zoll kommen, werden welche beschädigt.'], [T / (1 - b), 'Dabei fehlt der Zoll: Ein Teil der Bestellung wird beschlagnahmt.'], [T, 'Dann dürfte unterwegs kein einziges Paar verloren gehen.'],
      ast ? [T / (1 - z - b), 'Beschädigt werden nur Paare, die durch den Zoll kommen. Die beiden Prozentzahlen beziehen sich auf Verschiedenes, du darfst sie nicht addieren.'] : [T / (d * (1 - e)), `Die ${pz(e)} beschädigten Paare gelten schon für alle bestellten Paare, nicht nur für die geladenen.`]], v => Math.max(1, .004 * v)) || (a.d < 0 ? 'Das reicht nicht für alle Vorbestellungen.' : 'So viele Paare brauchst du nicht.');
    const satz = `Von ${paare(x).replace('Paare', 'Paaren')} kommen im Schnitt ${zahl(a.heil)} heil an, vorbestellt sind ${zahl(T)}. ${a.d === 0 ? 'Das passt genau.' : a.d < 0 ? `${a.d === -1 ? '1 Kunde geht'.replace(' ', NB) : zahl(-a.d) + NB + 'Kunden gehen'} leer aus.` : `${paare(a.d)} ${a.d === 1 ? 'bleibt' : 'bleiben'} übrig.${x > N ? ` Du hast ${paare(x - N)} zu viel bestellt und dafür ${eur((x - N) * EK)} bezahlt.` : ''}`}`;
    const zeilen = sammle([[x, 'deine Bestellung'], [N, 'richtige Bestellung'], [s.rico, 'Rico']]).map(({ v, t }) => { const l = weg(v, z, p); return [t.join(', '), zahl(v), zahl(l.zoll), zahl(l.kaputt), zahl(l.heil), vz(l.heil - T, zahl), t.includes('deine Bestellung') ? 'deine' : t.includes('richtige Bestellung') ? 'sgut' : '']; });
    return { kopf, wahl: `Du bestellst ${paare(x)}. ${grund}`, satz, titel: 'Was kommt heil an?', spalten: ['', 'bestellt', 'beschlagnahmt', 'beschädigt', 'heil', `Unterschied zu ${zahl(T)}`], zeilen,
      rechnung: `Heil kommt dieser Anteil aller bestellten Paare an: $${heilWeg(s)}$. Bestellung mal ${dz(p).replace('{,}', ',')} soll ${zahl(T)} ergeben, also $${tz(T)}:${dz(p)}=${tz(N)}$.` };
  }

  /* ---------- Entscheidung 2: Aufpreis ---------- */
  const werteAufpreis = (s, a) => ({ a, d: a - s.soll, gesamt: a * s.M, erloes: r9(s.zus * s.M) * s.V, stufe: stufe(a, s.soll, GRENZEN.aufpreis) });
  function berichtAufpreis(s, w) {
    const { z, d, b, e, q, V, M, zus, soll, alt, neu } = s, { a, gesamt, erloes } = w, transport = s.angebot === 'transport', ast = s.angabe === 'ast', gut = w.stufe === 'gut', mehr = neu.heil - alt.heil, rest = Math.round(gesamt - erloes);
    const kopf = gut ? 'Genau an der Grenze.' : w.stufe === 'brauchbar' ? (w.d > 0 ? 'Fast, aber etwas zu hoch.' : 'Fast, aber etwas zu niedrig.') : w.d > 0 ? 'Bei diesem Aufpreis zahlst du drauf.' : 'Da wäre mehr drin gewesen.';
    const grund = gut ? '' : erkenne(a, transport ? [[(b - q) * V, 'Dabei fehlt der Zoll: Nur Paare, die durchkommen, werden überhaupt transportiert.'], ...(ast ? [] : [[Math.abs(e - q) * V, `Du hast ${pz(e)} mit ${pz(q)} verglichen. Das eine gilt für alle bestellten Paare, das andere nur für die geladenen.`]])]
      : [[(z - q) * V, 'Dabei fehlt der Transport: Auch von den Paaren, die zusätzlich durch den Zoll kommen, werden welche beschädigt.'], ...(ast ? [] : [[(z - q) * (1 - e) * V, `Die ${pz(e)} beschädigten Paare gelten für alle bestellten Paare. Hier brauchst du den Anteil an den geladenen, das sind ${pz(b)}.`]])], v => Math.max(.02, .006 * v)) || (w.d > 0 ? 'Die zusätzlichen heilen Paare bringen weniger ein, als der Aufpreis kostet.' : 'Auch ein höherer Aufpreis hätte sich noch gelohnt.');
    const alle = `alle ${paare(M)}`, satz = `Mit der ${transport ? 'neuen Spediteurin' : 'Zollberaterin'} kommen ${zahl(neu.heil)} statt ${zahl(alt.heil)} Paare heil an. ${paare(mehr)} mehr bringen ${eur(erloes)}. ${rest === 0 ? `Genau so viel kostet dein Aufpreis für ${alle}.` : `Dein Aufpreis kostet für ${alle} ${eur(gesamt, 0)}, also ${eur(Math.abs(rest))} ${rest > 0 ? 'mehr' : 'weniger'}.`}`;
    const zeilen = [['bisher', ...[alt.zoll, alt.kaputt, alt.heil].map(v => zahl(v)), '', '', ''], ['mit Angebot', ...[neu.zoll, neu.kaputt, neu.heil].map(v => zahl(v)), '', '', '']]
      .concat(sammle([[a, 'dein Aufpreis'], [cent(soll), 'höchster Aufpreis']]).map(({ v, t }) => [t.join(', '), '', '', '', eur(v), eur(t.includes('höchster Aufpreis') ? erloes : v * M, 0), t.includes('dein Aufpreis') ? 'deine' : 'sgut']));
    const vorweg = ast ? '' : transport ? `Bisher beschädigt: $${astWeg(s)}$ der geladenen Paare. ` : `Heil bleiben $1-${dz(e)}:${dz(d)}=${dz(1 - b)}$ der geladenen Paare. `;
    return { kopf, wahl: `Du zahlst höchstens ${eur(a)} je bestelltem Paar. ${grund}`, satz, titel: `Was passiert mit den ${zahl(M)} Paaren?`, spalten: ['', 'beschlagnahmt', 'beschädigt', 'heil', 'Aufpreis', `für alle ${zahl(M)}`], zeilen,
      rechnung: `${vorweg}Zusätzlich heil: $${transport ? `${dz(d)}\\cdot (${dz(b)}-${dz(q)})` : `(${dz(z)}-${dz(q)})\\cdot ${dz(1 - b)}`}=${dz(zus)}$ aller bestellten Paare. Je bestelltem Paar bringt das $${dz(zus)}\\cdot ${V}=${tz(soll)}$ €.` };
  }

  function partie(key, seed, wunsch, letzte) { const v = Kern.fall(FAELLE, seed, wunsch, letzte); return mitFassung(ziehe(key, v.angabe, v.angebot, seed)); }
  /* zweite Fassungen der Fragen 4 und 7; Bastlerware nur, wenn die Zahl der beschädigten Paare aufgeht */
  const mitFassung = s => ({ ...s, bastler: !!s.wahl[0] && ganz(s.n0 * s.e), umsatz: !!s.wahl[1] });
  return { LEUTE, FAELLE, SNEAKER: ONLINESHOP, ZAHLEN, PAARE, ziehe: (...a) => mitFassung(ziehe(...a)), partie, fragen, rueckmeldung, schaden, weg, cent, werteBestellung, berichtBestellung, werteAufpreis, berichtAufpreis };
})();
if (typeof module !== 'undefined') module.exports = Zoll;
