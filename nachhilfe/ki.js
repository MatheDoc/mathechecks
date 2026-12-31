// Freier Text in der Nachhilfe: schickt ihn an die Edge Function nachhilfe-erklaeren, die ihn
// genau einer Regel zuordnet und Mikas Antwort formuliert. Gerechnet wird dort nichts.
import { getSupabaseClient, getSupabaseRuntimeConfig } from "/assets/js/platform/supabase-client.js?v=20261221-blatt";
import { resolveAiEvaluationAccess } from "/assets/js/modules/ui/ai-eval-gate.js?v=20261227-umbau";

const ZEITLIMIT = 20000;
export const UNKLAR = "unklar";

// "ok" | "anonymous" | "limited"
export const zugang = async () => (await resolveAiEvaluationAccess("nachhilfe_erklaeren")).state;

// HTML und Formelzeichen der Aufgabentexte für die KI entfernen
export const schlicht = (html) => html.replace(/<\/?[a-z][^>]*>/gi, " ").replace(/\$/g, "").replace(/\s+/g, " ").trim();

const maskiere = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Text von Lernenden oder der KI: nie als HTML und nie als Formel deuten
export const alsText = (text) => `<span class="mathjax_ignore">${maskiere(text)}</span>`;

// Ergebnis: { option, antwort } oder { fehler: "limit" | "konto" | "ausfall" }
export async function ordneZu(anfrage) {
  const abbruch = new AbortController();
  const uhr = setTimeout(() => abbruch.abort(), ZEITLIMIT);
  try {
    const { url, anonKey } = getSupabaseRuntimeConfig();
    const supabase = await getSupabaseClient();
    const token = (await supabase?.auth.getSession())?.data?.session?.access_token;
    if (!token) return { fehler: "konto" };
    const antwort = await fetch(`${url.replace(/\/+$/, "")}/functions/v1/nachhilfe-erklaeren`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, apikey: anonKey, "Content-Type": "application/json" },
      body: JSON.stringify(anfrage),
      signal: abbruch.signal,
    });
    const daten = await antwort.json();
    if (antwort.ok && (daten.option === UNKLAR || anfrage.optionen.some((o) => o.id === daten.option))) return daten;
    if (daten.error === "daily-limit") return { fehler: "limit" };
    return { fehler: antwort.status === 401 ? "konto" : "ausfall" };
  } catch {
    return { fehler: "ausfall" };
  } finally {
    clearTimeout(uhr);
  }
}
