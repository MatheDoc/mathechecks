/**
 * Baumdiagramme als HTML – ein Modul für Training, Skript, Beispiele, Warm-Up und Arbeitsblatt.
 * Geometrie und Maße: aufgaben/runtime/baum.css (Website, Handy, Druck). Koordinaten sind CSS-Ausdrücke
 * über die Variablen dort, daher hier nur Formeln, keine Messung.
 *
 * Zwei Layouts auf einem Zeichenkern (gleiche Klassen, gleiche Optik):
 *   buildAbBaum(opts)   Baum mit A und B (vier Pfade), feste Geometrie, Eingaben direkt am Ast (felder)
 *   buildBaum(baum)     beliebige Form aus der Kurzschreibweise (Include baumdiagramm-allgemein.html,
 *                       Baumwahl, Trainings-Visual `baum`, Warm-Up `baum_allgemein`)
 *
 * Darstellung überall gleich: Knoten in Formelschrift (Gegenereignis mit \overline), Werte an Ästen und
 * Pfadenden als Text, Platzhalter ①–⑳ größer (.kreisziffer). Formeln stehen als \(…\) im Text; der
 * Aufrufer setzt sie mit MathJax.
 */

/* ───────────── Text und Zahlen ───────────── */

const KREISZIFFERN = "①②③④⑤⑥⑦⑧⑨⑩";
const KREISZIFFER_RE = /([①-⑳])/;

/** Auf 4 NKS gerundet, ohne Endnullen (0,79 · 0,632 · 0,04), für Äste und Pfadenden gleich. */
export function formatBaumWert(wert) {
    const gerundet = Math.round(Number(wert) * 10000) / 10000;
    return String(gerundet).replace(".", ",");
}

/** Knotenbeschriftung als TeX: einzelner Buchstabe, D̅ (Unicode-Überstrich) wird \overline{D}. */
function texLabel(label) {
    const text = String(label ?? "").trim();
    const m = text.match(/^(\p{L})̅$/u);
    if (m) return `\\overline{${m[1]}}`;
    return text;
}

function istFormel(label) {
    return /^(\p{L}|\\overline\{\p{L}\})$/u.test(label);
}

/** Text setzen, Kreisziffern als .kreisziffer (sonst in der Schrift sehr klein). */
function setzeText(el, text) {
    String(text ?? "").split(KREISZIFFER_RE).forEach((teil, i) => {
        if (!teil) return;
        if (i % 2) {
            const z = document.createElement("span");
            z.className = "kreisziffer";
            z.textContent = teil;
            el.appendChild(z);
        } else {
            el.appendChild(document.createTextNode(teil));
        }
    });
}

/* ───────────── Zeichenkern ───────────── */

function zeichenflaeche(klassen) {
    const el = document.createElement("div");
    el.className = ["baum", ...klassen].join(" ");
    const neu = (klasse, stil) => {
        const teil = document.createElement("span");
        teil.className = klasse;
        Object.assign(teil.style, stil);
        el.appendChild(teil);
        return teil;
    };
    return {
        el,
        /** Ast als durchgehende Linie zwischen zwei Punkten [x, y] (CSS-Ausdrücke) */
        ast([x1, y1], [x2, y2]) {
            const dx = `calc(${x2} - ${x1})`;
            const dy = `calc(${y2} - ${y1})`;
            neu("baum__ast", {
                left: x1,
                top: y1,
                width: `hypot(${dx}, ${dy})`,
                transform: `rotate(atan2(${dy}, ${dx}))`,
            });
        },
        /** Wert neben der Astmitte: oben darüber, sonst darunter; abstand = CSS-Länge von der Linie */
        amAst([x1, y1], [x2, y2], oben, abstand, klasse = "baum__wert") {
            return neu(klasse, {
                left: `calc((${x1} + ${x2}) / 2)`,
                top: `calc((${y1} + ${y2}) / 2 ${oben ? "-" : "+"} ${abstand})`,
                transform: oben ? "translate(-50%, -100%)" : "translate(-50%, 0)",
            });
        },
        /** Pfadende: links bündig ab x, senkrecht mittig auf y */
        ende(x, y, klasse = "baum__wert baum__ende") {
            return neu(klasse, { left: x, top: y, transform: "translate(0, -50%)" });
        },
        knoten([x, y], label) {
            const tex = texLabel(label);
            const k = neu("baum__knoten", { left: x, top: y });
            if (istFormel(tex)) k.textContent = `\\(${tex}\\)`;
            else setzeText(k, tex);
        },
    };
}

/* ───────────── Baum mit A und B ───────────── */

/**
 * Slots: 1 P(A), 2 P(Ā), 3 P_A(B), 4 P_A(B̄), 5 P_Ā(B), 6 P_Ā(B̄), 7–10 Pfadenden von oben nach unten.
 * Optionen:
 *   pa, pba, pbna  Wahrscheinlichkeiten P(A), P_A(B), P_Ā(B)
 *   labelA, labelB Knotenbeschriftung (Standard A, B); Gegenereignis immer \overline{…}
 *   mode           "numeric" (alle Werte), "slots" (Kreisziffern außer givenSlots), "symbol" (P(A), P_A(B) …)
 *   givenSlots     bei "slots": Slots, die ihren Wert zeigen
 *   felder         Slot → Antwort; dort setzt task-render.js die Eingabe direkt an den Ast
 */
export function buildAbBaum(opts = {}) {
    const zahl = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
    const pa = zahl(opts.pa, 0.5);
    const pba = zahl(opts.pba, 0.5);
    const pbna = zahl(opts.pbna, 0.5);
    const mode = opts.mode || "numeric";
    const A = texLabel(opts.labelA || "A");
    const B = texLabel(opts.labelB || "B");
    const nA = `\\overline{${A}}`;
    const nB = `\\overline{${B}}`;

    const werte = {
        1: pa, 2: 1 - pa, 3: pba, 4: 1 - pba, 5: pbna, 6: 1 - pbna,
        7: pa * pba, 8: pa * (1 - pba), 9: (1 - pa) * pbna, 10: (1 - pa) * (1 - pbna),
    };
    const symbole = {
        1: `P(${A})`, 2: `P(${nA})`,
        3: `P_{${A}}(${B})`, 4: `P_{${A}}(${nB})`, 5: `P_{${nA}}(${B})`, 6: `P_{${nA}}(${nB})`,
        7: `P(${A}\\cap ${B})`, 8: `P(${A}\\cap ${nB})`, 9: `P(${nA}\\cap ${B})`, 10: `P(${nA}\\cap ${nB})`,
    };
    const gegeben = new Set(Array.isArray(opts.givenSlots) ? opts.givenSlots.map(Number) : []);
    const felder = typeof opts.felder === "object" && opts.felder ? opts.felder : {};
    const text = (slot) => {
        if (mode === "symbol") return `\\(${symbole[slot]}\\)`;
        if (mode === "slots" && !gegeben.has(slot)) return KREISZIFFERN[slot - 1];
        return formatBaumWert(werte[slot]);
    };
    // Inhalt eines Platzes: Eingabefeld (feld-host) oder Text
    const fuelle = (el, slot) => {
        if (String(slot) in felder) {
            el.classList.add("feld-host");
            el.classList.remove("baum__wert");
            el.dataset.feld = String(slot);
        } else {
            setzeText(el, text(slot));
        }
        return el;
    };

    const z = zeichenflaeche(mode === "symbol" ? ["baum--symbol"] : []);
    const P = {
        R: ["var(--x0)", "var(--yR)"],
        A: ["var(--xA)", "var(--yA)"],
        N: ["var(--xA)", "var(--yN)"],
        B1: ["var(--xB)", "calc(var(--yA) - var(--dy2))"],
        B2: ["var(--xB)", "calc(var(--yA) + var(--dy2))"],
        B3: ["var(--xB)", "calc(var(--yN) - var(--dy2))"],
        B4: ["var(--xB)", "calc(var(--yN) + var(--dy2))"],
    };
    // Ast von → nach mit Slot und Stufe; oben = Wert über dem Ast
    [
        ["R", "A", 1, 1, true], ["R", "N", 2, 1, false],
        ["A", "B1", 3, 2, true], ["A", "B2", 4, 2, false],
        ["N", "B3", 5, 2, true], ["N", "B4", 6, 2, false],
    ].forEach(([von, nach, slot, stufe, oben]) => {
        z.ast(P[von], P[nach]);
        // Feld: Abstand nach Feldbreite (--o), Wert ohne Kasten: nach Textbreite (--w), also näher am Ast
        const abstand = String(slot) in felder ? `var(--o${stufe})` : `var(--w${stufe})`;
        fuelle(z.amAst(P[von], P[nach], oben, abstand), slot);
    });
    z.knoten(P.A, A);
    z.knoten(P.N, nA);
    ["B1", "B2", "B3", "B4"].forEach((punkt, i) => {
        z.knoten(P[punkt], i % 2 ? nB : B);
        fuelle(z.ende("var(--xL)", P[punkt][1]), 7 + i);
    });
    return z.el;
}

/* ───────────── Bäume beliebiger Form ───────────── */

/*
 * Eingabe (wie `Baum.to_spec()` im Python-Generator):
 *   { children: [{ label: "B", children: [{ label: "R" }, { label: "V" }] }, { label: "Z" }] }
 * Optional je Knoten: `kante` (Text am Ast zu diesem Knoten), `ende` (Text am Pfadende).
 * Kurzschreibweise (parseBaumKurzform): `B[0,4](R[0,8|0,32] V[0,2|0,08]) Z[0,25]`
 *   [kante] oder [kante|ende]; `[|ende]` nur Pfadende.
 */

const kinderVon = (k) => (Array.isArray(k?.children) ? k.children : []);

export function baumTiefe(knoten) {
    const kinder = kinderVon(knoten);
    return kinder.length ? 1 + Math.max(...kinder.map(baumTiefe)) : 0;
}

export function baumBlaetter(knoten) {
    const kinder = kinderVon(knoten);
    return kinder.length ? kinder.reduce((s, k) => s + baumBlaetter(k), 0) : 1;
}

/** Liest die Kurzschreibweise in das verschachtelte Format. */
export function parseBaumKurzform(text) {
    const wurzel = { children: [] };
    const stack = [wurzel];
    let letzter = null;
    const re = /\s*(?:(\()|(\))|([^\s()[\]]+)(?:\[([^\]]*)\])?)/gy;
    let m;
    const quelle = String(text ?? "").trim();
    while (re.lastIndex < quelle.length && (m = re.exec(quelle))) {
        if (m[1]) {
            if (!letzter) break;
            letzter.children = letzter.children || [];
            stack.push(letzter);
        } else if (m[2]) {
            stack.pop();
            if (!stack.length) break;
        } else {
            const knoten = { label: m[3] };
            if (m[4] != null) {
                const [kante, ende] = m[4].split("|");
                if (kante && kante.trim()) knoten.kante = kante.trim();
                if (ende && ende.trim()) knoten.ende = ende.trim();
            }
            stack[stack.length - 1].children.push(knoten);
            letzter = knoten;
        }
    }
    return wurzel;
}

function hatWerte(k) {
    return Boolean(k?.kante || k?.ende) || kinderVon(k).some(hatWerte);
}

/**
 * Baum beliebiger Form, von links nach rechts; Blätter je eine Zeile, innere Knoten mittig über ihren Kindern.
 * Wert am untersten Ast eines Knotens unter der Linie, sonst darüber (wie im Baum mit A und B).
 * Optionen (Baumwahl: mehrere Bäume gleich groß): maxTiefe – Stufenzahl, zeilen – Zeilenzahl.
 */
export function buildBaum(baum, opts = {}) {
    const tiefe = Math.max(1, opts.maxTiefe ?? baumTiefe(baum));
    const blaetter = Math.max(1, baumBlaetter(baum));
    const zeilen = Math.max(blaetter, opts.zeilen ?? blaetter);
    const versatz = (zeilen - blaetter) / 2;

    const knoten = [];
    let blatt = 0;
    (function platziere(k, stufe, vater, istUnterstes) {
        const n = { label: k?.label ?? "", stufe, zeile: 0, kante: k?.kante, ende: k?.ende, vater, istUnterstes };
        knoten.push(n);
        const kinder = kinderVon(k);
        if (!kinder.length) {
            n.zeile = versatz + blatt;
            blatt += 1;
        } else {
            const z = kinder.map((kind, i) => platziere(kind, stufe + 1, n, i === kinder.length - 1).zeile);
            n.zeile = (Math.min(...z) + Math.max(...z)) / 2;
        }
        return n;
    })(baum, 0, null, false);

    const x = (n) => `calc(var(--x0) + ${n.stufe} * var(--dx))`;
    const y = (n) => `calc(var(--y0) + ${n.zeile + 0.5} * var(--dz))`;
    const punkt = (n) => [x(n), y(n)];

    const enden = knoten.filter((n) => n.ende).map((n) => String(n.ende));
    const endBreite = enden.length ? Math.max(...enden.map((t) => t.length)) * 0.6 + 0.4 : 0;

    const z = zeichenflaeche(["baum--frei", hatWerte(baum) ? "" : "baum--knapp"].filter(Boolean));
    z.el.style.width = `calc(var(--x0) + ${tiefe} * var(--dx) + var(--k) / 2 + ${
        endBreite ? `var(--abstand) + ${endBreite}em` : "2px"})`;
    z.el.style.height = `calc(2 * var(--y0) + ${zeilen} * var(--dz))`;

    knoten.forEach((n) => {
        if (!n.vater) return;
        const v = n.vater;
        z.ast(punkt(v), punkt(n));
        const dz = n.zeile - v.zeile;
        if (n.kante) {
            // Abstand nach Textbreite und Steigung (|dz| Zeilen auf eine Stufe)
            const oben = !(n.istUnterstes && dz > 0);
            const abstand = `(var(--wb) * ${Math.abs(dz)} * var(--cz) / 2 + 2px)`;
            setzeText(z.amAst(punkt(v), punkt(n), oben, abstand), n.kante);
        }
    });
    knoten.forEach((n) => {
        if (!n.vater) return;
        z.knoten(punkt(n), n.label);
        if (n.ende) setzeText(z.ende(`calc(${x(n)} + var(--k) / 2 + var(--abstand))`, y(n)), n.ende);
    });
    return z.el;
}

/* ───────────── Text für KI-Kontexte ───────────── */

/** Lesbare Kurzform, z. B. "B(R V) F(H K) Z". */
export function baumKurzform(knoten) {
    return kinderVon(knoten)
        .map((k) => {
            const unter = baumKurzform(k);
            return unter ? `${k.label}(${unter})` : String(k.label ?? "");
        })
        .join(" ");
}

/** Kurzform mit Werten, z. B. "B[0,4](R[0,8] V[0,2]) Z[0,6]" (Ast-Werte in eckigen Klammern). */
export function baumKurzformMitWerten(knoten) {
    return kinderVon(knoten)
        .map((k) => {
            const wert = k.kante || k.ende ? `[${k.kante ?? ""}${k.ende ? `|${k.ende}` : ""}]` : "";
            const unter = baumKurzformMitWerten(k);
            return `${k.label ?? ""}${wert}${unter ? `(${unter})` : ""}`;
        })
        .join(" ");
}

/** KI-Kontext für ein einzelnes Baumdiagramm mit Werten (`baum`). */
export function baumKontext(spec) {
    return [
        "Baumdiagramm (Kurzform: Label[Wahrscheinlichkeit am Ast], in Klammern die Verzweigung danach):",
        `  ${baumKurzformMitWerten(spec?.baum)}`,
    ].join("\n");
}

/** KI-Kontext für die Baumwahl: jeder Baum in Kurzform, z. B. "Baum A: B(R V) F(H K) Z". */
export function treeChoiceKontext(spec) {
    const optionen = Array.isArray(spec?.options) ? spec.options : [];
    const labels = Array.isArray(spec?.labels) ? spec.labels : [];
    const zeilen = optionen.map(
        (baum, i) => `  Baum ${labels[i] ?? String.fromCharCode(65 + i)}: ${baumKurzform(baum)}`,
    );
    return [
        "Baumwahl (Kurzform: Label, in Klammern die Verzweigung danach):",
        ...zeilen,
    ].join("\n");
}
