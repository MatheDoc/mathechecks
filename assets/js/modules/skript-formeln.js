// Skript: Formeln im Fließtext, die breiter sind als die Zeile, bekommen eine eigene Bildlaufleiste
// (.formel-breit, skript.css), statt über den Rand zu ragen. Abgesetzte Formeln regelt das CSS allein.
function markiere(root) {
    const formeln = Array.from(root.querySelectorAll('mjx-container:not([display="true"])'))
        .filter((formel) => !formel.closest("table, .skript-widget"));
    formeln.forEach((formel) => formel.classList.remove("formel-breit"));
    const breit = formeln.filter((formel) => {
        const zeile = formel.closest("p, li, h1, h2, h3, h4, div");
        return zeile && formel.getBoundingClientRect().width > zeile.clientWidth - parseFloat(getComputedStyle(zeile).paddingLeft);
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
