// Aufgabenwahl im Kartenkopf (Training, Feynman): „Aufgabe 4 von 20“ öffnet „Zufällige Aufgabe“ und das
// Nummernraster, Reihenfolge wie in der Sammlung. Darstellung: .aufgabenwahl in cards.css.

/** enabledIndices (optional): nur diese 0-basierten Indizes sind wählbar. */
export function createAufgabenwahl({ total, current = -1, enabledIndices = null, onSelect, onRandom = null }) {
    const wahl = document.createElement("details");
    wahl.className = "aufgabenwahl";
    wahl.innerHTML = `
        <summary class="aufgabenwahl__knopf" title="Andere Aufgabe wählen"><span></span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></summary>
        <div class="menu aufgabenwahl__menue">
            <button class="menu__item" type="button"><i class="menu__icon fa-solid fa-shuffle" aria-hidden="true"></i><span>Zufällige Aufgabe</span></button>
            <div class="aufgabenwahl__raster" role="group" aria-label="Aufgabe auswählen"></div>
        </div>`;
    const zu = () => wahl.removeAttribute("open");

    const zufall = wahl.querySelector(".menu__item");
    if (typeof onRandom === "function") zufall.addEventListener("click", () => { zu(); onRandom(); });
    else zufall.remove();

    const waehlbar = Array.isArray(enabledIndices) ? new Set(enabledIndices) : null;
    const knoepfe = Array.from({ length: total }, (_, index) => {
        const knopf = document.createElement("button");
        knopf.type = "button";
        knopf.textContent = String(index + 1);
        knopf.setAttribute("aria-label", `Aufgabe ${index + 1}`);
        knopf.disabled = Boolean(waehlbar && !waehlbar.has(index));
        knopf.addEventListener("click", () => {
            zu();
            if (knopf.getAttribute("aria-pressed") !== "true") onSelect?.(index);
        });
        return knopf;
    });
    wahl.querySelector(".aufgabenwahl__raster").append(...knoepfe);

    // Nur solange offen lauschen: Mit jeder neuen Aufgabe entsteht eine neue Wahl
    const aussen = (event) => { if (!wahl.contains(event.target)) zu(); };
    wahl.addEventListener("toggle", () => {
        document[wahl.open ? "addEventListener" : "removeEventListener"]("pointerdown", aussen, true);
    });
    wahl.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || !wahl.open) return;
        event.preventDefault();
        event.stopPropagation();
        zu();
        wahl.querySelector("summary").focus();
    });

    const setCurrent = (currentIndex) => {
        knoepfe.forEach((knopf, index) => knopf.setAttribute("aria-pressed", String(index === currentIndex)));
        wahl.querySelector("summary > span").innerHTML = `Aufgabe ${currentIndex + 1} <small>von ${total}</small>`;
    };
    setCurrent(current);
    return { element: wahl, setCurrent };
}
