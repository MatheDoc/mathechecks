/* Gemeinsamer Baustein aller Planspiele: Punkte je Kapitel, Schlösser, Punktestand (planspiele/README.md, „Punkte und Schlösser“).
   Aufgerufen von kapitel-baustein/spiel.js, davor muss ../../assets/js/spielstand.js geladen sein:
     Kasse.punkte                      melde, stand, uebersicht, fortschritt; Punkte können negativ sein, und ein Kapitel ist abgeschlossen, sobald ein Lauf gemeldet ist
     Kasse.anzeige(label, wert, attr)  Punktestand der Kopfzeile, in allen Planspielen gleich
     Kasse.beiAenderung(fn)            fn läuft, wenn der Abgleich mit dem Konto den Stand geändert hat (Startseite neu zeichnen)
   Gespeichert wird über Spielstand (Browser, mit Konto auch Supabase), Format 'planspiel:<spiel>', Einheit = key des Kapitels. */
window.Kasse = (function () {
  const KEY_FREI = 'planspiele-frei';
  let speicher = null;
  try { speicher = window.localStorage; speicher.getItem(KEY_FREI); } catch (e) { speicher = null; }
  const format = spiel => 'planspiel:' + spiel;

  /* Schalter zum Prüfen und für den Unterricht: ?frei öffnet alle Kapitel und bleibt in diesem Browser gemerkt, ?frei=0 nimmt es zurück */
  const m = /[?&]frei(?:=(\w+))?(?:&|$)/.exec(location.search);
  if (m && speicher) try { if (m[1] === '0') speicher.removeItem(KEY_FREI); else speicher.setItem(KEY_FREI, '1'); } catch (e) { /* dann gilt der Schalter nur für diesen Aufruf */ }
  let frei = m ? m[1] !== '0' : false;
  if (!m && speicher) try { frei = !!speicher.getItem(KEY_FREI); } catch (e) { frei = false; }

  const SCHLOSS = '<svg viewBox="0 0 12 14" width="10" height="12" aria-hidden="true"><path d="M3.5 6V4a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="1.5" y="6" width="9" height="7" rx="1.5" fill="currentColor"/></svg>';
  const HAKEN = '<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2 6.5l2.8 2.8L10 3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  /* Ein Lauf ist { spiel, key, checks, punkte, max, wahl }; wahl ist die Auswahl am Kapitelanfang (Produkt, Preis …). */
  const punkte = {
    melde: l => { Spielstand.melde(format(l.spiel), { unit: l.key, checks: l.checks, result: { punkte: l.punkte, max: l.max, wahl: l.wahl } }); },
    /* je Kapitel (key): Zahl der Läufe, bestes Ergebnis mit seinem Höchstwert, bestes Ergebnis je Auswahl */
    stand(spiel) {
      const s = {};
      Spielstand.laeufe(format(spiel)).forEach(({ unit, result: r }) => {
        if (!Number.isFinite(r.punkte)) return;
        const e = s[unit] || (s[unit] = { n: 0, bestes: r.punkte, max: r.max, je: {} });
        e.n++; if (r.punkte > e.bestes) { e.bestes = r.punkte; e.max = r.max; }
        if (!(e.je[r.wahl] >= r.punkte)) e.je[r.wahl] = r.punkte;
      });
      return s;
    },
    /* Offen ist das erste Kapitel, jedes nach einem abgeschlossenen und jedes selbst schon abgeschlossene
       (kommt später ein Kapitel davor hinzu, schließt sich nichts wieder); mit ?frei alle. */
    uebersicht(spiel, folge) {
      const s = punkte.stand(spiel);
      return folge.map((k, i) => {
        const eintrag = s[k.key] || null, vor = folge[i - 1], offen = frei || !vor || !!eintrag || !!s[vor.key];
        return { offen, abgeschlossen: !!eintrag, eintrag,
          marke: eintrag ? `<span class="ps-marke ok">${HAKEN}abgeschlossen</span>` : offen ? '' : `<span class="ps-marke zu">${SCHLOSS}gesperrt</span>`,
          hinweis: offen ? '' : `<span class="ps-hinweis">Öffnet sich, sobald du „${vor.title}“ abgeschlossen hast.</span>` };
      });
    },
    fortschritt(spiel, folge) {
      if (!folge.length) return '';   // noch kein Kapitel gebaut
      const n = punkte.uebersicht(spiel, folge).filter(x => x.abgeschlossen).length;
      return `<span class="ps-fortschritt">${n} von ${folge.length} Kapiteln abgeschlossen${frei ? ' · alle Kapitel freigeschaltet' : ''}</span>`;
    },
  };

  /* Kassenanzeige rechts oben, in allen Planspielen gleich. attr: zusätzliche Attribute am Betrag (z. B. zum Hochzählen). */
  const anzeige = (label, wert, attr = '') => `<span class="ps-kasse">${label}<b${attr ? ' ' + attr : ''}>${wert}</b></span>`;

  const css = document.createElement('style');
  css.textContent = `
  .ps-kasse { display: inline-flex; align-items: baseline; gap: 9px; padding: 7px 14px; border-radius: 10px; background: rgba(0,0,0,.55); border: 1px solid rgba(255,255,255,.18); color: #a8b0bd; font: 600 11px/1 system-ui, "Segoe UI", sans-serif; text-transform: uppercase; letter-spacing: .1em; white-space: nowrap; }
  .ps-kasse b { font: 700 19px/1 "Cascadia Mono", Consolas, ui-monospace, monospace; color: #ffd24a; text-shadow: 0 0 12px rgba(255,210,74,.5); font-variant-numeric: tabular-nums; letter-spacing: 0; text-transform: none; }
  .ps-marke { display: inline-flex; align-items: center; gap: 5px; margin-left: 10px; padding: 3px 8px; border-radius: 999px; border: 1px solid currentColor; font: 700 10.5px/1 system-ui, "Segoe UI", sans-serif; text-transform: uppercase; letter-spacing: .08em; vertical-align: middle; }
  .ps-marke.ok { color: #5fe39a; } .ps-marke.zu { color: #a8b0bd; }
  .ps-hinweis { display: block; margin-top: 8px; font: 600 13px/1.35 system-ui, "Segoe UI", sans-serif; color: #a8b0bd; letter-spacing: 0; text-transform: none; }
  .ps-fortschritt { font: 600 13px/1.3 system-ui, "Segoe UI", sans-serif; color: #a8b0bd; }
  button:disabled:has(.ps-marke.zu) { cursor: not-allowed; filter: saturate(.35) brightness(.8); transform: none !important; box-shadow: none !important; }`;
  document.head.appendChild(css);

  return { punkte, anzeige, beiAenderung: Spielstand.beiAenderung };
})();
