// Modul Arbeitsblatt: Lösungen direkt bei den Aufgaben (Schalter #ab-inline-schalter, Regeln: docs/arbeitsblatt.md).
// Jede Aufgabe mit Lösung wird einmal als gelöste Fassung kopiert und beim Umschalten gegen das Original getauscht.
// Ausgeschaltet steht deshalb genau das Blatt wie ohne diese Datei.
// In der Kopie: Karoflächen weg, Kreuze gesetzt, Lücken gefüllt, Lösungstext hinter der Teilaufgabe.
//   Training und Abschlusscheck: arbeitsblatt.js legt die Antworten an den Feldern ab (data-wert, data-richtig).
//   Text der Quelldatei: Lücken, Tabellen und Kreuze werden nur gefüllt, wenn die Lösung eindeutig dazu passt.
//   Sonst bleiben sie leer, und die Lösung steht darunter. Die Lösung selbst steht immer vollständig da.

const LUECKE = "\u25a1"; // steht in Zeichenfolgen für eine Lücke
const TRENNUNG = "\u00a6"; // steht für Zeilenwechsel, \quad und Folgepfeil in Formeln

let nummer = 0;
const html = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ---- Text und Formeln vergleichbar machen ---- */

// Formel in Zeichen zerlegen; Abstände und Ausrichtung zählen nicht. „&“ bleibt nur in Matrizen, dort trennt es Einträge.
const TEX = /\\(?:text|mbox)\{[^{}]*\}|\\begin\{(?:align\*?|aligned)\}|\\end\{(?:align\*?|aligned)\}|\\\\(?:\[[^\]]*\])?|\\luecke(?:\[[^\]]*\])?|\\[a-zA-Z]+|\\.|\s+|[^]/g;
const TRENNER = /^(?:\\\\(?:\[[^\]]*\])?|\\q?quad|\\Leftrightarrow|\\Rightarrow)$/;
function formelZeichen(tex) {
    const matrix = /\{(?:[pbv]?matrix|array)\}/.test(tex);
    return [...tex.matchAll(TEX)]
        .map((m) => ({ s: m[0] === "\u2019" ? "'" : m[0], pos: m.index })) // kramdown setzt f'(x) in Tabellen mit ’
        .filter(({ s }) => s.trim() && (matrix || s !== "&") && !/^(?:\\[ ,;:!]|\\left|\\right|\\(?:begin|end)\{.*)$/.test(s))
        .map((z) => (z.s.startsWith("\\luecke") ? { ...z, s: LUECKE, lang: z.s.length } : TRENNER.test(z.s) ? { ...z, s: TRENNUNG } : z));
}

// Zeichen eines Elements in Lesereihenfolge: Wörter, Satzzeichen, Formeln in $…$, Lücken mit ihrem Ort.
function zeichenVon(wurzel) {
    const aus = [];
    const geh = (n) => {
        if (n.nodeType === Node.TEXT_NODE) {
            (n.data.match(/[\p{L}\p{N}]+|[^\s\p{L}\p{N}]/gu) || []).forEach((s) => aus.push({ s }));
        } else if (n.nodeType === Node.ELEMENT_NODE) {
            if (n.matches("mjx-container")) {
                aus.push({ s: "$" });
                formelZeichen(n.dataset.abTex || "").forEach((z) => aus.push({ ...z, formel: n }));
                aus.push({ s: "$" });
            } else if (n.matches(".ab-luecke")) aus.push({ s: LUECKE, luecke: n });
            else if (!n.matches(".js-plotly-plot, svg, script, style")) n.childNodes.forEach(geh);
        }
    };
    geh(wurzel);
    return aus;
}

const text = (knoten) =>
    [knoten].flat().map((k) => zeichenVon(k).map((z) => z.s).join(" ")).join(" ").replace(/\s+/g, " ").trim().toLowerCase();

// Trennungen am Rand und das Satzzeichen am Ende einer Formel weglassen
function ohneSatzzeichen(zeichen) {
    let a = 0;
    let b = zeichen.length;
    while (zeichen[a]?.s === TRENNUNG) a++;
    while (b > a && [TRENNUNG, ".", ","].includes(zeichen[b - 1].s)) b--;
    return zeichen.slice(a, b);
}

// Formeln einer Zeichenfolge: ganze Formel und ihre Teile zwischen den Trennern (Zeile, die mit „=“ beginnt, gehört zur vorigen).
function formelTeile(zeichen) {
    const teile = [[]];
    zeichen.forEach((z, i) => {
        if (z.s === TRENNUNG) {
            if (!/^(?:=|<|>|\\(?:leq|geq|approx|le|ge))$/.test(zeichen[i + 1]?.s || "")) teile.push([]);
        } else teile.at(-1).push(z);
    });
    return teile.map(ohneSatzzeichen).filter((t) => t.length);
}

/* ---- Lücken ---- */

// Muster (Zeichen mit Lücken) ab einer Stelle der Quelle: Liefert den Inhalt je Lücke (Listen von Zeichen, so kurz wie
// möglich) und das Ende, sonst null. Aussichtslose Stellen werden gemerkt, der Aufwand bleibt klein.
const MAX_INHALT = 25;
function passe(muster, quelle, ab, amEnde) {
    const tot = new Set();
    const geh = (i, j) => {
        if (i === muster.length) return amEnde(j) ? [] : null;
        const stand = i * (quelle.length + 1) + j;
        if (tot.has(stand)) return null;
        if (muster[i].s !== LUECKE) {
            const rest = quelle[j] === muster[i].s ? geh(i + 1, j + 1) : null;
            if (rest) return rest;
        } else {
            for (let k = j + 1; k <= Math.min(quelle.length, j + MAX_INHALT); k++) {
                const rest = geh(i + 1, k);
                if (rest) return [quelle.slice(j, k), ...rest];
            }
        }
        tot.add(stand);
        return null;
    };
    return geh(0, ab);
}

// Einsetzbar: Klammern ausgeglichen, keine Grenze einer Formel, Zeile oder Matrixspalte mittendrin, in Formeln kein
// zweiter Wert (Komma), keine Ungleichung, kein Umformungsschritt, kein halber Term. Eine Kette „… = …“ nur hinter „=“.
function brauchbar(fund, inFormel, davor) {
    let tiefe = 0;
    for (const s of fund) {
        if (s === "{") tiefe++;
        if (s === "}" && --tiefe < 0) return false;
    }
    if (tiefe || fund.includes("¶")) return false;
    if (!inFormel) return fund.filter((s) => s === "$").length % 2 === 0;
    if (fund.some((s) => ["$", TRENNUNG, "&"].includes(s))) return false;
    if (fund.length === 1) return true;
    if (fund.some((s, i) => s === "," && fund[i - 1] !== "{")) return false;
    if (fund.some((s) => /^(?:<|>|\\leq?|\\geq?|\\neq|\|)$/.test(s))) return false;
    if (fund.some((s) => /^\\(?:vert|mid)$/.test(s)) && !fund.slice(0, 2).includes("(")) return false; // außer Punkt P(2|3)
    if (fund.some((s) => /^(?:=|\\approx)$/.test(s)) && !/^(?:=|\\approx)$/.test(davor || "")) return false;
    if (fund.slice(-2).join("") === "=0") return false;
    return !/^(?:\\cdot|=|:)$/.test(fund[0]) && !/^(?:\\cdot|[-+=:(])$/.test(fund.at(-1));
}

// Fund als Formel; Tausendergruppen wieder mit \,
function fundTex(fund) {
    const aus = [];
    for (let i = 0; i < fund.length; i++) {
        let zahl = "";
        const nachkomma = fund[i - 1] === "}" && fund[i - 2] === ",";
        while (/^\d$/.test(fund[i])) zahl += fund[i++];
        if (zahl) aus.push(nachkomma || zahl.length < 4 ? zahl : zahl.replace(/\B(?=(\d{3})+$)/g, "\\,"));
        if (i < fund.length) aus.push(fund[i]);
    }
    return aus.join(" ").replace(/ ?\{ , \} ?/g, "{,}");
}

// Fund im Fließtext wieder lesbar setzen: Wörter mit Leerzeichen, Formeln in $…$.
function fundText(fund) {
    let formel = null;
    let aus = "";
    fund.forEach((s) => {
        if (s === "$") {
            if (formel) aus += `${fundTex(formel)}$`;
            else aus += `${aus && !/[(„\s]$/.test(aus) ? " " : ""}$`;
            formel = formel ? null : [];
        } else if (formel) formel.push(s);
        else aus += (aus && !/^[.,;:!?)%“]$/.test(s) && !/(?:[(„]|\d,)$/.test(aus) ? "\u00a0" : "") + s;
    });
    return html(aus);
}

// Lücken im Text der Aufgabe aus der Lösung füllen: erst ganze Sätze, dann einzelne Formeln. Gefüllt wird nur, wenn der
// Satz bzw. die Formel mit Lücken genau einmal in der Aufgabe und mit genau einem Inhalt in der Lösung vorkommt;
// das Ergebnis ist also wörtlich ein Satz bzw. eine Formel der Lösung.
const vor = (zeichen, z) => zeichen[zeichen.indexOf(z) - 1]?.s;

// In die Lücke einer Formel kommt von einer Kette „2·3+1 = 7“ nur das Ergebnis, der Weg steht darunter in der Lösung.
function ergebnis(fund) {
    let tiefe = 0;
    let ab = 0;
    fund.forEach((s, i) => {
        if (s === "{" || s === "(") tiefe++;
        if (s === "}" || s === ")") tiefe--;
        if (!tiefe && /^(?:=|\\approx)$/.test(s)) ab = i + 1;
    });
    return fund.slice(ab);
}

function lueckenFuellen(bereich, loesung) {
    const werte = new Map(); // Zeichen der Lücke → Fund
    const quelle = [".", ...loesung.flatMap((k) => [...zeichenVon(k).map((z) => z.s), "¶"])];
    const formeln = loesung.flatMap((k) => {
        const alle = [];
        [k, ...k.querySelectorAll("*")].filter((e) => e.matches?.("mjx-container")).forEach((c) => {
            const z = formelZeichen(c.dataset.abTex || "");
            alle.push(ohneSatzzeichen(z), ...formelTeile(z));
        });
        return alle.map((z) => z.map((x) => x.s));
    });

    const bloecke = bereich.filter((b) => !b.querySelector("p, li, td"));
    bloecke.forEach((b) => {
        const saetze = [[]];
        zeichenVon(b).forEach((z) => {
            saetze.at(-1).push(z);
            if (!z.formel && /^[.!?]$/.test(z.s)) saetze.push([]);
        });
        saetze.forEach((satz) => {
            const luecken = satz.filter((z) => z.s === LUECKE);
            const woerter = satz.filter((z) => !z.formel && /^\p{L}{2,}$/u.test(z.s)).length;
            if (!luecken.length || woerter < 2) return;
            const kern = satz.at(-1).s === "." ? satz.slice(0, -1) : satz;
            const funde = new Map();
            quelle.forEach((s, i) => {
                if (!/^[.:!?¶]$/.test(s)) return;
                const fund = passe(kern, quelle, i + 1, (j) => /^[.¶]$/.test(quelle[j]));
                if (fund) funde.set(JSON.stringify(fund), fund);
            });
            const [fund] = funde.values();
            if (funde.size === 1 && fund.every((f, i) => brauchbar(f, Boolean(luecken[i].formel), vor(kern, luecken[i])))) {
                luecken.forEach((z, i) => werte.set(z, fund[i]));
            }
        });
        b._abZeichen = saetze.flat();
    });

    const einzeln = [];
    const container = new Map();
    bloecke.forEach((b) => b._abZeichen.forEach((z) => {
        if (z.formel) container.set(z.formel, [...(container.get(z.formel) || []), z]);
    }));
    container.forEach((zeichen) => {
        if (!zeichen.some((z) => z.s === LUECKE && !werte.has(z))) return;
        const ganz = ohneSatzzeichen(zeichen);
        const teile = formelTeile(zeichen);
        einzeln.push({ ganz, teile: teile.length > 1 ? teile : [] });
    });
    const muster = (z) => z.map((x) => x.s).join(" ");
    const anzahl = new Map();
    einzeln.flatMap((e) => [e.ganz, ...e.teile]).forEach((z) => anzahl.set(muster(z), (anzahl.get(muster(z)) || 0) + 1));
    const versuche = (z) => {
        const luecken = z.filter((x) => x.s === LUECKE);
        if (!luecken.length || z.length === luecken.length || anzahl.get(muster(z)) > 1) return false;
        // zwei Lücken ohne Zeichen dazwischen: Grenze unbestimmt
        if (z.some((x, i) => x.s === LUECKE && z[i + 1]?.s === LUECKE)) return false;
        const funde = new Map();
        formeln.forEach((f) => {
            const fund = passe(z, f, 0, (j) => j === f.length);
            if (fund) funde.set(f.join(" "), fund);
        });
        if (funde.size !== 1) return false;
        const [fund] = funde.values();
        if (!fund.every((f, i) => brauchbar(f, true, vor(z, luecken[i])))) return false;
        luecken.forEach((x, i) => { if (!werte.has(x)) werte.set(x, fund[i]); });
        return true;
    };
    einzeln.forEach(({ ganz, teile }) => { if (!versuche(ganz)) teile.forEach(versuche); });

    // Einsetzen: Lücken im Text direkt, Formeln mit Lücken neu setzen lassen
    bloecke.forEach((b) => {
        b._abZeichen.filter((z) => z.luecke && werte.has(z)).forEach((z) => wertSetzen(z.luecke, fundText(werte.get(z))));
        delete b._abZeichen;
    });
    container.forEach((zeichen, c) => {
        const voll = zeichen.filter((z) => werte.has(z)).sort((a, b) => b.pos - a.pos);
        if (!voll.length) return;
        let tex = c.dataset.abTex;
        voll.forEach((z) => {
            const wert = fundTex(ergebnis(werte.get(z)));
            tex = `${tex.slice(0, z.pos)}\\underline{\\,${wert}\\,}${tex.slice(z.pos + z.lang)}`;
        });
        const neu = document.createElement("span");
        neu.className = "ab-formel-geloest";
        neu.textContent = c.hasAttribute("display") ? `\\[${tex}\\]` : `\\(${tex}\\)`;
        c.replaceWith(neu);
    });
}

function wertSetzen(luecke, inhalt) {
    luecke.innerHTML = inhalt;
    luecke.classList.add("ab-geloest");
}

/* ---- Tabellen und Kreuze aus dem Text der Quelldatei ---- */

const ohneMarke = (s) => s.replace(/^(?:[a-h]|\d) [).] /, "");
const beginntMit = (s, anfang) => anfang && (s === anfang || s.startsWith(`${anfang} `));
const istLeer = (zelle) => {
    if (zelle.querySelector("svg, img, .js-plotly-plot")) return false;
    const z = zeichenVon(zelle).map((x) => x.s).filter((s) => s !== "$");
    return z.every((s) => s === LUECKE);
};

// Zelle ganz leer oder mit Lücken im Text („ca. ___ ME“)
const hatLuecke = (zelle) => !zelle.querySelector("svg, img, .js-plotly-plot") && zeichenVon(zelle).some((z) => z.s === LUECKE);
const zuFuellen = (zelle) => istLeer(zelle) || hatLuecke(zelle);

function ankreuzen(kreuz) {
    kreuz.classList.add("ab-kreuz--richtig");
}

// Tabelle zum Ausfüllen: Steht dieselbe Tabelle ausgefüllt in der Lösung, werden ihre Einträge übernommen.
// Rückgabe: die Lösungstabelle, wenn sie danach überflüssig ist.
function tabelleFuellen(tabelle, loesung) {
    const kandidaten = loesung.flatMap((k) => (k.matches("table") ? [k] : [...k.querySelectorAll("table")]));
    for (const lsg of kandidaten) {
        const a = [...tabelle.rows].map((r) => [...r.cells]);
        const b = [...lsg.rows].map((r) => [...r.cells]);
        if (!a.length || !b.length || [...a, ...b].some((z) => z.length !== a[0].length)) continue;
        // Zeilen über ihre vorgegebenen Einträge zuordnen, die Kopfzeile muss passen
        const gleich = (zeile, andere, i) => zeile.every((zelle, j) => {
            if (istLeer(zelle) || (!i && !j)) return true;
            if (hatLuecke(zelle)) {
                // „$___$ ME“ passt auch zu „14 ME“: ohne Formelgrenzen; {,} wie Komma
                const [soll, ist] = [zelle, andere[j]].map((e) => zeichenVon(e).filter((z) => !/^[${}]$/.test(z.s)));
                const voll = ist.map((z) => z.s);
                return Boolean(passe(soll, voll, 0, (k) => k === voll.length));
            }
            const x = ohneMarke(text(zelle));
            const y = ohneMarke(text(andere[j]));
            return x === y || beginntMit(x, y) || beginntMit(y, x) || (!y && text(zelle)[0] === text(andere[j])[0]);
        });
        const vorgaben = (zeile) => zeile.some((z) => !istLeer(z));
        const offen = a.filter((zeile, i) => zeile.some((z, j) => zuFuellen(z) && (i || j)));
        if (!offen.length || !vorgaben(a[0]) || !gleich(a[0], b[0], 0)) continue;
        const partner = new Map();
        offen.forEach((zeile) => {
            const i = a.indexOf(zeile);
            const passend = i ? b.filter((z, k) => k && vorgaben(zeile) && gleich(zeile, z, i)) : [b[0]];
            if (passend.length === 1) partner.set(zeile, passend[0]);
        });
        if (partner.size * 2 < offen.length) continue;
        partner.forEach((quelle, zeile) => zeile.forEach((zelle, j) => {
            if (!zuFuellen(zelle) || (!a.indexOf(zeile) && !j)) return;
            const kreuz = zelle.querySelector(".ab-kreuz");
            if (kreuz) {
                if (text(quelle[j])) ankreuzen(kreuz);
                return;
            }
            zelle.replaceChildren(...[...quelle[j].childNodes].map((n) => n.cloneNode(true)));
            zelle.classList.add("ab-geloest");
        }));
        // Alles übernommen: Die Tabelle muss nicht noch einmal in der Lösung stehen
        return partner.size < offen.length || a.length < b.length ? null : lsg.closest(".table-scroll") || lsg;
    }
    return null;
}

// „Richtig oder falsch?“ und ähnliche Tabellen: Der n-te Punkt der Lösung beginnt mit dem Kopf der richtigen Spalte.
function kreuzTabelle(tabelle, loesung) {
    const kopf = [...(tabelle.tHead?.rows[0] || tabelle.rows[0]).cells].map(text);
    const zeilen = [...tabelle.rows].filter((r) => r.querySelector("td .ab-kreuz"));
    if (!zeilen.length || zeilen.some((r) => [...r.querySelectorAll(".ab-kreuz")].some((k) => k.textContent.trim()))) return;
    const listen = loesung.flatMap((k) => (k.matches("ol") ? [k] : [...k.querySelectorAll("ol")])).map((ol) => [...ol.children].map(text));
    const tabellen = loesung.flatMap((k) => (k.matches("table") ? [k] : [...k.querySelectorAll("table")]))
        .map((t) => [...t.rows].filter((r) => r.querySelector("td")))
        .filter((rs) => rs.length === zeilen.length && rs.every((r, i) => text(r.cells[0]) === text(zeilen[i].cells[0])))
        .map((rs) => rs.map((r) => text(r.cells[1] || r.cells[0])));
    const antworten = [...listen, ...tabellen].find((l) => l.length === zeilen.length);
    if (!antworten) return;
    const ziele = antworten.map((antwort, i) => {
        const spalten = kopf.map((k, j) => ({ k, j })).filter(({ k, j }) => zeilen[i].cells[j]?.querySelector(".ab-kreuz") && beginntMit(antwort, k));
        spalten.sort((x, y) => y.k.length - x.k.length);
        return spalten.length ? zeilen[i].cells[spalten[0].j].querySelector(".ab-kreuz") : null;
    });
    if (ziele.every(Boolean)) ziele.forEach(ankreuzen);
}

// Einzelne Ankreuzfrage: Die Lösung beginnt mit der richtigen Option, oder nur sie kommt in der Lösung vor.
function optionAnkreuzen(kreuze, loesung, auftrag) {
    if (/\balle (?:richtigen|zutreffenden|passenden)|\bmehrere\b/.test(auftrag)) return;
    const s = ohneMarke(text(loesung));
    const optionen = kreuze.map((k) => ({ k, t: ohneMarke(text(k)).replace(/ \.$/, "") }));
    if (optionen.some((o) => !o.t)) return;
    let richtig = optionen.filter((o) => beginntMit(s, o.t));
    if (richtig.length > 1) richtig = [richtig.sort((x, y) => y.t.length - x.t.length)[0]];
    if (!richtig.length) {
        const satz = s.split(/ [.:;] /)[0];
        const drin = (wo) => optionen.filter((o) => ` ${wo} `.includes(` ${o.t} `));
        richtig = drin(satz).length === 1 && drin(s).length === 1 ? drin(satz) : [];
    }
    if (richtig.length === 1) ankreuzen(richtig[0].k);
}

/* ---- Teilaufgaben ---- */

const MARKE = /^\s*([a-h])\)/;

// Beginn der Teilaufgaben a), b), … im Text der Aufgabe: Block, der damit anfängt, Text nach <br> oder Eintrag der Teilaufgabenliste
function teilaufgaben(wurzel) {
    const aus = [];
    const liste = [...wurzel.querySelectorAll("ol.ab-teilaufgaben:not(.ab-teilaufgaben--einzeln)")];
    if (liste.length === 1) return [...liste[0].children].map((li, i) => ({ buchstabe: "abcdefgh"[i], start: li, li }));
    const lauf = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT);
    for (let n = lauf.nextNode(); n; n = lauf.nextNode()) {
        const m = n.data.match(MARKE);
        const e = n.parentElement;
        if (!m || e.closest("table, mjx-container, .js-plotly-plot, svg, .ab-kreuz")) continue;
        let start = n;
        while (start !== wurzel && !start.previousSibling && !start.parentElement.matches("p, li, div, section")) start = start.parentElement;
        if (start.previousSibling && !(start.previousSibling.nodeName === "BR")
            && !(start.previousSibling.nodeType === Node.TEXT_NODE && !start.previousSibling.data.trim())) continue;
        const block = start.parentElement;
        if (block !== wurzel && block.matches("p, li") && !start.previousSibling) start = block;
        aus.push({ buchstabe: m[1], start });
    }
    return aus;
}

// Lösungstext nach a), b), … aufteilen; Blöcke vor a) gehören zu a). Ohne Buchstaben: null.
function loesungsteile(knoten) {
    const teile = [];
    const vorweg = [];
    knoten.forEach((k) => {
        const m = k.matches("p, div") && k.textContent.match(MARKE);
        if (m) teile.push({ buchstabe: m[1], knoten: teile.length ? [k] : [...vorweg, k], kopf: k });
        else (teile.at(-1)?.knoten || vorweg).push(k);
    });
    return teile.length ? teile : null;
}

const folge = (teile) => teile.map((t) => t.buchstabe).join("");

function kasten(knoten) {
    const inhalt = knoten.filter((k) => k.isConnected || k.parentNode || k.textContent.trim() || k.querySelector?.("svg"));
    if (!inhalt.some((k) => k.textContent.trim() || k.querySelector("svg, img"))) return null;
    const d = document.createElement("div");
    d.className = "ab-eingeblendet";
    d.append(...inhalt);
    return d;
}

function markeEntfernen(block) {
    const lauf = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    for (let n = lauf.nextNode(); n; n = lauf.nextNode()) {
        if (!n.data.trim()) continue;
        n.data = n.data.replace(MARKE, "").replace(/^\s+/, "");
        return;
    }
}

// Lösungskasten ans Ende der i-ten Teilaufgabe setzen
function hinterTeilaufgabe(teile, i, box) {
    const { start, li } = teile[i];
    if (li) return li.append(box);
    const naechste = teile[i + 1]?.start;
    if (naechste) {
        if (start.contains(naechste)) return naechste.before(box);
        let k = naechste;
        while (k && k.parentNode !== start.parentNode) k = k.parentNode;
        if (k && k !== start) return k.before(box);
    }
    return start.parentNode.append(box);
}

// Lösung aus der Quelldatei auf die Aufgabe verteilen
function textLoesungEinsetzen(wurzel, loesung) {
    const knoten = [...loesung.children];
    const aufgabe = teilaufgaben(wurzel);
    const teile = loesungsteile(knoten);
    const zugeordnet = Boolean(teile && folge(teile) === folge(aufgabe));

    // Halter je Lösungsteil, damit herausgenommene Tabellen auch im Kasten fehlen
    const gruppen = (zugeordnet ? teile : [{ knoten }]).map((t) => {
        if (zugeordnet) markeEntfernen(t.kopf);
        const halter = document.createElement("div");
        halter.append(...t.knoten);
        return halter;
    });
    const gruppeVon = (e) => {
        if (!zugeordnet) return 0;
        let g = 0;
        aufgabe.forEach(({ start }, i) => {
            if (start === e || start.contains(e) || start.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING) g = i;
        });
        return g;
    };
    const frei = (sel) => [...wurzel.querySelectorAll(sel)].filter((e) => !e.closest("[data-ab-training], [data-ab-fehler], [data-ab-test], [data-ab-beispiel]"));

    gruppen.forEach((halter, g) => {
        const loesungen = () => [...halter.children];
        const tabellen = frei("table").filter((t) => gruppeVon(t) === g);
        tabellen.filter((t) => t.querySelector("td .ab-kreuz")).forEach((t) => kreuzTabelle(t, loesungen()));
        // Abgesetzte Formeln stehen oft ohne Absatz direkt in der Aufgabe
        const bloecke = frei("p, li, td, mjx-container").filter((b) => gruppeVon(b) === g && !(b.matches("mjx-container") && b.closest("p, li, td")));
        const uebernommen = tabellen.filter((t) => !t.querySelector(".ab-kreuz--richtig")).map((t) => tabelleFuellen(t, loesungen()));
        lueckenFuellen(bloecke, loesungen());
        // Übernommene Tabellen erst jetzt entfernen: Für die Lücken muss die Lösung vollständig sein
        uebernommen.forEach((t) => t?.remove());
        const kreuze = frei(".ab-kreuz").filter((k) => gruppeVon(k) === g && !k.closest("table"));
        const fragen = new Set(kreuze.map((k) => k.parentElement));
        if (fragen.size === 1) optionAnkreuzen(kreuze, loesungen(), text(bloecke));
    });

    gruppen.forEach((halter, g) => {
        const box = kasten([...halter.children]);
        if (!box) return;
        if (zugeordnet) hinterTeilaufgabe(aufgabe, g, box);
        else wurzel.append(box);
    });
}

/* ---- Bausteine der Plattform ---- */

function trainingEinsetzen(wurzel, loesung) {
    const liste = wurzel.querySelector(":scope > ol.ab-teilaufgaben");
    if (loesung.matches(".ab-training-loesung")) {
        const knoten = [...loesung.children];
        const teile = loesungsteile(knoten);
        if (teile && liste && folge(teile) === "abcdefgh".slice(0, liste.children.length)) {
            teile.forEach((t, i) => {
                markeEntfernen(t.kopf);
                const box = kasten(t.knoten);
                if (box) liste.children[i].append(box);
            });
        } else wurzel.append(kasten(knoten));
        return;
    }
    // Lösung aus dem Export: je Teilaufgabe der Endwert; steht er schon in der Lücke oder als Kreuz da, entfällt der Kasten
    const darstellung = loesung.querySelector(":scope > .ab-training-visual");
    if (darstellung) {
        const offen = [...darstellung.querySelectorAll("[data-feld]")].some((z) => !wurzel.querySelector(`.ab-training-visual [data-feld="${z.dataset.feld}"].ab-geloest`));
        if (offen) wurzel.querySelector(":scope > .ab-training-visual").after(kasten([darstellung]));
    }
    [...(loesung.querySelector(":scope > ol")?.children || [])].forEach((lsg, i) => {
        const li = liste.children[i];
        if (li.querySelector(".ab-geloest, .ab-kreuz--richtig")) return;
        const inhalt = document.createElement("div");
        inhalt.append(...lsg.childNodes);
        const box = kasten([inhalt]);
        if (box) li.append(box);
    });
}

// Auflösung: „Fehler“ hinter a), „Richtig“ hinter b), der Rest (Plausibilität) hinter c). Anders gegliedert: hinter alle Aufträge.
function fehlerEinsetzen(wurzel, loesung) {
    const auftraege = [...wurzel.querySelector(":scope > ol").children];
    const teile = [];
    [...loesung.children].forEach((k) => {
        const kopf = k.matches("p") && k.firstElementChild?.matches("strong") && !k.firstChild.data?.trim() ? k.firstElementChild.textContent.trim() : "";
        if (/:$/.test(kopf) || !teile.length) teile.push({ kopf, knoten: [] });
        teile.at(-1).knoten.push(k);
    });
    const [erster, zweiter, ...rest] = teile;
    if (/^Fehler/.test(erster?.kopf) && /^Richtig/.test(zweiter?.kopf)) {
        const zumDritten = auftraege.length > 2 ? rest.findIndex((t) => !/^(?:Zur )?(?:Kontrolle|Probe|Testwert|Bestätigung)/.test(t.kopf)) : -1;
        const korrektur = [zweiter, ...(zumDritten < 0 ? rest : rest.slice(0, zumDritten))];
        auftraege[0].append(kasten(erster.knoten));
        auftraege[1].append(kasten(korrektur.flatMap((t) => t.knoten)));
        if (zumDritten >= 0) auftraege[2].append(kasten(rest.slice(zumDritten).flatMap((t) => t.knoten)));
        // c) ohne eigenen Abschnitt: Die Antwort steckt in a) oder b)
        return;
    }
    wurzel.append(kasten([...loesung.children]));
}

function testEinsetzen(wurzel, loesung) {
    [...wurzel.querySelectorAll(":scope > .ab-sc > li")].forEach((li, i) => {
        const fehler = loesung.children[i]?.querySelector(".ab-sc-fehler");
        if (!fehler) return;
        const box = kasten([fehler]);
        box.classList.add("ab-eingeblendet--fehler");
        li.append(box);
    });
}

const EINSETZEN = { text: textLoesungEinsetzen, training: trainingEinsetzen, fehler: fehlerEinsetzen, test: testEinsetzen };

/* ---- Kopieren und umschalten ---- */

// Kennungen in Diagrammen (clip-path) sind sonst doppelt; Verweise auf verborgene Diagramme zeichnen nicht.
function kopiere(knoten) {
    const k = knoten.cloneNode(true);
    const vor = `lsg${++nummer}-`;
    const neu = new Map();
    k.querySelectorAll("[id]").forEach((e) => { neu.set(e.id, vor + e.id); e.id = vor + e.id; });
    if (neu.size) {
        k.querySelectorAll("*").forEach((e) => [...e.attributes].forEach((a) => {
            if (a.name === "id" || !a.value.includes("#")) return;
            a.value = a.value.replace(/#([\w-]+)/g, (m, id) => (neu.has(id) ? `#${neu.get(id)}` : m));
        }));
    }
    return k;
}

/**
 * Schalter „Lösungen bei den Aufgaben“.
 * @param {HTMLElement} inhalt .ab-inhalt des Blatts
 * @param {{art: string, ort: HTMLElement, el: HTMLElement}[]} loesungen Lösung (gesetzt im Lösungsblatt) und ihre Aufgabe
 * @param {(kopien: HTMLElement[]) => void} nachher Seitenumbrüche der gelösten Fassungen einrichten
 * @returns {(an: boolean) => Promise<void>}
 */
export function loesungenUmschalter(inhalt, loesungen, nachher) {
    let paare = null; // [Knoten des Originals, gelöste Fassung]
    let gesetzt = null;

    function bauen() {
        for (const m of window.MathJax?.startup?.document?.math || []) if (m.typesetRoot) m.typesetRoot.dataset.abTex = m.math;
        const je = new Map();
        const lose = [];
        loesungen.forEach((l) => {
            if (l.ort === inhalt) return lose.push(l);
            let block = l.ort;
            while (block.parentElement && block.parentElement !== inhalt) block = block.parentElement;
            return je.set(block, [...(je.get(block) || []), l]);
        });
        // Aufgabe ohne eigenen Abschnitt (Verständnisfrage direkt im Blatt): die Knoten vor der Lösung bis zum vorigen Baustein
        const loseAufgaben = lose.map((l) => {
            const knoten = [];
            for (let k = l.nach; k && !k.matches("section, .ab-szenario, .ab-info, .ab-beispiel"); k = k.previousElementSibling) knoten.unshift(k);
            const kopie = document.createElement("div");
            kopie.append(...knoten.map((k) => k.cloneNode(true)));
            kopie.classList.add("ab-mit-loesung");
            kopie.querySelectorAll(".ab-raum").forEach((e) => e.remove());
            textLoesungEinsetzen(kopie, kopiere(l.el));
            return [knoten, kopie];
        }).filter(([knoten]) => knoten.length);
        const aufgaben = [...je].map(([original, liste]) => {
            const kopie = original.cloneNode(true);
            const alt = [original, ...original.querySelectorAll("*")];
            const neu = [kopie, ...kopie.querySelectorAll("*")];
            const orte = liste.map((l) => neu[alt.indexOf(l.ort)]);
            kopie.classList.add("ab-mit-loesung");
            kopie.querySelectorAll(".ab-raum").forEach((r) => r.remove());
            kopie.querySelectorAll("[data-wert]").forEach((l) => wertSetzen(l, l.dataset.wert));
            kopie.querySelectorAll("[data-richtig]").forEach(ankreuzen);
            liste.forEach((l, i) => EINSETZEN[l.art](orte[i], kopiere(l.el)));
            return [[original], kopie];
        });
        return [...loseAufgaben, ...aufgaben];
    }

    return async (an) => {
        if (an && !paare) paare = bauen();
        (paare || []).forEach(([original, kopie]) => {
            if (kopie.isConnected === an) return;
            if (!an) return void kopie.replaceWith(...original);
            original[0].before(kopie);
            original.forEach((k) => k.remove());
        });
        if (!an || !paare) return gesetzt;
        gesetzt ??= (async () => {
            const kopien = paare.map(([, k]) => k);
            if (window.MathJax?.typesetPromise) await window.MathJax.typesetPromise(kopien);
            // Inzwischen wieder ausgeschaltet: beim nächsten Einschalten messen
            if (kopien.every((k) => k.isConnected)) nachher(kopien);
            else gesetzt = null;
        })();
        return gesetzt;
    };
}
