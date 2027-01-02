// Prüft Terme, Lösungen, Gründe und die unerfüllbaren Runden: node bau-mir-eins/pruefe_ketten.js
import assert from "node:assert/strict";
import { lies, wert, nullstellen, positivAb0, maximum } from "./term.js";
import { genau } from "./zahlen.js";
import gewinn from "./ketten/gewinn.js";
import krankheitstest from "./ketten/krankheitstest.js";

const nah = (a, b) => assert(Math.abs(a - b) < 1e-6, `${a} statt ${b}`);

// Terme lesen
for (const [t, p] of [
  ["−(x−2)(x−8)", [-16, 10, -1]], ["G(x) = -x^2+10x-16", [-16, 10, -1]], ["-0,5x³", [0, 0, 0, -0.5]], ["2·(x-1)²", [2, -4, 2]], ["-x²", [0, 0, -1]],
  ["(x+1)/2", [0.5, 0.5]], ["1/2x", [0, 0.5]], ["3*-2x", [0, -6]], ["x(x-1)", [0, -1, 1]], ["(x-2)(x-8)(-x-1)", [-16, -6, 9, -1]], ["5", [5]], ["x-x", [0]], ["2 x ^ 3", [0, 0, 0, 2]],
]) { const e = lies(t); assert(e.p, `${t}: ${e.fehler}`); assert.equal(e.p.length, p.length, t); p.forEach((c, i) => nah(e.p[i], c)); }
for (const t of ["", "x+", "(x-2", "x-2)", "y²", "x^x", "1/x", "x/0", "2^^3", "()", "x^99", "*x", "1,2,3", "x²²"]) assert(lies(t).fehler, `${t} müsste ein Fehler sein`);

// Polynome untersuchen
assert.deepEqual(nullstellen(lies("(x-2)(x-8)²").p).map((x) => Math.round(x * 1e6) / 1e6), [2, 8]);
assert.equal(nullstellen(lies("x²+1").p).length, 0);
assert.deepEqual(positivAb0([5]), [[0, Infinity]]);
assert.equal(positivAb0(lies("(x-2)(x-8)(x-12)").p).length, 2);
nah(maximum(lies("-(x-2)(x-8)(x+1)").p, 2, 8).x, 3 + Math.sqrt(7));
assert.notEqual(genau(3.9959, [4]), "4");

for (const k of [gewinn, krankheitstest]) for (const z of k.zahlen) k.runden.forEach((r, i) => {
  const ort = `${k.id}, Runde ${i + 1}, ${JSON.stringify(z)}`;
  const passt = (o, gilt = r.gilt) => gilt.every((b) => k.bedingungen[b].pruefe(o, z));
  assert.equal(r.gruende.filter((g) => g.wahr).length, r.unmoeglich ? 1 : 0, `${ort}: wahrer Grund`);
  const texte = [k.auftrag(z), r.zwischen.text(z), ...r.gruende.flatMap((g) => [g.text(z), g.antwort(z, null), g.bild?.(z) ?? ""]), ...r.gilt.map((b) => k.bedingungen[b].text(z))];
  if (r.unmoeglich) texte.push(r.unmoeglich.text(z), r.unmoeglich.bild(z));
  else {
    const o = k.lies(r.loesung(z)).o;
    assert(passt(o), `${ort}: Lösung passt nicht`);
    texte.push(k.bild(o, z, null), ...r.gilt.map((b) => k.bedingungen[b].beiDir(o, z)));
    // Die neue Bedingung zwingt zum Umbau: Die Lösung davor genügt nicht mehr
    const davor = k.runden[i - 1];
    if (davor && !davor.unmoeglich) assert(!passt(k.lies(davor.loesung(z)).o), `${ort}: Lösung davor reicht schon`);
  }
  for (const t of texte) assert(!/undefined|NaN|null/.test(t), `${ort}: ${t}`);
});

// Gewinnfunktion: Links von der Mitte geht mit Grad 3 wirklich nicht. Jede Funktion mit der Gewinnzone hat die
// Form c(x−a)(x−b) oder c(x−a)(x−b)(x−d); alle d von −60 bis 60 und beide Vorzeichen.
for (const z of gewinn.zahlen) {
  let nurDiese = 0;
  const mitte = (z.a + z.b) / 2;
  for (const c of [-1, 1]) for (let d = -600; d <= 600; d++) {
    const o = lies(`${c}(x-${z.a})(x-${z.b})(x-(${d / 10}))`.replace(".", ",")).p;
    if (!gewinn.bedingungen.zone.pruefe(o, z)) continue;
    nurDiese++;
    assert(c < 0 && d <= 0 && gewinn.bedingungen.nichtMitte.pruefe(o, z) && !gewinn.bedingungen.links.pruefe(o, z), `c=${c}, d=${d / 10}`);
    assert(maximum(o, z.a, z.b).x > mitte);
  }
  assert.equal(nurDiese, 601);
  const zwei = lies(`(x-${z.a})(x-${z.b})(x-${z.b + 4})`).p;
  assert(gewinn.bedingungen.links.pruefe(zwei, z) && !gewinn.bedingungen.zone.pruefe(zwei, z) && wert(zwei, 0) < 0 && gewinn.runden[3].zwischen.pruefe(zwei, z));
}

// Krankheitstest: alle Tafeln mit der verlangten Zahl an Kranken durchprobieren
for (const z of krankheitstest.zahlen) {
  const alle = [];
  for (let kp = 0; kp <= z.kr; kp++) for (let gp = 0; gp <= 1000 - z.kr; gp++) alle.push({ kp, kn: z.kr - kp, gp, gn: 1000 - z.kr - gp });
  const erfuellt = (i) => alle.filter((o) => krankheitstest.runden[i].gilt.every((b) => krankheitstest.bedingungen[b].pruefe(o, z)));
  assert.equal(erfuellt(2).length, 0, "Runde 3 müsste unerfüllbar sein");
  assert(erfuellt(1).length > 0 && erfuellt(3).length > 1);
  const erlaubt = alle.filter((o) => krankheitstest.bedingungen.alarm.pruefe(o));
  assert.equal(Math.min(...erlaubt.map((o) => o.gp)), 40, "so wenige Fehlalarme wie erlaubt");
  assert(erfuellt(3).every((o) => o.gp < 10), "Nur weniger Fehlalarme helfen");
}

console.log("Alles in Ordnung.");
