// Modul Arbeitsblatt (_layouts/arbeitsblatt.html, Regeln: docs/arbeitsblatt.md).
// Die Seite ist eine Modulseite (Kopfzeile, Check-Reiter, Werkzeugleiste); das Blatt steht in #ab-dokument.
// Setzt die deterministischen Bausteine des Arbeitsblatts ein und sammelt alle Lösungen im Lösungsblatt:
//   [data-ab-beispiel]                 Musterbeispiel (beispiele/NN-<sammlung>.html)
//   [data-ab-training="auto"|"i"]      Trainingsaufgabe; auto = glatteste Ergebnisse (Index 0-basiert sonst);
//                                      optional data-raum="a,b,…" Schreibzeilen je Teilaufgabe (Eingaben in der
//                                      Darstellung: Wert des ersten Felds gilt für die Fläche darunter);
//                                      .ab-training-loesung[data-aufgabe="i"] darin ersetzt die Endwert-Lösung
//                                      Baumwahl (tree-choice) wird zu „Zeichne das Baumdiagramm“
//                                      questionOrder „shuffle“ (checks.json): Teilfragen fest gemischt wie im
//                                      Training (Seed check_id#i); data-raum und eigene Lösung folgen der gemischten Reihenfolge
//   [data-ab-fehler]                   Fehler finden (fehlerloesungen/NN-<sammlung>.html);
//                                      optional data-zusatz="…" als weiterer Auftrag,
//                                      data-raum="n" (Summe) oder "a,b,c" (je Auftrag) Schreibzeilen
//   [data-ab-test="i,j,…"|"auto"]      Abschlusscheck (Indizes 0-basiert, je Blatt gewählt); auto = Fragen 1, 3, 5, 7, 9
//   .ab-loesung[data-titel]            Lösung im Text der Quelldatei, wandert ins Lösungsblatt
// Lösungen bei den Aufgaben (zweiter Schalter): modules/arbeitsblatt-loesungen.js. Antworten der Bausteine stehen dafür
// am Feld: data-wert (Lücke, Zelle), data-richtig (Ankreuzkästchen).
import { initSkriptVisuals } from "./modules/skript-visuals.js?v=20270102-strich";
import { renderVisual } from "../../aufgaben/runtime/task-visuals.js?v=20270102-strich";
import { shuffleQuestionsInTask } from "./utils/task-order.js";
import { dezimalkommaInFormeln } from "./utils/zahlformat.js?v=20261223-komma";
import { plotsAufPapier } from "./visuals/plotly-defaults.js?v=20270102-strich";
import { bindeCheckListe, markiereCheck } from "./modules/ui/check-liste.js?v=20261229-zeile";
import { loesungenUmschalter } from "./modules/arbeitsblatt-loesungen.js?v=20270101-ohne-fehlertext";
import { getChecksByLernbereich } from "./data/checks-repo.js?v=20261221-blatt";

const body = document.body;
const dokument = document.getElementById("ab-dokument");
const ctx = {
    gebiet: dokument.dataset.gebiet,
    lernbereich: dokument.dataset.lernbereich,
    checkId: dokument.dataset.checkId,
    sammlung: dokument.dataset.sammlung,
    nummer: String(dokument.dataset.nummer).padStart(2, "0"),
    questionOrder: dokument.dataset.questionOrder,
};
const basis = `/lernbereiche/${ctx.gebiet}/${ctx.lernbereich}`;

const loesungen = []; // { titel, el, art, ort }: ort = Element des Blatts, zu dem die Lösung gehört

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

// Lücke bzw. Kästchen mit hinterlegter Antwort (sichtbar erst mit „Lösungen bei den Aufgaben“)
const attribut = (wert) => String(wert).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const lueckeMit = (wert, stil = "") => `<span class="ab-luecke" data-wert="${attribut(wert)}"${stil}></span>`;
const kreuzMit = (text, richtig) => `<span class="ab-kreuz"${richtig ? " data-richtig" : ""}>${text}</span>`;

// Darstellung einer Trainingsaufgabe. Wertetabellen (Kopfzeile ab der zweiten Spalte nur Zahlen) bekommen
// normale statt fetter x-Werte wie die Wertetabellen im Text des Blatts (.ab-zahlenkopf).
function visualSetzen(aufgabe, ziel) {
    renderVisual(aufgabe, ziel);
    ziel.querySelectorAll("table.daten-tabelle tr").forEach((tr) => {
        const werte = [...tr.querySelectorAll("th")].slice(1);
        if (werte.length && werte.every((th) => /^[−-]?\d[\d\s,]*$/.test(th.textContent.trim()))) tr.classList.add("ab-zahlenkopf");
    });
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
// Inhalt darf geschweifte Klammern bis zur Tiefe 2 enthalten (z. B. MC-Option $\int_{13}^{21} a(t)\,dt$).
const CLOZE = /\{\d+:(MC|MULTICHOICE|NUMERICAL_OPT|NUMERICAL|SHORTANSWER):((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}/g;

// Auswahlfelder mit mehr Optionen stehen nicht als Kästchen auf dem Blatt, sondern als Karofläche.
const MAX_KREUZE = 15;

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
    // Tausendergruppen ab vier Stellen mit geschütztem Leerzeichen (7 770,27; Zahlformat der Plattform)
    const gruppiert = ganz.length > 3 ? ganz.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") : ganz;
    return `${prefix}${zahl < 0 ? "−" : ""}${gruppiert}${nach ? "," + nach : ""}`;
}

// Intervalle „I_1: von ___ bis ___“ (Monotonie, Krümmung): Auf Papier eine Lücke für das ganze Intervall samt
// Klammern. Sie ergeben sich aus den Grenzen: rund bei ±∞, sonst eckig.
const INTERVALL = /\$I(?:_\d)?\$: von \{\d+:/;
function intervallDruck(roh) {
    const grenze = (feld) => {
        const wert = feld.replace(/^\{\d+:\w+:=|\}$/g, "").split(":")[0];
        if (wert === "NONE") return null;
        if (wert === "NEG_INF") return "-\\infty";
        if (wert === "POS_INF") return "\\infty";
        return wert.replace(/,?0+$/, "").replace(",", "{,}") || "0";
    };
    const teile = [...roh.matchAll(/\$(I(?:_\d)?)\$: von (\{[^}]*\}) bis (\{[^}]*\})/g)].map(([, name, links, rechts]) => {
        const von = grenze(links);
        const bis = grenze(rechts);
        if (von === null) return { name, intervall: null };
        return { name, intervall: `${von === "-\\infty" ? "(" : "["}${von};${bis}${bis === "\\infty" ? ")" : "]"}` };
    });
    const html = teile
        .map(({ name, intervall }) => {
            const wert = intervall ? `$${intervall}$` : "–";
            return `<span style="display:inline-block; margin-right:6mm">$${name}=$ ${lueckeMit(wert, ' style="min-width:38mm"')}<span class="ab-optionen">${kreuzMit("existiert nicht", wert === "–")}</span></span>`;
        })
        .join("");
    const loesung = teile
        .map(({ name, intervall }) => (intervall ? `$${name}=${intervall}$` : `$${name}$ existiert nicht`))
        .join(", ");
    return { html, loesung, raum: 4 };
}

// Liefert Druckfassung (html), Lösung (loesung) und geschätzten Schreibraum in Schreibzeilen (raum).
// Ablesen = Aufgabe mit Diagramm und Toleranz ≥ 0,5 (eine große Toleranz allein heißt nicht Ablesen,
// z. B. relative Toleranz bei Geldbeträgen).
function clozeDruck(text, mitDiagramm = false) {
    const roh = String(text);
    if (INTERVALL.test(roh)) return intervallDruck(roh);
    const mitText = roh.replace(CLOZE, "").trim() !== "";
    let auswahl = false;
    let ablesen = false;
    let rechnen = false;
    let optional = false;
    let keine = false;
    let formulieren = false;
    // Mehrere einzelne Felder mit „keine Lösung“ in einer Antwort (x_1 = …  x_2 = …): je Feld ein eigenes Kästchen
    const optionalEinzeln = !/eingabe-gruppe/.test(roh) && (roh.match(/NUMERICAL_OPT/g) || []).length > 1;
    const kreuzNichtExistent = (richtig) => `<span class="ab-optionen">${kreuzMit("existiert nicht", richtig)}</span>`;
    const ersetze = (druck) =>
        roh.replace(CLOZE, (m, typ, inhalt) => {
            if (typ === "MC" || typ === "MULTICHOICE") {
                auswahl = true;
                const optionen = dezimalkommaInFormeln(inhalt).split("~").filter(Boolean);
                if (!druck) return optionen.find((o) => o.startsWith("="))?.slice(1) ?? "";
                // Sehr lange Auswahllisten (Deutungen mit 16 oder 24 Optionen) werden auf Papier frei formuliert.
                if (optionen.length > MAX_KREUZE) {
                    formulieren = true;
                    return "";
                }
                const kaesten = optionen.map((o) => kreuzMit(o.replace(/^=/, ""), o.startsWith("="))).join("");
                return `<span class="ab-optionen">${kaesten}</span>`;
            }
            // Zahl oder „existiert nicht“ (Training: Feld mit Kästchen „keine Lösung“). Auf Papier eine Lücke,
            // dahinter einmal je Antwort das Kästchen „existiert nicht“ (siehe unten).
            if (typ === "NUMERICAL_OPT") {
                rechnen = true;
                optional = true;
                const [wert, tol = "0"] = inhalt.replace(/^=/, "").split(":");
                if (wert === "NONE") keine = true;
                if (!druck && wert === "NONE") return optionalEinzeln ? "existiert nicht" : "";
                const zahl = wert === "NONE" ? "–" : zahlLoesung(wert, parseFloat(tol.replace(",", ".")) || 0, false);
                if (!druck) return `<span class="ab-wert">${zahl}</span>`;
                if (optionalEinzeln) return `${lueckeMit(zahl)}${kreuzNichtExistent(wert === "NONE")}`;
                return mitText ? lueckeMit(zahl) : "";
            }
            if (typ === "NUMERICAL") {
                const [wert, tol = "0"] = inhalt.replace(/^=/, "").split(":");
                const toleranz = parseFloat(tol.replace(",", ".")) || 0;
                const liesAb = mitDiagramm && toleranz >= 0.5;
                if (liesAb) ablesen = true;
                else rechnen = true;
                const zahl = zahlLoesung(wert, toleranz, liesAb);
                if (!druck) return `<span class="ab-wert">${zahl}</span>`;
                return mitText ? lueckeMit(zahl) : "";
            }
            rechnen = true;
            const wort = inhalt.replace(/^=/, "").split("~")[0];
            if (!druck) return wort;
            return mitText ? lueckeMit(wort) : "";
        });
    let html = ersetze(true);
    let loesung = ersetze(false);
    if (optional && !optionalEinzeln) {
        // Gruppe aus x_1 und x_2 (Nullstellen): Das Kästchen gilt für beide Werte und nennt sie deshalb.
        const beide = /eingabe-gruppe[^]*x_1[^]*x_2/.test(roh);
        const hinweis = beide ? "$x_1$ und $x_2$ existieren nicht" : "existiert nicht";
        html += `<span class="ab-optionen">${kreuzMit(hinweis, keine)}</span>`;
        if (keine) loesung = hinweis;
    }
    const raum = rechnen ? 4 : ablesen ? 1 : formulieren ? 2 : auswahl ? 0 : 2;
    return { html, loesung, raum };
}

// Lösungsblatt: die Darstellung mit eingetragenen Lösungen (beim Baum nur die Verteilungstabelle).
function darstellungMitLoesungen(aufgabe, felder) {
    const spec = aufgabe.visual.spec;
    const nurTabelle = spec.type === "baum" && spec.verteilung;
    const quelle = nurTabelle
        ? { visual: { spec: { type: "wkt-tabelle", ...spec.verteilung, felder: spec.felder } } }
        : aufgabe;
    const vis = el("div", "ab-training-visual");
    visualSetzen(quelle, vis);
    felder.forEach(([feld, k]) => {
        const zelle = vis.querySelector(`[data-feld="${feld}"]`);
        if (zelle) zelle.innerHTML = clozeDruck(aufgabe.antworten[k] || "").loesung;
    });
    return vis;
}

// Baumwahl (visual tree-choice): Auf Papier wird der Baum gezeichnet statt aus A–D gewählt. Liefert die
// Teilaufgabe der Wahl und den passenden Baum fürs Lösungsblatt, sonst null.
function baumZeichnen(aufgabe) {
    const spec = aufgabe.visual?.spec;
    if (spec?.type !== "tree-choice") return null;
    const labels = (spec.labels || []).map(String);
    for (const [k, antwort] of (aufgabe.antworten || []).entries()) {
        const m = [...String(antwort).matchAll(CLOZE)][0];
        if (!m || (m[1] !== "MC" && m[1] !== "MULTICHOICE")) continue;
        const richtig = m[2].split("~").find((o) => o.startsWith("="))?.slice(1);
        const idx = labels.indexOf(richtig);
        if (idx >= 0 && spec.options?.[idx]) return { k, baum: spec.options[idx] };
    }
    return null;
}

// Gleichungssysteme der Generatoren stehen als Inline-Formel `\( \begin{align}…\end{align} \)` im Text und
// rücken auf Papier linksbündig und ungleichmäßig ein. Auf dem Blatt werden sie abgesetzt und zentriert
// gesetzt wie im Musterbeispiel (`aligned` in `\[…\]`, abschließendes `\\` entfernt).
function gleichungssystemAbsetzen(text) {
    return String(text || "").replace(
        /\\\(\s*\\begin\{align\*?\}([\s\S]*?)(?:\\\\\s*)?\\end\{align\*?\}\s*\\\)/g,
        (_, zeilen) => `\\[\\begin{aligned}${zeilen}\\end{aligned}\\]`
    );
}

async function training(host) {
    const daten = await ladeJson(`/aufgaben/exports/json/${ctx.gebiet}/${ctx.lernbereich}/${ctx.sammlung}.json`);
    const titel = host.dataset.titel || "Trainingsaufgabe";
    const wahl = host.dataset.abTraining === "auto" ? [glattesteAufgabe(daten)] : indexListe(host.dataset.abTraining);
    const raumVorgabe = String(host.dataset.raum || "").split(",").map((s) => parseInt(s, 10));
    // Eigene Lösung mit Rechenweg und Einheit aus der Quelldatei (der Export kennt nur Endwerte):
    // <div class="ab-training-loesung" data-aufgabe="6" markdown="1">…</div> im Platzhalter.
    const eigene = new Map();
    host.querySelectorAll(":scope > .ab-training-loesung").forEach((d) => {
        d.remove();
        eigene.set(parseInt(d.dataset.aufgabe, 10), d);
    });
    wahl.forEach((i) => {
        if (!daten[i]) return;
        // Reihenfolge der Teilfragen wie in checks.json festgelegt; fester Seed, damit Blatt und Lösung zusammenpassen.
        const a = ctx.questionOrder === "shuffle" ? shuffleQuestionsInTask(daten[i], `${ctx.checkId}#${i}`) : daten[i];
        const box = el("div", "ab-training");
        // Arbeitsauftrag für die Eingaben in der Darstellung (a.auftrag) steht im Druck hinter der Einleitung.
        // Hinweise zur Eingabe am Bildschirm („… zum Beispiel als '-inf' …“) entfallen auf Papier.
        const einleitung = gleichungssystemAbsetzen(a.einleitung).replace(/Für unbeschränkte Intervallgrenzen trägst du [^]*?'\+inf'\.\s?/, "");
        box.appendChild(el("p", null, a.auftrag ? `${einleitung} ${a.auftrag}` : einleitung));
        const zeichnen = baumZeichnen(a);
        if (a.visual && !zeichnen) {
            const vis = el("div", "ab-training-visual");
            if (a.visual.spec?.type) vis.dataset.typ = a.visual.spec.type;
            box.appendChild(vis);
            host.appendChild(box);
            visualSetzen(a, vis);
        }
        // Eingaben in der Darstellung (visual.spec.felder): Zellen bleiben zum Ausfüllen leer, der Auftrag
        // steht hinter der Einleitung (s. o.). Teilaufgaben nur für Antworten ohne Feld.
        const felder = Object.entries(a.visual?.spec?.felder || {});
        const inDarstellung = new Set(felder.map(([, k]) => k));
        const teile = a.fragen.map((frage, k) => ({ frage, k })).filter(({ k }) => !inDarstellung.has(k));
        const lsgInhalt = el("div");
        if (felder.length) {
            // Schreibraum unter der Darstellung: data-raum an der Stelle des ersten Felds, 0 = keiner
            const raum = raumVorgabe[Math.min(...inDarstellung)];
            if (raum !== 0) box.appendChild(rechenraum(Number.isInteger(raum) ? raum : 4));
            lsgInhalt.appendChild(darstellungMitLoesungen(a, felder));
            felder.forEach(([feld, k]) => {
                const zelle = box.querySelector(`.ab-training-visual [data-feld="${feld}"]`);
                if (zelle) zelle.dataset.wert = formelnMaskieren(clozeDruck(a.antworten[k] || "").loesung);
            });
        }
        // Eine einzige Teilaufgabe ohne Buchstaben.
        const listenklasse = teile.length > 1 ? "ab-teilaufgaben" : "ab-teilaufgaben ab-teilaufgaben--einzeln";
        const ol = el("ol", listenklasse);
        const lsg = el("ol", listenklasse);
        teile.forEach(({ frage, k }) => {
            if (zeichnen?.k === k) {
                const li = el("li", null, "Zeichne das Baumdiagramm zum Sachverhalt.");
                li.appendChild(rechenraum(Number.isInteger(raumVorgabe[k]) ? raumVorgabe[k] : 6));
                ol.appendChild(li);
                const lsgLi = el("li");
                visualSetzen({ visual: { spec: { type: "baum", baum: zeichnen.baum } } }, lsgLi);
                lsg.appendChild(lsgLi);
                return;
            }
            const d = clozeDruck(a.antworten[k] || "", Boolean(a.visual));
            // Frage nur aus einem Variablennamen (z. B. „a“, gesuchter Wert in Diagramm oder Matrix):
            // auf Papier „a = ___“ ohne Rechenraum.
            const variable = /^[a-zA-Z]$/.test(frage.trim()) ? frage.trim() : null;
            const li = variable
                ? el("li", "ab-wertfrage", `$${variable}=$ ${lueckeMit(d.loesung)}`)
                : el("li", null, `${gleichungssystemAbsetzen(frage)}${d.html ? `<div class="ab-antwortzeile">${d.html}</div>` : ""}`);
            const raum = Number.isInteger(raumVorgabe[k]) ? raumVorgabe[k] : variable ? 0 : d.raum;
            if (raum) li.appendChild(rechenraum(raum));
            ol.appendChild(li);
            lsg.appendChild(el("li", null, d.loesung));
        });
        if (teile.length) {
            box.appendChild(ol);
            lsgInhalt.appendChild(lsg);
        }
        host.appendChild(box);
        loesungen.push({ titel, el: eigene.get(i) || lsgInhalt, art: "training", ort: box });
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

    // Aufgabe und fehlerhafte Lösung bilden zusammen das Material (gestrichelter Kasten, Aufgabe ohne Kopfzeile);
    // darunter die Aufträge als Teilaufgaben a), b), c), jede mit eigenem Schreibraum.
    const material = el("div", "ab-fehler");
    material.appendChild(aufgabe);
    material.appendChild(el("p", "ab-fehler__kopf", "Diese Lösung enthält einen Fehler."));
    material.appendChild(falsch);
    host.appendChild(material);

    const texte = ["Finde den Fehler und erkläre, was hier falsch gedacht wurde.", "Korrigiere die Lösung."];
    if (host.dataset.zusatz) texte.push(host.dataset.zusatz);
    // data-raum: Schreibzeilen je Auftrag („2,5,2“) oder eine Summe („7“), die verteilt wird.
    const vorgabe = String(host.dataset.raum || "").split(",").map((s) => parseInt(s, 10)).filter(Number.isInteger);
    let raeume;
    if (vorgabe.length === texte.length) raeume = vorgabe;
    else {
        const summe = vorgabe[0] || (texte.length === 3 ? 7 : 5);
        const rest = summe - 2 - (texte.length === 3 ? 2 : 0);
        raeume = texte.length === 3 ? [2, Math.max(3, rest), 2] : [2, Math.max(3, rest)];
    }
    const ol = el("ol", "ab-teilaufgaben");
    texte.forEach((t, k) => {
        const li = el("li", null, t);
        li.appendChild(rechenraum(raeume[k]));
        ol.appendChild(li);
    });
    host.appendChild(ol);
    loesungen.push({ titel, el: aufloesung, art: "fehler", ort: host });
}

/* ---- Abschlusscheck ---- */
async function test(host) {
    const daten = await ladeJson(`/test/${ctx.gebiet}/${ctx.lernbereich}/${ctx.checkId}.json`);
    const titel = host.dataset.titel || "Abschlusscheck";
    const wahl = host.dataset.abTest === "auto" ? [0, 2, 4, 6, 8] : indexListe(host.dataset.abTest);
    const ol = el("ol", "ab-sc");
    const lsg = el("ol", "ab-sc-loesung");
    // Enden alle Fragen auf eine Vier-Felder-Tafel, steht sie rechts neben Frage und Antworten, die Fragen zweispaltig.
    const geteilt = wahl.map((i) => /^([\s\S]+?)(\\\[\\begin\{array\}\{c\|cc\|c\}[\s\S]+\\\])$/.exec(daten.fragen[i]?.frage || ""));
    const neben = geteilt.every(Boolean);
    ol.classList.toggle("ab-sc--neben", neben);
    wahl.forEach((i, nr) => {
        const f = daten.fragen[i];
        if (!f) return;
        const reihenfolge = mische(f.antworten.length, i + 1);
        const li = el("li", null, neben ? "" : `<p>${f.frage}</p>`);
        const opts = el("div", "ab-optionen ab-optionen--sc");
        reihenfolge.forEach((k, pos) => {
            const option = el("span", "ab-kreuz", `${"ABCD"[pos]})&nbsp;${f.antworten[k]}`);
            if (k === 0) option.dataset.richtig = "";
            opts.appendChild(option);
        });
        if (neben) {
            const reihe = el("div", "ab-sc-reihe");
            const text = el("div", "ab-sc-text", `<p>${geteilt[nr][1]}</p>`);
            text.appendChild(opts);
            reihe.append(text, el("div", "ab-sc-formel", geteilt[nr][2]));
            li.appendChild(reihe);
        } else {
            li.appendChild(opts);
        }
        ol.appendChild(li);
        const pos = reihenfolge.indexOf(0);
        lsg.appendChild(el("li", null, `${"ABCD"[pos]})&nbsp;${f.antworten[0]}`));
    });
    host.appendChild(ol);
    loesungen.push({ titel, el: lsg, art: "test", ort: host });
}

/* ---- Lösungen aus dem Text der Quelldatei ---- */
function textLoesung(block) {
    loesungen.push({ titel: block.dataset.titel || "", el: block, art: "text", ort: block.parentElement, nach: block.previousElementSibling });
}

// Venn-Diagramme (Musterbeispiel, Trainingsaufgabe): Es wird nichts abgelesen, auf dem Papier genügen 52 mm Höhe.
function vennKompakt(wurzel) {
    if (!window.Plotly) return;
    wurzel.querySelectorAll('.venn-auto, .ab-training-visual[data-typ="venn"]').forEach((host) => {
        const div = host.matches(".js-plotly-plot") ? host : host.querySelector(".js-plotly-plot");
        if (!div) return;
        for (let e = div; e; e = e === host ? null : e.parentElement) e.style.height = "52mm";
        window.Plotly.relayout(div, {
            height: 52 * MM,
            annotations: (div.layout.annotations || []).map((a) => ({ ...a, font: { ...a.font, size: 17 } })),
        });
    });
}

// Histogramme der Binomialverteilung: Balkenhöhen auf dem Papier auf zwei Nachkommastellen ablesbar machen
// (beschriftetes Gitter alle 0,05, feines Gitter alle 0,01, oberer Rand auf das nächste Vielfache von 0,05),
// mit Achsentiteln, Dezimalkomma und schmalen Rändern.
function histogrammeAblesbar(wurzel) {
    if (!window.Plotly) return;
    wurzel.querySelectorAll(".js-plotly-plot").forEach((div) => {
        if (!Array.isArray(div.data)) return;
        const balken = div.data.find((tr) => tr.type === "bar" && /^P\(X\s*[=≤]/.test(tr.name || ""));
        if (!balken) {
            // Leeres Diagramm zum Einzeichnen eines Histogramms (graph.html mit y-Achse „P(X = k)“ oder „P(X ≤ k)“):
            // gleiches Gitter
            const yAchse = div.layout?.yaxis?.title;
            const yTitel = typeof yAchse === "string" ? yAchse : yAchse?.text || "";
            if (/^P\(X\s*[=≤]/.test(yTitel)) {
                window.Plotly.relayout(div, {
                    separators: ", ",
                    "xaxis.zeroline": false,
                    "yaxis.tickformat": ".2f",
                    "yaxis.gridcolor": "#999",
                    "yaxis.minor": { dtick: yTitel.includes("≤") ? 0.02 : 0.01, showgrid: true, gridcolor: "#ddd" },
                });
            }
            return;
        }
        const max = Math.max(...balken.y);
        const kumuliert = (balken.name || "").includes("≤");
        const oben = kumuliert ? 1 : Math.min(1, Math.ceil((max + 0.005) / 0.05) * 0.05);
        window.Plotly.relayout(div, {
            separators: ", ",
            margin: { t: 10, r: 10, b: 45, l: 60 },
            "xaxis.title": { text: "Anzahl der Treffer k" },
            "yaxis.title": { text: kumuliert ? "P(X ≤ k)" : "P(X = k)" },
            "yaxis.range": [0, oben],
            "yaxis.dtick": kumuliert ? 0.1 : 0.05,
            "yaxis.tickformat": ".2f",
            "yaxis.showgrid": true,
            "yaxis.gridcolor": "#999",
            "yaxis.minor": { dtick: kumuliert ? 0.02 : 0.01, showgrid: true, gridcolor: "#ddd" },
        });
    });
}

/* ---- Graphen beschriften ---- */
// Auf Papier, oft schwarz-weiß gedruckt, sind Linien nur über Farbe nicht zu unterscheiden. Jede benannte
// Funktionslinie bekommt ihren Namen direkt am Graphen; die Legende entfällt. Standardposition: letzter
// sichtbarer Punkt der Linie (steigend links darüber, fallend rechts darüber). Abweichend in graph.html je Funktion
// "beschriftung_x" (x-Stelle) und optional "beschriftung_seite" ("links" | "rechts" | "oben" | "unten" |
// "rechts_unten" | "links_unten").
// Punkte in graph.html mit "label" bekommen eine sichtbare Beschriftung (am Bildschirm nur beim Überfahren);
// Lage über "label_seite" (Standard "rechts") oder abgesetzt mit Pfeil über "ax"/"ay" (Pixel);
// "ohne_punkt": true zeigt nur die Beschriftung.
function graphenBeschriften(wurzel) {
    if (!window.Plotly) return;
    wurzel.querySelectorAll(".js-plotly-plot").forEach((div) => {
        if (!div._fullLayout || !Array.isArray(div.data)) return;
        let vorgaben = [];
        // Trainingsaufgabe: Lage der Namen über "data-beschriftung" am Platzhalter (gleiche Felder wie in graph.html)
        const eigene = div.closest("[data-ab-training]")?.dataset.beschriftung;
        try { vorgaben = JSON.parse(eigene || div.dataset.funktionen || "[]"); } catch { vorgaben = []; }
        const xr = div._fullLayout.xaxis.range;
        const yr = div._fullLayout.yaxis.range;
        const innen = (x, y) => x != null && y != null && x >= xr[0] && x <= xr[1] && y >= yr[0] && y <= yr[1];
        const anmerkungen = [...(div.layout.annotations || [])];
        const ausblenden = [];
        const lagen = {
            links: { xanchor: "right", yanchor: "bottom", xshift: -2, yshift: 2 },
            rechts: { xanchor: "left", yanchor: "bottom", xshift: 4, yshift: 2 },
            oben: { xanchor: "center", yanchor: "bottom", yshift: 6 },
            unten: { xanchor: "center", yanchor: "top", yshift: -6 },
            rechts_unten: { xanchor: "left", yanchor: "top", xshift: 4, yshift: -2 },
            links_unten: { xanchor: "right", yanchor: "top", xshift: -2, yshift: -2 },
        };
        let punkte = [];
        try { punkte = JSON.parse(div.dataset.punkte || "[]"); } catch { punkte = []; }
        (Array.isArray(punkte) ? punkte : []).filter((pt) => pt.label).forEach((pt) => {
            const basis = { x: pt.x, y: pt.y, xref: "x", yref: "y", text: pt.label, font: { size: 12, color: "#1a1a2e" } };
            // Mit "ax"/"ay" (Pixelversatz wie im Warm-Up) steht die Beschriftung abgesetzt, mit Hinweispfeil.
            anmerkungen.push(pt.ax !== undefined || pt.ay !== undefined
                ? { ...basis, showarrow: true, arrowhead: 0, arrowwidth: 1, arrowcolor: "#1a1a2e", standoff: 4,
                    ax: Number(pt.ax || 0), ay: Number(pt.ay || 0) }
                : { ...basis, showarrow: false, ...(lagen[pt.label_seite || "rechts"] || lagen.rechts) });
        });
        div.data.forEach((tr, i) => {
            if (!tr.name || !String(tr.mode || "").includes("lines") || tr.fill) return;
            if (tr.showlegend === false) return;
            const vorgabe = vorgaben.find((f) => f.name === tr.name) || {};
            let idx = -1;
            if (vorgabe.beschriftung_x !== undefined) {
                let best = Infinity;
                tr.x.forEach((x, k) => {
                    const d = Math.abs(x - Number(vorgabe.beschriftung_x));
                    if (d < best && innen(x, tr.y[k])) { best = d; idx = k; }
                });
            } else {
                for (let k = tr.x.length - 1; k >= 0; k--) if (innen(tr.x[k], tr.y[k])) { idx = k; break; }
            }
            if (idx < 0) return;
            // Standard: auf die Seite, von der die Linie nicht kommt (steigend links darüber, fallend rechts darüber)
            let k0 = idx - 1;
            while (k0 >= 0 && tr.y[k0] == null) k0--;
            const faellt = k0 >= 0 && tr.y[idx] < tr.y[k0];
            // Fallende Linie, die am rechten Rand endet: rechts daneben wäre die Beschriftung abgeschnitten, also links darunter.
            const amRand = vorgabe.beschriftung_x === undefined && tr.x[idx] >= xr[1] - 0.02 * (xr[1] - xr[0]);
            const seite = vorgabe.beschriftung_seite || (faellt ? (amRand ? "links_unten" : "rechts") : "links");
            const lage = lagen[seite] || {};
            anmerkungen.push({
                x: tr.x[idx], y: tr.y[idx], xref: "x", yref: "y", text: tr.name, showarrow: false,
                font: { size: 13, color: "#1a1a2e" }, ...lage,
            });
            ausblenden.push(i);
        });
        // Punkte mit "ohne_punkt": nur Beschriftung (z. B. in einer Fläche), Markierung unsichtbar
        const pIdx = div.data.findIndex((tr) => tr.name === "Punkte");
        if (pIdx >= 0 && Array.isArray(punkte) && punkte.some((pt) => pt.ohne_punkt)) {
            window.Plotly.restyle(div, { "marker.opacity": [punkte.map((pt) => (pt.ohne_punkt ? 0 : 1))] }, [pIdx]);
        }
        // Dezimalkomma an den Achsen (z. B. Zeitachse in Schritten von 0,5 Jahren)
        if (!ausblenden.length && anmerkungen.length === (div.layout.annotations || []).length) {
            window.Plotly.relayout(div, { separators: ", " });
            return;
        }
        if (ausblenden.length) window.Plotly.restyle(div, { showlegend: false }, ausblenden);
        window.Plotly.relayout(div, { annotations: anmerkungen, showlegend: false, separators: ", " });
    });
}

async function aufbauen() {
    const blatt = document.querySelector(".ab-blatt");
    // Lösungsblatt während des Aufbaus sichtbar: Nur dann haben seine Diagramme und Formeln die echte Satzbreite.
    body.classList.remove("ab-ohne-loesungen");

    // In Dokumentreihenfolge abarbeiten, damit das Lösungsblatt der Reihenfolge des Blatts folgt.
    const knoten = blatt.querySelectorAll(
        "[data-ab-beispiel], [data-ab-training], [data-ab-fehler], [data-ab-test], .ab-loesung"
    );
    for (const k of knoten) {
        try {
            if (k.matches("[data-ab-beispiel]")) await beispiel(k);
            else if (k.matches("[data-ab-training]")) await training(k);
            else if (k.matches("[data-ab-fehler]")) await fehlerFinden(k);
            else if (k.matches("[data-ab-test]")) await test(k);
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

    initSkriptVisuals(dokument);

    // Druck (auch schwarz-weiß): Funktionsnamen direkt an die Graphen statt in eine Legende.
    graphenBeschriften(dokument); // Blatt und Lösungsblatt
    histogrammeAblesbar(dokument);
    vennKompakt(dokument);

    if (window.MathJax?.startup?.promise) {
        await window.MathJax.startup.promise;
        await window.MathJax.typesetPromise([dokument]);
    }
    // Diagramme, die vor dem Einfügen gezeichnet wurden, haben die Plotly-Standardbreite (700 px, breiter als der
    // Satzspiegel; dann verkleinert Chromium beim Drucken das ganze Dokument): an die Satzbreite anpassen.
    // Das Blatt ist weißes Papier, auch im dunklen Theme der Seite: Diagrammfarben aus den Variablen von .ab-blatt.
    await plotsAufPapier(dokument, blatt);
    if (window.Plotly) await Promise.all([...dokument.querySelectorAll(".js-plotly-plot")].map((d) => window.Plotly.Plots.resize(d)));
    kurzeOptionenInEinerZeile(dokument);
    body.classList.toggle("ab-ohne-loesungen", !schalter?.checked);
    mitFolgendemZusammenhalten(blatt);
    body.classList.add("ab-bereit");
}

// Ankreuzoptionen (Verständnisfrage, Abschlusscheck): Passen alle Optionen nebeneinander in eine Zeile
// (z. B. „34 %“, „52 %“, „80 %“), stehen sie in einer Zeile statt in zwei Spalten (2026-12-18).
// Nach dem Formelsatz messen; verborgene Listen (Breite 0) bleiben unverändert.
function kurzeOptionenInEinerZeile(wurzel) {
    wurzel.querySelectorAll(".ab-sc:not(.ab-sc--neben) .ab-optionen--sc, .ab-optionen--sc:not(.ab-sc *)").forEach((liste) => {
        if (!liste.clientWidth) return;
        liste.classList.add("ab-optionen--zeile");
        if (liste.scrollWidth > liste.clientWidth + 1) liste.classList.remove("ab-optionen--zeile");
    });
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
    // fette Zwischenzeile mit Formel oder kurzem Zusatz („**Potenz** $(A\cdot B)^2$“, „**a)** Dimensionen vergleichen“)
    if (kind?.tagName === "STRONG" && t.startsWith(kind.textContent.trim()) && t.length < 60 && !/[.!?]$/.test(t)) return true;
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
        // Abstand bis zum Folgeblock (Außenabstand, z. B. über abgesetzten Formeln) gehört zum Bedarf, soweit er die Sicherheit übersteigt.
        const luecke = Math.max(0, folge.getBoundingClientRect().top - e.getBoundingClientRect().bottom);
        reserve.set(e, Math.min(bedarf(folge) + Math.max(0, luecke - SICHERHEIT), 200 * MM));
    });
    // Trainingsaufgabe und Abschlusscheck dürfen umbrechen (CSS), aber nur, wenn sie nicht auf eine Seite passen.
    const lang = ".ab-aufgabe:has([data-ab-training]), .ab-aufgabe:has([data-ab-test])";
    [...(wurzel.matches(lang) ? [wurzel] : []), ...wurzel.querySelectorAll(lang)].forEach((s) => {
        if (s.offsetHeight < 240 * MM) s.classList.add("ab-ungeteilt");
    });

    reserve.forEach((r, e) => {
        e.classList.add("ab-ueberleitung");
        e.style.setProperty("--ab-folge", `${Math.round(r)}px`);
    });
}

// Gelöste Fassungen der Aufgaben sind anders hoch: Umbruchhilfen in Druckgröße neu bemessen.
function umbruchNeu(kopien) {
    kopien.forEach((k) => {
        k.classList.remove("ab-ungeteilt");
        k.querySelectorAll(".ab-ueberleitung").forEach((e) => {
            e.classList.remove("ab-ueberleitung");
            e.style.removeProperty("--ab-folge");
        });
    });
    papier.style.transform = "none";
    // Diagramme und lange Formeln des Lösungsblatts sind für die Satzbreite gemacht; im eingerückten Kasten verkleinern
    kopien.flatMap((k) => [...k.querySelectorAll(".ab-eingeblendet .js-plotly-plot, mjx-container")]).forEach((d) => {
        const breite = d.querySelector(".main-svg, mjx-math")?.getBoundingClientRect().width;
        const halter = d.parentElement.closest("p, li, td, div");
        const stil = getComputedStyle(halter);
        const platz = halter.clientWidth - parseFloat(stil.paddingLeft) - parseFloat(stil.paddingRight);
        if (breite > platz && platz > 0) d.style.zoom = (platz / breite - 0.002).toFixed(3);
    });
    kopien.forEach(mitFolgendemZusammenhalten);
    papier.style.removeProperty("transform");
}

// Bildschirm: Das Papier (immer in Druckbreite gesetzt) als Ganzes auf die Modulbreite skalieren, wie ein PDF in
// Seitenbreite (CSS: .ab-papier). Die Skalierung ändert den Platz im Seitenfluss nicht: Höhe über den Rand ausgleichen.
const papier = dokument.querySelector(".ab-papier");
function massstabSetzen() {
    const stil = getComputedStyle(dokument);
    const platz = dokument.clientWidth - parseFloat(stil.paddingLeft) - parseFloat(stil.paddingRight);
    if (platz <= 0 || !papier.offsetWidth) return;
    const massstab = platz / papier.offsetWidth;
    papier.style.setProperty("--ab-massstab", massstab.toFixed(4));
    papier.style.setProperty("--ab-ausgleich", `${Math.round(papier.offsetHeight * (massstab - 1))}px`);
}
const beobachter = new ResizeObserver(massstabSetzen);
beobachter.observe(dokument);
beobachter.observe(papier);

const schalter = document.getElementById("ab-loesungen-schalter");
schalter?.addEventListener("change", () => {
    body.classList.toggle("ab-ohne-loesungen", !schalter.checked);
});

// Lösungen direkt bei den Aufgaben; bedienbar, sobald das Blatt steht
const inlineSchalter = document.getElementById("ab-inline-schalter");
const umschalten = loesungenUmschalter(dokument.querySelector(".ab-inhalt"), loesungen, umbruchNeu);
inlineSchalter?.addEventListener("change", () => {
    if (body.classList.contains("ab-bereit")) umschalten(inlineSchalter.checked);
});

// Check-Liste im Modulkopf: Checks mit Blatt führen zu ihrer Seite (arbeitsblaetter.json: check_id → URL), die übrigen sind
// gesperrt. Werkzeugleiste (Tipps, Beispiel, Notizen) auf den Check des Blatts einstellen.
async function checkListeUndWerkzeuge() {
    markiereCheck(ctx.checkId);
    const checks = await getChecksByLernbereich(ctx.lernbereich);
    const check = checks.find((c) => String(c.check_id) === ctx.checkId);
    // Erst melden, wenn die Werkzeugleiste verdrahtet ist (app.js lädt nach diesem Skript).
    if (document.readyState !== "complete") await new Promise((r) => window.addEventListener("load", r, { once: true }));
    if (check) window.dispatchEvent(new CustomEvent("check-stage:change", { detail: { checkId: ctx.checkId, check } }));
    const blaetter = await (await fetch("/arbeitsblaetter.json")).json();
    bindeCheckListe({ ziele: new Map(Object.entries(blaetter)), grund: "Zu diesem Check gibt es noch kein Arbeitsblatt" });
}
checkListeUndWerkzeuge().catch(() => {});

// Auch nach einem Fehler im Aufbau zeigen: Das Papier ist bis ab-bereit verborgen.
aufbauen().finally(() => {
    body.classList.add("ab-bereit");
    if (inlineSchalter?.checked) umschalten(true);
});
