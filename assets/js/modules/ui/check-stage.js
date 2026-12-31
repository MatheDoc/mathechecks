// Bühne der Bibliotheksmodule: ein Check zur Zeit, Wechsel über die Check-Liste im Modulkopf (ui/check-liste.js).
// Kartenmaß: cards.css (.check-stage). Links mit #check-<N> wählen den Check; der Wechsel meldet sich als Ereignis
// „check-stage:change“ (detail: checkId, check), dem z. B. die Werkzeugspalte folgt.
import { bindeCheckListe, markiereCheck } from "./check-liste.js?v=20261229-zeile";

const MODULNAME = { video: "Video", warmup: "Warm-Up", training: "Training", test: "Test", recall: "Recall", feynman: "Feynman" };

// Zuletzt geöffnete Stelle für „Weiter“ auf Meine Checks (meine-checks/meine-checks.js); bleibt im Browser.
function merkeStelle(check) {
  const modul = MODULNAME[document.body.dataset.moduleKey];
  if (!modul || !check) return;
  try {
    localStorage.setItem("mathechecks-zuletzt", JSON.stringify({
      url: `${window.location.pathname}#check-${Number(check.Nummer)}`,
      text: `${modul}: ${check.Schlagwort}`,
    }));
  } catch {
    /* dann ohne „Weiter“ */
  }
}

// Startcheck: ausdrücklich gewünschter Check (z. B. ?check_id=), sonst #check-<N>, sonst der zuletzt gewählte.
export function initCheckStage({ root, sections = [], checks = [], preferredCheckId = "", lastCheckId = "", onChange = null } = {}) {
  const items = Array.from(sections).filter((section) => section?.dataset?.checkId);
  if (!root || !items.length) return null;
  root.classList.add("check-stage");
  document.querySelector(".mod-main")?.scrollTo({ top: 0, behavior: "auto" });

  const checkById = new Map(Array.from(checks).map((check) => [String(check?.check_id || ""), check]));
  let current = "";

  // verlauf: Wahl in der Check-Liste legt einen Eintrag im Browserverlauf an, „Zurück“ führt zum vorigen Check
  const activate = (checkId, { updateHash = true, verlauf = false } = {}) => {
    const target = items.find((section) => section.dataset.checkId === checkId) || items[0];
    const id = target.dataset.checkId;
    items.forEach((section) => {
      section.hidden = section !== target;
    });
    markiereCheck(id);
    if (updateHash && target.id && window.location.hash !== `#${target.id}`) {
      window.history[verlauf ? "pushState" : "replaceState"](null, "", `${window.location.pathname}${window.location.search}#${target.id}`);
    }
    if (id === current) return;
    current = id;
    merkeStelle(checkById.get(id));
    // Inhalte mit eigener Größenlogik (Plotly) nach dem Einblenden neu messen lassen
    window.requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
    if (typeof onChange === "function") onChange(id);
    window.dispatchEvent(new CustomEvent("check-stage:change", { detail: { checkId: id, check: checkById.get(id) || null } }));
  };

  bindeCheckListe({
    ziele: new Map(items.map((section) => [section.dataset.checkId, `#${section.id}`])),
    onWahl: (checkId) => {
      activate(checkId, { verlauf: checkId !== current });
      document.querySelector(".mod-main")?.scrollTo({ top: 0, behavior: "auto" });
    },
  });

  const fromHash = () => {
    const id = decodeURIComponent((window.location.hash || "").replace(/^#/, ""));
    if (!id) return "";
    // Test, Recall und Feynman haben eigene Karten-IDs; #check-<N> gilt trotzdem in jedem Modul
    const nummer = /^check-0*(\d+)$/.exec(id)?.[1];
    const perNummer = (section) => Number(checkById.get(section.dataset.checkId)?.Nummer) === Number(nummer);
    const treffer = items.find((section) => section.id === id) || (nummer && items.find(perNummer));
    return treffer?.dataset.checkId || "";
  };
  window.addEventListener("hashchange", () => {
    // Ohne Anker (Seite ohne #check-<N> geöffnet, dann „Zurück“): wieder der Startcheck
    const id = fromHash() || (window.location.hash ? "" : start);
    if (!id || id === current) return;
    activate(id, { updateHash: false });
    document.querySelector(".mod-main")?.scrollTo({ top: 0, behavior: "auto" });
  });

  const has = (id) => Boolean(id) && items.some((section) => section.dataset.checkId === id);
  const start = [preferredCheckId, fromHash(), lastCheckId].find(has) || items[0].dataset.checkId;
  activate(start, { updateHash: false });
  return { activate, getActive: () => current };
}
