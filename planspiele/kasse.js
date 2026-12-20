/* Gemeinsamer Baustein aller Planspiele: Kasse, Stand je Kapitel, Aufstieg (planspiele/README.md, „Kasse und Aufstieg“).
   Jedes Spiel bindet die Datei mit <script src="../kasse.js"></script> ein und nutzt:
     Kasse.anzeige(label, wert, attr)  Kassenanzeige der Kopfzeile, in allen Planspielen gleich
     Kasse.melde(lauf)                 ein abgeschlossenes Kapitel festhalten
     Kasse.uebersicht(spiel, folge)    je Kapitel: offen, gemeistert, Marke und Hinweis für die Kapitelkarte
     Kasse.fortschritt(spiel, folge)   „3 von 12 Kapiteln gemeistert“
     Kasse.laeufe(), Kasse.stand(spiel), Kasse.anteil(lauf), Kasse.frei
   Ein Lauf ist { spiel, stufe, kapitel, betrag, best, einheit, gemeistert }; v und zeit kommen hier dazu.
   Der Stand liegt im Browser (localStorage); später tritt an die Stelle von lesen/schreiben das Konto. */
window.Kasse = (function () {
  const KEY = 'planspiele-kasse', KEY_FREI = 'planspiele-frei', V = 1;
  let speicher = null, fluechtig = [];   /* ohne Browser-Speicher gilt der Stand bis zum Neuladen */
  try { speicher = window.localStorage; speicher.getItem(KEY); } catch (e) { speicher = null; }

  function laeufe() {
    if (!speicher) return fluechtig;
    try { const d = JSON.parse(speicher.getItem(KEY)); return d && d.v === V && Array.isArray(d.laeufe) ? d.laeufe : []; } catch (e) { return []; }
  }
  const r2 = x => Math.round(x * 100) / 100;
  function melde(l) {
    const zeile = { spiel: l.spiel, stufe: l.stufe, kapitel: l.kapitel, betrag: r2(l.betrag), best: r2(l.best), einheit: l.einheit,
      gemeistert: l.gemeistert == null ? null : !!l.gemeistert, zeit: new Date().toISOString() };
    const alle = laeufe().concat([zeile]);
    if (speicher) try { speicher.setItem(KEY, JSON.stringify({ v: V, laeufe: alle })); return zeile; } catch (e) { speicher = null; }
    fluechtig = alle;
    return zeile;
  }
  /* Anteil am Bestmöglichen, 0 bis 1: die Größe, in der Spiele mit verschiedenen Währungen vergleichbar sind */
  const anteil = l => l.best > 0 ? Math.max(0, Math.min(1, l.betrag / l.best)) : 0;
  const kennung = l => l.stufe + '/' + l.kapitel;
  /* Stand eines Spiels je Kapitel („stufe/nr“): Zahl der Läufe, bestes (nach Anteil) und letztes Ergebnis; gemeistert bleibt gemeistert */
  function stand(spiel) {
    const s = {};
    laeufe().filter(l => l.spiel === spiel).forEach(l => {
      const e = s[kennung(l)] || (s[kennung(l)] = { n: 0, gemeistert: false, bestes: l, letztes: l });
      e.n++; e.letztes = l; if (l.gemeistert) e.gemeistert = true; if (anteil(l) > anteil(e.bestes)) e.bestes = l;
    });
    return s;
  }

  /* Schalter zum Prüfen und für den Unterricht: ?frei öffnet alle Kapitel und bleibt in diesem Browser gemerkt, ?frei=0 nimmt es zurück */
  const m = /[?&]frei(?:=(\w+))?(?:&|$)/.exec(location.search);
  if (m && speicher) try { if (m[1] === '0') speicher.removeItem(KEY_FREI); else speicher.setItem(KEY_FREI, '1'); } catch (e) { /* dann gilt der Schalter nur für diesen Aufruf */ }
  let frei = m ? m[1] !== '0' : false;
  if (!m && speicher) try { frei = !!speicher.getItem(KEY_FREI); } catch (e) { frei = false; }

  const SCHLOSS = '<svg viewBox="0 0 12 14" width="10" height="12" aria-hidden="true"><path d="M3.5 6V4a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="1.5" y="6" width="9" height="7" rx="1.5" fill="currentColor"/></svg>';
  const HAKEN = '<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2 6.5l2.8 2.8L10 3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const prozent = a => Math.round(a * 100) + '\u00a0%';
  /* folge: alle Kapitel des Spiels in Spielreihenfolge als { stufe, kapitel, title }.
     Offen ist das erste Kapitel und jedes, dessen Vorgänger gemeistert ist; mit ?frei alle. */
  function uebersicht(spiel, folge) {
    const s = stand(spiel);
    return folge.map((k, i) => {
      const e = s[kennung(k)] || null, vor = i > 0 ? folge[i - 1] : null;
      const offen = frei || !vor || !!(s[kennung(vor)] && s[kennung(vor)].gemeistert);
      const marke = e && e.gemeistert ? `<span class="ps-marke ok">${HAKEN}gemeistert</span>`
        : !offen ? `<span class="ps-marke zu">${SCHLOSS}gesperrt</span>`
        : e ? `<span class="ps-marke teil">bisher ${prozent(anteil(e.bestes))}</span>` : '';
      return { offen, gemeistert: !!(e && e.gemeistert), eintrag: e, marke, attr: offen ? '' : ' disabled',
        hinweis: offen ? '' : `<span class="ps-hinweis">Öffnet sich, sobald du „${vor.title}“ gemeistert hast.</span>` };
    });
  }
  function fortschritt(spiel, folge) {
    const u = uebersicht(spiel, folge), n = u.filter(x => x.gemeistert).length;
    return `<span class="ps-fortschritt">${n} von ${folge.length} Kapiteln gemeistert${frei ? ' · alle Kapitel freigeschaltet' : ''}</span>`;
  }

  /* Kassenanzeige rechts oben, in allen Planspielen gleich. attr: zusätzliche Attribute am Betrag (z. B. zum Hochzählen). */
  const anzeige = (label, wert, attr = '') => `<span class="ps-kasse">${label}<b${attr ? ' ' + attr : ''}>${wert}</b></span>`;

  const css = document.createElement('style');
  css.textContent = `
  .ps-kasse { display: inline-flex; align-items: baseline; gap: 9px; padding: 7px 14px; border-radius: 10px; background: rgba(0,0,0,.55); border: 1px solid rgba(255,255,255,.18); color: #a8b0bd; font: 600 11px/1 system-ui, "Segoe UI", sans-serif; text-transform: uppercase; letter-spacing: .1em; white-space: nowrap; }
  .ps-kasse b { font: 700 19px/1 "Cascadia Mono", Consolas, ui-monospace, monospace; color: #ffd24a; text-shadow: 0 0 12px rgba(255,210,74,.5); font-variant-numeric: tabular-nums; letter-spacing: 0; text-transform: none; }
  .ps-marke { display: inline-flex; align-items: center; gap: 5px; margin-left: 10px; padding: 3px 8px; border-radius: 999px; border: 1px solid currentColor; font: 700 10.5px/1 system-ui, "Segoe UI", sans-serif; text-transform: uppercase; letter-spacing: .08em; vertical-align: middle; }
  .ps-marke.ok { color: #5fe39a; } .ps-marke.teil { color: #ffd24a; } .ps-marke.zu { color: #a8b0bd; }
  .ps-hinweis { display: block; margin-top: 8px; font: 600 13px/1.35 system-ui, "Segoe UI", sans-serif; color: #a8b0bd; letter-spacing: 0; text-transform: none; }
  .ps-fortschritt { font: 600 13px/1.3 system-ui, "Segoe UI", sans-serif; color: #a8b0bd; }
  button:disabled:has(.ps-marke.zu) { cursor: not-allowed; filter: saturate(.35) brightness(.8); transform: none !important; box-shadow: none !important; }`;
  document.head.appendChild(css);

  return { melde, laeufe, stand, anteil, uebersicht, fortschritt, anzeige, frei };
})();
