import { initTrainingModule } from "./modules/training.js?v=20261226-legende2";
import { initRecallModule } from "./modules/recall.js?v=20261226-legende";
import { initFeynmanModule } from "./modules/feynman.js?v=20261226-legende2";
import { initTestModule } from "./modules/test.js?v=20261226-legende";
import { initCheckAnker } from "./modules/check-anker.js?v=20261226-legende2";
import { initSkriptFormeln } from "./modules/skript-formeln.js?v=20261226-skript";
import { initSkriptHeadingNav } from "./modules/skript-heading-nav.js?v=20261226-legende";
import { initSkriptVisuals, refreshSkriptTables } from "./modules/skript-visuals.js?v=20261226-legende2";
import { initUebersichtModule } from "./modules/uebersicht.js?v=20261221-blatt";
import { initWarmupModule } from "./modules/warmup.js?v=20261226-legende2";
import { initVideoModule } from "./modules/video.js?v=20261226-legende";
import "./modules/ui/tool-panel.js?v=20261226-legende2"; // Werkzeugleiste aller Modulseiten
import { initSessionCardScope } from "./modules/ui/session-card-scope.js?v=20261221-blatt";

const SCROLL_STORAGE_PREFIX = "mathechecks.scrollPositions.v2";
const TAB_SCOPE_SESSION_KEY = "mathechecks.tabScope.v1";
let suppressScrollSaveUntil = 0;
let userScrolledSinceBootstrap = false;
let userInteractedSinceBootstrap = false;
let userInteractionTrackingBound = false;
const USER_SCROLL_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);

function bindUserInteractionTracking() {
  if (userInteractionTrackingBound) return;
  userInteractionTrackingBound = true;

  const markUserInteraction = (event) => {
    if (event?.type === "keydown") {
      const key = String(event.key || "");
      if (!USER_SCROLL_KEYS.has(key)) {
        return;
      }
    }
    userInteractedSinceBootstrap = true;
  };

  window.addEventListener("wheel", markUserInteraction, { passive: true, capture: true });
  window.addEventListener("touchstart", markUserInteraction, { passive: true, capture: true });
  window.addEventListener("pointerdown", markUserInteraction, { passive: true, capture: true });
  window.addEventListener("keydown", markUserInteraction, { capture: true });
}

function getTabScopeId() {
  try {
    let scope = window.sessionStorage.getItem(TAB_SCOPE_SESSION_KEY);
    if (!scope) {
      const randomPart = Math.random().toString(36).slice(2, 10);
      scope = `tab-${Date.now().toString(36)}-${randomPart}`;
      window.sessionStorage.setItem(TAB_SCOPE_SESSION_KEY, scope);
    }
    return scope;
  } catch {
    return "tab-fallback";
  }
}

const SCROLL_STORAGE_KEY = `${SCROLL_STORAGE_PREFIX}::${getTabScopeId()}`;

async function typesetMath(targetNode = document.body, retries = 8) {
  if (!targetNode) return;

  const mathJax = window.MathJax;
  if (mathJax && typeof mathJax.typesetPromise === "function") {
    try {
      await mathJax.typesetPromise([targetNode]);
      return;
    } catch {
      // Keep page usable even if one formula fails to parse.
      return;
    }
  }

  if (retries <= 0) return;
  await new Promise((resolve) => setTimeout(resolve, 150));
  await typesetMath(targetNode, retries - 1);
}

function getPageContext() {
  const body = document.body;
  const params = new URLSearchParams(window.location.search);
  const checkIdFromQuery = params.get("check_id") || "";
  return {
    lernbereich: body?.dataset?.lernbereich || "",
    moduleKey: body?.dataset?.moduleKey || "",
    checkId: checkIdFromQuery || body?.dataset?.checkId || "",
  };
}

function resolveScrollTargetId(context) {
  const hash = window.location.hash || "";
  if (hash.startsWith("#")) {
    return decodeURIComponent(hash.slice(1));
  }
  return "";
}

function clearLocationHash() {
  try {
    const url = new URL(window.location.href);
    url.hash = "";
    window.history.replaceState(null, "", `${url.pathname}${url.search}`);
  } catch {
    // Ignore malformed URL edge cases and keep the page usable.
  }
}

function resetDeferredSkriptHashScroll() {
  const moduleScroller = document.querySelector(".mod-main");
  if (moduleScroller) {
    moduleScroller.scrollTop = 0;
  }
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

function getScrollPageKey() {
  try {
    const url = new URL(window.location.href);
    const params = new URLSearchParams(url.search);

    // Keep scroll memory stable across transient navigation parameters.
    params.delete("check_id");

    const search = params.toString();
    return `${url.pathname}${search ? `?${search}` : ""}`;
  } catch {
    return window.location.pathname || "";
  }
}

function readStoredScrollPositions() {
  try {
    const raw = window.localStorage.getItem(SCROLL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeStoredScrollPositions(positions) {
  try {
    window.localStorage.setItem(SCROLL_STORAGE_KEY, JSON.stringify(positions));
  } catch {
    // Ignore quota/storage errors, app should stay usable.
  }
}

function shouldSuppressScrollSave() {
  return Date.now() < suppressScrollSaveUntil;
}

function suppressScrollSaveFor(ms = 500) {
  suppressScrollSaveUntil = Date.now() + Math.max(0, Number(ms) || 0);
}

function getPreferredScrollBehavior() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
    return "auto";
  }
  return "smooth";
}

function getScrollHost() {
  const moduleScroller = document.querySelector(".mod-main");
  if (moduleScroller && document.body?.classList?.contains("page-module")) {
    return moduleScroller;
  }
  return window;
}

function readCurrentScrollTop() {
  const host = getScrollHost();
  if (host === window) {
    return Math.max(0, Math.round(window.scrollY || window.pageYOffset || 0));
  }
  return Math.max(0, Math.round(host.scrollTop || 0));
}

function applyScrollTop(y) {
  const safeY = Math.max(0, Math.round(Number(y) || 0));
  const host = getScrollHost();
  if (host === window) {
    window.scrollTo({ top: safeY, left: 0, behavior: "auto" });
    return;
  }
  host.scrollTop = safeY;
}

function saveScrollPosition(pageKey) {
  if (!pageKey) return;
  if (shouldSuppressScrollSave()) return;
  const positions = readStoredScrollPositions();
  positions[pageKey] = readCurrentScrollTop();
  writeStoredScrollPositions(positions);
}

function restoreScrollPosition(pageKey) {
  if (!pageKey) return false;
  const positions = readStoredScrollPositions();
  const y = Number(positions[pageKey]);
  if (!Number.isFinite(y) || y < 0) return false;
  suppressScrollSaveFor(700);
  applyScrollTop(y);
  return true;
}

function bindScrollPersistence(pageKey) {
  if (!pageKey) return;

  let scheduled = false;
  let hasUserScrolled = false;

  const onScroll = (event) => {
    if (shouldSuppressScrollSave()) return;

    // Ignore programmatic scroll updates (restore/smooth scroll) to avoid drift.
    if (event && event.isTrusted === false) return;
    userScrolledSinceBootstrap = true;
    hasUserScrolled = true;

    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(() => {
      scheduled = false;
      saveScrollPosition(pageKey);
    });
  };

  const scrollHost = getScrollHost();
  window.addEventListener("scroll", onScroll, { passive: true });
  if (scrollHost !== window) {
    scrollHost.addEventListener("scroll", onScroll, { passive: true });
  }
  window.addEventListener("pagehide", () => {
    if (hasUserScrolled && !shouldSuppressScrollSave()) saveScrollPosition(pageKey);
  });
  window.addEventListener("beforeunload", () => {
    if (hasUserScrolled && !shouldSuppressScrollSave()) saveScrollPosition(pageKey);
  });
}

function scheduleStabilizedRestore(pageKey, explicitTargetId) {
  if (explicitTargetId) return;
  if (!pageKey) return;

  const passesMs = [120, 320, 700, 1200];
  passesMs.forEach((delay) => {
    window.setTimeout(() => {
      // Never fight with the user once they started scrolling manually.
      if (userInteractedSinceBootstrap) return;
      restoreScrollPosition(pageKey);
    }, delay);
  });

  window.addEventListener("load", () => {
    if (userInteractedSinceBootstrap) return;
    restoreScrollPosition(pageKey);
  }, { once: true });
}

function scrollToTargetId(targetId, retries = 8) {
  if (!targetId) return;

  const target = document.getElementById(targetId);
  // Karten der Bühne: Der Check ist schon gewählt (ui/check-stage.js), der Modulkopf soll sichtbar bleiben
  if (target?.closest(".check-stage")) return;
  if (target) {
    requestAnimationFrame(() => {
      suppressScrollSaveFor(900);
      target.scrollIntoView({ behavior: getPreferredScrollBehavior(), block: "start", inline: "nearest" });
      if (window.location.hash !== `#${targetId}`) {
        window.history.replaceState(null, "", `#${targetId}`);
      }
    });
    return;
  }

  if (retries <= 0) return;
  setTimeout(() => scrollToTargetId(targetId, retries - 1), 120);
}

function scrollToSkriptTargetId(targetId, retries = 8, behavior = "auto") {
  if (!targetId) return;

  const target = document.getElementById(targetId);
  if (target) {
    requestAnimationFrame(() => {
      suppressScrollSaveFor(900);

      const scrollContainer = document.querySelector(".mod-main");
      const offset = 12;

      if (scrollContainer) {
        const containerRect = scrollContainer.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();
        const y = scrollContainer.scrollTop + (targetRect.top - containerRect.top) - offset;
        scrollContainer.scrollTo({ top: y, behavior });
      } else {
        const y = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: y, behavior });
      }

      if (window.location.hash !== `#${targetId}`) {
        window.history.replaceState(null, "", `#${targetId}`);
      }
    });
    return;
  }

  if (retries <= 0) return;
  setTimeout(() => scrollToSkriptTargetId(targetId, retries - 1, behavior), 120);
}

// Beispiele, Formeln und Diagramme kommen nach und nach und verschieben das Ziel: bei jeder Höhenänderung neu
// ausrichten, bis der Nutzer selbst scrollt oder tippt.
function haltSkriptZiel(targetId) {
  const inhalt = document.querySelector(".mod-script-content");
  if (!targetId || !inhalt) return;
  const beobachter = new ResizeObserver(() => {
    if (userInteractedSinceBootstrap) {
      beobachter.disconnect();
      return;
    }
    scrollToSkriptTargetId(targetId, 0, "auto");
  });
  beobachter.observe(inhalt);
}

function setManualScrollRestoration() {
  try {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  } catch {
    // Ignore if browser does not allow changing scroll restoration.
  }
}

async function bootstrap() {
  setManualScrollRestoration();
  bindUserInteractionTracking();
  userScrolledSinceBootstrap = false;
  userInteractedSinceBootstrap = false;

  const context = getPageContext();
  // Arbeitsblatt baut, setzt Formeln und meldet den Check selbst (assets/js/arbeitsblatt.js).
  if (context.moduleKey === "arbeitsblatt") return;
  initSessionCardScope();
  const pageKey = getScrollPageKey();
  const explicitTargetId = resolveScrollTargetId(context);
  // Suppress scroll restore when a check_id is present – the module scrolls to
  // the target itself; restoring the old position would overwrite that scroll.
  const hasCheckTarget = Boolean(context.checkId);
  const shouldRestoreRememberedScroll = !explicitTargetId && !hasCheckTarget;
  const contentRoot = document.querySelector(".mod-content") || document.body;
  const shouldDeferNativeSkriptHash = context.moduleKey === "skript" && Boolean(explicitTargetId);
  let handledSkriptTargetEarly = false;
  let scriptContentRoot = null;

  if (shouldDeferNativeSkriptHash) {
    suppressScrollSaveFor(1200);
    clearLocationHash();
    resetDeferredSkriptHashScroll();
  }

  bindScrollPersistence(pageKey);

  // Pre-restore to reduce visual jump from top to remembered position.
  if (shouldRestoreRememberedScroll) {
    restoreScrollPosition(pageKey);
  }

  // Pass a truthy second arg to suppress the repeated stabilized restores
  // whenever the module will scroll to a specific check on its own.
  scheduleStabilizedRestore(pageKey, explicitTargetId || (hasCheckTarget ? context.checkId : ""));

  if (context.moduleKey === "training") {
    const root = document.getElementById("training-root");
    if (!root) return;
    await initTrainingModule({
      root,
      lernbereich: context.lernbereich,
      preferredCheckId: context.checkId,
      usePersistedState: true,
    });
    await typesetMath(root);
    if (explicitTargetId) {
      scrollToTargetId(explicitTargetId);
    } else if (shouldRestoreRememberedScroll) {
      // Post-restore after rendering to counter layout shifts.
      restoreScrollPosition(pageKey);
    }
    return;
  }

  if (context.moduleKey === "uebersicht") {
    await initUebersichtModule();
    return;
  }

  if (context.moduleKey === "video") {
    const root = document.getElementById("video-root");
    if (!root) return;
    await initVideoModule({
      root,
      lernbereich: context.lernbereich,
      preferredCheckId: context.checkId,
    });
    if (explicitTargetId) {
      scrollToTargetId(explicitTargetId);
    } else if (shouldRestoreRememberedScroll) {
      restoreScrollPosition(pageKey);
    }
    return;
  }

  if (context.moduleKey === "warmup") {
    const root = document.getElementById("warmup-root");
    if (!root) return;
    // Warm-Up rendert und setzt Formeln selbst; Auswahl per #check-<Nummer> oder ?check_id=.
    await initWarmupModule({
      root,
      lernbereich: context.lernbereich,
      preferredCheckId: context.checkId,
    });
    return;
  }

  if (context.moduleKey === "recall") {
    const root = document.getElementById("recall-root");
    if (!root) return;
    await initRecallModule({
      root,
      lernbereich: context.lernbereich,
      preferredCheckId: context.checkId,
    });
    await typesetMath(root);
    if (explicitTargetId) {
      scrollToTargetId(explicitTargetId);
    } else if (shouldRestoreRememberedScroll) {
      restoreScrollPosition(pageKey);
    }
    return;
  }

  if (context.moduleKey === "feynman") {
    const root = document.getElementById("feynman-root");
    if (!root) return;
    await initFeynmanModule({
      root,
      lernbereich: context.lernbereich,
      preferredCheckId: context.checkId,
    });
    await typesetMath(root);
    if (explicitTargetId) {
      scrollToTargetId(explicitTargetId);
    } else if (shouldRestoreRememberedScroll) {
      restoreScrollPosition(pageKey);
    }
    return;
  }

  if (context.moduleKey === "test") {
    const root = document.getElementById("test-root");
    if (!root) return;
    await initTestModule({
      root,
      lernbereich: context.lernbereich,
      preferredCheckId: context.checkId,
    });
    await typesetMath(root);
    if (explicitTargetId) {
      scrollToTargetId(explicitTargetId);
    } else if (shouldRestoreRememberedScroll) {
      restoreScrollPosition(pageKey);
    }
    return;
  }

  // Static pages such as skript rely on markdown content already in the DOM.
  if (context.moduleKey === "skript") {
    initSkriptHeadingNav({ root: contentRoot });
    scriptContentRoot = contentRoot.querySelector(".mod-script-content") || contentRoot;

    if (explicitTargetId) {
      scrollToSkriptTargetId(explicitTargetId, 2, "auto");
      haltSkriptZiel(explicitTargetId);
      handledSkriptTargetEarly = true;
    }

    initSkriptVisuals(scriptContentRoot);
    await initCheckAnker({ root: scriptContentRoot, lernbereich: context.lernbereich });
  }

  await typesetMath(contentRoot);

  if (context.moduleKey === "skript" && scriptContentRoot) {
    refreshSkriptTables(scriptContentRoot);
    initSkriptFormeln(scriptContentRoot);
  }

  if (explicitTargetId) {
    if (context.moduleKey === "skript") {
      if (!handledSkriptTargetEarly) {
        scrollToSkriptTargetId(explicitTargetId, 10, "auto");
        haltSkriptZiel(explicitTargetId);
      }
    } else {
      scrollToTargetId(explicitTargetId);
    }
  } else if (shouldRestoreRememberedScroll) {
    restoreScrollPosition(pageKey);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
