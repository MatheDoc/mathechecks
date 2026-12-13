import { completeSessionStart } from "../platform/progress-client.js?v=20261213-ohne-flashcards";

export async function initStartModule({ lernbereich = "" } = {}) {
    const root = document.querySelector(".mod-start-content");
    if (!root || !lernbereich) return;

    // Start hat kein Bedienelement: Wer die Orientierung öffnet, hat sie durchgemacht (idempotent, ohne Popup).
    void completeSessionStart({ lernbereichSlug: lernbereich });
}
