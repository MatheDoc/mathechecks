# Supabase lokal für MatheChecks

Diese Struktur ist der versionierte Supabase-Bestand für MatheChecks.

## Zweck

- `config.toml` enthält die lokale CLI-Konfiguration.
- `migrations/` enthält versionierte Schemaänderungen.
- `seed.sql` kann später für Testdaten genutzt werden.

## Lokaler Workflow

1. Supabase CLI installieren.
2. Docker Desktop oder eine Docker-kompatible Laufzeit installieren.
3. Im Repo `supabase start` ausführen.
4. Bei Bedarf mit `supabase db reset` die lokale Datenbank aus Migrationen neu aufbauen.
5. Änderungen am Datenmodell immer als neue Migration versionieren.

## Wichtige Befehle erklärt

### `supabase init`

Bedeutung in MatheChecks:

- Legt nur die lokale Supabase-Projektstruktur im Repo an.
- Erzeugt zum Beispiel `supabase/config.toml`.
- Verbindet nichts mit deinem echten Supabase-Projekt.
- Ändert noch nichts an einer Datenbank.

Für MatheChecks ist dieser Schritt bereits erledigt.

### `supabase link`

Bedeutung in MatheChecks:

- Verknüpft dieses lokale Repo mit deinem bereits angelegten Remote-Supabase-Projekt.
- Danach weiß die CLI, gegen welches gehostete Projekt Befehle wie `db push` oder `db pull` laufen sollen.
- Erst dieser Schritt stellt eine echte CLI-Verbindung zum Remote-Projekt her.

Wichtig:

- `link` deployt noch nichts.
- `link` allein erzeugt noch keine Tabellen im Remote-Projekt.

### `supabase start`

Bedeutung in MatheChecks:

- Startet den kompletten lokalen Supabase-Stack per Docker.
- Baut damit eine lokale Entwicklungsumgebung mit Datenbank, Auth, API und Studio auf.
- Auf diese lokale Umgebung werden dann die Migrationen aus `supabase/migrations/` angewendet.

Nutzen für MatheChecks:

- Wir testen Benutzerverwaltung, RPCs und RLS zuerst lokal.
- Fehler landen damit nicht direkt im echten Projekt.

### `supabase db reset`

Bedeutung in MatheChecks:

- Setzt die lokale Datenbank zurück und spielt alle Migrationen aus `supabase/migrations/` von vorne ein.
- Optional würden danach auch Seeds ausgeführt.

Nutzen für MatheChecks:

- Sehr gut, um zu prüfen, ob das MVP-Schema wirklich reproduzierbar ist.
- Wenn `db reset` sauber durchläuft, ist das ein gutes Zeichen, dass die Migrationen konsistent sind.

Wichtig:

- Das betrifft lokal die Datenbank im Docker-Stack.
- Das ist kein Befehl für das Remote-Projekt im normalen MVP-Workflow.

### `supabase db push`

Bedeutung in MatheChecks:

- Spielt die lokalen Migrationen in das verlinkte Remote-Supabase-Projekt ein.
- Ab CLI v3 zielt `db push` standardmäßig auf die lokale Datenbank; für das gehostete Projekt ist `--remote` nötig: `supabase db push --remote` (Trockenlauf: `--dry-run`, Stand prüfen: `supabase migration list --remote`). `deploy-remote.ps1` setzt das Flag selbst.
- Das ist der Schritt, der echte Tabellen, Funktionen und Policies im gehosteten Projekt anlegt oder ändert.

Windows-Hinweis für dieses Repo:

- Auf diesem Rechner liegt die CLI aktuell unter `C:\Users\fue\bin\supabase.exe` (v3.6.0, Update von Hand aus dem GitHub-Release) und nicht im globalen `PATH`.
- Für verlässliche Remote-Deploys gibt es deshalb zusätzlich das Repo-Skript `supabase/deploy-remote.ps1`.
- Typischer Aufruf: `& .\supabase\deploy-remote.ps1`
- Das Skript spielt zuerst offene Datenbankmigrationen ein und deployt danach die Edge Functions `recall-evaluate`, `feynman-evaluate` und `karte-hoeren`.
- Liegt die CLI nicht unter dem Standardpfad des angemeldeten Windows-Benutzers, wird sie explizit angegeben: `& .\supabase\deploy-remote.ps1 -SupabaseExe "C:\Pfad\zu\supabase.exe"`.

Wichtig:

- `db push` sollte erst nach lokalem Test mit `supabase start` und `supabase db reset` verwendet werden.
- Vor `db push` sollte das Repo per `supabase link` mit dem richtigen Remote-Projekt verbunden sein.
- `db push` ordnet Migrationen über ihren Zeitstempel-Präfix und den Remote-Migrationsverlauf zu. Bereits angewendete Migrationen werden nicht erneut ausgeführt; für jede Änderung wird eine neue SQL-Datei angelegt, bestehende Migrationen werden nicht nachträglich verändert.

## Empfohlene Reihenfolge für einen lokalen-first Workflow

1. `supabase init`
2. `supabase start`
3. `supabase db reset`
4. lokale Prüfung von Auth, RPCs und Schema
5. `supabase link`
6. `supabase db push --remote`

Hinweis:

Im aktuellen Projekt lief der MVP bewusst remote-first, weil Docker lokal noch fehlt.

## Aktueller Stand in diesem Repo

- `supabase init` und `supabase link` gegen das Remote-Projekt sind erledigt; `supabase start` geht erst mit Docker, das lokal fehlt. Gearbeitet wird remote-first.
- Was welche Tabelle und RPC leistet, steht in `docs/plattform/datenbank.md`; verbindlich sind die Migrationen (die neueste Definition gilt).
- `_config.yml` enthält `supabase_url`, `supabase_anon_key` und `supabase_oauth_providers` (aktuell `google`, `apple`); Topbar und `konto.html` lesen diese Werte zur Laufzeit. E-Mail-Link-, OAuth- und Recovery-Redirects führen auf `konto.html` zurück; lokal auf den Jekyll-Dev-Server unter `http://127.0.0.1:4001` bzw. `http://localhost:4001`.
- Schreibzugriffe laufen über RPCs statt über freie Tabellen-CRUDs.
- Die Lern-Session ist nur noch die Auswahl von Meine Checks (`/meine-checks/`): Name, Zieltermin, Lernbereiche, abgewählte Checks, gespeichert über `save_active_learning_session`. Feed, Session-Fortschritt, geteilte Sessions und Dashboard sind mit `migrations/20261221120000_feed_und_dashboard_entfernen.sql` entfernt; Flashcards und Retention schon mit `migrations/20261213120000_flashcards_und_retention_entfernen.sql`.
- Gehostete Auth-Einstellungen wie SMTP, Redirect-URLs und Rate Limits liegen im Supabase-Dashboard und nicht versioniert im Repo.

## Remote-first: Aktueller Stand

- Die Supabase Project URL ist in `_config.yml` verdrahtet.
- Der publishable anon key ist in `_config.yml` verdrahtet.
- Der Project Ref ist lokal per `supabase link` hinterlegt.
- Welche Migrationen im Remote-Projekt aktiv sind, zeigt `supabase migration list --remote`.
- Für weitere Remote-Deploys kann direkt `& .\supabase\deploy-remote.ps1` verwendet werden; das Skript führt Datenbankmigrationen und die beiden Edge-Function-Deploys aus. Falls nötig wird die CLI über `-SupabaseExe` explizit angegeben.
- Das SMTP-Setup für das gehostete Projekt wird im Supabase-Dashboard gepflegt.

Hinweis:

- `supabase_url` und `supabase_anon_key` werden im Jekyll-Configfile `_config.yml` hinterlegt und treiben die Frontend-Brücke.
- `supabase_auth_storage_key` fixiert den Browser-Speicherschlüssel der Session, damit ein Wechsel von `supabase_url` keine Logins verwirft.
- Der `service_role`-Key wird weder im Repo noch im Frontend benötigt.
- Das eigentliche CLI-Login zu Supabase sollte direkt im Terminal erfolgen, nicht über Chat.

## OAuth-Login mit Google und Apple

Die Konto-Seite rendert OAuth-Buttons für die Provider aus `_config.yml` unter `supabase_oauth_providers`.

Aktuell vorbereitet:

- `google`
- `apple`

Damit diese Buttons funktionieren, müssen die Provider zusätzlich im gehosteten Supabase-Projekt aktiviert werden. Das geschieht im Supabase-Dashboard unter `Authentication > Providers`.

Für jeden Provider werden benötigt:

- Provider aktivieren
- Client-ID eintragen
- Client-Secret im Dashboard hinterlegen
- Redirect-/Callback-URL beim Provider hinterlegen, typischerweise `https://<project-ref>.supabase.co/auth/v1/callback`
- Site URL und erlaubte Redirect URLs in Supabase weiter auf `konto.html` bzw. die produktive Domain abstimmen

Wichtig:

- OAuth-Secrets werden nicht ins Repo geschrieben.
- `_config.yml` steuert nur, welche Buttons im Frontend angezeigt werden.
- Die eigentliche Provider-Aktivierung bleibt eine gehostete Auth-Einstellung im Supabase-Dashboard.

## E-Mail-Vorlagen ohne supabase.co-Links

Die Standard-Vorlagen verlinken auf `{{ .ConfirmationURL }}`, also `https://<project-ref>.supabase.co/auth/v1/verify?...`. In Netzen, die `*.supabase.co` blockieren, funktionieren diese Links nicht. Stattdessen verlinken die Vorlagen direkt auf die Kontoseite; `assets/js/modules/konto.js` liest `token_hash` und `type` und bestätigt per `supabase.auth.verifyOtp(...)` (läuft über `supabase_url`).

Supabase-Dashboard → `Authentication > Emails > Templates` (Vorlagen im Repo: `supabase/templates/confirm.html` und `reset.html`, dort ist der Link bereits umgestellt):

**Confirm signup** – Link ersetzen durch:

```html
<a href="{{ .RedirectTo }}#token_hash={{ .TokenHash }}&type=email">E-Mail-Adresse bestätigen</a>
```

**Reset password** – Link ersetzen durch:

```html
<a href="{{ .RedirectTo }}#token_hash={{ .TokenHash }}&type=recovery">Neues Passwort festlegen</a>
```

Hinweise:

- `{{ .RedirectTo }}` ist die von `konto.js` übergebene Rücksprung-URL (`/konto.html?next=...`). Der Token steht bewusst im Hash, weil `RedirectTo` bereits Query-Parameter enthält.
- Die Rücksprung-URL muss unter `Authentication > URL Configuration > Redirect URLs` erlaubt sein (z. B. `https://www.mathechecks.de/konto.html**`), sonst setzt Supabase die Site URL ein.
- Bereits versendete Mails im alten Format funktionieren weiterhin.
- Nebeneffekt: Link-Scanner von Mailprogrammen verbrauchen den Token nicht mehr, weil die Bestätigung erst per JavaScript erfolgt.

## Bekanntes Problem: Netzwerke blockieren `*.supabase.co`

Beobachtet im Oktober 2026 im WLAN einer fremden Schule: Die Kontoseite meldet, dass der Anmeldedienst nicht erreichbar ist; über Handy-Hotspot funktioniert alles.

Ursache: Der DNS-Filter des Netzes beantwortet alle Adressen unter `*.supabase.co` mit „Name existiert nicht“ (auch Anfragen an 8.8.8.8/1.1.1.1 werden abgefangen). Das Supabase-Projekt selbst läuft normal.

Diagnose:

```powershell
Resolve-DnsName ysqpmtreljfdwtlvjzis.supabase.co        # schlägt im betroffenen Netz fehl
curl.exe "https://dns.google/resolve?name=ysqpmtreljfdwtlvjzis.supabase.co&type=A"   # liefert IPs → Filter bestätigt
```

Aktueller Umgang (bewusst schlank):

- Die Kontoseite zeigt eine verständliche Meldung mit Hinweis auf mobile Daten.
- Abhilfe im Einzelfall: Freischaltung von `*.supabase.co` durch die Schul-IT.

Falls das häufiger auftritt – möglicher Lösungsweg (nicht umgesetzt):

- Reverse Proxy unter eigener Domain (z. B. `api.mathechecks.de`), der Anfragen 1:1 an die Supabase-Projekt-URL weiterreicht; danach nur `supabase_url` in `_config.yml` umstellen. `supabase_auth_storage_key` sorgt dafür, dass bestehende Logins dabei erhalten bleiben.
- Eine getestete Variante (Deno Deploy, ca. 90 Zeilen Code plus Anleitung) liegt in Commit `23f4f94` unter `supabase/proxy/` und lässt sich mit `git show 23f4f94:supabase/proxy/main.ts` bzw. `git show 23f4f94:supabase/proxy/README.md` wiederherstellen.
- Vor einer Aktivierung bedenken: zusätzlicher Dienstleister im Datenfluss (Datenschutzerklärung ergänzen), zusätzliche Ausfallquelle. Google-Login läuft auch mit Proxy weiter über `*.supabase.co` (Abhilfe wäre Google Identity Services mit `signInWithIdToken`).

## Wichtig: `config.toml` vs. gehostetes Projekt

- `supabase/config.toml` steuert nur einen lokalen Supabase-Stack per Docker.
- Das gehostete Supabase-Projekt übernimmt Auth-Konfigurationen aus `supabase/config.toml`, wenn du sie explizit per `supabase config push` ins verlinkte Projekt überträgst.
- SMTP-, OAuth- und andere Secret-Werte bleiben dabei weiter gehostete Einstellungen und werden nicht automatisch aus dem Repo befüllt.
- Geheimnisse wie SMTP-Passwörter oder ein `service_role`-Key werden nicht ins Repo geschrieben.

## Minimales SMTP-Setup für das MVP

Für die aktuelle Benutzerverwaltung ist ein eigenes SMTP-Setup nötig, sobald du Recovery-Mails mehr als kurz antesten willst oder wieder mit E-Mail-Bestätigung arbeiten möchtest.

Wichtig für MatheChecks:

- Die eingebaute Supabase-Mailzustellung ist nur für frühe Tests gedacht.
- Ohne eigenes SMTP werden Mails nur an autorisierte Team-Adressen gesendet.
- Die eingebaute Mailzustellung ist stark limitiert, aktuell ungefähr 2 Mails pro Stunde projektweit.
- Mit eigenem SMTP setzt Supabase zunächst trotzdem ein vorsichtiges Limit von 30 Mails pro Stunde, bis du es unter `Authentication > Rate Limits` anpasst.

### Kleinster sinnvoller Weg

1. Einen einfachen SMTP-Anbieter anlegen.
2. Eine Absenderadresse oder Domain verifizieren.
3. In Supabase unter `Authentication > SMTP Settings` eigenes SMTP aktivieren.
4. Host, Port, Benutzername, Passwort und Absenderadresse eintragen.
5. Unter `Authentication > Rate Limits` das Mail-Limit prüfen.
6. Danach Recovery-Mails und gegebenenfalls reaktivierte E-Mail-Bestätigungen erneut über `konto.html` testen.

### Welche Daten du im Supabase-Dashboard brauchst

- `smtp_host`
- `smtp_port`
- `smtp_user`
- `smtp_pass`
- Absenderadresse, zum Beispiel `no-reply@...`
- optional ein sichtbarer Absendername wie `MatheChecks`

### Minimaler Dashboard-Pfad

1. Supabase-Projekt öffnen.
2. `Authentication` aufrufen.
3. `SMTP Settings` öffnen.
4. `Enable Custom SMTP` aktivieren.
5. SMTP-Zugangsdaten des Anbieters eintragen.
6. Änderungen speichern.
7. Unter `Authentication > URL Configuration` prüfen, dass die Redirect-URLs für `https://www.mathechecks.de/konto.html**`, `http://127.0.0.1:4001/konto.html**` und `http://localhost:4001/konto.html**` weiter stimmen.
8. Unter `Authentication > Rate Limits` prüfen, ob das aktuelle Mail-Limit zum Testen reicht.

### STRATO als minimaler SMTP-Provider

Wenn bereits ein STRATO-Postfach vorhanden ist, ist das für frühe MVP-Tests oft der schnellste Weg.

Typische Felder für Supabase:

- `smtp_host`: `smtp.strato.de`
- `smtp_port`: `465`
- `smtp_user`: vollständige STRATO-E-Mail-Adresse
- `smtp_pass`: Passwort des STRATO-Postfachs
- `Sender email`: dieselbe STRATO-Adresse oder ein dazugehöriger Alias
- `Sender name`: zum Beispiel `MatheChecks`

Hinweise:

- STRATO nutzt für den SMTP-Versand typischerweise SSL auf Port `465`.
- Als Benutzername wird üblicherweise die vollständige E-Mail-Adresse verwendet, nicht nur der lokale Teil vor dem `@`.
- Für kleine, kontrollierte Tests ist das ausreichend.
- Für höhere Versandmengen, bessere Logs und robustere Zustellbarkeit ist später ein dedizierter Transaktionsanbieter oft die bessere Wahl.

### Pragmatischer MVP-Rahmen

- Für das MVP reicht ein einzelner Absender wie `no-reply@...`.
- DKIM, SPF und DMARC sollten beim Anbieter sauber gesetzt sein, sobald eine echte Domain verwendet wird.
- Der `service_role`-Key ist dafür weiterhin nicht im Frontend nötig.
- Solange noch keine produktive Domain dahintersteht, ist dieses Setup nur für kontrollierte Tests gedacht.

### Was wir dafür nicht brauchen

- keinen lokalen Docker-Supabase-Stack
- keine zusätzliche Datenbankmigration
- keine Änderung am Frontend-Auth-Code
- keinen `service_role`-Key im Browser