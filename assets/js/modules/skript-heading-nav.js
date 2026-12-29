// Skript: #check-N und die Check-Liste im Modulkopf springen zum Anfang des Check-Abschnitts; die Liste und die Werkzeuge
// (Tipps, Beispiel, Notizen) folgen dem Scrollen.
import { getChecksByLernbereich } from "../data/checks-repo.js?v=20261221-blatt";
import { bindeCheckListe, markiereCheck } from "./ui/check-liste.js?v=20261229-leiste";

// Der Check-Anker schließt seinen Abschnitt ab (docs/inhalte.md, „Gliederung nach Checks“), der Anfang ist die
// ###-Überschrift davor. Fehlt sie, bleibt der Anker selbst das Ziel.
function abschnittsAnfaenge(root) {
    const anfaenge = new Map();
    let anfang = null;
    root.querySelectorAll("h3, .check-anker[data-nummer]").forEach((node) => {
        if (node.matches("h3")) {
            anfang = node;
        } else {
            anfaenge.set(node, anfang || node);
            anfang = null;
        }
    });
    return anfaenge;
}

export function initSkriptHeadingNav({ root, lernbereich }) {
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
    let checks = [];
    const meldeCheck = () => {
        const check = checks.find((c) => String(c.check_id) === aktiv);
        if (check) window.dispatchEvent(new CustomEvent("check-stage:change", { detail: { checkId: aktiv, check } }));
    };
    const folge = () => {
        const grenze = scroller.getBoundingClientRect().top + scroller.clientHeight / 3;
        const erreicht = anker.filter(({ node }) => node.getBoundingClientRect().top <= grenze);
        const { checkId } = erreicht[erreicht.length - 1] || anker[0];
        if (checkId === aktiv) return;
        markiereCheck((aktiv = checkId));
        meldeCheck();
    };
    let geplant = false;
    scroller.addEventListener("scroll", () => {
        if (geplant) return;
        geplant = true;
        window.requestAnimationFrame(() => { geplant = false; folge(); });
    }, { passive: true });
    window.addEventListener("resize", folge);
    folge();
    getChecksByLernbereich(lernbereich).then((liste) => { checks = liste; meldeCheck(); }).catch(() => {});
}
