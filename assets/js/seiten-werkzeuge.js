// Rechner und Blatt auf Seiten ohne Werkzeugleiste: Einträge im Menü „⋮“ (_includes/leiste.html).
// Beide öffnen die Werkzeug-Spalte (_includes/calculator.html, dock.js); auf Modulseiten übernimmt das ui/tool-panel.js.
// Der Stift (pen-overlay.js) wird erst mit dem Blatt geladen und wirkt hier nur auf dem Blatt.
(() => {
    const skript = document.currentScript;
    const $ = (id) => document.getElementById(id);
    const knoepfe = Array.from(document.querySelectorAll('[data-seitenwerkzeug]'));
    const overlay = $('calculator-overlay');
    const rechner = overlay.querySelector('.calculator-container');
    const schmal = window.matchMedia('(max-width: 699.98px)');
    const offen = () => overlay.classList.contains('open');
    let aktiv = 'rechner';
    let stift = null;

    function zeigeStand() {
        knoepfe.forEach((knopf) => knopf.setAttribute('aria-pressed', String(offen() && knopf.dataset.seitenwerkzeug === aktiv)));
    }

    function stiftAn() {
        stift ??= import(skript.dataset.stift).catch((fehler) => {
            stift = null;
            console.warn('MatheChecks: Der Stift konnte nicht geladen werden.', fehler);
        });
        stift.then(() => { if (offen() && aktiv === 'blatt') window.dispatchEvent(new Event('pen:blatt')); });
    }

    function waehle(werkzeug) {
        if (offen() && aktiv === werkzeug) { window.toggleCalculatorOverlay(false); return; }
        const blatt = werkzeug === 'blatt';
        aktiv = werkzeug;
        rechner.hidden = blatt;
        $('toolRef').hidden = !blatt;
        $('toolRefBody').hidden = true;
        $('toolRefBlatt').hidden = !blatt;
        $('toolRefLeeren').hidden = !blatt;
        $('toolRefTitle').textContent = 'Blatt';
        // Das Blatt ist flüchtig: die nächste Seite soll nicht stattdessen den Rechner öffnen
        window.toggleCalculatorOverlay(true, { merken: !blatt });
        if (blatt) stiftAn(); else window.dispatchEvent(new Event('pen:aus'));
        zeigeStand();
    }

    knoepfe.forEach((knopf) => knopf.addEventListener('click', () => waehle(knopf.dataset.seitenwerkzeug)));
    $('toolRefClose').addEventListener('click', () => window.toggleCalculatorOverlay(false));
    $('toolRefLeeren').addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('pen:leeren', { detail: { root: $('toolRefBlatt') } }));
    });
    window.addEventListener('calculator:visibility', () => {
        if (!offen()) window.dispatchEvent(new Event('pen:aus'));
        zeigeStand();
    });
    // Schmal fehlt der Platz für ein Blatt zum Schreiben
    schmal.addEventListener('change', () => {
        if (schmal.matches && offen() && aktiv === 'blatt') window.toggleCalculatorOverlay(false);
    });
    zeigeStand();
})();
