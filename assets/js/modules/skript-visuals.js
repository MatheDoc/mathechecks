import { buildAbBaum, buildBaum, parseBaumKurzform } from "../visuals/baumdiagramm.js?v=20261214-baum9";
import { buildBaumdiagrammBinomialFigure } from "../visuals/baumdiagramm-binomial.js?v=20261226-legende2";
import { buildHistogrammEinzelnFigure, buildHistogrammKumuliertFigure, binomialIntervalProbability } from "../visuals/histogramm.js?v=20261226-legende2";
import { buildHistogrammAllgemeinFigure } from "../visuals/histogramm-allgemein.js?v=20261226-legende2";
import { buildGraphFigure } from "../visuals/graph.js?v=20261226-legende2";
import { buildHMethodeAbleitungFigure } from "../visuals/h-methode-ableitung.js?v=20261226-legende2";
import { buildPunktwolkeRegressionFigure, createPunktwolkeRegressionScenario } from "../visuals/punktwolke-regression.js?v=20261226-legende2";
import { buildRegressionMinimierungFigure, leastSquaresFit, sumSquaredErrors, REGRESSION_MINIMIERUNG_PUNKTE } from "../visuals/regression-minimierung.js?v=20261226-legende2";
import { buildVerflechtungsdiagrammFigure } from "../visuals/verflechtungsdiagramm.js?v=20260917-edge-labels";
import { buildQuadratischeFunktionenFigure } from "../visuals/quadratische-funktionen.js?v=20261226-legende2";
import { berechneTilgungsplan, buildTilgungsplanFigure } from "../visuals/tilgungsplan.js?v=20261226-komma";
import { buildZinseszinsZeitstrahlSvg, formatQ, formatP } from "../visuals/zinseszins-herleitung.js?v=20261211-zzh2";
import { berechneGesamtabsatz, buildGesamtabsatzFigure, buildKumuliertFigure } from "../visuals/gesamtabsatz.js?v=20261226-legende2";
import { berechneMarkt, berechneAbschoepfung, buildAbschoepfungMarktFigure, buildAbschoepfungZielFigure } from "../visuals/abschoepfung.js?v=20261226-legende2";
import { buildMarktgleichgewichtFigure } from "../visuals/marktgleichgewicht.js?v=20261226-legende2";
import { buildVennFigure, parseVennRegionen, vennKey, vennRegionAusTrace, VENN_EREIGNISSE, VENN_FARBEN, VENN_REGIONEN } from "../visuals/venn.js?v=20261226-legende2";
import { berechneOekonomie, buildOekonomieFigure, buildGrenzFigure } from "../visuals/oekonomische-funktionen.js?v=20261226-legende2";
import { berechneHypothesentest, buildHypothesentestFigure, sichtbarerBereich } from "../visuals/hypothesentest.js?v=20261226-legende2";
import { buildGgzFigure, GGZ_EXPERIMENTE, GGZ_MAX_N, GGZ_MAX_REIHEN } from "../visuals/gesetz-grosse-zahlen.js?v=20261226-legende2";
import { plotlyRender, themeTextColor } from "../visuals/plotly-defaults.js?v=20261226-legende2";
import { zahlDe, zahlFormat, zahlTex } from "../utils/zahlformat.js";

// Zahlen in den Widgets: im Text mit echtem Minuszeichen, in Formeln mit {,}. Auf stellen Nachkommastellen
// gerundet, ohne Nullen am Ende.
function zahlText(wert, stellen = 2) {
    return zahlDe(gerundet(wert, stellen), { maximumFractionDigits: stellen }).replace("-", "\u2212");
}

function zahlFormel(wert, stellen = 2) {
    return zahlTex(zahlDe(gerundet(wert, stellen), { maximumFractionDigits: stellen }));
}

// Auch −0 wird zu 0
function gerundet(wert, stellen) {
    return Number(Number(wert).toFixed(stellen)) + 0;
}

// „= 0,2646“ oder „≈ 0,0123“ in Formeln, je nachdem, ob die Rundung etwas weglässt. Sehr kleine Werte
// behalten vier geltende Ziffern, statt zu 0 zu werden.
function gleichFormel(wert, stellen = 4) {
    const text = Math.abs(wert) >= 10 ** -stellen || wert === 0
        ? { zahl: gerundet(wert, stellen), optionen: { maximumFractionDigits: stellen } }
        : { zahl: Number(wert.toPrecision(4)), optionen: { maximumSignificantDigits: 4 } };
    const zeichen = Math.abs(text.zahl - wert) <= 1e-9 * Math.abs(wert) ? "=" : "\\approx";
    if (zeichen !== "=" && text.optionen.maximumFractionDigits) text.optionen.minimumFractionDigits = stellen;
    return { zeichen, zahl: zahlTex(zahlDe(text.zahl, text.optionen)) };
}

function parseNum(raw) {
    if (raw == null || raw === "") return null;
    return parseFloat(String(raw).replace(",", "."));
}

function parseSlots(raw) {
    if (raw == null || String(raw).trim() === "") return [];

    const text = String(raw).trim();

    if (text.startsWith("[") && text.endsWith("]")) {
        try {
            const parsed = JSON.parse(text);
            if (Array.isArray(parsed)) {
                return parsed
                    .map(Number)
                    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 10);
            }
        } catch {
            // Fall back to separator-based parsing below.
        }
    }

    return text
        .replace(/[{}\[\]]/g, "")
        .split(/[\s,;]+/)
        .map(Number)
        .filter((n) => Number.isInteger(n) && n >= 1 && n <= 10);
}

function ensureEqualColumns(table) {
    if (!table) return;

    const hasManualColgroup = Array.from(table.children).some(
        (c) => c.tagName === "COLGROUP"
    );
    if (hasManualColgroup) return;

    const firstRow = table.querySelector("tr");
    if (!firstRow) return;

    const cols = [...firstRow.children].reduce((sum, cell) => {
        const colspan = parseInt(cell.getAttribute("colspan") || "1", 10);
        return sum + (Number.isFinite(colspan) && colspan > 0 ? colspan : 1);
    }, 0);

    if (cols < 1) return;

    const cg = document.createElement("colgroup");
    for (let i = 0; i < cols; i++) {
        cg.appendChild(document.createElement("col"));
    }
    table.insertBefore(cg, table.firstChild);
}

function normalizeTableCellText(value) {
    return String(value ?? "")
        .replace(/\s+/g, "")
        .replaceAll("$", "")
        .replaceAll("&nbsp;", "")
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .toUpperCase();
}

function isVierfeldertafel(table) {
    if (!table || table.classList.contains("vft-table")) return false;

    const rows = Array.from(table.rows);
    if (rows.length !== 4) return false;

    const grid = rows.map((row) => Array.from(row.cells));
    if (grid.some((row) => row.length !== 4)) return false;

    const values = grid.map((row) => row.map((cell) => normalizeTableCellText(cell.textContent)));
    const header = values[0];
    const firstCol = values.slice(1).map((row) => row[0] ?? "");
    const flatText = values.flat().join("|");
    const hasSigma = (text) => text.includes("Σ") || text.includes("SIGMA");

    // Aufbau wie im Training: erstes Ereignis in den Spalten, zweites in den Zeilen,
    // Summen in letzter Spalte und letzter Zeile (Ereignisnamen beliebig, z. B. D/A).
    return Boolean(
        header[1] && header[2]
        && hasSigma(header[3] ?? "")
        && firstCol[0] && firstCol[1]
        && hasSigma(firstCol[2] ?? "")
        && (flatText.includes("P(") || flatText.includes("0,") || flatText.includes("0.") || flatText.includes("|1|"))
    );
}

function wrapTablesForHorizontalScroll(root) {
    if (!root) return;

    root.querySelectorAll("table").forEach((table) => {
        if (isVierfeldertafel(table)) {
            table.classList.add("vft-table");
        }

        ensureEqualColumns(table);

        if (table.parentElement.classList.contains("table-scroll")) return;
        if (table.closest(".skript-widget")) return;  // widget tables have own layout

        const wrapper = document.createElement("div");
        wrapper.classList.add("table-scroll");
        table.parentNode.insertBefore(wrapper, table);
        wrapper.appendChild(table);
    });
}

export function refreshSkriptTables(root) {
    wrapTablesForHorizontalScroll(root);
    markiereKreisziffern(root);
}

// Tabellenzellen nur mit Platzhalter ①–⑳ (Vierfeldertafel in Beispielen): größer setzen wie im Baum
function markiereKreisziffern(root) {
    root.querySelectorAll("td, th").forEach((zelle) => {
        if (/^[\u2460-\u2473]$/.test(zelle.textContent.trim())) zelle.classList.add("kreisziffer");
    });
}

const MONO_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const MONO_TEXTS = [
    "Der zerstreute Detektiv verschlüsselte seine Einkaufsliste und wunderte sich dann sehr, warum er statt Zitronen, Zahnpasta und Zimtschnecken plötzlich zehn Zahnräder, zwei Zirkuszelte und eine Ziehharmonika bestellte.",
    "Im Geheimclub der gelangweilten Pinguine schrieb der Vorsitzende jede Einladung in einer monoalphabetischen Substitution, damit nicht schon wieder ein neugieriger Eisbär früher auftauchte und den gesamten Vanillepudding wegfutterte.",
    "Eine kluge Schülerin merkte beim Entschlüsseln sofort, dass ein langer deutscher Text viele verräterische Muster enthält, denn häufige Buchstaben tauchen erstaunlich oft auf, selbst wenn ein übermotivierter Caesar sie geschniegelt und geschniegelt verschoben hat.",
    "Der Hofzauberer verkündete feierlich, seine neue Geheimschrift sei absolut unknackbar, doch nach fünf Minuten Häufigkeitsanalyse las die halbe Schlossküche bereits mit, dass er heimlich jeden Mittwoch extra Erdbeereis mit Sahne und Streuseln bestellt.",
];
const MONO_GERMAN_FREQUENCIES = {
    E: 17.4, N: 9.8, I: 7.6, S: 7.3, R: 7.0, A: 6.5, T: 6.2, D: 5.1,
    H: 4.8, U: 4.4, L: 3.4, C: 3.1, G: 3.0, M: 2.5, O: 2.5, B: 1.9,
    W: 1.9, F: 1.7, K: 1.2, Z: 1.1, P: 0.8, V: 0.7, J: 0.3, Y: 0.04,
    X: 0.03, Q: 0.02,
};

const ROULETTE_RED_NUMBERS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
const ROULETTE_WHEEL_ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const ROULETTE_EVENTS = {
    red: { label: "rot", favorable: 18, matches: (number) => ROULETTE_RED_NUMBERS.has(number) },
    black: { label: "schwarz", favorable: 18, matches: (number) => number !== 0 && !ROULETTE_RED_NUMBERS.has(number) },
    even: { label: "gerade Zahl", favorable: 18, matches: (number) => number !== 0 && number % 2 === 0 },
    odd: { label: "ungerade Zahl", favorable: 18, matches: (number) => number % 2 === 1 },
    "first-dozen": { label: "1 bis 12", favorable: 12, matches: (number) => number >= 1 && number <= 12 },
    zero: { label: "0", favorable: 1, matches: (number) => number === 0 },
};

function formatDecimalDe(value, digits = 1) {
    return value.toFixed(digits).replace(".", ",");
}

function formatPercentDe(value, digits = 1) {
    return `${formatDecimalDe(value, digits)}\u00a0%`;
}

function normalizeGermanAlphabetText(text) {
    return String(text)
        .replaceAll("Ä", "AE")
        .replaceAll("Ö", "OE")
        .replaceAll("Ü", "UE")
        .replaceAll("ä", "AE")
        .replaceAll("ö", "OE")
        .replaceAll("ü", "UE")
        .replaceAll("ß", "SS")
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^A-Z ]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function shuffleItems(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
}

function createSubstitutionMap() {
    const shuffledLetters = shuffleItems(MONO_ALPHABET.split(""));
    const substitution = new Map();
    MONO_ALPHABET.split("").forEach((letter, index) => {
        substitution.set(letter, shuffledLetters[index]);
    });
    return substitution;
}

function encryptMonoalphabetic(text, substitution) {
    return text
        .split("")
        .map((character) => substitution.get(character) || character)
        .join("");
}

function buildLetterFrequencyList(text) {
    const letters = text.replace(/[^A-Z]/g, "").split("");
    const total = letters.length || 1;
    const counts = new Map();
    letters.forEach((letter) => counts.set(letter, (counts.get(letter) || 0) + 1));
    return Array.from(counts.entries())
        .map(([letter, count]) => ({ letter, percent: (count / total) * 100 }))
        .sort((first, second) => second.percent - first.percent || first.letter.localeCompare(second.letter));
}

function renderFrequencyList(container, frequencies) {
    if (!container) return;
    container.innerHTML = "";
    frequencies.forEach(({ letter, percent }) => {
        const row = document.createElement("div");
        row.className = "ms-widget__freq-row";
        const letterNode = document.createElement("span");
        letterNode.textContent = letter;
        const percentNode = document.createElement("span");
        percentNode.textContent = formatPercentDe(percent, percent < 0.1 ? 2 : 1);
        row.append(letterNode, percentNode);
        container.appendChild(row);
    });
}

function initMonoalphabetischeSubstitutionWidgets(root) {
    root.querySelectorAll(".ms-widget").forEach((widget) => {
        if (widget.dataset.bound === "true") return;
        widget.dataset.bound = "true";

        const cipherTextNode = widget.querySelector(".ms-widget__ciphertext");
        const decodedTextNode = widget.querySelector(".ms-widget__decoded");
        const mappingNode = widget.querySelector(".ms-widget__mapping");
        const statusNode = widget.querySelector(".ms-widget__status");
        const cipherFrequencyNode = widget.querySelector(".ms-widget__cipher-frequencies");
        const germanFrequencyNode = widget.querySelector(".ms-widget__german-frequencies");
        const newButton = widget.querySelector(".ms-widget__new");
        const resetButton = widget.querySelector(".ms-widget__reset");
        const germanFrequencies = Object.entries(MONO_GERMAN_FREQUENCIES)
            .map(([letter, percent]) => ({ letter, percent }))
            .sort((first, second) => second.percent - first.percent);

        let plainText = "";
        let cipherText = "";
        let guesses = new Map();
        let substitution = createSubstitutionMap();

        function decodedText() {
            return cipherText
                .split("")
                .map((character) => MONO_ALPHABET.includes(character) ? (guesses.get(character) || "_") : character)
                .join("");
        }

        function updateDecodedText() {
            const decoded = decodedText();
            decodedTextNode.textContent = decoded;
            const filledCount = Array.from(guesses.values()).filter(Boolean).length;
            const solved = decoded === plainText;
            statusNode.textContent = solved
                ? "Erfolgreich entschlüsselt"
                : `${filledCount} Buchstaben gesetzt`;
            statusNode.dataset.solved = solved ? "true" : "false";
        }

        function renderMappingInputs() {
            mappingNode.innerHTML = "";
            const uniqueCipherLetters = Array.from(new Set(cipherText.replace(/[^A-Z]/g, "").split(""))).sort();
            uniqueCipherLetters.forEach((cipherLetter) => {
                const field = document.createElement("label");
                field.className = "ms-widget__mapping-field";

                const cipherNode = document.createElement("span");
                cipherNode.className = "ms-widget__cipher-letter";
                cipherNode.textContent = cipherLetter;

                const input = document.createElement("input");
                input.type = "text";
                input.inputMode = "latin";
                input.maxLength = 1;
                input.autocomplete = "off";
                input.spellcheck = false;
                input.setAttribute("aria-label", `Klartextbuchstabe für ${cipherLetter}`);
                input.addEventListener("input", () => {
                    const normalized = input.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 1);
                    input.value = normalized;
                    if (normalized) guesses.set(cipherLetter, normalized);
                    else guesses.delete(cipherLetter);
                    updateDecodedText();
                });

                field.append(cipherNode, input);
                mappingNode.appendChild(field);
            });
        }

        function startNewChallenge() {
            const rawText = MONO_TEXTS[Math.floor(Math.random() * MONO_TEXTS.length)];
            plainText = normalizeGermanAlphabetText(rawText);
            substitution = createSubstitutionMap();
            cipherText = encryptMonoalphabetic(plainText, substitution);
            guesses = new Map();
            cipherTextNode.textContent = cipherText;
            renderFrequencyList(cipherFrequencyNode, buildLetterFrequencyList(cipherText));
            renderFrequencyList(germanFrequencyNode, germanFrequencies);
            renderMappingInputs();
            updateDecodedText();
        }

        newButton?.addEventListener("click", startNewChallenge);
        resetButton?.addEventListener("click", () => {
            guesses = new Map();
            widget.querySelectorAll(".ms-widget__mapping input").forEach((input) => { input.value = ""; });
            updateDecodedText();
        });

        startNewChallenge();
    });
}

function rouletteColor(number) {
    if (number === 0) return "green";
    return ROULETTE_RED_NUMBERS.has(number) ? "red" : "black";
}

function rouletteEventDefinition(selectNode) {
    return ROULETTE_EVENTS[selectNode?.value] || ROULETTE_EVENTS.red;
}

function initRouletteWidgets(root) {
    root.querySelectorAll(".roulette-widget").forEach((widget) => {
        if (widget.dataset.bound === "true") return;
        widget.dataset.bound = "true";

        const eventSelect = widget.querySelector(".roulette-widget__event");
        const probabilityNode = widget.querySelector(".roulette-widget__probability");
        const spinOneButton = widget.querySelector(".roulette-widget__spin-one");
        const spinManyButton = widget.querySelector(".roulette-widget__spin-many");
        const resetButton = widget.querySelector(".roulette-widget__reset");
        const wheelNode = widget.querySelector(".roulette-widget__wheel");
        const resultNode = widget.querySelector(".roulette-widget__result");
        const spinsNode = widget.querySelector(".roulette-widget__spins");
        const hitsNode = widget.querySelector(".roulette-widget__hits");
        const relativeNode = widget.querySelector(".roulette-widget__relative");
        let spinCount = 0;
        let hitCount = 0;
        let rotation = 0;

        function updateProbability() {
            const eventDefinition = rouletteEventDefinition(eventSelect);
            probabilityNode.textContent = `$P(${eventDefinition.label}) = ${eventDefinition.favorable}/37 \\approx ${zahlFormel(eventDefinition.favorable / 37, 4)}$`;
            if (window.MathJax?.typesetPromise) {
                window.MathJax.typesetPromise([probabilityNode]);
            }
        }

        function updateStats() {
            spinsNode.textContent = String(spinCount);
            hitsNode.textContent = String(hitCount);
            relativeNode.textContent = spinCount > 0 ? formatDecimalDe(hitCount / spinCount, 4) : "-";
        }

        function showResult(number) {
            const color = rouletteColor(number);
            resultNode.textContent = String(number);
            resultNode.dataset.color = color;
            const pocketIndex = ROULETTE_WHEEL_ORDER.indexOf(number);
            const pocketAngle = (360 / ROULETTE_WHEEL_ORDER.length) * Math.max(pocketIndex, 0);
            rotation += 720 + (360 - pocketAngle);
            wheelNode.style.transform = `rotate(${rotation}deg)`;
        }

        function spin(times) {
            const eventDefinition = rouletteEventDefinition(eventSelect);
            let lastNumber = 0;
            for (let index = 0; index < times; index += 1) {
                const result = Math.floor(Math.random() * 37);
                spinCount += 1;
                if (eventDefinition.matches(result)) hitCount += 1;
                lastNumber = result;
            }
            showResult(lastNumber);
            updateStats();
        }

        function reset() {
            spinCount = 0;
            hitCount = 0;
            resultNode.textContent = "-";
            resultNode.dataset.color = "neutral";
            updateStats();
        }

        eventSelect?.addEventListener("change", () => {
            updateProbability();
            reset();
        });
        spinOneButton?.addEventListener("click", () => spin(1));
        spinManyButton?.addEventListener("click", () => spin(100));
        resetButton?.addEventListener("click", reset);

        updateProbability();
        reset();
    });
}

function initGgzWidgets(root) {
    const fmt = (z, stellen = 4) => z.toFixed(stellen).replace(".", ",");
    // Verdeckte Wahrscheinlichkeit der Reißzwecke: je Seitenaufruf fest, zwischen 0,55 und 0,70.
    const pReisszwecke = Math.round((0.55 + Math.random() * 0.15) * 100) / 100;

    root.querySelectorAll(".ggz-widget").forEach((widget) => {
        if (widget.dataset.bound === "true") return;
        widget.dataset.bound = "true";

        const select = widget.querySelector(".ggz-experiment");
        const plusButtons = [...widget.querySelectorAll(".ggz-plus")];
        const neuButton = widget.querySelector(".ggz-neu");
        const resetButton = widget.querySelector(".ggz-reset");
        const zeigeP = widget.querySelector(".ggz-zeigeP");
        const info = widget.querySelector(".ggz-info");
        const plot = widget.querySelector(".ggz-plot");
        if (!select || !plot) return;

        let reihen = [[]];

        const experiment = () => GGZ_EXPERIMENTE[select.value] || GGZ_EXPERIMENTE.wuerfel;
        const wahrscheinlichkeit = () => experiment().p ?? pReisszwecke;
        const pText = () => experiment().pText ?? fmt(pReisszwecke, 2);

        function render() {
            const exp = experiment();
            const p = wahrscheinlichkeit();
            const aktiv = reihen[reihen.length - 1];
            const n = aktiv.length;

            if (info) {
                if (n === 0) {
                    info.innerHTML = `Reihe ${reihen.length}: noch keine Durchführung. Starte mit „+10“.`;
                } else {
                    const treffer = aktiv[n - 1];
                    let text = `<strong>Reihe ${reihen.length}:</strong> n = ${zahlText(n)}, Treffer „${exp.treffer}“: ${zahlText(treffer)}, `
                        + `relative Häufigkeit h<sub>n</sub> = ${fmt(treffer / n)}`;
                    if (zeigeP.checked) {
                        const erwartet = n * p;
                        const abw = treffer - erwartet;
                        text += `<br>Wahrscheinlichkeit p = ${pText()}`
                            + `<br>erwartete Treffer n·p ≈ ${zahlText(erwartet, 1)}, Abweichung der Trefferzahl: ${abw >= 0 ? "+" : "−"}${zahlText(Math.abs(abw), 1)}`
                            + `<br>Abweichung der relativen Häufigkeit: ${fmt(Math.abs(treffer / n - p))}`;
                    } else if (exp.verdeckt) {
                        text += "<br>Die Wahrscheinlichkeit ist verdeckt. Schätze sie und decke sie dann auf.";
                    }
                    if (n >= GGZ_MAX_N) text += `<br>Höchstens ${zahlText(GGZ_MAX_N)} Durchführungen je Reihe.`;
                    info.innerHTML = text;
                }
            }

            const fig = buildGgzFigure({ reihen, p: zeigeP.checked ? p : null, treffer: exp.treffer });
            plotlyRender(plot, fig.data, fig.layout);
        }

        function durchfuehren(anzahl) {
            const p = wahrscheinlichkeit();
            const aktiv = reihen[reihen.length - 1];
            let treffer = aktiv.length ? aktiv[aktiv.length - 1] : 0;
            const ziel = Math.min(GGZ_MAX_N, aktiv.length + anzahl);
            while (aktiv.length < ziel) {
                if (Math.random() < p) treffer += 1;
                aktiv.push(treffer);
            }
            render();
        }

        function neueReihe() {
            if (reihen[reihen.length - 1].length === 0) return;
            reihen.push([]);
            if (reihen.length > GGZ_MAX_REIHEN) reihen = reihen.slice(-GGZ_MAX_REIHEN);
            render();
        }

        function zuruecksetzen() {
            reihen = [[]];
            render();
        }

        plusButtons.forEach((button) => {
            button.addEventListener("click", () => durchfuehren(parseInt(button.dataset.anzahl, 10) || 10));
        });
        neuButton?.addEventListener("click", neueReihe);
        resetButton?.addEventListener("click", zuruecksetzen);
        zeigeP?.addEventListener("change", render);
        select.addEventListener("change", () => {
            zeigeP.checked = !experiment().verdeckt;
            zuruecksetzen();
        });

        zeigeP.checked = !experiment().verdeckt;
        render();
    });
}

function initPunktwolkeRegressionWidgets(root) {
    root.querySelectorAll(".pr-widget").forEach((widget) => {
        if (widget.dataset.bound === "true") return;
        widget.dataset.bound = "true";

        const plotDiv = widget.querySelector(".pr-widget__plot");
        const typeNode = widget.querySelector(".pr-widget__type");
        const formulaNode = widget.querySelector(".pr-widget__formula");
        const refreshButton = widget.querySelector(".pr-widget__button");
        let revealTimer = null;

        if (!plotDiv || !typeNode || !formulaNode) return;

        function updateFormula(latex = "") {
            formulaNode.innerHTML = latex;
            if (latex && window.MathJax?.typesetPromise) {
                window.MathJax.typesetPromise([formulaNode]);
            }
        }

        function renderScenario() {
            if (revealTimer) {
                window.clearTimeout(revealTimer);
                revealTimer = null;
            }

            const scenario = createPunktwolkeRegressionScenario();
            typeNode.textContent = "Punktewolke wird analysiert ...";
            updateFormula("");

            const initialFigure = buildPunktwolkeRegressionFigure({ scenario, showCurve: false });
            plotlyRender(plotDiv, initialFigure.data, initialFigure.layout);

            revealTimer = window.setTimeout(() => {
                if (!widget.isConnected) return;
                typeNode.textContent = `Passende Regression: ${scenario.typeLabel}`;
                updateFormula(scenario.formulaLatex);
                const revealedFigure = buildPunktwolkeRegressionFigure({ scenario, showCurve: true });
                plotlyRender(plotDiv, revealedFigure.data, revealedFigure.layout);
            }, 1000);
        }

        refreshButton?.addEventListener("click", renderScenario);
        renderScenario();
    });
}

/* ---- Regression: Minimierung der Quadratsumme ---- */
function initRegressionMinimierungWidgets(root) {
    root.querySelectorAll(".rm-widget").forEach((widget) => {
        if (widget.dataset.bound === "true") return;
        widget.dataset.bound = "true";

        const mSlider = widget.querySelector(".rm-mSlider");
        const bSlider = widget.querySelector(".rm-bSlider");
        const mWert = widget.querySelector(".rm-mWert");
        const bWert = widget.querySelector(".rm-bWert");
        const eqDisplay = widget.querySelector(".rm-eqDisplay");
        const sseValue = widget.querySelector(".rm-sse__value");
        const sseFill = widget.querySelector(".rm-sse__fill");
        const bestButton = widget.querySelector(".rm-bestButton");
        const resetButton = widget.querySelector(".rm-resetButton");
        const plotDiv = widget.querySelector(".rm-plot");

        if (!mSlider || !bSlider || !plotDiv) return;

        const points = REGRESSION_MINIMIERUNG_PUNKTE;
        const best = leastSquaresFit(points);
        const startM = parseFloat(mSlider.value);
        const startB = parseFloat(bSlider.value);

        // SSE is convex in (m, b), so the maximum over the slider box lies in a corner.
        const sseRef = Math.max(
            ...[parseFloat(mSlider.min), parseFloat(mSlider.max)].flatMap((m) =>
                [parseFloat(bSlider.min), parseFloat(bSlider.max)].map((b) => sumSquaredErrors(points, m, b)),
            ),
        );


        function snapToSlider(slider, value) {
            const min = parseFloat(slider.min);
            const max = parseFloat(slider.max);
            const step = parseFloat(slider.step);
            const snapped = min + Math.round((value - min) / step) * step;
            return Math.min(max, Math.max(min, Math.round(snapped * 1e6) / 1e6));
        }

        function update() {
            const m = parseFloat(mSlider.value);
            const b = parseFloat(bSlider.value);

            mWert.textContent = zahlText(m);
            bWert.textContent = zahlText(b);

            eqDisplay.innerHTML = geradengleichung(m, b);
            if (window.MathJax?.typesetPromise) MathJax.typesetPromise([eqDisplay]);

            const sse = sumSquaredErrors(points, m, b);
            sseValue.textContent = zahlText(sse);
            // Square-root scale keeps small values near the optimum visible.
            const percent = Math.min(100, Math.sqrt(sse / sseRef) * 100);
            sseFill.style.width = percent.toFixed(1) + "%";

            const figure = buildRegressionMinimierungFigure({ points, m, b });
            plotlyRender(plotDiv, figure.data, figure.layout);
        }

        bestButton?.addEventListener("click", () => {
            mSlider.value = String(snapToSlider(mSlider, best.m));
            bSlider.value = String(snapToSlider(bSlider, best.b));
            update();
        });

        resetButton?.addEventListener("click", () => {
            mSlider.value = String(startM);
            bSlider.value = String(startB);
            update();
        });

        mSlider.addEventListener("input", update);
        bSlider.addEventListener("input", update);
        update();
    });
}

// f(x) = mx + b ohne überflüssige Glieder: 1x -> x, + 0 entfällt
function geradengleichung(m, b) {
    let term = m === 0 ? "" : `${m === 1 ? "" : m === -1 ? "-" : zahlFormel(m)}x`;
    if (b !== 0 || !term) term += term ? ` ${b > 0 ? "+" : "-"} ${zahlFormel(Math.abs(b))}` : zahlFormel(b);
    return `$ f(x) = ${term} $`;
}

/* ---- Gauß-Schritte-Widget ---- */

const GAUSS_ROW_NAMES = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function gaussRowName(index) {
    return GAUSS_ROW_NAMES[index] ?? `R_{${index + 1}}`;
}

function gaussFormatCell(value) {
    if (Object.is(value, -0)) value = 0;
    if (Number.isInteger(value)) return String(value);
    const rounded = Math.round(value * 1e9) / 1e9;
    if (Number.isInteger(rounded)) return String(rounded);
    for (let denom = 2; denom <= 16; denom += 1) {
        const numerator = rounded * denom;
        if (Math.abs(numerator - Math.round(numerator)) < 1e-9) {
            const num = Math.round(numerator);
            const sign = num < 0 ? "-" : "";
            return `${sign}\\tfrac{${Math.abs(num)}}{${denom}}`;
        }
    }
    return zahlFormel(rounded, 9);
}

function gaussApplyOp(matrix, op) {
    const [type] = op;
    if (type === "addMul") {
        const [, target, source, factor] = op;
        for (let j = 0; j < matrix[target].length; j += 1) {
            matrix[target][j] = matrix[target][j] + factor * matrix[source][j];
        }
    } else if (type === "swap") {
        const [, a, b] = op;
        const tmp = matrix[a];
        matrix[a] = matrix[b];
        matrix[b] = tmp;
    } else if (type === "scale") {
        const [, row, factor] = op;
        for (let j = 0; j < matrix[row].length; j += 1) {
            matrix[row][j] = matrix[row][j] * factor;
        }
    }
}

function gaussOpRows(op) {
    const [type] = op;
    if (type === "addMul") return [op[1]];
    if (type === "swap") return [op[1], op[2]];
    if (type === "scale") return [op[1]];
    return [];
}

function gaussOpLabel(op) {
    return op[op.length - 1];
}

function gaussFormatSignedCell(value) {
    const formatted = gaussFormatCell(value);
    return value < 0 ? `(${formatted})` : formatted;
}

function gaussRenderMatrixLatex(matrix, highlightSet, split) {
    const nCols = matrix[0].length;
    const leftCols = Number.isInteger(split) && split > 0 && split < nCols ? split : nCols - 1;
    const colSpec = "r".repeat(leftCols) + "|" + "r".repeat(nCols - leftCols);
    const body = matrix
        .map((row, i) => row.map((value, j) => {
            const text = gaussFormatCell(value);
            if (highlightSet && highlightSet.has(`${i}:${j}`)) {
                return `{\\color{#d97706} ${text}}`;
            }
            return text;
        }).join(" & "))
        .join(" \\\\ ");
    return `\\left( \\begin{array}{${colSpec}} ${body} \\end{array} \\right)`;
}

function gaussComputeChangeMask(prev, next) {
    const mask = new Set();
    for (let i = 0; i < next.length; i += 1) {
        for (let j = 0; j < next[i].length; j += 1) {
            const a = prev?.[i]?.[j];
            if (a === undefined || Math.abs(a - next[i][j]) > 1e-9) {
                mask.add(`${i}:${j}`);
            }
        }
    }
    return mask;
}

function gaussRenderStepCalcLatex(prevMatrix, nextMatrix, step) {
    const lines = [];
    (step?.ops || []).forEach((op) => {
        const [type] = op;
        if (type === "addMul") {
            const [, target, source, factor] = op;
            const sign = factor >= 0 ? "+" : "-";
            const absF = Math.abs(factor);
            const factorPart = absF === 1 ? "" : `${gaussFormatCell(absF)} \\cdot `;
            const terms = [];
            for (let j = 0; j < prevMatrix[target].length; j += 1) {
                const a = prevMatrix[target][j];
                const b = prevMatrix[source][j];
                const r = nextMatrix[target][j];
                terms.push(
                    `${gaussFormatCell(a)} ${sign} ${factorPart}${gaussFormatSignedCell(b)} = {\\color{#d97706} ${gaussFormatCell(r)}}`,
                );
            }
            lines.push(`\\text{${gaussRowName(target)}:}\\;${terms.join(",\\;\\;")}`);
        } else if (type === "scale") {
            const [, row, factor] = op;
            const terms = [];
            for (let j = 0; j < prevMatrix[row].length; j += 1) {
                const a = prevMatrix[row][j];
                const r = nextMatrix[row][j];
                terms.push(
                    `${gaussFormatCell(factor)} \\cdot ${gaussFormatSignedCell(a)} = {\\color{#d97706} ${gaussFormatCell(r)}}`,
                );
            }
            lines.push(`\\text{${gaussRowName(row)}:}\\;${terms.join(",\\;\\;")}`);
        } else if (type === "swap") {
            const [, a, b] = op;
            lines.push(`\\text{Zeilen ${gaussRowName(a)} und ${gaussRowName(b)} getauscht.}`);
        }
    });
    if (!lines.length) return "";
    return `\\begin{aligned} ${lines.join(" \\\\ ")} \\end{aligned}`;
}

function gaussRenderOpsLatex(opsByRow, nRows) {
    const lines = [];
    for (let i = 0; i < nRows; i += 1) {
        const ops = opsByRow.get(i);
        lines.push(ops && ops.length ? ops.join(",\\;") : "\\phantom{X}");
    }
    return `\\begin{matrix} ${lines.join(" \\\\ ")} \\end{matrix}`;
}

function initGaussSchritteWidgets(root) {
    root.querySelectorAll(".gauss-widget").forEach((widget) => {
        if (widget.dataset.bound === "true") return;
        widget.dataset.bound = "true";

        let initialMatrix;
        let steps;
        try {
            initialMatrix = JSON.parse(widget.dataset.matrix);
            steps = JSON.parse(widget.dataset.steps);
        } catch (error) {
            console.warn("[gauss-widget] ungültige Konfiguration", error);
            return;
        }

        if (!Array.isArray(initialMatrix) || !Array.isArray(steps)) return;

        const matrices = [initialMatrix.map((row) => row.slice())];
        steps.forEach((step) => {
            const previous = matrices[matrices.length - 1];
            const next = previous.map((row) => row.slice());
            (step.ops || []).forEach((op) => gaussApplyOp(next, op));
            matrices.push(next);
        });

        const split = Number.parseInt(widget.dataset.split ?? "", 10);
        const doneText = widget.dataset.done;
        const totalSteps = steps.length;
        let stepIndex = 0;

        const historyHost = widget.querySelector(".gauss-history");
        const labelNode = widget.querySelector(".gauss-step-label");
        const prevButton = widget.querySelector(".gauss-prev");
        const nextButton = widget.querySelector(".gauss-next");
        const resetButton = widget.querySelector(".gauss-reset");

        function opsByRowFor(step) {
            const opsByRow = new Map();
            (step?.ops || []).forEach((op) => {
                gaussOpRows(op).forEach((row) => {
                    const existing = opsByRow.get(row) ?? [];
                    existing.push(gaussOpLabel(op));
                    opsByRow.set(row, existing);
                });
            });
            return opsByRow;
        }

        function render() {
            const visibleCount = stepIndex + 1; // initial matrix + applied steps
            const parts = [];
            for (let i = 0; i < visibleCount; i += 1) {
                const matrix = matrices[i];
                const appliedStep = i < stepIndex ? steps[i] : null;
                const highlight = i > 0 ? gaussComputeChangeMask(matrices[i - 1], matrix) : null;

                if (i > 0) {
                    const calcLatex = gaussRenderStepCalcLatex(matrices[i - 1], matrix, steps[i - 1]);
                    if (calcLatex) {
                        parts.push(`<div class="gauss-calc">\\[ ${calcLatex} \\]</div>`);
                    }
                }

                parts.push('<div class="gauss-row">');
                parts.push(`<div class="gauss-matrix">\\[ ${gaussRenderMatrixLatex(matrix, highlight, split)} \\]</div>`);
                if (appliedStep) {
                    parts.push(
                        `<div class="gauss-ops">\\[ ${gaussRenderOpsLatex(opsByRowFor(appliedStep), matrix.length)} \\]</div>`,
                    );
                }
                parts.push("</div>");
            }
            historyHost.innerHTML = parts.join("");

            if (stepIndex < totalSteps) {
                const planned = steps[stepIndex];
                const title = planned.title ? `: ${planned.title}` : "";
                labelNode.textContent = `Nächste Umformung (${stepIndex + 1} von ${totalSteps})${title}`;
                labelNode.dataset.state = "active";
            } else {
                labelNode.textContent = doneText
                    || `Zeilenstufenform nach ${totalSteps} Umformung${totalSteps === 1 ? "" : "en"} erreicht.`;
                labelNode.dataset.state = "done";
            }

            prevButton.disabled = stepIndex === 0;
            nextButton.disabled = stepIndex >= totalSteps;

            if (window.MathJax?.typesetPromise) {
                window.MathJax.typesetPromise([widget]).catch(() => { });
            }
        }

        prevButton?.addEventListener("click", () => {
            if (stepIndex > 0) {
                stepIndex -= 1;
                render();
            }
        });
        nextButton?.addEventListener("click", () => {
            if (stepIndex < totalSteps) {
                stepIndex += 1;
                render();
            }
        });
        resetButton?.addEventListener("click", () => {
            stepIndex = 0;
            render();
        });

        render();
    });
}

function initTilgungsplanWidgets(root) {
    const euro = zahlFormat({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const ganz = zahlFormat({ maximumFractionDigits: 0 });

    root.querySelectorAll(".tp-widget").forEach((widget) => {
        if (widget.dataset.bound === "true") return;
        widget.dataset.bound = "true";

        const k0Slider = widget.querySelector(".tp-k0Slider");
        const pSlider = widget.querySelector(".tp-pSlider");
        const nSlider = widget.querySelector(".tp-nSlider");
        if (!k0Slider || !pSlider || !nSlider) return;

        const k0Wert = widget.querySelector(".tp-k0Wert");
        const pWert = widget.querySelector(".tp-pWert");
        const nWert = widget.querySelector(".tp-nWert");
        const annuitaetNode = widget.querySelector(".tp-annuitaet");
        const hinweisNode = widget.querySelector(".tp-hinweis");
        const tableBody = widget.querySelector(".tp-tableBody");
        const plotDiv = widget.querySelector(".tp-plot");

        function update() {
            const k0 = parseFloat(k0Slider.value);
            const p = parseFloat(pSlider.value);
            const n = parseInt(nSlider.value, 10);

            k0Wert.textContent = ganz.format(k0);
            pWert.textContent = zahlText(p);
            nWert.textContent = String(n);

            const plan = berechneTilgungsplan({ k0, p, n });

            const q = (1 + p / 100).toFixed(4).replace(/0+$/, "").replace(".", "{,}");
            const k0Tex = ganz.format(k0).replace(/\u00a0/g, "\\,");
            // erst Dezimalkomma, dann Tausenderpunkte ersetzen – sonst trifft replace(",") das Komma in "\,"
            const aTex = euro.format(plan.annuitaet).replace(",", "{,}").replace(/\u00a0/g, "\\,");
            annuitaetNode.innerHTML =
                `$ A = \\dfrac{K_0 \\cdot q^n \\cdot (q-1)}{q^n - 1} = \\dfrac{${k0Tex} \\cdot ${q}^{${n}} \\cdot (${q} - 1)}{${q}^{${n}} - 1} \\approx ${aTex}\\,\\text{€} $`;
            if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise([annuitaetNode]).catch(() => { });

            const diff = plan.rundungsdifferenz;
            hinweisNode.textContent = diff === 0
                ? "Die letzte Annuität stimmt hier exakt mit der vereinbarten Annuität überein."
                : `Rundungsdifferenz in der letzten Zeile: die letzte Annuität weicht um ${euro.format(Math.abs(diff))} € ${diff > 0 ? "nach oben" : "nach unten"} ab.`;

            tableBody.innerHTML = plan.zeilen.map((z, index) => {
                const last = index === plan.zeilen.length - 1;
                const cls = last ? ' class="tp-last"' : "";
                return `<tr${cls}><td>${z.jahr}</td><td>${euro.format(z.rkAnfang)}</td><td>${euro.format(z.zinsen)}</td>`
                    + `<td>${euro.format(z.tilgung)}</td><td>${euro.format(z.annuitaet)}</td><td>${euro.format(z.rkEnde)}</td></tr>`;
            }).join("");

            if (window.Plotly && plotDiv) {
                const figure = buildTilgungsplanFigure(plan);
                plotlyRender(plotDiv, figure.data, figure.layout);
            }
        }

        [k0Slider, pSlider, nSlider].forEach((slider) => slider.addEventListener("input", update));
        update();
    });
}

function initZinseszinsHerleitungWidgets(root) {
    const euro = zahlFormat({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const ganz = zahlFormat({ maximumFractionDigits: 0 });
    // erst Dezimalkomma, dann Tausenderpunkte ersetzen – sonst trifft replace(",") das Komma in "\,"
    const tex = (formatted) => formatted.replace(",", "{,}").replace(/\u00a0/g, "\\,");

    root.querySelectorAll(".zzh-widget").forEach((widget, index) => {
        if (widget.dataset.bound === "true") return;
        widget.dataset.bound = "true";

        const k0Slider = widget.querySelector(".zzh-k0Slider");
        const pSlider = widget.querySelector(".zzh-pSlider");
        const nSlider = widget.querySelector(".zzh-nSlider");
        const zinsenBox = widget.querySelector(".zzh-zinsen");
        if (!k0Slider || !pSlider || !nSlider) return;

        const k0Wert = widget.querySelector(".zzh-k0Wert");
        const pWert = widget.querySelector(".zzh-pWert");
        const nWert = widget.querySelector(".zzh-nWert");
        const qNode = widget.querySelector(".zzh-q");
        const zeitstrahlNode = widget.querySelector(".zzh-zeitstrahl");
        const herleitungNode = widget.querySelector(".zzh-herleitung");

        function update() {
            const k0 = parseFloat(k0Slider.value);
            const p = parseFloat(pSlider.value);
            const n = parseInt(nSlider.value, 10);
            const zeigeZinsen = zinsenBox ? zinsenBox.checked : true;
            const q = 1 + p / 100;

            k0Wert.textContent = ganz.format(k0);
            pWert.textContent = formatP(p);
            nWert.textContent = String(n);

            zeitstrahlNode.innerHTML = buildZinseszinsZeitstrahlSvg({ k0, p, n, zeigeZinsen, idPrefix: `zzh${index}` });

            const pTex = formatP(p).replace(",", "{,}");
            const qTex = formatQ(p).replace(",", "{,}");
            const k0Tex = tex(ganz.format(k0));
            const knTex = tex(euro.format(k0 * Math.pow(q, n)));

            qNode.innerHTML = `$ q = 1 + \\dfrac{${pTex}}{100} = ${qTex} $`;

            // Zwischenzeilen nur bis K_3 und nur unterhalb von n, damit die Schlusszeile K_n nicht doppelt erscheint
            const zeilen = [
                `K_1 &= K_0 + K_0 \\cdot \\tfrac{${pTex}}{100} = K_0 \\cdot \\left(1 + \\tfrac{${pTex}}{100}\\right) = K_0 \\cdot ${qTex}`,
            ];
            if (n > 2) zeilen.push(`K_2 &= K_1 \\cdot ${qTex} = K_0 \\cdot ${qTex} \\cdot ${qTex} = K_0 \\cdot ${qTex}^2`);
            if (n > 3) zeilen.push(`K_3 &= K_2 \\cdot ${qTex} = K_0 \\cdot ${qTex}^3`);
            if (n > 4) zeilen.push(`&\\;\\;\\vdots`);
            zeilen.push(`K_{${n}} &= K_{${n - 1}} \\cdot ${qTex} = K_0 \\cdot q^{${n}} = ${k0Tex} \\cdot ${qTex}^{${n}} \\approx ${knTex}\\,\\text{€}`);
            herleitungNode.innerHTML = `$$ \\begin{aligned} ${zeilen.join(" \\\\ ")} \\end{aligned} $$`;

            if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise([qNode, herleitungNode]).catch(() => { });
        }

        [k0Slider, pSlider, nSlider].forEach((slider) => slider.addEventListener("input", update));
        zinsenBox?.addEventListener("change", update);
        update();
    });
}

/* ---- Gesamtabsatz (Fläche unter der Absatzrate = Gesamtabsatz) ---- */
const GA_ZEITFORMEN = {
    Monat: { plural: "Monaten", artikel: "des", genitiv: "Monats", adjektiv: "monatlicher" },
    Jahr: { plural: "Jahren", artikel: "des", genitiv: "Jahres", adjektiv: "jährlicher" },
    Quartal: { plural: "Quartalen", artikel: "des", genitiv: "Quartals", adjektiv: "vierteljährlicher" },
    Woche: { plural: "Wochen", artikel: "der", genitiv: "Woche", adjektiv: "wöchentlicher" },
    Tag: { plural: "Tagen", artikel: "des", genitiv: "Tages", adjektiv: "täglicher" },
};

function gaZeitraumText(t1, t2, zeiteinheit) {
    const form = GA_ZEITFORMEN[zeiteinheit];
    if (!form) return `im Zeitraum von $t = ${t1}$ bis $t = ${t2}$`;
    if (t1 === 0) {
        if (t2 === 1) return `${form.artikel === "der" ? "in der ersten" : "im ersten"} ${zeiteinheit}`;
        return `in den ersten ${t2} ${form.plural}`;
    }
    return `vom Ende ${form.artikel} ${t1}. bis zum Ende ${form.artikel} ${t2}. ${form.genitiv}`;
}

function initGesamtabsatzWidgets(root) {
    const zahl = zahlFormat({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
    // erst Dezimalkomma, dann Tausenderpunkte ersetzen – sonst trifft replace(",") das Komma in "\,"
    const tex = (n) => zahl.format(n).replace(",", "{,}").replace(/\u00a0/g, "\\,");
    const texText = (s) => String(s).replace(/([%&#_$])/g, "\\$1");

    root.querySelectorAll(".ga-widget").forEach((widget) => {
        if (widget.dataset.bound === "true" || !window.math) return;
        widget.dataset.bound = "true";

        const t1Slider = widget.querySelector(".ga-t1Slider");
        const t2Slider = widget.querySelector(".ga-t2Slider");
        if (!t1Slider || !t2Slider) return;

        const t1Wert = widget.querySelector(".ga-t1Wert");
        const t2Wert = widget.querySelector(".ga-t2Wert");
        const balkenBox = widget.querySelector(".ga-balken");
        const schnittBox = widget.querySelector(".ga-durchschnitt");
        const info = widget.querySelector(".ga-info");
        const plotDiv = widget.querySelector(".ga-plot");
        const plotKumDiv = widget.querySelector(".ga-plotKumuliert");

        const ds = widget.dataset;
        const term = ds.term || "0.5*t^2*exp(-0.25*t)";
        const tmaxRaw = parseInt(ds.tmax, 10);
        const tmax = Number.isFinite(tmaxRaw) && tmaxRaw >= 1 ? tmaxRaw : 30;
        const fname = ds.fname || "a";
        const einheitY = ds.einheitY || "ME/Monat";
        const einheitFlaeche = ds.einheitFlaeche || "ME";
        const zeiteinheit = ds.zeiteinheit || "Monat";
        const balkenName = balkenBox?.parentElement?.textContent.trim() || "Monatsbalken";
        const form = GA_ZEITFORMEN[zeiteinheit];

        [t1Slider, t2Slider].forEach((s) => { s.min = "0"; s.max = String(tmax); });
        const startT1 = Math.min(Math.max(parseInt(ds.t1, 10) || 0, 0), tmax - 1);
        const startT2 = Math.min(Math.max(parseInt(ds.t2, 10) || startT1 + 1, startT1 + 1), tmax);
        t1Slider.value = String(startT1);
        t2Slider.value = String(startT2);

        try {
            window.math.parse(term).compile().evaluate({ t: 1 });
        } catch (error) {
            console.warn("[ga-widget] Funktionsterm ungültig:", term, error);
            if (info) info.textContent = "Der Funktionsterm konnte nicht ausgewertet werden.";
            return;
        }

        // t1 < t2 erzwingen: der jeweils andere Slider wird nachgeführt
        function clamp(changed) {
            let t1 = parseInt(t1Slider.value, 10);
            let t2 = parseInt(t2Slider.value, 10);
            if (t1 >= t2) {
                if (changed === t1Slider) {
                    if (t1 >= tmax) t1 = tmax - 1;
                    t2 = t1 + 1;
                } else {
                    if (t2 <= 0) t2 = 1;
                    t1 = t2 - 1;
                }
                t1Slider.value = String(t1);
                t2Slider.value = String(t2);
            }
            return { t1, t2 };
        }

        function update(changed) {
            const { t1, t2 } = clamp(changed);
            const zeigeBalken = !!balkenBox?.checked;
            const zeigeDurchschnitt = !!schnittBox?.checked;

            t1Wert.textContent = String(t1);
            t2Wert.textContent = String(t2);

            const werte = berechneGesamtabsatz({ term, t1, t2 });
            const einheitTex = `\\,\\text{${texText(einheitFlaeche)}}`;

            const zeilen = [
                `Gesamtabsatz ${gaZeitraumText(t1, t2, zeiteinheit)}:<br>`
                + `$ \\displaystyle\\int_{${t1}}^{${t2}} ${fname}(t)\\,dt \\approx ${tex(werte.gesamt)}${einheitTex} $`,
            ];
            if (zeigeBalken) {
                zeilen.push(
                    `Summe der ${werte.balken.length} ${balkenName} (Breite 1 ${zeiteinheit} · Höhe in ${einheitY}): `
                    + `$ \\approx ${tex(werte.balkenSumme)}${einheitTex} $`
                );
            }
            if (zeigeDurchschnitt) {
                const label = form ? `Durchschnittlicher ${form.adjektiv} Absatz` : `Durchschnittlicher Absatz pro ${zeiteinheit}`;
                zeilen.push(
                    `${label}:<br>`
                    + `$ \\bar{${fname}} = \\dfrac{1}{${t2} - ${t1}} \\displaystyle\\int_{${t1}}^{${t2}} ${fname}(t)\\,dt `
                    + `\\approx ${tex(werte.durchschnitt)}\\,\\text{${texText(einheitY)}} $`
                );
            }
            info.innerHTML = zeilen.map((z) => `<div>${z}</div>`).join("");
            if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise([info]).catch(() => { });

            const gemeinsam = { term, tmax, t1, t2, fname, einheitFlaeche, xAchse: ds.xachse || "" };
            const fig = buildGesamtabsatzFigure({
                ...gemeinsam,
                zeigeBalken,
                zeigeDurchschnitt,
                einheitY,
                zeiteinheit,
                balkenName,
                titel: ds.titel || "",
                yAchse: ds.yachse || "",
            });
            plotlyRender(plotDiv, fig.data, fig.layout);

            if (plotKumDiv) {
                const figKum = buildKumuliertFigure({
                    ...gemeinsam,
                    titel: ds.titelKumuliert || "",
                    yAchse: ds.yachseKumuliert || "",
                });
                plotlyRender(plotKumDiv, figKum.data, figKum.layout);
            }
        }

        t1Slider.addEventListener("input", () => update(t1Slider));
        t2Slider.addEventListener("input", () => update(t2Slider));
        balkenBox?.addEventListener("change", () => update(null));
        schnittBox?.addEventListener("change", () => update(null));
        update(null);
    });
}

/* ---- Abschöpfung der Konsumentenrente (Preisdifferenzierung) ---- */
const AB_SCHRITTE = 200;

function initAbschoepfungWidgets(root) {
    const zahl = zahlFormat({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const tex = (n) => zahl.format(n).replace(",", "{,}").replace(/\u00a0/g, "\\,");
    const texText = (s) => String(s).replace(/([%&#_$])/g, "\\$1");

    root.querySelectorAll(".ab-widget").forEach((widget) => {
        if (widget.dataset.bound === "true" || !window.math) return;
        widget.dataset.bound = "true";

        const slider = widget.querySelector(".ab-x2Slider");
        if (!slider) return;
        const x2Wert = widget.querySelector(".ab-x2Wert");
        const p2Wert = widget.querySelector(".ab-p2Wert");
        const aWert = widget.querySelector(".ab-aWert");
        const maxBox = widget.querySelector(".ab-maximum");
        const info = widget.querySelector(".ab-info");
        const plotDiv = widget.querySelector(".ab-plot");
        const plotZielDiv = widget.querySelector(".ab-plotZiel");

        const ds = widget.dataset;
        const termN = ds.termN;
        const termA = ds.termA;
        const xMax = parseNum(ds.xmax) || 40;
        const yMax = parseNum(ds.ymax) || 42;
        const einheitX = ds.einheitX || "ME";
        const einheitP = ds.einheitP || "GE/ME";
        const einheitA = ds.einheitA || "GE";

        let markt;
        try {
            markt = berechneMarkt({ termN, termA, xSuche: Math.max(xMax, 1) * 3 });
        } catch (error) {
            markt = null;
            console.warn("[ab-widget] Funktionsterme ungültig:", termN, termA, error);
        }
        if (!markt) {
            if (info) info.textContent = "Das Marktgleichgewicht konnte nicht bestimmt werden.";
            return;
        }
        const { xG, pG } = markt;

        // Slider arbeitet auf Indizes 1 … AB_SCHRITTE (Schrittweite xG / AB_SCHRITTE);
        // der Startwert wird exakt übernommen, bis der Slider bewegt wird.
        slider.min = "1";
        slider.max = String(AB_SCHRITTE);
        slider.step = "1";
        const startRoh = parseNum(ds.startX2);
        let x2 = Number.isFinite(startRoh) && startRoh > 0 && startRoh <= xG ? startRoh : 0.6 * xG;
        slider.value = String(Math.min(AB_SCHRITTE, Math.max(1, Math.round((x2 / xG) * AB_SCHRITTE))));

        const einheitTex = (e) => `\\,\\text{${texText(e)}}`;

        function update() {
            const zeigeMaximum = !!maxBox?.checked;
            const { p2, betrag } = berechneAbschoepfung({ termN, x2, pG });

            x2Wert.textContent = `${zahl.format(x2)} ${einheitX}`;
            p2Wert.textContent = `${zahl.format(p2)} ${einheitP}`;
            aWert.textContent = `${zahl.format(betrag)} ${einheitA}`;

            const zeilen = [
                `Abgeschöpfter Betrag (graues Rechteck mit den Seiten $x_2$ und $p_2-p_G$):<br>`
                + `$ \\begin{aligned} A(x_2) &= x_2\\cdot\\bigl(p_N(x_2)-p_G\\bigr)\\\\ `
                + `&= ${tex(x2)}\\cdot\\bigl(${tex(p2)}-${tex(pG)}\\bigr)\\\\ `
                + `&\\approx ${tex(betrag)}${einheitTex(einheitA)} \\end{aligned} $`,
                `Gleichgewicht: $x_G \\approx ${tex(xG)}${einheitTex(einheitX)}$, `
                + `$p_G \\approx ${tex(pG)}${einheitTex(einheitP)}$`,
            ];
            if (zeigeMaximum) {
                zeilen.push(
                    `Maximum bei $x_2 \\approx ${tex(markt.xMax)}${einheitTex(einheitX)}$, `
                    + `$p_2 \\approx ${tex(markt.pMax)}${einheitTex(einheitP)}$, `
                    + `$A \\approx ${tex(markt.aMax)}${einheitTex(einheitA)}$`
                );
            }
            info.innerHTML = zeilen.map((z) => `<div>${z}</div>`).join("");
            if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise([info]).catch(() => { });

            const fig = buildAbschoepfungMarktFigure({
                termN, termA, x2, xG, pG, xMax, yMax, einheitX, einheitP,
                titel: ds.titel || "",
                xAchse: ds.xachse || "",
                yAchse: ds.yachse || "",
            });
            plotlyRender(plotDiv, fig.data, fig.layout);

            if (plotZielDiv) {
                const figZiel = buildAbschoepfungZielFigure({
                    termN, x2, xG, pG, einheitX, einheitA,
                    maximum: zeigeMaximum ? markt : null,
                    titel: ds.titelZiel || "",
                    xAchse: ds.xachseZiel || `Teilmarktmenge x<sub>2</sub> in ${einheitX}`,
                    yAchse: ds.yachseZiel || `A(x<sub>2</sub>) in ${einheitA}`,
                });
                plotlyRender(plotZielDiv, figZiel.data, figZiel.layout);
            }
        }

        slider.addEventListener("input", () => {
            x2 = (Number(slider.value) / AB_SCHRITTE) * xG;
            update();
        });
        maxBox?.addEventListener("change", update);
        update();
    });
}

/* ---- Marktgleichgewicht mit linearen Funktionen ---- */
function initMarktgleichgewichtWidgets(root) {
    const zahl = zahlFormat({ minimumFractionDigits: 0, maximumFractionDigits: 2 });
    const f2 = (n) => zahl.format(n).replace("-", "\u2212");
    const steigung = zahlFormat({ minimumFractionDigits: 0, maximumFractionDigits: 4 });

    root.querySelectorAll(".mg-widget").forEach((widget) => {
        if (widget.dataset.bound === "true") return;
        widget.dataset.bound = "true";

        const ds = widget.dataset;
        const q = (sel) => widget.querySelector(sel);
        const regler = {
            ph: q(".mg-ph"), xs: q(".mg-xs"), pm: q(".mg-pm"), m: q(".mg-m"), p: q(".mg-p"),
        };
        const werte = {
            ph: q(".mg-phWert"), xs: q(".mg-xsWert"), pm: q(".mg-pmWert"), m: q(".mg-mWert"), p: q(".mg-pWert"),
        };
        const umsatzBox = q(".mg-umsatz");
        const info = q(".mg-info");
        const plotDiv = q(".mg-plot");
        const mitPreis = ds.preis === "true";
        const zeilePreis = q(".mg-zeilePreis");
        if (!mitPreis && zeilePreis) zeilePreis.hidden = true;
        if (umsatzBox) umsatzBox.checked = ds.umsatz !== "false";

        const xMax = parseNum(ds.xmax) || 50;
        const yMax = parseNum(ds.ymax) || 50;
        const einheitX = ds.einheitX || "ME";
        const einheitP = ds.einheitP || "GE/ME";
        const einheitU = ds.einheitU || "GE";

        // Reglerbereiche relativ zum Diagrammbereich (bei xmax = ymax = 50:
        // Höchstpreis 20–48, Sättigungsmenge 15–48, Steigung 0,1–2 usw.)
        const verhaeltnis = yMax / xMax;
        const bereiche = {
            ph: [0.4 * yMax, 0.96 * yMax, yMax / 50],
            xs: [0.3 * xMax, 0.96 * xMax, xMax / 100],
            pm: [0, 0.6 * yMax, yMax / 50],
            m: [0.1 * verhaeltnis, 2 * verhaeltnis, 0.05 * verhaeltnis],
            p: [0, 0.96 * yMax, yMax / 100],
        };
        Object.entries(bereiche).forEach(([k, [min, max, step]]) => {
            if (!regler[k]) return;
            regler[k].min = String(min);
            regler[k].max = String(max);
            regler[k].step = String(step);
        });

        const startwerte = { ph: ds.ph, xs: ds.xs, pm: ds.pm, m: ds.m, p: ds.startP };
        Object.entries(startwerte).forEach(([k, v]) => {
            const n = parseNum(v);
            if (regler[k] && Number.isFinite(n)) regler[k].value = String(n);
        });

        function update() {
            const pH = Number(regler.ph.value);
            const xS = Number(regler.xs.value);
            const pM = Number(regler.pm.value);
            const m = Number(regler.m.value);
            const P = mitPreis ? Number(regler.p.value) : null;

            werte.ph.textContent = `${f2(pH)} ${einheitP}`;
            werte.xs.textContent = `${f2(xS)} ${einheitX}`;
            werte.pm.textContent = `${f2(pM)} ${einheitP}`;
            werte.m.textContent = steigung.format(m);
            if (werte.p) werte.p.textContent = mitPreis ? `${f2(P)} ${einheitP}` : "";

            const fig = buildMarktgleichgewichtFigure({
                pH, xS, pM, m, P,
                zeigeUmsatz: !!umsatzBox?.checked,
                xMax, yMax, einheitX, einheitP,
                titel: ds.titel || "",
                xAchse: ds.xachse || "",
                yAchse: ds.yachse || "",
            });
            const { markt } = fig;

            const zeilen = [];
            if (markt.xG === null) {
                zeilen.push("Kein Marktgleichgewicht: Der Mindestangebotspreis liegt nicht unter dem Höchstpreis.");
            } else {
                zeilen.push(
                    `Marktgleichgewicht: x<sub>G</sub> = ${f2(markt.xG)} ${einheitX}, p<sub>G</sub> = ${f2(markt.pG)} ${einheitP}`,
                    `Umsatz im Marktgleichgewicht: x<sub>G</sub> · p<sub>G</sub> = ${f2(markt.umsatz)} ${einheitU}`
                );
            }
            if (markt.preis) {
                const { xN, xA, art, menge } = markt.preis;
                zeilen.push(`Beim Preis P: nachgefragt x<sub>N</sub> = ${f2(xN)} ${einheitX}, angeboten x<sub>A</sub> = ${f2(xA)} ${einheitX}`);
                zeilen.push(art === "Gleichgewicht"
                    ? "Kein Überschuss: P ist der Gleichgewichtspreis."
                    : `${art}: ${f2(menge)} ${einheitX}`);
                zeilen.push(`Umsatz beim Preis P: ${f2(markt.preis.xHandel)} · ${f2(markt.preis.P)} = ${f2(markt.preis.umsatz)} ${einheitU}`);
            }
            info.innerHTML = zeilen.map((z) => `<div>${z}</div>`).join("");

            plotlyRender(plotDiv, fig.data, fig.layout);
        }

        Object.values(regler).forEach((r) => r?.addEventListener("input", update));
        umsatzBox?.addEventListener("change", update);
        update();
    });
}

/* ---- Ökonomische Funktionen (Polypol/Monopol, Gewinn als Abstand E − K) ---- */
function initOekonomischeFunktionenWidgets(root) {
    const zahl = zahlFormat({ minimumFractionDigits: 0, maximumFractionDigits: 2 });
    const f2 = (n) => zahl.format(n).replace("-", "\u2212");
    const MENGE_SCHRITTE = 200;

    root.querySelectorAll(".of-widget").forEach((widget) => {
        if (widget.dataset.bound === "true") return;
        widget.dataset.bound = "true";

        const ds = widget.dataset;
        const q = (sel) => widget.querySelector(sel);
        const radios = [...widget.querySelectorAll(".of-marktform input[type=radio]")];
        const gruppen = [...widget.querySelectorAll(".of-gruppe")];
        const sl = {
            preis: q(".of-preis"), kap: q(".of-kap"), ph: q(".of-ph"), sm: q(".of-sm"),
            kf: q(".of-kf"), menge: q(".of-menge"),
        };
        const out = {
            preis: q(".of-preisWert"), kap: q(".of-kapWert"), ph: q(".of-phWert"), sm: q(".of-smWert"),
            kf: q(".of-kfWert"), menge: q(".of-mengeWert"),
            e: q(".of-eWert"), k: q(".of-kWert"), g: q(".of-gWert"),
            es: q(".of-esWert"), ks: q(".of-ksWert"), gs: q(".of-gsWert"),
        };
        const boxGewinnzone = q(".of-zeigeGewinnzone");
        const boxKennzahlen = q(".of-zeigeKennzahlen");
        const boxCournot = q(".of-zeigeCournot");
        const labelCournot = q(".of-labelCournot");
        const info = q(".of-info");
        const plotDiv = q(".of-plot");
        const plotGrenzDiv = q(".of-plotGrenz");
        const mitGrenz = ds.grenz === "true";
        if (mitGrenz) {
            plotGrenzDiv.hidden = false;
            q(".of-grenzWerte").hidden = false;
        }

        const k3 = parseNum(ds.k3) ?? 0.5;
        const k2 = parseNum(ds.k2) ?? -6;
        const k1 = parseNum(ds.k1) ?? 30;
        let marktform = ds.marktform === "monopol" ? "monopol" : "polypol";

        if (ds.umschalten === "false") q(".of-marktform").hidden = true;
        if (ds.fixkosten === "false") q(".of-zeileKf").hidden = true;
        if (boxGewinnzone) boxGewinnzone.checked = ds.gewinnzone === "true";
        if (boxKennzahlen) boxKennzahlen.checked = ds.kennzahlen === "true";
        if (boxCournot) boxCournot.checked = ds.cournot === "true";

        // Startmenge exakt übernehmen, bis der Mengen-Slider bewegt wird
        let menge = parseNum(ds.menge) ?? 6;

        const zeile = (label, wert) => `<div><span>${label}</span><strong>${wert}</strong></div>`;
        const me = (x) => (x === null ? "–" : `${f2(x)} ME`);

        function kennzahlenHtml(kz) {
            const z = [];
            if (marktform === "polypol") {
                z.push(zeile("Marktpreis p", `${f2(kz.preis)} GE/ME`));
                z.push(zeile("maximaler Erlös E<sub>max</sub> (an der Kapazitätsgrenze)", `${f2(kz.eMax)} GE`));
            } else {
                z.push(zeile("Höchstpreis p<sub>H</sub>", `${f2(kz.pH)} GE/ME`));
                z.push(zeile("Sättigungsmenge s<sub>m</sub>", me(kz.sm)));
                z.push(zeile("erlösmaximale Menge x<sub>Emax</sub>", me(kz.xEmax)));
                z.push(zeile("maximaler Erlös E<sub>max</sub>", `${f2(kz.eMax)} GE`));
            }
            z.push(zeile("Wendestelle von K (degressiv → progressiv) x<sub>w</sub>", me(kz.xW)));
            if (kz.xGS === null) {
                z.push(zeile("Gewinnzone", "keine – die Kosten liegen überall über dem Erlös"));
            } else {
                z.push(zeile("Gewinnschwelle x<sub>GS</sub>", me(kz.xGS)));
                z.push(zeile("Gewinngrenze x<sub>GG</sub>",
                    kz.gewinngrenzeAmRand
                        ? `liegt hinter der ${marktform === "monopol" ? "Sättigungsmenge" : "Kapazitätsgrenze"}`
                        : me(kz.xGG)));
            }
            z.push(zeile(`gewinnmaximale Menge x<sub>Gmax</sub>${kz.randmaximum ? " (Randmaximum)" : ""}`, me(kz.xGmax)));
            z.push(zeile(kz.gMax >= 0 ? "maximaler Gewinn G<sub>max</sub>" : "kleinster Verlust (G<sub>max</sub> &lt; 0)",
                `${f2(kz.gMax)} GE`));
            if (marktform === "monopol" && boxCournot?.checked) {
                z.push(zeile("gewinnmaximaler Preis p<sub>max</sub>", `${f2(kz.pH - (kz.pH / kz.sm) * kz.xGmax)} GE/ME`));
            }
            return z.join("");
        }

        function update() {
            radios.forEach((r) => { r.checked = r.value === marktform; });
            gruppen.forEach((g) => { g.hidden = g.dataset.gruppe !== marktform; });
            if (labelCournot) labelCournot.hidden = marktform !== "monopol";

            const params = {
                marktform, k3, k2, k1,
                kf: Number(sl.kf.value),
                preis: Number(sl.preis.value),
                kapazitaet: Number(sl.kap.value),
                pH: Number(sl.ph.value),
                sm: Number(sl.sm.value),
            };
            const werte = berechneOekonomie(params);
            menge = Math.min(Math.max(menge, 0), werte.xEnde);
            sl.menge.value = String(Math.round((menge / werte.xEnde) * MENGE_SCHRITTE));

            out.preis.textContent = `${f2(params.preis)} GE/ME`;
            out.kap.textContent = `${f2(params.kapazitaet)} ME`;
            out.ph.textContent = `${f2(params.pH)} GE/ME`;
            out.sm.textContent = `${f2(params.sm)} ME`;
            out.kf.textContent = `${f2(params.kf)} GE`;
            out.menge.textContent = `${f2(menge)} ME`;
            out.e.textContent = `${f2(werte.E(menge))} GE`;
            out.k.textContent = `${f2(werte.K(menge))} GE`;
            out.g.textContent = `${f2(werte.G(menge))} GE`;
            if (mitGrenz) {
                out.es.textContent = `${f2(werte.Es(menge))} GE/ME`;
                out.ks.textContent = `${f2(werte.Ks(menge))} GE/ME`;
                out.gs.textContent = `${f2(werte.Gs(menge))} GE/ME`;
            }

            const zeigeKennzahlen = !!boxKennzahlen?.checked;
            info.hidden = !zeigeKennzahlen;
            if (zeigeKennzahlen) info.innerHTML = kennzahlenHtml(werte.kennzahlen);

            const fig = buildOekonomieFigure({
                werte,
                menge,
                zeigeKennzahlen,
                zeigeGewinnzone: !!boxGewinnzone?.checked,
                zeigeCournot: !!boxCournot?.checked,
                yMin: parseNum(ds[marktform === "monopol" ? "yminMonopol" : "yminPolypol"]) ?? -150,
                yMax: parseNum(ds[marktform === "monopol" ? "ymaxMonopol" : "ymaxPolypol"]) ?? 500,
                titel: mitGrenz ? "Gesamtgrößen in GE" : "",
            });
            plotlyRender(plotDiv, fig.data, fig.layout);
            if (mitGrenz) {
                const figGrenz = buildGrenzFigure({
                    werte,
                    menge,
                    zeigeKennzahlen,
                    yMin: parseNum(ds[marktform === "monopol" ? "ygrenzMinMonopol" : "ygrenzMinPolypol"]) ?? -40,
                    yMax: parseNum(ds[marktform === "monopol" ? "ygrenzMaxMonopol" : "ygrenzMaxPolypol"]) ?? 100,
                    titel: "Grenzgrößen in GE/ME",
                });
                plotlyRender(plotGrenzDiv, figGrenz.data, figGrenz.layout);
            }
        }

        radios.forEach((r) => r.addEventListener("change", () => {
            if (r.checked) marktform = r.value;
            update();
        }));
        [sl.preis, sl.kap, sl.ph, sl.sm, sl.kf].forEach((s) => s?.addEventListener("input", update));
        sl.menge.addEventListener("input", () => {
            const xEnde = marktform === "monopol" ? Number(sl.sm.value) : Number(sl.kap.value);
            menge = (Number(sl.menge.value) / MENGE_SCHRITTE) * xEnde;
            update();
        });
        boxGewinnzone?.addEventListener("change", update);
        boxKennzahlen?.addEventListener("change", update);
        boxCournot?.addEventListener("change", update);
        update();
    });
}

const VENN_AUFTRAEGE = Object.keys(VENN_EREIGNISSE).filter((key) => key !== "" && key !== "a,ab,b,n");

function vennTypeset(nodes) {
    if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise(nodes).catch(() => { });
}

function vennBeschreibung(key) {
    const eintrag = VENN_EREIGNISSE[key];
    if (!eintrag) return "";
    const formen = eintrag.latex.map((l) => `\\(${l}\\)`).join(" bzw. ");
    return `${formen}<br><span class="venn-text">${eintrag.text}</span>`;
}

function initVennWidgets(root) {
    root.querySelectorAll(".venn-widget").forEach((widget) => {
        if (widget.dataset.bound === "true") return;
        widget.dataset.bound = "true";

        const plotDiv = widget.querySelector(".venn-plot");
        const hoverInfo = widget.querySelector(".venn-hover");
        const auswahlInfo = widget.querySelector(".venn-auswahl");
        const auftragInfo = widget.querySelector(".venn-auftrag-info");
        const resetButton = widget.querySelector(".venn-reset");
        const auftragButton = widget.querySelector(".venn-auftrag");
        if (!plotDiv) return;

        const auswahl = new Set(parseVennRegionen(widget.dataset.markiert));
        let hoverRegion = null;
        let auftrag = null;
        let bereit = false;

        function fillFarben() {
            return VENN_REGIONEN.map((key) => {
                if (key === hoverRegion) return VENN_FARBEN.hover;
                return auswahl.has(key) ? VENN_FARBEN.markiert : VENN_FARBEN.unmarkiert;
            });
        }

        function zeichneFarben() {
            if (!bereit) return;
            window.Plotly.restyle(plotDiv, { fillcolor: fillFarben() }, VENN_REGIONEN.map((_, i) => i));
        }

        function zeigeHover() {
            if (!hoverInfo) return;
            hoverInfo.innerHTML = hoverRegion
                ? `<strong>Teilfläche:</strong> ${vennBeschreibung(hoverRegion)}`
                : "<strong>Teilfläche:</strong> –";
            vennTypeset([hoverInfo]);
        }

        function zeigeAuswahl() {
            const key = vennKey([...auswahl]);
            if (auswahlInfo) {
                auswahlInfo.innerHTML = auswahl.size === 0
                    ? "<strong>Markiert:</strong> noch nichts"
                    : `<strong>Markiert:</strong> ${vennBeschreibung(key)}`;
            }
            if (auftragInfo && auftrag) {
                const geloest = key === auftrag.key;
                auftragInfo.classList.toggle("venn-auftrag-info--geloest", geloest);
                auftragInfo.innerHTML = `Markiere die Fläche zu \\(${auftrag.latex}\\).`
                    + (geloest ? " <strong>Richtig!</strong>" : "");
            }
            vennTypeset([auswahlInfo, auftragInfo].filter(Boolean));
        }

        function neuerAuftrag() {
            const kandidaten = VENN_AUFTRAEGE.filter((key) => key !== auftrag?.key);
            const key = kandidaten[Math.floor(Math.random() * kandidaten.length)];
            const formen = VENN_EREIGNISSE[key].latex;
            auftrag = { key, latex: formen[Math.floor(Math.random() * formen.length)] };
            auswahl.clear();
            if (auftragInfo) auftragInfo.hidden = false;
            zeichneFarben();
            zeigeAuswahl();
        }

        const fig = buildVennFigure({ markiert: [...auswahl], interaktiv: true });
        plotlyRender(plotDiv, fig.data, fig.layout).then(() => {
            bereit = true;
            plotDiv.on("plotly_hover", (event) => {
                const region = vennRegionAusTrace(event?.points?.[0]?.curveNumber);
                if (!region || region === hoverRegion) return;
                hoverRegion = region;
                zeichneFarben();
                zeigeHover();
            });
            plotDiv.on("plotly_unhover", () => {
                hoverRegion = null;
                zeichneFarben();
                zeigeHover();
            });
            plotDiv.on("plotly_click", (event) => {
                const region = vennRegionAusTrace(event?.points?.[0]?.curveNumber);
                if (!region) return;
                if (auswahl.has(region)) auswahl.delete(region);
                else auswahl.add(region);
                zeichneFarben();
                zeigeAuswahl();
            });
        });

        resetButton?.addEventListener("click", () => {
            auswahl.clear();
            auftrag = null;
            if (auftragInfo) auftragInfo.hidden = true;
            zeichneFarben();
            zeigeAuswahl();
        });
        auftragButton?.addEventListener("click", neuerAuftrag);

        zeigeHover();
        zeigeAuswahl();
    });
}

function initHypothesentestWidgets(root) {
    const fmt = (z, stellen = 4) => z.toFixed(stellen).replace(".", ",");

    root.querySelectorAll(".ht-widget").forEach((widget) => {
        if (widget.dataset.bound === "true") return;
        widget.dataset.bound = "true";

        const nSlider = widget.querySelector(".ht-nSlider");
        const kSlider = widget.querySelector(".ht-kSlider");
        const p1Slider = widget.querySelector(".ht-p1Slider");
        const nWert = widget.querySelector(".ht-nWert");
        const kWert = widget.querySelector(".ht-kWert");
        const p1Wert = widget.querySelector(".ht-p1Wert");
        const info = widget.querySelector(".ht-info");
        const plotAlpha = widget.querySelector(".ht-plotAlpha");
        const plotBeta = widget.querySelector(".ht-plotBeta");
        if (!nSlider || !kSlider || !p1Slider || !plotAlpha || !plotBeta) return;

        const p0 = parseFloat(widget.dataset.p0);
        const seite = widget.dataset.seite === "links" ? "links" : "rechts";
        nSlider.min = widget.dataset.nmin;
        nSlider.max = widget.dataset.nmax;
        nSlider.value = widget.dataset.n;
        kSlider.max = widget.dataset.n;
        kSlider.value = widget.dataset.k;
        p1Slider.value = widget.dataset.p1;

        function update() {
            const n = parseInt(nSlider.value, 10);
            kSlider.max = n;
            if (parseInt(kSlider.value, 10) > n) kSlider.value = n;
            const k = parseInt(kSlider.value, 10);
            const p1 = parseFloat(p1Slider.value);

            nWert.textContent = n;
            kWert.textContent = k;
            p1Wert.textContent = fmt(p1, 2);

            const { pmf0, pmf1, alpha, beta } = berechneHypothesentest({ n, p0, p1, k, seite });
            const bereich = sichtbarerBereich([pmf0, pmf1], n, k);
            const ymax = Math.max(...pmf0, ...pmf1);
            const ablehnung = seite === "links" ? `{0, …, ${k}}` : `{${k}, …, ${n}}`;
            const annahmeLeer = seite === "links" ? k >= n : k <= 0;
            const annahme = annahmeLeer ? "{ }" : seite === "links" ? `{${k + 1}, …, ${n}}` : `{0, …, ${k - 1}}`;

            if (info) {
                info.innerHTML = `Ablehnungsbereich: ${ablehnung}<br>`
                    + `<strong>Fehler 1. Art</strong> (H₀ stimmt, p = ${fmt(p0, 2)}, Ergebnis im Ablehnungsbereich): ${fmt(alpha)}<br>`
                    + `<strong>Fehler 2. Art</strong> (p = ${fmt(p1, 2)}, Ergebnis im Annahmebereich ${annahme}): ${fmt(beta)}`;
            }

            const figA = buildHypothesentestFigure({
                pmf: pmf0, k, seite, markiere: "ablehnung", bereich, ymax,
                titel: `Wenn H₀ stimmt (p = ${fmt(p0, 2)}): Fehler 1. Art rot`,
            });
            const figB = buildHypothesentestFigure({
                pmf: pmf1, k, seite, markiere: "annahme", bereich, ymax,
                titel: `Wenn tatsächlich p = ${fmt(p1, 2)}: Fehler 2. Art orange`,
            });
            plotlyRender(plotAlpha, figA.data, figA.layout);
            plotlyRender(plotBeta, figB.data, figB.layout);
        }

        nSlider.addEventListener("input", update);
        kSlider.addEventListener("input", update);
        p1Slider.addEventListener("input", update);
        update();
    });
}

// Baumdiagramm (assets/js/visuals/baumdiagramm.js) in ein Element setzen, optional mit Titel
function zeigeBaum(ziel, baum, titel = "") {
    ziel.replaceChildren();
    if (titel) {
        const kopf = document.createElement("div");
        kopf.className = "baum-titel";
        kopf.textContent = titel;
        ziel.appendChild(kopf);
    }
    const rahmen = document.createElement("div");
    rahmen.className = "baum-rahmen";
    rahmen.appendChild(baum);
    ziel.appendChild(rahmen);
    if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise([ziel]).catch(() => { });
}

export function initSkriptVisuals(root) {
    if (!root) return;

    // Keep table semantics intact and move horizontal scrolling to the wrapper.
    refreshSkriptTables(root);
    initMonoalphabetischeSubstitutionWidgets(root);
    initRouletteWidgets(root);
    initGaussSchritteWidgets(root);
    initTilgungsplanWidgets(root);
    initZinseszinsHerleitungWidgets(root);

    /* ---- Baumdiagramme mit A und B (Include baumdiagramm.html), HTML wie im Training ---- */
    root.querySelectorAll(".baumdiagramm-auto").forEach((div) => {
        zeigeBaum(div, buildAbBaum({
            pa: div.dataset.pa,
            pba: div.dataset.pba,
            pbna: div.dataset.pbna,
            labelA: div.dataset.labelA,
            labelB: div.dataset.labelB,
            mode: div.dataset.mode || "numeric",
            givenSlots: parseSlots(div.dataset.givenSlots),
        }), div.dataset.titel || "");
    });

    /* ---- Bäume beliebiger Form (Include baumdiagramm-allgemein.html) ---- */
    root.querySelectorAll(".baumdiagramm-allgemein-auto").forEach((div) => {
        zeigeBaum(div, buildBaum(parseBaumKurzform(div.dataset.baum)));
    });

    if (!window.Plotly) return;

    initPunktwolkeRegressionWidgets(root);
    initRegressionMinimierungWidgets(root);
    initGesamtabsatzWidgets(root);
    initAbschoepfungWidgets(root);
    initMarktgleichgewichtWidgets(root);
    initOekonomischeFunktionenWidgets(root);
    initVennWidgets(root);
    initHypothesentestWidgets(root);
    initGgzWidgets(root);

    /* ---- Venn-Diagramme (statisch) ---- */
    root.querySelectorAll(".venn-auto").forEach((div) => {
        const figure = buildVennFigure({
            markiert: parseVennRegionen(div.dataset.markiert),
            titel: div.dataset.titel || "",
            labelA: div.dataset.labelA || "A",
            labelB: div.dataset.labelB || "B",
            labelX: div.dataset.labelX || "X",
        });
        plotlyRender(div, figure.data, figure.layout);
    });

    /* ---- Graphen (symbolische Funktionen) ---- */
    root.querySelectorAll(".graph-auto").forEach((div) => {
        if (!window.math) return;
        let funktionen;
        try { funktionen = JSON.parse(div.dataset.funktionen); } catch { return; }
        const punkte = div.dataset.punkte ? JSON.parse(div.dataset.punkte) : null;
        const flaechen = div.dataset.flaechen ? JSON.parse(div.dataset.flaechen) : null;
        const hilfslinien = div.dataset.hilfslinien ? JSON.parse(div.dataset.hilfslinien) : null;
        const steigungsdreiecke = div.dataset.steigungsdreiecke ? JSON.parse(div.dataset.steigungsdreiecke) : null;

        const figure = buildGraphFigure({
            funktionen,
            punkte,
            flaechen,
            hilfslinien,
            steigungsdreiecke,
            titel: div.dataset.titel || "",
            xAchse: div.dataset.xachse || "",
            yAchse: div.dataset.yachse || "",
            xMin: div.dataset.xmin !== "" ? Number(div.dataset.xmin) : -5,
            xMax: div.dataset.xmax !== "" ? Number(div.dataset.xmax) : 20,
            yMin: div.dataset.ymin !== "" ? Number(div.dataset.ymin) : null,
            yMax: div.dataset.ymax !== "" ? Number(div.dataset.ymax) : null,
            xDtick: parseNum(div.dataset.xdtick),
            yDtick: parseNum(div.dataset.ydtick),
        });

        plotlyRender(div, figure.data, figure.layout);
    });

    /* ---- Histogramme (allgemein, frei definierte x/y) ---- */
    root.querySelectorAll(".histogramm-allgemein-auto").forEach((div) => {
        let x, y;
        try { x = JSON.parse(div.dataset.x); y = JSON.parse(div.dataset.y); } catch { return; }
        const titel = div.dataset.titel || "";
        const balkenbreite = div.dataset.balkenbreite !== "" ? Number(div.dataset.balkenbreite) : null;

        const figure = buildHistogrammAllgemeinFigure({ x, y, titel, balkenbreite });
        plotlyRender(div, figure.data, figure.layout);
    });

    /* ---- Histogramme (Einzelwahrscheinlichkeiten) ---- */
    root.querySelectorAll(".histogramm-einzel-auto").forEach((div) => {
        const n = parseNum(div.dataset.n);
        const p = parseNum(div.dataset.p);
        if (n == null || p == null) return;
        const a = parseNum(div.dataset.a);
        const b = parseNum(div.dataset.b);
        const titel = div.dataset.titel || "";

        const figure = buildHistogrammEinzelnFigure({ n, p, a, b, titel });
        plotlyRender(div, figure.data, figure.layout);
    });

    /* ---- Histogramme (Kumuliert) ---- */
    root.querySelectorAll(".histogramm-kumuliert-auto").forEach((div) => {
        const n = parseNum(div.dataset.n);
        const p = parseNum(div.dataset.p);
        if (n == null || p == null) return;
        const a = parseNum(div.dataset.a);
        const b = parseNum(div.dataset.b);
        const titel = div.dataset.titel || "";

        const figure = buildHistogrammKumuliertFigure({ n, p, a, b, titel });
        plotlyRender(div, figure.data, figure.layout);
    });

    /* ---- Verflechtungsdiagramme ---- */
    root.querySelectorAll(".verflechtungsdiagramm-auto").forEach((div) => {
        let rohstoffe, zwischenprodukte, endprodukte, stufe1, stufe2;
        try {
            rohstoffe = JSON.parse(div.dataset.rohstoffe);
            zwischenprodukte = JSON.parse(div.dataset.zwischenprodukte);
            endprodukte = JSON.parse(div.dataset.endprodukte);
            stufe1 = JSON.parse(div.dataset.stufe1);
            stufe2 = JSON.parse(div.dataset.stufe2);
        } catch { return; }

        const figure = buildVerflechtungsdiagrammFigure({
            rohstoffe, zwischenprodukte, endprodukte, stufe1, stufe2,
        });
        plotlyRender(div, figure.data, figure.layout);
    });

    /* ---- Interaktive Histogramm-Widgets ---- */
    root.querySelectorAll(".hb-widget").forEach((row) => {
        const nSlider = row.querySelector(".hb-nSlider");
        if (!nSlider) return;
        const pSlider = row.querySelector(".hb-pSlider");
        const aSlider = row.querySelector(".hb-aSlider");
        const bSlider = row.querySelector(".hb-bSlider");
        const nWert = row.querySelector(".hb-nWert");
        const pWert = row.querySelector(".hb-pWert");
        const aWert = row.querySelector(".hb-aWert");
        const bWert = row.querySelector(".hb-bWert");
        const autoYBox = row.querySelector(".hb-autoY");
        const intervallEl = row.querySelector(".hb-intervallWert");
        const plotEinzeln = row.querySelector(".hb-plotEinzeln");
        const plotKumuliert = row.querySelector(".hb-plotKumuliert");

        function updateSliderRanges() {
            const n = parseInt(nSlider.value);
            aSlider.max = n;
            bSlider.max = n;
            if (parseInt(aSlider.value) > n) aSlider.value = n;
            if (parseInt(bSlider.value) > n) bSlider.value = n;
        }

        function update() {
            const n = parseInt(nSlider.value);
            const p = parseFloat(pSlider.value);
            const a = parseInt(aSlider.value);
            const b = parseInt(bSlider.value);
            const autoY = autoYBox.checked;

            nWert.textContent = n;
            pWert.textContent = p.toFixed(2).replace(".", ",");
            aWert.textContent = a;
            bWert.textContent = b;

            const figE = buildHistogrammEinzelnFigure({
                n, p, a, b, titel: "Einzelwahrscheinlichkeiten", autoY,
            });

            if (intervallEl) {
                const pIntervall = binomialIntervalProbability(n, p, a, b);
                const { zeichen, zahl } = gleichFormel(pIntervall);
                intervallEl.innerHTML = `$ P(${a} \\leq X \\leq ${b}) ${zeichen} ${zahl} $`;
                if (window.MathJax?.typesetPromise) MathJax.typesetPromise([intervallEl]);
            }

            plotlyRender(plotEinzeln, figE.data, figE.layout);

            const figK = buildHistogrammKumuliertFigure({
                n, p, a, b, titel: "Kumulierte Wahrscheinlichkeiten",
            });
            plotlyRender(plotKumuliert, figK.data, figK.layout);
        }

        nSlider.addEventListener("input", () => { updateSliderRanges(); update(); });
        pSlider.addEventListener("input", update);
        aSlider.addEventListener("input", update);
        bSlider.addEventListener("input", update);
        autoYBox.addEventListener("change", update);

        updateSliderRanges();
        update();
    });

    /* ---- Lineare Funktionen Explorer ---- */
    root.querySelectorAll(".lf-widget").forEach((row) => {
        const mSlider = row.querySelector(".lf-mSlider");
        if (!mSlider) return;
        if (!window.math) return;
        const bSlider = row.querySelector(".lf-bSlider");
        const mWert = row.querySelector(".lf-mWert");
        const bWert = row.querySelector(".lf-bWert");
        const eqDisplay = row.querySelector(".lf-eqDisplay");
        const plotDiv = row.querySelector(".lf-plotGraph");
        const tableBody = row.querySelector(".lf-tableBody");

        const fmtDe = (n) => zahlText(n, 1);

        function update() {
            const m = parseFloat(mSlider.value);
            const b = parseFloat(bSlider.value);

            mWert.textContent = fmtDe(m);
            bWert.textContent = fmtDe(b);

            // Equation (LaTeX)
            eqDisplay.innerHTML = geradengleichung(m, b);
            if (window.MathJax?.typesetPromise) MathJax.typesetPromise([eqDisplay]);

            // Graph via buildGraphFigure (matches the legacy graph preview rendering)
            const xMin = -6, xMax = 6, yMin = -8, yMax = 8;
            const term = "(" + m + ")*x+(" + b + ")";
            const figure = buildGraphFigure({
                funktionen: [{ name: "f", term: term }],
                punkte: [{ x: 0, y: b, text: "y-Achsenabschnitt (0 | " + fmtDe(b) + ")" }],
                xMin, xMax, yMin, yMax,
            });

            // Fixed axis scaling with integer ticks
            figure.layout.xaxis.dtick = 1;
            figure.layout.yaxis.dtick = 1;

            // Steigungsdreieck (slope triangle) at x = 1
            const x0 = 1, y0 = m * x0 + b, y1 = m * (x0 + 1) + b;
            const dimColor = themeTextColor() + "80";   // 50 % opacity
            figure.layout.shapes = [];
            if (m !== 0 && y0 >= yMin && y0 <= yMax && y1 >= yMin && y1 <= yMax) {
                // horizontal leg: (x0, y0) → (x0+1, y0)
                figure.layout.shapes.push({
                    type: "line", x0: x0, y0: y0, x1: x0 + 1, y1: y0,
                    line: { color: dimColor, width: 1.5, dash: "dot" },
                });
                // vertical leg: (x0+1, y0) → (x0+1, y1)
                figure.layout.shapes.push({
                    type: "line", x0: x0 + 1, y0: y0, x1: x0 + 1, y1: y1,
                    line: { color: dimColor, width: 1.5, dash: "dot" },
                });
                // annotations: "1" on horizontal, "m" on vertical
                figure.layout.annotations = [
                    {
                        x: x0 + 0.5, y: y0, yshift: m > 0 ? -14 : 14,
                        text: "1", showarrow: false,
                        font: { size: 12, color: dimColor },
                    },
                    {
                        x: x0 + 1, xshift: 14, y: (y0 + y1) / 2,
                        text: fmtDe(m), showarrow: false,
                        font: { size: 12, color: dimColor },
                    },
                ];
            } else {
                figure.layout.annotations = [];
            }

            plotlyRender(plotDiv, figure.data, figure.layout);

            // Value table
            const xs = [-3, -2, -1, 0, 1, 2, 3];
            let html = "";
            for (const x of xs) {
                const y = m * x + b;
                if (x === 0) {
                    html += "<tr><td><strong>" + fmtDe(x) + "</strong></td><td><strong>" + fmtDe(y) + "</strong></td></tr>";
                } else {
                    html += "<tr><td>" + fmtDe(x) + "</td><td>" + fmtDe(y) + "</td></tr>";
                }
            }
            tableBody.innerHTML = html;
        }

        mSlider.addEventListener("input", update);
        bSlider.addEventListener("input", update);
        update();
    });

    /* ---- Baumdiagramme und Vierfeldertafeln (interaktiv) ---- */
    root.querySelectorAll(".bvt-widget").forEach((row) => {
        const paSlider = row.querySelector(".bvt-paSlider");
        if (!paSlider) return;
        const pbaSlider = row.querySelector(".bvt-pbaSlider");
        const pbnaSlider = row.querySelector(".bvt-pbnaSlider");
        const paWert = row.querySelector(".bvt-paWert");
        const pbaWert = row.querySelector(".bvt-pbaWert");
        const pbnaWert = row.querySelector(".bvt-pbnaWert");
        const unabh = row.querySelector(".bvt-unabhaengigkeit");
        const plotBaum = row.querySelector(".bvt-plotBaum");
        const plotInvers = row.querySelector(".bvt-plotInvers");

        // Vierfeldertafel cells
        const c = (cls) => row.querySelector(`.bvt-${cls}`);

        function fmtDe(v, d) { return v.toFixed(d).replace(".", ","); }

        function update() {
            const pa = parseFloat(paSlider.value);
            const pba = parseFloat(pbaSlider.value);
            const pbna = parseFloat(pbnaSlider.value);

            paWert.textContent = fmtDe(pa, 2);
            pbaWert.textContent = fmtDe(pba, 2);
            pbnaWert.textContent = fmtDe(pbna, 2);

            // Baumdiagramm und inverses Baumdiagramm
            const pb = pa * pba + (1 - pa) * pbna;
            const pab = pb > 0 ? (pa * pba) / pb : 0;
            const panb = (1 - pb) > 0 ? (pa * (1 - pba)) / (1 - pb) : 0;
            zeigeBaum(plotBaum, buildAbBaum({ pa, pba, pbna }), "Baumdiagramm");
            zeigeBaum(plotInvers, buildAbBaum({ pa: pb, pba: pab, pbna: panb, labelA: "B", labelB: "A" }), "Inverses Baumdiagramm");

            // Vierfeldertafel
            const a_b = pa * pba;
            const a_nb = pa * (1 - pba);
            const na_b = (1 - pa) * pbna;
            const na_nb = (1 - pa) * (1 - pbna);

            // Alle Werte haben höchstens vier Nachkommastellen; ungerundet gehen Zeilen- und Spaltensummen auf.
            c("ab").textContent = zahlText(a_b, 4);
            c("anb").textContent = zahlText(a_nb, 4);
            c("nab").textContent = zahlText(na_b, 4);
            c("nanb").textContent = zahlText(na_nb, 4);
            c("asum").textContent = zahlText(a_b + a_nb, 4);
            c("nasum").textContent = zahlText(na_b + na_nb, 4);
            c("sumb").textContent = zahlText(a_b + na_b, 4);
            c("sumnb").textContent = zahlText(a_nb + na_nb, 4);
            c("sumsum").textContent = "1";

            // Unabhängigkeit
            unabh.textContent = Math.abs(pba - pbna) < 1e-6 ? "unabhängig." : "abhängig.";
        }

        paSlider.addEventListener("input", update);
        pbaSlider.addEventListener("input", update);
        pbnaSlider.addEventListener("input", update);
        update();
    });

    /* ---- h-Methode der Ableitung ---- */
    root.querySelectorAll(".qhm-widget").forEach((row) => {
        const x0Slider = row.querySelector(".qhm-x0Slider");
        if (!x0Slider) return;
        const hSlider = row.querySelector(".qhm-hSlider");
        const x0Wert = row.querySelector(".qhm-x0Wert");
        const hWert = row.querySelector(".qhm-hWert");
        const punktDisplay = row.querySelector(".qhm-punktDisplay");
        const formulaDisplay = row.querySelector(".qhm-formulaDisplay");
        const info = row.querySelector(".qhm-info");
        const plotDiv = row.querySelector(".qhm-plotGraph");
        const controls = row.querySelector(".widget-controls");
        const eps = 1e-9;

        const fmtDe = (n) => zahlText(n);
        const fmtTex = (n) => zahlFormel(n);

        function update() {
            const x0 = parseFloat(x0Slider.value);
            const h = parseFloat(hSlider.value);
            const y0 = x0 * x0;
            const x1 = x0 + h;
            const y1 = x1 * x1;
            const tangentSteigung = 2 * x0;

            x0Wert.textContent = fmtDe(x0);
            hWert.textContent = fmtDe(h);

            punktDisplay.innerHTML = Math.abs(h) > eps
                ? `$P(${fmtTex(x0)}\\mid ${fmtTex(y0)}), \\quad Q(${fmtTex(x1)}\\mid ${fmtTex(y1)})$`
                : `$P(${fmtTex(x0)}\\mid ${fmtTex(y0)})$`;

            if (Math.abs(h) > eps) {
                const sekantenSteigung = 2 * x0 + h;
                const sign = h >= 0 ? "+" : "-";
                formulaDisplay.innerHTML = `$$\\begin{aligned}
m_h & = \\frac{f(x_0+h)-f(x_0)}{h} = \\frac{(x_0+h)^2-x_0^2}{h} = 2x_0+h \\\\
m_h & = 2\\cdot ${x0 < 0 ? `(${fmtTex(x0)})` : fmtTex(x0)} ${sign} ${fmtTex(Math.abs(h))} = ${fmtTex(sekantenSteigung)} \\\\
f'(x_0) & = \\lim_{h \\to 0} m_h = 2x_0 = ${fmtTex(tangentSteigung)}
\\end{aligned}$$`;
                info.innerHTML = "Je näher $h$ an $0$ liegt, desto näher rückt die Sekante an die Tangente.";
            } else {
                formulaDisplay.innerHTML = `$$\\begin{aligned}
m_h & = \\frac{f(x_0+h)-f(x_0)}{h} = \\frac{(x_0+h)^2-x_0^2}{h} = 2x_0+h \\\\
m_h & \\text{ ist für } h=0 \\text{ nicht definiert} \\\\
f'(x_0) & = \\lim_{h \\to 0} m_h = 2x_0 = ${fmtTex(tangentSteigung)}
\\end{aligned}$$`;
                info.innerHTML = "Für die Ableitung braucht man nicht $h=0$, sondern den Grenzwert für $h \\to 0$.";
            }

            if (window.MathJax?.typesetPromise) {
                window.MathJax.typesetPromise([controls]);
            }

            const figure = buildHMethodeAbleitungFigure({ x0, h });
            plotlyRender(plotDiv, figure.data, figure.layout);
        }

        x0Slider.addEventListener("input", update);
        hSlider.addEventListener("input", update);
        update();
    });

    /* ---- Baumdiagramm Binomial / Bernoulli-Formel (interaktiv) ---- */
    root.querySelectorAll(".bb-widget").forEach((row) => {
        const nSlider = row.querySelector(".bb-nSlider");
        if (!nSlider) return;
        const pSlider = row.querySelector(".bb-pSlider");
        const kSlider = row.querySelector(".bb-kSlider");
        const nWert = row.querySelector(".bb-nWert");
        const pWert = row.querySelector(".bb-pWert");
        const kWert = row.querySelector(".bb-kWert");
        const anzahlPfade = row.querySelector(".bb-anzahlPfade");
        const pfadwkeit = row.querySelector(".bb-pfadwkeit");
        const bernoulli = row.querySelector(".bb-bernoulli");
        const plotBaum = row.querySelector(".bb-plotBaum");

        function binom(n, k) {
            if (k < 0 || k > n) return 0;
            let res = 1;
            for (let i = 1; i <= k; i++) res = (res * (n - i + 1)) / i;
            return res;
        }

        function update() {
            const n = parseInt(nSlider.value, 10);
            const p = parseFloat(pSlider.value);
            kSlider.max = n;
            let k = parseInt(kSlider.value, 10);
            if (k > n) { k = n; kSlider.value = n; }

            nWert.textContent = n;
            pWert.textContent = zahlText(p);
            kWert.textContent = k;

            const anz = binom(n, k);
            const pw = Math.pow(p, k) * Math.pow(1 - p, n - k);
            const bern = anz * pw;

            anzahlPfade.textContent = `$ \\binom{n}{k} = ${zahlFormel(anz)} $`;
            const pfad = gleichFormel(pw);
            const ergebnis = gleichFormel(bern);
            pfadwkeit.textContent = `$ p^{${k}} \\cdot (1-p)^{${n - k}} ${pfad.zeichen} ${pfad.zahl} $`;
            bernoulli.textContent = `\\begin{align*} P(X=k) &= \\binom{n}{k} \\cdot p^k \\cdot (1-p)^{n-k} \\\\ &${pfad.zeichen} ${zahlFormel(anz)}\\cdot ${pfad.zahl} \\\\ &${ergebnis.zeichen} ${ergebnis.zahl}\\end{align*}`;

            if (window.MathJax?.typesetPromise) {
                MathJax.typesetPromise([anzahlPfade, pfadwkeit, bernoulli]);
            }

            const figure = buildBaumdiagrammBinomialFigure({ n, p, k });
            plotlyRender(plotBaum, figure.data, figure.layout);
        }

        nSlider.addEventListener("input", update);
        pSlider.addEventListener("input", update);
        kSlider.addEventListener("input", update);
        update();
    });

    /* ---- Quadratische Funktionen (Normalform oder Scheitelpunktform) ---- */
    root.querySelectorAll(".qf-widget").forEach((row) => {
        const aSlider = row.querySelector(".qf-aSlider");
        if (!aSlider) return;
        const spf = row.dataset.form === "spf";
        const normalparabel = row.dataset.normalparabel === "true";
        const bSlider = row.querySelector(".qf-bSlider");
        const cSlider = row.querySelector(".qf-cSlider");
        const aWert = row.querySelector(".qf-aWert");
        const bWert = row.querySelector(".qf-bWert");
        const cWert = row.querySelector(".qf-cWert");
        const eqDisplay = row.querySelector(".qf-eqDisplay");
        const info = row.querySelector(".qf-info");
        const plotDiv = row.querySelector(".qf-plotGraph");
        const tableBody = row.querySelector(".qf-tableBody");

        const fmtDe = (n) => zahlText(n);
        const fmtTex = (n) => zahlFormel(n);
        function summand(wert, variable) {
            if (wert === 0) return "";
            const sign = wert > 0 ? " + " : " - ";
            const betrag = Math.abs(wert);
            return sign + (variable && betrag === 1 ? "" : fmtTex(betrag)) + variable;
        }

        function vorfaktor(a) {
            if (a === 1) return "";
            if (a === -1) return "-";
            return fmtTex(a);
        }

        function buildEquation(a, p2, p3) {
            if (spf) {
                if (a === 0) return "$ f(x) = " + fmtTex(p3) + " $";
                const klammer = p2 === 0 ? "x^2" : "(x" + summand(-p2, "") + ")^2";
                return "$ f(x) = " + vorfaktor(a) + klammer + summand(p3, "") + " $";
            }
            let term = a === 0 ? "" : vorfaktor(a) + "x^2";
            term += summand(p2, "x") + summand(p3, "");
            term = term.replace(/^ \+ /, "").replace(/^ - /, "-");
            return "$ f(x) = " + (term || "0") + " $";
        }

        function update() {
            const a = parseFloat(aSlider.value);
            const p2 = parseFloat(bSlider.value);
            const p3 = parseFloat(cSlider.value);
            const b = spf ? -2 * a * p2 : p2;
            const c = spf ? a * p2 * p2 + p3 : p3;

            aWert.textContent = fmtDe(a);
            bWert.textContent = fmtDe(p2);
            cWert.textContent = fmtDe(p3);

            eqDisplay.innerHTML = buildEquation(a, p2, p3);
            if (a === 0) {
                info.textContent = "Für a = 0 fällt x² weg: Die Funktion ist nicht quadratisch, ihr Graph ist eine Gerade.";
            } else {
                const sx = -b / (2 * a);
                const sy = a * sx * sx + b * sx + c;
                info.innerHTML = "Scheitelpunkt $ S(" + fmtTex(sx) + " \\mid " + fmtTex(sy) + ") $, Parabel nach "
                    + (a > 0 ? "oben" : "unten") + " geöffnet";
            }
            if (window.MathJax?.typesetPromise) MathJax.typesetPromise([eqDisplay, info]);

            // Graph
            const figure = buildQuadratischeFunktionenFigure({ a, b, c, normalparabel });
            plotlyRender(plotDiv, figure.data, figure.layout);

            // Wertetabelle
            const xs = [-3, -2, -1, 0, 1, 2, 3];
            let html = "";
            for (const x of xs) {
                const y = a * x * x + b * x + c;
                html += "<tr><td>" + fmtDe(x) + "</td><td>" + fmtDe(y) + "</td></tr>";
            }
            tableBody.innerHTML = html;
        }

        aSlider.addEventListener("input", update);
        bSlider.addEventListener("input", update);
        cSlider.addEventListener("input", update);
        update();
    });
}
