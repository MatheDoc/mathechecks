// Zahlformat der Plattform (Konvention seit 2026-12-15, Gegenstück zu aufgaben/core/typografie.py):
// Dezimalkomma, Tausendergruppen ab vier Stellen mit geschütztem Leerzeichen (7 770,27), nie mit Punkt.
// In LaTeX: Komma als {,}, Gruppen mit \, (7\,770{,}27).

export const NBSP = " ";

// Wie Intl.NumberFormat("de-DE", optionen), aber mit geschütztem Leerzeichen statt Tausenderpunkt.
export function zahlFormat(optionen = {}) {
    const intl = new Intl.NumberFormat("de-DE", { ...optionen, useGrouping: true });
    return { format: (wert) => intl.format(wert).replace(/\./g, NBSP) };
}

// Kurzform für eine einzelne Zahl.
export function zahlDe(wert, optionen = {}) {
    return zahlFormat(optionen).format(wert);
}

// Formatierte Zahl (aus zahlFormat) für LaTeX: 7 770,27 -> 7\,770{,}27.
export function zahlTex(formatiert) {
    return String(formatiert).replace(",", "{,}").replace(/ /g, "\\,");
}

// Dezimalkomma in den Formeln eines Textes (\(…\), $…$): 9,4 -> 9{,}4, sonst setzt MathJax eine Lücke hinter
// das Komma. Auswahlantworten der Aufgaben-Exporte enthalten keine {,}, weil Klammern das Cloze-Format stören.
// Aufzählungen mit Leerzeichen (\lbrace 1, 3 \rbrace) bleiben unverändert.
export function dezimalkommaInFormeln(text) {
    return String(text ?? "").replace(/\\\([\s\S]*?\\\)|\$[^$]*\$/g, (formel) => formel.replace(/(\d),(?=\d)/g, "$1{,}"));
}

// Zahl als Text ("3090,77", "-12500") gruppieren; anderes bleibt unverändert.
export function gruppiereZahltext(text) {
    const s = String(text ?? "");
    const m = s.match(/^([-−]?)(\d+)((?:,\d+)?)$/);
    if (!m || m[2].length < 4) return s;
    return m[1] + m[2].replace(/\B(?=(\d{3})+(?!\d))/g, NBSP) + m[3];
}
