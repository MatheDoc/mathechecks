// Prototyp Lernformat Arbeitsblatt (_layouts/arbeitsblatt.html, Regeln: docs/plattform/lernformate/arbeitsblatt.md).
// Setzt die deterministischen Bausteine der Check-Einheit ein und sammelt alle Lösungen im Lösungsblatt:
//   [data-ab-beispiel]                 Musterbeispiel (beispiele/NN-<sammlung>.html)
//   [data-ab-training="auto"|"i"]      Trainingsaufgabe; auto = glatteste Ergebnisse (Index 0-basiert sonst);
//                                      optional data-raum="a,b,…" Schreibzeilen je Teilaufgabe
//   [data-ab-fehler]                   Fehler finden (fehlerloesungen/NN-<sammlung>.html);
//                                      optional data-zusatz="…" als weiterer Auftrag, data-raum="n" Schreibzeilen
//   [data-ab-merkkasten]               Merkkasten aus den Tipps; data-modus="uebersicht" zeigt alle ausgefüllt
//   [data-ab-test="auto"|"i,j"]        Selbstkontrolle; auto = Fragen 1, 3, 5, 7, 9
//   .ab-loesung[data-titel]            Lösung im Text der Einheit, wandert ins Lösungsblatt
import { initSkriptVisuals } from "./modules/skript-visuals.js?v=20261206-ggz";
import { renderVisual } from "../../aufgaben/runtime/task-visuals.js?v=20261205-title-wrap";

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

function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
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
    return JSON.parse(await ladeText(url));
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
function numerical(cloze) {
    const m = String(cloze).match(/^\{\d+:NUMERICAL:=([^:]+):([^}]+)\}$/);
    if (!m) return null;
    return { wert: m[1], toleranz: parseFloat(m[2].replace(",", ".")) };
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
            .map(numerical)
            .filter(Boolean)
            .reduce((s, n) => s + nachkommastellen(n.wert), 0);
        if (summe < besteSumme) {
            besteSumme = summe;
            beste = i;
        }
    });
    return beste;
}

function clozeDruck(cloze) {
    const mc = String(cloze).match(/^\{\d+:MC:(.*)\}$/);
    if (mc) {
        const optionen = mc[1].split("~").filter(Boolean);
        const richtig = optionen.find((o) => o.startsWith("="))?.slice(1) ?? "";
        const html = optionen.map((o) => `<span class="ab-kreuz">${o.replace(/^=/, "")}</span>`).join("");
        return { html: `<span class="ab-optionen">${html}</span>`, loesung: richtig, raum: 0 }; // ankreuzen
    }
    const num = numerical(cloze);
    if (num) {
        // Ableseaufgaben (große Toleranz): gerundet mit „≈“ und Toleranz angeben.
        if (num.toleranz >= 0.5) {
            const gerundet = parseFloat(num.wert.replace(",", ".")).toFixed(1).replace(".", ",").replace(/,0$/, "");
            const tol = String(num.toleranz).replace(".", ",");
            return { html: "", loesung: `≈ ${gerundet} (Toleranz ±${tol})`, raum: 1 }; // ablesen
        }
        return { html: "", loesung: num.wert, raum: 4 }; // rechnen
    }
    return { html: "", loesung: cloze, raum: 2 };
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
        const ol = el("ol", "ab-teilaufgaben");
        const lsg = el("ol", "ab-teilaufgaben");
        a.fragen.forEach((frage, k) => {
            const d = clozeDruck(a.antworten[k] || "");
            const li = el("li", null, `${frage} ${d.html}`);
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
function abrufbar(cue) {
    const c = String(cue).trim();
    return !/^(Beachte|Merkregel)$/i.test(c) && !/^\d+\.?$/.test(c);
}

function merkkasten(host) {
    const tipps = JSON.parse(document.getElementById("ab-tipps")?.textContent || "[]");
    const titel = host.dataset.titel || "Merkkasten";
    const uebersicht = host.dataset.modus === "uebersicht";
    const tab = el("table", "ab-merk-tabelle");
    const lsg = el("table", "ab-merk-tabelle");
    let abfragen = 0;
    tipps.forEach((t) => {
        const tr = el("tr");
        tr.appendChild(el("th", null, t.cue));
        if (!uebersicht && abrufbar(t.cue)) {
            tr.appendChild(el("td", "ab-merk-leer", ""));
            const tr2 = el("tr");
            tr2.appendChild(el("th", null, t.cue));
            tr2.appendChild(el("td", null, t.response));
            lsg.appendChild(tr2);
            abfragen += 1;
        } else {
            tr.appendChild(el("td", "ab-merk-gegeben", t.response));
        }
        tab.appendChild(tr);
    });
    host.appendChild(tab);
    if (abfragen) loesungen.push({ titel, el: lsg });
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
    body.classList.add("ab-bereit");
}

const schalter = document.getElementById("ab-loesungen-schalter");
schalter?.addEventListener("change", () => {
    body.classList.toggle("ab-ohne-loesungen", !schalter.checked);
});

aufbauen();
