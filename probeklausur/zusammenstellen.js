/* Stellt eine Probeklausur zusammen (Regeln: docs/plattform/lernformate/probeklausur.md, „Zusammenstellung“).
   Pflicht geht vor Zeit, Zeit vor Kann. Gleiche Angaben ergeben dieselbe Klausur.

   Klausur.erstelle({ aufgaben, gewaehlt, pflicht, minuten, hilfsmittel, mischung })  Set, Set, Zahl, 'ohne'|'mit'|'beides', Zahl
     → { aufgaben: [Aufgabe mit teilaufgaben[].drin], punkte, minuten, dabei: Set }
   Klausur.mindestens({ aufgaben, pflicht, hilfsmittel }) → { minuten, fehlt: Set }   kürzeste Klausur mit allen Pflichtchecks
   Entspricht waehle und mindestpunkte in bauen.py, sucht aber schrittweise statt alle Kombinationen zu bewerten. */
(function (wurzel) {
  'use strict';
  const JE_MINUTE = 40 / 90, ANTEIL_A = 0.25;
  const TEILE = { ohne: 'A', mit: 'B', beides: 'AB' };

  const minutenFuer = punkte => Math.round(punkte / JE_MINUTE / 5) * 5;

  /* Aufgabe mit den zulässigen Teilaufgaben; null, wenn keine bleibt */
  function kuerze(a, gewaehlt) {
    const teilaufgaben = a.teilaufgaben.map(t => ({ ...t, drin: t.checks.every(c => gewaehlt.has(c)) }));
    const drin = teilaufgaben.filter(t => t.drin);
    if (!drin.length) return null;
    return { ...a, teilaufgaben, punkte: drin.reduce((s, t) => s + t.punkte, 0), checks: [...new Set(drin.flatMap(t => t.checks))] };
  }
  const kandidaten = (aufgaben, gewaehlt, hilfsmittel) =>
    aufgaben.filter(a => TEILE[hilfsmittel].includes(a.teil)).map(a => kuerze(a, gewaehlt)).filter(Boolean);

  function mindestens({ aufgaben, pflicht, hilfsmittel }) {
    // je Lernbereich einzeln, solange keine Aufgabe zwei verbindet: abgedeckte Checks (Bitmuster) → wenigste Punkte
    const ks = kandidaten(aufgaben, pflicht, hilfsmittel), gruppen = [];
    for (const k of ks) {
      const treffer = gruppen.filter(g => k.checks.some(c => g.checks.has(c)));
      const neu = { checks: new Set(k.checks), ks: [k] };
      for (const g of treffer) { g.checks.forEach(c => neu.checks.add(c)); neu.ks.push(...g.ks); gruppen.splice(gruppen.indexOf(g), 1); }
      gruppen.push(neu);
    }
    let punkte = 0;
    for (const g of gruppen) {
      const nr = new Map([...g.checks].map((c, i) => [c, i])), beste = new Map([[0, 0]]);
      for (const k of g.ks) {
        const bits = k.checks.reduce((s, c) => s | (1 << nr.get(c)), 0);
        for (const [m, p] of [...beste]) {
          const n = m | bits;
          if (!(beste.get(n) <= p + k.punkte)) beste.set(n, p + k.punkte);
        }
      }
      punkte += beste.get((1 << nr.size) - 1);
    }
    const moeglich = new Set(ks.flatMap(k => k.checks));
    return { punkte, minuten: minutenFuer(punkte), fehlt: new Set([...pflicht].filter(c => !moeglich.has(c))) };
  }

  /* Kleine Zufallszahlen mit festem Startwert */
  function zufall(n) {
    return () => { n = (n + 0x6D2B79F5) | 0; let t = Math.imul(n ^ (n >>> 15), 1 | n); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  function strafe(ks, wahl, moeglich, pflicht, ziel, beides, laune) {
    let summe = 0, inA = 0, nennungen = 0, s = 0;
    const da = new Set();
    ks.forEach((k, i) => {
      if (!wahl[i]) return;
      summe += k.punkte; if (k.teil === 'A') inA += k.punkte;
      nennungen += k.checks.length; k.checks.forEach(c => da.add(c)); s += laune[i];
    });
    if (!summe) return Infinity;
    for (const c of moeglich) if (!da.has(c)) s += pflicht.has(c) ? 10000 : 25;
    s += 2 * Math.max(0, Math.abs(summe - ziel) - 1) + 20 * Math.max(0, summe - 1.1 * ziel);
    if (beides) s += 80 * Math.abs(inA / summe - ANTEIL_A);
    return s + 2 * (nennungen - da.size);
  }

  function suche(ks, pflicht, ziel, beides, mischung) {
    const n = ks.length, wuerfel = zufall(mischung * 7919), moeglich = new Set(ks.flatMap(k => k.checks));
    const laune = ks.map(() => (mischung > 1 ? 14 * wuerfel() : 0));   // andere Mischung: Vorlieben je Aufgabe
    // Stand wird schrittweise mitgerechnet (gleiche Bewertung wie strafe), sonst dauert es bei vielen Aufgaben zu lange
    const nr = new Map([...moeglich].map((c, i) => [c, i])), fehlt = [...moeglich].map(c => (pflicht.has(c) ? 10000 : 25));
    const checks = ks.map(k => k.checks.map(c => nr.get(c))), anzahl = new Array(nr.size);
    let w, summe, inA, doppelt, offen, vorliebe;
    function drehe(i) {
      const plus = !w[i], v = plus ? 1 : -1;
      w[i] = plus; summe += v * ks[i].punkte; vorliebe += v * laune[i];
      if (ks[i].teil === 'A') inA += v * ks[i].punkte;
      for (const c of checks[i]) {
        if (plus) { if (anzahl[c]++) doppelt++; else offen -= fehlt[c]; } else if (--anzahl[c]) doppelt--; else offen += fehlt[c];
      }
    }
    const wert = () => (summe ? vorliebe + offen + 2 * Math.max(0, Math.abs(summe - ziel) - 1) + 20 * Math.max(0, summe - 1.1 * ziel)
      + (beides ? 80 * Math.abs(inA / summe - ANTEIL_A) : 0) + 2 * doppelt : Infinity);
    let beste = null, bester = Infinity;
    for (let start = 0; start < 60; start++) {
      w = ks.map(() => false); summe = inA = doppelt = vorliebe = 0; anzahl.fill(0); offen = fehlt.reduce((a, b) => a + b, 0);
      if (start) ks.forEach((_, i) => { if (wuerfel() < 0.4) drehe(i); });
      let aktuell = wert();
      for (;;) {
        let schritt = null;
        const pruefe = zug => { const x = wert(); if (x < aktuell - 1e-9) { aktuell = x; schritt = zug; } };
        for (let i = 0; i < n; i++) {
          drehe(i); pruefe([i]);
          for (let j = i + 1; j < n; j++) if (w[i] === w[j]) { drehe(j); pruefe([i, j]); drehe(j); }   // i ist schon gedreht: Tausch
          drehe(i);
        }
        if (!schritt) break;
        schritt.forEach(drehe);
      }
      if (aktuell < bester - 1e-9) { bester = aktuell; beste = w.slice(); }
    }
    return beste ? ks.filter((_, i) => beste[i]) : [];
  }

  function erstelle({ aufgaben, gewaehlt, pflicht = new Set(), minuten, hilfsmittel = 'beides', mischung = 1 }) {
    const ziel = minuten * JE_MINUTE, punkte = l => l.reduce((s, k) => s + k.punkte, 0);
    let liste = suche(kandidaten(aufgaben, gewaehlt, hilfsmittel), pflicht, ziel, hilfsmittel === 'beides', mischung);
    if (pflicht.size && punkte(liste) > 1.1 * ziel) {   // zu lang: Teilaufgaben zu Kann-Checks weglassen
      const knapp = suche(kandidaten(aufgaben, pflicht, hilfsmittel), pflicht, ziel, hilfsmittel === 'beides', mischung);
      if (knapp.length && punkte(knapp) < punkte(liste)) liste = knapp;
    }
    return { aufgaben: liste, punkte: punkte(liste), minuten: minutenFuer(punkte(liste)), dabei: new Set(liste.flatMap(k => k.checks)) };
  }

  const Klausur = { erstelle, mindestens, minutenFuer, _intern: { kandidaten, strafe, suche } };
  if (typeof module !== 'undefined') module.exports = Klausur; else wurzel.Klausur = Klausur;
})(typeof window !== 'undefined' ? window : globalThis);
