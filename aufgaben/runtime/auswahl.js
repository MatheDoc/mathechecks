// Auswahl aus vorgegebenen Antworten (Platzhalter MC). Das <select> aus answers.js bleibt als Träger des Werts
// im Dokument, unsichtbar; hier entsteht die Bedienung daneben. Darstellung: feld.css.
//
// Der Inhalt entscheidet über die Form (docs/design-entwurf/entscheidungen.md):
//   genau zwei kurze Möglichkeiten   stehen offen da und sind direkt anklickbar (.auswahl--offen)
//   alles andere                     Feld zum Aufklappen (.auswahl--klapp)
// Der Platz für die längste Möglichkeit ist von Anfang an frei, und die Liste liegt über der Seite: Wählen
// verschiebt nichts.

const KURZ = 20;
const RAND = 12;
const BEJAHEND = /^(richtig|ja|wahr)$/i;

const latexVon = (option) => decodeURIComponent(option.dataset.latex || "") || option.textContent;
export const sichtlaenge = (text) => text.replace(/\\[a-z]+|\\[()]|[${}^_ ]/gi, "").length;

function knopf(klasse) {
    const node = document.createElement("button");
    node.type = "button";
    node.className = klasse;
    return node;
}

function waehle(select, wert) {
    if (select.disabled || select.value === wert) return;
    select.value = wert;
    zeigeAuswahl(select);
    select.dispatchEvent(new Event("change", { bubbles: true }));
}

function baueOffen(select, optionen) {
    const gruppe = document.createElement("span");
    gruppe.className = "auswahl auswahl--offen";
    gruppe.setAttribute("role", "group");
    gruppe.setAttribute("aria-label", "Antwort wählen");
    // Bejahung immer zuerst, damit die Knöpfe in jeder Teilaufgabe gleich liegen
    const geordnet = [...optionen].sort((a, b) => BEJAHEND.test(b.value) - BEJAHEND.test(a.value));
    geordnet.forEach((option) => {
        const node = knopf("auswahl__option");
        node.dataset.wert = option.value;
        node.textContent = latexVon(option);
        node.addEventListener("click", () => waehle(select, option.value));
        gruppe.appendChild(node);
    });
    return gruppe;
}

function pfeil() {
    const node = document.createElement("i");
    node.className = "fa-solid fa-chevron-down";
    node.setAttribute("aria-hidden", "true");
    return node;
}

// Unsichtbares Maß unter dem Klappfeld: Alle Möglichkeiten liegen übereinander und halten Breite und Höhe der
// größten frei. Das Feld selbst ist leer einzeilig wie jedes andere und wächst beim Wählen in diesen Platz.
function baueMass(gruppe, optionen) {
    const mass = document.createElement("span");
    mass.className = "auswahl__mass";
    mass.setAttribute("aria-hidden", "true");
    const texte = document.createElement("span");
    texte.className = "auswahl__texte";
    [{ value: "", textContent: "Auswählen", dataset: {} }, ...optionen].forEach((option) => {
        const text = document.createElement("span");
        text.dataset.wert = option.value;
        text.textContent = latexVon(option);
        texte.appendChild(text);
    });
    mass.append(texte, pfeil());
    const platz = document.createElement("span");
    platz.className = "auswahl-platz";
    gruppe.before(platz);
    platz.append(mass, gruppe);
}

function baueKlapp(select) {
    const feld = knopf("auswahl auswahl--klapp");
    feld.setAttribute("aria-haspopup", "listbox");
    feld.setAttribute("aria-expanded", "false");
    const text = document.createElement("span");
    text.className = "auswahl__text";
    feld.append(text, pfeil());
    feld.addEventListener("click", () => oeffneListe(select, feld));
    feld.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        oeffneListe(select, feld);
    });
    return feld;
}

// Reicht der Platz unter dem Feld nicht für die Liste, rückt die Karte so weit hoch, wie die Frage sichtbar bleibt.
function schaffePlatz(feld, bedarf) {
    const fehlt = bedarf - (window.innerHeight - feld.getBoundingClientRect().bottom - RAND);
    let rahmen = feld.parentElement;
    while (rahmen && !(rahmen.scrollHeight > rahmen.clientHeight && /auto|scroll/.test(getComputedStyle(rahmen).overflowY))) {
        rahmen = rahmen.parentElement;
    }
    rahmen ||= document.scrollingElement;
    const kante = Math.max(0, rahmen.getBoundingClientRect().top) + RAND;
    const frage = feld.closest(".qa-item") || feld;
    const weg = Math.min(fehlt, frage.getBoundingClientRect().top - kante);
    if (weg > 0) rahmen.scrollBy({ top: weg, behavior: "instant" });
}

const moeglichkeiten = (select) => select?.closest(".auswahl-platz")?.querySelectorAll(".auswahl__texte > [data-wert]") || [];

let schliesse = null;

function oeffneListe(select, feld) {
    const warOffen = feld.getAttribute("aria-expanded") === "true";
    schliesse?.();
    if (warOffen || select.disabled) return;

    const liste = document.createElement("div");
    liste.className = "auswahl-liste";
    liste.setAttribute("role", "listbox");
    liste.setAttribute("aria-label", "Antwort wählen");
    const eintraege = [...moeglichkeiten(select)].filter((text) => text.dataset.wert).map((text) => {
        const node = knopf("auswahl-liste__option");
        node.tabIndex = -1;
        node.setAttribute("role", "option");
        node.setAttribute("aria-selected", String(select.value === text.dataset.wert));
        // Die Formeln im Feld sind schon gesetzt
        node.append(...text.cloneNode(true).childNodes);
        node.addEventListener("click", () => {
            schliesse?.();
            feld.focus({ preventScroll: true });
            waehle(select, text.dataset.wert);
        });
        liste.appendChild(node);
        return node;
    });

    // Am <body>, damit keine scrollende Karte die Liste abschneidet
    document.body.appendChild(liste);
    const bedarf = Math.min(liste.scrollHeight, 440) + 6;
    schaffePlatz(feld, bedarf + 2);
    const f = feld.getBoundingClientRect();
    const unten = window.innerHeight - f.bottom - RAND;
    // Nach oben (letztes Feld der Karte): über der Frage, wenn die Liste dort ganz hinpasst
    const frage = feld.closest(".qa-item")?.getBoundingClientRect().top ?? f.top;
    const kante = frage - RAND >= bedarf ? frage : f.top;
    const oben = kante - RAND;
    const nachUnten = unten >= Math.min(bedarf, 260) || unten >= oben;
    liste.style.minWidth = `${f.width}px`;
    liste.style.maxHeight = `${Math.min(nachUnten ? unten : oben, 440)}px`;
    liste.style.left = `${Math.max(RAND, Math.min(f.left, document.documentElement.clientWidth - RAND - liste.offsetWidth))}px`;
    if (nachUnten) liste.style.top = `${f.bottom + 6}px`;
    else liste.style.bottom = `${window.innerHeight - kante + 6}px`;
    feld.setAttribute("aria-expanded", "true");
    (eintraege.find((node) => node.getAttribute("aria-selected") === "true") || eintraege[0])?.focus({ preventScroll: true });

    const aussen = (event) => {
        if (!liste.contains(event.target) && !feld.contains(event.target)) schliesse?.();
    };
    const taste = (event) => {
        const jetzt = eintraege.indexOf(document.activeElement);
        const ziel = {
            ArrowDown: Math.min(jetzt + 1, eintraege.length - 1),
            ArrowUp: Math.max(jetzt - 1, 0),
            Home: 0,
            End: eintraege.length - 1,
        }[event.key];
        if (ziel !== undefined) {
            event.preventDefault();
            eintraege[ziel].focus();
        } else if (event.key === "Escape" || event.key === "Tab") {
            // Escape schließt nur die Liste, nicht auch noch ein Werkzeug dahinter
            if (event.key === "Escape") event.preventDefault();
            event.stopPropagation();
            schliesse?.();
            feld.focus({ preventScroll: true });
        }
    };
    const gescrollt = (event) => {
        // Nachlaufende Scroll-Ereignisse zählen erst, wenn sich das Feld wirklich bewegt hat
        if (event.target !== liste && Math.abs(feld.getBoundingClientRect().top - f.top) > 4) schliesse?.();
    };
    const verkleinert = () => schliesse?.();
    document.addEventListener("pointerdown", aussen, true);
    document.addEventListener("scroll", gescrollt, true);
    window.addEventListener("resize", verkleinert);
    liste.addEventListener("keydown", taste);

    schliesse = () => {
        schliesse = null;
        document.removeEventListener("pointerdown", aussen, true);
        document.removeEventListener("scroll", gescrollt, true);
        window.removeEventListener("resize", verkleinert);
        liste.remove();
        feld.setAttribute("aria-expanded", "false");
    };
}

/** Überträgt Wert und Sperre des <select> auf die Bedienung. loesung: richtigen Wert zusätzlich hervorheben. */
export function zeigeAuswahl(select, { loesung = null } = {}) {
    const auswahl = select?.closest(".answer-field-group")?.querySelector(".auswahl");
    if (!auswahl) return;
    if (auswahl.matches(".auswahl--klapp")) {
        auswahl.disabled = select.disabled;
        const text = auswahl.querySelector(".auswahl__text");
        text.replaceChildren(...textDerMoeglichkeit(select, select.value));
        text.classList.toggle("ist-leer", select.value === "");
        return;
    }
    auswahl.querySelectorAll("[data-wert]").forEach((node) => {
        node.disabled = select.disabled;
        node.setAttribute("aria-pressed", String(node.dataset.wert === select.value));
        if (loesung !== null) node.classList.toggle("ist-loesung", node.dataset.wert === loesung);
    });
}

export const istOffeneAuswahl = (select) =>
    Boolean(select?.closest(".answer-field-group")?.querySelector(".auswahl--offen"));

/** Gesetzter Text (samt Formeln) einer Möglichkeit im Klappfeld, für das Lösungsschild. */
export function textDerMoeglichkeit(select, wert) {
    const text = [...moeglichkeiten(select)].find((node) => node.dataset.wert === wert);
    return text ? [...text.cloneNode(true).childNodes] : null;
}

/** Baut zu jedem <select class="answer-select"> die Bedienung. */
export function baueAuswahlen(root) {
    root.querySelectorAll("select.answer-select").forEach((select) => {
        const optionen = [...select.options].filter((option) => option.value !== "");
        const offen = optionen.length === 2 && optionen.every((option) => sichtlaenge(latexVon(option)) <= KURZ);
        select.hidden = true;
        select.after(offen ? baueOffen(select, optionen) : baueKlapp(select));
        const gruppe = select.closest(".answer-field-group");
        gruppe?.classList.add("answer-field-group--auswahl");
        if (gruppe && !offen) baueMass(gruppe, optionen);
        zeigeAuswahl(select);
    });
}
