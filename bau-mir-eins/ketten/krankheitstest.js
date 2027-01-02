// Kette Krankheitstest. Zahlen z: s % der Kranken werden mindestens erkannt, kr Kranke unter 1000 Personen, am Ende
// sind mindestens w % der Positiven krank. Das Objekt o ist die Tafel { kp, kn, gp, gn } (krank/gesund, positiv/negativ).
import { text, genau } from "../zahlen.js?v=1";

const ALLE = 1000;
const krank = (o) => o.kp + o.kn, gesund = (o) => o.gp + o.gn, positiv = (o) => o.kp + o.gp;
const anteil = (teil, ganzes, wovon, ...grenzen) => (ganzes ? `${text(teil)} von ${text(ganzes)} ${wovon}, ${teil && teil < ganzes ? "also" : "das sind"} ${genau((teil / ganzes) * 100, grenzen, 1)} %` : `keine ${wovon}`);
const person = (n, eine, viele) => `${n} ${n === 1 ? eine : viele}`;

function punkte(o) {
  const gruppen = [["kp", "krank, positiv"], ["kn", "krank, negativ"], ["gp", "gesund, positiv (Fehlalarm)"], ["gn", "gesund, negativ"]];
  const arten = gruppen.flatMap(([g]) => Array(o[g]).fill(g));
  const flaeche = gruppen.map(([g]) => `<path class="bm-${g}" d="${arten.map((a, i) => (a === g ? `M${(i % 40) * 10 + 1} ${Math.floor(i / 40) * 10 + 1}h8v8h-8z` : "")).join("")}"/>`).join("");
  return `<svg class="bm-punkte" viewBox="0 0 400 250" role="img" aria-label="1000 Personen: ${gruppen.map(([g, n]) => `${o[g]} ${n}`).join(", ")}">${flaeche}</svg>
    <ul class="bm-gruppen">${gruppen.map(([g, n]) => `<li><svg viewBox="0 0 8 8" aria-hidden="true"><path class="bm-${g}" d="M0 0h8v8H0z"/></svg><span><b>${o[g]}</b> ${n}</span></li>`).join("")}</ul>`;
}

const tafel = (kp, kn, gp) => ({ kp, kn, gp, gn: ALLE - kp - kn - gp });
const erkannt = (z) => Math.ceil((z.kr * z.s) / 100);
const feld = (name, label, roh) => `<td><input data-feld="${name}" type="text" inputmode="numeric" autocomplete="off" aria-label="${label}" value="${/^\d*$/.test(roh[name]) ? roh[name] : ""}"></td>`;
const zahl = (t) => (/^\d+$/.test(t.trim()) ? Number(t) : null);
const summe = (...w) => (w.includes(null) ? "" : w.reduce((a, b) => a + b, 0));

export default {
  id: "krankheitstest",
  titel: "Krankheitstest",
  thema: "Bedingte Wahrscheinlichkeiten",
  modulseiten: "/lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/",
  check: 5,
  ding: "Deine Tafel",
  auftrag: () => "Erfinde die Ergebnisse eines Krankheitstests bei 1000 Personen. „Positiv“ heißt: Der Test meldet die Krankheit. Das kann auch falsch sein.",
  zahlen: [{ s: 90, kr: 10, w: 80 }, { s: 80, kr: 20, w: 75 }, { s: 95, kr: 15, w: 80 }],

  leer: { kp: "", kn: "", gp: "" },
  felder: (roh) => `<table class="bm-tafel"><thead><tr><td></td><th scope="col">krank</th><th scope="col">gesund</th><th scope="col">Summe</th></tr></thead><tbody>
    <tr><th scope="row">positiv</th>${feld("kp", "krank und positiv", roh)}${feld("gp", "gesund und positiv", roh)}<td data-summe="p"></td></tr>
    <tr><th scope="row">negativ</th>${feld("kn", "krank und negativ", roh)}<td data-summe="gn"></td><td data-summe="n"></td></tr>
    <tr><th scope="row">Summe</th><td data-summe="k"></td><td data-summe="g"></td><td>1000</td></tr></tbody></table>
    <p class="bm-legende">Das Feld „gesund und negativ“ füllt sich von selbst auf 1000 auf.</p>`,
  rohAus: (root) => Object.fromEntries([...root.querySelectorAll("[data-feld]")].map((f) => [f.dataset.feld, f.value.trim()])),
  // Summen beim Tippen mitführen
  rechneMit(root, roh) {
    const [kp, kn, gp] = [zahl(roh.kp), zahl(roh.kn), zahl(roh.gp)];
    const k = summe(kp, kn), rest = k === "" || gp === null ? null : ALLE - k - gp, passt = rest !== null && rest >= 0;
    const werte = { k, p: summe(kp, gp), gn: passt ? rest : "", g: k === "" || k > ALLE ? "" : ALLE - k, n: passt ? kn + rest : "" };
    for (const [n, w] of Object.entries(werte)) root.querySelector(`[data-summe="${n}"]`).textContent = w;
  },
  lies(roh) {
    const [kp, kn, gp] = [zahl(roh.kp), zahl(roh.kn), zahl(roh.gp)];
    if ([kp, kn, gp].includes(null)) return { fehler: "Trag in alle drei Felder eine Anzahl ein, also eine ganze Zahl ab 0." };
    return kp + kn + gp > ALLE ? { fehler: `Das sind schon ${kp + kn + gp} Personen, es gibt aber nur 1000.` } : { o: tafel(kp, kn, gp) };
  },
  bild: (o) => punkte(o),

  bedingungen: {
    erkannt: { text: (z) => `Mindestens ${z.s} % der Kranken sind positiv.`, pruefe: (o, z) => krank(o) > 0 && o.kp * 100 >= z.s * krank(o), beiDir: (o, z) => anteil(o.kp, krank(o), "Kranken", z.s) },
    alarm: { text: () => "4 % bis 5 % der Gesunden sind positiv.", pruefe: (o) => gesund(o) > 0 && o.gp * 100 >= 4 * gesund(o) && o.gp * 100 <= 5 * gesund(o), beiDir: (o) => anteil(o.gp, gesund(o), "Gesunden", 4, 5) },
    meistGesund: { text: () => "Mehr als die Hälfte der Positiven ist gesund.", pruefe: (o) => o.gp > o.kp, beiDir: (o) => anteil(o.gp, positiv(o), "Positiven", 50) },
    selten: { text: (z) => `Genau ${text(z.kr / 10)} % aller Personen sind krank.`, pruefe: (o, z) => krank(o) === z.kr, beiDir: (o) => `${person(krank(o), "Kranker", "Kranke")} unter 1000, also ${text(krank(o) / 10)} %` },
    halb: { text: () => "Mindestens die Hälfte der Positiven ist krank.", pruefe: (o) => positiv(o) > 0 && o.kp >= o.gp, beiDir: (o) => anteil(o.kp, positiv(o), "Positiven", 50) },
    wenigAlarm: { text: () => "Höchstens 5 % der Gesunden sind positiv, aber mindestens eine Person.", pruefe: (o) => o.gp >= 1 && o.gp * 100 <= 5 * gesund(o), beiDir: (o) => anteil(o.gp, gesund(o), "Gesunden", 5) },
    meistKrank: { text: (z) => `Mindestens ${z.w} % der Positiven sind krank.`, pruefe: (o, z) => positiv(o) > 0 && o.kp * 100 >= z.w * positiv(o), beiDir: (o, z) => anteil(o.kp, positiv(o), "Positiven", z.w) },
  },

  runden: [
    {
      gilt: ["erkannt", "alarm"],
      zwischen: { text: () => "Nimm erst 500 Kranke und 500 Gesunde und kümmere dich nur um die Kranken.", pruefe: (o, z) => krank(o) === 500 && o.kp * 100 >= z.s * 500 },
      loesung: (z) => ({ kp: String(5 * z.s), kn: String(500 - 5 * z.s), gp: "25" }),
      gruende: [
        { text: () => "Man kann nicht wissen, wie viele Personen krank sind.", antwort: () => "Das legst du fest." },
        { text: () => "4 % bis 5 % geht nicht auf, es gibt nur ganze Personen.", antwort: () => "Bei 100 Gesunden sind es 4 oder 5 Personen." },
        { text: () => "Die beiden Anteile müssen zusammen 100 % ergeben.", antwort: () => "Der eine ist ein Anteil der Kranken, der andere ein Anteil der Gesunden." },
      ],
    },
    {
      gilt: ["erkannt", "alarm", "meistGesund"],
      zwischen: { text: () => "Bau erst eine Tafel mit genau 100 Kranken, bei der die ersten beiden Bedingungen stimmen.", pruefe: (o, z) => krank(o) === 100 && o.kp >= z.s && o.gp >= 36 && o.gp <= 45 },
      loesung: (z) => ({ kp: String(erkannt(z)), kn: String(z.kr - erkannt(z)), gp: "40" }),
      gruende: [
        { text: (z) => `Wenn ${z.s} % der Kranken positiv sind, sind auch ${z.s} % der Positiven krank.`, antwort: (z) => `Ein anderer Test: ${z.s} von 100 Kranken sind positiv und 300 von 900 Gesunden. Dann sind ${z.s} von ${z.s + 300} Positiven krank.` },
        { text: (z) => `5 % sind immer weniger als ${z.s} %.`, antwort: (z) => `Die 5 % beziehen sich auf die Gesunden, die ${z.s} % auf die Kranken.` },
        { text: () => "Einen so schlechten Test gibt es nicht.", antwort: () => "Ob der Test gut ist, sagen die ersten beiden Bedingungen." },
      ],
    },
    {
      gilt: ["erkannt", "alarm", "selten", "halb"],
      unmoeglich: { text: (z) => `Das geht nicht. Selbst wenn alle ${z.kr} Kranken positiv sind und so wenige Gesunde wie erlaubt, sind nur ${z.kr} von ${z.kr + 40} Positiven krank.`, bild: (z) => punkte(tafel(z.kr, 0, 40)) },
      zwischen: { text: () => "Bau erst die beste Tafel, die ohne die letzte Bedingung möglich ist: alle Kranken positiv, so wenige Gesunde positiv wie erlaubt.", pruefe: (o, z) => o.kn === 0 && o.kp === z.kr && o.gp === 40 },
      gruende: [
        { text: () => "Selbst der beste erlaubte Test hat hier mehr Fehlalarme als erkannte Kranke.", wahr: true, antwort: (z) => `Genau. Das ist die beste erlaubte Tafel: ${z.kr} von ${z.kr + 40} Positiven sind krank.` },
        { text: (z) => `Von so wenigen Kranken kann man nicht ${z.s} % nehmen.`, antwort: (z) => `${erkannt(z)} von ${z.kr} Kranken sind ${text((erkannt(z) / z.kr) * 100)} %.` },
        { text: () => "Kein Test erkennt alle Kranken.", antwort: (z) => `Das muss er auch nicht. Mindestens ${z.s} % reichen.` },
      ],
    },
    {
      gilt: ["erkannt", "selten", "wenigAlarm", "meistKrank"],
      zwischen: { text: (z) => `Bau erst eine Tafel mit ${z.kr} Kranken und höchstens 20 Fehlalarmen (gesund, aber positiv).`, pruefe: (o, z) => krank(o) === z.kr && o.gp >= 1 && o.gp <= 20 },
      loesung: (z) => ({ kp: String(z.kr), kn: "0", gp: "1" }),
      gruende: [
        { text: () => "Bei so wenigen Kranken gibt es immer mehr Fehlalarme als erkannte Kranke.", antwort: () => "Bei 40 Fehlalarmen stimmt das." },
        { text: () => "Dafür müsste der Test mehr Kranke erkennen, als es gibt.", antwort: (z) => `Bei 40 Fehlalarmen stimmt das. Dann bräuchte man ${Math.ceil((40 * z.w) / (100 - z.w))} erkannte Kranke.` },
        { text: (z) => `Mindestens ${z.s} % und mindestens ${z.w} % krank widersprechen sich.`, antwort: (z) => `Die ${z.s} % beziehen sich auf die Kranken, die ${z.w} % auf die Positiven.` },
      ],
    },
  ],
};
