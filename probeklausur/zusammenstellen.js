/* Stellt eine Probeklausur zusammen (Regeln: docs/plattform/lernformate/probeklausur.md, „Zusammenstellung“).
   Pflicht geht vor Zeit, Zeit vor Kann. Gleiche Angaben ergeben dieselbe Klausur.

   Klausur.erstelle({ aufgaben, gewaehlt, pflicht, minuten, hilfsmittel, mischung, wo })  Set, Set, Zahl, 'ohne'|'mit'|'beides', Zahl, Map
     wo: Check → 'A' | 'B' (nur in diesem Teil) | 'AB' (in beiden Teilen); fehlt = egal. Zählt nur bei 'beides'.
     → { aufgaben: [Aufgabe mit teilaufgaben[].drin], punkte, minuten, bereiche: [I, II, III] in Prozent, dabei: Set }
   Klausur.mindestens({ aufgaben, pflicht, hilfsmittel }) → { minuten, fehlt: Set }   kürzeste Klausur mit allen Pflichtchecks
   Entspricht waehle und mindestpunkte in bauen.py, sucht aber schrittweise statt alle Kombinationen zu bewerten. */
(function (wurzel) {
  'use strict';
  const JE_MINUTE = 40 / 90, ANTEIL_A = 0.25, FEHLT = 12, GROSS_B = 12, AEHNLICH = 15;
  const LEICHT = 0.3, SCHWER = 0.2, MISCHUNG = 30;   // gewünschte Punktanteile der Anforderungsbereiche I und III (Abiturprüfungen: etwa 30/50/20)
  const TEILE = { ohne: 'A', mit: 'B', beides: 'AB' };

  const minutenFuer = punkte => Math.round(punkte / JE_MINUTE / 5) * 5;

  const EGAL = new Map();
  /* Ziel: was abzudecken ist. Ein Check, der in beide Teile soll, zählt als zwei Ziele */
  const zielIn = (c, teil, wo) => (wo.get(c) === 'AB' ? `${c}@${teil}` : c);
  const zieleVon = (checks, wo) => new Set([...checks].flatMap(c => (wo.get(c) === 'AB' ? [`${c}@A`, `${c}@B`] : [c])));
  const wunsch = (wo, hilfsmittel) => (hilfsmittel === 'beides' && wo ? wo : EGAL);

  const inBereich = (teilaufgaben, afb) => teilaufgaben.reduce((s, t) => s + (t.afb === afb ? t.punkte : 0), 0);

  /* Aufgabe mit den zulässigen Teilaufgaben; null, wenn keine bleibt */
  function kuerze(a, gewaehlt, wo) {
    const darf = c => gewaehlt.has(c) && (wo.get(c) || 'AB').includes(a.teil);
    const teilaufgaben = a.teilaufgaben.map(t => ({ ...t, drin: t.checks.every(darf) }));
    const drin = teilaufgaben.filter(t => t.drin);
    if (!drin.length) return null;
    if (a.fest && teilaufgaben.some(t => !t.drin && !t.optional)) return null;   // Kern ganz oder gar nicht
    const checks = [...new Set(drin.flatMap(t => t.checks))];
    return { ...a, teilaufgaben, punkte: drin.reduce((s, t) => s + t.punkte, 0), leicht: inBereich(drin, 'I'), schwer: inBereich(drin, 'III'), checks, ziele: checks.map(c => zielIn(c, a.teil, wo)) };
  }
  const kandidaten = (aufgaben, gewaehlt, hilfsmittel, wo) =>
    aufgaben.filter(a => TEILE[hilfsmittel].includes(a.teil)).map(a => kuerze(a, gewaehlt, wunsch(wo, hilfsmittel))).filter(Boolean);

  function mindestens({ aufgaben, pflicht, hilfsmittel, wo }) {
    // je Lernbereich einzeln, solange keine Aufgabe zwei verbindet: abgedeckte Ziele (Bitmuster) → wenigste Punkte
    const ks = kandidaten(aufgaben, pflicht, hilfsmittel, wo), gruppen = [];
    for (const k of ks) {
      const treffer = gruppen.filter(g => k.ziele.some(c => g.ziele.has(c)));
      const neu = { ziele: new Set(k.ziele), ks: [k] };
      for (const g of treffer) { g.ziele.forEach(c => neu.ziele.add(c)); neu.ks.push(...g.ks); gruppen.splice(gruppen.indexOf(g), 1); }
      gruppen.push(neu);
    }
    let punkte = 0;
    for (const g of gruppen) {
      const nr = new Map([...g.ziele].map((c, i) => [c, i])), beste = new Map([[0, 0]]);
      for (const k of g.ks) {
        const bits = k.ziele.reduce((s, c) => s | (1 << nr.get(c)), 0);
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

  /* Kleine Aufgaben in Teil B machen aus der Klausur eine Sammlung */
  const klein = k => (k.teil === 'B' ? 1.5 * Math.max(0, GROSS_B - k.punkte) : 0);

  /* Aufgaben mit fast gleichem Gedankengang (`aehnlich` in einer der beiden Dateien) nicht zusammen stellen */
  const aehnlich = (a, b) => !!((a.aehnlich && a.aehnlich.includes(b.id)) || (b.aehnlich && b.aehnlich.includes(a.id)));

  /* Abstand von der gewünschten Mischung der Anforderungsbereiche */
  const unausgewogen = (leicht, schwer, summe) => MISCHUNG * (Math.abs(leicht / summe - LEICHT) + Math.abs(schwer / summe - SCHWER));

  function strafe(ks, wahl, moeglich, pflicht, ziel, anteil, laune) {
    let summe = 0, inA = 0, leicht = 0, schwer = 0, nennungen = 0, s = 0;
    const da = new Set();
    ks.forEach((k, i) => {
      if (!wahl[i]) return;
      summe += k.punkte; leicht += k.leicht; schwer += k.schwer; if (k.teil === 'A') inA += k.punkte;
      nennungen += k.ziele.length; k.ziele.forEach(c => da.add(c)); s += laune[i] + klein(k);
      for (let j = 0; j < i; j++) if (wahl[j] && aehnlich(k, ks[j])) s += AEHNLICH;
    });
    if (!summe) return Infinity;
    for (const c of moeglich) if (!da.has(c)) s += pflicht.has(c) ? 10000 : FEHLT;
    s += 2 * Math.max(0, Math.abs(summe - ziel) - 1) + 20 * Math.max(0, summe - 1.1 * ziel);
    if (anteil !== null) s += 80 * Math.abs(inA / summe - anteil);
    return s + unausgewogen(leicht, schwer, summe) + 2 * (nennungen - da.size);
  }

  function suche(ks, pflicht, ziel, anteil, mischung) {
    const n = ks.length, wuerfel = zufall(mischung * 7919), moeglich = new Set(ks.flatMap(k => k.ziele));
    const laune = ks.map(() => (mischung > 1 ? 14 * wuerfel() : 0));   // andere Mischung: Vorlieben je Aufgabe
    // Stand wird schrittweise mitgerechnet (gleiche Bewertung wie strafe), sonst dauert es bei vielen Aufgaben zu lange
    const nr = new Map([...moeglich].map((c, i) => [c, i])), fehlt = [...moeglich].map(c => (pflicht.has(c) ? 10000 : FEHLT));
    const checks = ks.map(k => k.ziele.map(c => nr.get(c))), anzahl = new Array(nr.size);
    const paare = ks.map(k => ks.flatMap((l, j) => (aehnlich(k, l) ? [j] : [])));
    let w, summe, inA, leicht, schwer, doppelt, offen, vorliebe;
    function drehe(i) {
      const plus = !w[i], v = plus ? 1 : -1;
      w[i] = plus; summe += v * ks[i].punkte; leicht += v * ks[i].leicht; schwer += v * ks[i].schwer; vorliebe += v * (laune[i] + klein(ks[i]));
      if (ks[i].teil === 'A') inA += v * ks[i].punkte;
      for (const j of paare[i]) if (w[j]) vorliebe += v * AEHNLICH;
      for (const c of checks[i]) {
        if (plus) { if (anzahl[c]++) doppelt++; else offen -= fehlt[c]; } else if (--anzahl[c]) doppelt--; else offen += fehlt[c];
      }
    }
    const wert = () => (summe ? vorliebe + offen + 2 * Math.max(0, Math.abs(summe - ziel) - 1) + 20 * Math.max(0, summe - 1.1 * ziel)
      + (anteil !== null ? 80 * Math.abs(inA / summe - anteil) : 0) + unausgewogen(leicht, schwer, summe) + 2 * doppelt : Infinity);
    // Anfang: 40 % der Aufgaben, bei breiter Auswahl höchstens etwa das Dreifache der Zeit, sonst dauert das Abbauen zu lange
    const dichte = Math.min(0.4, 3 * ziel / ks.reduce((s, k) => s + k.punkte, 0));
    let beste = null, bester = Infinity;
    for (let start = 0; start < 60; start++) {
      w = ks.map(() => false); summe = inA = leicht = schwer = doppelt = vorliebe = 0; anzahl.fill(0); offen = fehlt.reduce((a, b) => a + b, 0);
      if (start) ks.forEach((_, i) => { if (wuerfel() < dichte) drehe(i); });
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

  /* Punktanteile der Anforderungsbereiche I, II, III in Prozent, zusammen 100 */
  function anteile(liste, punkte) {
    if (!punkte) return [0, 0, 0];
    const leicht = Math.round(100 * liste.reduce((s, k) => s + k.leicht, 0) / punkte), schwer = Math.round(100 * liste.reduce((s, k) => s + k.schwer, 0) / punkte);
    return [leicht, 100 - leicht - schwer, schwer];
  }
  const fasse = liste => {
    const punkte = liste.reduce((s, k) => s + k.punkte, 0);
    return { aufgaben: liste, punkte, minuten: minutenFuer(punkte), bereiche: anteile(liste, punkte), dabei: new Set(liste.flatMap(k => k.checks)), ziele: new Set(liste.flatMap(k => k.ziele)) };
  };
  /* Klausur aus festen Kennungen, in der Reihenfolge des Bestands (nach Teil und Anforderungsbereich) */
  const ausListe = ({ aufgaben, gewaehlt, hilfsmittel = 'beides', wo }, ids) =>
    fasse(kandidaten(aufgaben, gewaehlt, hilfsmittel, wo).filter(k => ids.includes(k.id)));
  const lb = c => c.slice(0, c.lastIndexOf('__'));

  /* Ähnlichste andere Aufgabe für denselben Teil; `gesehen`: war an dieser Stelle schon da */
  function ersatz({ aufgaben, gewaehlt, hilfsmittel = 'beides', wo }, liste, id, gesehen = []) {
    const alt = liste.find(k => k.id === id), rest = new Set(liste.filter(k => k.id !== id).flatMap(k => k.ziele));
    const wert = k => 6 * k.checks.filter(c => alt.checks.includes(c)).length - 3 * k.ziele.filter(c => rest.has(c)).length - Math.abs(k.punkte - alt.punkte)
      - (liste.some(l => l.id !== id && aehnlich(k, l)) ? AEHNLICH : 0);
    const auswahl = kandidaten(aufgaben, gewaehlt, hilfsmittel, wo).filter(k => k.teil === alt.teil && !liste.some(l => l.id === k.id)
      && !gesehen.includes(k.id) && Math.abs(k.punkte - alt.punkte) <= 6 && k.checks.some(c => alt.checks.some(d => lb(c) === lb(d))));
    return auswahl.sort((a, b) => wert(b) - wert(a))[0] || null;
  }
  /* Alle weiteren Aufgaben für einen Teil, zuerst die mit den meisten fehlenden Checks */
  function weitere({ aufgaben, gewaehlt, hilfsmittel = 'beides', wo }, liste, teil) {
    const da = new Set(liste.flatMap(k => k.ziele));
    const wert = k => 10 * k.ziele.filter(c => !da.has(c)).length - 3 * k.ziele.filter(c => da.has(c)).length - Math.abs(k.punkte - (teil === 'A' ? 5 : 14))
      - (liste.some(l => aehnlich(k, l)) ? AEHNLICH : 0);
    return kandidaten(aufgaben, gewaehlt, hilfsmittel, wo).filter(k => k.teil === teil && !liste.some(l => l.id === k.id)).sort((a, b) => wert(b) - wert(a));
  }

  function erstelle({ aufgaben, gewaehlt, pflicht = new Set(), minuten, hilfsmittel = 'beides', mischung = 1, nurB = new Set(), wo }) {
    wo = wunsch(wo, hilfsmittel);
    // gewünschter Anteil von Teil A, gemittelt über die Checks: 25 %, nur Teil A 100 %, nur Teil B 0 % (auch Finanzmathematik); null: nur ein Teil
    const anteilVon = c => (wo.get(c) === 'A' ? 1 : wo.get(c) === 'B' || (nurB.has(c) && !wo.has(c)) ? 0 : ANTEIL_A);
    const anteil = hilfsmittel === 'beides' ? [...gewaehlt].reduce((s, c) => s + anteilVon(c), 0) / Math.max(1, gewaehlt.size) : null;
    const muss = zieleVon(pflicht, wo);
    const ziel = minuten * JE_MINUTE, punkte = l => l.reduce((s, k) => s + k.punkte, 0);
    let liste = suche(kandidaten(aufgaben, gewaehlt, hilfsmittel, wo), muss, ziel, anteil, mischung);
    if (pflicht.size && punkte(liste) > 1.1 * ziel) {   // zu lang: Teilaufgaben zu Kann-Checks weglassen
      const knapp = suche(kandidaten(aufgaben, pflicht, hilfsmittel, wo), muss, ziel, anteil, mischung);
      if (knapp.length && punkte(knapp) < punkte(liste)) liste = knapp;
    }
    return fasse(liste);
  }

  const Klausur = { erstelle, ausListe, ersatz, weitere, mindestens, minutenFuer, zieleVon, aehnlich, _intern: { kandidaten, strafe, suche } };
  if (typeof module !== 'undefined') module.exports = Klausur; else wurzel.Klausur = Klausur;
})(typeof window !== 'undefined' ? window : globalThis);
