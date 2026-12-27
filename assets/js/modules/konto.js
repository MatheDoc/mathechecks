import { buildAccountUrl, formatAuthDisplayName, getCurrentAuthState, getSupabaseClient, getSupabaseRuntimeConfig } from "../platform/supabase-client.js?v=20261221-blatt";

function setStatus(message, tone = "neutral") {
  const statusNode = document.querySelector("[data-konto-notice]");
  if (!statusNode) return;
  statusNode.hidden = !message;
  statusNode.textContent = message;
  statusNode.dataset.tone = tone;
  /* Die Meldung steht über den Karten; nach einem Formular weiter unten sonst nicht zu sehen */
  if (message) statusNode.scrollIntoView({ block: "nearest" });
}

function setText(selector, text) {
  const node = document.querySelector(selector);
  if (!node) return;
  node.textContent = text;
  node.hidden = !text;
}

function getAuthView(user, recoveryMode) {
  if (recoveryMode) return "recovery";
  return user ? "signed-in" : "signed-out";
}

const SIGNED_OUT_COPY = "Mit einem Konto speicherst du deinen Fortschritt und kannst Antworten von der KI auswerten lassen. Alle Lernbereiche kannst du auch ohne Konto nutzen.";

const signedOutTextByMode = Object.freeze({
  login: {
    title: "Anmelden",
    copy: SIGNED_OUT_COPY,
    submitLabel: "Anmelden",
  },
  register: {
    title: "Registrieren",
    copy: SIGNED_OUT_COPY,
    submitLabel: "Registrieren",
  },
});

let signedOutAuthMode = "login";

const accountViewText = {
  signedIn: {
    title: "Konto",
    passwordCopy: "Mindestens 6 Zeichen. Du bleibst dabei angemeldet.",
  },
  recovery: {
    title: "Neues Passwort setzen",
    passwordCopy: "Mindestens 6 Zeichen. Danach bist du wieder normal angemeldet.",
  },
};

const oauthProviderMeta = {
  google: {
    label: "Google",
    iconSvg: {
      viewBox: "0 0 18 18",
      paths: [
        {
          fill: "#4285F4",
          d: "M17.64 9.2045c0-.6381-.0573-1.2518-.1636-1.8409H9v3.4818h4.8436c-.2086 1.125-.8427 2.0782-1.7968 2.715l2.9086 2.2582C16.6582 14.25 17.64 11.9727 17.64 9.2045z",
        },
        {
          fill: "#34A853",
          d: "M9 18c2.43 0 4.4673-.8055 5.9564-2.1805l-2.9086-2.2582c-.8055.54-1.8359.8591-3.0478.8591-2.3441 0-4.3282-1.5832-5.0364-3.7118L.96 12.9409C2.44 15.8795 5.4818 18 9 18z",
        },
        {
          fill: "#FBBC05",
          d: "M3.9636 10.7086A5.411 5.411 0 013.6818 9c0-.5945.1023-1.1718.2818-1.7086L.96 5.0591A8.9445 8.9445 0 000 9c0 1.4432.345 2.8091.96 3.9409l3.0036-2.2323z",
        },
        {
          fill: "#EA4335",
          d: "M9 3.5795c1.3214 0 2.5077.4541 3.4405 1.3459l2.5814-2.5814C13.4636.8918 11.4264 0 9 0 5.4818 0 2.44 2.1205.96 5.0591l3.0036 2.2323C4.6718 5.1627 6.6559 3.5795 9 3.5795z",
        },
      ],
    },
  },
  apple: {
    label: "Apple",
    iconClass: "fa-brands fa-apple",
  },
};

function createOAuthIcon(provider, providerMeta) {
  if (providerMeta.iconSvg) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", providerMeta.iconSvg.viewBox);
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("konto-oauth-icon", `konto-oauth-icon--${provider}`);

    providerMeta.iconSvg.paths.forEach(({ fill, d }) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("fill", fill);
      path.setAttribute("d", d);
      svg.appendChild(path);
    });

    return svg;
  }

  const icon = document.createElement("i");
  icon.className = `${providerMeta.iconClass} konto-oauth-icon konto-oauth-icon--${provider}`;
  icon.setAttribute("aria-hidden", "true");
  return icon;
}

function getRequestedNextPath() {
  const searchParams = new URLSearchParams(window.location.search);
  const nextPath = String(searchParams.get("next") || "").trim();
  return nextPath.startsWith("/") ? nextPath : "";
}

function getAccountRedirectUrl() {
  return buildAccountUrl(getRequestedNextPath());
}

function getMeineChecksRedirectUrl() {
  return buildAccountUrl(getRequestedNextPath() || "/meine-checks/");
}

function getPostAuthRedirectUrl(fallbackPath = "") {
  const nextPath = getRequestedNextPath();
  const accountPathname = new URL(getSupabaseRuntimeConfig().accountPath, window.location.origin).pathname;
  const requestedTargetUrl = nextPath ? new URL(nextPath, window.location.origin) : null;

  if (requestedTargetUrl && requestedTargetUrl.pathname !== accountPathname) {
    return requestedTargetUrl.toString();
  }

  const normalizedFallbackPath = String(fallbackPath || "").trim();
  if (!normalizedFallbackPath) return "";

  return new URL(normalizedFallbackPath, window.location.origin).toString();
}

function redirectAfterSuccessfulAuth(options = {}) {
  const {
    fallbackPath = "",
    replace = true,
  } = options;
  const targetUrl = getPostAuthRedirectUrl(fallbackPath);
  if (!targetUrl) return false;

  if (replace) {
    window.location.replace(targetUrl);
  } else {
    window.location.assign(targetUrl);
  }
  return true;
}

function showSignupPending() {
  let seconds = 3;
  const tick = () => {
    if (seconds > 0) {
      setStatus(
        `Bestätigungs-E-Mail gesendet. Bitte prüfe dein Postfach. Dieses Fenster schließt sich in ${seconds}\u00a0Sekunde${seconds !== 1 ? "n" : ""} …`,
        "success"
      );
      seconds--;
      setTimeout(tick, 1000);
    } else {
      window.close();
      setStatus("Bestätigungs-E-Mail gesendet. Du kannst dieses Fenster schließen.", "success");
    }
  };
  tick();
}

function normalizeAuthMode(mode) {
  return mode === "register" ? "register" : "login";
}

function getSignedOutAuthMode() {
  return signedOutAuthMode;
}

function setSignedOutAuthMode(mode) {
  signedOutAuthMode = normalizeAuthMode(mode);
  renderSignedOutMode();
}

function getEditableDisplayName(user) {
  const displayName = String(user?.user_metadata?.display_name || "").trim();
  if (displayName) return displayName;

  const fullName = String(user?.user_metadata?.full_name || "").trim();
  if (fullName) return fullName;

  return "";
}

function renderProfileForm(user, recoveryMode) {
  const displayNameInput = document.querySelector("[data-konto-display-name-input]");

  if (!displayNameInput) return;

  displayNameInput.value = recoveryMode || !user ? "" : getEditableDisplayName(user);
  displayNameInput.disabled = recoveryMode || !user;
}

function hasTransientAuthParams() {
  const searchParams = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const transientKeys = [
    "type",
    "access_token",
    "refresh_token",
    "expires_at",
    "expires_in",
    "token_type",
    "provider_token",
    "provider_refresh_token",
    "code",
    "token_hash",
  ];

  return transientKeys.some((key) => searchParams.has(key) || hashParams.has(key));
}

const EMAIL_LINK_OTP_TYPES = new Set(["email", "signup", "recovery", "invite", "magiclink", "email_change"]);

// E-Mail-Links im Format {{ .RedirectTo }}#token_hash=...&type=... werden hier verifiziert,
// statt über *.supabase.co/auth/v1/verify (siehe supabase/README.md, "E-Mail-Vorlagen ohne supabase.co-Links").
function readEmailLinkToken() {
  const searchParams = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const tokenHash = searchParams.get("token_hash") || hashParams.get("token_hash") || "";
  const type = searchParams.get("type") || hashParams.get("type") || "";

  if (!tokenHash || !EMAIL_LINK_OTP_TYPES.has(type)) return null;
  return { tokenHash, type };
}

function redirectToRequestedPath() {
  return redirectAfterSuccessfulAuth();
}

function getEnabledOAuthProviders() {
  const configuredProviders = getSupabaseRuntimeConfig().oauthProviders;
  if (!Array.isArray(configuredProviders)) return [];

  return configuredProviders
    .map((provider) => String(provider || "").trim().toLowerCase())
    .filter((provider, index, providers) => provider && providers.indexOf(provider) === index)
    .filter((provider) => Boolean(oauthProviderMeta[provider]));
}

function renderOAuthProviders() {
  const container = document.querySelector("[data-konto-oauth-options]");
  if (!container) return false;

  const providers = getEnabledOAuthProviders();
  container.innerHTML = "";

  providers.forEach((provider) => {
    const providerMeta = oauthProviderMeta[provider];
    const button = document.createElement("button");
    const icon = createOAuthIcon(provider, providerMeta);
    const label = document.createElement("span");

    button.type = "button";
    button.className = "knopf";
    button.dataset.kontoOauthProvider = provider;
    label.textContent = `Mit ${providerMeta.label} fortfahren`;

    button.append(icon, label);
    container.appendChild(button);
  });

  container.hidden = providers.length === 0;
  return providers.length > 0;
}

function setOAuthVisibility() {
  const hasProviders = getEnabledOAuthProviders().length > 0;
  const oauthContainer = document.querySelector("[data-konto-oauth-options]");
  const divider = document.querySelector("[data-konto-email-divider]");

  if (oauthContainer) oauthContainer.hidden = !hasProviders;
  if (divider) divider.hidden = !hasProviders;
}

function setOAuthButtonsDisabled(disabled) {
  document.querySelectorAll("[data-konto-oauth-provider]").forEach((button) => {
    button.disabled = disabled;
  });
}

function renderSignedOutMode() {
  const authMode = getSignedOutAuthMode();
  const authModeText = signedOutTextByMode[authMode];
  const submitButton = document.querySelector("[data-konto-auth-submit]");
  const displayNameInput = document.querySelector("[data-konto-auth-display-name-input]");
  const passwordInput = document.querySelector("[data-konto-auth-password-input]");
  const forgotPasswordLink = document.querySelector("[data-konto-password-forgot]");

  document.body.dataset.kontoAuthMode = authMode;

  setText("[data-konto-title]", authModeText.title);
  setText("[data-konto-intro]", authModeText.copy);
  if (submitButton) submitButton.textContent = authModeText.submitLabel;

  document.querySelectorAll("[data-konto-auth-mode]").forEach((button) => {
    const isActive = button instanceof HTMLElement && button.dataset.kontoAuthMode === authMode;
    button.setAttribute("aria-pressed", String(isActive));
  });

  document.querySelectorAll("[data-konto-register-only]").forEach((node) => {
    node.hidden = authMode !== "register";
  });

  if (displayNameInput) {
    displayNameInput.required = false;
    displayNameInput.disabled = authMode !== "register";
    if (authMode !== "register") {
      displayNameInput.value = "";
    }
  }

  if (passwordInput) {
    passwordInput.autocomplete = authMode === "register" ? "new-password" : "current-password";
  }

  if (forgotPasswordLink) {
    forgotPasswordLink.hidden = authMode !== "login";
  }

  setOAuthVisibility();
}

function renderAuthUi(user, recoveryMode) {
  const view = getAuthView(user, recoveryMode);
  document.body.dataset.kontoView = view;

  document.querySelectorAll("[data-auth-view]").forEach((node) => {
    const allowedViews = String(node.dataset.authView || "")
      .split(/\s+/)
      .map((value) => value.trim())
      .filter(Boolean);
    node.hidden = !allowedViews.includes(view);
  });

  const passwordCopy = document.querySelector("[data-konto-password-card-copy]");
  const accountText = recoveryMode ? accountViewText.recovery : accountViewText.signedIn;

  if (passwordCopy) {
    passwordCopy.textContent = accountText.passwordCopy;
  }
  setText("[data-konto-title]", accountText.title);

  renderProfileForm(user, recoveryMode);

  document.querySelectorAll("[data-konto-normal-only]").forEach((node) => {
    node.hidden = recoveryMode;
  });

  if (!user && !recoveryMode) {
    renderSignedOutMode();
  }
}

function isPasswordRecoveryFlow() {
  const searchParams = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  return searchParams.get("type") === "recovery" || hashParams.get("type") === "recovery";
}

function cleanupAuthUrl() {
  const url = new URL(window.location.href);
  const searchParams = url.searchParams;
  const hashParams = new URLSearchParams(url.hash.replace(/^#/, ""));
  const transientKeys = [
    "type",
    "access_token",
    "refresh_token",
    "expires_at",
    "expires_in",
    "token_type",
    "provider_token",
    "provider_refresh_token",
    "code",
    "token_hash",
  ];

  let changed = false;
  transientKeys.forEach((key) => {
    if (searchParams.has(key)) {
      searchParams.delete(key);
      changed = true;
    }
    if (hashParams.has(key)) {
      hashParams.delete(key);
      changed = true;
    }
  });

  if (!changed) return;

  const nextSearch = searchParams.toString();
  const nextHash = hashParams.toString();
  const nextUrl = `${url.pathname}${nextSearch ? `?${nextSearch}` : ""}${nextHash ? `#${nextHash}` : ""}`;
  window.history.replaceState({}, document.title, nextUrl);
}

function mapEmailLinkError(error) {
  const code = String(error?.code || error?.error_code || "").trim().toLowerCase();

  if (error?.name === "AuthRetryableFetchError" || error?.status === 0) {
    return "Der Link konnte nicht geprüft werden, weil der Anmeldedienst gerade nicht erreichbar ist. Manche Schul- oder Firmennetzwerke blockieren ihn – öffne den Link über mobile Daten oder später in einem anderen Netzwerk.";
  }

  if (code === "otp_expired" || error?.status === 403) {
    return "Dieser Link ist abgelaufen oder wurde bereits verwendet. Fordere bei Bedarf einen neuen Link an.";
  }

  return mapAuthError(error, "Der Link konnte nicht bestätigt werden. Fordere bei Bedarf einen neuen Link an.");
}

function mapAuthError(error, fallbackMessage) {
  const code = String(error?.code || error?.error_code || "").trim().toLowerCase();
  const message = String(error?.message || "").trim();
  const normalized = message.toLowerCase();

  if (code === "over_email_send_rate_limit") {
    return "Gerade wurden zu viele E-Mails verschickt. Warte etwas und versuch es dann noch einmal.";
  }

  if (code === "email_address_not_authorized") {
    return "An diese E-Mail-Adresse können wir gerade keine E-Mail schicken. Versuch es später noch einmal oder nimm eine andere Adresse.";
  }

  if (code === "invalid_credentials") {
    return "Anmeldung fehlgeschlagen. Prüfe E-Mail-Adresse und Passwort.";
  }

  if (code === "email_not_confirmed") {
    return "Deine E-Mail-Adresse ist noch nicht bestätigt. Öffne den Link in der Bestätigungs-E-Mail und melde dich dann an.";
  }

  if (code === "user_already_exists" || code === "email_exists") {
    return "Für diese E-Mail-Adresse existiert bereits ein Konto. Wechsle auf Anmelden.";
  }

  if (code === "same_password") {
    return "Das neue Passwort muss sich vom bisherigen Passwort unterscheiden.";
  }

  if (code === "weak_password") {
    return "Das neue Passwort ist zu schwach. Wähle ein längeres oder robusteres Passwort.";
  }

  if (code === "pgrst202" || normalized.includes("delete_current_user_account")) {
    return "Das Konto lässt sich gerade nicht löschen. Versuch es später noch einmal.";
  }

  if (code.includes("provider") || normalized.includes("provider is not enabled") || normalized.includes("unsupported provider")) {
    return "Diese Anmeldung ist gerade nicht verfügbar. Melde dich mit E-Mail-Adresse und Passwort an.";
  }

  if (!normalized) {
    return fallbackMessage;
  }

  if (normalized.includes("email rate limit exceeded")) {
    return "Gerade wurden zu viele E-Mails verschickt. Warte etwas und versuch es dann noch einmal.";
  }

  if (normalized.includes("email address not authorized")) {
    return "An diese E-Mail-Adresse können wir gerade keine E-Mail schicken. Versuch es später noch einmal oder nimm eine andere Adresse.";
  }

  if (normalized.includes("invalid login credentials")) {
    return "Anmeldung fehlgeschlagen. Prüfe E-Mail-Adresse und Passwort.";
  }

  if (normalized.includes("email not confirmed")) {
    return "Deine E-Mail-Adresse ist noch nicht bestätigt. Öffne den Link in der Bestätigungs-E-Mail und melde dich dann an.";
  }

  if (normalized.includes("user already registered")) {
    return "Für diese E-Mail-Adresse existiert bereits ein Konto. Wechsle auf Anmelden.";
  }

  if (normalized.includes("password should be at least")) {
    return "Das Passwort ist zu schwach. Wähle mindestens 6 Zeichen.";
  }

  if (normalized.includes("oauth") || normalized.includes("external provider")) {
    return "Diese Anmeldung konnte nicht gestartet werden. Melde dich mit E-Mail-Adresse und Passwort an.";
  }

  if (normalized.includes("confirmation required")) {
    return "Gib zur Bestätigung LÖSCHEN ein.";
  }

  if (normalized.includes("account not found")) {
    return "Das Konto wurde nicht gefunden oder ist bereits gelöscht.";
  }

  return message || fallbackMessage;
}

function setConfiguredState(configured) {
  if (configured) return;

  document.querySelectorAll("[data-requires-supabase]").forEach((node) => {
    node.hidden = true;
  });
}

function renderProfile(user) {
  if (!user) return; // abgemeldet setzt renderSignedOutMode den Text
  setText("[data-konto-intro]", `Angemeldet als ${formatAuthDisplayName(user)}${user.email ? ` (${user.email})` : ""}`);
}

async function handleCredentialAuth(event, supabase) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const authMode = getSignedOutAuthMode();
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const displayName = String(formData.get("display_name") || "").trim();

  if (!email) {
    setStatus("Bitte gib eine E-Mail-Adresse ein.", "error");
    return;
  }

  if (!password) {
    setStatus("Bitte gib ein Passwort ein.", "error");
    return;
  }

  if (authMode === "register") {
    if (password.length < 6) {
      setStatus("Das Passwort muss mindestens 6 Zeichen haben.", "error");
      return;
    }
  }

  if (authMode === "login") {
    setStatus("Anmeldung läuft …");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw error;
    }

    setStatus("Anmeldung erfolgreich.", "success");
    form?.reset();
    redirectAfterSuccessfulAuth({
      fallbackPath: "/meine-checks/",
      replace: false,
    });
    return;
  }

  setStatus("Konto wird erstellt …");

  const signUpOptions = {
    emailRedirectTo: getMeineChecksRedirectUrl(),
    data: {
      consent_min_age_16: true,
      consent_privacy_accepted_at: new Date().toISOString(),
    },
  };
  if (displayName) {
    signUpOptions.data.display_name = displayName;
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: signUpOptions,
  });

  if (error) {
    throw error;
  }

  // Supabase meldet eine bereits bestätigte Adresse nicht als Fehler, sondern
  // liefert einen User ohne Identitäten und verschickt keine Mail.
  if (Array.isArray(data?.user?.identities) && data.user.identities.length === 0) {
    setSignedOutAuthMode("login");
    const passwordInput = document.querySelector("[data-konto-auth-password-input]");
    if (passwordInput) passwordInput.value = "";
    setStatus(
      "Zu dieser E-Mail-Adresse gibt es schon ein Konto (z. B. über Google). Melde dich damit an oder setze über „Passwort vergessen“ ein Passwort.",
      "error"
    );
    return;
  }

  form?.reset();

  if (data?.session) {
    setStatus("Konto erstellt. Du bist jetzt angemeldet.", "success");
    return;
  }

  setSignedOutAuthMode("login");
  showSignupPending();
}

async function handlePasswordResetRequest(event, supabase) {
  event.preventDefault();

  const emailInput = document.querySelector('[data-konto-email-auth] input[name="email"]');
  const email = String(emailInput?.value || "").trim();

  if (!email) {
    setStatus("Gib zuerst deine E-Mail-Adresse ein, damit wir dir einen Link zum Zurücksetzen schicken können.", "error");
    emailInput?.focus();
    return;
  }

  setStatus("Link wird versendet …");

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: getAccountRedirectUrl(),
  });

  if (error) {
    throw error;
  }

  setStatus("Link versendet. Prüfe dein Postfach.", "success");
}

async function handleProfileUpdate(event, supabase, refreshAuthState, recoveryMode) {
  event.preventDefault();
  if (recoveryMode) return;

  const form = event.currentTarget;
  const formData = new FormData(form);
  const displayName = String(formData.get("display_name") || "").trim();

  setStatus("Name wird gespeichert …");

  const { error: profileError } = await supabase.rpc("update_own_profile", {
    p_display_name: displayName || null,
  });
  if (profileError) {
    throw profileError;
  }

  const { error: authError } = await supabase.auth.updateUser({
    data: {
      display_name: displayName || null,
    },
  });
  if (authError) {
    throw authError;
  }

  await refreshAuthState();
  setStatus(displayName ? "Anzeigename gespeichert." : "Anzeigename entfernt.", "success");
}

/* Bestätigung von Mindestalter und Datenschutzerklärung bei Google-Konten:
   Der Zeitpunkt des Tippens auf „Mit Google fortfahren“ (Hinweis steht darunter) übersteht die Weiterleitung im
   sessionStorage und wird nach der Rückkehr im Konto gespeichert, mit denselben Feldern wie bei der Registrierung
   per E-Mail. Nur bei gerade angelegten Konten: Ältere haben diesen Hinweis bei der Registrierung nicht gesehen. */
const CONSENT_KEY = "mathechecks-konto-bestaetigung";
const NEW_ACCOUNT_MS = 2 * 60 * 1000;

function rememberConsent() {
  try { sessionStorage.setItem(CONSENT_KEY, new Date().toISOString()); } catch { /* ohne Speicher: Anmeldung geht vor */ }
}

function pendingConsent() {
  try { return sessionStorage.getItem(CONSENT_KEY) || ""; } catch { return ""; }
}

function forgetConsent() {
  try { sessionStorage.removeItem(CONSENT_KEY); } catch { /* nichts gemerkt */ }
}

function isNewAccount(user) {
  /* Beide Zeiten kommen vom Server, die Uhr des Geräts spielt keine Rolle */
  const created = Date.parse(user?.created_at || ""), signedIn = Date.parse(user?.last_sign_in_at || "");
  return Math.abs(signedIn - created) < NEW_ACCOUNT_MS;
}

async function saveConsent(user, supabase) {
  const acceptedAt = pendingConsent();
  if (!acceptedAt) return;
  if (isNewAccount(user) && !user.user_metadata?.consent_privacy_accepted_at) {
    const warn = (error) => console.warn("MatheChecks: Bestätigung konnte nicht gespeichert werden.", error);
    const save = async () => {
      for (let attempt = 0; attempt < 2; attempt++) {
        const { error } = await supabase.auth.updateUser({
          data: { consent_min_age_16: true, consent_privacy_accepted_at: acceptedAt },
        });
        if (!error) return;
        warn(error);
      }
    };
    /* Höchstens 6 s warten, damit die Anmeldung nie hängen bleibt */
    await Promise.race([save().catch(warn), new Promise((done) => setTimeout(done, 6000))]);
  }
  forgetConsent();
}

async function handleOAuthSignIn(provider, supabase) {
  const providerMeta = oauthProviderMeta[provider];
  if (!providerMeta) {
    setStatus("Diese externe Anmeldung wird aktuell nicht unterstützt.", "error");
    return;
  }

  setStatus(`Weiterleitung zu ${providerMeta.label} …`);
  setOAuthButtonsDisabled(true);
  rememberConsent();

  const { error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: getAccountRedirectUrl(),
    },
  });

  if (error) {
    forgetConsent();
    setOAuthButtonsDisabled(false);
    throw error;
  }
}

async function handlePasswordUpdate(event, supabase, recoveryMode) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const password = String(formData.get("password") || "");
  const confirmPassword = String(formData.get("password_confirm") || "");

  if (password.length < 6) {
    setStatus("Das neue Passwort muss mindestens 6 Zeichen haben.", "error");
    return;
  }

  if (password !== confirmPassword) {
    setStatus("Die beiden Passwortfelder stimmen nicht überein.", "error");
    return;
  }

  setStatus("Neues Passwort wird gesetzt …");

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    throw error;
  }

  cleanupAuthUrl();
  setStatus(recoveryMode ? "Passwort aktualisiert. Du bist jetzt wieder normal angemeldet." : "Passwort aktualisiert.", "success");
  form?.reset();
}

async function handleSignOut(supabase) {
  setStatus("Abmeldung läuft …");
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) {
    throw error;
  }
  setSignedOutAuthMode("login");
  renderProfile(null);
  setStatus("");
}

async function handleDeleteAccount(event, supabase, onDeleted) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const confirmation = String(formData.get("confirmation") || "").trim();

  if (confirmation.toLocaleUpperCase("de-DE") !== "LÖSCHEN") {
    setStatus("Gib zur Bestätigung LÖSCHEN ein.", "error");
    return;
  }

  setStatus("Konto wird gelöscht …");

  const { error } = await supabase.rpc("delete_current_user_account", {
    p_confirmation: confirmation,
  });

  if (error) {
    throw error;
  }

  await supabase.auth.signOut({ scope: "local" }).catch(() => undefined);

  form?.reset();
  onDeleted();
  setStatus("Konto gelöscht. Du bist abgemeldet.", "success");
}

const EYE_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.9 17.9A10.9 10.9 0 0 1 12 19c-6.4 0-10-7-10-7a18.5 18.5 0 0 1 5.1-5.9M9.9 5.2A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a18.6 18.6 0 0 1-2.2 3.2"/><path d="M14.1 14.1a3 3 0 1 1-4.2-4.2"/><path d="M2 2l20 20"/></svg>';

function addPasswordToggles() {
  document.querySelectorAll('.konto-form input[type="password"]').forEach((input) => {
    if (input.parentElement?.classList.contains("konto-password-field")) return;

    const wrapper = document.createElement("span");
    wrapper.className = "konto-password-field";
    input.replaceWith(wrapper);
    wrapper.appendChild(input);

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "konto-password-toggle";
    wrapper.appendChild(toggle);

    const render = () => {
      const visible = input.type === "text";
      toggle.innerHTML = visible ? EYE_OFF_ICON : EYE_ICON;
      toggle.setAttribute("aria-label", visible ? "Passwort verbergen" : "Passwort anzeigen");
      toggle.setAttribute("aria-pressed", String(visible));
    };

    toggle.addEventListener("click", () => {
      input.type = input.type === "password" ? "text" : "password";
      render();
      input.focus();
    });
    render();
  });
}

async function initKontoPage() {
  addPasswordToggles();
  const config = getSupabaseRuntimeConfig();
  setConfiguredState(config.configured);
  const emailLinkToken = readEmailLinkToken();
  let recoveryMode = isPasswordRecoveryFlow();
  let currentUser = null;
  let arrivedFromAuthRedirect = hasTransientAuthParams();

  if (recoveryMode) {
    cleanupAuthUrl();
  }

  if (!config.configured) {
    console.warn("MatheChecks: supabase_url und supabase_anon_key fehlen in der Jekyll-Konfiguration.");
    setStatus("Die Anmeldung ist gerade nicht verfügbar.", "error");
    return;
  }

  const supabase = await getSupabaseClient();
  if (!supabase) {
    setStatus("Die Anmeldung konnte nicht geladen werden. Lade die Seite neu oder versuch es später noch einmal.", "error");
    return;
  }

  const applyUiState = (user, nextRecoveryMode = recoveryMode) => {
    currentUser = user || null;
    recoveryMode = nextRecoveryMode;
    renderProfile(currentUser);
    renderAuthUi(currentUser, recoveryMode);
  };

  const refreshAuthState = async () => {
    const nextState = await getCurrentAuthState();
    applyUiState(nextState.user || null, recoveryMode);
  };

  const applyRecoveryMode = (enabled) => {
    recoveryMode = enabled;
    renderAuthUi(currentUser, enabled);
  };

  supabase.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_IN" || event === "USER_UPDATED" || event === "TOKEN_REFRESHED") {
      currentUser = session?.user || currentUser;
      renderProfile(currentUser);
      renderAuthUi(currentUser, recoveryMode);
      /* Erst speichert initKontoPage die Bestätigung und leitet dann weiter; hier wäre das Speichern abgebrochen */
      if (arrivedFromAuthRedirect && pendingConsent()) return;
      if (event === "SIGNED_IN" && arrivedFromAuthRedirect && !recoveryMode) {
        const hasDisplayName = Boolean(getEditableDisplayName(currentUser));
        setStatus(
          hasDisplayName
            ? "Anmeldung erfolgreich. Dein Konto ist jetzt aktiv."
            : "Anmeldung erfolgreich. Du kannst jetzt Anzeigenamen und Passwort festlegen.",
          "success"
        );
      }
      if (event === "SIGNED_IN" && arrivedFromAuthRedirect && !recoveryMode) {
        arrivedFromAuthRedirect = false;
        cleanupAuthUrl();
        if (redirectAfterSuccessfulAuth({ fallbackPath: "/meine-checks/" })) {
          return;
        }
      }

      arrivedFromAuthRedirect = false;
      cleanupAuthUrl();
      if (!recoveryMode && redirectToRequestedPath()) {
        return;
      }
    }

    if (event === "PASSWORD_RECOVERY") {
      currentUser = session?.user || currentUser;
      renderProfile(currentUser);
      applyRecoveryMode(true);
      cleanupAuthUrl();
      setStatus("Vergib jetzt ein neues Passwort.", "neutral");
      return;
    }

    if (event === "SIGNED_OUT") {
      applyUiState(null, false);
    }
  });

  let emailLinkError = "";
  if (emailLinkToken) {
    cleanupAuthUrl();
    setStatus("Link wird geprüft …");
    const { error } = await supabase.auth.verifyOtp({
      token_hash: emailLinkToken.tokenHash,
      type: emailLinkToken.type,
    });
    if (error) {
      arrivedFromAuthRedirect = false;
      recoveryMode = false;
      emailLinkError = mapEmailLinkError(error);
    }
  }

  const state = await getCurrentAuthState();
  currentUser = state.user || null;
  applyUiState(currentUser, recoveryMode);

  if (state.user && arrivedFromAuthRedirect && !recoveryMode) {
    await saveConsent(state.user, supabase);
  } else {
    forgetConsent(); // abgebrochene Anmeldung
  }

  if (state.user && arrivedFromAuthRedirect && !recoveryMode && redirectAfterSuccessfulAuth({ fallbackPath: "/meine-checks/" })) {
    return;
  }

  if (state.user && !recoveryMode && redirectToRequestedPath()) {
    return;
  }

  if (emailLinkError) {
    setStatus(emailLinkError, "error");
  } else if (state.error) {
    setStatus(
      "Der Anmeldedienst ist gerade nicht erreichbar. Manche Schul- oder Firmennetzwerke blockieren ihn – versuche es über mobile Daten oder später in einem anderen Netzwerk.",
      "error"
    );
  } else if (state.user) {
    cleanupAuthUrl();
    if (recoveryMode) {
      setStatus("Vergib jetzt ein neues Passwort.", "neutral");
    } else {
      setStatus("");
    }
  } else {
    setStatus("");
  }

  const emailAuthForm = document.querySelector("[data-konto-email-auth]");
  const authModeSwitch = document.querySelector("[data-konto-auth-mode-switch]");
  const forgotPasswordLink = document.querySelector("[data-konto-password-forgot]");
  const profileUpdateForm = document.querySelector("[data-konto-profile-update]");
  const updatePasswordForm = document.querySelector("[data-konto-password-update]");
  const signOutButton = document.querySelector("[data-konto-signout]");
  const deleteAccountForm = document.querySelector("[data-konto-delete]");
  const oauthContainer = document.querySelector("[data-konto-oauth-options]");

  renderOAuthProviders();

  oauthContainer?.addEventListener("click", async (event) => {
    const button = event.target instanceof Element ? event.target.closest("[data-konto-oauth-provider]") : null;
    if (!button) return;

    try {
      await handleOAuthSignIn(button.dataset.kontoOauthProvider, supabase);
    } catch (error) {
      setStatus(mapAuthError(error, "Externe Anmeldung konnte nicht gestartet werden."), "error");
    }
  });

  authModeSwitch?.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("[data-konto-auth-mode]") : null;
    if (!button) return;

    setSignedOutAuthMode(button.dataset.kontoAuthMode);
    setStatus("");
  });

  emailAuthForm?.addEventListener("submit", async (event) => {
    try {
      await handleCredentialAuth(event, supabase);
    } catch (error) {
      setStatus(
        mapAuthError(
          error,
          getSignedOutAuthMode() === "register"
            ? "Konto konnte nicht erstellt werden."
            : "Anmeldung fehlgeschlagen."
        ),
        "error"
      );
    }
  });

  forgotPasswordLink?.addEventListener("click", async (event) => {
    try {
      await handlePasswordResetRequest(event, supabase);
    } catch (error) {
      setStatus(mapAuthError(error, "Der Link konnte nicht versendet werden."), "error");
    }
  });

  profileUpdateForm?.addEventListener("submit", async (event) => {
    try {
      await handleProfileUpdate(event, supabase, refreshAuthState, recoveryMode);
    } catch (error) {
      setStatus(mapAuthError(error, "Anzeigename konnte nicht gespeichert werden."), "error");
    }
  });

  updatePasswordForm?.addEventListener("submit", async (event) => {
    try {
      const wasRecoveryMode = recoveryMode;
      await handlePasswordUpdate(event, supabase, wasRecoveryMode);
      const nextState = await getCurrentAuthState();
      applyUiState(nextState.user, false);
    } catch (error) {
      setStatus(mapAuthError(error, "Passwort konnte nicht aktualisiert werden."), "error");
    }
  });

  signOutButton?.addEventListener("click", async () => {
    try {
      await handleSignOut(supabase);
      applyUiState(null, false);
    } catch (error) {
      setStatus(mapAuthError(error, "Abmeldung fehlgeschlagen."), "error");
    }
  });

  deleteAccountForm?.addEventListener("submit", async (event) => {
    try {
      await handleDeleteAccount(event, supabase, () => applyUiState(null, false));
    } catch (error) {
      setStatus(mapAuthError(error, "Konto konnte nicht gelöscht werden."), "error");
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    initKontoPage();
  }, { once: true });
} else {
  initKontoPage();
}