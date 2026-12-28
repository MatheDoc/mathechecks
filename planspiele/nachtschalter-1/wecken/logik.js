'use strict';
/* Bitte wecken, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, klienten.js, renten.js und bank.js.
   K0 liegt zu p % auf dem Konto und soll Z erreichen: nach t Jahren (genau), der Wecker klingelt nach N vollen Jahren.
   Nach m Jahren gilt p2. Km: Guthaben dann. Von da an dauert es noch t2 Jahre, N2 ist das neue Weckjahr, gezählt ab dem Einschlafen. */
const Wecken = (() => {
  const { NB, zufall, zahl, eur, tz, GROSS } = Kern, { jahre, jahren, pz, fak, qt, kurz } = Klienten, B = Bank, { cent, rund, d0 } = B, ln = Math.log;
  const LEUTE = { ...B.PERSONAL, baron: 'Der Baron', koenigin: 'Die Königin', drache: 'Der Drache' };
  const FAELLE = { zins: ['steigt', 'faellt'] };
  const ZAHLEN = { baron: { K: [900, 1800, 50], z: 100 }, koenigin: { K: [9000, 18000, 500], z: 1000 }, drache: { K: [360000, 720000, 10000], z: 50000 } };
  /* ganze Jahre: genau das erste passende ist sehr gut, bis 5 % daneben brauchbar */
  const stufe = (x, N) => x === N ? 'gut' : Math.abs(x - N) <= Math.max(1, .05 * N) ? 'brauchbar' : 'daneben';
  const weit = (v, N) => Math.abs(v - N) > Math.max(2, .06 * N), mitte = v => { const r = v - Math.floor(v); return r > .12 && r < .88; };

  /* vier Sparbücher, eins bis drei davon falsch. art: 'linear' (Zinsen nie mitverzinst) oder 'jahr' (fünf Jahre zu wenig) */
  function buecher(z, D) {
    const falsch = z.aus(1, 3), nr = [0, 1, 2, 3].sort(() => z.r() - .5).slice(0, falsch);
    return Array.from({ length: 4 }, (_, i) => { const K = z.aus(...D.K), n = z.aus(6, 18) * 5, p = z.aus(6, 16) / 4, q = fak(p), w = cent(K * q ** n), art = nr.includes(i) ? z.einer(['linear', 'linear', 'jahr']) : ''; return { nr: i + 1, K, n, p, w, art, da: art === 'linear' ? cent(K * (1 + n * p / 100)) : art ? cent(K * q ** (n - 5)) : w }; });
  }
  function ziehe(key, zins, seed) {
    const wer = B.HALLE.find(k => k.key === key), D = ZAHLEN[key], z = zufall(seed);
    for (let i = 0; i < 100000; i++) {
      const K0 = z.aus(...D.K), p = z.aus(8, 18) / 4, q = fak(p), Z = rund(K0 * z.aus(28, 80) / 10, D.z), t = ln(Z / K0) / ln(q), N = Math.ceil(t); if (t < 26 || t > 76 || !mitte(t)) continue;
      const m = z.aus(8, Math.floor(t) - 12), p2 = p + (zins === 'steigt' ? 1 : -1) * z.aus(2, 7) / 4; if (p2 < 1.25 || p2 > 6) continue;
      const q2 = fak(p2), Km = K0 * q ** m, t2 = ln(Z / Km) / ln(q2), N2 = Math.ceil(m + t2), lin = (Z / K0 - 1) / (p / 100), mittel = ln(Z / K0) / ln(1 + (p + p2) / 200), ganz2 = ln(Z / K0) / ln(q2); if (!mitte(m + t2) || N2 > 120) continue;
      if (!weit(lin, N) || ![N, Math.ceil(mittel), Math.ceil(ganz2), Math.ceil(t2)].every(v => weit(v, N2))) continue;
      const s0 = z.aus(9, 20), noetig = 100 * ((Z / Km) ** (1 / (N - m)) - 1); if (s0 === m) continue;
      return { wer, zins, seed, K0, p, q, Z, t, N, lin, m, p2, q2, Km, t2, N2, mittel, ganz2, s0, noetig, buch: buecher(z, D), wahl: Array.from({ length: 7 }, () => z.aus(0, 1)) };
    }
    throw new Error('Kein Zahlensatz: ' + [key, zins, seed]);
  }

  function fragen(s) {
    const { wer, K0, p, q, Z, N, m, p2, q2, Km, s0, noetig, buch, wahl } = s, L = [], neu = o => L.push(B.frage(o)), ich = wer.key, i = p / 100, Q = qt(p), Q2 = qt(p2), T = v => tz(v);
    /* 0: leichter Einstieg */
    [() => neu({ id: 'zinsen1', wer: ich, frage: `Ich lege ${eur(K0)} auf euer Konto und mich daneben. Wie viele Euro Zinsen gibt es im ersten Jahr?`, soll: K0 * i, bekannt: [[K0 * q, 'das Guthaben mit den Zinsen zusammen'], [K0 * p, 'das Hundertfache, denn Prozent heißt Hundertstel'], [Z - K0, 'der Betrag, der bis zum Ziel fehlt']],
        tipp: `Das sind ${pz(p)} von ${eur(K0)}.`, weg: `$${T(K0)}\\cdot ${T(i)}${B.gl(K0 * i)}${T(cent(K0 * i))}$`, merke: `Im ersten Jahr gibt es ${eur(cent(K0 * i))} Zinsen` }),
     () => neu({ id: 'fehlt', wer: ich, frage: `Ich habe ${eur(K0)}, und ${wer.sanierung} kostet ${eur(Z)}. Wie viel fehlt mir also noch?`, soll: Z - K0, bekannt: [[Z, 'der ganze Preis'], [Z + K0, 'die Summe aus beidem'], [K0 * i, 'der Betrag der Zinsen im ersten Jahr']],
        tipp: `Zinsen spielen hier noch keine Rolle.`, weg: `$${T(Z)}-${T(K0)}=${T(Z - K0)}$`, merke: `Heute fehlen noch ${eur(Z - K0)}` })][wahl[0]]();
    /* 1: einmal aufzinsen */
    const W = K0 * q ** s0;
    neu({ id: 'stand', wer: 'ewig', frage: `Nach ${jahren(s0)} sieht die Aufsicht hier nach dem Rechten. ${B.gross(wer.der)} schläft dann noch. Wie viel muss an dem Tag auf dem Konto sein?`, soll: W, bekannt: [[K0 * (1 + s0 * i), 'der Betrag ohne Zinsen auf die Zinsen'], [W - K0, 'nur der Betrag der Zinsen'], [K0 * q ** (s0 - 1), 'der Betrag ein Jahr früher'], [K0 * q ** (s0 + 1), 'der Betrag ein Jahr später'], [K0 * q * s0, 'der Betrag, wenn mal statt hoch gerechnet wird']],
      tipp: `Jedes Jahr wird das Guthaben mit dem Zinsfaktor malgenommen. Gesucht ist $K_n$.`, weg: `$${T(K0)}\\cdot ${Q}^{${s0}}\\approx ${T(cent(W))}$`, merke: `Nach ${jahren(s0)} sind ${eur(cent(W))} da` });
    /* 2: groß, Sparbücher prüfen */
    neu({ id: 'buecher', wert: GROSS, wer: 'klamm', antippen: true, dinge: ['Sparbuch', 'Sparbücher'], einheit: '', tol: 0, soll: buch.filter(b => b.art).map(b => b.nr), frage: `Klamm, Bankenaufsicht. Letzte Nacht hat hier ein Herr Phisto ausgeholfen und vier alte Sparbücher nachgetragen. Bei welchen stimmt das Guthaben nicht?`,
      tipp: `Rechne jedes Buch mit $K_n=K_0\\cdot q^n$ nach. Jedes hat seinen eigenen Zinssatz.`, weg: buch.map(b => `Nr. ${b.nr}: $${T(b.K)}\\cdot ${qt(b.p)}^{${b.n}}\\approx ${T(b.w)}$${b.art === 'linear' ? ', eingetragen ohne Zinsen auf die Zinsen' : b.art ? ', eingetragen mit fünf Jahren zu wenig' : ', stimmt'}.`).join('<br>').replace(/Nr\. /g, `Nr.${NB}`),
      merke: `Falsch ${buch.filter(b => b.art).length === 1 ? 'war Sparbuch' : 'waren die Sparbücher'} ${Kern.und(buch.filter(b => b.art).map(b => b.nr))}` });
    /* 3: nach n auflösen, mit runden Zahlen */
    const f = 2 + wahl[3], tf = ln(f) / ln(q), mal = ['doppelt', 'dreimal'][wahl[3]];
    neu({ id: 'vielfach', ...B.JAHRE, wer: 'moder', frage: `Zurück zu ${wer.dem}. Nach wie vielen Jahren ist ${mal} so viel auf dem Konto wie am Anfang?`, soll: tf, bekannt: [[(f - 1) / i, 'die Zeit ohne Zinsen auf die Zinsen'], [f / i, 'der Kehrwert des Zinssatzes, mal ' + f], [ln(f + 1) / ln(q), 'die Zeit für noch einmal so viel']],
      tipp: `$K_n$ ist ${mal} so groß wie $K_0$. Nach dem Teilen durch $K_0$ bleibt $${f}=q^n$, und $n$ ist ein Logarithmus.`, weg: `$n=\\log_{${Q}}(${f})\\approx ${tz(tf, 2)}$`, merke: `${wahl[3] ? 'Verdreifacht' : 'Verdoppelt'} hat es sich nach ${kurz(tf, 1)}${NB}Jahren` });

    /* ---------- der Zinssatz ändert sich ---------- */
    const v2 = o => neu({ zwei: true, ...o });
    v2({ id: 'wechsel', wer: 'ewig', frage: `Alles bis heute zählt noch mit dem alten Zinssatz. Wie viel ist nach ${jahren(m)} Schlaf auf dem Konto?`, soll: Km, bekannt: [[K0 * q2 ** m, 'der Betrag mit dem neuen Zinssatz'], [K0 * (1 + m * i), 'der Betrag ohne Zinsen auf die Zinsen'], [W, `der Betrag nach ${jahren(s0)}`], [Km - K0, 'nur der Betrag der Zinsen']],
      tipp: `Der neue Zinssatz gilt erst ab heute. Rechne mit ${pz(p)}.`, weg: `$${T(K0)}\\cdot ${Q}^{${m}}\\approx ${T(cent(Km))}$`, merke: `Heute, nach ${jahren(m)}, sind ${eur(cent(Km))} da` });
    const o = N - m, Wn = Km * q2 ** o;
    [() => v2({ id: 'alterwecker', wert: GROSS, wer: 'klamm', frage: `Angenommen, niemand fasst den Wecker an. Dann klingelt er in ${jahren(o)}. Wie viel ist mit dem neuen Zinssatz an dem Tag auf dem Konto?`, soll: Wn, bekannt: [[Km * q ** o, 'der Betrag mit dem alten Zinssatz'], [K0 * q2 ** N, 'der Betrag, wenn der neue Zinssatz von Anfang an gilt'], [Km * q2 ** N, 'der Betrag, wenn die Zeit noch einmal von vorn zählt'], [K0 * q2 ** o, 'der Betrag, wenn die Zinsen bis heute fehlen'], [Km * (1 + o * p2 / 100), 'der Betrag ohne Zinsen auf die Zinsen']],
        tipp: `Beginne mit dem Guthaben von heute. Von heute an sind es noch ${jahre(o)}.`, weg: `$${T(cent(Km))}\\cdot ${Q2}^{${o}}\\approx ${T(cent(Wn))}$`, merke: `Klingelt er wie geplant, sind ${eur(cent(Wn))} da` }),
     () => v2({ id: 'noetig', wert: GROSS, ...B.PROZENT, wer: 'klamm', frage: `Angenommen, niemand fasst den Wecker an. Dann klingelt er in ${jahren(o)}. Welcher Zinssatz wäre ab heute nötig, damit an dem Tag genau ${eur(Z)} da sind?`, soll: noetig, bekannt: [[100 * (Z / Km - 1) / o, 'der Zinssatz ohne Zinsen auf die Zinsen'], [1 + noetig / 100, 'der Zinsfaktor'], [noetig / 100, 'der Zinssatz als Dezimalzahl'], [100 * ((Z / Km) ** (1 / N) - 1), 'der Zinssatz, wenn die Zeit noch einmal von vorn zählt']],
        tipp: `Gesucht ist $q$. Das Guthaben von heute ist $K_0$, und von heute an sind es ${jahre(o)}.`, weg: `$q=\\sqrt[${o}]{\\frac{${T(Z)}}{${T(cent(Km))}}}\\approx ${tz(1 + noetig / 100, 5)}$, also rund $${tz(noetig, 2)}\\,\\%$.`, merke: `Nötig wären ${kurz(noetig, 2)}${NB}% Zinsen im Jahr` })][wahl[5]]();
    [() => v2({ id: 'zinsenneu', wer: ich, frage: `Mmh. Fünf Minuten noch. Wie viele Euro Zinsen gibt es denn im nächsten Jahr?`, soll: Km * (q2 - 1), bekannt: [[Km * i, 'der Betrag mit dem alten Zinssatz'], [K0 * (q2 - 1), 'der Betrag für das Guthaben vom Anfang'], [Km * q2, 'das Guthaben mit den Zinsen zusammen']],
        tipp: `Verzinst wird, was heute auf dem Konto ist, und zwar mit ${pz(p2)}.`, weg: `$${T(cent(Km))}\\cdot ${T(p2 / 100)}\\approx ${T(cent(Km * (q2 - 1)))}$`, merke: `Im nächsten Jahr gibt es ${eur(cent(Km * (q2 - 1)))} Zinsen` }),
     () => v2({ id: 'nochnoetig', wer: ich, frage: `Mmh. Fünf Minuten noch. Wie viel fehlt denn heute noch bis zu den ${eur(Z)}?`, soll: Z - Km, bekannt: [[Z - K0, 'der Betrag, der am Anfang fehlte'], [Km - K0, 'der Betrag der Zinsen bis heute'], [Km, 'das Guthaben von heute']],
        tipp: `Was heute da ist, steht im Notizblock.`, weg: `$${T(Z)}-${T(cent(Km))}${B.gl(Z - cent(Km))}${T(cent(Z - cent(Km)))}$`, merke: `Heute fehlen noch ${eur(cent(Z - Km))}` })][wahl[6]]();
    v2({ id: 'imschlaf', wer: 'moder', frage: `Fürs Archiv: Eingeschlafen ist ${wer.der} mit ${eur(K0)}. Wie viele Euro Zinsen sind im Schlaf bis heute zusammengekommen?`, soll: Km - K0, bekannt: [[Km, 'das ganze Guthaben von heute'], [K0 * i, 'der Betrag der Zinsen im ersten Jahr'], [m * K0 * i, 'der Betrag ohne Zinsen auf die Zinsen'], [Z - Km, 'der Betrag, der noch fehlt']],
      tipp: `Was heute da ist, steht im Notizblock.`, weg: `$${T(cent(Km))}-${T(K0)}${B.gl(cent(Km) - K0)}${T(cent(cent(Km) - K0))}$`, merke: `Im Schlaf kamen ${eur(cent(Km - K0))} Zinsen dazu` });
    return L;
  }

  /* ---------- Entscheidungen. stand(s, x): Guthaben nach x Jahren ---------- */
  const stand1 = (s, x) => s.K0 * s.q ** x, stand2 = (s, x) => x <= s.m ? stand1(s, x) : s.Km * s.q2 ** (x - s.m);
  const spalten = ['', 'klingelt nach', 'dann auf dem Konto'], zu = (e, N) => e.stufe === 'gut' ? 'Guten Morgen! Das Geld reicht.' : e.x < N ? e.stufe === 'brauchbar' ? 'Etwas zu früh geweckt.' : 'Viel zu früh geweckt.' : e.stufe === 'brauchbar' ? 'Etwas zu lange geschlafen.' : 'Viel zu lange geschlafen.';
  const folge = (s, e, N) => { const d = e.am - s.Z; return e.stufe === 'gut' ? `Nach ${jahren(e.x)} sind ${d0(e.am)} da. Ein Jahr früher hätte es noch nicht gereicht.` : d < 0 ? `Nach ${jahren(e.x)} sind erst ${d0(e.am)} da. Es fehlen ${d0(-d)}, und ${s.wer.der} dreht sich wieder um.` : `Das Geld war schon nach ${jahren(N)} beisammen. Jetzt sind es ${d0(e.am)}, und das Dach ist längst eingestürzt.`; };
  const E1 = {
    id: 'wecker', soll: s => s.N, rat: s => Math.ceil(s.lin), schlecht: s => Math.ceil(s.lin), werte: (s, x) => ({ x, stufe: stufe(x, s.N), am: stand1(s, x) }),
    fehler: s => ({ Phisto: Math.ceil(s.lin), verdoppelt: Math.ceil(ln(2) / ln(s.q)), 'mit K0 multipliziert': Math.round(s.Z / s.K0 / (s.p / 100)) }),
    bericht(s, e) {
      const { N, p, t, Z, K0 } = s, g = e.stufe === 'gut' ? '' : B.grund(e.x, [[Math.ceil(s.lin), 'Das war Phistos Vorschlag. Er hat verschwiegen, dass auch die Zinsen Zinsen bringen.'], [Math.floor(t), 'Es fehlt noch ein Rest. Beim Wecken wird aufgerundet.']], '');
      return { kopf: zu(e, N), wahl: `Der Wecker klingelt nach ${jahren(e.x)}. ${g}`, satz: folge(s, e, N), titel: 'Wann ist das Geld beisammen?', spalten, zeilen: B.tabelle([[e.x, 'dein Wecker'], [N, 'passt'], [Math.ceil(s.lin), 'Phisto']], v => jahren(v), v => [d0(stand1(s, v))], 'dein Wecker', 'passt'),
        rechnung: `Nach $n$ aufgelöst: $n=\\log_{${qt(p)}}\\left(\\frac{${tz(Z)}}{${tz(K0)}}\\right)\\approx ${tz(t, 2)}$, aufgerundet ${jahre(N)}.` };
    },
  };
  const E2 = {
    id: 'umstellen', soll: s => s.N2, rat: s => Math.ceil(s.mittel), schlecht: s => Math.ceil(s.mittel), werte: (s, x) => ({ x, stufe: stufe(x, s.N2), am: stand2(s, x) }),
    fehler: s => ({ Phisto: Math.ceil(s.mittel), 'neuer Zinssatz von Anfang an': Math.ceil(s.ganz2), 'Schlaf bis heute vergessen': Math.ceil(s.t2), 'nicht umgestellt': s.N }),
    bericht(s, e) {
      const { N, N2, m, t2, p2, Z, Km } = s, g = e.stufe === 'gut' ? '' : B.grund(e.x, [[Math.ceil(s.mittel), 'Das war Phistos Mittelwert. Die beiden Zinssätze gelten aber verschieden lang und für verschieden viel Geld.'], [Math.ceil(t2), `So lange dauert es ab heute. Die ${jahre(m)} Schlaf davor kommen noch dazu.`], [Math.ceil(s.ganz2), 'Das passt, wenn der neue Zinssatz von Anfang an gegolten hätte.'], [N, 'Das ist die alte Zeit. Der Zinssatz hat sich aber geändert.']], '');
      return { kopf: zu(e, N2), wahl: `Der Wecker klingelt jetzt nach ${jahren(e.x)}. ${g}`, satz: folge(s, e, N2), titel: 'Wann ist das Geld jetzt beisammen?', spalten, zeilen: B.tabelle([[e.x, 'dein Wecker'], [N2, 'passt'], [Math.ceil(s.mittel), 'Phisto'], [N, 'vorher']], v => jahren(v), v => [d0(stand2(s, v))], 'dein Wecker', 'passt'),
        rechnung: `Ab heute: $n=\\log_{${qt(p2)}}\\left(\\frac{${tz(Z)}}{${tz(cent(Km))}}\\right)\\approx ${tz(t2, 2)}$. Mit den ${m} Jahren davor sind es $${tz(m + t2, 2)}$, aufgerundet ${jahre(N2)}.` };
    },
  };
  const partie = (key, seed, wunsch, letzte) => ziehe(key, Kern.fall(FAELLE, seed, wunsch, letzte).zins, seed);
  return { LEUTE, FAELLE, KUNDEN: B.HALLE, ziehe, partie, fragen, rueckmeldung: B.rueckmeldung, stand1, stand2, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Wecken;
