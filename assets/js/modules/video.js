// Erklärvideo pro Check (Modul „Video“). Quelle: Feld `video` (YouTube-ID) in checks.json.
// Alle Videos des Lernbereichs stehen untereinander (eine Karte pro Check, wie in Training/Recall/Feynman).
// Zunächst nur das eigene Vorschaubild; erst der Klick lädt den YouTube-Player (youtube-nocookie) und startet ihn.
// Es läuft höchstens ein Video: Startet ein anderes oder scrollt es aus dem Bild, pausiert es.
// Kein Fortschritt, kein Feed, keine XP. Einbindung und Datenschutz: videos/README.md
import { formatCheckNumber, renderCheckMetaRowMarkup } from "./ui/check-meta.js";
import { enhanceCheckJumpNav } from "./ui/check-jump-nav.js";
import { initCheckStage } from "./ui/check-stage.js?v=20261130-buehne";
import { getChecksByLernbereich } from "../data/checks-repo.js?v=20260523-checks-url-fix";

const JUMP_NAV_ID = "video-jump-nav";
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

const VISIBLE_RATIO = 0.4;

let apiPromise = null;
const players = new Set();

function el(tag, className = "", html = null) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== null) node.innerHTML = html;
  return node;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof previous === "function") previous();
      resolve(window.YT);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      apiPromise = null;
      script.remove();
      reject(new Error("YouTube konnte nicht geladen werden."));
    };
    document.head.appendChild(script);
  });
  return apiPromise;
}

function pausePlayer(player) {
  try {
    if (player?.getPlayerState?.() === window.YT?.PlayerState?.PLAYING) player.pauseVideo();
  } catch {
    /* Player war noch nicht bereit */
  }
}

function pauseOthers(current) {
  players.forEach((player) => {
    if (player !== current) pausePlayer(player);
  });
}

const PLAY_ICON = '<svg viewBox="1.8 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>';
const REPLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7Z"/></svg>';

function buildPoster(entry, vorschauBase) {
  const poster = el("button", "vid-poster");
  poster.type = "button";
  poster.setAttribute("aria-label", `Video abspielen: ${entry.titel}`);

  const img = el("img", "vid-poster__img");
  img.alt = "";
  img.decoding = "async";
  img.src = `${vorschauBase}${entry.check_id}.webp`;
  img.addEventListener("error", () => {
    img.remove();
    poster.classList.add("vid-poster--text");
  });

  const fallback = el("span", "vid-poster__text");
  fallback.append(el("span", "vid-poster__kicker", "Ich kann …"), el("span", "vid-poster__kompetenz", escapeHtml(entry.kompetenz)));

  poster.append(img, fallback, el("span", "vid-poster__play", PLAY_ICON));
  return poster;
}

function renderCard(entry, { vorschauBase, endOverlay = true, onPlay = null, onEnded = null, onProgress = null }) {
  const section = el("section", "check-viewport-item check-viewport-item--scroll-card");
  section.id = `check-${entry.nummer}`;
  section.dataset.checkId = entry.check_id;

  const card = el("article", "check-card check-card--video vid-card");
  const header = el("div", "check-card__header");
  header.innerHTML = renderCheckMetaRowMarkup({
    numberText: formatCheckNumber(entry.nummer),
    titleText: entry.titel || "Video",
    prefix: "Video",
    rowClass: "check-card__header-left",
    titleTag: "span",
  });
  const youtubeLink = el("a", "vid-youtube-link", 'Auf YouTube <span aria-hidden="true">↗</span>');
  youtubeLink.href = `https://www.youtube.com/shorts/${entry.video}`;
  youtubeLink.target = "_blank";
  youtubeLink.rel = "noopener";
  header.firstElementChild.appendChild(youtubeLink);

  const body = el("div", "check-card__body vid-body");
  const frame = el("div", "vid-frame");
  const host = el("div", "vid-player");
  const poster = buildPoster(entry, vorschauBase);
  const status = el("p", "vid-status");
  status.setAttribute("role", "status");
  status.hidden = true;

  const ende = el("div", "vid-end");
  ende.hidden = true;
  const replay = el("button", "vid-btn vid-btn--ghost", `${REPLAY_ICON} Nochmal`);
  replay.type = "button";
  // Jede Einheit steht in der Bibliothek für sich: am Ende nur „Nochmal“, keine Links zu anderen Aktivitäten
  // (Übergänge regeln die Lernformate). Im Player (endOverlay: false) übernimmt dessen Übergangsleiste.
  ende.append(replay);

  frame.append(host, poster, ende, status);

  body.appendChild(frame);
  card.append(header, body);
  section.appendChild(card);

  let player = null;
  let ended = false;

  const showEnd = (visible) => {
    ended = visible;
    ende.hidden = !visible || !endOverlay;
    frame.classList.toggle("is-ended", visible);
  };

  // Player: Abspielstand (0–1) für die Fortschrittsanzeige, nur während das Video läuft.
  let progressTimer = 0;
  function trackProgress(playing) {
    window.clearInterval(progressTimer);
    if (!playing || typeof onProgress !== "function") return;
    const report = () => {
      const duration = Number(player?.getDuration?.()) || 0;
      if (duration > 0) onProgress(Math.min(1, (Number(player.getCurrentTime?.()) || 0) / duration));
    };
    report();
    progressTimer = window.setInterval(report, 500);
  }

  async function start() {
    if (player) {
      player.playVideo();
      return;
    }
    if (typeof onPlay === "function") onPlay();
    frame.classList.add("is-loading");
    poster.disabled = true;
    let YT;
    try {
      YT = await loadYouTubeApi();
    } catch (error) {
      frame.classList.remove("is-loading");
      poster.disabled = false;
      status.hidden = false;
      status.textContent = `${error.message} Bitte später erneut versuchen oder das Video direkt auf YouTube ansehen.`;
      return;
    }
    const target = el("div");
    host.appendChild(target);
    player = new YT.Player(target, {
      host: "https://www.youtube-nocookie.com",
      videoId: entry.video,
      width: "100%",
      height: "100%",
      playerVars: {
        autoplay: 1,
        playsinline: 1,
        rel: 0,
        iv_load_policy: 3,
        origin: window.location.origin,
      },
      events: {
        onReady: (event) => {
          event.target.playVideo();
          frame.classList.remove("is-loading");
          frame.classList.add("is-active");
        },
        onStateChange: (event) => {
          if (event.data === YT.PlayerState.PLAYING) pauseOthers(player);
          trackProgress(event.data === YT.PlayerState.PLAYING);
          if (event.data === YT.PlayerState.ENDED) {
            showEnd(true);
            if (typeof onProgress === "function") onProgress(1);
            if (typeof onEnded === "function") onEnded();
          }
          else if (event.data === YT.PlayerState.PLAYING && ended) showEnd(false);
        },
        onError: () => {
          frame.classList.remove("is-loading");
          status.hidden = false;
          status.textContent = "Das Video kann hier nicht abgespielt werden. Bitte direkt auf YouTube ansehen.";
        },
      },
    });
    players.add(player);
  }

  poster.addEventListener("click", start);
  replay.addEventListener("click", () => {
    showEnd(false);
    player?.seekTo(0, true);
    player?.playVideo();
  });

  frame.pauseVideo = () => pausePlayer(player);
  section.replayVideo = () => replay.click();
  return section;
}

// Video pausieren, sobald es größtenteils aus dem Bild gescrollt ist
function bindPauseWhenHidden(frames) {
  if (typeof IntersectionObserver !== "function") return;
  const observer = new IntersectionObserver(
    (records) => {
      records.forEach((record) => {
        if (record.intersectionRatio < VISIBLE_RATIO) record.target.pauseVideo?.();
      });
    },
    { threshold: [0, VISIBLE_RATIO] }
  );
  frames.forEach((frame) => observer.observe(frame));
}

/* ───────────────────────── Modul: Auswahl pro Lernbereich ───────────────────────── */

function buildEntries(checks) {
  return checks
    .map((check) => {
      const video = String(check?.video || "").trim();
      if (!YOUTUBE_ID.test(video)) return null;
      const nummer = Number(check.Nummer);
      const checkId = String(check.check_id || "");
      return {
        check_id: checkId,
        video,
        nummer,
        titel: String(check.Schlagwort || "").trim(),
        kompetenz: String(check["Ich kann"] || "").trim(),
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.nummer - b.nummer);
}

function renderJumpNav(navNode, entries) {
  if (!navNode) return;
  navNode.innerHTML = "";
  entries.forEach((entry) => {
    const tab = el("a", "check-jump-tab");
    tab.href = `#check-${entry.nummer}`;
    tab.dataset.checkId = entry.check_id;
    tab.textContent = `${entry.nummer}. ${entry.titel || "Check"}`;
    navNode.appendChild(tab);
  });
  enhanceCheckJumpNav(navNode);
}

// Einzelne Videokarte für den Player (Format „Check lernen“, lernen.js).
// Ohne Endbild: Nochmal und Weiter stehen in der Übergangsleiste des Players. Ohne Video: null.
export function hasVideoForCheck(check) {
  return YOUTUBE_ID.test(String(check?.video || "").trim());
}

export function renderVideoCardForCheck(check, { vorschauBase = "/assets/img/videos/", onPlay = null, onEnded = null, onProgress = null } = {}) {
  if (!hasVideoForCheck(check)) return null;
  const entry = {
    check_id: String(check.check_id || ""),
    video: String(check.video).trim(),
    nummer: Number(check.Nummer),
    titel: String(check.Schlagwort || "").trim(),
    kompetenz: String(check["Ich kann"] || "").trim(),
  };
  const section = renderCard(entry, { vorschauBase, endOverlay: false, onPlay, onEnded, onProgress });
  window.MathJax?.typesetPromise?.([section]).catch(() => {});
  return section;
}

export async function initVideoModule({ root, lernbereich, preferredCheckId = "" } = {}) {
  if (!root) return;
  const navNode = document.getElementById(JUMP_NAV_ID);
  const options = {
    vorschauBase: root.dataset.vorschauBase || "/assets/img/videos/",
  };

  let checks = [];
  try {
    checks = await getChecksByLernbereich(lernbereich);
  } catch (error) {
    root.innerHTML = `<p class="module-status">${escapeHtml(error.message)}</p>`;
    return;
  }

  const entries = buildEntries(checks);
  if (!entries.length) {
    root.innerHTML = '<p class="module-status">Für diesen Lernbereich gibt es noch keine Videos.</p>';
    return;
  }

  renderJumpNav(navNode, entries);
  const sections = entries.map((entry) => renderCard(entry, options));
  root.replaceChildren(...sections);
  window.MathJax?.typesetPromise?.([root]).catch(() => {});
  bindPauseWhenHidden(sections.map((section) => section.querySelector(".vid-frame")));
  initCheckStage({ root, navNode, sections, checks, preferredCheckId: String(preferredCheckId || "").trim() });
}
