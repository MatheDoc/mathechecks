// Prototyp Lernformat Arbeitsblatt (_layouts/arbeitsblatt.html, Regeln: docs/plattform/lernformate/arbeitsblatt.md).
// Setzt die deterministischen Bausteine der Check-Einheit ein und sammelt alle Lösungen im Lösungsblatt:
//   [data-ab-beispiel]                 Musterbeispiel (beispiele/NN-<sammlung>.html)
//   [data-ab-training="auto"|"i"]      Trainingsaufgabe; auto = glatteste Ergebnisse (Index 0-basiert sonst);
//                                      optional data-raum="a,b,…" Schreibzeilen je Teilaufgabe
//   [data-ab-fehler]                   Fehler finden (fehlerloesungen/NN-<sammlung>.html);
//                                      optional data-zusatz="…" als weiterer Auftrag, data-raum="n" Schreibzeilen
//   [data-ab-merkkasten]               Merkkasten: Übersicht der Tipps
//   [data-ab-test="auto"|"i,j"]        Selbstkontrolle; auto = Fragen 1, 3, 5, 7, 9
//   .ab-loesung[data-titel]            Lösung im Text der Einheit, wandert ins Lösungsblatt
import { initSkriptVisuals } from "./modules/skript-visuals.js?v=20261208-baum";
import { renderVisual } from "../../aufgaben/runtime/task-visuals.js?v=20261208-vft-komma";

const body = document.body;
const ctx = {
    gebiet: body.dataset.gebiet,
    lernbereich: body.dataset.lernbereich,
    checkId: body.dataset.checkId,
    sammlung: body.dataset.sammlung,
    nummer: String(body.dataset.nummer).padStart(2, "0"),
};
const basis = `/lernbereiche/${ctx.gebiet}/${ctx.lernbereich}`;

const loesungen = []; // { titel, el }

function indexListe(raw) {
    return String(raw || "")
        .split(",")
        .map((s) => parseInt(s.trim(), 10))
        .filter((n) => Number.isInteger(n) && n >= 0);
}

// „<“ und „>“ in Formeln der JSON-Daten (z. B. „p<p_0“) würde der Browser als Tag lesen.
const FORMEL = /\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|\$[^$]*\$/g;
function formelnMaskieren(html) {
    return String(html).replace(FORMEL, (m) => m.replace(/</g, "&lt;").replace(/>/g, "&gt;"));
}

function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = formelnMaskieren(html);
    return e;
}

// Schreibraum in Schreibzeilen (1 Zeile = 2 Kästchen = 1 cm).
function rechenraum(zeilen) {
    const r = el("div", "ab-raum");
    r.style.setProperty("--zeilen", zeilen);
    return r;
}

async function ladeText(url) {
    const res = await fetch(url, { cache: "no-cache" });
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    return res.text();
}

async function ladeJson(url) {
    // Manche Exporte beginnen mit einem BOM, das JSON.parse nicht akzeptiert.
    return JSON.parse((await ladeText(url)).replace(/^﻿/, ""));
}

// Deterministische Reihenfolge der Antworten, damit Blatt und Lösungsblatt zusammenpassen.
function mische(n, seed) {
    const idx = [...Array(n).keys()];
    let s = seed * 9301 + 49297;
    for (let i = n - 1; i > 0; i--) {
        s = (s * 9301 + 49297) % 233280;
        const j = Math.floor((s / 233280) * (i + 1));
        [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    return idx;
}

/* ---- Musterbeispiel ---- */
async function beispiel(host) {
    host.innerHTML = await ladeText(`${basis}/beispiele/${ctx.nummer}-${ctx.sammlung}.html`);
}

/* ---- Trainingsaufgabe ---- */
// Lückenfelder im Moodle-Cloze-Format, auch mehrere in einer Antwort mit Text dazwischen
// (z. B. „\( x_1=\){1:NUMERICAL:=7:0} \( x_2=\){1:NUMERICAL:=8:0}“).
const CLOZE = /\{\d+:(MC|MULTICHOICE|NUMERICAL|SHORTANSWER):([^}]*)\}/g;

function numerischeFelder(text) {
    return [...String(text).matchAll(CLOZE)]
        .filter((m) => m[1] === "NUMERICAL")
        .map((m) => {
            const [wert, tol = "0"] = m[2].replace(/^=/, "").split(":");
            return { wert, toleranz: parseFloat(tol.replace(",", ".")) || 0 };
        });
}

function nachkommastellen(wert) {
    const t = String(wert).split(",")[1] || "";
    return t.replace(/0+$/, "").length;
}

// Regel: Aufgabe mit den wenigsten Nachkommastellen in den Zahlergebnissen, bei Gleichstand die erste.
function glattesteAufgabe(daten) {
    let beste = 0;
    let besteSumme = Infinity;
    daten.forEach((a, i) => {
        const summe = (a.antworten || [])
            .flatMap(numerischeFelder)
            .reduce((s, n) => s + nachkommastellen(n.wert), 0);
        if (summe < besteSumme) {
            besteSumme = summe;
            beste = i;
        }
    });
    return beste;
}

function zahlLoesung(wert, toleranz, ablesen) {
    // Ableseaufgaben: gerundet mit „≈“, ohne Toleranz (die gehört zur Online-Prüfung, nicht aufs Blatt).
    if (ablesen) {
        const gerundet = parseFloat(wert.replace(",", ".")).toFixed(1).replace(".", ",").replace(/,0$/, "");
        return `≈ ${gerundet}`;
    }
    // Rechenaufgaben: nur so viele Nachkommastellen wie die Toleranz braucht, plus eine
    // (mindestens 2; Toleranz 0,0001 → 5), damit „48,3477“ als „≈ 48,35“ erscheint.
    const zahl = parseFloat(String(wert).replace(",", "."));
    if (!Number.isFinite(zahl)) return wert;
    let stellen = (String(wert).split(",")[1] || "").length;
    let prefix = "";
    if (toleranz > 0) {
        const noetig = Math.max(2, Math.ceil(-Math.log10(toleranz)) + 1);
        if (stellen > noetig) {
            stellen = noetig;
            prefix = "≈ ";
        }
    }
    const [ganz, nach] = Math.abs(zahl).toFixed(stellen).split(".");
    // Tausendertrennung mit schmalem Leerzeichen ab fünf Stellen (1 537 148,30)
    const gruppiert = ganz.length > 4 ? ganz.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : ganz;
    return `${prefix}${zahl < 0 ? "−" : ""}${gruppiert}${nach ? "," + nach : ""}`;
}

// Liefert Druckfassung (html), Lösung (loesung) und geschätzten Schreibraum in Schreibzeilen (raum).
// Ablesen = Aufgabe mit Diagramm und Toleranz ≥ 0,5 (eine große Toleranz allein heißt nicht Ablesen,
// z. B. relative Toleranz bei Geldbeträgen).
function clozeDruck(text, mitDiagramm = false) {
    const roh = String(text);
    const mitText = roh.replace(CLOZE, "").trim() !== "";
    let auswahl = false;
    let ablesen = false;
    let rechnen = false;
    const ersetze = (druck) =>
        roh.replace(CLOZE, (m, typ, inhalt) => {
            if (typ === "MC" || typ === "MULTICHOICE") {
                auswahl = true;
                const optionen = inhalt.split("~").filter(Boolean);
                if (!druck) return optionen.find((o) => o.startsWith("="))?.slice(1) ?? "";
                const kaesten = optionen.map((o) => `<span class="ab-kreuz">${o.replace(/^=/, "")}</span>`).join("");
                return `<span class="ab-optionen">${kaesten}</span>`;
            }
            if (typ === "NUMERICAL") {
                const [wert, tol = "0"] = inhalt.replace(/^=/, "").split(":");
                const toleranz = parseFloat(tol.replace(",", ".")) || 0;
                const liesAb = mitDiagramm && toleranz >= 0.5;
                if (liesAb) ablesen = true;
                else rechnen = true;
                if (!druck) return `<span class="ab-wert">${zahlLoesung(wert, toleranz, liesAb)}</span>`;
                return mitText ? '<span class="ab-luecke"></span>' : "";
            }
            rechnen = true;
            if (!druck) return inhalt.replace(/^=/, "").split("~")[0];
            return mitText ? '<span class="ab-luecke"></span>' : "";
        });
    const html = ersetze(true);
    const loesung = ersetze(false);
    const raum = rechnen ? 4 : ablesen ? 1 : auswahl ? 0 : 2;
    return { html, loesung, raum };
}

async function training(host) {
    const daten = await ladeJson(`/aufgaben/exports/json/${ctx.gebiet}/${ctx.lernbereich}/${ctx.sammlung}.json`);
    const titel = host.dataset.titel || "Trainingsaufgabe";
    const wahl = host.dataset.abTraining === "auto" ? [glattesteAufgabe(daten)] : indexListe(host.dataset.abTraining);
    const raumVorgabe = String(host.dataset.raum || "").split(",").map((s) => parseInt(s, 10));
    wahl.forEach((i) => {
        const a = daten[i];
        if (!a) return;
        const box = el("div", "ab-training");
        box.appendChild(el("p", null, a.einleitung));
        if (a.visual) {
            const vis = el("div", "ab-training-visual");
            box.appendChild(vis);
            host.appendChild(box);
            renderVisual(a, vis);
        }
        // Eine einzige Teilaufgabe ohne Buchstaben.
        const listenklasse = a.fragen.length > 1 ? "ab-teilaufgaben" : "ab-teilaufgaben ab-teilaufgaben--einzeln";
        const ol = el("ol", listenklasse);
        const lsg = el("ol", listenklasse);
        a.fragen.forEach((frage, k) => {
            const d = clozeDruck(a.antworten[k] || "", Boolean(a.visual));
            const li = el("li", null, `${frage}${d.html ? `<div class="ab-antwortzeile">${d.html}</div>` : ""}`);
            const raum = Number.isInteger(raumVorgabe[k]) ? raumVorgabe[k] : d.raum;
            if (raum) li.appendChild(rechenraum(raum));
            ol.appendChild(li);
            lsg.appendChild(el("li", null, d.loesung));
        });
        box.appendChild(ol);
        host.appendChild(box);
        loesungen.push({ titel, el: lsg });
    });
}

/* ---- Fehler finden ---- */
// Zerlegt die gerenderte Fehlerlösung an ihren h2-Überschriften (Aufgabe, Fehlerhafte Lösung, Auflösung).
function abschnitte(html) {
    const tmp = el("div", null, html);
    const teile = {};
    let aktuell = null;
    [...tmp.childNodes].forEach((n) => {
        if (n.nodeName === "H2") {
            aktuell = n.textContent.trim().toLowerCase();
            teile[aktuell] = el("div");
        } else if (aktuell) {
            teile[aktuell].appendChild(n);
        }
    });
    return teile;
}

async function fehlerFinden(host) {
    const teile = abschnitte(await ladeText(`${basis}/fehlerloesungen/${ctx.nummer}-${ctx.sammlung}.html`));
    const titel = host.dataset.titel || "Fehler finden";
    const aufgabe = teile["aufgabe"];
    const falsch = teile["fehlerhafte lösung"];
    const aufloesung = teile["auflösung"];
    if (!aufgabe || !falsch || !aufloesung) throw new Error("Fehlerlösung ohne die Abschnitte Aufgabe, Fehlerhafte Lösung, Auflösung");

    host.appendChild(aufgabe);
    falsch.className = "ab-fehler";
    host.appendChild(falsch);
    const auftraege = el("ol");
    auftraege.appendChild(el("li", null, "Finde den Fehler. Erkläre deiner Partnerin oder deinem Partner, was hier falsch gedacht wurde."));
    auftraege.appendChild(el("li", null, "Korrigiere die Lösung."));
    if (host.dataset.zusatz) auftraege.appendChild(el("li", null, host.dataset.zusatz));
    host.appendChild(auftraege);
    host.appendChild(rechenraum(parseInt(host.dataset.raum, 10) || 6));
    loesungen.push({ titel, el: aufloesung });
}

/* ---- Merkkasten aus den Tipps ---- */
// Abrufbar ist ein Tipp, dessen Cue sagt, was zu schreiben ist. „Beachte“, „Merkregel“ und reine
// Schrittnummern („1.“) sind es nicht: Sie erscheinen ausgefüllt.
// Merkkasten: die Tipps des Checks als Übersicht (Cue | Response), keine Abfrage.
function merkkasten(host) {
    const tipps = JSON.parse(document.getElementById("ab-tipps")?.textContent || "[]");
    const tab = el("table", "ab-merk-tabelle");
    tipps.forEach((t) => {
        const tr = el("tr");
        tr.appendChild(el("th", null, t.cue));
        tr.appendChild(el("td", null, t.response));
        tab.appendChild(tr);
    });
    host.appendChild(tab);
}

/* ---- Selbstkontrolle ---- */
async function test(host) {
    const daten = await ladeJson(`/test/${ctx.gebiet}/${ctx.lernbereich}/${ctx.checkId}.json`);
    const titel = host.dataset.titel || "Selbstkontrolle";
    const wahl = host.dataset.abTest === "auto" ? [0, 2, 4, 6, 8] : indexListe(host.dataset.abTest);
    const ol = el("ol", "ab-sc");
    const lsg = el("ol", "ab-sc-loesung");
    wahl.forEach((i) => {
        const f = daten.fragen[i];
        if (!f) return;
        const reihenfolge = mische(f.antworten.length, i + 1);
        const li = el("li", null, `<p>${f.frage}</p>`);
        const opts = el("div", "ab-optionen ab-optionen--sc");
        reihenfolge.forEach((k, pos) => {
            opts.appendChild(el("span", "ab-kreuz", `${"ABCD"[pos]})&nbsp;${f.antworten[k]}`));
        });
        li.appendChild(opts);
        ol.appendChild(li);
        const pos = reihenfolge.indexOf(0);
        lsg.appendChild(el("li", null, `${"ABCD"[pos]})&nbsp;${f.antworten[0]}`));
    });
    host.appendChild(ol);
    loesungen.push({ titel, el: lsg });
}

/* ---- Lösungen aus dem Text der Einheit ---- */
function textLoesung(block) {
    loesungen.push({ titel: block.dataset.titel || "", el: block });
}

async function aufbauen() {
    const blatt = document.querySelector(".ab-blatt");

    // In Dokumentreihenfolge abarbeiten, damit das Lösungsblatt der Reihenfolge des Blatts folgt.
    const knoten = blatt.querySelectorAll(
        "[data-ab-beispiel], [data-ab-training], [data-ab-fehler], [data-ab-test], [data-ab-merkkasten], .ab-loesung"
    );
    for (const k of knoten) {
        try {
            if (k.matches("[data-ab-beispiel]")) await beispiel(k);
            else if (k.matches("[data-ab-training]")) await training(k);
            else if (k.matches("[data-ab-fehler]")) await fehlerFinden(k);
            else if (k.matches("[data-ab-test]")) await test(k);
            else if (k.matches("[data-ab-merkkasten]")) merkkasten(k);
            else textLoesung(k);
        } catch (e) {
            k.appendChild(el("p", "ab-fehlerhinweis", `Konnte nicht geladen werden: ${e.message}`));
        }
    }

    const ziel = document.getElementById("ab-loesungen");
    loesungen.forEach(({ titel, el: inhalt }) => {
        const abschnitt = el("section", "ab-loesungsabschnitt");
        if (titel) abschnitt.appendChild(el("h3", null, titel));
        abschnitt.appendChild(inhalt);
        ziel.appendChild(abschnitt);
    });

    initSkriptVisuals(document.body);

    // Druck: Legende über das Diagramm, sonst überdeckt sie bei geringer Höhe die x-Achsenbeschriftung.
    document.querySelectorAll(".graph-auto").forEach((div) => {
        if (!window.Plotly || !div._fullLayout) return;
        window.Plotly.relayout(div, {
            "legend.y": 1,
            "legend.yanchor": "bottom",
            "legend.x": 0,
            "legend.xanchor": "left",
            "margin.t": (div._fullLayout.margin?.t || 40) + 30,
        });
    });

    if (window.MathJax?.startup?.promise) {
        await window.MathJax.startup.promise;
        await window.MathJax.typesetPromise([document.body]);
    }
    mitFolgendemZusammenhalten(blatt);
    body.classList.add("ab-bereit");
}

// Seitenumbruch: Überleitungen (Überschrift, fette Zwischenzeile, Satz mit „:“) nicht allein am Seitenende
// lassen. Chromium beachtet break-after: avoid hier nicht zuverlässig. Deshalb reserviert jede Überleitung
// unsichtbar die Höhe ihres Folgeblocks (höchstens 60 mm, siehe CSS .ab-ueberleitung); passt das nicht mehr
// auf die Seite, wandert sie mit auf die nächste. Erst nach dem Formelsatz messen.
const MM = 96 / 25.4;
const UEBERSCHRIFT = /^H[2-5]$/;

function istUeberleitung(e) {
    if (!e.nextElementSibling) return false;
    if (UEBERSCHRIFT.test(e.tagName)) return true;
    // Trainingsaufgabe: Einleitung und Diagramm gehören zu den Teilaufgaben darunter
    if (e.parentElement?.matches(".ab-training") && e.parentElement.querySelector(":scope > ol") && !e.matches("ol, ol ~ *")) return true;
    if (e.tagName !== "P") return false;
    const t = e.textContent.trim();
    if (t.endsWith(":")) return true;
    const kind = e.firstElementChild;
    if (e.children.length === 1 && kind.tagName === "STRONG" && kind.textContent.trim() === t) return true;
    // kurzer Auftrag direkt unter einer Überschrift; Stichpunkt-Kopf eines Listeneintrags
    const vor = e.previousElementSibling;
    if (vor && UEBERSCHRIFT.test(vor.tagName) && t.length < 200) return true;
    return e.parentElement?.tagName === "LI" && !vor;
}

function mitFolgendemZusammenhalten(wurzel) {
    // Ketten wie Überschrift → Auftrag → Einleitung → Inhalt: Jede Überleitung reserviert ihren
    // Folgeblock samt dessen Reserve. Der eigentliche Inhalt zählt höchstens 60 mm.
    const reserve = new Map();
    // Höhe eines Blocks mit allem, was herausragt (z. B. Diagrammlegende), gemessen ab der Oberkante von „von“.
    // Plotly setzt Diagramme für den Druck neu, meist etwas höher als am Bildschirm: Zuschlag.
    const unterkante = (e) =>
        Math.max(e.getBoundingClientRect().bottom, e.getBoundingClientRect().top + e.scrollHeight) +
        (e.querySelector(".js-plotly-plot") ? 15 * MM : 0);
    const SICHERHEIT = 3 * MM;
    // Platz, den der Folgeblock mindestens braucht: bei einer Liste die ganze (kurze) Liste oder ihr erster Eintrag; bei einem Kasten,
    // dessen Anfang selbst zusammengehalten wird (Trainingsaufgabe), dieser Anfang samt Reserve.
    const bedarf = (folge) => {
        const oben = folge.getBoundingClientRect().top;
        if (reserve.has(folge)) return unterkante(folge) - oben + reserve.get(folge);
        if (folge.matches("ol, ul") && folge.firstElementChild) {
            const ganz = unterkante(folge) - oben;
            return (ganz < 60 * MM ? ganz : unterkante(folge.firstElementChild) - oben) + SICHERHEIT;
        }
        let k = folge.firstElementChild;
        while (k && !reserve.has(k)) k = k.firstElementChild;
        if (k) return unterkante(k) - oben + reserve.get(k);
        return Math.min(unterkante(folge) - oben, 60 * MM) + SICHERHEIT;
    };
    // Rückwärts in Dokumentreihenfolge: Innere und spätere Blöcke sind schon bemessen.
    [...wurzel.querySelectorAll("h2, h3, h4, h5, p, .ab-training > *")].reverse().forEach((e) => {
        if (reserve.has(e) || !istUeberleitung(e)) return;
        const folge = e.nextElementSibling;
        if (folge.offsetHeight === 0) return;
        reserve.set(e, Math.min(bedarf(folge), 200 * MM));
    });
    // Trainingsaufgabe und Selbstkontrolle dürfen umbrechen (CSS), aber nur, wenn sie nicht auf eine Seite passen.
    wurzel.querySelectorAll(".ab-aufgabe:has([data-ab-training]), .ab-aufgabe:has([data-ab-test])").forEach((s) => {
        if (s.offsetHeight < 240 * MM) s.classList.add("ab-ungeteilt");
    });
    // Die Selbsteinschätzung bleibt bei der letzten Frage der Selbstkontrolle.
    const check = wurzel.querySelector(".ab-lernziel-check");
    const letzte = [...wurzel.querySelectorAll(".ab-sc > li")].pop();
    if (check && letzte) reserve.set(letzte, check.offsetHeight + 4 * MM);

    reserve.forEach((r, e) => {
        e.classList.add("ab-ueberleitung");
        e.style.setProperty("--ab-folge", `${Math.round(r)}px`);
    });
}

const schalter = document.getElementById("ab-loesungen-schalter");
schalter?.addEventListener("change", () => {
    body.classList.toggle("ab-ohne-loesungen", !schalter.checked);
});

aufbauen();
