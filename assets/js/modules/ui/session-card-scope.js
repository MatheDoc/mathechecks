import { getSupabaseClient, getSupabaseRuntimeConfig } from "../../platform/supabase-client.js?v=20261221-strang-e";

const CARD_SELECTOR = ".check-card";
const REFRESH_MIN_INTERVAL_MS = 30000;

let sessionSelection = null;
let observer = null;
let scanScheduled = false;
let lastLoadAt = 0;

// Auswahl aus Meine Checks: Lernbereiche der aktiven Session ohne abgewählte Checks.
// Liefert null, wenn keine Auswahl besteht (dann wird nichts markiert).
async function loadSessionSelection() {
  if (!getSupabaseRuntimeConfig().configured) return null;
  const supabase = await getSupabaseClient();
  if (!supabase) return null;

  const { data: authData } = await supabase.auth.getSession();
  if (!authData?.session?.user) return null;

  const { data: sessions, error: sessionError } = await supabase
    .from("learning_sessions")
    .select("id")
    .eq("status", "active")
    .order("started_at", { ascending: false })
    .limit(1);
  if (sessionError) throw sessionError;

  const sessionId = Array.isArray(sessions) ? sessions[0]?.id : null;
  if (!sessionId) return null;

  const [lernbereiche, ausschluesse] = await Promise.all([
    supabase.from("session_lernbereiche").select("lernbereich_slug").eq("session_id", sessionId),
    supabase.from("session_check_exclusions").select("check_id").eq("session_id", sessionId),
  ]);
  if (lernbereiche.error) throw lernbereiche.error;
  if (ausschluesse.error) throw ausschluesse.error;

  const slugs = new Set(
    (lernbereiche.data || []).map((row) => String(row?.lernbereich_slug || "").trim()).filter(Boolean),
  );
  if (!slugs.size) return null;
  const excluded = new Set(
    (ausschluesse.data || []).map((row) => String(row?.check_id || "").trim()).filter(Boolean),
  );
  return { slugs, excluded };
}

// check_id hat die Form <gebiet>__<lernbereich>__<NN>.
function isInSelection(checkId) {
  const slug = checkId.split("__")[1] || "";
  return sessionSelection.slugs.has(slug) && !sessionSelection.excluded.has(checkId);
}

function resolveCardCheckId(card) {
  return String(card.dataset.checkId || card.closest("[data-check-id]")?.dataset.checkId || "").trim();
}

function applyScope(card) {
  const checkId = resolveCardCheckId(card);
  const outside = Boolean(sessionSelection && checkId && !isInSelection(checkId));
  if (outside) {
    if (card.dataset.sessionScope !== "outside") card.dataset.sessionScope = "outside";
  } else if (card.hasAttribute("data-session-scope")) {
    card.removeAttribute("data-session-scope");
  }
}

function scanCards() {
  scanScheduled = false;
  document.querySelectorAll(CARD_SELECTOR).forEach(applyScope);
}

function scheduleScan() {
  if (scanScheduled) return;
  scanScheduled = true;
  window.requestAnimationFrame(scanCards);
}

function ensureObserver() {
  if (observer || !document.body) return;
  // Karten entstehen asynchron (Training, Skript) -> neu markieren.
  observer = new MutationObserver(scheduleScan);
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["data-check-id"],
  });
}

async function refreshSessionSelection() {
  lastLoadAt = Date.now();
  try {
    sessionSelection = await loadSessionSelection();
  } catch (error) {
    console.warn("MatheChecks: Session-Checks für Kartenmarkierung konnten nicht geladen werden.", error);
    sessionSelection = null;
  }
  if (sessionSelection) ensureObserver();
  scheduleScan();
}

export function initSessionCardScope() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  void refreshSessionSelection();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    if (Date.now() - lastLoadAt < REFRESH_MIN_INTERVAL_MS) return;
    void refreshSessionSelection();
  });
}
