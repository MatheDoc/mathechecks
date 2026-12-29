// Skript: Formeln, die breiter sind als die Zeile.
// Abgesetzte Formeln brechen um (.formel-umbruch): Formeln, die mit \quad nebeneinanderstehen, kommen untereinander,
// Gleichungsketten brechen vor „=“, „≈“ usw. Was danach noch zu breit ist (ausgerichtete Rechnungen, Matrizen), scrollt
// für sich, ebenso lange Formeln im Fließtext (.formel-breit). Aussehen: skript.css, Schattierung am Rand: shared.css.
const ABSTAND_AB_EM = 1;

function istAbstand(knoten) {
    const leer = knoten.matches("mjx-mspace") ? knoten : knoten.matches("mjx-mstyle") && knoten.children.length === 1 ? knoten.querySelector(":scope > mjx-mspace") : null;
    return Boolean(leer) && parseFloat(leer.style.width) >= ABSTAND_AB_EM;
}

// Relationszeichen erkennt man am Abstand, den MathJax davor setzt; ein Minus direkt nach „=“ hat ihn auch.
const istRelation = (knoten) => Boolean(knoten?.matches('mjx-mo[space="4"]'));

// Einmal je Formel: Gruppen (zwischen den Abständen) aus Teilen (zwischen den Relationen). Ohne .formel-umbruch wirkungslos.
function teile(formel) {
    if (formel.dataset.geteilt) return;
    formel.dataset.geteilt = "1";
    const mathe = formel.querySelector(":scope > mjx-math");
    if (!mathe) return;
    const knoten = Array.from(mathe.children);
    if (!knoten.some((k, i) => istAbstand(k) || (i > 0 && istRelation(k)))) return;
    let gruppe = null;
    let teil = null;
    knoten.forEach((k, i) => {
        if (istAbstand(k)) {
            k.classList.add("formel-abstand");
            gruppe = null;
            return;
        }
        if (!gruppe) {
            gruppe = document.createElement("span");
            gruppe.className = "formel-gruppe";
            k.before(gruppe);
            teil = null;
        }
        if (!teil || (istRelation(k) && !istRelation(knoten[i - 1]))) {
            teil = document.createElement("span");
            teil.className = "formel-teil";
            gruppe.append(teil);
        }
        teil.append(k);
    });
}

function markiere(root) {
    const formeln = Array.from(root.querySelectorAll("mjx-container")).filter((formel) => !formel.closest("table, .skript-widget"));
    const abgesetzt = formeln.filter((formel) => formel.getAttribute("display") === "true");
    const imText = formeln.filter((formel) => formel.getAttribute("display") !== "true");

    formeln.forEach((formel) => formel.classList.remove("formel-breit", "formel-umbruch"));
    const lang = abgesetzt.filter((formel) => formel.scrollWidth > formel.clientWidth + 1);
    const breit = imText.filter((formel) => {
        const zeile = formel.closest("p, li, h1, h2, h3, h4, div");
        return zeile && formel.getBoundingClientRect().width > zeile.clientWidth - parseFloat(getComputedStyle(zeile).paddingLeft);
    });
    lang.forEach((formel) => {
        teile(formel);
        formel.classList.add("formel-umbruch");
    });
    breit.forEach((formel) => formel.classList.add("formel-breit"));
}

export function initSkriptFormeln(root) {
    if (!root) return;
    let breite = 0;
    new ResizeObserver(([eintrag]) => {
        const neu = Math.round(eintrag.contentRect.width);
        if (neu === breite) return;
        breite = neu;
        markiere(root);
    }).observe(root);
}
