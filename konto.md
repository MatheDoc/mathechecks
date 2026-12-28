---
layout: shell
title: Konto
description: Anmeldung, Registrierung, externe Anmeldung und Kontoverwaltung.
page_context: Konto
body_class: page-konto
published: true
noindex: true
permalink: /konto.html
module_script: /assets/js/modules/konto.js?v=20261227-bestaetigung
page_css: /assets/css/konto.css?v=20261228-titel
---

<div class="seite konto">
    <header class="seitenkopf">
        <h1 data-konto-title>Konto</h1>
        <p data-konto-intro hidden></p>
    </header>
    <p class="konto-meldung" role="status" data-konto-notice data-tone="neutral" hidden></p>

    <section class="konto-karte" aria-label="Anmelden oder registrieren" data-requires-supabase data-auth-view="signed-out" hidden>
        <div class="umschalter konto-wahl" role="group" aria-label="Anmelden oder registrieren" data-konto-auth-mode-switch>
            <button type="button" data-konto-auth-mode="login" aria-pressed="true">Anmelden</button>
            <button type="button" data-konto-auth-mode="register" aria-pressed="false">Registrieren</button>
        </div>

        <div class="konto-extern" data-konto-oauth-options hidden></div>
        <p class="konto-hinweis konto-hinweis--klein">Mit der Registrierung, auch bei der ersten Anmeldung mit Google, bestätigst du, dass du mindestens 16 Jahre alt bist und die <a href="/datenschutz.html" target="_blank" rel="noopener">Datenschutzerklärung</a> akzeptierst.</p>
        <div class="konto-oder" data-konto-email-divider hidden><span>oder mit E-Mail-Adresse</span></div>

        <form class="konto-form" data-konto-email-auth>
            <label class="feld">
                <span>E-Mail-Adresse</span>
                <input type="email" name="email" autocomplete="email" required />
            </label>
            <label class="feld">
                <span>Passwort</span>
                <input type="password" name="password" autocomplete="current-password" required minlength="6" data-konto-auth-password-input />
            </label>
            <label class="feld" data-konto-register-only hidden>
                <span>Benutzername (freiwillig)</span>
                <input type="text" name="display_name" autocomplete="nickname" maxlength="80" data-konto-auth-display-name-input disabled />
            </label>
            <button class="knopf knopf--haupt" type="submit" data-konto-auth-submit>Anmelden</button>
            <button class="konto-link" type="button" data-konto-password-forgot>Passwort vergessen?</button>
        </form>
    </section>

    <div class="konto-karten" data-requires-supabase data-auth-view="signed-in recovery" hidden>
        <div class="konto-aktionen" data-konto-normal-only>
            <a class="knopf knopf--haupt" href="/meine-checks/">Zu Meine Checks</a>
            <button class="knopf" type="button" data-konto-signout>Abmelden</button>
        </div>

        <section class="konto-karte" data-konto-normal-only>
            <h2>Anzeigename</h2>
            <p class="konto-hinweis">Mit diesem Namen begrüßt dich MatheChecks.</p>
            <form class="konto-form" data-konto-profile-update>
                <label class="feld">
                    <span>Name (freiwillig)</span>
                    <input type="text" name="display_name" autocomplete="nickname" maxlength="80" data-konto-display-name-input />
                </label>
                <button class="knopf" type="submit">Name speichern</button>
            </form>
        </section>

        <section class="konto-karte">
            <h2 data-konto-normal-only>Passwort ändern</h2>
            <p class="konto-hinweis" data-konto-password-card-copy></p>
            <form class="konto-form" data-konto-password-update>
                <label class="feld">
                    <span>Neues Passwort</span>
                    <input type="password" name="password" autocomplete="new-password" required minlength="6" />
                </label>
                <label class="feld">
                    <span>Neues Passwort wiederholen</span>
                    <input type="password" name="password_confirm" autocomplete="new-password" required minlength="6" />
                </label>
                <button class="knopf" type="submit">Passwort speichern</button>
            </form>
        </section>

        <details class="konto-karte" data-konto-normal-only>
            <summary>Konto löschen</summary>
            <p class="konto-hinweis">Dein Konto und alle damit verbundenen MatheChecks-Daten werden dauerhaft gelöscht. Das lässt sich nicht rückgängig machen.</p>
            <form class="konto-form" data-konto-delete>
                <label class="feld">
                    <span>Zur Bestätigung LÖSCHEN eingeben</span>
                    <input type="text" name="confirmation" autocomplete="off" required />
                </label>
                <button class="knopf knopf--gefahr" type="submit">Konto löschen</button>
            </form>
        </details>
    </div>
</div>
