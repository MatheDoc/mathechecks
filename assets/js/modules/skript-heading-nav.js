// Skript: #check-N und die Check-Liste der Leiste springen zum Anfang des Check-Abschnitts; die Liste folgt dem Scrollen.
import { bindeCheckListe, markiereCheck } from "./ui/check-liste.js?v=20261227-umbau";

// Der Check-Anker schließt seinen Abschnitt ab (docs/inhalte.md, „Gliederung nach Checks“). Der Anfang ist die ###-Überschrift
// davor. Skripte ohne diese Gliederung: bei mehreren oder keinen ### die ##-Überschrift, ohne Überschrift der Anker selbst.
function abschnittsAnfaenge(root) {
    const anfaenge = new Map();
    let block = null;
    let unter = [];
    root.querySelectorAll("h2, h3, .check-anker[data-nummer]").forEach((node) => {
        if (node.matches("h2")) {
            block = node;
            unter = [];
        } else if (node.matches("h3")) {
            if (!/^(Exkurs|Beispiel)/.test(node.textContent.trim())) unter.push(node);
        } else {
            anfaenge.set(node, (unter.length === 1 ? unter[0] : block || unter[0]) || node);
            block = null;
            unter = [];
        }
    });
    return anfaenge;
}

export function initSkriptHeadingNav({ root }) {
    if (!root) return;
    const scroller = document.querySelector(".mod-main");
    const idJeNummer = new Map(
        Array.from(document.querySelectorAll("#check-liste .check-wahl")).map((link) => [link.dataset.nummer, link.dataset.checkId])
    );
    // Das Sprungziel #check-N wandert vom Anker an den Anfang des Abschnitts.
    const anker = Array.from(abschnittsAnfaenge(root), ([ende, node]) => {
        const { id } = ende;
        ende.removeAttribute("id");
        node.id = id;
        return { node, checkId: idJeNummer.get(ende.dataset.nummer) };
    })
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

    // Gewählt ist der letzte Check, dessen Abschnitt das obere Drittel erreicht hat (davor: der erste).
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
