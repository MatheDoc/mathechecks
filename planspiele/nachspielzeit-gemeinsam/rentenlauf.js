'use strict';
/* Die zwei Läufe der Rentenrechnung, für „Solange es läuft“ und „Rente mit 34“. Braucht kapitel.js, lauf.js und renten.js. */
const RentenLauf = (() => {
  const { eur } = Kern, { set, anteil } = Kapitel, F = Kapitel.farben(), { text, strecke, legende } = NachLauf, d0 = x => eur(Math.round(x), 0), EIGEN = 'rgba(178,222,226,.72)';
  /* Ansparen: Jede Zahlung ist eine eigene Säule und wächst für sich weiter, rechts liegen alle zusammen auf dem Konto. r: Zahlung im Jahr, linie: Ziel oder Zusage */
  function ansparen(e, { q, r, n, vor, linie, linienText, hoehe = 228, bericht, titel, warten }) {
    const erste = vor ? 0 : 1, oben = r * q ** (n - erste), voll = r * Renten.endwert(q, n, vor), max = Math.max(voll, linie), gut = e.stufe === 'gut', deckel = 1.7 * Math.min(voll, linie), topf = Math.min(max, deckel) * 1.04;
    return { zaehler: ['Jahr', 'Eingezahlt', 'Zinsen', 'Auf dem Konto'], warten, hoehe, dauer: 7, titel, bericht, male(u, x, W, H) {
      const t = n * anteil(u, .03, .9), aus = u >= 1, l = 8, re = W - 330, un = H - 26, h = un - 30, w = (re - l) / (n + 1), j = Math.floor(t + 1e-9);
      x.clearRect(0, 0, W, H); text(x, 'Jede Zahlung wächst für sich', l, 15, F.dim, '600 14px system-ui'); strecke(x, l, un, re, un, 'rgba(220,238,240,.45)', 1.5);
      let ein = 0, stand = 0;
      for (let i = 0; i <= n; i++) {
        const X = l + i * w + w * .14, b = w * .72, gibt = i >= erste && i < erste + n; text(x, i ? String(i) : 'heute', X + b / 2, H - 8, i <= t ? F.text : F.dim, `${i <= t ? 600 : 400} 13px system-ui`, 'center'); if (!gibt) continue;
        if (i > t + 1e-9) { x.fillStyle = 'rgba(220,238,240,.09)'; x.fillRect(X, un - 4, b, 4); continue; }
        /* Zinsen kommen am Jahresende, gezeichnet wird dazwischen stetig */
        const v = r * q ** (t - i), a = h * .96 * r / oben, z = h * .96 * (v - r) / oben; ein += r; stand += v; x.fillStyle = EIGEN; x.fillRect(X, un - a, b, a); x.fillStyle = F.akzent; x.fillRect(X, un - a - z, b, z);
      }
      /* Konto rechts */
      const X = W - 292, b = 92, Y = v => Math.min(1.02, v / topf) * h, f = aus ? gut ? F.gain : F.loss : F.text; strecke(x, X - 14, un, X + b + 14, un, 'rgba(220,238,240,.45)', 1.5); x.fillStyle = EIGEN; x.fillRect(X, un - Y(ein), b, Y(ein)); x.fillStyle = F.akzent; x.fillRect(X, un - Y(stand), b, Math.max(0, Y(stand) - Y(ein)));
      const y = un - Y(linie); strecke(x, X - 14, y, X + b + 14, y, f, 2.5, [9, 6]); text(x, 'Konto', X + b / 2, H - 8, F.text, '600 13px system-ui', 'center'); text(x, linienText, X + b + 22, Math.max(28, y + 5), f, '600 14px system-ui'); text(x, d0(linie), X + b + 22, Math.max(28, y + 5) + 19, f, '600 14px system-ui');
      legende(x, X + b + 22, un - 26, [[F.akzent, 'Zinsen'], [EIGEN, 'eingezahlt']]);
      const gj = r * Renten.endwert(q, j, vor) + (vor && j < n ? r : 0), ej = r * Math.min(n, vor ? j + 1 : j); set('z1', `${j} von ${n}`); set('z2', d0(aus ? n * r : ej)); set('z3', d0(aus ? voll - n * r : gj - ej)); set('z4', d0(aus ? voll : gj), aus ? gut ? 'gain' : 'loss' : '');
    } };
  }

  /* Auszahlen: Das Konto gibt Jahr für Jahr r her, bis es leer ist, rechts wächst, was ausgezahlt wurde. alter: Alter zu Beginn, 0 zählt nur Jahre. e.konto kommt aus Renten.konto.
     sagt: Gefragt ist, wann das Konto leer ist, das ist die Antwort; e.zeit ist die Lösung, und leer zu sein gehört dann zum Plan */
  function auszahlen(e, { q, G, r, n, vor, alter, sagt, hoehe = 212, bericht, titel, warten, zahl2 }) {
    const k = e.konto, i = q - 1, gut = e.stufe === 'gut', max = Math.max(...k.stand, G), frei = sagt != null, ziel = frei ? k.aus[n] : n * r, topf = Math.max(ziel, G) * 1.04;
    return { zaehler: [alter ? 'Alter' : 'Jahr', zahl2, 'Zinsen bisher', 'Auf dem Konto'], warten, hoehe, dauer: 7, titel, bericht, male(u, x, W, H) {
      const t = n * anteil(u, .03, .9), aus = u >= 1, l = 8, re = W - 330, un = H - 26, h = un - 30, w = (re - l) / (n + 1), j = Math.min(n, Math.floor(t + 1e-9)), jede = n > 14 ? 5 : 1, f = aus ? gut ? F.gain : frei ? F.text : F.loss : F.text;
      x.clearRect(0, 0, W, H); text(x, 'Auf dem Konto', l, 15, F.dim, '600 14px system-ui'); strecke(x, l, un, re, un, 'rgba(220,238,240,.45)', 1.5);
      for (let a = 0; a <= n; a++) {
        const X = l + a * w + w * .12, b = w * .76; if (a === n || (a % jede === 0 && (jede === 1 || n - a > 2))) text(x, a ? String(alter ? alter + a : a) : alter ? String(alter) : 'heute', X + b / 2, H - 8, a <= t ? F.text : F.dim, `${a <= t ? 600 : 400} 13px system-ui`, 'center');
        if (a > j) { x.fillStyle = 'rgba(220,238,240,.09)'; x.fillRect(X, un - 4, b, 4); continue; }
        const S = k.stand[a], Y = h * .96 * S / max; if (S > 1) { x.fillStyle = a === j && !aus ? F.akzent : EIGEN; x.fillRect(X, un - Math.max(2, Y), b, Math.max(2, Y)); } else if (!frei && k.leer != null && a >= k.leer) { x.fillStyle = F.loss; x.fillRect(X, un - 6, b, 6); }
      }
      /* wo das Geld ausgeht */
      if (frei) {
        const wo = v => l + (Math.min(v, n) + .5) * w, marke = (v, T, y, farbe, dick) => { const X = wo(v), r2 = X > re - 150; strecke(x, X, y - 12, X, un, farbe, dick, [6, 5]); text(x, T, X + (r2 ? -8 : 8), y, farbe, '700 15px system-ui', r2 ? 'right' : 'left'); };
        if (!(aus && gut)) marke(sagt, 'deine Antwort', 34, aus ? F.loss : F.text, 2); if (aus || t >= e.zeit) marke(e.zeit, `leer mit ${Math.floor(alter + e.zeit)}`, 58, gut ? F.gain : F.text, 2);
      } else if (k.leer != null && j >= k.leer) { const X = l + k.leer * w; strecke(x, X, 34, X, un, F.loss, 2, [6, 5]); const T = alter ? `leer mit ${Math.floor(alter + e.zeit)}` : 'leer', re2 = X > re - 110; text(x, T, X + (re2 ? -8 : 8), 46, F.loss, '700 15px system-ui', re2 ? 'right' : 'left'); }
      if (aus && !frei && k.leer == null) text(x, k.rest ? `Rest ${d0(k.rest)}` : 'am Ende genau leer', re, 46, k.rest ? f : F.gain, '700 15px system-ui', 'right');
      /* rechts: ausgezahlt, unten das eingesetzte Geld, darüber die Zinsen */
      const X = W - 292, b = 92, a = k.aus[j], z = Math.max(0, a + k.stand[j] - G), g = Math.min(a, G), Y = v => h * v / topf; strecke(x, X - 14, un, X + b + 14, un, 'rgba(220,238,240,.45)', 1.5); x.fillStyle = EIGEN; x.fillRect(X, un - Y(g), b, Y(g)); x.fillStyle = F.akzent; x.fillRect(X, un - Y(a), b, Y(a - g));
      const y = un - Y(ziel); strecke(x, X - 14, y, X + b + 14, y, f, 2.5, [9, 6]); text(x, 'ausgezahlt', X + b / 2, H - 8, F.text, '600 13px system-ui', 'center'); text(x, frei ? 'insgesamt' : alter ? 'geplant' : 'laut Vertrag', X + b + 22, Math.max(28, y + 5), f, '600 14px system-ui'); text(x, d0(ziel), X + b + 22, Math.max(28, y + 5) + 19, f, '600 14px system-ui');
      legende(x, X + b + 22, un - 26, [[F.akzent, 'aus Zinsen'], [EIGEN, alter ? 'Erspartes' : 'Ablösung']]);
      set('z1', alter ? `${alter + j} von ${alter + n}` : `${j} von ${n}`); set('z2', d0(a)); set('z3', d0(z)); set('z4', d0(k.stand[j] < 1 || (aus && !k.rest) ? 0 : k.stand[j]), !frei && k.leer != null && j >= k.leer ? 'loss' : aus ? gut ? 'gain' : frei ? '' : 'loss' : '');
    } };
  }
  return { ansparen, auszahlen };
})();
