// Kette Gewinnfunktion. Zahlen z: Gewinnzone von a bis b, größter Gewinn m. Das Objekt o ist ein Polynom (term.js).
import { lies, wert, nullstellen, positivAb0, maximum } from "../term.js?v=1";
import { text, genau } from "../zahlen.js?v=1";

const mitte = (z) => (z.a + z.b) / 2;
const nahe = (x, y) => Math.abs(x - y) < 1e-6;
const spitze = (o, z) => maximum(o, z.a, z.b);
const nurDiese = (o, z) => { const p = positivAb0(o); return p.length === 1 && nahe(p[0][0], z.a) && nahe(p[0][1], z.b); };
const innenPositiv = (o, z) => wert(o, z.a) > -1e-6 && wert(o, z.b) > -1e-6 && positivAb0(o).some(([l, r]) => l < z.a + 1e-6 && r > z.b - 1e-6);
const produkt = (...faktoren) => faktoren.reduce((p, q) => { const r = Array(p.length + q.length - 1).fill(0); p.forEach((c, i) => q.forEach((d, j) => { r[i + j] += c * d; })); return r; });
const mitFaktor = (k, ...stellen) => produkt([k], ...stellen.map((n) => [-n, 1]));
const zweiZonen = (z) => mitFaktor(1, z.a, z.b, z.b + 4);

/* ───────── Graph ───────── */

const B = 420, H = 300, RAND = { l: 46, r: 14, o: 14, u: 38 };
const schritt = (spanne, ziel) => { const s = spanne / ziel, e = 10 ** Math.floor(Math.log10(s)); return e * (s / e < 1.5 ? 1 : s / e < 3.5 ? 2 : s / e < 7.5 ? 5 : 10); };

// kurven: [{ o, art: "jetzt" | "vorher" | "zweite" }]; die erste bestimmt den Ausschnitt
function graph(kurven, z, beschreibung) {
  const o = kurven[0].o;
  const letzte = Math.max(z.b, ...nullstellen(o).filter((x) => x < 60));
  const xMax = letzte > z.b + 1e-6 ? letzte * 1.2 : z.b + 2;
  const stellen = Array.from({ length: 241 }, (_, i) => (xMax * i) / 240);
  const hoehen = kurven.filter((k) => k.art !== "vorher").map((k) => spitze(k.o, z).y);
  const hoch = Math.max(...hoehen) > 1e-9 ? Math.max(...hoehen) : Math.max(1, ...stellen.map((x) => Math.abs(wert(o, x))));
  const [oben, unten] = [hoch * 1.25, -hoch * 1.1];
  const px = (x) => RAND.l + (x / xMax) * (B - RAND.l - RAND.r);
  const py = (y) => RAND.o + ((oben - y) / (oben - unten)) * (H - RAND.o - RAND.u);
  const klemm = (y) => Math.max(unten * 3, Math.min(oben * 3, y));
  const linie = (p, xs = stellen) => xs.map((x) => `${px(x).toFixed(1)},${py(klemm(wert(p, x))).toFixed(1)}`).join(" ");
  const netz = [];
  const dx = Math.max(1, schritt(xMax, 8)), dy = schritt(oben - unten, 6);
  for (let x = dx; x <= xMax + 1e-9; x += dx) netz.push(`<line class="bm-netz" x1="${px(x)}" x2="${px(x)}" y1="${RAND.o}" y2="${H - RAND.u}"/><text x="${px(x)}" y="${H - RAND.u + 15}" text-anchor="middle">${text(x)}</text>`);
  for (let y = Math.ceil(unten / dy) * dy; y <= oben; y += dy) netz.push(`<line class="bm-netz" x1="${RAND.l}" x2="${B - RAND.r}" y1="${py(y)}" y2="${py(y)}"/><text x="${RAND.l - 6}" y="${py(y) + 4}" text-anchor="end">${text(y, 6)}</text>`);
  const zonen = positivAb0(o).filter(([l]) => l < xMax).map(([l, r]) => {
    const ende = Math.min(r, xMax), xs = [l, ...stellen.filter((x) => x > l && x < ende), ende];
    return `<polygon class="bm-zone" points="${px(l)},${py(0)} ${linie(o, xs)} ${px(ende)},${py(0)}"/>`;
  }).join("");
  const gipfel = (k) => { const s = spitze(k.o, z); return s.y > 1e-9 ? `<line class="bm-lot" x1="${px(s.x)}" x2="${px(s.x)}" y1="${py(s.y)}" y2="${py(0)}"/><circle class="bm-punkt" cx="${px(s.x)}" cy="${py(s.y)}" r="5"/>` : ""; };
  return `<svg class="bm-graph" viewBox="0 0 ${B} ${H}" role="img" aria-label="${beschreibung}">
    <defs><clipPath id="bm-feld"><rect x="${RAND.l}" y="${RAND.o}" width="${B - RAND.l - RAND.r}" height="${H - RAND.o - RAND.u}"/></clipPath></defs>
    ${netz.join("")}<line class="bm-achse" x1="${RAND.l}" x2="${B - RAND.r}" y1="${py(0)}" y2="${py(0)}"/><line class="bm-achse" x1="${RAND.l}" x2="${RAND.l}" y1="${RAND.o}" y2="${H - RAND.u}"/>
    <g clip-path="url(#bm-feld)">${zonen}${kurven.map((k) => `<polyline class="bm-kurve bm-kurve--${k.art}" points="${linie(k.o)}"/>`).reverse().join("")}${kurven.filter((k) => k.art !== "vorher").map(gipfel).join("")}</g>
    <text x="${B - RAND.r}" y="${H - 5}" text-anchor="end">Menge x in ME</text><text x="${RAND.l + 6}" y="${RAND.o + 10}">Gewinn in GE</text></svg>`;
}

/* ───────── Was die Seite über den Entwurf sagt ───────── */

const zonenText = (o) => {
  const p = positivAb0(o).map(([l, r]) => (r === Infinity ? (l < 1e-9 ? "überall" : `ab ${genau(l)}`) : `von ${genau(l)} bis ${genau(r)}`));
  return p.length ? `Gewinn ${p.join(" und ")}${p[0] === "überall" ? "" : " ME"}` : "nirgends Gewinn";
};
const hoeheText = (o, z) => `${genau(spitze(o, z).y, [z.m])} GE`;
const stelleText = (o, z) => (o.length === 1 ? "überall gleich viel Gewinn" : `bei ${genau(spitze(o, z).x, [mitte(z)])} ME`);

export default {
  id: "gewinn",
  titel: "Gewinnfunktion",
  thema: "Ganzrationale ökonomische Funktionen",
  modulseiten: "/lernbereiche/analysis/ganzrationale-oekonomische-funktionen/",
  check: 6,
  ding: "Deine Funktion",
  auftrag: () => "Erfinde eine Gewinnfunktion. x ist die Menge in ME, G(x) der Gewinn in GE. Die Funktion darf höchstens Grad 3 haben.",
  zahlen: [{ a: 2, b: 8, m: 18 }, { a: 4, b: 8, m: 12 }, { a: 1, b: 7, m: 27 }],

  leer: "",
  felder: (roh) => `<label class="bm-term"><span>G(x) =</span><input data-feld type="text" inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Term der Gewinnfunktion" value="${roh.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")}"></label>
    <div class="bm-tasten" role="group" aria-label="Zeichen einfügen">${["x", "²", "³", "(", ")", "+", "−"].map((t) => `<button type="button" class="bm-taste" data-taste="${t}">${t}</button>`).join("")}</div>`,
  rohAus: (root) => root.querySelector("[data-feld]").value,
  lies(roh) {
    const { p, fehler } = lies(roh);
    if (fehler) return { fehler };
    return p.length > 4 ? { fehler: `Deine Funktion hat Grad ${p.length - 1}. Erlaubt ist höchstens Grad 3.` } : { o: p };
  },
  bild: (o, z, vorher) => graph([{ o, art: "jetzt" }, ...(vorher ? [{ o: vorher, art: "vorher" }] : [])], z, `Graph deiner Funktion: ${zonenText(o)}`)
    + (vorher ? '<p class="bm-legende">Gestrichelt: deine Funktion davor</p>' : ""),

  bedingungen: {
    zone: { text: (z) => `Gewinn gibt es nur zwischen ${z.a} und ${z.b} ME, sonst nirgends (x ≥ 0).`, pruefe: nurDiese, beiDir: zonenText },
    hoehe: { text: (z) => `Der größte Gewinn beträgt ${z.m} GE.`, pruefe: (o, z) => Math.abs(spitze(o, z).y - z.m) <= 0.005, beiDir: hoeheText },
    nichtMitte: { text: (z) => `Der größte Gewinn zwischen ${z.a} und ${z.b} ME liegt nicht bei ${mitte(z)} ME.`, pruefe: (o, z) => o.length > 1 && !nahe(spitze(o, z).x, mitte(z)), beiDir: stelleText },
    links: { text: (z) => `Der größte Gewinn zwischen ${z.a} und ${z.b} ME liegt links von ${mitte(z)} ME.`, pruefe: (o, z) => o.length > 1 && spitze(o, z).x < mitte(z) - 1e-6, beiDir: stelleText },
  },

  // moeglich: false heißt, dass „Geht nicht“ stimmt; der wahre Grund trägt wahr: true
  runden: [
    {
      gilt: ["zone"],
      zwischen: { text: (z) => `Bau erst irgendeine Funktion mit den Nullstellen ${z.a} und ${z.b}.`, pruefe: (o, z) => { const n = nullstellen(o); return [z.a, z.b].every((s) => n.some((x) => nahe(x, s))); } },
      loesung: (z) => `−(x−${z.a})(x−${z.b})`,
      gruende: [
        { text: () => "Wer mehr verkauft, macht immer mehr Gewinn.", antwort: () => "Hier nicht.", bild: (z) => graph([{ o: mitFaktor(-1, z.a, z.b), art: "zweite" }], z, "Eine Gewinnkurve, die nach ihrem höchsten Punkt wieder fällt") },
        { text: () => "Zwei Nullstellen legen noch keine Funktion fest.", antwort: () => "Das stimmt. Gesucht ist irgendeine, die passt." },
        { text: () => "Bei 0 ME müsste der Gewinn 0 GE sein.", antwort: () => "Fixkosten fallen auch bei 0 ME an." },
      ],
    },
    {
      gilt: ["zone", "hoehe"],
      zwischen: { text: () => "Bau erst noch eine andere Funktion mit dieser Gewinnzone.", pruefe: (o, z, vorher) => nurDiese(o, z) && !(vorher && vorher.length === o.length && o.every((c, i) => nahe(c, vorher[i]))) },
      loesung: (z) => `−${z.m / ((z.b - z.a) / 2) ** 2}(x−${z.a})(x−${z.b})`,
      gruende: [
        { text: () => "Die Gewinnzone legt den größten Gewinn schon fest.", antwort: () => "Diese beiden haben dieselbe Gewinnzone.", bild: (z) => graph([{ o: mitFaktor(-1.6, z.a, z.b), art: "zweite" }, { o: mitFaktor(-0.7, z.a, z.b), art: "zweite" }], z, "Zwei verschieden hohe Kurven mit derselben Gewinnzone") },
        { text: () => "Wird die Kurve höher, wird auch die Gewinnzone breiter.", antwort: () => "Wenn man die Kurve nach oben schiebt, stimmt das." },
        { text: (z) => `Mit Nullstellen bei ${z.a} und ${z.b} kann der Gewinn höchstens ${((z.b - z.a) / 2) ** 2} GE sein.`, antwort: (z) => `Bei −(x−${z.a})(x−${z.b}) stimmt das.` },
      ],
    },
    {
      gilt: ["zone", "nichtMitte"],
      zwischen: { text: () => "Bau erst irgendeine Funktion mit drei verschiedenen Nullstellen.", pruefe: (o) => nullstellen(o).length === 3 },
      loesung: (z) => `−(x−${z.a})(x−${z.b})(x+1)`,
      gruende: [
        { text: () => "Der größte Gewinn liegt immer genau in der Mitte der Gewinnzone.", antwort: () => "Für Parabeln stimmt das." },
        { text: () => "Dann gäbe es eine zweite Gewinnzone.", antwort: () => "Hier gibt es nur eine.", bild: (z) => graph([{ o: mitFaktor(-1, z.a, z.b, -1), art: "zweite" }], z, "Eine unsymmetrische Gewinnkurve mit nur einer Gewinnzone") },
        { text: () => "Dann verschiebt sich auch die Gewinnzone.", antwort: () => "Wenn man die ganze Kurve zur Seite schiebt, stimmt das." },
      ],
    },
    {
      gilt: ["zone", "links"],
      unmoeglich: { text: (z) => `Das geht nicht. Hier liegt der größte Gewinn zwischen ${z.a} und ${z.b} ME links von ${mitte(z)} ME, aber weiter rechts beginnt eine zweite Gewinnzone.`, bild: (z) => graph([{ o: zweiZonen(z), art: "zweite" }], z, "Eine Kurve mit zwei Gewinnzonen") },
      zwischen: { text: (z) => `Bau erst eine Funktion, bei der das zwischen ${z.a} und ${z.b} ME klappt. Was außerhalb passiert, ist noch egal.`, pruefe: (o, z) => innenPositiv(o, z) && spitze(o, z).x < mitte(z) - 1e-6 },
      gruende: [
        { text: () => "Der größte Gewinn liegt immer genau in der Mitte der Gewinnzone.", antwort: (z, vorher) => (vorher ? `Bei deiner Funktion davor liegt er ${stelleText(vorher, z)}.` : "Für Parabeln stimmt das.") },
        { text: () => "Dann gäbe es eine zweite Gewinnzone.", wahr: true, antwort: () => "Genau. So sieht es dann aus." },
        { text: () => "Dann wäre der Gewinn bei 0 ME positiv.", antwort: () => "Hier ist er bei 0 ME negativ.", bild: (z) => graph([{ o: zweiZonen(z), art: "zweite" }], z, "Eine Kurve mit negativem Wert bei 0 und zwei Gewinnzonen") },
      ],
    },
  ],
};
