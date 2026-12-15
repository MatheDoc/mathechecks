import { getChecksByLernbereich } from "../data/checks-repo.js?v=20260523-checks-url-fix";
import { fetchBeispielHtml } from "./beispiel-loader.js?v=20261127-venn";
import { initSkriptVisuals, refreshSkriptTables } from "./skript-visuals.js?v=20261215-zahlformat";
import { createCheckMetaRowNode, formatCheckNumber } from "./ui/check-meta.js?v=20261213-quote";

const CHECK_ANKER_BEISPIEL_CACHE = new Map();

/* ------------------------------------------------------------------ */
/*  MathJax helper                                                     */
/* ------------------------------------------------------------------ */

async function typesetNode(node, retries = 4) {
    const mj = window.MathJax;
    if (mj?.typesetPromise) {
        try { await mj.typesetPromise([node]); } catch { /* ignore */ }
        return;
    }
    if (retries > 0) {
        await new Promise((r) => setTimeout(r, 150));
        await typesetNode(node, retries - 1);
    }
}

/* ------------------------------------------------------------------ */
/*  Card-Wrapper                                                       */
/* ------------------------------------------------------------------ */

function createAnkerCard(check, label, moduleTone) {
    const card = document.createElement("article");
    card.className = `check-card check-card--${moduleTone}`;
    if (check?.check_id) card.dataset.checkId = String(check.check_id);

    const header = document.createElement("div");
    header.className = "check-card__header";

    const headerLeft = createCheckMetaRowNode({
        numberText: formatCheckNumber(check?.Nummer),
        titleText: check.Schlagwort || check["Ich kann"] || `Check ${check.Nummer}`,
        prefix: label,
        tone: moduleTone,
        rowClass: "check-card__header-left",
        titleTag: "span",
    });

    header.appendChild(headerLeft);
    card.appendChild(header);

    const body = document.createElement("div");
    body.className = "check-card__body";
    card.appendChild(body);

    return { card, body };
}

/* ------------------------------------------------------------------ */
/*  Beispiel rendern (fetch Jekyll-processed HTML)                     */
/* ------------------------------------------------------------------ */

async function renderBeispiel(container, check) {
    try {
        const html = await fetchBeispielHtml(check, CHECK_ANKER_BEISPIEL_CACHE);
        if (!html.trim()) { container.hidden = true; return; }

        const { card, body } = createAnkerCard(check, "Beispiel", "feynman");
        body.innerHTML = html;
        container.appendChild(card);

        initSkriptVisuals(body);
        await typesetNode(body);
        refreshSkriptTables(body);
    } catch {
        container.hidden = true;
    }
}

/* ------------------------------------------------------------------ */
/*  Hauptfunktion: alle .check-anker Elemente hydrieren (nur Beispiel) */
/* ------------------------------------------------------------------ */

export async function initCheckAnker({ root, lernbereich }) {
    if (!root || !lernbereich) return;

    const ankerNodes = Array.from(root.querySelectorAll(".check-anker[data-nummer]"));
    if (ankerNodes.length === 0) return;

    const checks = await getChecksByLernbereich(lernbereich);
    if (!Array.isArray(checks) || checks.length === 0) return;

    const checkByNummer = new Map();
    for (const check of checks) {
        checkByNummer.set(String(Number(check.Nummer)), check);
    }

    const tasks = ankerNodes.map(async (node) => {
        const nummer = node.dataset.nummer;
        const check = checkByNummer.get(nummer);
        if (!check) return;

        const beispielEl = node.querySelector(".check-anker__beispiel");
        if (beispielEl) await renderBeispiel(beispielEl, check);
    });

    await Promise.all(tasks);
}
