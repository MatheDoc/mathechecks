import { answerPartSolutions, answerToPreview, evaluateAnswerFields, noneCheckboxOf } from "./answers.js?v=20261216-gruppe";
import { renderVisual } from "./task-visuals.js?v=20261215-zahlformat";
import { stopActiveSpeechInput } from "../../assets/js/modules/ui/speech-input.js?v=20261212-spalten";
import { gruppiereZahltext } from "../../assets/js/utils/zahlformat.js";

const TASK_UI_STATE_PREFIX = "task-ui-state-v1::";
const TAB_SCOPE_SESSION_KEY = "mathechecks.tabScope.v1";
const TASK_CHECK_REQUEST_EVENT = "task:check-request";

function getTabScopeId() {
    try {
        let scope = window.sessionStorage.getItem(TAB_SCOPE_SESSION_KEY);
        if (!scope) {
            const randomPart = Math.random().toString(36).slice(2, 10);
            scope = `tab-${Date.now().toString(36)}-${randomPart}`;
            window.sessionStorage.setItem(TAB_SCOPE_SESSION_KEY, scope);
        }
        return scope;
    } catch {
        return "tab-fallback";
    }
}

function getTaskUiStorageKey(stateKey) {
    return `${TASK_UI_STATE_PREFIX}${getTabScopeId()}::${stateKey}`;
}

function loadTaskUiState(stateKey) {
    if (!stateKey || typeof stateKey !== "string") return null;
    try {
        const raw = window.localStorage.getItem(getTaskUiStorageKey(stateKey));
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return null;
        return parsed;
    } catch {
        return null;
    }
}

function saveTaskUiState(stateKey, state) {
    if (!stateKey || typeof stateKey !== "string") return;
    try {
        window.localStorage.setItem(getTaskUiStorageKey(stateKey), JSON.stringify(state));
    } catch {
        // Ignore quota/storage errors to keep task interaction usable.
    }
}

function attachTaskCheckShortcuts(root, onCheck) {
    if (!root || typeof onCheck !== "function") return;

    root.addEventListener(TASK_CHECK_REQUEST_EVENT, (event) => {
        event.stopPropagation();
        onCheck();
    });

    root.addEventListener("keydown", (event) => {
        if (event.defaultPrevented) return;
        if (event.key !== "Enter" || event.isComposing) return;
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

        const target = event.target;
        const isTextInput = target instanceof HTMLInputElement;
        if (!isTextInput && !(target instanceof HTMLTextAreaElement)) return;

        if (isTextInput) {
            const type = String(target.type || "text").toLowerCase();
            if (["checkbox", "radio", "button", "submit", "reset", "file"].includes(type)) {
                return;
            }
        }

        event.preventDefault();
        event.stopPropagation();
        onCheck();
    });
}

function readFieldUiState(field) {
    if (!field) return null;

    if (field.classList?.contains("answer-numopt-group")) {
        const input = field.querySelector(".answer-numopt-input");
        const checkbox = noneCheckboxOf(field);
        return {
            tag: "numopt",
            value: input?.value ?? "",
            noneChecked: Boolean(checkbox?.checked),
        };
    }

    if (field instanceof HTMLSelectElement) {
        return { tag: "select", value: field.value };
    }

    if (field instanceof HTMLInputElement) {
        if (field.type === "checkbox" || field.type === "radio") {
            return { tag: "input", type: field.type, checked: Boolean(field.checked) };
        }
        return { tag: "input", type: field.type || "text", value: field.value ?? "" };
    }

    if (field instanceof HTMLTextAreaElement) {
        return { tag: "textarea", value: field.value ?? "" };
    }

    return { tag: "other", value: field.value ?? "" };
}

function applyFieldUiState(field, state) {
    if (!field || !state || typeof state !== "object") return;

    if (state.tag === "numopt" && field.classList?.contains("answer-numopt-group")) {
        const input = field.querySelector(".answer-numopt-input");
        const checkbox = noneCheckboxOf(field);
        if (input && typeof state.value === "string") input.value = state.value;
        if (checkbox && typeof state.noneChecked === "boolean") {
            checkbox.checked = state.noneChecked;
            if (input) input.disabled = state.noneChecked;
        }
        return;
    }

    if (field instanceof HTMLSelectElement) {
        if (typeof state.value === "string") field.value = state.value;
        return;
    }

    if (field instanceof HTMLInputElement) {
        if (field.type === "checkbox" || field.type === "radio") {
            if (typeof state.checked === "boolean") field.checked = state.checked;
            return;
        }

        if (typeof state.value === "string") field.value = state.value;
        return;
    }

    if (field instanceof HTMLTextAreaElement) {
        if (typeof state.value === "string") field.value = state.value;
        return;
    }

    if (typeof state.value === "string") {
        field.value = state.value;
    }
}

// ── Eingabefeld: Zustand, Markierung, Lösungsschild ─────────────────────────
// Jedes Feld steht in einer .answer-field-group. data-feld-zustand steuert das Symbol im Feld:
// "offen" = Mikrofon, "falsch" = Auge (Lösung abrufen), "fertig" = nichts.

const AUGE_SVG = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 8s2.6-5 7-5 7 5 7 5-2.6 5-7 5-7-5-7-5Z"/><circle cx="8" cy="8" r="2"/></svg>';

function getSelect2Selection(control) {
    return control?.matches?.("select")
        ? control.closest(".answer-field-group")?.querySelector(".select2-container .select2-selection")
        : null;
}

function setControlMark(control, mark) {
    if (!control) return;
    const targets = [control, getSelect2Selection(control)].filter(Boolean);
    targets.forEach((node) => {
        node.classList.remove("is-correct", "is-incorrect");
        if (mark === "correct") node.classList.add("is-correct");
        if (mark === "incorrect") node.classList.add("is-incorrect");
    });
}

// Vergleichswert eines Felds: Ein Feld zählt beim Prüfen nur dann einen Versuch, wenn er neu ist.
function readPartValue(control) {
    if (!control) return "";
    if (control.classList.contains("answer-numopt-group")) {
        const input = control.querySelector(".answer-numopt-input");
        const none = noneCheckboxOf(control);
        return none?.checked ? "#none" : String(input?.value ?? "").trim();
    }
    return String(control.value ?? "").trim();
}

function hasOwnValue(control) {
    const value = readPartValue(control);
    return value !== "";
}

function lockControl(control) {
    if (!control) return;
    if (control.classList.contains("answer-numopt-group")) {
        const input = control.querySelector(".answer-numopt-input");
        const none = noneCheckboxOf(control);
        if (input) input.readOnly = true;
        if (none) none.disabled = true;
        return;
    }
    if (control instanceof HTMLSelectElement) {
        control.disabled = true;
        return;
    }
    control.readOnly = true;
}

function setFieldState(control, state) {
    const group = control?.closest(".answer-field-group");
    if (group) group.dataset.feldZustand = state;
}

function solutionLabel(solution) {
    if (!solution) return "";
    if (solution.none) return "existiert nicht";
    return gruppiereZahltext(solution.text);
}

// Lösungsschild am unteren Feldrand: die eigene Eingabe bleibt stehen.
function showSolutionBadge(control, solution) {
    const group = control?.closest(".answer-field-group");
    if (!group || group.querySelector(":scope > .feld-loesung")) return;
    const badge = document.createElement("span");
    badge.className = "feld-loesung";
    const label = solutionLabel(solution);
    if (/[\\$]/.test(label)) {
        badge.textContent = `\\(${label.replace(/^\$+|\$+$/g, "")}\\)`;
        window.MathJax?.typesetPromise?.([badge]);
    } else {
        badge.textContent = label;
    }
    badge.setAttribute("aria-label", `Lösung: ${label}`);
    group.appendChild(badge);
}

// Eingabegruppe (Punkt H( x | y ), Intervall [ a ; b ]; eingabe_gruppe im Generator): ein „existiert nicht“-
// Häkchen rechts neben der Gruppe statt je Feld. Alle Felder der Gruppe lesen es über noneCheckboxOf.
function verbindeEingabeGruppe(field) {
    const gruppe = field.closest(".eingabe-gruppe");
    if (!gruppe || !field.classList?.contains("answer-numopt-group")) return;
    let haken = gruppe._gruppenNone;
    if (!haken) {
        const label = document.createElement("label");
        label.className = "answer-numopt-label eingabe-gruppe__none";
        label.title = "keine Lösung";
        haken = document.createElement("input");
        haken.type = "checkbox";
        haken.className = "answer-numopt-none";
        label.append(haken, " 🚫");
        gruppe.after(label);
        gruppe._gruppenNone = haken;
        // Neue Eingabe für alle Felder der Gruppe: Markierung zurücksetzen (onEdit über das input-Ereignis).
        haken.addEventListener("change", () => {
            gruppe.querySelectorAll(".answer-numopt-input").forEach((input) => {
                input.dispatchEvent(new Event("input", { bubbles: true }));
            });
        });
    }
    field._gruppenNone = haken;
}

function wrapFieldControl(field, { interactive }) {
    const group = document.createElement("span");
    group.className = "answer-field-group";
    if (field.classList.contains("answer-numopt-group")) group.classList.add("answer-field-group--numopt");
    else if (field.classList.contains("answer-input")) group.classList.add("answer-field-group--input");
    group.dataset.feldZustand = "offen";
    field.replaceWith(group);
    group.appendChild(field);
    if (interactive) {
        const eye = document.createElement("button");
        eye.type = "button";
        eye.className = "feld-auge";
        eye.title = "Lösung zu diesem Feld zeigen";
        eye.setAttribute("aria-label", "Lösung zu diesem Feld zeigen");
        eye.innerHTML = AUGE_SVG;
        group.appendChild(eye);
    }
    return group;
}

function renderSelect2OptionWithMath(data) {
    if (!data) return "";

    const encodedLatex = data.element?.getAttribute?.("data-latex") || "";
    const latexSource = encodedLatex ? decodeURIComponent(encodedLatex) : String(data.text || "");

    const span = document.createElement("span");
    span.textContent = latexSource;

    const queueTypeset = (retries = 12) => {
        const mathJax = window.MathJax;
        if (!mathJax || typeof mathJax.typesetPromise !== "function") {
            if (retries <= 0) return;
            setTimeout(() => queueTypeset(retries - 1), 80);
            return;
        }

        if (!span.isConnected) {
            if (retries <= 0) return;
            requestAnimationFrame(() => queueTypeset(retries - 1));
            return;
        }

        mathJax.typesetPromise([span]).catch(() => {
            // Keep dropdown usable if a formula fails to parse.
        });
    };

    requestAnimationFrame(() => queueTypeset());
    return span;
}

function measureTextWidthPx(text, font) {
    const span = document.createElement("span");
    span.textContent = text;
    span.style.position = "absolute";
    span.style.visibility = "hidden";
    span.style.whiteSpace = "nowrap";
    span.style.pointerEvents = "none";
    span.style.font = font || "inherit";
    document.body.appendChild(span);
    const width = span.getBoundingClientRect().width;
    span.remove();
    return width;
}

const ANSWER_FIELD_BASE_WIDTH_PX = 104;

function getSelect2AvailableWidthPx(selectNode) {
    const fieldGroup = selectNode?.closest?.(".answer-field-group");
    if (!fieldGroup) return 260;

    const answerPreview = fieldGroup.closest(".answer-preview");
    const rowWidth = answerPreview?.clientWidth || 0;
    if (rowWidth <= 0) return 260;

    const groupRect = fieldGroup.getBoundingClientRect();
    const previewRect = answerPreview.getBoundingClientRect();
    const remaining = previewRect.right - groupRect.left - 30;
    return Math.max(ANSWER_FIELD_BASE_WIDTH_PX, Math.min(rowWidth, remaining));
}

function computeSelect2DesiredWidthPx(selectNode) {
    if (!selectNode) return ANSWER_FIELD_BASE_WIDTH_PX;

    const selectionRendered = selectNode
        .closest(".answer-field-group")
        ?.querySelector(".select2-selection__rendered");
    const fontSource = selectionRendered || selectNode;
    const font = window.getComputedStyle(fontSource).font;

    let maxOptionWidth = measureTextWidthPx("Antwort", font);
    Array.from(selectNode.options || []).forEach((optionNode) => {
        const text = String(optionNode.textContent || "").trim();
        if (!text) return;
        maxOptionWidth = Math.max(maxOptionWidth, measureTextWidthPx(text, font));
    });

    const contentWidth = maxOptionWidth + 50;
    const availableWidth = getSelect2AvailableWidthPx(selectNode);
    return Math.max(ANSWER_FIELD_BASE_WIDTH_PX, Math.min(contentWidth, availableWidth));
}

function measureRenderedDropdownWidthPx() {
    const dropdownNode = document.querySelector(".select2-container--open .select2-dropdown.mc-select2-dropdown");
    if (!dropdownNode) return 0;
    return dropdownNode.scrollWidth || 0;
}

function applySelect2WidthPx(selectNode, widthPx) {
    const fieldGroup = selectNode?.closest?.(".answer-field-group");
    if (!fieldGroup) return;
    fieldGroup.style.setProperty("--mc-select-width", `${Math.round(widthPx)}px`);
}

function initializeSelect2ForDropdowns(rootNode) {
    if (!rootNode) return;

    const $ = window.jQuery || window.$;
    if (!$ || !$.fn || typeof $.fn.select2 !== "function") return;

    const selects = Array.from(rootNode.querySelectorAll("select"));
    selects.forEach((selectNode) => {
        const answerFieldGroup = selectNode.closest(".answer-field-group");
        if (answerFieldGroup) {
            answerFieldGroup.classList.add("answer-field-group--select2");
        }

        // Start compact and grow to the required width after interaction.
        applySelect2WidthPx(selectNode, ANSWER_FIELD_BASE_WIDTH_PX);

        const $select = $(selectNode);
        if ($select.data("select2")) {
            $select.select2("destroy");
        }

        const $dropdownParent = $(document.body);

        $select.select2({
            placeholder: "Antwort",
            minimumResultsForSearch: Infinity,
            width: "100%",
            dropdownAutoWidth: false,
            dropdownCssClass: "mc-select2-dropdown",
            selectionCssClass: "mc-select2-selection",
            dropdownParent: $dropdownParent,
            templateResult: renderSelect2OptionWithMath,
            templateSelection: renderSelect2OptionWithMath,
        });

        if (selectNode.value) {
            applySelect2WidthPx(selectNode, computeSelect2DesiredWidthPx(selectNode));
        }

        $select.off(".adaptiveWidth");
        $select.on("select2:open.adaptiveWidth select2:select.adaptiveWidth", () => {
            applySelect2WidthPx(selectNode, computeSelect2DesiredWidthPx(selectNode));
        });

        $select.off(".mathjax");
        $select.on("select2:open.mathjax select2:select.mathjax select2:close.mathjax", () => {
            const mathJax = window.MathJax;
            if (!mathJax || typeof mathJax.typesetPromise !== "function") return;

            const nodes = [];
            const dropdownNode = document.querySelector(".select2-container--open .select2-results");
            const selectionNode = $select
                .next(".select2-container")
                .find(".select2-selection__rendered")
                .get(0);

            if (dropdownNode) nodes.push(dropdownNode);
            if (selectionNode) nodes.push(selectionNode);
            if (nodes.length === 0) return;

            mathJax.typesetPromise(nodes).then(() => {
                const dropdownWidth = measureRenderedDropdownWidthPx();
                if (dropdownWidth > 0) {
                    const currentWidth = computeSelect2DesiredWidthPx(selectNode);
                    if (dropdownWidth > currentWidth) {
                        applySelect2WidthPx(selectNode, dropdownWidth);
                    }
                }
            }).catch(() => {
                // Ignore rendering errors in single options.
            });
        });
    });
}

function createStructuredLine(lineClassName) {
    const line = document.createElement("div");
    line.className = lineClassName;
    return line;
}

function wrapInlineBreaksAsLines(container, lineClassName) {
    if (!container || !lineClassName) return;

    const nodes = Array.from(container.childNodes);
    const hasBreaks = nodes.some((node) => node.nodeName === "BR");
    if (!hasBreaks) return;

    const fragment = document.createDocumentFragment();
    let currentLine = createStructuredLine(lineClassName);
    let currentLineHasContent = false;
    let pendingBreakCount = 0;

    const flushCurrentLine = () => {
        if (!currentLineHasContent) return;
        fragment.appendChild(currentLine);
        currentLine = createStructuredLine(lineClassName);
        currentLineHasContent = false;
    };

    nodes.forEach((node) => {
        if (node.nodeName === "BR") {
            flushCurrentLine();
            pendingBreakCount += 1;
            return;
        }

        if (pendingBreakCount > 1) {
            currentLine.classList.add(`${lineClassName}--spaced`);
        }
        pendingBreakCount = 0;

        currentLine.appendChild(node);
        if (node.nodeType === Node.TEXT_NODE) {
            if (String(node.textContent || "").trim().length > 0) {
                currentLineHasContent = true;
            }
            return;
        }

        currentLineHasContent = true;
    });

    flushCurrentLine();
    if (fragment.childNodes.length > 0) {
        container.replaceChildren(fragment);
    }
}

function ensureEqualColumns(table) {
    if (!table) return;

    const hasManualColgroup = Array.from(table.children).some(
        (child) => child.tagName === "COLGROUP"
    );
    if (hasManualColgroup) return;

    const firstRow = table.querySelector("tr");
    if (!firstRow) return;

    const columnCount = [...firstRow.children].reduce((sum, cell) => {
        const colspan = parseInt(cell.getAttribute("colspan") || "1", 10);
        return sum + (Number.isFinite(colspan) && colspan > 0 ? colspan : 1);
    }, 0);

    if (columnCount < 1) return;

    const colgroup = document.createElement("colgroup");
    for (let index = 0; index < columnCount; index += 1) {
        colgroup.appendChild(document.createElement("col"));
    }

    table.insertBefore(colgroup, table.firstChild);
}

function wrapTablesForHorizontalScroll(root) {
    if (!root) return;

    root.querySelectorAll("table").forEach((table) => {
        ensureEqualColumns(table);

        if (table.closest(".table-scroll")) return;

        const parent = table.parentNode;
        if (!parent) return;

        const wrapper = document.createElement("div");
        wrapper.className = "table-scroll";
        parent.insertBefore(wrapper, table);
        wrapper.appendChild(table);
    });
}

// Eingaben in der Darstellung (task--felder): zweispaltig, solange neben der Darstellung (natürliche Breite
// der Tabelle bzw. des Baums, unabhängig vom Layout) noch FRAGEN_MIN_BREITE für die Teilfragen bleibt;
// sonst einspaltig (task--gestapelt). Maße der linken Spalte: task-render.css.
const FRAGEN_MIN_BREITE = 300;
const SPALTEN_ABSTAND = 16;
const DARSTELLUNG_POLSTER = 28;

function beobachteDarstellungsbreite(wrapper, introColumn) {
    if (typeof ResizeObserver !== "function") return;
    let warEingehaengt = false;
    const observer = new ResizeObserver(() => {
        // Erst nach dem Einhängen messen; ist die Aufgabe danach wieder entfernt (neue Aufgabe), abmelden
        if (!wrapper.isConnected) {
            if (warEingehaengt) observer.disconnect();
            return;
        }
        warEingehaengt = true;
        if (!wrapper.clientWidth) return;
        let breite = 0;
        introColumn.querySelectorAll(".table-scroll > table, .baum-rahmen > .baum").forEach((el) => {
            breite = Math.max(breite, el.offsetWidth);
        });
        if (!breite) return;
        const links = breite + DARSTELLUNG_POLSTER;
        wrapper.style.setProperty("--darstellung-breite", `${links}px`);
        wrapper.classList.toggle("task--gestapelt", wrapper.clientWidth - SPALTEN_ABSTAND - links < FRAGEN_MIN_BREITE);
    });
    observer.observe(wrapper);
}

export function renderTask(task, options = {}) {
    const {
        index = 0,
        showSolution = false,
        showTaskHeading = true,
        containerClass = "task",
        headingPrefix = "Aufgabe",
        interaction = null,
    } = options;

    const interactionConfig = {
        enableReload: false,
        enableSolutionToggle: true,
        enableScriptInfoLink: false,
        scriptInfoHref: "",
        scriptInfoLabel: "Zur passenden Skript-Info",
        reloadLabel: "Neue Aufgabe",
        statePersistenceKey: "",
        readPersistedState: true,
        onReload: null,
        ...(interaction && typeof interaction === "object" ? interaction : {}),
    };

    const interactiveMode = Boolean(interaction);
    const persistenceKey =
        typeof interactionConfig.statePersistenceKey === "string"
            ? interactionConfig.statePersistenceKey.trim()
            : "";
    const shouldReadPersistedState = interactionConfig.readPersistedState !== false;
    const persistedState =
        persistenceKey && shouldReadPersistedState ? loadTaskUiState(persistenceKey) : null;

    const wrapper = document.createElement("article");
    wrapper.className = containerClass;

    const introColumn = document.createElement("div");
    introColumn.className = "task-intro-column";

    if (showTaskHeading) {
        const title = document.createElement("h2");
        title.textContent = `${headingPrefix} ${index + 1}`;
        wrapper.appendChild(title);
    }

    const intro = document.createElement("div");
    intro.className = "intro";
    intro.innerHTML = task?.einleitung ?? "";
    introColumn.appendChild(intro);

    renderVisual(task, introColumn);

    wrapper.appendChild(introColumn);

    const fragen = Array.isArray(task?.fragen) ? task.fragen : [];
    const antworten = Array.isArray(task?.antworten) ? task.antworten : [];
    const itemCount = antworten.length;

    // Eingaben in der Darstellung: visual.spec.felder ordnet Feldern der Darstellung
    // (Element mit data-feld="<Feld>") eine Antwort (Index in antworten) zu.
    const feldHosts = new Map();
    const felder = task?.visual?.spec?.felder;
    if (felder && typeof felder === "object") {
        Object.entries(felder).forEach(([feld, answerIndex]) => {
            const host = introColumn.querySelector(`[data-feld="${String(feld).replace(/"/g, "")}"]`);
            if (host && Number.isInteger(answerIndex)) feldHosts.set(answerIndex, host);
        });
    }
    // Darstellung mit Eingaben: linke Spalte so breit wie die Darstellung, sonst einspaltig.
    wrapper.classList.toggle("task--felder", feldHosts.size > 0);
    if (feldHosts.size > 0) beobachteDarstellungsbreite(wrapper, introColumn);

    const qaList = document.createElement("ol");
    qaList.className = "qa-list";
    qaList.style.margin = "0";
    qaList.style.padding = "0";
    qaList.style.paddingInline = "0";
    qaList.style.paddingBlock = "0";

    const answerFields = [];
    const questionPreviews = [];
    const checkableQuestionIndexes = new Set();
    const persistedQuestionStates =
        persistedState && typeof persistedState.questionStates === "object" && persistedState.questionStates
            ? persistedState.questionStates
            : {};

    // Zustand je Feld: attempts (Prüfungen mit neuem Wert), correct, revealed, lastValue (zuletzt geprüfter Wert).
    const questionStates = new Map();
    const getQuestionState = (index) => {
        let state = questionStates.get(index);
        if (!state) {
            const restored = persistedQuestionStates[index];
            state = {
                fields: Array.isArray(restored?.fields) ? restored.fields.map((field) => ({
                    attempts: Number.isInteger(field?.attempts) && field.attempts >= 0 ? field.attempts : 0,
                    revealed: Boolean(field?.revealed),
                    correct: Boolean(field?.correct),
                    lastValue: typeof field?.lastValue === "string" ? field.lastValue : null,
                })) : null,
            };
            questionStates.set(index, state);
        }
        return state;
    };
    // „Alle Lösungen zeigen“ vor jedem Prüfen: Durchgang ungewertet (Quote bleibt unverändert).
    let globalSolutionsRevealed = Boolean(persistedState?.globalSolutionsRevealed);

    // Alle Eingaben der Aufgabe in Reihenfolge, gleich gewichtet (docs/plattform/quoten.md).
    const collectFieldStates = () => Array.from(checkableQuestionIndexes)
        .sort((a, b) => a - b)
        .flatMap((questionIndex) => (getQuestionState(questionIndex).fields || [])
            .map(({ attempts, correct, revealed }) => ({ attempts, correct, revealed })));

    const getPartControls = (questionIndex) =>
        Array.from(questionPreviews[questionIndex]?.querySelectorAll("[data-answer-part]") || []);

    // Darstellung eines Felds aus seinem Zustand: Markierung, Sperre, Lösungsschild, Symbol im Feld.
    const syncField = (questionIndex, partIndex) => {
        const field = getQuestionState(questionIndex).fields?.[partIndex];
        const control = getPartControls(questionIndex)[partIndex];
        if (!field || !control) return;
        if (field.correct) {
            setControlMark(control, "correct");
            lockControl(control);
            setFieldState(control, "fertig");
            return;
        }
        if (field.revealed) {
            setControlMark(control, hasOwnValue(control) ? "incorrect" : null);
            lockControl(control);
            showSolutionBadge(control, answerPartSolutions(antworten[questionIndex])[partIndex]);
            setFieldState(control, "fertig");
            return;
        }
        // Falsch geprüft und seitdem unverändert: rot, Lösung abrufbar.
        const stillWrong = field.attempts > 0 && field.lastValue !== null && field.lastValue === readPartValue(control);
        setControlMark(control, stillWrong ? "incorrect" : null);
        setFieldState(control, stillWrong ? "falsch" : "offen");
    };
    const syncAllFields = () => {
        checkableQuestionIndexes.forEach((questionIndex) => {
            (getQuestionState(questionIndex).fields || []).forEach((_, partIndex) => syncField(questionIndex, partIndex));
        });
    };

    let actionRow = null;
    let statusNode = null;
    let checkButton = null;
    let solutionButton = null;

    const updateActionRow = () => {
        if (!actionRow) return;
        const fields = collectFieldStates();
        const total = fields.length;
        const correct = fields.filter((field) => field.correct).length;
        const revealed = fields.filter((field) => field.revealed && !field.correct).length;
        const done = total === 0 || correct + revealed >= total;

        checkButton.disabled = done;
        if (solutionButton) solutionButton.style.visibility = done ? "hidden" : "visible";

        // Richtig und falsch zeigen die Felder selbst; der Status nennt nur, was man dort nicht sieht.
        statusNode.textContent = total > 0 && done && globalSolutionsRevealed ? "Lösungen eingeblendet, nicht gewertet" : "";
    };

    const dispatchTaskProgress = () => {
        const fields = collectFieldStates();
        const total = fields.length;
        const correct = fields.filter((field) => field.correct).length;
        const revealed = fields.filter((field) => field.revealed && !field.correct).length;
        updateActionRow();

        wrapper.dispatchEvent(new CustomEvent("task:question-checked", {
            bubbles: true,
            detail: {
                checkedCount: correct + revealed,
                totalCount: total,
                correctCount: correct,
                revealedCount: revealed,
                checkableCount: total > 0 ? 1 : 0,
                questionAttempts: [],
                // Eine Gruppe mit allen Eingaben: jede Eingabe zählt 1/n.
                questionFields: total > 0 ? [fields] : [],
                solutionsRevealedGlobally: globalSolutionsRevealed,
                isComplete: total === 0 || correct + revealed >= total,
            },
        }));
    };
    const scheduleTaskProgress = () => {
        if (typeof queueMicrotask === "function") {
            queueMicrotask(dispatchTaskProgress);
            return;
        }
        setTimeout(dispatchTaskProgress, 0);
    };

    const persistCurrentUiState = () => {
        if (!persistenceKey) return;
        const serializedQuestionStates = {};
        questionStates.forEach((state, index) => {
            serializedQuestionStates[index] = { fields: state.fields };
        });
        saveTaskUiState(persistenceKey, {
            globalSolutionsRevealed,
            questionStates: serializedQuestionStates,
            inputs: answerFields.map((field) => readFieldUiState(field)),
        });
    };

    // Arbeitsauftrag für die Eingaben in der Darstellung (task.auftrag): erste Teilaufgabe, ohne eigene Eingabe.
    if (task?.auftrag && feldHosts.size > 0) {
        const item = document.createElement("li");
        item.className = "qa-item qa-item--auftrag";
        const frage = document.createElement("div");
        frage.className = "frage";
        frage.textContent = task.auftrag;
        item.appendChild(frage);
        qaList.appendChild(item);
    }

    for (let i = 0; i < itemCount; i += 1) {
        const host = feldHosts.get(i) || null;
        const answerPreview = document.createElement(host ? "span" : "div");
        answerPreview.className = host ? "answer-preview answer-preview--feld" : "answer-preview";
        answerPreview.innerHTML = answerToPreview(antworten[i]);

        if (host) {
            host.replaceChildren(answerPreview);
        } else {
            const item = document.createElement("li");
            item.className = "qa-item";
            const frage = document.createElement("div");
            frage.className = "frage";
            frage.textContent = fragen[i] ?? "";
            item.appendChild(frage);
            wrapInlineBreaksAsLines(answerPreview, "answer-preview-line");
            item.appendChild(answerPreview);
            qaList.appendChild(item);
        }
        questionPreviews[i] = answerPreview;

        const fields = Array.from(answerPreview.querySelectorAll(".answer-input, .answer-select, .answer-numopt-group"));
        if (fields.length > 0) {
            checkableQuestionIndexes.add(i);
            const state = getQuestionState(i);
            const partCount = getPartControls(i).length;
            if (!state.fields || state.fields.length !== partCount) {
                state.fields = Array.from({ length: partCount }, () => ({
                    attempts: 0, correct: false, revealed: false, lastValue: null,
                }));
            }
        }

        fields.forEach((field) => {
            const group = wrapFieldControl(field, { interactive: interactiveMode });
            if (!interactiveMode) return;
            answerFields.push(field);
            verbindeEingabeGruppe(field);
            if (field.classList.contains("answer-numopt-group")) {
                const numoptInput = field.querySelector(".answer-numopt-input");
                const numoptNone = noneCheckboxOf(field);
                if (numoptNone && numoptInput) {
                    numoptNone.addEventListener("change", () => {
                        numoptInput.disabled = numoptNone.checked;
                        if (numoptNone.checked) {
                            numoptInput.value = "";
                            numoptInput.dispatchEvent(new Event("input", { bubbles: true }));
                        }
                    });
                }
            }
            const partIndex = getPartControls(i).indexOf(field);
            group.querySelector(".feld-auge")?.addEventListener("click", () => revealField(i, partIndex));
        });
    }

    if (qaList.children.length > 0) {
        wrapper.appendChild(qaList);
    }

    if (!interactiveMode && showSolution) {
        for (let i = 0; i < itemCount; i += 1) {
            const solutions = answerPartSolutions(antworten[i]);
            getPartControls(i).forEach((control, partIndex) => showSolutionBadge(control, solutions[partIndex]));
        }
    }

    // Prüfen: alle ausgefüllten, noch offenen Felder. Ein Versuch zählt nur bei neuem Wert,
    // ein stehengelassener falscher Wert kostet also nichts zusätzlich.
    function runTaskCheck() {
        stopActiveSpeechInput();
        checkableQuestionIndexes.forEach((questionIndex) => {
            const state = getQuestionState(questionIndex);
            const result = evaluateAnswerFields(antworten[questionIndex], questionPreviews[questionIndex]);
            result.parts.forEach((part, partIndex) => {
                const field = state.fields[partIndex];
                if (!field || field.correct || field.revealed || !part.isComplete) return;
                const value = readPartValue(part.control);
                if (field.attempts === 0 || field.lastValue !== value) {
                    field.attempts += 1;
                    field.lastValue = value;
                    field.correct = part.isCorrect;
                }
                syncField(questionIndex, partIndex);
            });
        });
        persistCurrentUiState();
        dispatchTaskProgress();
    }

    function revealField(questionIndex, partIndex) {
        const field = getQuestionState(questionIndex).fields?.[partIndex];
        if (!field || field.correct || field.revealed) return;
        stopActiveSpeechInput();
        field.revealed = true;
        syncField(questionIndex, partIndex);
        persistCurrentUiState();
        dispatchTaskProgress();
    }

    function revealAllFields() {
        stopActiveSpeechInput();
        const anyChecked = collectFieldStates().some((field) => field.correct || field.attempts > 0);
        if (!anyChecked) globalSolutionsRevealed = true;
        checkableQuestionIndexes.forEach((questionIndex) => {
            (getQuestionState(questionIndex).fields || []).forEach((field) => {
                if (!field.correct) field.revealed = true;
            });
        });
        syncAllFields();
        persistCurrentUiState();
        dispatchTaskProgress();
    }

    if (interactiveMode) {
        // Prüfzeile: training.js setzt sie als Kartenfuß fest unter den scrollenden Kartenkörper.
        actionRow = document.createElement("div");
        actionRow.className = "task-actions";

        if (interactionConfig.enableSolutionToggle) {
            solutionButton = document.createElement("button");
            solutionButton.type = "button";
            solutionButton.className = "task-actions__solution knopf knopf--still";
            solutionButton.textContent = "Alle Lösungen zeigen";
            solutionButton.title = "Blendet die Lösungen aller offenen Felder ein. Vor dem ersten Prüfen wird die Aufgabe nicht gewertet.";
            solutionButton.addEventListener("click", revealAllFields);
            actionRow.appendChild(solutionButton);
        }

        statusNode = document.createElement("span");
        statusNode.className = "task-actions__status";
        statusNode.setAttribute("role", "status");
        statusNode.setAttribute("aria-live", "polite");
        actionRow.appendChild(statusNode);

        checkButton = document.createElement("button");
        checkButton.type = "button";
        checkButton.className = "task-actions__check knopf knopf--haupt";
        checkButton.textContent = "Prüfen";
        checkButton.addEventListener("click", runTaskCheck);
        actionRow.appendChild(checkButton);

        wrapper.appendChild(actionRow);

        attachTaskCheckShortcuts(wrapper, runTaskCheck);

        // Neue Eingabe: rote Markierung weg, Symbol im Feld wieder Mikrofon.
        // Bei Textfeldern zählt nur das Tippen (input). Ihr change-Ereignis feuert erst beim Verlassen des
        // Felds, etwa beim Klick aufs Auge nach Prüfen per Enter, und würde das Feld sonst zurücksetzen.
        const onEdit = (event) => {
            if (event.type === "change" && event.target?.matches?.("textarea, input:not([type=checkbox])")) return;
            const control = event.target?.closest?.("[data-answer-part]");
            if (!control || control.closest(".answer-field-group")?.dataset.feldZustand === "fertig") return;
            setControlMark(control, null);
            setFieldState(control, "offen");
            updateActionRow();
            persistCurrentUiState();
        };
        wrapper.addEventListener("input", onEdit);
        wrapper.addEventListener("change", onEdit);

        const toolbar = document.createElement("header");
        toolbar.className = "task-toolbar";

        // Left side: stat chips (future use — e.g. attempt count, error rate)
        const statsSlot = document.createElement("div");
        statsSlot.className = "task-toolbar__stats";
        toolbar.appendChild(statsSlot);

        // Right side: action icon buttons
        const actions = document.createElement("div");
        actions.className = "task-toolbar__actions";

        if (interactionConfig.enableReload) {
            const reloadBtn = document.createElement("button");
            reloadBtn.type = "button";
            reloadBtn.className = "task-toolbar-btn";
            reloadBtn.title = interactionConfig.reloadLabel;
            reloadBtn.setAttribute("aria-label", interactionConfig.reloadLabel);
            reloadBtn.innerHTML = '<i class="fa-solid fa-rotate-right" aria-hidden="true"></i>';
            reloadBtn.addEventListener("click", () => {
                if (typeof interactionConfig.onReload === "function") {
                    interactionConfig.onReload();
                    return;
                }

                wrapper.dispatchEvent(new CustomEvent("task:reload", { bubbles: true }));
            });
            actions.appendChild(reloadBtn);
        }

        if (interactionConfig.enableScriptInfoLink && interactionConfig.scriptInfoHref) {
            const scriptInfoLink = document.createElement("a");
            scriptInfoLink.className = "task-toolbar-btn task-toolbar-link";
            scriptInfoLink.href = interactionConfig.scriptInfoHref;
            scriptInfoLink.title = interactionConfig.scriptInfoLabel;
            scriptInfoLink.setAttribute("aria-label", interactionConfig.scriptInfoLabel);
            scriptInfoLink.innerHTML = '<i class="fa-solid fa-book-open" aria-hidden="true"></i>';
            actions.appendChild(scriptInfoLink);
        }

        toolbar.appendChild(actions);
        wrapper.insertBefore(toolbar, wrapper.firstChild);

        if (persistenceKey) {
            const persistedInputs = Array.isArray(persistedState?.inputs) ? persistedState.inputs : [];
            answerFields.forEach((field, fieldIndex) => applyFieldUiState(field, persistedInputs[fieldIndex]));
        }
    }

    wrapTablesForHorizontalScroll(wrapper);
    initializeSelect2ForDropdowns(wrapper);

    if (interactiveMode) {
        // Nach Select2: Markierungen erreichen auch dessen Auswahlfeld.
        syncAllFields();
        persistCurrentUiState();
        scheduleTaskProgress();
    }

    return wrapper;
}
