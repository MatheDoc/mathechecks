// Ganzrationale Funktionen: Term lesen und untersuchen. Ein Polynom ist die Liste seiner Koeffizienten, [c0, c1, c2, c3].
const HOCH = "⁰¹²³⁴⁵⁶⁷⁸⁹";

const kuerze = (p) => { const q = [...p]; while (q.length > 1 && Math.abs(q.at(-1)) < 1e-12) q.pop(); return q; };
const plus = (p, q, f = 1) => kuerze(Array.from({ length: Math.max(p.length, q.length) }, (_, i) => (p[i] ?? 0) + f * (q[i] ?? 0)));
const mal = (p, q) => { const r = Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => { r[i + j] += a * b; })); return kuerze(r); };

// Liest etwa „−2(x−2)(x−8)“ oder „G(x) = -0,5x^3 + 4x²“. Ergebnis: { p } oder { fehler }.
export function lies(eingabe) {
  const t = eingabe.toLowerCase().replace(/\s/g, "").replace(/^(g\(x\)|g|y)=/, "")
    .replace(/[−–—]/g, "-").replace(/[·×⋅]/g, "*").replace(/:/g, "/").replace(/\*\*/g, "^")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (z) => `^${HOCH.indexOf(z)}`).replace(/\[/g, "(").replace(/\]/g, ")");
  if (!t) return { fehler: "Gib zuerst einen Term ein." };
  const fremd = t.match(/[^0-9x+\-*/^().,]/);
  if (fremd) return { fehler: `Mit „${fremd[0]}“ kann ich nichts anfangen. Erlaubt sind Zahlen, x, Klammern und Rechenzeichen.` };
  let i = 0;
  const halt = (grund) => { throw new Error(grund); };
  const fehlt = () => halt(i < t.length ? `Vor „${t[i].replace("-", "−")}“ fehlt etwas.` : "Am Ende des Terms fehlt etwas.");

  function summe() {
    let p = produkt();
    while (t[i] === "+" || t[i] === "-") { const f = t[i++] === "+" ? 1 : -1; p = plus(p, produkt(), f); }
    return p;
  }
  function produkt() {
    if (t[i] === "-") { i++; return mal([-1], produkt()); }
    if (t[i] === "+") { i++; return produkt(); }
    let p = potenz();
    for (;;) {
      if (t[i] === "*") { i++; p = mal(p, faktor()); }
      else if (t[i] === "/") {
        i++;
        const q = faktor();
        if (q.length > 1) halt("Durch x zu teilen ergibt keine ganzrationale Funktion.");
        if (q[0] === 0) halt("Durch 0 kann man nicht teilen.");
        p = mal(p, [1 / q[0]]);
      } else if (i < t.length && /[0-9x(,.]/.test(t[i])) p = mal(p, potenz());
      else return p;
      if (p.length > 30) halt("Der Grad ist zu hoch.");
    }
  }
  const faktor = () => (t[i] === "-" ? (i++, mal([-1], faktor())) : potenz());
  function potenz() {
    const p = atom();
    if (t[i] !== "^") return p;
    const n = t.slice(++i).match(/^(\d+|\(\d+\))/);
    if (!n) halt("Als Hochzahl geht nur eine natürliche Zahl.");
    i += n[0].length;
    const k = Number(n[0].replace(/[()]/g, ""));
    if (k > 9) halt("Der Grad ist zu hoch.");
    if (t[i] === "^") halt("Hier stehen zwei Hochzahlen hintereinander.");
    let r = [1];
    for (let j = 0; j < k; j++) r = mal(r, p);
    return r;
  }
  function atom() {
    if (t[i] === "x") { i++; return [0, 1]; }
    if (t[i] === "(") {
      i++;
      const p = summe();
      if (t[i] !== ")") halt("Eine Klammer ist nicht geschlossen.");
      i++;
      return p;
    }
    const z = t.slice(i).match(/^\d+([.,]\d+)?/);
    if (!z) fehlt();
    i += z[0].length;
    return [Number(z[0].replace(",", "."))];
  }
  try {
    const p = summe();
    if (i < t.length) halt(t[i] === ")" ? "Eine Klammer zu viel ist geschlossen." : `Bei „${t[i]}“ komme ich nicht weiter.`);
    if (!p.every(Number.isFinite)) halt("Die Zahlen sind zu groß.");
    return { p };
  } catch (e) {
    return { fehler: e.message };
  }
}

export const wert = (p, x) => p.reduceRight((s, c) => s * x + c, 0);
const ableitung = (p) => (p.length > 1 ? p.slice(1).map((c, i) => c * (i + 1)) : [0]);

// Alle reellen Nullstellen, aufsteigend. Zwischen den Extremstellen ist p monoton, dort wird halbiert.
export function nullstellen(p) {
  if (p.length < 2) return [];
  if (p.length === 2) return [-p[0] / p[1]];
  const grenze = 1 + Math.max(...p.slice(0, -1).map((c) => Math.abs(c / p.at(-1))));
  const null0 = (x) => Math.abs(wert(p, x)) <= 1e-10 * p.reduce((s, c, i) => s + Math.abs(c) * Math.abs(x) ** i, 0);
  const ecken = [-grenze, ...nullstellen(ableitung(p)).filter((x) => Math.abs(x) < grenze), grenze];
  const n = ecken.slice(1, -1).filter(null0);
  for (let i = 1; i < ecken.length; i++) {
    let [l, r] = [ecken[i - 1], ecken[i]];
    if (n.includes(l) || n.includes(r) || wert(p, l) * wert(p, r) >= 0) continue;
    for (let k = 0; k < 200; k++) { const m = (l + r) / 2; if (wert(p, l) * wert(p, m) <= 0) r = m; else l = m; }
    n.push((l + r) / 2);
  }
  return n.sort((a, b) => a - b).filter((x, i, alle) => !i || x - alle[i - 1] > 1e-9);
}

// Intervalle [von, bis] in x ≥ 0, in denen p positiv ist; bis kann Infinity sein.
export function positivAb0(p) {
  const ecken = [0, ...nullstellen(p).filter((x) => x > 1e-9), Infinity];
  const probe = (l, r) => (r === Infinity ? l + 1 : (l + r) / 2);
  return ecken.slice(1).map((r, i) => [ecken[i], r]).filter(([l, r]) => wert(p, probe(l, r)) > 0);
}

// Größter Wert auf [a, b]: { x, y }
export function maximum(p, a, b) {
  return [a, b, ...nullstellen(ableitung(p)).filter((x) => x > a && x < b)].map((x) => ({ x, y: wert(p, x) })).reduce((m, k) => (k.y > m.y ? k : m));
}
