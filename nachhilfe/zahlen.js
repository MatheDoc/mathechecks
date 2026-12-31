// Zahlen in deutscher Schreibweise, gemeinsam für alle Checks.
const runde = (x, stellen, fest) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: stellen, minimumFractionDigits: fest ? stellen : 0, useGrouping: false }).format(x + 0);
export const glatt = (x, stellen = 2) => Math.abs(x * 10 ** stellen - Math.round(x * 10 ** stellen)) < 1e-7;
export const text = (x, stellen = 2, fest = false) => runde(x, stellen, fest).replace("-", "−");
export const tex = (x, stellen = 2, fest = false) => runde(x, stellen, fest).replace(",", "{,}");
export const gleich = (x, y) => (x === null || y === null ? x === y : Math.abs(x - y) < 1e-9);
