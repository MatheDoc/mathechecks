(() => {
    const MAT_PANEL_NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

    function createDefaultMatDimensionMap() {
        return Object.fromEntries(MAT_PANEL_NAMES.map((name) => [name, 2]));
    }

    const state = {
        lgsVariables: 2,
        lgsEquations: 2,
        ans: '',
        activeMode: 'history',
        standardToolView: 'overview',
        activeStandardTool: 'sin',
        activeInputId: 'mainInput',
        lastExecutedMainInput: '',
        graphPreviewTimeoutId: null,
        matPanels: ['A', 'B'],
        matActiveTab: 'A',
        matRows: createDefaultMatDimensionMap(),
        matCols: createDefaultMatDimensionMap(),
        matCellValues: {},
    };

    const CALCULATOR_POPUP_STATE_KEY = 'calculator-popup-state-v1';
    const GRAPH_LIVE_PREVIEW_DELAY_MS = 110;

    function byId(id) {
        return document.getElementById(id);
    }

    function getCalculator() {
        return document.querySelector('#calculator-overlay .calculator');
    }

    function getMainInput() {
        return byId('mainInput');
    }

    function getMainInputText() {
        return String(getMainInput()?.value || '').trim();
    }

    function setResultStaleState(isStale) {
        const output = document.querySelector('.calculator-output');
        if (!output) return;
        output.classList.toggle('is-stale', Boolean(isStale));
    }

    function syncResultStaleState() {
        setResultStaleState(getMainInputText() !== state.lastExecutedMainInput);
    }

    function markResultFresh(mainInputValue = getMainInputText()) {
        state.lastExecutedMainInput = String(mainInputValue || '').trim();
        setResultStaleState(false);
    }

    function clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    function readBoundedInteger(value, fallback, min, max) {
        const parsed = Number.parseInt(value, 10);
        return Number.isFinite(parsed) ? clamp(parsed, min, max) : fallback;
    }

    function sanitizeMatrixPanels(rawPanels) {
        if (!Array.isArray(rawPanels)) return ['A', 'B'];

        const panels = [...new Set(rawPanels.filter((name) => MAT_PANEL_NAMES.includes(name)))];
        return panels.length ? panels : ['A', 'B'];
    }

    function sanitizeMatrixDimensionMap(rawMap) {
        const fallback = createDefaultMatDimensionMap();
        const nextMap = { ...fallback };

        if (!rawMap || typeof rawMap !== 'object') {
            return nextMap;
        }

        MAT_PANEL_NAMES.forEach((name) => {
            nextMap[name] = readBoundedInteger(rawMap[name], fallback[name], 1, 6);
        });

        return nextMap;
    }

    function loadStoredCalculatorPopupState() {
        try {
            const rawValue = window.localStorage.getItem(CALCULATOR_POPUP_STATE_KEY);
            if (!rawValue) return null;
            const parsed = JSON.parse(rawValue);
            return parsed && typeof parsed === 'object' ? parsed : null;
        } catch {
            return null;
        }
    }

    function clearStoredCalculatorPopupState() {
        try {
            window.localStorage.removeItem(CALCULATOR_POPUP_STATE_KEY);
        } catch {
            // Ignore storage errors.
        }
    }

    function getSerializableCalculatorFieldValues() {
        const fieldValues = {};

        document
            .querySelectorAll('#calculator-overlay input[id], #calculator-overlay select[id], #calculator-overlay textarea[id]')
            .forEach((field) => {
                fieldValues[field.id] = String(field.value ?? '');
            });

        return fieldValues;
    }

    function applySerializableCalculatorFieldValues(fieldValues = {}) {
        if (!fieldValues || typeof fieldValues !== 'object') return;

        Object.entries(fieldValues).forEach(([id, value]) => {
            const field = byId(id);
            if (!field || typeof field.value === 'undefined') return;
            field.value = String(value ?? '');
        });
    }

    function buildCalculatorPopupStateSnapshot() {
        persistVisibleMatrixCells();

        return {
            activeMode: state.activeMode,
            standardToolView: state.standardToolView,
            activeStandardTool: state.activeStandardTool,
            activeInputId: state.activeInputId,
            lgsVariables: state.lgsVariables,
            lgsEquations: state.lgsEquations,
            matPanels: [...state.matPanels],
            matActiveTab: state.matActiveTab,
            matRows: { ...state.matRows },
            matCols: { ...state.matCols },
            matCellValues: { ...state.matCellValues },
            fieldValues: getSerializableCalculatorFieldValues(),
        };
    }

    function saveStoredCalculatorPopupState() {
        if (!byId('calculator-overlay')?.classList.contains('open')) return;

        try {
            window.localStorage.setItem(
                CALCULATOR_POPUP_STATE_KEY,
                JSON.stringify(buildCalculatorPopupStateSnapshot())
            );
        } catch {
            // Ignore storage errors.
        }
    }

    function restoreCalculatorPopupState() {
        const storedState = loadStoredCalculatorPopupState();
        if (!storedState) return false;

        state.lgsVariables = readBoundedInteger(storedState.lgsVariables, 2, 1, 6);
        state.lgsEquations = readBoundedInteger(storedState.lgsEquations, 2, 1, 6);
        state.activeInputId = typeof storedState.activeInputId === 'string'
            ? storedState.activeInputId
            : state.activeInputId;
        state.matPanels = sanitizeMatrixPanels(storedState.matPanels);
        state.matActiveTab = state.matPanels.includes(storedState.matActiveTab)
            ? storedState.matActiveTab
            : state.matPanels[0];
        state.matRows = sanitizeMatrixDimensionMap(storedState.matRows);
        state.matCols = sanitizeMatrixDimensionMap(storedState.matCols);
        state.matCellValues = storedState.matCellValues && typeof storedState.matCellValues === 'object'
            ? Object.fromEntries(
                Object.entries(storedState.matCellValues).map(([id, value]) => [id, String(value ?? '')])
            )
            : {};

        renderLGSMatrix();
        renderMatrixPanel();
        setMode(storedState.activeMode, { focus: false });
        setStandardTool(storedState.activeStandardTool, { focus: false });
        setStandardToolView(storedState.standardToolView, { focus: false });
        applySerializableCalculatorFieldValues(storedState.fieldValues);

        syncCalculatorInputMode();
        syncBinomPreview();
        syncLGSCommandPreview();
        updateStandardToolPreview();
        syncMatrixPreview();
        syncGraphLivePreview();
        syncResultStaleState();

        return true;
    }

    function setActiveInput(input) {
        if (input?.id) {
            state.activeInputId = input.id;
        }
    }

    function applySelectionState(input, start, end = start) {
        if (!input?.setSelectionRange) return;
        const length = input.value?.length || 0;
        const nextStart = clamp(Number.isInteger(start) ? start : length, 0, length);
        const nextEnd = clamp(Number.isInteger(end) ? end : nextStart, nextStart, length);
        input.setSelectionRange(nextStart, nextEnd);
    }

    function getActiveInput() {
        const focused = document.activeElement;
        if (focused?.tagName === 'INPUT' && focused.closest('#calculator-overlay')) {
            return focused;
        }
        return byId(state.activeInputId) || getMainInput();
    }

    function getModeDefinitions() {
        return {
            history: { label: 'Verlauf' },
            basic: { label: 'Operationen' },
            lgs: { label: 'Gleichungssystem' },
            binom: { label: 'Binomialverteilung' },
            graph: { label: 'Graph' },
            mat: { label: 'Matrizen' },
        };
    }

    function getModeDefinition(mode = state.activeMode) {
        return getModeDefinitions()[mode] || getModeDefinitions().history;
    }

    function updateModePicker(mode = state.activeMode) {
        const { label } = getModeDefinition(mode);
        const picker = byId('calculatorModePicker');
        if (!picker) return;
        picker.dataset.mode = mode;
        byId('calculatorModeLabel').textContent = label;
        byId('calculatorModeTrigger').setAttribute('aria-label', `Eingabehilfe wählen (aktuell: ${label})`);
        picker.querySelectorAll('[data-calculator-mode]').forEach((item) => {
            item.classList.toggle('is-active', item.dataset.calculatorMode === mode);
        });
    }

    // Auf Touch-Mobilgeräten ersetzt die Rechentastatur die Bildschirmtastatur.
    function shouldSuppressNativeKeyboard() {
        const uaMobile = navigator.userAgentData?.mobile;
        const isMobile = typeof uaMobile === 'boolean'
            ? uaMobile
            : /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '');
        if (!isMobile) return false;

        const hasTouch = Boolean(window.matchMedia?.('(pointer: coarse)')?.matches || navigator.maxTouchPoints > 0);
        return hasTouch && !window.matchMedia?.('(pointer: fine)')?.matches;
    }

    function hideVirtualKeyboard() {
        try {
            navigator.virtualKeyboard?.hide?.();
        } catch {
            // Ignore unsupported virtual keyboard APIs.
        }
    }

    function scheduleVirtualKeyboardHide() {
        hideVirtualKeyboard();
        window.requestAnimationFrame(() => hideVirtualKeyboard());
    }

    function getCalculatorTextInput(target) {
        return target?.closest?.('#calculator-overlay input[type="text"], #calculator-overlay input[type="number"]') || null;
    }

    function syncCalculatorInputMode(root = document) {
        const container = root?.querySelector?.('#calculator-overlay') || byId('calculator-overlay');
        if (!container) return;

        const suppressNativeKeyboard = shouldSuppressNativeKeyboard();
        container.querySelectorAll('input[type="text"], input[type="number"]').forEach((input) => {
            if (!Object.prototype.hasOwnProperty.call(input.dataset, 'originalInputmode')) {
                input.dataset.originalInputmode = input.getAttribute('inputmode') || input.inputMode || '';
            }
            input.readOnly = false;
            input.autocapitalize = 'off';
            input.autocomplete = 'off';
            input.spellcheck = false;

            if (suppressNativeKeyboard) {
                input.inputMode = 'none';
                input.setAttribute('inputmode', 'none');
                input.setAttribute('virtualkeyboardpolicy', 'manual');
                input.setAttribute('data-suppress-native-keyboard', 'true');
                return;
            }

            if (input.dataset.originalInputmode) {
                input.inputMode = input.dataset.originalInputmode;
                input.setAttribute('inputmode', input.dataset.originalInputmode);
            } else {
                input.inputMode = '';
                input.removeAttribute('inputmode');
            }
            input.removeAttribute('virtualkeyboardpolicy');
            input.removeAttribute('data-suppress-native-keyboard');
        });

    }

    function focusInput(input, placeCursorAtEnd = true) {
        if (!input) return;
        if (input.closest?.('#calculator-overlay')) {
            syncCalculatorInputMode();
        }
        setActiveInput(input);
        input.focus({ preventScroll: true });
        if (placeCursorAtEnd) {
            applySelectionState(input, input.value?.length || 0);
        }
        if (input.closest?.('#calculator-overlay') && shouldSuppressNativeKeyboard()) {
            scheduleVirtualKeyboardHide();
        }
    }

    function focusMainInputForCurrentDevice() {
        const mainInput = getMainInput();
        if (!mainInput) return false;

        syncCalculatorInputMode();
        focusInput(mainInput);
        return !shouldSuppressNativeKeyboard();
    }

    window.focusCalculatorMainInput = focusMainInputForCurrentDevice;

    function emitInputEvent(input) {
        if (!input) return;
        input.dispatchEvent(new Event('input', { bubbles: true }));
    }

    function insertAtCursor(input, value) {
        const currentValue = input.value || '';
        const start = input.selectionStart ?? currentValue.length;
        const end = input.selectionEnd ?? start;
        input.value = currentValue.slice(0, start) + value + currentValue.slice(end);
        const nextPos = start + value.length;
        applySelectionState(input, nextPos, nextPos);
    }

    function getPreviousNonWhitespaceChar(text) {
        for (let index = text.length - 1; index >= 0; index--) {
            const ch = text[index];
            if (!/\s/.test(ch)) return ch;
        }
        return '';
    }

    function getNextNonWhitespaceChar(text) {
        for (let index = 0; index < text.length; index++) {
            const ch = text[index];
            if (!/\s/.test(ch)) return ch;
        }
        return '';
    }

    function countUnclosedParentheses(text) {
        let depth = 0;
        for (const ch of String(text || '')) {
            if (ch === '(') {
                depth += 1;
                continue;
            }
            if (ch === ')') {
                depth = Math.max(0, depth - 1);
            }
        }
        return depth;
    }

    function getSmartParenthesisForInput(input) {
        const currentValue = input?.value || '';
        const start = input?.selectionStart ?? currentValue.length;
        const end = input?.selectionEnd ?? start;
        const before = currentValue.slice(0, start);
        const after = currentValue.slice(end);
        const previousChar = getPreviousNonWhitespaceChar(before);
        const nextChar = getNextNonWhitespaceChar(after);
        const openParentheses = countUnclosedParentheses(before);
        const closesExpressionPart = /[\dA-Za-z_π.,)!\]]/.test(previousChar);
        const nextAllowsClosing = !nextChar || ')+-*/^=;,]'.includes(nextChar);

        if (openParentheses > 0 && closesExpressionPart && nextAllowsClosing) {
            return ')';
        }

        return '(';
    }

    function insertSmartParenthesis(input) {
        const target = input || getActiveInput() || getMainInput();
        if (!target) return;

        const currentValue = target.value || '';
        const start = target.selectionStart ?? currentValue.length;
        const end = target.selectionEnd ?? start;
        const nextToken = getSmartParenthesisForInput(target);

        if (nextToken === ')' && start === end && currentValue[start] === ')') {
            applySelectionState(target, start + 1, start + 1);
            return;
        }

        insertAtCursor(target, nextToken);
    }

    function insertIntoActiveInput(value) {
        const target = getActiveInput() || getMainInput();
        if (!target) return;

        if (value === '()') {
            insertSmartParenthesis(target);
        } else {
            insertAtCursor(target, value);
        }

        focusInput(target, false);
        emitInputEvent(target);
    }

    function insertIntoMainInput(value) {
        const mainInput = getMainInput();
        if (!mainInput) return;
        insertAtCursor(mainInput, value);
        focusInput(mainInput, false);
        emitInputEvent(mainInput);
    }

    function setMainInputValue(value, { focusMainInput = false } = {}) {
        const mainInput = getMainInput();
        if (!mainInput) return;
        mainInput.value = value;
        syncResultStaleState();
        if (focusMainInput) {
            focusMainInputForCurrentDevice();
        }
    }

    function clearActiveInput() {
        const target = getActiveInput() || getMainInput();
        if (!target) return;
        target.value = '';
        applySelectionState(target, 0, 0);
        focusInput(target, false);
        emitInputEvent(target);
        if (target === getMainInput()) {
            outputApi.setText('0', { headline: 'Bereit' });
            setEcho('');
            window.dispatchEvent(new CustomEvent('calculator:cleared'));
            markResultFresh('');
        }
    }

    function backspaceActiveInput() {
        const target = getActiveInput() || getMainInput();
        if (!target) return;
        const start = target.selectionStart ?? target.value.length;
        const end = target.selectionEnd ?? start;
        if (start !== end) {
            target.value = target.value.slice(0, start) + target.value.slice(end);
            applySelectionState(target, start, start);
        } else if (start > 0) {
            target.value = target.value.slice(0, start - 1) + target.value.slice(end);
            applySelectionState(target, start - 1, start - 1);
        }
        focusInput(target, false);
        emitInputEvent(target);
    }

    function setupBackspaceRepeat(button) {
        if (!button) return;
        const REPEAT_DELAY_MS = 450;
        const REPEAT_INTERVAL_MS = 70;
        let delayId = null;
        let repeatId = null;

        const stop = () => {
            window.clearTimeout(delayId);
            window.clearInterval(repeatId);
            delayId = null;
            repeatId = null;
        };

        button.addEventListener('pointerdown', (event) => {
            if (event.button !== 0) return;
            // Verhindert, dass die Taste dem Eingabefeld den Fokus nimmt.
            event.preventDefault();
            stop();
            backspaceActiveInput();
            delayId = window.setTimeout(() => {
                repeatId = window.setInterval(backspaceActiveInput, REPEAT_INTERVAL_MS);
            }, REPEAT_DELAY_MS);
        });
        ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach((type) => {
            button.addEventListener(type, stop);
        });
        button.addEventListener('contextmenu', (event) => event.preventDefault());
    }

    function setMode(mode, { focus = true } = {}) {
        state.activeMode = getModeDefinitions()[mode] ? mode : 'history';
        if (state.activeMode !== 'graph' && state.graphPreviewTimeoutId !== null) {
            window.clearTimeout(state.graphPreviewTimeoutId);
            state.graphPreviewTimeoutId = null;
        }
        const calculator = getCalculator();
        if (calculator) {
            calculator.dataset.activeMode = state.activeMode;
        }
        updateModePicker(state.activeMode);
        document.querySelectorAll('.calculator-panel').forEach((panel) => {
            panel.classList.toggle('is-active', panel.dataset.panel === state.activeMode);
        });
        // Eingabehilfen beginnen oben, der Verlauf unten bei der neuesten Rechnung.
        const fenster = document.querySelector('.calculator-menu-window');
        if (fenster) fenster.scrollTop = state.activeMode === 'history' ? fenster.scrollHeight : 0;

        if (!focus) return;

        queueMicrotask(() => {
            if (state.activeMode === 'history') {
                focusMainInputForCurrentDevice();
                return;
            }
            if (state.activeMode === 'basic') {
                setStandardToolView('overview', { focus: false });
                focusMainInputForCurrentDevice();
                return;
            }
            const firstInput = document.querySelector(`.calculator-panel[data-panel="${state.activeMode}"] input`);
            if (firstInput) {
                focusInput(firstInput, false);
            }
        });
    }

    function renderLGSMatrix() {
        const container = byId('lgsMatrix');
        if (!container) return;
        const existingValues = {};
        container.querySelectorAll('input').forEach((input) => {
            existingValues[input.id] = input.value;
        });
        container.innerHTML = '';
        for (let equationIndex = 0; equationIndex < state.lgsEquations; equationIndex++) {
            const row = document.createElement('div');
            row.className = 'input-row';
            for (let variableIndex = 0; variableIndex < state.lgsVariables; variableIndex++) {
                if (variableIndex > 0) {
                    const plus = document.createElement('span');
                    plus.className = 'lgs-operator';
                    plus.textContent = '+';
                    row.appendChild(plus);
                }
                const input = document.createElement('input');
                input.type = 'text';
                input.id = `a${equationIndex}${variableIndex}`;
                input.className = 'panel-text-input panel-text-input--equation';
                input.value = existingValues[input.id] ?? '';
                row.appendChild(input);
                const variableLabel = document.createElement('span');
                variableLabel.className = 'lgs-var-label';
                variableLabel.textContent = CalculatorCommands.getLGSVariableName(variableIndex);
                row.appendChild(variableLabel);
            }
            const equals = document.createElement('span');
            equals.className = 'lgs-equals';
            equals.textContent = '=';
            row.appendChild(equals);
            const resultInput = document.createElement('input');
            resultInput.type = 'text';
            resultInput.id = `b${equationIndex}`;
            resultInput.className = 'panel-text-input panel-text-input--equation';
            resultInput.value = existingValues[resultInput.id] ?? '';
            row.appendChild(resultInput);
            container.appendChild(row);
        }

        syncCalculatorInputMode(container);
    }

    function getLGSValues() {
        const values = {};
        document.querySelectorAll('#lgsMatrix input').forEach((input) => {
            values[input.id] = input.value;
        });
        return values;
    }

    function getBinomFields() {
        return {
            a: byId('binomA')?.value || '',
            b: byId('binomB')?.value || '',
            n: byId('binomN')?.value || '',
            p: byId('binomP')?.value || '',
        };
    }

    function getGraphFields() {
        return {
            function: byId('graphFunction')?.value || '',
            xmin: byId('graphXMin')?.value || '',
            xmax: byId('graphXMax')?.value || '',
            ymin: byId('graphYMin')?.value || '',
            ymax: byId('graphYMax')?.value || '',
        };
    }

    function setGraphFields(fields = {}) {
        const nextFields = {
            graphFunction: fields.function ?? '',
            graphXMin: fields.xmin ?? '',
            graphXMax: fields.xmax ?? '',
            graphYMin: fields.ymin ?? '',
            graphYMax: fields.ymax ?? '',
        };
        Object.entries(nextFields).forEach(([id, value]) => {
            const input = byId(id);
            if (input) {
                input.value = value;
            }
        });
    }

    function clearGraphPanelPreview() {
        const graphPanelPreview = byId('graphPanelPreview');
        const graphPanelInfo = byId('graphPanelInfo');
        if (graphPanelPreview) {
            graphPanelPreview.innerHTML = '';
            graphPanelPreview.hidden = true;
        }
        if (graphPanelInfo) {
            graphPanelInfo.innerHTML = '';
            graphPanelInfo.hidden = true;
        }
    }

    function showGraphPanelMessage(message) {
        const graphPanelInfo = byId('graphPanelInfo');
        if (!graphPanelInfo) return;
        graphPanelInfo.innerHTML = '';
        const item = document.createElement('div');
        item.className = 'point-item';
        item.textContent = message;
        graphPanelInfo.appendChild(item);
        graphPanelInfo.hidden = false;
    }

    function renderGraphPanelPreview({ funktionen, optionen, pointsHtml }) {
        const graphPanelPreview = byId('graphPanelPreview');
        const graphPanelInfo = byId('graphPanelInfo');
        if (!graphPanelPreview) return false;

        graphPanelPreview.innerHTML = '';
        graphPanelPreview.hidden = false;

        if (graphPanelInfo) {
            graphPanelInfo.innerHTML = pointsHtml || '';
            graphPanelInfo.hidden = !Boolean(pointsHtml);
        }

        try {
            if (typeof window.renderCalculatorGraph !== 'function' || typeof window.Plotly === 'undefined') {
                throw new Error('graph-renderer-unavailable');
            }
            window.renderCalculatorGraph('graphPanelPreview', funktionen, optionen);
            return true;
        } catch {
            graphPanelPreview.innerHTML = '';
            graphPanelPreview.hidden = true;
            showGraphPanelMessage('Graph konnte nicht dargestellt werden.');
            return false;
        }
    }

    const liveGraphOutputApi = {
        setText(text) {
            clearGraphPanelPreview();
            showGraphPanelMessage(String(text || 'Ungültiger Graph-Term').trim());
        },
        setGraph({ funktionen, optionen, pointsHtml }) {
            renderGraphPanelPreview({ funktionen, optionen, pointsHtml });
        },
    };

    function cancelScheduledGraphLivePreview() {
        if (state.graphPreviewTimeoutId === null) return;
        window.clearTimeout(state.graphPreviewTimeoutId);
        state.graphPreviewTimeoutId = null;
    }

    function runGraphLivePreviewNow({ includeAnalysis = true } = {}) {
        cancelScheduledGraphLivePreview();
        const command = getGraphCommandFromPanel();
        if (!command) {
            clearGraphPanelPreview();
            return;
        }
        CalculatorCommands.execute(command, liveGraphOutputApi, { includeGraphAnalysis: includeAnalysis });
    }

    function syncGraphLivePreview({ immediate = false, includeAnalysis = true } = {}) {
        if (!String(byId('graphFunction')?.value || '').trim()) {
            cancelScheduledGraphLivePreview();
            clearGraphPanelPreview();
            return;
        }

        cancelScheduledGraphLivePreview();
        if (immediate) {
            runGraphLivePreviewNow({ includeAnalysis });
            return;
        }

        state.graphPreviewTimeoutId = window.setTimeout(() => {
            state.graphPreviewTimeoutId = null;
            window.requestAnimationFrame(() => {
                if (state.activeMode === 'graph') {
                    runGraphLivePreviewNow({ includeAnalysis });
                }
            });
        }, GRAPH_LIVE_PREVIEW_DELAY_MS);
    }

    function getGraphCommandFromPanel() {
        const fields = getGraphFields();
        if (!String(fields.function || '').trim()) return '';
        return CalculatorCommands.buildGraphCommand(fields);
    }

    const outputApi = {
        setText(text, options = {}) {
            const outputRoot = document.querySelector('.calculator-output');
            const textOutput = byId('calculatorTextOutput');
            const resultDisplay = byId('resultDisplay');
            const detailText = String(options.detail || '').trim();
            if (textOutput) {
                textOutput.textContent = detailText;
                textOutput.classList.toggle('is-active', Boolean(detailText));
            }
            clearGraphPanelPreview();
            outputRoot?.classList.remove('has-graph-output', 'has-matrix-output');
            outputRoot?.classList.toggle('has-secondary-content', Boolean(detailText));
            if (resultDisplay) {
                resultDisplay.classList.remove('has-matrix');
                resultDisplay.classList.toggle('ist-zahl', /^[\u2212-]?\d/.test(String(text)));
                resultDisplay.textContent = text;
            }
            state.ans = text;
            state.lastResult = { kind: 'text', text: String(text ?? ''), headline: options.headline || '' };
        },

        setMatrix(matrix) {
            const outputRoot = document.querySelector('.calculator-output');
            const textOutput = byId('calculatorTextOutput');
            const resultDisplay = byId('resultDisplay');
            if (textOutput) {
                textOutput.textContent = '';
                textOutput.classList.remove('is-active');
            }
            clearGraphPanelPreview();
            outputRoot?.classList.remove('has-graph-output', 'has-secondary-content');
            outputRoot?.classList.add('has-matrix-output');
            if (resultDisplay) {
                resultDisplay.innerHTML = '';
                resultDisplay.classList.add('has-matrix');
                resultDisplay.classList.remove('ist-zahl');
                resultDisplay.appendChild(CalculatorCommands.renderMatrixGrid(matrix));
            }
            state.ans = CalculatorCommands.matSerialize(matrix);
            state.lastResult = { kind: 'matrix', text: state.ans, headline: 'Matrix' };
        },

        setGraph({ targetId, funktionen, optionen, pointsHtml, panelFields, resultText = 'Graph' }) {
            const outputRoot = document.querySelector('.calculator-output');
            const textOutput = byId('calculatorTextOutput');
            const resultDisplay = byId('resultDisplay');
            if (textOutput) {
                textOutput.textContent = '';
                textOutput.classList.remove('is-active');
            }
            outputRoot?.classList.remove('has-secondary-content');
            outputRoot?.classList.remove('has-graph-output');
            if (resultDisplay) resultDisplay.textContent = resultText;
            setMode('graph');
            setGraphFields(panelFields);
            if (targetId === 'graphPanelPreview' && !renderGraphPanelPreview({ funktionen, optionen, pointsHtml })) {
                if (resultDisplay) resultDisplay.textContent = 'Graphfehler';
            }
            state.ans = '';
            state.lastResult = { kind: 'graph', text: resultText, headline: 'Graph' };
        },
    };

    function syncBinomPreview() {
        const fields = getBinomFields();
        const commandTarget = byId('binomCommandPreview');
        const resultTarget = byId('binomLiveResult');
        const previewParts = [fields.a, fields.b, fields.n, fields.p].map((value) => String(value || '').trim() || '...');
        if (commandTarget) {
            commandTarget.textContent = `binom(${previewParts.join(';')})`;
        }
        if (!resultTarget) return;
        resultTarget.textContent = CalculatorCommands.getLiveBinomResult(fields);
    }

    function syncLGSCommandPreview(options = {}) {
        const values = getLGSValues();
        const command = CalculatorCommands.buildLGSCommand({
            variables: state.lgsVariables,
            equations: state.lgsEquations,
            values,
        });
        const previewTarget = byId('lgsCommandPreview');
        const resultTarget = byId('lgsLiveResult');
        const hasAnyValue = Object.values(values).some((value) => String(value ?? '').trim());

        if (previewTarget) {
            previewTarget.textContent = hasAnyValue
                ? command
                : `lgs(${Array.from({ length: state.lgsEquations }, () => '...').join(';')})`;
        }

        if (resultTarget) {
            if (!hasAnyValue) {
                resultTarget.textContent = 'Lösung: -';
            } else {
                CalculatorCommands.execute(command, {
                    setText(text) {
                        const normalizedText = String(text || '').trim() || '-';
                        resultTarget.textContent = `Lösung: ${normalizedText}`;
                    },
                    setGraph() {
                        resultTarget.textContent = 'Lösung: -';
                    },
                });
            }
        }

        if (!options.commitToMainInput) return;
        setMainInputValue(command, options);
    }

    function syncBinomCommandPreview(options = {}) {
        syncBinomPreview();
        if (!options.commitToMainInput) return;
        insertIntoMainInput(CalculatorCommands.buildBinomCommand(getBinomFields()));
    }

    function requireFilledFields(ids) {
        for (const id of ids) {
            const input = byId(id);
            if (!input) continue;
            if (!String(input.value || '').trim()) {
                focusInput(input, false);
                return false;
            }
        }
        return true;
    }

    function createUnaryStandardTool({ key, label = key, focusId, inputId, expressionName = key }) {
        return {
            label,
            focusId,
            requiredIds: [inputId],
            action: `apply-func-${key}`,
            preview: () => `${expressionName}(${String(byId(inputId)?.value || '').trim() || '...'})`,
            build: () => CalculatorCommands.buildUnaryFunctionExpression(expressionName, byId(inputId)?.value || ''),
        };
    }

    function getStandardToolDefinitions() {
        return {
            sin: createUnaryStandardTool({ key: 'sin', focusId: 'funcSinValue', inputId: 'funcSinValue' }),
            cos: createUnaryStandardTool({ key: 'cos', focusId: 'funcCosValue', inputId: 'funcCosValue' }),
            tan: createUnaryStandardTool({ key: 'tan', focusId: 'funcTanValue', inputId: 'funcTanValue' }),
            ln: createUnaryStandardTool({ key: 'ln', focusId: 'funcLnValue', inputId: 'funcLnValue' }),
            asin: createUnaryStandardTool({ key: 'asin', focusId: 'funcAsinValue', inputId: 'funcAsinValue' }),
            acos: createUnaryStandardTool({ key: 'acos', focusId: 'funcAcosValue', inputId: 'funcAcosValue' }),
            atan: createUnaryStandardTool({ key: 'atan', focusId: 'funcAtanValue', inputId: 'funcAtanValue' }),
            abs: createUnaryStandardTool({
                key: 'abs',
                label: 'Betrag',
                focusId: 'funcAbsValue',
                inputId: 'funcAbsValue',
            }),
            log: {
                label: 'log',
                focusId: 'funcLogBase',
                requiredIds: ['funcLogBase', 'funcLogValue'],
                action: 'apply-func-log',
                preview: () => {
                    const base = String(byId('funcLogBase')?.value || '').trim() || '...';
                    const value = String(byId('funcLogValue')?.value || '').trim() || '...';
                    return `log(${base};${value})`;
                },
                build: () => CalculatorCommands.buildLogExpression({
                    base: byId('funcLogBase')?.value || '',
                    value: byId('funcLogValue')?.value || '',
                }),
            },
            sqrt: createUnaryStandardTool({ key: 'sqrt', focusId: 'funcSqrtValue', inputId: 'funcSqrtValue' }),
            exp: {
                label: 'exp',
                focusId: 'funcExpValue',
                requiredIds: ['funcExpValue'],
                action: 'apply-func-exp',
                preview: () => `e^(${String(byId('funcExpValue')?.value || '').trim() || '...'})`,
                build: () => CalculatorCommands.buildExpExpression(byId('funcExpValue')?.value || ''),
            },
            factorial: {
                label: 'Fakultät',
                focusId: 'funcFactorialValue',
                requiredIds: ['funcFactorialValue'],
                action: 'apply-func-factorial',
                preview: () => `(${String(byId('funcFactorialValue')?.value || '').trim() || '...'})!`,
                build: () => CalculatorCommands.buildFactorialExpression(byId('funcFactorialValue')?.value || ''),
            },
            ncr: {
                label: 'nCr',
                focusId: 'funcNcrN',
                requiredIds: ['funcNcrN', 'funcNcrK'],
                action: 'apply-func-ncr',
                preview: () => {
                    const nValue = String(byId('funcNcrN')?.value || '').trim() || '...';
                    const kValue = String(byId('funcNcrK')?.value || '').trim() || '...';
                    return `nCr(${nValue};${kValue})`;
                },
                build: () => CalculatorCommands.buildBinomialCoefficientExpression({
                    n: byId('funcNcrN')?.value || '',
                    k: byId('funcNcrK')?.value || '',
                }),
            },
            fraction: {
                label: 'Bruch',
                focusId: 'funcFractionTop',
                requiredIds: ['funcFractionTop', 'funcFractionBottom'],
                action: 'apply-func-fraction',
                preview: () => {
                    const numerator = String(byId('funcFractionTop')?.value || '').trim() || '...';
                    const denominator = String(byId('funcFractionBottom')?.value || '').trim() || '...';
                    return `(${numerator})/(${denominator})`;
                },
                build: () => CalculatorCommands.buildFractionExpression({
                    numerator: byId('funcFractionTop')?.value || '',
                    denominator: byId('funcFractionBottom')?.value || '',
                }),
            },
            power: {
                label: 'Potenz',
                focusId: 'funcPowerBase',
                requiredIds: ['funcPowerBase', 'funcPowerExponent'],
                action: 'apply-func-power',
                preview: () => {
                    const base = String(byId('funcPowerBase')?.value || '').trim() || '...';
                    const exponent = String(byId('funcPowerExponent')?.value || '').trim() || '...';
                    return `(${base})^(${exponent})`;
                },
                build: () => CalculatorCommands.buildPowerExpression({
                    base: byId('funcPowerBase')?.value || '',
                    exponent: byId('funcPowerExponent')?.value || '',
                }),
            },
            integral: {
                label: 'Integral',
                focusId: 'funcIntegralLower',
                requiredIds: ['funcIntegralExpression', 'funcIntegralLower', 'funcIntegralUpper'],
                action: 'apply-func-integral',
                preview: () => {
                    const integrand = String(byId('funcIntegralExpression')?.value || '').trim() || 'f(t)';
                    const lowerBound = String(byId('funcIntegralLower')?.value || '').trim() || 'a';
                    const upperBound = String(byId('funcIntegralUpper')?.value || '').trim() || 'b';
                    return `int(${integrand};${lowerBound};${upperBound})`;
                },
                build: () => CalculatorCommands.buildIntegralExpression({
                    integrand: byId('funcIntegralExpression')?.value || '',
                    lowerBound: byId('funcIntegralLower')?.value || '',
                    upperBound: byId('funcIntegralUpper')?.value || '',
                }),
            },
        };
    }

    function getStandardToolDefinition(tool = state.activeStandardTool) {
        return getStandardToolDefinitions()[tool] || getStandardToolDefinitions().sin;
    }

    function updateStandardToolPreview() {
        const definition = getStandardToolDefinition();
        const previewTarget = byId('standardToolPreview');
        const liveTarget = byId('standardToolLiveResult');
        const previewText = definition.preview();
        document.querySelectorAll('[data-standard-tool-choice]').forEach((button) => {
            const isActive = state.standardToolView === 'detail'
                && button.dataset.standardToolChoice === state.activeStandardTool;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });
        if (previewTarget) {
            previewTarget.textContent = previewText;
        }
        if (!liveTarget) return;
        const hasAllInputs = definition.requiredIds.every((id) => String(byId(id)?.value || '').trim());
        if (!hasAllInputs) {
            liveTarget.textContent = 'Wert: -';
            return;
        }
        try {
            const value = CalculatorUtils.evaluateExpression(definition.build());
            liveTarget.textContent = `Wert: ${CalculatorUtils.formatGeneralResult(value)}`;
        } catch {
            liveTarget.textContent = /(^|[^a-zA-Z])x([^a-zA-Z]|$)/i.test(previewText)
                ? 'Wert: von x abhängig'
                : 'Wert: -';
        }
    }

    function setStandardTool(tool, { focus = true } = {}) {
        state.activeStandardTool = getStandardToolDefinitions()[tool] ? tool : 'sin';
        document.querySelectorAll('.standard-tool-editor').forEach((panel) => {
            const isActive = panel.dataset.standardToolPanel === state.activeStandardTool;
            panel.classList.toggle('is-active', isActive);
            panel.hidden = !isActive;
        });
        updateStandardToolPreview();
        if (!focus || state.standardToolView !== 'detail') return;
        const focusTarget = byId(getStandardToolDefinition().focusId);
        if (focusTarget) {
            focusInput(focusTarget, false);
        }
    }

    function setStandardToolView(view, { focus = false } = {}) {
        state.standardToolView = view === 'detail' ? 'detail' : 'overview';
        const layout = document.querySelector('.standard-tool-layout');
        const overview = byId('standardToolOverview');
        const workbench = byId('standardToolWorkbench');

        if (layout) {
            layout.dataset.view = state.standardToolView;
        }
        if (overview) {
            overview.hidden = state.standardToolView !== 'overview';
        }
        if (workbench) {
            workbench.hidden = state.standardToolView !== 'detail';
        }
        if (!focus) return;

        if (state.standardToolView === 'detail') {
            const focusTarget = byId(getStandardToolDefinition().focusId);
            if (focusTarget) {
                focusInput(focusTarget, false);
            }
            return;
        }

        document
            .querySelector(`[data-standard-tool-choice="${state.activeStandardTool}"]`)
            ?.focus({ preventScroll: true });
    }

    function openStandardTool(tool) {
        setStandardTool(tool, { focus: false });
        setStandardToolView('detail', { focus: true });
    }

    function applySelectedStandardTool() {
        applyFunctionBuilder(getStandardToolDefinition().action);
    }

    function applyFunctionBuilder(action) {
        const unaryBuilders = {
            'apply-func-sin': { fieldId: 'funcSinValue', name: 'sin' },
            'apply-func-cos': { fieldId: 'funcCosValue', name: 'cos' },
            'apply-func-tan': { fieldId: 'funcTanValue', name: 'tan' },
            'apply-func-ln': { fieldId: 'funcLnValue', name: 'ln' },
            'apply-func-asin': { fieldId: 'funcAsinValue', name: 'asin' },
            'apply-func-acos': { fieldId: 'funcAcosValue', name: 'acos' },
            'apply-func-atan': { fieldId: 'funcAtanValue', name: 'atan' },
            'apply-func-abs': { fieldId: 'funcAbsValue', name: 'abs' },
            'apply-func-sqrt': { fieldId: 'funcSqrtValue', name: 'sqrt' },
            'apply-func-exp': {
                fieldId: 'funcExpValue',
                build: (value) => CalculatorCommands.buildExpExpression(value),
            },
        };

        if (unaryBuilders[action]) {
            const { fieldId, name, build } = unaryBuilders[action];
            if (!requireFilledFields([fieldId])) return;
            insertIntoMainInput(
                typeof build === 'function'
                    ? build(byId(fieldId).value)
                    : CalculatorCommands.buildUnaryFunctionExpression(name, byId(fieldId).value)
            );
            return;
        }

        if (action === 'apply-func-log') {
            if (!requireFilledFields(['funcLogBase', 'funcLogValue'])) return;
            insertIntoMainInput(
                CalculatorCommands.buildLogExpression({
                    base: byId('funcLogBase').value,
                    value: byId('funcLogValue').value,
                })
            );
            return;
        }
        if (action === 'apply-func-factorial') {
            if (!requireFilledFields(['funcFactorialValue'])) return;
            insertIntoMainInput(
                CalculatorCommands.buildFactorialExpression(byId('funcFactorialValue').value)
            );
            return;
        }
        if (action === 'apply-func-ncr') {
            if (!requireFilledFields(['funcNcrN', 'funcNcrK'])) return;
            insertIntoMainInput(
                CalculatorCommands.buildBinomialCoefficientExpression({
                    n: byId('funcNcrN').value,
                    k: byId('funcNcrK').value,
                })
            );
            return;
        }
        if (action === 'apply-func-fraction') {
            if (!requireFilledFields(['funcFractionTop', 'funcFractionBottom'])) return;
            insertIntoMainInput(
                CalculatorCommands.buildFractionExpression({
                    numerator: byId('funcFractionTop').value,
                    denominator: byId('funcFractionBottom').value,
                })
            );
            return;
        }
        if (action === 'apply-func-power') {
            if (!requireFilledFields(['funcPowerBase', 'funcPowerExponent'])) return;
            insertIntoMainInput(
                CalculatorCommands.buildPowerExpression({
                    base: byId('funcPowerBase').value,
                    exponent: byId('funcPowerExponent').value,
                })
            );
            return;
        }
        if (action === 'apply-func-integral') {
            if (!requireFilledFields(['funcIntegralExpression', 'funcIntegralLower', 'funcIntegralUpper'])) return;
            insertIntoMainInput(
                CalculatorCommands.buildIntegralExpression({
                    integrand: byId('funcIntegralExpression').value,
                    lowerBound: byId('funcIntegralLower').value,
                    upperBound: byId('funcIntegralUpper').value,
                })
            );
        }
    }

    function formatStepValue(value, step) {
        if (Math.abs(step) >= 1) {
            return String(Math.round(value));
        }
        const decimals = step.toString().split('.')[1]?.length || 0;
        const rounded = Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
        return String(rounded).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1').replace('.', ',');
    }

    function adjustBinomValue(targetId, step) {
        const input = byId(targetId);
        if (!input) return;
        const raw = CalculatorUtils.normalizeNumberString(input.value || '0');
        const current = parseFloat(raw);
        const next = (Number.isNaN(current) ? 0 : current) + step;
        input.value = formatStepValue(next, step);
        focusInput(input, false);
        emitInputEvent(input);
    }

    const RESULT_NUMBER_PATTERN = /^-?\d+(?:,\d+)?(?:E[+-]\d+)?$/;

    // Zerlegt ein Kurzresultat in übertragbare Zahlenwerte, z. B. "x₁=3, x₂=-2,5" -> [{label: "x₁", value: "3"}, …].
    function extractResultValues(result) {
        if (!result || result.kind !== 'text') return [];
        if (['Fehler', 'Bereit'].includes(result.headline)) return [];
        return result.text
            .split(/,\s+/)
            .map((part) => {
                const separator = part.lastIndexOf('=');
                const label = separator >= 0 ? part.slice(0, separator).trim() : '';
                let value = (separator >= 0 ? part.slice(separator + 1) : part).trim().replace(/−/g, '-');
                // Tausendergruppen (5 518, geschütztes Leerzeichen) entfernen, damit der Wert als Zahl übernommen werden kann.
                if (/^-?\d{1,3}(?:\u00a0\d{3})+(?:,\d+)?$/.test(value)) value = value.replace(/\u00a0/g, '');
                return { label, value };
            })
            .filter(({ value }) => RESULT_NUMBER_PATTERN.test(value));
    }

    function setEcho(text) {
        const echo = byId('calculatorEcho');
        if (echo) echo.textContent = text || '';
    }

    function executeMainInput() {
        const mainInput = getMainInput();
        if (!mainInput) return;
        window.dispatchEvent(new CustomEvent('calculator:execute'));
        const rawInput = String(mainInput.value || '').trim();
        // Offene Klammern (z. B. nach „^(“) beim Ausführen sichtbar schließen.
        const missingClosers = countUnclosedParentheses(rawInput);
        if (missingClosers > 0) {
            mainInput.value = rawInput + ')'.repeat(missingClosers);
            applySelectionState(mainInput, mainInput.value.length);
        }
        const input = String(mainInput.value || '').trim() || '0';
        state.lastResult = null;
        CalculatorCommands.execute(input, outputApi);
        markResultFresh(mainInput.value || '');

        const result = state.lastResult;
        if (!result || result.kind === 'graph') {
            setEcho('');
            return;
        }
        setEcho(input);
        window.dispatchEvent(new CustomEvent('calculator:result', {
            detail: {
                input,
                text: result.text,
                headline: result.headline,
                kind: result.kind,
                isError: result.headline === 'Fehler' || /^Fehler/.test(result.text),
                values: extractResultValues(result),
            },
        }));
    }

    // "pi" als eigenständiges Wort sofort als π anzeigen (Rechnung ist identisch).
    function replacePiWord(input) {
        const value = String(input.value || '');
        if (!/pi/i.test(value)) return;
        const pattern = /(^|[^a-zA-Z_])pi(?![a-zA-Z_])/gi;
        const caret = Number.isInteger(input.selectionStart) ? input.selectionStart : value.length;
        let removedBeforeCaret = 0;
        const next = value.replace(pattern, (match, lead, offset) => {
            if (offset + match.length <= caret) removedBeforeCaret += 1;
            return `${lead}π`;
        });
        if (next === value) return;
        input.value = next;
        const nextCaret = caret - removedBeforeCaret;
        applySelectionState(input, nextCaret, nextCaret);
    }

    // Macht die implizite Multiplikation des Parsers (utils.addImplicitMultiplication) als „*“ sichtbar.
    // Großes E bleibt frei für die wissenschaftliche Schreibweise (2E+5).
    function needsVisibleTimes(prev, cur, rest) {
        if (/\d/.test(prev)) {
            if (cur === 'e') return !/^[+\-\d]/.test(rest);
            return /[a-df-zA-DF-Zπ(]/.test(cur);
        }
        return prev === ')' && /[\dA-Za-zπ(]/.test(cur);
    }

    function showImplicitMultiplication(input) {
        const value = String(input.value || '');
        const caret = Number.isInteger(input.selectionStart) ? input.selectionStart : value.length;
        let next = value[0] || '';
        let nextCaret = caret;
        for (let i = 1; i < value.length; i++) {
            if (needsVisibleTimes(value[i - 1], value[i], value.slice(i + 1))) {
                next += '*';
                if (i <= caret) nextCaret += 1;
            }
            next += value[i];
        }
        if (next === value) return;
        input.value = next;
        applySelectionState(input, nextCaret, nextCaret);
    }

    // --- Matrizen-Panel ---

    function getMatrixCellId(name, row, col) {
        return `matCell_${name}_${row}_${col}`;
    }

    function persistVisibleMatrixCells() {
        const container = byId('matGrid');
        if (!container) return;
        container.querySelectorAll('input[data-mat-cell]').forEach((input) => {
            state.matCellValues[input.id] = input.value;
        });
    }

    function clearStoredMatrixPanel(name) {
        const prefix = `matCell_${name}_`;
        Object.keys(state.matCellValues).forEach((id) => {
            if (id.startsWith(prefix)) {
                delete state.matCellValues[id];
            }
        });
    }

    function buildMatLiteralFromPanel(name) {
        persistVisibleMatrixCells();
        const rows = [];
        for (let r = 0; r < state.matRows[name]; r++) {
            const row = [];
            for (let c = 0; c < state.matCols[name]; c++) {
                row.push(state.matCellValues[getMatrixCellId(name, r, c)] || '0');
            }
            rows.push(row);
        }
        return CalculatorCommands.buildMatLiteralString(rows);
    }

    function expandMatrixPanelExpr(expr) {
        let expanded = String(expr || '');
        // Replace standalone matrix symbols (not part of longer word) with mat(...) literals
        [...state.matPanels].reverse().forEach((name) => {
            const re = new RegExp(`(?<![A-Za-z])${name}(?![A-Za-z])`, 'g');
            expanded = expanded.replace(re, buildMatLiteralFromPanel(name));
        });
        return expanded;
    }

    function renderMatrixTabContent(name) {
        const container = byId('matGrid');
        if (!container) return;
        persistVisibleMatrixCells();
        container.innerHTML = '';
        const rows = state.matRows[name];
        const cols = state.matCols[name];
        container.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const id = getMatrixCellId(name, r, c);
                const input = document.createElement('input');
                input.type = 'text';
                input.id = id;
                input.dataset.matCell = `${name}_${r}_${c}`;
                input.value = state.matCellValues[id] ?? '';
                input.placeholder = '0';
                input.autocomplete = 'off';
                input.inputMode = 'decimal';
                input.className = 'panel-text-input panel-text-input--compact mat-cell-input';
                container.appendChild(input);
            }
        }
        syncCalculatorInputMode(container);
    }

    function renderMatrixTabs() {
        const tabsContainer = byId('matTabs');
        if (!tabsContainer) return;
        tabsContainer.innerHTML = '';
        state.matPanels.forEach((name) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `mat-tab${name === state.matActiveTab ? ' is-active' : ''}`;
            btn.dataset.matTab = name;
            btn.textContent = name;
            btn.setAttribute('aria-pressed', String(name === state.matActiveTab));
            tabsContainer.appendChild(btn);
        });
    }

    function renderMatrixExprSymbols() {
        const symbolsContainer = byId('matExprSymbols');
        if (!symbolsContainer) return;
        symbolsContainer.innerHTML = '';
        state.matPanels.forEach((name) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'mat-expr-symbol';
            btn.dataset.matInsertSymbol = name;
            btn.textContent = name;
            btn.setAttribute('aria-label', `${name} in Ausdruck einfügen`);
            btn.title = `${name} in Ausdruck einfügen`;
            symbolsContainer.appendChild(btn);
        });
    }

    function insertIntoMatrixExpression(value) {
        const exprInput = byId('matExpr');
        if (!exprInput) return;
        const isFocused = document.activeElement === exprInput;
        if (!isFocused) {
            focusInput(exprInput);
        }
        insertAtCursor(exprInput, value);
        focusInput(exprInput, false);
        emitInputEvent(exprInput);
    }

    function renderMatrixPanel() {
        renderMatrixTabs();
        renderMatrixExprSymbols();
        renderMatrixTabContent(state.matActiveTab);
        syncMatrixPreview();
    }

    function syncMatrixPreview() {
        const expr = String(byId('matExpr')?.value || '').trim();
        const previewTarget = byId('matCommandPreview');
        const liveResult = byId('matLiveResult');

        let expandedExpr = '';
        if (expr) {
            try {
                expandedExpr = expandMatrixPanelExpr(expr);
            } catch {
                expandedExpr = '';
            }
        }

        if (previewTarget) {
            previewTarget.textContent = expandedExpr || state.matPanels.map((n) => buildMatLiteralFromPanel(n)).join(' ') || 'mat(...)';
        }

        if (!liveResult) return;
        liveResult.innerHTML = '';

        if (!expandedExpr) {
            liveResult.textContent = '–';
            return;
        }

        try {
            const result = CalculatorCommands.evaluateMatrixExpr(expandedExpr);
            if (result.type === 'matrix') {
                liveResult.appendChild(CalculatorCommands.renderMatrixGrid(result.value));
            } else {
                liveResult.textContent = CalculatorUtils.formatGeneralResult(result.value);
            }
        } catch (e) {
            liveResult.textContent = e.message || 'Fehler';
        }
    }

    function bindEvents() {
        document.addEventListener('focusin', (event) => {
            const input = getCalculatorTextInput(event.target);
            if (!input) return;
            setActiveInput(input);
            if (shouldSuppressNativeKeyboard()) {
                scheduleVirtualKeyboardHide();
            }
        });

        window.addEventListener('resize', () => {
            syncCalculatorInputMode();
        });

        byId('calculatorModePicker')?.addEventListener('click', (event) => {
            const item = event.target.closest('[data-calculator-mode]');
            if (!item) return;
            event.currentTarget.removeAttribute('open');
            setMode(item.dataset.calculatorMode);
            window.dispatchEvent(new CustomEvent('calculator:mode', { detail: { mode: item.dataset.calculatorMode } }));
        });

        document.querySelector('.standard-tool-overview')?.addEventListener('click', (event) => {
            const button = event.target.closest('[data-standard-tool-choice]');
            if (!button) return;
            openStandardTool(button.dataset.standardToolChoice);
        });

        document.querySelector('[data-action="back-standard-tools"]')?.addEventListener('click', () => {
            setStandardToolView('overview', { focus: true });
        });

        document.querySelectorAll('[data-standard-input]').forEach((input) => {
            input.addEventListener('input', updateStandardToolPreview);
        });

        document.querySelector('.standard-tool-editors')?.addEventListener('click', (event) => {
            const button = event.target.closest('[data-standard-insert]');
            if (!button) return;

            event.preventDefault();
            const target = byId(button.dataset.standardInsertTarget || '') || getActiveInput() || getMainInput();
            if (target) {
                focusInput(target, false);
            }
            insertIntoActiveInput(button.dataset.standardInsert || '');
        });

        document.querySelector('.standard-tool-editors')?.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            applySelectedStandardTool();
        });

        document.querySelectorAll('[data-open-mode]').forEach((button) => {
            button.addEventListener('click', () => setMode(button.dataset.openMode));
        });

        setupBackspaceRepeat(document.querySelector('.buttons--shared [data-action="backspace"]'));

        document.querySelector('.buttons--shared')?.addEventListener('click', (event) => {
            const button = event.target.closest('button');
            if (!button) return;
            const insertValue = button.dataset.insert;
            const action = button.dataset.action;

            if (insertValue) {
                insertIntoActiveInput(insertValue);
                return;
            }
            if (action === 'clear') {
                clearActiveInput();
                return;
            }
            if (action === 'backspace') {
                // Zeiger-Klicks löscht bereits setupBackspaceRepeat; hier nur Tastatur-Aktivierung (detail 0).
                if (event.detail === 0) backspaceActiveInput();
                return;
            }
            if (action === 'insert-ans') {
                insertIntoActiveInput(state.ans || '');
                return;
            }
            if (action === 'execute') {
                if (state.activeMode === 'graph') {
                    syncGraphLivePreview({ immediate: true, includeAnalysis: true });
                    return;
                }
                executeMainInput();
            }
        });


        getMainInput()?.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                executeMainInput();
            }
        });

        getMainInput()?.addEventListener('input', () => {
            syncResultStaleState();
        });

        document.querySelector('#calculator-overlay')?.addEventListener('input', (event) => {
            const input = getCalculatorTextInput(event.target);
            if (!input || event.isComposing) return;
            replacePiWord(input);
            if (input === getMainInput()) showImplicitMultiplication(input);
        }, true);

        byId('lgsMatrix')?.addEventListener('input', () => {
            syncLGSCommandPreview();
        });

        ['binomA', 'binomB', 'binomN', 'binomP'].forEach((id) => {
            byId(id)?.addEventListener('input', () => {
                syncBinomCommandPreview();
            });
        });

        document.querySelectorAll('.binom-step').forEach((button) => {
            button.addEventListener('click', () => {
                adjustBinomValue(button.dataset.target, Number(button.dataset.step));
            });
        });

        ['graphFunction', 'graphXMin', 'graphXMax', 'graphYMin', 'graphYMax'].forEach((id) => {
            byId(id)?.addEventListener('input', () => {
                syncGraphLivePreview();
            });
        });

        document.querySelector('[data-action="apply-lgs"]')?.addEventListener('click', () => {
            syncLGSCommandPreview({ commitToMainInput: true, focusMainInput: true });
        });

        document.querySelector('[data-action="apply-binom"]')?.addEventListener('click', () => {
            syncBinomCommandPreview({ commitToMainInput: true, focusMainInput: true });
        });

        document.querySelector('[data-action="apply-standard-tool"]')?.addEventListener('click', () => {
            applySelectedStandardTool();
        });

        [
            ['lgs-add-var', 'lgsVariables', 1],
            ['lgs-remove-var', 'lgsVariables', -1],
            ['lgs-add-eq', 'lgsEquations', 1],
            ['lgs-remove-eq', 'lgsEquations', -1],
        ].forEach(([action, key, delta]) => {
            document.querySelector(`[data-action="${action}"]`)?.addEventListener('click', () => {
                const next = state[key] + delta;
                if (next < 1 || next > 6) return;
                state[key] = next;
                renderLGSMatrix();
                syncLGSCommandPreview();
            });
        });

        // Matrix panel events
        byId('matTabs')?.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-mat-tab]');
            if (!btn) return;
            persistVisibleMatrixCells();
            state.matActiveTab = btn.dataset.matTab;
            renderMatrixTabs();
            renderMatrixTabContent(state.matActiveTab);
            syncMatrixPreview();
        });

        byId('matGrid')?.addEventListener('input', (event) => {
            const input = event.target.closest('input[data-mat-cell]');
            if (input) {
                state.matCellValues[input.id] = input.value;
            }
            syncMatrixPreview();
        });

        byId('matExpr')?.addEventListener('input', () => {
            syncMatrixPreview();
        });

        byId('matExprSymbols')?.addEventListener('click', (event) => {
            const button = event.target.closest('[data-mat-insert-symbol]');
            if (!button) return;
            insertIntoMatrixExpression(button.dataset.matInsertSymbol || '');
        });

        document.querySelector('[data-action="apply-mat"]')?.addEventListener('click', () => {
            const expr = String(byId('matExpr')?.value || '').trim();
            if (!expr) return;
            try {
                const expanded = expandMatrixPanelExpr(expr);
                insertIntoMainInput(expanded);
            } catch {
                // Don't apply if expansion fails
            }
        });

        [
            ['mat-add-row', 'matRows', 1],
            ['mat-remove-row', 'matRows', -1],
            ['mat-add-col', 'matCols', 1],
            ['mat-remove-col', 'matCols', -1],
        ].forEach(([action, key, delta]) => {
            document.querySelector(`[data-action="${action}"]`)?.addEventListener('click', () => {
                const name = state.matActiveTab;
                const next = state[key][name] + delta;
                if (next < 1 || next > 6) return;
                persistVisibleMatrixCells();
                state[key][name] = next;
                renderMatrixTabContent(name);
                syncMatrixPreview();
            });
        });
        document.querySelector('[data-action="mat-add-panel"]')?.addEventListener('click', () => {
            const available = MAT_PANEL_NAMES.filter((n) => !state.matPanels.includes(n));
            if (!available.length) return;
            persistVisibleMatrixCells();
            state.matPanels.push(available[0]);
            renderMatrixPanel();
        });
        document.querySelector('[data-action="mat-remove-panel"]')?.addEventListener('click', () => {
            if (state.matPanels.length <= 1) return;
            persistVisibleMatrixCells();
            const removed = state.matPanels[state.matPanels.length - 1];
            state.matPanels = state.matPanels.slice(0, -1);
            clearStoredMatrixPanel(removed);
            if (state.matActiveTab === removed) {
                state.matActiveTab = state.matPanels[state.matPanels.length - 1];
            }
            renderMatrixPanel();
        });
        document.querySelector('[data-action="mat-reset"]')?.addEventListener('click', () => {
            state.matPanels = ['A', 'B'];
            state.matActiveTab = 'A';
            state.matRows = createDefaultMatDimensionMap();
            state.matCols = createDefaultMatDimensionMap();
            state.matCellValues = {};
            const exprEl = byId('matExpr');
            if (exprEl) exprEl.value = '';
            renderMatrixPanel();
        });
    }

    function init() {
        if (!byId('calculator-overlay')) return;
        renderLGSMatrix();
        renderMatrixPanel();
        syncCalculatorInputMode();
        syncBinomPreview();
        outputApi.setText('0', { headline: 'Bereit' });
        markResultFresh('');
        const restoredPopupState = restoreCalculatorPopupState();
        bindEvents();
        window.addEventListener('pagehide', saveStoredCalculatorPopupState);

        if (!restoredPopupState) {
            updateModePicker(state.activeMode);
            setStandardTool(state.activeStandardTool, { focus: false });
            setStandardToolView('overview', { focus: false });
        }

        window.restoreCalculatorPopupState = restoreCalculatorPopupState;
        window.clearStoredCalculatorPopupState = clearStoredCalculatorPopupState;
        focusMainInputForCurrentDevice();
    }

    // Schnittstelle für Module außerhalb des Rechners (z. B. Spracheingabe).
    // Alle Aktionen beziehen sich auf den Main-Input.
    window.CalculatorApi = {
        insert(text) {
            insertIntoMainInput(String(text || ''));
        },
        setInput(text) {
            setMainInputValue(String(text || ''), { focusMainInput: true });
        },
        getInput() {
            return String(getMainInput()?.value || '');
        },
        execute() {
            executeMainInput();
        },
        clear() {
            setActiveInput(getMainInput());
            clearActiveInput();
        },
        backspace() {
            setActiveInput(getMainInput());
            backspaceActiveInput();
        },
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
