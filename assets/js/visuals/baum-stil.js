// Gemeinsame Optik der Plotly-Baumdiagramme, angeglichen an den HTML-Baum (aufgaben/runtime/baum.css):
// Knoten in Kartenfarbe, Linien in Textfarbe mit 70 % Deckkraft, Beschriftung in Textfarbe.
import { themeTextColor } from "./plotly-defaults.js?v=20261205-title-wrap";

export { themeTextColor };

export function themeCardSurfaceColor() {
    return getComputedStyle(document.documentElement).getPropertyValue("--card-surface-1").trim() || "#ffffff";
}

export function themeBaumLinienFarbe() {
    const text = themeTextColor();
    return /^#[0-9a-f]{6}$/i.test(text) ? `${text}b3` : text;
}
