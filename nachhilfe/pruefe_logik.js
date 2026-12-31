// Prüft alle Checks, Situationen, Fehler und Aufgaben: node nachhilfe/pruefe_logik.js
// --werte gibt alle Ergebnisse als JSON aus (zum unabhängigen Nachrechnen).
import assert from "node:assert/strict";
import { stimmt, pruefeVermutung, fehlendeArten, gegenbeispiel } from "./logik.js";
import aenderungsrate from "./checks/aenderungsrate.js";
import binomial from "./checks/binomial.js";
import matrizen from "./checks/matrizen.js";
import ableitungsgraph, { GRAPHEN } from "./checks/ableitungsgraph.js";

const CHECKS = [aenderungsrate, binomial, matrizen, ableitungsgraph];
const werte = [];

for (const m of CHECKS) for (const [name, k] of Object.entries(m.kontexte)) {
  const alle = m.alle(k);
  const ort = `${m.id}/${name}`;
  assert(alle.some((a) => JSON.stringify(a) === JSON.stringify(m.start(k))), `${ort}: Startaufgabe unbekannt`);
  assert.equal(Object.keys(m.vermutungen).length, 4);
  assert.equal(m.fehler.length, 3);
  assert.deepEqual(Object.keys(m.regeln).sort(), ["richtig", ...m.falscheRegeln].sort(), `${ort}: Regeln für die KI`);
  for (const f of m.fehler) assert(m.vermutungen[f] && m.falscheRegeln.includes(f) && m.erklaerungen[f]);

  for (const fehler of m.fehler) {
    const falsch = alle.filter((a) => !stimmt(m, k, a, fehler));
    const verdeckt = alle.filter((a) => stimmt(m, k, a, fehler));
    assert(falsch.length && verdeckt.length, `${ort}/${fehler}: Fehler muss mal sichtbar, mal verdeckt sein`);
    // Der Tipp: Eine der fehlenden Arten macht den Fehler sicher sichtbar.
    const zeigend = m.arten.filter(([, passt]) => { const x = alle.filter((a) => passt(a, k)); return x.length && x.every((a) => !stimmt(m, k, a, fehler)); }).map(([t]) => t);
    assert(fehlendeArten(m, k, verdeckt.map((a) => ({ a }))).some((t) => zeigend.includes(t)), `${ort}/${fehler}: Tipp hilft nicht`);
    // Alle Aufgaben zusammen: Nur die wahre Vermutung bleibt.
    const belege = alle.map((a) => ({ a }));
    for (const v of Object.keys(m.vermutungen)) assert.equal(pruefeVermutung(m, k, v, fehler, belege).art, v === fehler ? "bestaetigt" : "widerlegt", `${ort}/${fehler}/${v}`);
    for (const a of falsch) {
      assert.equal(pruefeVermutung(m, k, fehler, fehler, [{ a, wegGesehen: true }]).art, "bestaetigt");
      for (const v of Object.keys(m.vermutungen)) if (v !== fehler) assert.notEqual(pruefeVermutung(m, k, v, fehler, [{ a }]).art, "bestaetigt", `${ort}/${fehler}: ${v} bestätigt durch ${JSON.stringify(a)}`);
    }
    const e = m.erklaerungen[fehler];
    assert.equal(e.length, 4);
    assert.equal(e.filter((x) => x.regel === "richtig").length, 1);
    for (const x of e) for (const r of [fehler, ...e.map((y) => y.regel).filter((r) => r && r !== "richtig")]) for (const a of alle.filter((z) => !stimmt(m, k, z, r)))
      assert(!/undefined|NaN/.test(x.sag(k, a, r) + x.mika(k, a, r)));
  }

  // Jede Abweichung ist auch in der angezeigten Zahl zu sehen, und kein Text ist kaputt.
  for (const a of alle) for (const r of ["richtig", ...m.falscheRegeln]) {
    const [w, soll] = [m.rechne(k, a, r), m.rechne(k, a, "richtig")];
    if (!m.gleich(w, soll)) assert.notEqual(m.zeige(k, w), m.zeige(k, soll), `${ort}: ${r} bei ${JSON.stringify(a)} nicht zu sehen`);
    assert(!/NaN|undefined|Infinity/.test([m.rechenweg(k, a, r), m.zeige(k, w), m.zeigeLang(k, w, a), m.frage(k, a), m.kurz(k, a), m.klartext(k, a), m.kontext(k), m.bild?.(k, a, r) ?? ""].join()));
  }
  for (const a of alle) for (const r of new Set(["richtig", ...Object.keys(m.vermutungen), ...m.falscheRegeln])) werte.push([m.id, name, a, r, m.rechne(k, a, r)]);

  // Übungsblatt: Bei jedem Fehler ist etwas richtig und etwas falsch, die Vermutungen sind unterscheidbar,
  // und keine falsche Regel geht auf dem ganzen Blatt auf.
  if (m.blatt) for (let n = 0; n < 500; n++) {
    const blatt = m.blatt.aufgaben(k);
    for (const r of m.falscheRegeln) assert(blatt.some((a) => !stimmt(m, k, a, r)), `${ort}: Blatt deckt ${r} nicht auf`);
    for (const f of m.fehler) {
      assert.equal(blatt.filter((a) => stimmt(m, k, a, f)).length, 2);
      for (const v of Object.keys(m.vermutungen)) assert.equal(pruefeVermutung(m, k, v, f, blatt.map((a) => ({ a, wegGesehen: true }))).art, v === f ? "bestaetigt" : "widerlegt");
    }
    for (const a of blatt) for (const r of ["richtig", ...m.falscheRegeln]) assert(!/NaN|undefined/.test(m.blatt.kopf(k) + m.blatt.zeile(k, a) + m.blatt.rechnung(k, a, r)));
  }

  // Zu jeder falschen Regel gibt es eine Aufgabe, an der sie scheitert, auch wenn schon vieles gestellt wurde.
  for (const r of m.falscheRegeln) for (let n = 0; n <= alle.length; n++) assert(!stimmt(m, k, gegenbeispiel(m, k, r, alle.slice(0, n)), r));
}

// Angaben zu den Ableitungsgraphen aus f nachrechnen
for (const [g, { f, nullstellen, extrema }] of Object.entries(GRAPHEN)) {
  const h = 1e-3, vz = (w) => (w > 0 ? "+" : "-"), n = [], e = [];
  for (let i = 1; i < 60; i++) {
    const x = i / 10;
    if (Math.abs(f(x)) < 1e-9) n.push({ x, vz: vz(f(x - h)) + vz(f(x + h)) });
    const [l, r] = [f(x) - f(x - h), f(x + h) - f(x)];
    if (l * r < 0) e.push({ x, art: l > 0 ? "H" : "T" });
  }
  assert.deepEqual([n, e], [nullstellen, extrema], `Graph ${g}`);
}

console.log(process.argv[2] === "--werte" ? JSON.stringify(werte) : "Alles in Ordnung.");
