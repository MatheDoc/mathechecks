'use strict';
/* Auftauchen, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, fn.js und crew.js. Höhen in m zum Meeresspiegel, t in Minuten, x waagerechte Entfernung zur Kapsel in m.
   Zwei Tauchpläne ohne Halt: A(t) = vA·t + bA (startet nach dl Minuten), B(t) = vB·t − H. Luft: vor n Minuten L1 %, jetzt L0 %, also a % je Minute. Bis R % bleiben tA Minuten, davon p Minuten Halt in Höhe −hh: Tempo mindestens vm.
   Danach der Hubschrauber: üblicher Sinkflug h(x) = m0·x + hz ab D0 (Flughöhe H0). Bei dm steht eine Bohrinsel (Spitze hm) oder beginnt eine Wolke, die bis über die Kapsel reicht (Unterkante hm); mit Abstand ab muss er durch die Höhe hc. Beginn dann in Entfernung X. */
const Auftauchen = (() => {
  const { NB, GROSS, tz } = Kern, { r, kurz, mit, lin, ein, rund, frage, stufe, stufeGanz, mitte, weit, tabelle } = Fn;
  const FAELLE = { hindernis: ['insel', 'wolke'] };
  const ZAHLEN = {
    boje: { H: [60, 120, 1], vA: [4, 5, 6, 8], vB: [2, 2.5, 3, 4], H0: [90, 150, 5], hz: [10, 15, 20] }, glocke: { H: [500, 840, 1], vA: [25, 30, 40, 50], vB: [15, 16, 20, 24], H0: [180, 300, 5], hz: [15, 20, 25, 30] }, lot: { H: [2900, 4200, 10], vA: [150, 160, 200, 250], vB: [80, 90, 100, 120], H0: [350, 600, 10], hz: [30, 40, 50] },
  };
  const met = x => mit(x, 'm'), min = x => mit(x, 'min'), mmin = x => mit(x, 'm/min'), pro = x => mit(x, '%');
  function partie(key, seed, wunsch, letzte) {
    const f = Kern.fall(FAELLE, seed, wunsch, letzte), Z = ZAHLEN[key], kapsel = Crew.KAPSELN.find(b => b.key === key), insel = f.hindernis === 'insel';
    return Fn.ziehe(seed, z => {
      const H = z.aus(...Z.H), hh = Math.round(H * z.aus(15, 40) / 100 / 10) * 10; if (!hh) return null;
      const vA = z.einer(Z.vA), vB = z.einer(Z.vB), dl = z.aus(3, 9), tt = vA * dl / (vA - vB), bA = -(H + vA * dl), ht = r(vB * tt - H), tA0 = -bA / vA; if (vA <= vB || tt !== Math.round(tt) || tt < dl + 3 || ht > -.12 * H) return null;
      const a1 = dl + z.aus(1, 3), a2 = a1 + z.aus(2, 5), hA1 = r(vA * a1 + bA), hA2 = r(vA * a2 + bA); if (hA2 > -.1 * H) return null;
      const a = z.aus(4, 12) / 10, n = z.einer([5, 10, 15, 20]), L0 = z.aus(28, 55), L1 = r(L0 + a * n), R = z.aus(8, 12), p = z.aus(6, 14), tA = (L0 - R) / a, tf = tA - p, vm = H / tf, N = Math.ceil(vm * 10), mats = Math.ceil(H / tA * 10); if (tA < 28 || tA > 65 || !mitte(vm * 10) || !weit(mats, N, .12, 3) || L1 !== Math.round(L1)) return null;
      const H0 = z.aus(...Z.H0), hz = z.einer(Z.hz), m0 = z.einer([.1, .125, .15, .2, .25]), D0 = r((H0 - hz) / m0), dm = Math.round(D0 * z.aus(15, 45) / 100 / 10) * 10, y0 = r(m0 * dm + hz), ab = z.einer([10, 15, 20]), hc = Math.round((insel ? y0 + (H0 - y0) * z.aus(15, 55) / 100 : hz + (y0 - hz) * z.aus(45, 85) / 100) / 5) * 5, hm = insel ? hc - ab : hc + ab;
      if (D0 !== Math.round(D0) || D0 % 10 || dm < 60 || y0 !== r(y0, 2) || hm < 30 || hc <= hz + 8 || hc > .85 * H0 || (insel ? hm > 200 || hc < y0 + 5 : hc > y0 - 5 || hm > .9 * H0)) return null;
      const m = (hc - hz) / dm, X = (H0 - hz) / m, M2 = dm * H0 / hc, yq = Math.round((hz + (H0 - hz) * z.aus(30, 80) / 100) / 5) * 5, xq = r((yq - hz) / m0); if (!weit(M2, X, .09) || X > 4 * D0 || xq !== Math.round(xq) || Math.abs(xq - dm) < 20) return null;
      return { ...f, kapsel, H, hh, vA, vB, dl, tt, bA, ht, tA0, a1, a2, hA1, hA2, a, n, L0, L1, R, p, tA, tf, vm, N, mats, H0, hz, m0, D0, dm, y0, ab, hc, hm, m, X, M2: Math.round(M2), yq, xq };
    });
  }
  /* Höhe der Kapsel bei Tempo v mit Halt; Höhe des Hubschraubers bei Beginn in Entfernung x0 */
  const fahrt = (s, v, t) => { const t1 = (s.H - s.hh) / v; return t <= t1 ? -s.H + v * t : t <= t1 + s.p ? -s.hh : Math.min(0, -s.hh + v * (t - t1 - s.p)); }, flug = (s, x0, x) => x >= x0 ? s.H0 : s.hz + (s.H0 - s.hz) / x0 * x;

  function fragen(s) {
    const { H, hh, vA, vB, tt, bA, ht, tA0, a1, a2, hA1, hA2, H0, hz, m0, D0, dm, y0, yq, xq, hm } = s, insel = s.hindernis === 'insel';
    return [
      frage({ id: 'weg', wer: 'okafor', einheit: 'm', soll: H - hh, bekannt: [[H, 'der Weg bis ganz nach oben'], [hh, 'der Weg vom Halt bis nach oben'], [H + hh, 'die Summe der beiden Tiefen']], frage: `Wir sind in der Kapsel, alle da! Sie ist bei ${met(-H)}. Bei ${met(-hh)} müssen wir einen Halt machen, damit sich unsere Körper an den Druck gewöhnen. Wie weit ist es bis dorthin?`, tipp: 'Gesucht ist der Unterschied zwischen den beiden Höhen.', weg: `$-${tz(hh)}-(-${tz(H)})=${tz(H - hh)}$`, merke: `Bis zum Halt sind es ${met(H - hh)}` }),
      frage({ id: 'planA', wer: 'brandt', wert: GROSS, felder: ['m =', 'b ='], soll: [vA, bA], bekannt: [[[vA, -H], 'die richtige Steigung, aber Plan A startet nicht in Minute 0'], [[bA, vA], 'die beiden Zahlen, aber vertauscht'], [[vA, hA1], 'die richtige Steigung, aber ein Tabellenwert statt des Achsenabschnitts'], [[-vA, bA], 'fast alles richtig. Prüfe, ob die Kapsel steigt oder sinkt']], frage: 'Ich habe hier zwei alte Tauchpläne, beide noch ohne Halt. Bei Plan A wird erst alles festgezurrt, dann geht es flott nach oben. Von der Fahrt habe ich zwei Werte. Welche Gleichung $A(t)=m\\cdot t+b$ gehört dazu?', tipp: 'Erst die Steigung aus den beiden Punkten. Dann einen Punkt einsetzen und $b$ ausrechnen. Es darf tiefer liegen als die Kapsel jetzt.',
        weg: `$m=\\frac{${tz(hA2)}-(${tz(hA1)})}{${a2}-${a1}}=${tz(vA)}$. Einsetzen: $${tz(hA1)}=${ein(vA, 0, a1)}+b$, also $b=${tz(bA)}$. Damit ist $A(t)=${lin(vA, bA)}$.`, merke: `Plan A: $A(t)=${lin(vA, bA)}$` }),
      frage({ id: 'oben', wer: 'mats', einheit: 'min', nk: 1, soll: tA0, bekannt: [[H / vA, 'die reine Fahrzeit ohne das Festzurren'], [H / vB, 'die Zeit von Plan B']], frage: 'Und wann wäre die Kapsel nach Plan A an der Oberfläche?', tipp: 'Oben heißt: Die Höhe ist 0.', weg: `$${lin(vA, bA)}=0$, also $${lin(vA, 0)}=${tz(-bA)}$ und $t${rund(tA0, 1)}$`, merke: `Plan A ist nach ${mit(tA0, 'min', 1)} oben` }),
      frage({ id: 'ueberholen', wer: 'brandt', wert: GROSS, felder: ['Minute', 'Höhe in m'], soll: [tt, ht], bekannt: [[[tt, -ht], 'die richtige Minute. Prüfe das Vorzeichen der Höhe']], frage: `Plan B fährt sofort los, dafür gemütlich: $B(t)=${lin(vB, -H)}$. Irgendwann holt Plan A auf. In welcher Minute und in welcher Höhe sind beide gleichauf?`, tipp: 'Setze die beiden Gleichungen gleich und bringe alle $t$ auf eine Seite.', weg: `$${lin(vA, bA)}=${lin(vB, -H)}$, also $${lin(r(vA - vB), 0)}=${tz(r(-H - bA))}$ und $t=${tt}$. Höhe: $${ein(vB, -H, tt)}=${tz(ht)}$.`, merke: `Plan A und B gleichauf: Minute ${tt}, ${met(ht)}` }),
      /* ---------- Der Hubschrauber kommt ---------- */
      frage({ zwei: true, id: 'sinkflug', wer: 'mats', wert: GROSS, felder: ['m =', 'b ='], soll: [m0, hz], bekannt: [[[hz, m0], 'die beiden Zahlen, aber vertauscht'], [[r(1 / m0), hz], 'Entfernung durch Höhe statt Höhe durch Entfernung'], [[r(H0 / D0), hz], 'fast. Am Ende ist der Hubschrauber nicht auf Höhe 0'], [[m0, H0], 'die richtige Steigung, aber die Flughöhe statt der Höhe über der Kapsel']], frage: `Der übliche Sinkflug geht so: Er beginnt ${met(D0)} vor der Kapsel in ${met(H0)} Höhe und endet ${met(hz)} über ihr. Wie lautet die Gleichung $h(x)=m\\cdot x+b$, wenn $x$ die Entfernung zur Kapsel ist?`, tipp: `Bei der Kapsel ist $x=0$. Zwei Punkte kennst du also: $(0\\,|\\,${hz})$ und $(${tz(D0)}\\,|\\,${H0})$.`, weg: `$m=\\frac{${H0}-${hz}}{${tz(D0)}-0}=${tz(m0)}$ und $b=${hz}$, also $h(x)=${lin(m0, hz, 'x')}$.`, merke: `Üblicher Sinkflug: $h(x)=${lin(m0, hz, 'x')}$` }),
      frage({ zwei: true, id: 'hindernis', wer: 'sina', einheit: 'm', soll: y0, bekannt: [[r(m0 * dm), 'die Höhe, wenn der Sinkflug auf Höhe 0 enden würde'], [r(Math.abs(y0 - hm)), 'der Abstand zum Hindernis']], frage: `${insel ? `Achtung, ${met(dm)} vor der Kapsel steht eine Bohrinsel` : `Achtung, ${met(dm)} vor der Kapsel beginnt eine Gewitterwolke`}! Wie hoch wäre der Hubschrauber dort beim üblichen Sinkflug?`, tipp: 'Setze die Entfernung für $x$ ein.', weg: `$h(${tz(dm)})=${ein(m0, hz, dm)}=${tz(y0)}$`, merke: `Üblicher Sinkflug bei ${met(dm)}: ${met(y0)} hoch` }),
      frage({ zwei: true, id: 'stelle', wer: 'mats', einheit: 'm', soll: xq, bekannt: [[r(m0 * yq + hz), 'die Höhe, wenn man die Zahl für die Entfernung einsetzt'], [r(yq / m0), 'die Entfernung, wenn der Sinkflug auf Höhe 0 enden würde'], [r(D0 - xq), 'der Weg seit Beginn des Sinkflugs']], frage: `Ab ${met(yq)} Höhe schalte ich unsere Scheinwerfer ein. Wie weit ist er beim üblichen Sinkflug dann noch weg?`, tipp: `Setze die Gleichung gleich ${yq} und forme nach $x$ um.`, weg: `$${lin(m0, hz, 'x')}=${yq}$, also $${lin(m0, 0, 'x')}=${yq - hz}$ und $x=${tz(xq)}$`, merke: `${met(yq)} hoch ist er ${met(xq)} vor der Kapsel` }),
    ];
  }
  const T1 = x => +x.toFixed(1);
  const E1 = {
    id: 'aufstieg', soll: s => s.N / 10, rat: s => s.mats / 10, schlecht: s => s.mats / 10, werte: (s, x) => { const da = s.H / x + s.p; return { x, da, rest: s.L0 - s.a * da, stufe: stufeGanz(Math.round(x * 10), s.N, 1) }; }, fehler: s => ({ Mats: s.mats / 10, 'Reserve vergessen': Math.ceil(10 * s.H / (s.L0 / s.a - s.p)) / 10, 'nur bis zum Halt': Math.ceil(10 * (s.H - s.hh) / s.tf) / 10 }),
    bericht(s, e) {
      const { H, p, a, L0, L1, n, R, tA, tf, vm, N } = s, schnell = e.x * 10 > N + .5;
      return { kopf: e.stufe === 'gut' ? 'Oben! Und noch Luft im Tank.' : schnell ? e.stufe === 'brauchbar' ? 'Oben, etwas flotter als nötig.' : 'Viel zu schnell nach oben.' : e.stufe === 'brauchbar' ? 'Oben, auf den letzten Drücker.' : e.rest < 0 ? 'Der Tank ist vor der Oberfläche leer.' : 'Die Reserve ist angebrochen.',
        wahl: `Die Kapsel steigt mit ${mmin(e.x)} und ist mit Halt nach ${min(T1(e.da))} oben.${e.x === s.mats / 10 ? ' Das war der Vorschlag von Mats. Den Halt hat er nicht mitgerechnet.' : ''}`,
        satz: schnell && e.stufe === 'daneben' ? 'Allen knacken die Ohren, und die Schiffsärztin verordnet zwei Tage Druckkammer. Langsamer wäre auch gegangen.' : e.rest < 0 ? 'Zum Glück liegen Atemmasken unter den Sitzen. Dr. Okafor verteilt sie und sagt lieber nichts.' : `Die Luke geht auf, Salzluft strömt herein. Auf der Anzeige stehen noch ${pro(T1(e.rest))}.`,
        titel: 'Wie schnell muss es gehen?', spalten: ['', 'Tempo', 'oben nach', 'Luft oben'], zeilen: tabelle([[e.x, 'deine Wahl'], [N / 10, 'passt'], [s.mats / 10, 'Mats']], x => [mmin(x), min(T1(H / x + p)), pro(T1(L0 - a * (H / x + p)))]),
        rechnung: `Verbrauch: $\\frac{${L1}-${L0}}{${n}}=${tz(a)}$ je Minute. Luft bis zur Reserve: $\\frac{${L0}-${R}}{${tz(a)}}${rund(tA, 2)}$ Minuten, ohne Halt bleiben $${tz(tf, 2)}$. Tempo: $\\frac{${tz(H)}}{${tz(tf, 2)}}\\approx ${tz(vm, 2)}$, aufgerundet $${tz(N / 10)}$.` };
    },
  };
  const E2 = {
    id: 'sinkflug', soll: s => Math.round(s.X), rat: s => s.M2, schlecht: s => s.M2, werte: (s, x) => ({ x, y: flug(s, x, s.dm), stufe: stufe(x, s.X, { gut: .01, ok: .05, gutMin: 1 }) }), fehler: s => ({ Mats: s.M2, 'üblicher Sinkflug': s.D0, 'Sicherheitsabstand vergessen': Math.round(s.dm * (s.H0 - s.hz) / (s.hm - s.hz)) }),
    bericht(s, e) {
      const { H0, hz, dm, hc, hm, m, X, ab } = s, insel = s.hindernis === 'insel', nah = insel ? e.y < hc - 1e-6 : e.y > hc + 1e-6, luft = T1(Math.abs(e.y - hm)), weg = insel ? e.y <= hm : e.y >= hm;
      return { kopf: e.stufe === 'gut' ? 'Punktlandung am Seil.' : e.stufe === 'brauchbar' ? 'Geschafft, nicht ganz nach Plan.' : weg ? 'Abgebrochen!' : nah ? 'Viel zu dicht dran.' : insel ? 'Sturzflug.' : 'Ein sehr langer Anflug.',
        wahl: `Der Sinkflug beginnt ${met(e.x)} vor der Kapsel.${e.x === s.M2 && e.stufe !== 'gut' ? ` Das war der Vorschlag von Mats. Er hat vergessen, dass der Hubschrauber am Ende noch ${met(hz)} hoch ist.` : ''}`,
        satz: weg ? `Bei ${met(dm)} wäre er ${met(T1(e.y))} hoch, also ${insel ? 'mitten im Bohrturm' : 'mitten in der Wolke'}. Die Pilotin zieht vorher ab und fliegt eine zweite Runde.` : e.stufe === 'gut' ? `${insel ? 'Über die Bohrinsel' : 'Unter der Wolke hindurch'} geht es mit ${met(luft)} Abstand. Nacheinander schwebt die Crew nach oben, Dr. Okafor winkt.` : `${insel ? 'Zur Bohrinsel' : 'Zur Wolke'} bleiben ${met(luft)} Abstand. ${nah ? 'Vereinbart war mehr, und die Pilotin wird das ansprechen.' : insel ? 'Dafür geht es so steil hinunter, dass allen der Magen hüpft.' : 'Dafür dauert es länger als nötig, und die Kapsel schaukelt.'}`,
        titel: 'Wo beginnt der Sinkflug?', spalten: ['', 'Beginn', `Höhe bei ${met(dm)}`, 'nötig'], zeilen: tabelle([[e.x, 'deine Wahl'], [Math.round(X), 'passt'], [s.M2, 'Mats']], x => [met(x), met(T1(flug(s, x, dm))), `${insel ? 'mindestens' : 'höchstens'} ${met(hc)}`]),
        rechnung: `Nötige Höhe: $${hm}${insel ? '+' : '-'}${ab}=${hc}$. Gerade durch $(0\\,|\\,${hz})$ und $(${tz(dm)}\\,|\\,${hc})$: $m=\\frac{${hc}-${hz}}{${tz(dm)}}${rund(m, 4)}$. Flughöhe: $mx+${hz}=${H0}$, also $x\\approx ${tz(Math.round(X))}$.` };
    },
  };
  return { LEUTE: Crew.LEUTE, FAELLE, OBJEKTE: Crew.KAPSELN, partie, fragen, rueckmeldung: Fn.rueckmeldung, fahrt, flug, met, min, mmin, pro, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Auftauchen;
