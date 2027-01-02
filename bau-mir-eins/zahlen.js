// Zahlen in deutscher Schreibweise, als Text (keine Formeln).
const runde = (x, stellen) => Number(x.toFixed(stellen));
export const text = (x, stellen = 2) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: stellen, useGrouping: false }).format(runde(x, stellen) + 0).replace("-", "−");

// Rundet so, dass die Anzeige nie der Prüfung widerspricht: 3,996 wird neben der Grenze 4 nicht zu „4“.
export function genau(x, grenzen = [], stellen = 2) {
  for (; stellen < 8; stellen++) if (grenzen.every((g) => Math.abs(x - g) < 1e-9 || Math.sign(runde(x, stellen) - g) === Math.sign(x - g))) break;
  return text(x, stellen);
}
