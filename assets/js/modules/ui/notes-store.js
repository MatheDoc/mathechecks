// Notizen je Check: dauerhafter eigener Text (Werkzeug „Notizen“, ui/tool-panel.js).
// Immer im Browser (localStorage), mit Konto zusätzlich in Supabase (Tabelle user_check_notes,
// Migration 20261130120000_user_check_notes.sql; Lesen per RLS, Schreiben über die RPC save_check_note).
// Konflikt zwischen Browser und Konto: neuere Fassung gewinnt.
// Abgrenzung zum Stift: Stift-Striche sind flüchtige Markierungen auf dem Seiteninhalt und werden
// nicht gespeichert (docs/rechner-architektur.md, Werkzeugleiste).

import { getCurrentAuthState, getSupabaseClient } from "../../platform/supabase-client.js?v=20260520-feed-loading";

const STORAGE_KEY = "mathechecks.notes.v1";
const MAX_LENGTH = 20000;

function readLocalAll() {
  try {
    const data = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

function writeLocal(checkId, note) {
  try {
    const all = readLocalAll();
    if (note) all[checkId] = note;
    else delete all[checkId];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ohne Speicher bleibt die Notiz nur bis zum Neuladen.
  }
}

async function getSignedInClient() {
  try {
    const auth = await getCurrentAuthState();
    if (!auth?.user) return null;
    const supabase = await getSupabaseClient();
    return supabase ? { supabase } : null;
  } catch {
    return null;
  }
}

const time = (value) => (value ? Date.parse(value) || 0 : 0);

// Lädt die Notiz eines Checks; gleicht Browser und Konto ab. Liefert { body, account }.
export async function loadNote(checkId) {
  const local = readLocalAll()[checkId] || null;
  const client = await getSignedInClient();
  if (!client) return { body: local?.body || "", account: false };
  let remote = null;
  try {
    const { data, error } = await client.supabase
      .from("user_check_notes")
      .select("body, updated_at")
      .eq("check_id", checkId)
      .maybeSingle();
    if (error) throw error;
    remote = data ? { body: data.body, updatedAt: data.updated_at } : null;
  } catch {
    return { body: local?.body || "", account: false };
  }
  if (remote && time(remote.updatedAt) >= time(local?.updatedAt)) {
    writeLocal(checkId, remote);
    return { body: remote.body, account: true };
  }
  // Browser-Fassung ist neuer (auch ein geleerter Stand mit Zeitstempel): ins Konto übernehmen
  if (local && (local.body || remote)) await pushRemote(client, checkId, local);
  return { body: local?.body || "", account: true };
}

async function pushRemote(client, checkId, note) {
  try {
    // Schreiben nur über die RPC (Besitzprüfung, leerer Text löscht, ältere Fassung überschreibt keine neuere)
    const { error } = await client.supabase.rpc("save_check_note", {
      p_check_id: checkId,
      p_body: note.body,
      p_updated_at: note.updatedAt,
    });
    return !error;
  } catch {
    return false;
  }
}

// Speichert sofort im Browser und, falls angemeldet, im Konto. Liefert { account, ok }.
export async function saveNote(checkId, body) {
  const text = String(body || "").slice(0, MAX_LENGTH);
  const note = { body: text, updatedAt: new Date().toISOString() };
  // Auch ein geleerter Stand wird mit Zeitstempel gemerkt, damit eine ältere Konto-Fassung nicht zurückkehrt.
  writeLocal(checkId, note);
  const client = await getSignedInClient();
  if (!client) return { account: false, ok: true };
  return { account: true, ok: await pushRemote(client, checkId, note) };
}

export const NOTE_MAX_LENGTH = MAX_LENGTH;
