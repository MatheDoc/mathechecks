import { answerPartSolutions, answerToPreview, evaluateAnswerFields, noneCheckboxOf } from "./answers.js?v=20270102-zinssatz";
import { baueAuswahlen, istOffeneAuswahl, sichtlaenge, textDerMoeglichkeit, zeigeAuswahl } from "./auswahl.js?v=20270102-kurven";
import { renderVisual } from "./task-visuals.js?v=20270102-strich";
import { stopActiveSpeechInput } from "../../assets/js/modules/ui/speech-input.js?v=20261227-umbau";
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

// Nächstes leeres Zahlenfeld nach dem aktuellen, am Ende wieder von vorn
function naechstesLeeresFeld(root, aktuell) {
    const felder = Array.from(root.querySelectorAll(".answer-input, .answer-numopt-input"));
    const ab = felder.indexOf(aktuell) + 1;
    return [...felder.slice(ab), ...felder.slice(0, ab)].find((feld) =>
        feld !== aktuell && !feld.value.trim() && !feld.disabled && !feld.readOnly && feld.offsetParent) || null;
}

// Eingabetaste: erst durch die leeren Felder, prüfen erst, wenn alle ausgefüllt sind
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
        const leer = naechstesLeeresFeld(root, target);
        if (leer) {
            leer.focus();
            return;
        }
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

function setControlMark(control, mark) {
    if (!control) return;
    control.classList.toggle("is-correct", mark === "correct");
    control.classList.toggle("is-incorrect", mark === "incorrect");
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
        zeigeAuswahl(control);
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
    // Offene Auswahl: die richtige Möglichkeit wird an ihrem Platz grün
    if (istOffeneAuswahl(control)) {
        zeigeAuswahl(control, { loesung: solution.text });
        return;
    }
    const badge = document.createElement("span");
    const label = solutionLabel(solution);
    badge.className = sichtlaenge(label) > 28 ? "feld-loesung feld-loesung--lang" : "feld-loesung";
    // Auswahl: Text mit einzelnen Formeln, schon gesetzt
    const text = textDerMoeglichkeit(control, solution.text);
    if (text) {
        badge.append(...text);
    } else if (/[\\$]/.test(label)) {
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
        haken = document.createElement("input");
        haken.type = "checkbox";
        haken.className = "answer-numopt-none";
        // Gruppe aus x_1 und x_2 (Nullstellen): Das Häkchen gilt für beide Werte und nennt sie deshalb.
        const beide = /x_1[^]*x_2/.test(gruppe.textContent);
        label.append(haken, beide ? "x₁ und x₂ existieren nicht" : "existiert nicht");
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

// Was vor einem Feld steht („x₁ =“, „Art:“, „x²+“), bleibt beim Umbruch bei seinem Feld. Ein führendes \quad
// (Abstand zum Feld davor) wird zum Außenabstand, sonst rückte es am Zeilenanfang ein.
const NAME_KURZ = 26;

function bindeFeldnamen(root) {
    root.querySelectorAll(".qa-list .answer-field-group").forEach((feld) => {
        const zeile = feld.parentElement;
        if (!zeile?.matches(".answer-preview, .answer-preview-line, .eingabe-gruppe")) return;
        const davor = [];
        for (let node = feld.previousSibling; node?.nodeType === Node.TEXT_NODE; node = node.previousSibling) davor.unshift(node);
        const text = davor.map((node) => node.textContent).join("");
        if (!text.trim()) return;
        const ohneAbstand = text
            .replace(/^\s*(?:\$\s*\\quad\s*\$|\\\(\s*\\quad\s*\\\))/, "")
            .replace(/^(\s*(?:\$|\\\())\s*\\quad\s*/, "$1");
        if (sichtlaenge(ohneAbstand) > NAME_KURZ) return;
        const paar = document.createElement("span");
        paar.className = ohneAbstand === text ? "feld-mit-name" : "feld-mit-name feld-mit-name--abstand";
        const name = document.createElement("span");
        name.textContent = ohneAbstand.trim();
        davor.forEach((node) => node.remove());
        feld.before(paar);
        paar.append(name, feld);
    });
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
// sonst einspaltig (task--gestapelt). Maße der Spalten: aufgabe.css.
const FRAGEN_MIN_BREITE = 300;
const SPALTEN_ABSTAND = 50;
const DARSTELLUNG_POLSTER = 10;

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

// Die linke Spalte bleibt beim Scrollen stehen (aufgabe.css). Ist sie höher als der sichtbare Bereich, scrollt sie
// erst bis zu ihrem Ende mit, sonst wäre der untere Teil nicht zu sehen.
// „$$ A = …, \quad B = … $$“ ist für MathJax eine einzige, nicht umbrechbare Formel. Einzeln gesetzt brechen die
// Teile um, statt in schmalen Spalten abgeschnitten zu werden.
export function alsFormelreihe(html) {
    return html.replace(/\$\$([\s\S]*?)\$\$/g, (ganz, formel) => {
        const teile = formel.split(/\\quad(?![a-zA-Z])/).map((teil) => teil.trim()).filter(Boolean);
        const zahl = (teil, muster) => (teil.match(muster) || []).length;
        const trennbar = teile.length > 1 && teile.every((teil) =>
            zahl(teil, /\\begin\{/g) === zahl(teil, /\\end\{/g) && zahl(teil, /\{/g) === zahl(teil, /\}/g));
        if (!trennbar) return ganz;
        return `<span class="formelreihe">${teile.map((teil) => `<span>\\(\\displaystyle ${teil}\\)</span>`).join(" ")}</span>`;
    });
}

export function haltDieLinkeSpalte(wrapper, introColumn) {
    if (typeof ResizeObserver !== "function") return;
    let warEingehaengt = false;
    const observer = new ResizeObserver(() => {
        if (!wrapper.isConnected) {
            if (warEingehaengt) observer.disconnect();
            return;
        }
        warEingehaengt = true;
        const scroller = wrapper.closest("html.leiste-oben .mitte, .check-card__body");
        if (!scroller) return;
        observer.observe(scroller);
        const luft = scroller.clientHeight - introColumn.offsetHeight - 20;
        wrapper.style.setProperty("--haft-oben", `${Math.min(scroller.matches(".mitte") ? 20 : 0, luft)}px`);
    });
    observer.observe(wrapper);
    observer.observe(introColumn);
}

export function renderTask(task, options = {}) {
    const {
        showSolution = false,
        containerClass = "task",
        interaction = null,
    } = options;

    const interactionConfig = {
        enableSolutionToggle: true,
        statePersistenceKey: "",
        readPersistedState: true,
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

    const intro = document.createElement("div");
    intro.className = "intro";
    intro.innerHTML = alsFormelreihe(task?.einleitung ?? "");
    introColumn.appendChild(intro);

    renderVisual(task, introColumn);

    wrapper.appendChild(introColumn);
    haltDieLinkeSpalte(wrapper, introColumn);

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
            // Nur falsche Eingaben rot. Richtige, die nie geprüft wurden, bleiben neutral (zählen aber nicht).
            const part = evaluateAnswerFields(antworten[questionIndex], questionPreviews[questionIndex]).parts[partIndex];
            setControlMark(control, hasOwnValue(control) && !part?.isCorrect ? "incorrect" : null);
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

    const meldeStatus = (text, lage = "") => {
        statusNode.textContent = text;
        statusNode.dataset.lage = lage;
    };

    const updateActionRow = () => {
        if (!actionRow) return;
        const fields = collectFieldStates();
        const total = fields.length;
        const correct = fields.filter((field) => field.correct).length;
        const revealed = fields.filter((field) => field.revealed && !field.correct).length;
        const done = total === 0 || correct + revealed >= total;

        checkButton.disabled = done;
        if (solutionButton) solutionButton.hidden = done;

        if (!done || total === 0) meldeStatus("");
        else if (globalSolutionsRevealed) meldeStatus("Lösungen eingeblendet, nicht gewertet");
        else if (correct === total) meldeStatus("Alles richtig", "richtig");
        else meldeStatus(`${correct} von ${total} richtig`);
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
        let neuGeprueft = 0;
        checkableQuestionIndexes.forEach((questionIndex) => {
            const state = getQuestionState(questionIndex);
            const result = evaluateAnswerFields(antworten[questionIndex], questionPreviews[questionIndex]);
            result.parts.forEach((part, partIndex) => {
                const field = state.fields[partIndex];
                if (!field || field.correct || field.revealed || !part.isComplete) return;
                const value = readPartValue(part.control);
                if (field.attempts === 0 || field.lastValue !== value) {
                    field.attempts += 1;
                    neuGeprueft += 1;
                    field.lastValue = value;
                    field.correct = part.isCorrect;
                }
                syncField(questionIndex, partIndex);
            });
        });
        persistCurrentUiState();
        dispatchTaskProgress();
        if (checkButton.disabled) return;
        // Auf langen Aufgaben liegen die markierten Felder oft außerhalb des Bildschirms
        const falsch = wrapper.querySelectorAll('[data-feld-zustand="falsch"]').length;
        if (falsch > 0) {
            meldeStatus(falsch === 1 ? "1 Feld stimmt noch nicht" : `${falsch} Felder stimmen noch nicht`, "falsch");
            // Hilfe im richtigen Moment; sichtbar nur, wo die Tipps sonst im Menü „⋮“ stecken (cards.css)
            if (typeof interactionConfig.onTipps === "function") {
                const tipps = document.createElement("button");
                tipps.type = "button";
                tipps.className = "check-card__fuss-tipps";
                tipps.textContent = "Tipps ansehen";
                tipps.addEventListener("click", interactionConfig.onTipps);
                statusNode.append(" ", tipps);
            }
        }
        else meldeStatus(neuGeprueft > 0 ? "Bis hierhin richtig" : "Trag zuerst etwas ein", neuGeprueft > 0 ? "richtig" : "");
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
        actionRow.className = "check-card__fuss";

        if (interactionConfig.enableSolutionToggle) {
            solutionButton = document.createElement("button");
            solutionButton.type = "button";
            solutionButton.className = "knopf knopf--still";
            solutionButton.textContent = "Lösungen zeigen";
            solutionButton.title = "Blendet die Lösungen aller offenen Felder ein. Vor dem ersten Prüfen wird die Aufgabe nicht gewertet.";
            solutionButton.addEventListener("click", revealAllFields);
            actionRow.appendChild(solutionButton);
        }

        statusNode = document.createElement("span");
        statusNode.className = "check-card__fuss-status";
        statusNode.setAttribute("role", "status");
        statusNode.setAttribute("aria-live", "polite");
        actionRow.appendChild(statusNode);

        checkButton = document.createElement("button");
        checkButton.type = "button";
        checkButton.className = "knopf knopf--haupt";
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

        if (persistenceKey) {
            const persistedInputs = Array.isArray(persistedState?.inputs) ? persistedState.inputs : [];
            answerFields.forEach((field, fieldIndex) => applyFieldUiState(field, persistedInputs[fieldIndex]));
        }
    }

    wrapTablesForHorizontalScroll(wrapper);
    bindeFeldnamen(wrapper);
    baueAuswahlen(wrapper);

    if (interactiveMode) {
        // Nach dem Bau der Auswahlen: Sperre und Lösung erreichen auch deren Bedienung.
        syncAllFields();
        persistCurrentUiState();
        scheduleTaskProgress();
    }

    return wrapper;
}
