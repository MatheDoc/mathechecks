// Bühne der Bibliotheksmodule: ein Check zur Zeit in fester Kartenhöhe, Wechsel über die Reiterleiste.
// Ersetzt das frühere Scrollen durch alle Checks mit Scroll-Abgleich der Reiter (Training, Test, Recall,
// Feynman, Video). Kartenmaß wie im Player: docs/plattform/lernformate.md, CSS in cards.css (.check-stage).
// Links mit #check-<N> wählen den Check; der Wechsel meldet sich als Ereignis „check-stage:change“
// (detail: checkId, check), dem z. B. die Werkzeugspalte folgt.

function findTab(navNode, checkId) {
  return navNode ? Array.from(navNode.querySelectorAll(".check-jump-tab")).find((tab) => tab.dataset.checkId === checkId) : null;
}

function revealTab(navNode, tab) {
  if (!navNode || !tab || navNode.scrollWidth <= navNode.clientWidth) return;
  const left = tab.offsetLeft - (navNode.clientWidth - tab.offsetWidth) / 2;
  navNode.scrollTo({ left: Math.max(0, left), behavior: "auto" });
}

// Startcheck: ausdrücklich gewünschter Check (z. B. ?check_id=), sonst #check-<N>, sonst der zuletzt gewählte.
export function initCheckStage({ root, navNode = null, sections = [], checks = [], preferredCheckId = "", lastCheckId = "", onChange = null } = {}) {
  const items = Array.from(sections).filter((section) => section?.dataset?.checkId);
  if (!root || !items.length) return null;
  root.classList.add("check-stage");
  document.querySelector(".mod-main")?.scrollTo({ top: 0, behavior: "auto" });

  const checkById = new Map(Array.from(checks).map((check) => [String(check?.check_id || ""), check]));
  let current = "";

  const activate = (checkId, { updateHash = true } = {}) => {
    const target = items.find((section) => section.dataset.checkId === checkId) || items[0];
    const id = target.dataset.checkId;
    items.forEach((section) => {
      section.hidden = section !== target;
    });
    if (navNode) {
      navNode.querySelectorAll(".check-jump-tab").forEach((tab) => {
        const active = tab.dataset.checkId === id;
        tab.classList.toggle("active", active);
        if (active) tab.setAttribute("aria-current", "true");
        else tab.removeAttribute("aria-current");
      });
      revealTab(navNode, findTab(navNode, id));
    }
    if (updateHash && target.id && window.location.hash !== `#${target.id}`) {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${target.id}`);
    }
    if (id === current) return;
    current = id;
    // Inhalte mit eigener Größenlogik (Plotly) nach dem Einblenden neu messen lassen
    window.requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
    if (typeof onChange === "function") onChange(id);
    window.dispatchEvent(new CustomEvent("check-stage:change", { detail: { checkId: id, check: checkById.get(id) || null } }));
  };

  if (navNode && navNode.dataset.checkStageBound !== "true") {
    navNode.dataset.checkStageBound = "true";
    navNode.addEventListener("click", (event) => {
      const tab = event.target.closest(".check-jump-tab");
      if (!tab?.dataset.checkId) return;
      event.preventDefault();
      activate(tab.dataset.checkId);
    });
  }

  const fromHash = () => {
    const id = decodeURIComponent((window.location.hash || "").replace(/^#/, ""));
    return id ? items.find((section) => section.id === id)?.dataset.checkId || "" : "";
  };
  window.addEventListener("hashchange", () => {
    const id = fromHash();
    if (id) activate(id, { updateHash: false });
  });

  const has = (id) => Boolean(id) && items.some((section) => section.dataset.checkId === id);
  const start = [preferredCheckId, fromHash(), lastCheckId].find(has) || items[0].dataset.checkId;
  activate(start, { updateHash: false });
  return { activate, getActive: () => current };
}
