/* Stoffauswahl der Spielhalle: gemeinsam für die Startseite und alle Spiele (Aufbau: spielhalle/README.md).

   Eine Stoffauswahl ist eine Liste von Checks, als Text in der URL (?stoff=…) und im Browser gespeichert:
     binomialverteilung:1-9;zufallsgroessen:1,3,5
   je Lernbereich (Slug) die Nummern der Checks, Bereiche mit Bindestrich. Die Reihenfolge der Lernbereiche
   bestimmt nur die Anordnung (Revier: Kontinente von links nach rechts), nicht die Reihenfolge der Fragen.

   Stoff.lade() holt dazu /checks.json und die Testfragen aus /test/ und liefert
     { text, lernbereiche: [{ gebiet, lernbereich, titel, url, checks: [{ id, nr, kurz, kann, fragen }] }] }
   Fragen mit "kurz": false bleiben draußen (test/README.md).

   Stoff.reihum(checks) legt fest, in welcher Reihenfolge ein Spiel die Checks dran nimmt, für alle Spiele gleich:
   gemischt über die ganze Auswahl, jeder Check einmal je Runde, dann neu gemischt (kein Check zweimal direkt
   hintereinander, auch nicht an der Rundengrenze). */
(function () {
  'use strict';
  const SCHLUESSEL = 'spielhalle-stoff';

  function zerlege(text) {
    const liste = [];
    for (const teil of String(text || '').split(';')) {
      const [lb, nrText] = teil.split(':');
      if (!lb || !nrText) continue;
      const nrs = [];
      for (const st of nrText.split(',')) {
        const [a, b] = st.split('-').map(Number);
        if (!Number.isInteger(a)) continue;
        for (let n = a; n <= (Number.isInteger(b) ? b : a); n++) if (!nrs.includes(n)) nrs.push(n);
      }
      if (nrs.length) liste.push({ lb: lb.trim(), nrs: nrs.sort((x, y) => x - y) });
    }
    return liste;
  }

  function formatiere(liste) {
    return liste.filter(e => e.nrs.length).map(({ lb, nrs }) => {
      const s = [...nrs].sort((x, y) => x - y), teile = [];
      for (let i = 0; i < s.length; i++) {
        let j = i;
        while (j + 1 < s.length && s[j + 1] === s[j] + 1) j++;
        teile.push(j > i ? `${s[i]}-${s[j]}` : String(s[i]));
        i = j;
      }
      return `${lb}:${teile.join(',')}`;
    }).join(';');
  }

  function gemerkt() { try { return localStorage.getItem(SCHLUESSEL) || ''; } catch (e) { return ''; } }
  function merke(text) { try { localStorage.setItem(SCHLUESSEL, text); } catch (e) { /* ohne Speicher geht es auch */ } }

  /* Stoff aus der URL, sonst der zuletzt gewählte. */
  function lies() { return new URLSearchParams(location.search).get('stoff') || gemerkt(); }

  function spielhalle(spiel) { return '/spielhalle/' + (spiel ? `?spiel=${spiel}` : ''); }

  /* Name des Spiels aus dem Pfad: /spielhalle/revier/ → revier */
  function spielName() { const m = location.pathname.match(/\/spielhalle\/([^/]+)\//); return m ? m[1] : ''; }

  function fehler(meldung) {
    const box = document.createElement('div');
    box.setAttribute('style', 'position:fixed;inset:0;z-index:99;display:grid;place-items:center;padding:24px;background:#111;color:#ddd;font:16px/1.5 system-ui,sans-serif;text-align:center');
    box.innerHTML = `<div><p>${meldung}</p><p><a style="color:#9db0ff" href="${spielhalle(spielName())}">Zur Spielhalle</a></p></div>`;
    document.body.appendChild(box);
  }

  /* Lädt eine JSON-Datei. Bei Netz- oder Serverfehlern bis zu zwei weitere Versuche nach kurzer Pause;
     fehlt die Datei (404), gibt es sofort null. */
  async function holeJson(url) {
    for (let versuch = 1; ; versuch++) {
      try {
        const r = await fetch(url, { cache: 'no-cache' });
        if (r.status === 404) return null;
        if (!r.ok) throw new Error(`${url}: ${r.status}`);
        return await r.json();
      } catch (e) {
        if (versuch === 3) throw e;
        await new Promise(weiter => setTimeout(weiter, 400 * versuch));
      }
    }
  }

  /* Lädt die Auswahl. Ohne Stoff geht es zur Spielhalle (das Versprechen bleibt dann offen). */
  async function lade() {
    const text = lies();
    const liste = zerlege(text);
    if (!liste.length) { location.replace(spielhalle(spielName())); return new Promise(() => {}); }
    try {
      const alle = await holeJson('/checks.json');
      if (!alle) throw new Error('/checks.json fehlt');
      const lernbereiche = [];
      for (const { lb, nrs } of liste) {
        const eintraege = alle.filter(c => c.Lernbereich === lb && nrs.includes(c.Nummer)).sort((a, b) => a.Nummer - b.Nummer);
        if (!eintraege.length) continue;
        const gebiet = eintraege[0].Gebiet;
        const checks = await Promise.all(eintraege.map(async c => {
          const test = await holeJson(`/test/${gebiet}/${lb}/${c.check_id}.json`) || {};     // Check ohne Test: fällt weg
          return { id: c.check_id, nr: c.Nummer, kurz: c.Schlagwort, kann: c['Ich kann'], fragen: (test.fragen || []).filter(f => f.kurz !== false) };
        }));
        const mitFragen = checks.filter(c => c.fragen.length);
        if (mitFragen.length) lernbereiche.push({
          gebiet, lernbereich: lb, titel: eintraege[0].LernbereichAnzeigename,
          url: `/lernbereiche/${gebiet}/${lb}/`, checks: mitFragen,
        });
      }
      if (!lernbereiche.length) { fehler('Zu dieser Auswahl gibt es keine Fragen.'); return new Promise(() => {}); }
      merke(text);
      return { text, lernbereiche };
    } catch (e) {
      fehler(location.protocol === 'file:' ? 'Die Spiele laufen nur über die Website, nicht als Datei.'
        : 'Die Fragen ließen sich nicht vollständig laden. Prüf deine Verbindung und <a style="color:#9db0ff" href="">versuch es noch einmal</a>.');
      throw e;
    }
  }

  /* Kurzbeschreibung: „Binomialverteilung (9 Checks), Zufallsgrößen (3 Checks)“ */
  function beschreibe(daten) {
    return daten.lernbereiche.map(lb => `${lb.titel} (${lb.checks.length} ${lb.checks.length === 1 ? 'Check' : 'Checks'})`).join(', ');
  }

  /* Checks reihum in zufälliger Reihenfolge: naechster() liefert den nächsten Check, nimm(n) die nächsten n. */
  function reihum(checks) {
    let runde = [], letzter = null;
    function naechster() {
      if (!runde.length) {
        runde = checks.slice();
        for (let i = runde.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [runde[i], runde[j]] = [runde[j], runde[i]]; }
        if (runde.length > 1 && runde[0] === letzter) [runde[0], runde[1]] = [runde[1], runde[0]];
      }
      return (letzter = runde.shift());
    }
    return { naechster, nimm: n => Array.from({ length: n }, naechster) };
  }

  /* Rückfrage des Browsers beim Verlassen der Seite (Link, Zurück, Tab schließen), solange laeuft() wahr ist,
     also während einer Partie; Startbild und Auswertung lassen sich ohne Rückfrage verlassen. */
  function schuetze(laeuft) {
    if (typeof addEventListener !== 'function') return;
    addEventListener('beforeunload', e => {
      if (!laeuft()) return;
      e.preventDefault();
      e.returnValue = '';
    });
  }

  const api = { zerlege, formatiere, lies, merke, gemerkt, lade, beschreibe, spielhalle, spielName, reihum, schuetze };
  globalThis.Stoff = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
