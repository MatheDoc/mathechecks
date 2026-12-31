import { formatAuthDisplayName, getCurrentAuthState, getSupabaseClient, getSupabaseRuntimeConfig } from "../platform/supabase-client.js?v=20261221-blatt";
import { syncXpIndicator } from "../platform/xp-indicator.js?v=20261229-zeile";

const TAB_SCOPE_SESSION_KEY = "mathechecks.tabScope.v1";
const TAB_USER_SESSION_KEY = "mathechecks.tabUser.v1";

const TAB_LAST_USED_KEY = "mathechecks.tabZuletzt.v1";
const TAB_MAX_ALTER_TAGE = 30;

// Entfernt alle Lernstände, deren Schlüssel einen Tab-Scope enthält, für den weg(scope) gilt.
function entferneTabStaende(weg) {
  for (let index = window.localStorage.length - 1; index >= 0; index -= 1) {
    const key = window.localStorage.key(index);
    const scope = /::(tab-[^:]+)(?=::|$)/.exec(key || "")?.[1];
    if (scope && weg(scope)) window.localStorage.removeItem(key);
  }
}

// Geschlossene Tabs hinterlassen ihren Lernstand im Browserspeicher. Jeder Seitenaufruf merkt sich, wann der Tab
// zuletzt benutzt wurde; Stände von Tabs, die 30 Tage nicht benutzt wurden, werden gelöscht. Tabs ohne Eintrag
// (aus der Zeit davor) bekommen die volle Frist ab jetzt.
function raeumeAlteTabStaendeAuf() {
  try {
    const jetzt = Date.now();
    const eigener = window.sessionStorage.getItem(TAB_SCOPE_SESSION_KEY);
    let zuletzt = {};
    try { zuletzt = JSON.parse(window.localStorage.getItem(TAB_LAST_USED_KEY)) || {}; } catch { /* neu anlegen */ }
    const behalten = {};
    if (eigener) behalten[eigener] = jetzt;
    entferneTabStaende((scope) => {
      if (scope === eigener) return false;
      const zeit = Number(zuletzt[scope]) || jetzt;
      if (jetzt - zeit > TAB_MAX_ALTER_TAGE * 86400000) return true;
      behalten[scope] = zeit;
      return false;
    });
    window.localStorage.setItem(TAB_LAST_USED_KEY, JSON.stringify(behalten));
  } catch {
    // Storage nicht verfügbar: nichts aufzuräumen.
  }
}
raeumeAlteTabStaendeAuf();

// Der lokale Aufgaben-/Lösungszustand ist an einen Tab-Scope gebunden. Wechselt der Nutzer
// (Login, Logout, Kontowechsel), wird der alte Scope samt Daten verworfen und ein neuer erzeugt.
function syncTabScopeWithUser(userId) {
  try {
    const currentUser = userId || "anonymous";
    const previousUser = window.sessionStorage.getItem(TAB_USER_SESSION_KEY);
    if (previousUser === currentUser) return;

    window.sessionStorage.setItem(TAB_USER_SESSION_KEY, currentUser);
    if (previousUser === null) return;

    const oldScope = window.sessionStorage.getItem(TAB_SCOPE_SESSION_KEY);
    window.sessionStorage.removeItem(TAB_SCOPE_SESSION_KEY);
    if (!oldScope) return;

    entferneTabStaende((scope) => scope === oldScope);
  } catch {
    // Storage nicht verfügbar: nichts zu bereinigen.
  }
}

function updateTopbarButton(button, state) {
  if (!button) return;

  syncXpIndicator(state?.configured ? state : null);
  const guest = Boolean(state.configured && !state.user && !state.error && document.querySelector(".anmelden"));
  document.documentElement.classList.toggle("gast", guest);

  const labelNode = button.querySelector("[data-auth-label]") || button.querySelector("span:last-child");
  const statusNode = document.querySelector("[data-auth-status]");

  if (!state.configured) {
    button.disabled = false;
    button.dataset.authState = "unconfigured";
    button.setAttribute("aria-label", "Benutzerkonto vorbereiten");
    button.title = "Supabase noch nicht konfiguriert";
    if (labelNode) labelNode.textContent = "Konto vorbereiten";
    if (statusNode) statusNode.textContent = "Auth nicht konfiguriert";
    return;
  }

  if (state.error) {
    button.disabled = false;
    button.dataset.authState = "error";
    button.setAttribute("aria-label", "Konto öffnen");
    button.title = "Anmeldedienst nicht erreichbar – evtl. blockiert das Netzwerk ihn";
    if (labelNode) labelNode.textContent = "Konto";
    if (statusNode) statusNode.textContent = "Auth-Fehler";
    return;
  }

  if (state.user) {
    const name = formatAuthDisplayName(state.user);
    button.disabled = false;
    button.dataset.authState = "authenticated";
    button.setAttribute("aria-label", "Benutzerkonto öffnen");
    button.title = `Angemeldet als ${name}`;
    if (labelNode) labelNode.textContent = name;
    if (statusNode) statusNode.textContent = "Angemeldet";
    return;
  }

  button.disabled = false;
  button.dataset.authState = "anonymous";
  button.setAttribute("aria-label", "Anmelden oder registrieren");
  button.title = "Anmelden oder registrieren";
  if (labelNode) labelNode.textContent = "Anmelden";
  if (statusNode) statusNode.textContent = "Nicht angemeldet";
}

function bindTopbarButton(button, accountPath) {
  if (!button || button.dataset.authBound === "true") return;
  button.dataset.authBound = "true";

  button.addEventListener("click", () => {
    window.location.href = accountPath;
  });
}

async function bindAuthStateListener() {
  const config = getSupabaseRuntimeConfig();
  if (!config.configured) return;

  try {
    const supabase = await getSupabaseClient();
    if (!supabase) return;

    supabase.auth.onAuthStateChange((event, session) => {
      syncTabScopeWithUser(event === "SIGNED_OUT" ? null : session?.user?.id);
      const button = document.getElementById("avatarMenuBtn");
      if (!button) return;

      if (event === "SIGNED_OUT") {
        updateTopbarButton(button, {
          configured: true,
          session: null,
          user: null,
          error: null,
        });
        return;
      }

      updateTopbarButton(button, {
        configured: true,
        session: session || null,
        user: session?.user || null,
        error: null,
      });
    });
  } catch {
    // Keep navigation usable even if auth listener setup fails.
  }
}

async function initAuthShell() {
  const button = document.getElementById("avatarMenuBtn");
  if (!button) return;

  const config = getSupabaseRuntimeConfig();
  bindTopbarButton(button, config.accountPath);

  const state = await getCurrentAuthState();
  if (!state?.error) syncTabScopeWithUser(state?.user?.id);
  updateTopbarButton(button, state);
  await bindAuthStateListener();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    initAuthShell();
  }, { once: true });
} else {
  initAuthShell();
}