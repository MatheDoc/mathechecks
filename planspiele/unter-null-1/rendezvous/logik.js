'use strict';
/* Das Rendezvous, Spiellogik ohne Oberfläche (README.md). Braucht kern.js, fn.js und crew.js. Höhen in m zum Meeresspiegel, t in Minuten.
   Kapsel k(t) = −v·t + h, startet am Kran. Drohne d(t) = md·t + bd kommt entgegen, Treffen (tt | ht). U-Boot u(t) = sg·mu·t + bu aus zwei Ortungen; in der Höhe −D soll angedockt werden: U-Boot dort nach tu, Kapsel braucht tk, Start nach tu − tk.
   Danach neue Uhr: U-Boot in Höhe hu fährt mit s in die andere Richtung (dir), nach tm Minuten erreicht es die Grenze −G. Die Kapsel in Höhe hk ist gap Meter dahinter und braucht mindestens vm. */
const Rendezvous = (() => {
  const { NB, GROSS, tz } = Kern, { r, kurz, mit, kl, lin, ein, rund, frage, stufe, stufeGanz, mitte, weit, tabelle, mische } = Fn;
  const FAELLE = { fahrt: ['steigt', 'sinkt'] };
  const ZAHLEN = {
    boje: { v: [4, 5, 6, 8, 10], mu: [.5, 1, 1.5, 2, 2.5], D: [45, 90, 1], st: .5 }, glocke: { v: [20, 24, 25, 30], mu: [3, 4, 5, 6, 7, 8], D: [350, 560, 1], st: 1 }, lot: { v: [120, 125, 150, 160], mu: [20, 25, 30, 35, 40], D: [2000, 3200, 10], st: 5 },
  };
  const met = x => mit(x, 'm'), min = x => mit(x, 'min'), mmin = x => mit(x, 'm/min');
  /* Funksprüche und ihre Graphen: Höhe am Anfang, nach 20 Minuten */
  const SPRUECHE = [
    ['Wir sinken. Angefangen haben wir in 100 m Tiefe.', -100, -300], ['Wir sind eben an der Oberfläche losgesunken.', 0, -300], ['Wir steigen und sind in 20 Minuten oben.', -300, 0],
    ['Wir steigen, sind aber nach 20 Minuten noch in 150 m Tiefe.', -350, -150], ['Wir halten unsere Tiefe.', -200, -200], ['Wir hängen am Kran und tauchen nach 5 Minuten ein.', 80, -240],
  ].map(([t, a, b]) => ({ t: t.replace(/(\d) m /g, `$1${NB}m `), a, b }));
  function partie(key, seed, wunsch, letzte) {
    const f = Kern.fall(FAELLE, seed, wunsch, letzte), Z = ZAHLEN[key], kapsel = Crew.KAPSELN.find(b => b.key === key), { boot } = kapsel, sg = f.fahrt === 'steigt' ? 1 : -1;
    return Fn.ziehe(seed, z => {
      const v = z.einer(Z.v), h = z.aus(6, 18), tw = r(h / v); if (tw !== r(tw, 2)) return null;
      const md = z.einer(Z.mu), tt = z.aus(5, 14), ht = r(h - v * tt), bd = r(ht - md * tt), tn = z.aus(2, 4); if (-bd > Z.D[1] * 1.3) return null;
      const mu = z.einer(Z.mu), D = z.aus(...Z.D), X = r(mu * z.aus(20, 55) + z.aus(0, 3) * Z.st), tu = X / mu, bu = -(D + sg * X), tk = (h + D) / v, start = tu - tk; if (start < 5 || start > 32 || bu > -.12 * D || !weit(tu, start, .15, 2)) return null;
      const t1 = z.aus(1, 2), t2 = t1 + z.aus(2, 4), h1 = r(bu + sg * mu * t1), h2 = r(bu + sg * mu * t2); if (t2 > start - 1) return null;
      /* nach dem Ereignis: U-Boot fährt in die andere Richtung, die Kapsel hinterher */
      const dir = -sg, s = z.einer(Z.mu), hu = -(D + z.aus(1, 9) * Z.st * 2), Y = r(s * z.aus(12, 26) + z.aus(0, 4) * Z.st), tm = Y / s, G = -(hu + dir * Y), gap = r(z.aus(15, 45) / 10 * s * tm / Z.st) * Z.st, hk = r(hu - dir * Math.round(gap)), gp = Math.abs(hk - hu);
      if (G < D * .3 || hk > -.08 * D || -hk > D * 2) return null;
      const vm = (gp + Y) / tm, N = Math.ceil(vm * 10), mats = Math.ceil(gp / tm * 10); if (!mitte(vm * 10) || !weit(mats, N, .12, 3) || mats < 1.15 * s * 10) return null;
      const th = z.aus(3, 9), t6 = z.aus(6, 30), v6 = r(s + gp / t6); if (v6 !== r(v6, 1) || Math.abs(t6 - tm) < 2) return null;
      const nr = mische(z, [0, 1, 2, 3, 4, 5]).slice(0, 4), gr = nr.map(i => SPRUECHE[i]), wahl = mische(z, [1, 2, 3, 4]).slice(0, 3);
      const langsam = mische(z, [s, r(s - Z.st * z.aus(1, Math.max(1, Math.round(s / Z.st) - 1))), -r(s + Z.st * z.aus(1, 3))]).filter(x => x), schnell = [r(s + Z.st), r(s + Z.st * z.aus(2, 3)), r(s * 2 + Z.st * 2)], nie = Math.min(z.aus(1, 3), langsam.length);
      const pr = mische(z, [...langsam.slice(0, nie), ...schnell.slice(0, 4 - nie)]); if (new Set(pr).size < 4) return null;
      return { ...f, kapsel, boot, sg, v, h, tw, md, bd, tn, tt, ht, mu, D, bu, tu, tk, start, t1, t2, h1, h2, dir, s, hu, Y, tm, G, hk, gp, vm, N, mats, th, t6, v6, gr, wahl, prog: pr.map((x, i) => ({ nr: i + 1, m: r(dir * x), nie: x <= s })) };
    });
  }
  const kap = (s, t, los = 0) => t <= los ? s.h : r(s.h - s.v * (t - los)), uboot = (s, t) => r(s.bu + s.sg * s.mu * t), uboot2 = (s, t) => r(s.hu + s.dir * s.s * t);

  function fragen(s) {
    const { v, h, tw, md, bd, tn, tt, ht, gr, wahl, dir, hu, hk, gp, th, t6, v6, prog, boot } = s, hn = r(bd + md * tn), nie = prog.filter(p => p.nie).map(p => p.nr), hh = uboot2(s, th), ms = r(dir * s.s);
    return [
      frage({ id: 'eintauchen', wer: 'mats', einheit: 'min', soll: tw, bekannt: [[r(v / h), 'Meter je Minute durch Meter. Andersherum wird eine Zeit daraus'], [h, 'die Höhe am Kran']], frage: `Die Kapsel hängt am Kran, ${met(h)} über dem Wasser. Für ihre Höhe gilt $k(t)=${lin(-v, h)}$. Nach wie vielen Minuten taucht sie ein?`, tipp: 'An der Wasseroberfläche ist die Höhe 0. Gesucht ist also die Nullstelle.', weg: `$${lin(-v, h)}=0$, also $${v}t=${h}$ und $t=${tz(tw)}$`, merke: `Die Kapsel taucht nach ${min(tw)} ein` }),
      frage({ id: 'funk', wer: 'sina', wert: GROSS, felder: ['A', 'B', 'C'], soll: wahl, frage: 'Drei haben schon geantwortet, ihre Funksprüche stehen links. Welcher Graph gehört zu welchem Spruch?', hinweis: 'Trage die Nummern der Graphen ein. Einer bleibt übrig.', tipp: 'Schau zuerst, wo der Graph links beginnt: über, auf oder unter der Nulllinie? Dann, ob er steigt, fällt oder gleich bleibt.', weg: wahl.map((n, i) => `${'ABC'[i]} gehört zu Graph${NB}${n}: Er beginnt bei ${met(gr[n - 1].a)} und ist nach 20 Minuten bei ${met(gr[n - 1].b)}.`).join('<br>'), merke: `Funksprüche: ${wahl.map((n, i) => `${'ABC'[i]} ist Graph ${n}`).join(', ')}` }),
      frage({ id: 'drohne', wer: 'brandt', einheit: 'm/min', soll: md, betrag: true, bekannt: [[r(hn - bd), 'der ganze Weg zwischen den Messungen'], [r(tn / (hn - bd)), 'Zeit durch Weg statt Weg durch Zeit']], frage: `Danke, die anderen halten Abstand. Bleibt unsere kleine Tauchdrohne, die unten Fotos gemacht hat. Sie kommt genau unter der Kapsel gleichmäßig nach oben. In Minute 0 war sie bei ${met(bd)}, in Minute ${tn} bei ${met(hn)}. Wie schnell steigt sie?`, tipp: 'Wie viele Meter ist sie gestiegen, und in wie vielen Minuten?', weg: `$\\frac{${tz(hn)}-(${tz(bd)})}{${tn}-0}=${tz(md)}$`, merke: `Drohne: $d(t)=${lin(md, bd)}$` }),
      frage({ id: 'begegnung', wer: 'mats', wert: GROSS, felder: ['Minute', 'Höhe in m'], soll: [tt, ht], bekannt: [[[tt, -ht], 'die richtige Minute. Prüfe das Vorzeichen der Höhe']], frage: 'Kapsel und Drohne hängen am selben Führungsseil. Startet die Kapsel auch in Minute 0, wann und in welcher Höhe treffen sie aufeinander?', tipp: 'Am Treffpunkt sind beide Höhen gleich. Setze $k(t)=d(t)$ und bringe alle $t$ auf eine Seite.', weg: `$${lin(-v, h)}=${lin(md, bd)}$, also $${tz(r(h - bd))}=${tz(r(v + md))}t$ und $t=${tt}$. Höhe: $${ein(-v, h, tt)}=${tz(ht)}$.`, merke: `Kapsel trifft Drohne: Minute ${tt}, ${met(ht)}` }),
      /* ---------- Die Strömung reißt Kapsel und Boot auseinander ---------- */
      frage({ zwei: true, id: 'hoehe', wer: 'sina', einheit: 'm', soll: hh, bekannt: [[-hh, 'die richtige Zahl, aber das U-Boot ist unter Wasser'], [r(hu - dir * s.s * th), 'der Wert, wenn es in die andere Richtung fährt'], [r(s.s * th), 'der Weg in dieser Zeit']], frage: `Ab jetzt zählt die Uhr neu. ${boot.Die} ist bei ${met(hu)} und ${dir > 0 ? 'steigt' : 'sinkt'} mit ${mmin(s.s)}. In welcher Höhe ist sie nach ${min(th)}?`, tipp: 'Höhe am Anfang plus Steigung mal Zeit. Beim Sinken ist die Steigung negativ.', weg: `$u(t)=${lin(ms, hu)}$, also $u(${th})=${ein(ms, hu, th)}=${tz(hh)}$`, merke: `U-Boot: $u(t)=${lin(ms, hu)}$` }),
      frage({ zwei: true, id: 'nie', wer: 'brandt', wert: GROSS, antippen: true, dinge: ['Programm', 'Programme'], tol: 0, soll: nie, frage: `Die Kapsel ist bei ${met(hk)}, also ${dir > 0 ? 'unter' : 'über'} dem U-Boot, und muss hinterher. Vier Fahrprogramme sind gespeichert. Welche holen das U-Boot nie ein, egal wie lange wir warten?`, tipp: 'Vergleiche die Steigungen mit der des U-Boots. Bei gleicher Steigung sind die Geraden parallel, der Abstand bleibt gleich.', weg: prog.map(p => `Programm${NB}${p.nr}: Steigung $${tz(p.m)}$, ${p.m === ms ? 'parallel, holt nie auf' : p.nie ? p.m * dir < 0 ? 'falsche Richtung' : 'zu langsam, der Abstand wächst' : 'schneller, holt auf'}.`).join('<br>'), merke: `Nie ans Ziel ${nie.length === 1 ? 'kommt Programm' : 'kommen die Programme'} ${Kern.und(nie)}` }),
      frage({ zwei: true, id: 'abstand', wer: 'okafor', einheit: 'm', soll: gp, betrag: true, bekannt: [[Math.abs(hu + hk), 'die Summe der beiden Höhen, nicht der Unterschied'], [Math.abs(hu), 'die Tiefe des U-Boots'], [Math.abs(hk), 'die Tiefe der Kapsel']], frage: 'Hier Okafor. Die Kapsel war doch gerade noch an der Luke! Wie viele Meter liegen jetzt, in Minute 0, zwischen ihr und uns?', tipp: 'Beide Höhen stehen links. Gesucht ist der Unterschied.', weg: `$${tz(Math.max(hu, hk))}-(${tz(Math.min(hu, hk))})=${tz(gp)}$`, merke: `Abstand in Minute 0: ${met(gp)}` }),
      frage({ zwei: true, id: 'einholen', wer: 'mats', einheit: 'min', soll: t6, bekannt: [[r(gp / v6), 'die Zeit, wenn das U-Boot stehen bliebe'], [r(gp / (v6 + s.s)), 'die Zeit, wenn beide aufeinander zufahren würden']], frage: `Und wenn ich die Kapsel von Hand mit ${mmin(v6)} hinterherschicke? Nach wie vielen Minuten ist sie am U-Boot?`, tipp: 'Stelle auch für die Kapsel eine Gleichung auf und setze beide gleich.', weg: `$${lin(r(dir * v6), hk)}=${lin(ms, hu)}$, also $${tz(r(dir * (v6 - s.s)))}t=${tz(r(hu - hk))}$ und $t=${t6}$`, merke: `Mit ${mmin(v6)} dauert es ${min(t6)}` }),
    ];
  }
  const T1 = x => +x.toFixed(1);
  const E1 = {
    id: 'start', soll: s => T1(s.start), rat: s => T1(s.tu), schlecht: s => T1(s.tu), werte: (s, x) => ({ x, da: x + s.tk, diff: Math.abs(uboot(s, x + s.tk) + s.D), stufe: stufe(x, s.start, { gut: 0, gutMin: .11, ok: 0, okMin: 1 }) }), fehler: s => ({ Mats: T1(s.tu), 'Kranhöhe vergessen': T1(s.tu - s.D / s.v), 'Zeit der Kapsel statt Unterschied': T1(s.tk) }),
    bericht(s, e) {
      const { sg, mu, bu, D, h, v, tu, tk, boot } = s, spaet = e.x > s.start;
      return { kopf: e.stufe === 'gut' ? 'Klonk. Angedockt.' : e.stufe === 'brauchbar' ? 'Fast. Die Greifarme reichen gerade so.' : spaet ? 'Das U-Boot ist schon durch.' : 'Die Kapsel wartet ganz allein.',
        wahl: `Die Kapsel startet in Minute ${kurz(e.x)} und ist in Minute ${kurz(T1(e.da))} bei ${met(-D)}.${e.x === T1(tu) ? ' Das war der Vorschlag von Mats. Er hat die Zeit weggelassen, die die Kapsel für den Weg nach unten braucht.' : ''}`,
        satz: e.stufe === 'gut' ? `Genau dann kommt auch ${boot.die} dort an. Sina lässt vor Freude den Kopfhörer fallen.` : `${boot.Die} ist in dem Moment ${met(T1(e.diff))} entfernt. ${e.stufe === 'brauchbar' ? 'Mats zieht die Kapsel mit dem Kran zurecht.' : spaet ? 'Mats muss hinterher und flucht leise.' : 'Die Strömung zerrt am Seil, Mats hat alle Hände voll zu tun.'}`,
        titel: 'Wann startet die Kapsel?', spalten: ['', 'Start', 'Kapsel da', 'Abstand dann'], zeilen: tabelle([[e.x, 'deine Wahl'], [T1(s.start), 'passt'], [T1(tu), 'Mats']], x => [`Minute${NB}${kurz(x)}`, `Minute${NB}${kurz(T1(x + tk))}`, met(T1(Math.abs(uboot(s, x + tk) + D)))]),
        rechnung: `U-Boot: $${lin(r(sg * mu), bu)}=-${tz(D)}$, also $t${rund(tu, 2)}$. Kapsel: $${lin(-v, h)}=-${tz(D)}$, also $t${rund(tk, 2)}$. Start: $${tz(tu, 2)}-${tz(tk, 2)}\\approx ${tz(s.start, 1)}$.` };
    },
  };
  const E2 = {
    id: 'tempo', soll: s => s.N / 10, rat: s => s.mats / 10, schlecht: s => s.mats / 10, werte: (s, x) => ({ x, tc: x > s.s ? s.gp / (x - s.s) : Infinity, stufe: stufeGanz(Math.round(x * 10), s.N, 1) }), fehler: s => ({ Mats: s.mats / 10, 'nur so schnell wie das U-Boot': s.s, 'Tempo doppelt gezählt': Math.ceil((s.vm + s.s) * 10) / 10 }),
    bericht(s, e) {
      const { dir, hu, hk, G, Y, gp, tm, vm, N, boot } = s, soll = N / 10, zeit = e.tc <= tm + 1e-9;
      return { kopf: e.stufe === 'gut' ? 'Eingeholt, gerade rechtzeitig.' : zeit ? e.stufe === 'brauchbar' ? 'Eingeholt, mit etwas Vorsprung.' : 'Eingeholt, aber viel zu hastig.' : e.stufe === 'brauchbar' ? 'Um Haaresbreite.' : 'Zu langsam.',
        wahl: `Die Kapsel fährt mit ${mmin(e.x)}.${e.x === s.mats / 10 ? ' Das war der Vorschlag von Mats. Er ist nur bis dahin gefahren, wo das U-Boot vorhin war.' : ''}`,
        satz: zeit ? `Nach ${min(T1(e.tc))} sitzt die Kapsel auf der Luke. ${e.stufe === 'gut' ? `${boot.Die} hat da fast schon ${met(-G)} erreicht.` : e.stufe === 'brauchbar' ? 'Das Seil surrt, aber es hält.' : 'Das Seil glüht. Mats braucht jetzt ein neues und eine Pause.'}` : e.stufe === 'brauchbar' ? 'Die letzten Zentimeter überbrücken die Greifarme.' : `Als ${boot.die} die ${met(-G)} erreicht, fehlen noch ${met(T1(Math.abs(uboot2(s, tm) - (hk + dir * e.x * tm))))}. ${dir < 0 ? 'Dr. Okafor lässt den letzten Ballast fallen und bremst das Boot im letzten Moment.' : 'Die Crew muss das Boot noch einmal fluten und zurück nach unten.'}`,
        titel: 'Wie schnell muss die Kapsel sein?', spalten: ['', 'Tempo', 'Eingeholt nach', 'in Höhe'], zeilen: tabelle([[e.x, 'deine Wahl'], [soll, 'passt'], [s.mats / 10, 'Mats']], x => [mmin(x), x > s.s ? min(T1(gp / (x - s.s))) : 'nie', x > s.s && gp / (x - s.s) < 10 * tm ? met(Math.round(uboot2(s, gp / (x - s.s)))) : '–']),
        rechnung: `Zeit bis zur Grenze: $${lin(r(dir * s.s), hu)}=-${tz(G)}$, also $t${rund(tm, 2)}$. Weg der Kapsel: von $${tz(hk)}$ bis $-${tz(G)}$ sind es $${tz(r(gp + Y))}$ Meter. Tempo: $\\frac{${tz(r(gp + Y))}}{${tz(tm, 2)}}\\approx ${tz(vm, 2)}$, aufgerundet $${tz(soll)}$.` };
    },
  };
  return { LEUTE: Crew.LEUTE, FAELLE, OBJEKTE: Crew.KAPSELN, partie, fragen, rueckmeldung: Fn.rueckmeldung, kap, uboot, uboot2, met, min, mmin, E1, E2 };
})();
if (typeof module !== 'undefined') module.exports = Rendezvous;
