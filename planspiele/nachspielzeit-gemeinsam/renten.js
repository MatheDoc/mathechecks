'use strict';
/* Rentenrechnung der Stufe Abpfiff ohne Oberfläche, für „Solange es läuft“ und „Rente mit 34“. Braucht kern.js und klienten.js.
   r: Zahlung im Jahr, q: Zinsfaktor, p: Zinssatz in Prozent. vor: gezahlt wird zu Neujahr (vorschüssig, zum ersten Mal heute), sonst zu Silvester. */
const Renten = (() => {
  const { zahl, eur, tz } = Kern, { qt, fak } = Klienten;
  const SEHR = .002, NOCH = .05;   /* sehr gut und brauchbar: höchstens so weit neben der Lösung, als Anteil */
  const stufe = (v, soll) => { const d = Math.abs(v - soll); return d <= SEHR * soll + .01 ? 'gut' : d <= NOCH * soll + .01 ? 'brauchbar' : 'daneben'; };
  const fern = (v, soll, um = 1.08 * NOCH) => Math.abs(v - soll) > um * soll, cent = x => Math.round(x * 100 + 1e-7) / 100, rund = (x, s) => Math.round(x / s) * s;
  /* Endwert und Barwert von n Zahlungen zu je 1 € */
  const endwert = (q, n, vor) => (q ** n - 1) / (q - 1) * (vor ? q : 1), barwert = (q, n, vor) => (1 - q ** -n) / (q - 1) * (vor ? q : 1);
  /* Jahre, bis S angespart ist; Jahre, die G reicht (Infinity: die Zinsen genügen) */
  const dauert = (S, r, q, vor) => Math.log(S * (q - 1) / (r * (vor ? q : 1)) + 1) / Math.log(q), reicht = (G, r, q, vor) => { const z = r * (vor ? q : 1), d = z - G * (q - 1); return d <= 0 ? Infinity : Math.log(z / d) / Math.log(q); };
  /* Konto, von dem r so oft ausgezahlt wird, wie es geht. stand, aus: nach Jahr j; voll: volle Auszahlungen; leer: Jahr, in dem das Geld nicht mehr reicht */
  function konto(G, r, q, n, vor) {
    const stand = [], aus = []; let k = G, a = 0, voll = 0, leer = null;
    for (let j = 0; j <= n; j++) {
      if (j) k *= q;
      if (vor ? j < n : j > 0) { const z = k > r - 1 ? r : k; if (z === r) voll++; else if (leer == null) leer = j; a += z; k = Math.max(0, k - z); }
      stand.push(k); aus.push(a);
    }
    return { stand, aus, voll, leer, rest: k < Math.max(1, 1e-5 * G) ? 0 : k };
  }

  /* Zahltag im Satz und Terme beider Formeln, je nach r und n umgestellt */
  const wann = vor => vor ? 'zu Neujahr' : 'zu Silvester', art = vor => vor ? 'am Jahresanfang, also vorschüssig' : 'am Jahresende, also nachschüssig', T = v => tz(v), mq = (p, vor) => vor ? qt(p) + '\\cdot ' : '';
  const endT = (p, r, n, vor) => `\\dfrac{${T(r)}\\cdot ${mq(p, vor)}(${qt(p)}^{${n}}-1)}{${T(p / 100)}}`;
  const endRateT = (p, S, n, vor) => `\\dfrac{${T(S)}\\cdot ${T(p / 100)}}{${mq(p, vor)}(${qt(p)}^{${n}}-1)}`;
  const endZeit = (p, S, r, vor, t) => { const Q = qt(p), Y = fak(p) ** t; return `$${Q}^n=\\dfrac{${T(S)}\\cdot ${T(p / 100)}}{${T(r)}${vor ? '\\cdot ' + Q : ''}}+1\\approx ${tz(Y, 5)}$. $n=\\log_{${Q}}(${tz(Y, 5)})\\approx ${tz(t, 2)}$`; };
  const barT = (p, r, n, vor) => `\\dfrac{${T(r)}\\cdot ${mq(p, vor)}(${qt(p)}^{${n}}-1)}{${qt(p)}^{${n}}\\cdot ${T(p / 100)}}`;
  const barRateT = (p, G, n, vor) => `\\dfrac{${T(G)}\\cdot ${qt(p)}^{${n}}\\cdot ${T(p / 100)}}{${mq(p, vor)}(${qt(p)}^{${n}}-1)}`;
  const barZeit = (p, G, r, vor, t) => { const Q = qt(p), z = `${T(r)}${vor ? '\\cdot ' + Q : ''}`, Y = fak(p) ** t; return `$${Q}^n=\\dfrac{${z}}{${z}-${T(G)}\\cdot ${T(p / 100)}}\\approx ${tz(Y, 5)}$. $n=\\log_{${Q}}(${tz(Y, 5)})\\approx ${tz(t, 2)}$`; };

  /* Frage mit bekannten Fehlerwerten. Fällt einer zufällig mit der Lösung zusammen, gilt er als richtig und bekommt keine eigene Rückmeldung */
  const frage = o => { const f = { wert: Kern.KLEIN, einheit: '€', tol: 1, hinweis: '', ...o }, B = o.bekannt.map(([wert, name]) => ({ wert, name })); f.bekannt = B.filter(b => isFinite(b.wert) && !Kern.stimmt(f, b.wert)); f.zusammen = B.length - f.bekannt.length; return f; };
  const EINS = { einheit: 'Jahre', hinweis: 'Auf eine Nachkommastelle gerundet genügt.', tol: .06 };
  const schreibe = (v, f) => f.einheit === '€' ? eur(v) : Klienten.kurz(v, 2) + Kern.NB + f.einheit;
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe, nah: (q, w, x) => q.einheit === '€' ? Math.max(.6, 2e-5 * Math.abs(x)) : .06,
    knapp: (q, w) => Math.abs(w - q.soll) <= .01 * q.soll ? 'Das ist knapp daneben. Rechne mit ungerundeten Zwischenwerten.' : '' });

  /* Berichte */
  const nahe = (v, w) => Math.abs(v - w) <= Math.max(2, .002 * w), d0 = v => eur(Math.round(v), 0), pm = v => { const r = Math.round(v); return r ? (r > 0 ? '+' : '') + eur(r, 0) : 'genau'; };
  /* Zeilen der Tabelle: gleiche Beträge zusammen, der Größe nach. deine, gut: Namen, die hervorgehoben werden */
  const tabelle = (L, spalten, deine, gut) => L.reduce((A, [v, t]) => { const g = A.find(o => Math.abs(o.v - v) < .006); if (g) g.t.push(t); else A.push({ v, t: [t] }); return A; }, []).sort((a, b) => a.v - b.v).map(({ v, t }) => [t.join(', '), eur(cent(v)), spalten(v), t.includes(deine) ? 'deine' : t.includes(gut) ? 'sgut' : '']);
  return { stufe, fern, cent, rund, endwert, barwert, dauert, reicht, konto, wann, art, T, endT, endRateT, endZeit, barT, barRateT, barZeit, frage, EINS, rueckmeldung, nahe, d0, pm, tabelle };
})();
