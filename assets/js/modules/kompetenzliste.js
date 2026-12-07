import { getChecksByLernbereich } from "../data/checks-repo.js?v=20260523-checks-url-fix";
import { renderCheckMetaRowMarkup } from "./ui/check-meta.js";
import { renderCardActionsMenuMarkup, renderCardMenuLinkMarkup, initCardMenuDismiss } from "./ui/card-actions-menu.js?v=20261130-leiste";

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function getCheckId(check) {
    if (typeof check.check_id === "string" && check.check_id.trim()) {
        return check.check_id;
    }
    const gebiet = check.Gebiet || "gebiet";
    const lernbereich = check.Lernbereich || "lernbereich";
    const nummer = String(Number(check.Nummer) || 0).padStart(2, "0");
    return `${gebiet}__${lernbereich}__${nummer}`;
}

function getTrainingCheckAnchorId(check) {
    const nummer = Number(check?.Nummer);
    if (Number.isFinite(nummer) && nummer > 0) {
        return `check-${nummer}`;
    }
    return `check-${encodeURIComponent(getCheckId(check))}`;
}

function toDomIdFragment(value) {
    return String(value || "")
        .toLowerCase()
        .replaceAll(/[^a-z0-9_-]+/g, "-")
        .replaceAll(/^-+|-+$/g, "");
}

function getRecallCheckAnchorId(check) {
    return `recall-check-${toDomIdFragment(getCheckId(check)) || "item"}`;
}

function getFeynmanCheckAnchorId(check) {
    return `fy-check-${toDomIdFragment(getCheckId(check)) || "item"}`;
}

function getTestCheckAnchorId(check) {
    return `test-check-${toDomIdFragment(getCheckId(check)) || "item"}`;
}

function buildTrainingHref(check) {
    const path = window.location?.pathname || "";
    if (!path.endsWith("kompetenzliste.html")) return "";

    const targetPath = path.replace(/kompetenzliste\.html$/, "training.html");
    return `${targetPath}#${getTrainingCheckAnchorId(check)}`;
}

function buildRecallHref(check) {
    const path = window.location?.pathname || "";
    if (!path.endsWith("kompetenzliste.html")) return "";

    const targetPath = path.replace(/kompetenzliste\.html$/, "recall.html");
    return `${targetPath}#${getRecallCheckAnchorId(check)}`;
}

function buildFeynmanHref(check) {
    const path = window.location?.pathname || "";
    if (!path.endsWith("kompetenzliste.html")) return "";

    const targetPath = path.replace(/kompetenzliste\.html$/, "feynman.html");
    return `${targetPath}#${getFeynmanCheckAnchorId(check)}`;
}

function buildTestHref(check) {
    const path = window.location?.pathname || "";
    if (!path.endsWith("kompetenzliste.html")) return "";

    const targetPath = path.replace(/kompetenzliste\.html$/, "test.html");
    return `${targetPath}#${getTestCheckAnchorId(check)}`;
}

function buildSkriptHref(check) {
    const path = window.location?.pathname || "";
    if (!path.endsWith("kompetenzliste.html")) return "";

    const targetPath = path.replace(/kompetenzliste\.html$/, "skript.html");
    const nummer = Number(check?.Nummer);
    if (Number.isFinite(nummer) && nummer > 0) {
        return `${targetPath}#check-${nummer}`;
    }

    const explicitAnchor = check?.skript_anchor ?? check?.SkriptAnchor ?? check?.skriptAnchor ?? "";
    if (typeof explicitAnchor === "string" && explicitAnchor.trim()) {
        return `${targetPath}#${explicitAnchor.trim()}`;
    }

    return "";
}

// Vorübergehend zum Testen des Prototyps Arbeitsblatt (lernformate.md); entfällt mit dem Aufräumen der Kompetenzliste.
let arbeitsblaetter = {};

async function loadArbeitsblaetter() {
    try {
        const res = await fetch("/arbeitsblaetter.json", { cache: "no-cache" });
        arbeitsblaetter = res.ok ? await res.json() : {};
    } catch {
        arbeitsblaetter = {};
    }
}

function renderRow(check) {
    const nummerRaw = Number(check?.Nummer);
    const nummer = Number.isFinite(nummerRaw) ? String(nummerRaw) : "-";
    const kompetenz = check["Ich kann"] || "";
    const schlagwort = check.Schlagwort || "";
    const trainingHref = buildTrainingHref(check);
    const recallHref = buildRecallHref(check);
    const feynmanHref = buildFeynmanHref(check);
    const testHref = buildTestHref(check);
    const skriptHref = buildSkriptHref(check);

    // Vorübergehend zum Testen des Players (Neu lernen); entfällt mit der Lernbereichsseite (lernformate.md).
    const lernenItem = check?.check_id
        ? renderCardMenuLinkMarkup({ emoji: "🚀", label: "Neu lernen (Test)", href: `/lernen.html?format=check-lernen&check_id=${encodeURIComponent(check.check_id)}` })
        : "";
    const festigenItem = check?.check_id
        ? renderCardMenuLinkMarkup({ emoji: "🔁", label: "Festigen (Test)", href: `/lernen.html?format=check-festigen&check_id=${encodeURIComponent(check.check_id)}` })
        : "";
    const arbeitsblattHref = arbeitsblaetter[check?.check_id] || "";
    const arbeitsblattItem = arbeitsblattHref
        ? renderCardMenuLinkMarkup({ emoji: "📄", label: "Arbeitsblatt (Test)", href: arbeitsblattHref })
        : "";
    const trainingItem = trainingHref ? renderCardMenuLinkMarkup({ emoji: "🏋️", label: "Training", href: trainingHref, tone: "training" }) : "";
    const recallItem = recallHref ? renderCardMenuLinkMarkup({ emoji: "🧠", label: "Recall", href: recallHref, tone: "recall" }) : "";
    const feynmanItem = feynmanHref ? renderCardMenuLinkMarkup({ emoji: "🎓", label: "Feynman", href: feynmanHref, tone: "feynman" }) : "";
    const testItem = testHref ? renderCardMenuLinkMarkup({ emoji: "🎯", label: "Test", href: testHref, tone: "test" }) : "";
    const skriptItem = skriptHref ? renderCardMenuLinkMarkup({ emoji: "📖", label: "Skript", href: skriptHref, tone: "skript" }) : "";
    const menuItems = lernenItem + festigenItem + arbeitsblattItem + trainingItem + testItem + recallItem + feynmanItem + skriptItem;
    const actionsMenu = menuItems ? renderCardActionsMenuMarkup(menuItems) : "";

    return `
        <article class="check-card check-card--kompetenzliste" data-check-id="${escapeHtml(getCheckId(check))}">
            <div class="check-card__header">
                ${renderCheckMetaRowMarkup({
        numberText: nummer,
        titleText: schlagwort,
        prefix: "Kompetenz",
        tone: "kompetenzliste",
        titleTag: "span",
    })}
                <div class="check-card__header-actions">
                    ${actionsMenu}
                </div>
            </div>
            <div class="check-card__body">
                <p class="kl-kompetenz">Ich kann ${escapeHtml(kompetenz)}</p>
            </div>
        </article>`;
}

function renderList(checks) {
    if (!checks.length) {
        return `<p style="color:var(--text-dim);line-height:1.6;">Keine Checks für diesen Lernbereich vorhanden.</p>`;
    }

    const rows = checks.map((check) => renderRow(check)).join("");
    return `<div class="kl-list">${rows}</div>`;
}

export async function initKompetenzlisteModule({
    root = document.getElementById("kompetenzliste-root"),
    lernbereich,
    preferredCheckId = "",
    activityContext = null,
} = {}) {
    if (!root) return;

    if (!lernbereich) {
        root.innerHTML = `<p style="color:var(--text-dim);">Kein Lernbereich angegeben.</p>`;
        return;
    }

    const [checks] = await Promise.all([getChecksByLernbereich(lernbereich), loadArbeitsblaetter()]);
    root.innerHTML = renderList(checks);
    initCardMenuDismiss(root);

    // Reveal after rendering.
    root.classList.add("module-root--ready");
}
