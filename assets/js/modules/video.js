// Erklärvideo pro Check (Modul „Video“). Quelle: Feld `video` (YouTube-ID) in checks.json.
// Eine Karte pro Check, ein Check zur Zeit (ui/check-stage.js).
// Zunächst nur das eigene Vorschaubild; erst der Klick lädt den YouTube-Player (youtube-nocookie) und startet ihn.
// Es läuft höchstens ein Video: Startet ein anderes oder verschwindet es aus dem Bild, pausiert es.
// Kein Fortschritt, keine XP. Einbindung und Datenschutz: videos/README.md
import { initCheckStage } from "./ui/check-stage.js?v=20261226-legende";
import { getChecksByLernbereich } from "../data/checks-repo.js?v=20261221-blatt";
import { empfehlungFuer } from "./ui/modul-abschluss.js?v=20261226-warmup";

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
      reject(new Error("YouTube lädt gerade nicht."));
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
  fallback.textContent = `Ich kann ${entry.kompetenz}`;

  poster.append(img, fallback, el("span", "vid-poster__play", PLAY_ICON));
  return poster;
}

function renderCard(entry, { vorschauBase }) {
  const section = el("section", "check-viewport-item check-viewport-item--scroll-card");
  section.id = `check-${entry.nummer}`;
  section.dataset.checkId = entry.check_id;

  let player = null;
  let ended = false;

  const card = el("article", "check-card check-card--video");
  const body = el("div", "check-card__body");
  const frame = el("div", "vid-frame");
  const host = el("div", "vid-player");
  const poster = buildPoster(entry, vorschauBase);
  const status = el("p", "vid-status");
  status.setAttribute("role", "status");
  status.hidden = true;

  const ende = el("div", "vid-end");
  ende.hidden = true;
  const replay = el("button", "knopf", `${REPLAY_ICON} Nochmal`);
  replay.type = "button";
  ende.append(replay);

  // Fuß: links YouTube, rechts das nächste Modul (ui/modul-abschluss.js). Nach dem Video wird es zum Hauptknopf;
  // eine eigene Abschlussansicht gibt es nicht.
  const fuss = el("div", "check-card__fuss");
  const youtubeLink = el("a", "knopf knopf--still", 'Auf YouTube <span aria-hidden="true">↗</span>');
  youtubeLink.href = `https://www.youtube.com/shorts/${entry.video}`;
  youtubeLink.target = "_blank";
  youtubeLink.rel = "noopener";
  fuss.append(youtubeLink, el("span", "check-card__fuss-status"));
  let weiter = null;
  if (entry.check) {
    empfehlungFuer("video", entry.check).then((empfehlung) => {
      if (!empfehlung?.href) return;
      weiter = el("a", "knopf", `${escapeHtml(empfehlung.label)} <span aria-hidden="true">→</span>`);
      weiter.href = empfehlung.href;
      weiter.classList.toggle("knopf--haupt", ended);
      fuss.append(weiter);
    });
  }

  frame.append(host, poster, ende, status);

  body.appendChild(frame);
  card.append(body, fuss);
  section.appendChild(card);

  const showEnd = (visible) => {
    ended = visible;
    ende.hidden = !visible;
    if (visible) weiter?.classList.add("knopf--haupt");
  };

  // Beim Start rückt die Karte so weit hoch, dass Video und Fuß ganz zu sehen sind (Handy, halber Bildschirm).
  // Passt nicht beides auf den Schirm, zählt die Oberkante des Videos.
  function insBild() {
    const seite = section.closest(".mitte");
    if (!seite || !document.documentElement.classList.contains("leiste-oben")) return;
    const sicht = seite.getBoundingClientRect();
    const oben = frame.getBoundingClientRect().top - sicht.top - 8;
    const unten = card.getBoundingClientRect().bottom - sicht.bottom + 8;
    if (unten <= 0 && oben >= 0) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    seite.scrollBy({ top: Math.min(unten, oben), behavior: reduce ? "auto" : "smooth" });
  }

  async function start() {
    insBild();
    status.hidden = true;
    if (player) {
      player.playVideo();
      return;
    }
    frame.classList.add("is-loading");
    poster.disabled = true;
    let YT;
    try {
      YT = await loadYouTubeApi();
    } catch (error) {
      frame.classList.remove("is-loading");
      poster.disabled = false;
      status.hidden = false;
      status.textContent = `${error.message} Versuch es gleich noch einmal.`;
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
          if (event.data === YT.PlayerState.ENDED) {
            showEnd(true);
          }
          else if (event.data === YT.PlayerState.PLAYING && ended) showEnd(false);
        },
        onError: () => {
          frame.classList.remove("is-loading");
          status.hidden = false;
          status.textContent = "Das Video lässt sich hier nicht abspielen. Sieh es dir auf YouTube an.";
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
        check,
        video,
        nummer,
        titel: String(check.Schlagwort || "").trim(),
        kompetenz: String(check["Ich kann"] || "").trim(),
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.nummer - b.nummer);
}

export async function initVideoModule({ root, lernbereich, preferredCheckId = "" } = {}) {
  if (!root) return;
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

  const sections = entries.map((entry) => renderCard(entry, options));
  root.replaceChildren(...sections);
  window.MathJax?.typesetPromise?.([root]).catch(() => {});
  bindPauseWhenHidden(sections.map((section) => section.querySelector(".vid-frame")));
  initCheckStage({ root, sections, checks, preferredCheckId: String(preferredCheckId || "").trim() });
}
