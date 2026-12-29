// Leiste und Menüs aller Seiten (_includes/leiste.html, assets/css/rahmen.css).
(() => {
    const html = document.documentElement;
    const knopf = document.querySelector('[data-leiste-knopf]');
    const { setze, form, schluessel } = window.mcLeiste;
    const offen = () => (form() === 'oben' ? html.classList.contains('leiste-auf') : form() === 'breit');

    function zeigeStand() {
        const text = `${knopf.dataset.leisteKnopf} ${offen() ? 'einklappen' : 'ausklappen'}`;
        knopf.setAttribute('aria-expanded', String(offen()));
        knopf.setAttribute('aria-label', text);
        knopf.title = text;
    }

    function klappe(auf) {
        if (form() === 'oben') {
            html.classList.toggle('leiste-auf', auf);
            if (auf) document.querySelector('.leiste__inhalt [aria-current]')?.scrollIntoView({ block: 'nearest' });
        } else {
            try { localStorage.setItem(schluessel, auf ? 'breit' : 'schmal'); } catch { /* gilt dann nur bis zum Neuladen */ }
            setze();
            window.dispatchEvent(new Event('resize')); // Diagramme neu messen
        }
        zeigeStand();
    }

    knopf.addEventListener('click', () => klappe(!offen()));
    window.addEventListener('leiste:form', zeigeStand);
    zeigeStand();
    // Aktuellen Eintrag in einer langen Liste zeigen
    if (form() !== 'oben') document.querySelector('.gebiet [aria-current]')?.scrollIntoView({ block: 'nearest' });

    const zu = () => { if (form() === 'oben' && offen()) klappe(false); };
    document.querySelector('[data-leiste-zu]').addEventListener('click', zu);
    document.getElementById('leiste').addEventListener('click', (event) => { if (event.target === event.currentTarget) zu(); }); // Schleier über der Kopfzeile

    // Gesperrte Einträge führen nirgendwohin; eine Wahl schließt die aufgeklappte Leiste
    document.addEventListener('click', (event) => {
        const link = event.target.closest('.leiste a, .kopfmenue a, .modulwahl a, .tool-rail a');
        if (!link) return;
        if (link.getAttribute('aria-disabled') === 'true') { event.preventDefault(); event.stopPropagation(); }
        else if (link.closest('.leiste__inhalt')) zu();
    }, true);

    // Schmale Leiste: Name neben dem Symbol (Maus und Tastatur)
    const tipp = document.createElement('div');
    tipp.className = 'leiste-tipp';
    tipp.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tipp);
    const zeigeTipp = (event) => {
        const wahl = event.target.closest?.('.weg');
        const an = Boolean(wahl) && form() === 'schmal';
        tipp.classList.toggle('ist-an', an);
        if (!an) return;
        const r = wahl.getBoundingClientRect();
        tipp.textContent = wahl.querySelector('span').textContent;
        tipp.style.left = `${r.right + 12}px`;
        tipp.style.top = `${r.top + r.height / 2}px`;
    };
    const leiste = document.getElementById('leiste');
    leiste.addEventListener('pointerover', (event) => { if (event.pointerType === 'mouse') zeigeTipp(event); });
    leiste.addEventListener('focusin', (event) => { if (event.target.matches(':focus-visible')) zeigeTipp(event); });
    ['pointerleave', 'focusout', 'click'].forEach((name) => leiste.addEventListener(name, () => tipp.classList.remove('ist-an')));

    // Aufklappmenüs (Menü, Stufe, Eingabehilfen des Rechners): immer nur eins, zu bei Klick daneben und Escape
    const menues = Array.from(document.querySelectorAll('details[data-menue]'));
    menues.forEach((menue) => {
        menue.addEventListener('toggle', () => {
            if (!menue.open) return;
            menues.forEach((anderes) => { if (anderes !== menue) anderes.open = false; });
            // Check- und Modulwahl: beginnen unter ihrem Knopf, ragen aber nie rechts aus dem Fenster
            const liste = menue.querySelector('.checkmenue__liste, .modulwahl');
            const gewaehlt = liste?.querySelector('[aria-current]');
            if (gewaehlt) liste.scrollTop = gewaehlt.offsetTop - (liste.clientHeight - gewaehlt.offsetHeight) / 2;
            if (liste) liste.style.left = `${Math.min(0, html.clientWidth - 12 - liste.offsetWidth - menue.getBoundingClientRect().left)}px`;
        });
        menue.addEventListener('click', (event) => {
            if (event.target.closest('.menu__item, .tool-rail__btn, .kopfmenue a:not([aria-disabled="true"])')) window.setTimeout(() => { menue.open = false; }, 0);
        });
    });
    document.addEventListener('click', (event) => {
        menues.forEach((menue) => { if (menue.open && !menue.contains(event.target)) menue.open = false; });
    });
    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        const menue = menues.find((eintrag) => eintrag.open);
        if (menue) { menue.open = false; menue.querySelector('summary').focus(); }
        else if (form() === 'oben' && offen()) { klappe(false); knopf.focus(); }
    });
})();
