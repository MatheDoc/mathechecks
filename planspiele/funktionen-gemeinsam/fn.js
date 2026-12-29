'use strict';
/* Gemeinsame Logik der Planspiele zu Funktionen (Unter Null, Mondspiele), ohne Browser nutzbar: Schreibweisen, Fragen, Rückmeldung, Wertung, Tabellen der Berichte. Braucht kern.js. */
const Fn = (() => {
  const { NB, zahl, tz, KLEIN, GROSS } = Kern;
  /* Rundungsreste der Gleitkommarechnung entfernen; nie −0 */
  const r = (x, n = 6) => +x.toFixed(n) + 0;
  /* Zahl im Text, höchstens n Nachkommastellen, ohne Nullen am Ende */
  const kurz = (x, n = 4) => { const t = zahl(x, n); return t.includes(',') ? t.replace(/0+$/, '').replace(/,$/, '') : t; };
  const mit = (x, einheit, n = 2) => kurz(x, n) + NB + einheit;
  /* Zahl zum Einsetzen in einen Term: negative in Klammern */
  const kl = x => x < 0 ? `(${tz(x)})` : tz(x);
  /* Summe aus [Koeffizient, Potenz]: Koeffizient 1 und Summand 0 entfallen */
  function summe(L) {
    const T = L.filter(([k]) => Math.abs(k) > 1e-9); if (!T.length) return '0';
    return T.map(([k, p], i) => { const b = Math.abs(k), z = p && Math.abs(b - 1) < 1e-9 ? '' : tz(b); return (k < 0 ? '-' : i ? '+' : '') + z + p; }).join('');
  }
  const lin = (m, b, v = 't') => summe([[m, v], [b, '']]), quad = (a, b, c, v = 'x') => summe([[a, v + '^2'], [b, v], [c, '']]);
  /* Term mit eingesetzter Zahl: 1,2·60+14 */
  const mal = (m, t) => Math.abs(Math.abs(m) - 1) < 1e-9 ? (m < 0 ? '-' : '') + kl(t) : `${tz(m)}\\cdot ${kl(t)}`, ein = (m, b, t) => `${mal(m, t)}${b ? (b < 0 ? '-' : '+') + tz(Math.abs(b)) : ''}`, einq = (a, b, c, t) => `${tz(a)}\\cdot ${kl(t)}^2${b ? (b < 0 ? '-' : '+') + mal(Math.abs(b), t) : ''}${c ? (c < 0 ? '-' : '+') + tz(Math.abs(c)) : ''}`;
  const scheitel = (a, d, e, v = 'x') => `${summe([[a, ' ']]).trim()}(${lin(1, -d, v)})^2${e ? (e < 0 ? '-' : '+') + tz(Math.abs(e)) : ''}`;
  /* „≈“ nur, wenn auf n Stellen wirklich gerundet wurde */
  const gl = (x, n) => Math.abs(x - +x.toFixed(n)) < 1e-9 ? '=' : '\\approx ', rund = (x, n = 1) => gl(x, n) + tz(x, n);

  /* Lösungen von x² + p·x + q = 0, die kleinere zuerst, sonst null; Rechenweg dazu, auf n Stellen gerundet. eine: nur die positive Lösung nennen */
  const wurzeln = (p, q) => { const D = p * p / 4 - q; return D <= 0 ? null : [-p / 2 - Math.sqrt(D), -p / 2 + Math.sqrt(D)]; };
  const pq = (p, q, n = 1, v = 'x') => { const [a, b] = wurzeln(p, q), h = tz(r(Math.abs(p / 2))); return `$${quad(1, p, q, v)}=0$. pq-Formel: $${v}=${p > 0 ? '-' : ''}${h}\\pm\\sqrt{${h}^2${q > 0 ? '-' : '+'}${tz(Math.abs(q))}}$, also $${v}${rund(a, n)}$ oder $${v}${rund(b, n)}$`; };

  /* Frage mit Vorgaben. nk: auf so viele Nachkommastellen wird gerundet; ohne nk ist die Antwort genau. bekannt: [[Wert, Name], …] */
  function frage({ nk, bekannt = [], ...o }) {
    const RUNDE = ['Runde auf eine ganze Zahl.', 'Runde auf eine Nachkommastelle.', 'Runde auf zwei Nachkommastellen.'];
    return { wert: KLEIN, einheit: '', tol: nk == null ? 1e-4 : .6 * 10 ** -nk, ...nk == null ? {} : { hinweis: RUNDE[nk], nk }, bekannt: bekannt.map(([wert, name]) => ({ wert, name })), ...o };
  }
  const wertText = q => { const n = q.nk == null ? 6 : q.nk; return q.felder ? Kern.und(q.soll.map((x, i) => `${q.felder[i].replace(/\s*=$/, '')} = ${kurz(x, n)}`)) : kurz(q.soll, n) + (q.einheit ? NB + q.einheit : ''); };
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, {
    schreibe: x => kurz(x), nah: (_, x, b) => Math.max(1e-4, Math.abs(b) * .004),
    knapp: (q, x) => Math.abs(x - q.soll) <= Math.abs(q.soll) * .03 ? 'Knapp daneben. Runde erst ganz am Ende.' : '',
  });

  /* Wertung: nah genug ist sehr gut, bis ok brauchbar (Anteile der Lösung, mindestens gutMin und okMin) */
  const stufe = (x, soll, { gut = .01, ok = .06, gutMin = 0, okMin = 0 } = {}) => { const d = Math.abs(x - soll); return d <= Math.max(gutMin, gut * Math.abs(soll)) + 1e-9 ? 'gut' : d <= Math.max(okMin, ok * Math.abs(soll)) + 1e-9 ? 'brauchbar' : 'daneben'; };
  /* ganze Zahlen; sicher: +1, wenn größere Werte ungefährlich sind, −1 für kleinere */
  const stufeGanz = (x, N, sicher) => { const d = (x - N) * sicher; return d === 0 ? 'gut' : d === -1 || d > 0 && d <= Math.max(2, .08 * N) ? 'brauchbar' : 'daneben'; };
  /* Bruchteil nicht zu nah an einer ganzen Zahl, damit Runden eindeutig ist */
  const mitte = v => { const b = v - Math.floor(v); return b > .15 && b < .85; }, weit = (a, b, rel = .1, min = 0) => Math.abs(a - b) > Math.max(min, rel * Math.abs(b));

  /* Zeilen des Berichts aus [[Wert, Name], …]: erst die eigene Wahl, dann die beste. Gleich geschriebene Werte teilen sich eine Zeile. */
  function tabelle(L, zeile) {
    const M = []; L.forEach(([x, name], i) => { const z = zeile(x), d = M.find(m => m.z[0] === z[0]); if (d) d.name.push(name); else M.push({ z, name: [name], art: ['deine', 'sgut'][i] || '' }); });
    return M.map(m => [m.name.join(', '), ...m.z, m.art]);
  }
  /* mischt eine Liste mit dem Zufall der Partie */
  const mische = (z, L) => { const A = [...L]; for (let i = A.length - 1; i > 0; i--) { const j = z.aus(0, i); [A[i], A[j]] = [A[j], A[i]]; } return A; };
  /* Teil eines Zahlensatzes für sich allein ziehen, bis seine Bedingungen halten: versuch() liefert ihn oder null */
  const teil = (versuch, n = 3000) => { for (let i = 0; i < n; i++) { const t = versuch(); if (t) return t; } return null; };
  function ziehe(seed, versuch) { const z = Kern.zufall(seed); for (let i = 0; i < 60000; i++) { const s = versuch(z); if (s) return { seed, ...s }; } throw new Error('Kein Zahlensatz: ' + seed); }
  return { r, kurz, mit, kl, summe, ein, einq, lin, quad, scheitel, gl, rund, wurzeln, pq, frage, wertText, rueckmeldung, stufe, stufeGanz, mitte, weit, tabelle, mische, teil, ziehe };
})();
