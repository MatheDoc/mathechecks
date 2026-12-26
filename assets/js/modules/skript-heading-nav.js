// Skript: Die Check-Liste der Leiste springt zum Beispiel eines Checks (.check-anker) und folgt dem Scrollen.
import { bindeCheckListe, markiereCheck } from "./ui/check-liste.js?v=20261226-rahmen";

function ensureSkriptContentContainer(root) {
    const vorhanden = root.querySelector(":scope > .mod-script-content");
    if (vorhanden) return vorhanden;
    const container = document.createElement("div");
    container.className = "mod-script-content";
    container.append(...root.childNodes);
    root.appendChild(container);
    return container;
}

export function initSkriptHeadingNav({ root }) {
    if (!root) return;
    const inhalt = ensureSkriptContentContainer(root);
    const scroller = document.querySelector(".mod-main");
    const idJeNummer = new Map(
        Array.from(document.querySelectorAll("#check-liste .check-wahl")).map((link) => [link.dataset.nummer, link.dataset.checkId])
    );
    const anker = Array.from(inhalt.querySelectorAll(".check-anker[data-nummer]"))
        .map((node) => ({ node, checkId: idJeNummer.get(node.dataset.nummer) }))
        .filter((eintrag) => eintrag.checkId);
    if (!anker.length || !scroller) return;

    bindeCheckListe({
        ziele: new Map(anker.map(({ node, checkId }) => [checkId, `#${node.id}`])),
        onWahl: (checkId) => {
            const { node } = anker.find((eintrag) => eintrag.checkId === checkId);
            const top = scroller.scrollTop + node.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 12;
            scroller.scrollTo({ top, behavior: "smooth" });
            window.history.replaceState(null, "", `#${node.id}`);
        },
    });

    // Gewählt ist der letzte Check, dessen Beispiel das obere Drittel erreicht hat (davor: der erste).
    let aktiv = "";
    const folge = () => {
        const grenze = scroller.getBoundingClientRect().top + scroller.clientHeight / 3;
        const erreicht = anker.filter(({ node }) => node.getBoundingClientRect().top <= grenze);
        const { checkId } = erreicht[erreicht.length - 1] || anker[0];
        if (checkId !== aktiv) markiereCheck((aktiv = checkId));
    };
    let geplant = false;
    scroller.addEventListener("scroll", () => {
        if (geplant) return;
        geplant = true;
        window.requestAnimationFrame(() => { geplant = false; folge(); });
    }, { passive: true });
    window.addEventListener("resize", folge);
    folge();
}
