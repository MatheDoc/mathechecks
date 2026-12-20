/* Spielstand: Ergebnisse der Spiele (Spielhalle und Planspiele) im Browser und, mit Konto, in Supabase.
   Entscheidungen: docs/plattform/spiele.md, „Speicherung: Browser und Konto“. Tabelle format_runs, RPC record_format_runs.
   Eingebunden als gewöhnliches Skript (<script src="../../assets/js/spielstand.js">), läuft auch per Doppelklick
   (dann nur mit dem Browser-Speicher). Die Spiele kennen Supabase nicht; sie nutzen nur:
     Spielstand.melde(format, { unit, checks, result })  ein Ergebnis anhängen (abgeschlossenes Kapitel, beendete Partie)
     Spielstand.laeufe(format)                           alle Ergebnisse des Formats, älteste zuerst, sofort aus dem Browser
     Spielstand.beiAenderung(fn)                         fn läuft, wenn der Abgleich mit dem Konto den Stand geändert hat
     Spielstand.bereit(format)                           Promise: Abgleich für dieses Format ist durch
   Ein Ergebnis ist { id, format, unit, checks, result, zeit }; format z. B. 'planspiel:bude' oder 'arcade:spurt'.
   Gespeichert werden nur Ergebnisse, nie Stände: Bestwert, gemeistert und Schlösser berechnet das Spiel daraus.

   Regel für Gäste und Angemeldete:
   - Gast: Ergebnisse liegen im Browser.
   - Angemeldet: Das Konto gilt. Der Browser hält eine Kopie; noch nicht Gesendetes wird beim nächsten Laden nachgereicht.
   - Anmelden: Gast-Ergebnisse dieses Browsers gehen ins Konto über.
   - Abmelden: Die Kopie wird gelöscht (bis auf noch nicht Gesendetes, das unsichtbar auf die nächste Anmeldung wartet). */
window.Spielstand = (function () {
  const KEY = 'mathechecks.spielstand.v1';
  const MAX = 300;                       /* Ergebnisse je Format, im Browser und beim Laden aus dem Konto */
  const CLIENT = '/assets/js/platform/supabase-client.js?v=20260520-feed-loading';
  const KONFIG = '/assets/js/platform/supabase-config.json';

  let speicher = null;
  try { speicher = window.localStorage; speicher.getItem(KEY); } catch (e) { speicher = null; }
  /* zeilen: Ergebnisse mit besitzer (Nutzer-ID, bei Gästen null) und gesendet. Ohne Browser-Speicher gilt Z bis zum Neuladen. */
  let Z = { nutzer: null, authKey: '', zeilen: [] };
  const hoerer = [];

  function lies() {
    if (!speicher) return;
    try {
      const d = JSON.parse(speicher.getItem(KEY) || 'null');
      Z = d && Array.isArray(d.zeilen) ? { nutzer: d.nutzer || null, authKey: d.authKey || '', zeilen: d.zeilen } : { nutzer: null, authKey: '', zeilen: [] };
    } catch (e) { /* unlesbar: mit dem Stand im Arbeitsspeicher weiter */ }
  }
  function schreibe() {
    if (speicher) try { speicher.setItem(KEY, JSON.stringify(Z)); } catch (e) { speicher = null; }
  }
  function rufe() { hoerer.forEach(fn => { try { fn(); } catch (e) { /* ein Spiel darf den Abgleich nicht stören */ } }); }

  function neueId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    const b = new Uint8Array(16);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(b); else for (let i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256);
    b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
    const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  }

  const eigen = z => (z.besitzer || null) === Z.nutzer;
  const zeitVon = z => Date.parse(z.zeit) || 0;
  const sicht = format => Z.zeilen.filter(z => eigen(z) && z.format === format).sort((a, b) => zeitVon(a) - zeitVon(b));
  const abdruck = format => sicht(format).map(z => z.id).join();

  /* Je Besitzer und Format höchstens MAX Ergebnisse: die ältesten fallen weg */
  function kuerze(format) {
    const alle = sicht(format);
    if (alle.length <= MAX) return;
    const weg = new Set(alle.slice(0, alle.length - MAX).map(z => z.id));
    Z.zeilen = Z.zeilen.filter(z => !weg.has(z.id));
  }

  /* Nutzerwechsel im Browser nachziehen. uid null = abgemeldet. Liefert, ob sich etwas geändert hat. */
  function setzeNutzer(uid) {
    lies();
    const vorher = JSON.stringify([Z.nutzer, Z.zeilen.length, Z.zeilen.filter(z => !z.besitzer).length]);
    Z.nutzer = uid || null;
    if (uid) Z.zeilen.forEach(z => { if (!z.besitzer) { z.besitzer = uid; z.gesendet = false; } });   /* Gast-Ergebnisse übernehmen */
    Z.zeilen = Z.zeilen.filter(z => !z.besitzer || z.besitzer === uid || !z.gesendet);                /* fremde Kopien löschen */
    const neu = vorher !== JSON.stringify([Z.nutzer, Z.zeilen.length, Z.zeilen.filter(z => !z.besitzer).length]);
    if (neu) schreibe();
    return neu;
  }

  /* Schon vor dem ersten Bild: Wer sich abgemeldet hat, hinterlässt keinen sichtbaren Stand. */
  lies();
  if (Z.nutzer && Z.authKey && speicher) {
    let da = false;
    try { da = !!speicher.getItem(Z.authKey); } catch (e) { da = true; }
    if (!da) setzeNutzer(null);
  }

  /* ---------- Konto ---------- */
  let kontoP = null;
  /* Liefert { supabase, uid } (uid null = abgemeldet) oder null, wenn das Konto nicht erreichbar oder nicht eingerichtet ist. */
  function konto() {
    if (!kontoP) kontoP = (async () => {
      if (!/^https?:$/.test(location.protocol)) return null;
      try {
        if (!window.MatheChecksSupabase) {
          const r = await fetch(KONFIG);
          if (!r.ok) return null;
          window.MatheChecksSupabase = await r.json();
        }
        const cfg = window.MatheChecksSupabase;
        if (!cfg.url || !cfg.anonKey) return null;
        /* Ohne gespeicherte Anmeldung ist man Gast: dann wird die Supabase-Bibliothek gar nicht erst geladen */
        let angemeldet = true;
        if (cfg.authStorageKey && speicher) try { angemeldet = !!speicher.getItem(cfg.authStorageKey); } catch (e) { angemeldet = true; }
        const m = angemeldet ? await import(CLIENT) : null;
        const auth = m ? await m.getCurrentAuthState() : { configured: true, user: null };
        if (!auth.configured || auth.error) return null;
        const uid = auth.user ? auth.user.id : null;
        const neu = setzeNutzer(uid);
        if (Z.authKey !== (cfg.authStorageKey || '')) { Z.authKey = cfg.authStorageKey || ''; schreibe(); }
        if (neu) rufe();
        return { supabase: uid ? await m.getSupabaseClient() : null, uid };
      } catch (e) { return null; }
    })();
    return kontoP;
  }

  let sendeP = Promise.resolve();
  /* Noch nicht Gesendetes des angemeldeten Nutzers nachreichen (alle Formate), nacheinander */
  function sende() {
    sendeP = sendeP.then(async () => {
      const k = await konto();
      if (!k || !k.uid) return;
      lies();
      const offen = Z.zeilen.filter(z => z.besitzer === k.uid && !z.gesendet);
      for (let i = 0; i < offen.length; i += 100) {
        const teil = offen.slice(i, i + 100);
        try {
          const { error } = await k.supabase.rpc('record_format_runs', {
            p_runs: teil.map(z => ({ id: z.id, format_key: z.format, unit_key: z.unit || null, check_ids: z.checks || [], result: z.result || {}, finished_at: z.zeit })),
          });
          if (error) return;
        } catch (e) { return; }
        const ids = new Set(teil.map(z => z.id));
        lies();
        Z.zeilen.forEach(z => { if (ids.has(z.id)) z.gesendet = true; });
        schreibe();
      }
    });
    return sendeP;
  }

  const abgleichP = {};
  /* Einmal je Format und Seitenaufruf: Offenes senden, dann den Stand des Formats aus dem Konto holen */
  function bereit(format) {
    if (!abgleichP[format]) abgleichP[format] = (async () => {
      const k = await konto();
      if (!k || !k.uid) return;
      await sende();
      let daten = null;
      try {
        const { data, error } = await k.supabase.from('format_runs')
          .select('id, unit_key, check_ids, result, finished_at')
          .eq('format_key', format).order('finished_at', { ascending: false }).limit(MAX);
        if (error) return;
        daten = data || [];
      } catch (e) { return; }
      lies();
      if (Z.nutzer !== k.uid) return;
      const vorher = abdruck(format);
      const offen = new Set(Z.zeilen.filter(z => z.besitzer === k.uid && !z.gesendet).map(z => z.id));
      Z.zeilen = Z.zeilen.filter(z => !(z.besitzer === k.uid && z.format === format && z.gesendet))
        .concat(daten.filter(d => !offen.has(d.id)).map(d => ({ id: d.id, format, unit: d.unit_key || null, checks: d.check_ids || [], result: d.result || {}, zeit: d.finished_at, besitzer: k.uid, gesendet: true })));
      kuerze(format);
      schreibe();
      if (abdruck(format) !== vorher) rufe();
    })();
    return abgleichP[format];
  }

  /* ---------- für die Spiele ---------- */
  function laeufe(format) {
    lies();
    bereit(format);
    return sicht(format).map(z => ({ id: z.id, format: z.format, unit: z.unit || null, checks: z.checks || [], result: z.result || {}, zeit: z.zeit }));
  }

  /* e: { unit, checks, result, zeit }; zeit nur beim Übersetzen alter Stände, sonst jetzt */
  function melde(format, e) {
    lies();
    const z = { id: neueId(), format, unit: e.unit || null, checks: e.checks || [], result: e.result || {}, zeit: e.zeit || new Date().toISOString(), besitzer: Z.nutzer, gesendet: false };
    Z.zeilen.push(z);
    kuerze(format);
    schreibe();
    sende();
    return z;
  }

  const beiAenderung = fn => { hoerer.push(fn); };

  return { melde, laeufe, beiAenderung, bereit };
})();
