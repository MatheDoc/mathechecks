import { getChecksByLernbereich } from "../data/checks-repo.js?v=20261221-blatt";
import { fetchBeispielHtml } from "./beispiel-loader.js?v=20261127-venn";
import { initSkriptVisuals, refreshSkriptTables } from "./skript-visuals.js?v=20261223-tabellen";
import { modulUrl } from "./ui/modul-abschluss.js?v=20261226-warmup";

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
/*  Kasten: Titel, Beispiel, Weg zum Training                          */
/* ------------------------------------------------------------------ */

function createBeispiel(check) {
    const kasten = document.createElement("article");
    kasten.className = "beispiel";

    const titel = document.createElement("h4");
    titel.className = "beispiel__titel";
    const nummer = document.createElement("span");
    nummer.textContent = `Beispiel ${Number(check.Nummer)}`;
    titel.append(nummer, check.Schlagwort || check["Ich kann"] || "");

    const body = document.createElement("div");

    const fuss = document.createElement("div");
    fuss.className = "beispiel__fuss";
    const link = document.createElement("a");
    link.className = "knopf";
    link.href = modulUrl(check, "training");
    link.innerHTML = 'Zum Training <span aria-hidden="true">→</span>';
    link.setAttribute("aria-label", `Zum Training von Check ${Number(check.Nummer)}`);
    fuss.appendChild(link);

    kasten.append(titel, body, fuss);
    return { kasten, body };
}

/* ------------------------------------------------------------------ */
/*  Beispiel rendern (fetch Jekyll-processed HTML)                     */
/* ------------------------------------------------------------------ */

async function renderBeispiel(container, check) {
    try {
        const html = await fetchBeispielHtml(check, CHECK_ANKER_BEISPIEL_CACHE);
        if (!html.trim()) { container.hidden = true; return; }

        const { kasten, body } = createBeispiel(check);
        body.innerHTML = html;
        container.appendChild(kasten);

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
