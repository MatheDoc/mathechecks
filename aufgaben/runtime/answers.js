import { dezimalkommaInFormeln } from "../../assets/js/utils/zahlformat.js?v=20261223-komma";
export function escapeHtml(text) {
    return String(text)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function escapeHtmlAttribute(text) {
    return String(text)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

export function parseMcOptions(raw) {
    return String(raw)
        .split(/(?<!\\)~/)
        .map((option) => option.trim())
        .filter((option) => option.length > 0)
        .map((option) => {
            const correct = option.startsWith("=");
            return {
                correct,
                label: correct ? option.slice(1).trim() : option,
            };
        });
}

function unescapeMoodleText(value) {
    return String(value)
        .replaceAll("\\~", "~")
        .replaceAll("\\=", "=")
        .replaceAll("\\#", "#")
        .replaceAll("\\:", ":")
        .trim();
}

function parseNumber(raw) {
    const normalized = String(raw ?? "")
        .trim()
        .replaceAll(" ", "")
        .replaceAll(",", ".");

    if (normalized.length === 0) {
        return Number.NaN;
    }

    return Number.parseFloat(normalized);
}

// Nutzereingabe: Einheiten-/Wortanhang ("5 ME", "12 %", Sprach-Rauschen) tolerieren,
// aber weitere Ziffern oder Rechenzeichen nach der Zahl ("3-4", "5.3.2") nicht als Zahl werten.
// Ein einzelner Bruch ("3/10", "0,27/0,41") zählt mit seinem Wert (parseBruch).
const USER_NUMBER_PATTERN = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i;
const USER_NUMBER_INVALID_SUFFIX = /[\d/*+\-^:]/;
const PROZENT_EINGABE = /\d[.,]?\s*(?:%|prozent)/i;

const BRUCH_EINGABE = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\/(\d+(?:\.\d*)?|\.\d+)(.*)$/;
// „1 1/2“ würde ohne Leerzeichen zu 11/2: nicht als Bruch werten („1 000/3“ bleibt eine Tausendergruppe)
const GEMISCHTE_ZAHL = /\d\s+\d{1,2}\s*\//;

// Wert eines einzelnen Bruchs, sonst null. Auch für das Warm-Up. Ein Prozentzeichen dahinter ist mehrdeutig und zählt nicht.
export function parseBruch(raw) {
    const text = String(raw ?? "").trim().replace(/[−–—]/g, "-").replace(/\u2044/g, "/");
    if (GEMISCHTE_ZAHL.test(text)) {
        return null;
    }

    const match = text.replace(/\s+/g, "").replaceAll(",", ".").match(BRUCH_EINGABE);
    if (!match || USER_NUMBER_INVALID_SUFFIX.test(match[3]) || /%|prozent/i.test(match[3])) {
        return null;
    }

    const nenner = Number(match[2]);
    return nenner === 0 ? null : Number(match[1]) / nenner;
}

function parseUserNumber(raw) {
    const bruch = parseBruch(raw);
    if (bruch !== null) {
        return bruch;
    }

    const normalized = String(raw ?? "")
        .trim()
        .replace(/[−–—]/g, "-")
        .replaceAll(" ", "")
        .replaceAll(",", ".");

    if (normalized.length === 0) {
        return Number.NaN;
    }

    const match = normalized.match(USER_NUMBER_PATTERN);
    if (!match) {
        return Number.NaN;
    }

    const suffix = normalized.slice(match[0].length);
    if (USER_NUMBER_INVALID_SUFFIX.test(suffix)) {
        return Number.NaN;
    }

    return Number.parseFloat(match[0]);
}

function normalizeInfinityInput(raw) {
    const normalized = String(raw ?? "")
        .trim()
        .replace(/[−–—]/g, "-")
        .replace(/\s+/g, "")
        .toLowerCase();

    if (!normalized) {
        return null;
    }

    if (["∞", "+∞", "inf", "+inf", "infty", "+infty", "infinity", "+infinity", "oo", "+oo", "\\infty", "+\\infty"].includes(normalized)) {
        return "POS_INF";
    }

    if (["-∞", "-inf", "-infty", "-infinity", "-oo", "-\\infty"].includes(normalized)) {
        return "NEG_INF";
    }

    return null;
}

function parseIntervalBoundRaw(raw) {
    const trimmed = String(raw ?? "").trim();
    const upper = trimmed.toUpperCase();

    if (upper === "=NONE" || upper === "NONE") {
        return { expectedNone: true };
    }

    if (upper === "=NEG_INF" || upper === "NEG_INF") {
        return { expectedInfinity: "NEG_INF" };
    }

    if (upper === "=POS_INF" || upper === "POS_INF") {
        return { expectedInfinity: "POS_INF" };
    }

    const numericalMatch = trimmed.match(/=([^:}#]+):([^:}#]+)/);
    if (numericalMatch) {
        return { value: numericalMatch[1].trim(), tolerance: numericalMatch[2].trim() };
    }

    return { raw: trimmed };
}

function getPlaceholderSpecs(answerText) {
    const specs = [];
    replaceAnswerPlaceholders(answerText, (kind, raw) => {
        specs.push({ kind, raw });
        return "";
    });
    return specs;
}

function evaluateNumerical(raw, userValue) {
    const numericalMatch = String(raw).match(/=([^:}#]+):([^:}#]+)/);
    if (!numericalMatch) {
        return { isCorrect: false, isComplete: false, expected: null };
    }

    const expected = parseNumber(numericalMatch[1]);
    const tolerance = Math.abs(parseNumber(numericalMatch[2]));
    const entered = parseUserNumber(userValue);

    if (Number.isNaN(entered)) {
        return {
            isCorrect: false,
            isComplete: String(userValue ?? "").trim().length > 0,
            expected,
        };
    }

    if (Number.isNaN(expected) || Number.isNaN(tolerance)) {
        return { isCorrect: false, isComplete: false, expected: null };
    }

    const passt = (wert) => Math.abs(wert - expected) <= tolerance + 1e-12;
    // Wahrscheinlichkeiten und Anteile auch in Prozent: „12,34 %“ zählt wie 0,1234.
    const alsAnteil = expected >= 0 && expected <= 1 && PROZENT_EINGABE.test(String(userValue));

    return {
        isCorrect: passt(entered) || (alsAnteil && passt(entered / 100)),
        isComplete: true,
        expected,
    };
}

function evaluateNumericalOpt(raw, userValue, noneChecked) {
    const rawTrimmed = String(raw).trim();
    const isNoneExpected = rawTrimmed.toUpperCase() === "=NONE" || rawTrimmed.toUpperCase() === "NONE";

    if (isNoneExpected) {
        return {
            isCorrect: Boolean(noneChecked),
            isComplete: Boolean(noneChecked) || String(userValue ?? "").trim().length > 0,
            expected: null,
            expectedNone: true,
        };
    }

    if (noneChecked) {
        return { isCorrect: false, isComplete: true, expected: null, expectedNone: false };
    }

    return evaluateNumerical(raw, userValue);
}

function evaluateIntervalBound(raw, userValue, noneChecked) {
    const spec = parseIntervalBoundRaw(raw);

    if (spec.expectedNone) {
        return {
            isCorrect: Boolean(noneChecked),
            isComplete: Boolean(noneChecked) || String(userValue ?? "").trim().length > 0,
            expectedNone: true,
        };
    }

    if (noneChecked) {
        return { isCorrect: false, isComplete: true, expected: null, expectedNone: false };
    }

    if (spec.expectedInfinity) {
        return {
            isCorrect: normalizeInfinityInput(userValue) === spec.expectedInfinity,
            isComplete: String(userValue ?? "").trim().length > 0,
            expectedInfinity: spec.expectedInfinity,
        };
    }

    if (spec.value != null && spec.tolerance != null) {
        return evaluateNumerical(raw, userValue);
    }

    return { isCorrect: false, isComplete: false, expected: null };
}

function evaluateAnalysisBound(raw, userValue) {
    const spec = parseIntervalBoundRaw(raw);

    if (spec.expectedInfinity) {
        return {
            isCorrect: normalizeInfinityInput(userValue) === spec.expectedInfinity,
            isComplete: String(userValue ?? "").trim().length > 0,
            expectedInfinity: spec.expectedInfinity,
        };
    }

    if (spec.value != null && spec.tolerance != null) {
        return evaluateNumerical(raw, userValue);
    }

    return {
        isCorrect: false,
        isComplete: String(userValue ?? "").trim().length > 0,
        expected: null,
    };
}

function evaluateMc(raw, userValue) {
    const selected = String(userValue ?? "").trim();
    if (!selected) {
        return { isCorrect: false, isComplete: false };
    }

    const correct = parseMcOptions(raw).find((option) => option.correct);
    if (!correct) {
        return { isCorrect: false, isComplete: false };
    }

    return {
        isCorrect: selected === unescapeMoodleText(correct.label),
        isComplete: true,
    };
}

export function replaceAnswerPlaceholders(answerText, renderPlaceholder) {
    const source = String(answerText ?? "");
    const result = [];
    let index = 0;
    let placeholderIndex = 0;

    while (index < source.length) {
        const start = source.indexOf("{", index);
        if (start === -1) {
            result.push(source.slice(index));
            break;
        }

        result.push(source.slice(index, start));

        const maybePlaceholder = source.slice(start);
        const match = maybePlaceholder.match(/^\{(\d+):(ANALYSIS_BOUND|INTERVAL_BOUND|NUMERICAL_OPT|NUMERICAL|MC):/);
        if (!match) {
            result.push("{");
            index = start + 1;
            continue;
        }

        let braceLevel = 1;
        let end = start + 1;
        while (end < source.length && braceLevel > 0) {
            if (source[end] === "{") braceLevel += 1;
            if (source[end] === "}") braceLevel -= 1;
            end += 1;
        }

        if (braceLevel !== 0) {
            result.push(source.slice(start));
            break;
        }

        const kind = match[2];
        const prefix = `{${match[1]}:${kind}:`;
        const fullMatch = source.slice(start, end);
        const raw = fullMatch.slice(prefix.length, -1);

        result.push(renderPlaceholder(kind, raw, { placeholderIndex }));
        placeholderIndex += 1;
        index = end;
    }

    return result.join("");
}

export function answerToPreview(answerText) {
    return replaceAnswerPlaceholders(answerText, (kind, raw, meta) => {
        if (kind === "ANALYSIS_BOUND") {
            return `<textarea class="answer-input" data-answer-part="${meta.placeholderIndex}" rows="1" placeholder="Antwort"></textarea>`;
        }

        if (kind === "NUMERICAL_OPT") {
            return `<span class="answer-numopt-group" data-answer-part="${meta.placeholderIndex}" data-kind="NUMERICAL_OPT" data-raw="${escapeHtmlAttribute(raw)}"><textarea class="answer-numopt-input" rows="1" placeholder="Antwort"></textarea><label class="answer-numopt-label"><input type="checkbox" class="answer-numopt-none" />existiert nicht</label></span>`;
        }

        if (kind === "INTERVAL_BOUND") {
            return `<span class="answer-numopt-group" data-answer-part="${meta.placeholderIndex}" data-kind="INTERVAL_BOUND" data-raw="${escapeHtmlAttribute(raw)}"><textarea class="answer-numopt-input" rows="1" placeholder="Antwort"></textarea><label class="answer-numopt-label"><input type="checkbox" class="answer-numopt-none" />existiert nicht</label></span>`;
        }

        if (kind === "NUMERICAL") {
            return `<textarea class="answer-input" data-answer-part="${meta.placeholderIndex}" rows="1" placeholder="Antwort"></textarea>`;
        }

        const options = parseMcOptions(raw)
            .map((option) => {
                const latexLabel = unescapeMoodleText(option.label);
                const encodedLatex = encodeURIComponent(dezimalkommaInFormeln(latexLabel));
                return `<option value="${escapeHtmlAttribute(latexLabel)}" data-latex="${escapeHtmlAttribute(encodedLatex)}">${escapeHtml(latexLabel)}</option>`;
            })
            .join("");

        return `<select class="answer-select" data-answer-part="${meta.placeholderIndex}"><option selected value="">Antwort</option>${options}</select>`;
    });
}

export function answerToSolution(answerText) {
    return replaceAnswerPlaceholders(answerText, (kind, raw) => {
        if (kind === "ANALYSIS_BOUND") {
            const spec = parseIntervalBoundRaw(raw);
            if (spec.expectedInfinity === "NEG_INF") {
                return '<span class="solution-badge">-∞</span>';
            }
            if (spec.expectedInfinity === "POS_INF") {
                return '<span class="solution-badge">∞</span>';
            }
            if (spec.value != null && spec.tolerance != null) {
                const value = escapeHtml(spec.value);
                const tolerance = escapeHtml(spec.tolerance);
                return `<span class="solution-badge">${value} (±${tolerance})</span>`;
            }
            return '<span class="solution-badge">ANALYSIS_BOUND</span>';
        }

        if (kind === "NUMERICAL_OPT") {
            const rawUpper = String(raw).trim().toUpperCase();
            if (rawUpper === "=NONE" || rawUpper === "NONE") {
                return '<span class="solution-badge">existiert nicht</span>';
            }
            const numericalMatch = String(raw).match(/=([^:}]+):([^:}]+)/);
            if (!numericalMatch) {
                return '<span class="solution-badge">NUMERICAL_OPT</span>';
            }
            const value = escapeHtml(numericalMatch[1]);
            const tolerance = escapeHtml(numericalMatch[2]);
            return `<span class="solution-badge">${value} (±${tolerance})</span>`;
        }

        if (kind === "INTERVAL_BOUND") {
            const spec = parseIntervalBoundRaw(raw);
            if (spec.expectedNone) {
                return '<span class="solution-badge">existiert nicht</span>';
            }
            if (spec.expectedInfinity === "NEG_INF") {
                return '<span class="solution-badge">-∞</span>';
            }
            if (spec.expectedInfinity === "POS_INF") {
                return '<span class="solution-badge">∞</span>';
            }
            if (spec.value != null && spec.tolerance != null) {
                const value = escapeHtml(spec.value);
                const tolerance = escapeHtml(spec.tolerance);
                return `<span class="solution-badge">${value} (±${tolerance})</span>`;
            }
            return '<span class="solution-badge">INTERVAL_BOUND</span>';
        }

        if (kind === "NUMERICAL") {
            const numericalMatch = String(raw).match(/=([^:}]+):([^:}]+)/);
            if (!numericalMatch) {
                return '<span class="solution-badge">NUMERICAL</span>';
            }
            const value = escapeHtml(numericalMatch[1]);
            const tolerance = escapeHtml(numericalMatch[2]);
            return `<span class="solution-badge">${value} (±${tolerance})</span>`;
        }

        const correct = parseMcOptions(raw).find((option) => option.correct);
        if (!correct) {
            return '<span class="solution-badge">MC</span>';
        }
        return `<span class="solution-badge">${escapeHtml(dezimalkommaInFormeln(unescapeMoodleText(correct.label)))}</span>`;
    }).replaceAll('</span><span class="solution-badge">', '</span>, <span class="solution-badge">')
        .replaceAll('</span></span><span class="matrix-zeile">', '</span></span>; <span class="matrix-zeile">');
}

// Richtiger Wert je Eingabe, zum Eintragen an Ort und Stelle („Lösung zeigen“).
// text: Wert wie im Feld einzutragen; none: „existiert nicht“ ankreuzen.
export function answerPartSolutions(answerText) {
    return getPlaceholderSpecs(answerText).map(({ kind, raw }) => {
        if (kind === "MC") {
            const correct = parseMcOptions(raw).find((option) => option.correct);
            return { kind, text: correct ? unescapeMoodleText(correct.label) : "", none: false };
        }
        const spec = parseIntervalBoundRaw(raw);
        if (spec.expectedNone) return { kind, text: "", none: true };
        if (spec.expectedInfinity === "NEG_INF") return { kind, text: "-∞", none: false };
        if (spec.expectedInfinity === "POS_INF") return { kind, text: "∞", none: false };
        return { kind, text: spec.value ?? "", none: false };
    });
}

// „existiert nicht“-Häkchen eines Felds. In einer Eingabegruppe (Punkt, Intervall; eingabe_gruppe im
// Generator) teilen sich alle Felder ein Häkchen rechts neben der Gruppe (task-render.js, verbindeEingabeGruppe).
export function noneCheckboxOf(control) {
    return control?._gruppenNone || control?.querySelector?.(".answer-numopt-none") || null;
}

export function evaluateAnswerFields(answerText, answerPreviewNode) {
    const specs = getPlaceholderSpecs(answerText);
    const controls = Array.from(
        answerPreviewNode?.querySelectorAll("[data-answer-part]") || []
    );

    const parts = specs.map((spec, index) => {
        const control = controls[index] || null;

        if (spec.kind === "NUMERICAL_OPT") {
            const inputField = control?.querySelector?.(".answer-numopt-input");
            const noneCheckbox = noneCheckboxOf(control);
            const value = inputField ? inputField.value : "";
            const noneChecked = noneCheckbox ? noneCheckbox.checked : false;
            const result = evaluateNumericalOpt(spec.raw, value, noneChecked);
            return {
                kind: spec.kind,
                control,
                isCorrect: result.isCorrect,
                isComplete: result.isComplete,
            };
        }

        if (spec.kind === "INTERVAL_BOUND") {
            const inputField = control?.querySelector?.(".answer-numopt-input");
            const noneCheckbox = noneCheckboxOf(control);
            const value = inputField ? inputField.value : "";
            const noneChecked = noneCheckbox ? noneCheckbox.checked : false;
            const result = evaluateIntervalBound(spec.raw, value, noneChecked);
            return {
                kind: spec.kind,
                control,
                isCorrect: result.isCorrect,
                isComplete: result.isComplete,
            };
        }

        const value = control ? control.value : "";

        if (spec.kind === "ANALYSIS_BOUND") {
            const result = evaluateAnalysisBound(spec.raw, value);
            return {
                kind: spec.kind,
                control,
                isCorrect: result.isCorrect,
                isComplete: result.isComplete,
            };
        }

        if (spec.kind === "NUMERICAL") {
            const result = evaluateNumerical(spec.raw, value);
            return {
                kind: spec.kind,
                control,
                isCorrect: result.isCorrect,
                isComplete: result.isComplete,
            };
        }

        const result = evaluateMc(spec.raw, value);
        return {
            kind: spec.kind,
            control,
            isCorrect: result.isCorrect,
            isComplete: result.isComplete,
        };
    });

    const expectedCount = specs.length;
    const answeredCount = parts.filter((part) => part.isComplete).length;
    const isComplete = expectedCount > 0 ? answeredCount === expectedCount : true;
    const isCorrect = expectedCount > 0 ? isComplete && parts.every((part) => part.isCorrect) : false;

    return {
        isCorrect,
        isComplete,
        expectedCount,
        answeredCount,
        parts,
    };
}

// Antwort als Matrix (matrix_eingabe im Generator): Beschreibung für Texte ohne Darstellung (KI-Hilfe),
// z. B. „Matrix A \cdot B (3×2), Einträge zeilenweise“; sonst "".
export function matrixHinweis(answerText) {
    const source = String(answerText ?? "");
    if (!source.includes('class="matrix-eingabe"')) return "";
    const zeilen = source.split('class="matrix-zeile"').slice(1);
    const spalten = (zeilen[0]?.match(/\{\d+:[A-Z_]+:/g) || []).length;
    const name = source.match(/\\\(\s*([\s\S]*?)\s*=\s*\\\)\s*<span class="matrix-eingabe">/)?.[1] || "";
    return `Matrix ${name} (${zeilen.length}×${spalten}), Einträge zeilenweise`.replace("  ", " ");
}
