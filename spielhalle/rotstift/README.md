# Prototyp „Rotstift“

Dritter Arcade-MVP auf den Testfragen: Korrigieren statt Antworten, fürs Handy im Hochformat, ein Stapel dauert etwa drei Minuten. Ohne Zeitdruck, über die Spielhalle erreichbar, sonst ohne Anbindung an die Plattform. Idee, Spielregeln und didaktischer Sinn stehen in `docs/plattform/spiele.md` (Abschnitt „Prototyp: Rotstift“); diese Datei beschreibt nur den Aufbau.

Diese README ist eine Landkarte, keine Nacherzählung des Codes. Bei Umbauten am Prototyp mitpflegen: Phasen, Stellschrauben, Abschnitte.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das ganze Spiel: CSS, HTML-Gerüst, JavaScript. Lädt MathJax und die Schrift Shantell Sans vom CDN (jsDelivr) und `../stoff.js`; das Hauptskript ist ein Modul und wartet mit `await Stoff.lade()` auf die Fragen. |

Den Stoff wählt die Spielhalle (`spielhalle/README.md`). Das Spiel bekommt ihn als `?stoff=…` und lädt die Fragen zur Laufzeit aus `test/` (Fragen mit `"kurz": false` bleiben draußen, `vorlage`/`varianten` werden durchgereicht, Format: `test/README.md`). Ohne Stoff in URL und Browser geht es zur Spielhalle. Läuft nur über einen Webserver (Jekyll), nicht per Doppelklick.

## Aufbau von `index.html`

Das Skript ist durch Kommentarblöcke in vier Abschnitte geteilt.

**1. Reine Logik (ohne DOM, am Anfang).**

- `fassung(q)`: wie in den anderen Hüllen (Variante ziehen).
- `einzelnBeurteilbar(q)`: nimmt Fragen heraus, die ihre Auswahl vergleichen („Welcher der vier Graphen …“) und sich mit einer einzelnen Antwort nicht beurteilen lassen (`BRAUCHT_AUSWAHL`).
- `zieheZettel(check, benutzt, gesehen, falsch)`: Frage wählen (selten gesehene bevorzugt), eine Antwort zeigen. Bei `falsch` einen der drei Distraktoren, dazu die Stufe 2, die Korrektur: Auswahl sind die richtige Antwort und die beiden übrigen Distraktoren. Der `fehler`-Text des gezeigten Distraktors ist die Auflösung.
- `baueStapel(checks, benutzt, gesehen, n, folge)`: 12 Zettel, Checks aus `folge` (`Stoff.reihum`, läuft über die Stapel einer Sitzung weiter, sodass bei mehr als 12 Checks der nächste Stapel die übrigen bringt), 5 bis 7 davon falsch.
- `bewerteUrteil`, `bewerteStufe2`, `maxPunkte`, `rang`: Wertung.
- `tafel(zuege)`, `quoten(t)`, `tendenz(t)`: Vier-Felder-Tafel der eigenen Korrektur in der Reihenfolge `[A∩B, A∩B̄, Ā∩B, Ā∩B̄]` (A: Antwort falsch, B: angestrichen; Aufbau wie in `docs/inhalte.md`), daraus $P_A(B)$, $P_{\overline{A}}(B)$, $P_B(A)$ und die Tendenz streng/milde.
- `simuliereStapel(checks, wissen, sonst)`, `selbsttest(lernbereiche)`: ganze Stapel ohne Oberfläche.

Die Logik ist am Dateiende als `module.exports` verfügbar; Teil 2 bis 4 laufen nur, wenn es ein `document` gibt.

**2. Zustand und Ablauf.** `G` hält den Stapel (`stapel`, `i`, `phase`, `punkte`, `serie`, `zuege`, `max`, `zaehlt`). `merk` ist der gespeicherte Stand.

| `G.phase` | Was passiert | Weiter durch |
|---|---|---|
| (Menü) | Regeln und gewählter Stoff (nur Anzeige) | `neuerStapel()` |
| `urteil` | Zettel liegt oben: abhaken oder anstreichen | `urteile(angestrichen)` |
| `stufe2` | nur nach richtig angestrichenem Fehler: korrigieren (richtige Antwort aus drei) | `waehle(i)` |
| `rueck` | Rotstift am Rand (Fehlertext, richtige Antwort). Zu Recht abgehakt: läuft nach 1 s weiter, sonst wartet das Spiel | `weiter()` |
| `wechsel` | Zettel fliegt vom Stapel | Zeitgeber → `urteil` oder `beende()` |
| `finale` | Auswertung | `zeigeFinale()` |

**3. Darstellung.** Alles HTML und CSS, kein Canvas. `zeigeZettel()` schreibt den Zettel, `schreibeRand()` die Randnotizen, `hud()` Fortschritt, Punkte und Serie, `maleFuss()` den Fuß je Phase (Urteilsknöpfe, Stufe 2, Weiter). Kringel und Haken sind SVG-Pfade, die per `clip-path` aufgedeckt werden; gezeichnet wird immer die Wahrheit (Kringel bei falscher, Haken bei richtiger Antwort). Wischen läuft über Pointer-Ereignisse am Zettel.

**4. Menü und Auswertung.** `zeigeMenu()`, `zeigeFinale()` (Punkte und Rang, Vier-Felder-Tafel, „Die Idee dahinter“, Listen der Fehlurteile, Links ins Training), `maleTafel(t, mitZetteln)` (Tafel, beide Quoten als Balken, Urteil; umschaltbar zwischen diesem Stapel und allen Stapeln). Ganz am Ende: Start und Sprungmarken.

## Stellschrauben

| Wo | Was |
|---|---|
| `ZETTEL_JE_STAPEL` | Länge eines Stapels (12) |
| `ANTEIL_FALSCH` | Spanne für den Anteil falscher Antworten (0,42 bis 0,58, also 5 bis 7 von 12) |
| `PUNKTE` | Urteil 10, Serienzuschlag 2 je Zettel bis +10, Stufe 2 15, Fehlalarm −5. Der Abzug hält „alles anstreichen“ auf dem Niveau von Würfeln. |
| `RAENGE` | Titel nach Anteil an der erreichbaren Punktzahl |
| `BRAUCHT_AUSWAHL` | Welche Fragen ausgelassen werden |
| `tendenz()` | Ab welchem Unterschied die Korrektur als streng oder milde gilt (2 Fehlurteile) |
| `maleTafel()` | Schwellen für das Urteil zum Abstand der Quoten (75, 40, 10 Prozentpunkte) |

## Bedienung

Wischen nach rechts oder Knopf „Stimmt“ (Pfeil rechts, S): abhaken. Wischen nach links oder Knopf „Fehler“ (Pfeil links, F): anstreichen. Stufe 2: Tippen oder 1–3. Weiter: Knopf, Enter oder Leertaste. Ton: M oder Knopf oben rechts.

## Speicher

Ergebnis je Stapel über `assets/js/spielstand.js` (Format `arcade:rotstift`: Punkte, vier Felder, Treffer je Check; im Browser und mit Konto in Supabase); Bestwert, Zahl der Stapel und die Tafel über alle Stapel werden daraus berechnet. Nur im Browser: `localStorage`, Schlüssel `rotstift-proto-v1`: `gesehen` (wie oft jede Frage gestellt wurde, Schlüssel `<check_id>#<Index>`), `ton`.

## Prüfen

- Sprungmarken hängen an die Adresse mit Stoff, z. B. `/spielhalle/rotstift/?stoff=zufallsgroessen:1-5;binomialverteilung:1,3,4#finale`.
- `index.html#test`: Selbsttest ohne Oberfläche. Zieht jede Frage mehrfach als falschen Zettel und prüft die Stufe 2, nennt ausgelassene Fragen und spielt je 2 000 Stapel für acht Strategien (würfeln, alles anstreichen, alles abhaken, 50 %, 75 %, 100 % Wissen).
- `index.html#spiel`: ohne Menü in den ersten Stapel. `#korrektur`: Der erste Zettel steht schon in Stufe 2.
- `index.html#auto`: spielt einen Stapel automatisch bis zur Auswertung; `#auto=7` hält vor Zettel 7.
- `index.html#finale`: ausgewürfelter Stapel, direkt zur Auswertung. `#auto`, `#finale` und `#korrektur` zählen nicht für den Speicher.
- Bisher geprüft: Selbsttest (alle Zettel in Ordnung; Würfeln, alles anstreichen und alles abhaken liegen bei 22 bis 23 % der Punkte, 75 % Wissen bei 72 bis 75 %), automatischer Durchlauf im Browser bei 390 × 844 ohne Fehler in der Konsole, Bildschirmfotos von Menü, Zettel, Stufe 2 und Auswertung. Nicht geprüft: Wischen am echten Handy, Ton, Spiel mit Lernenden.
- Stand 2026-12-20 (Umzug in die Spielhalle, Stoff aus der URL): Menü, `#finale` und `#spiel` mit zwei Lernbereichen im Browser geprüft, Links ins Training zeigen auf die Seite des jeweiligen Lernbereichs.

## Bekannte Lücken

- Die `fehler`-Texte sind nur noch Auflösung am Rand. Eine frühere Fassung ließ den Fehler unter den drei Texten der Frage benennen; das war zu schwer (zwei Texte gehören zu Antworten, die man nicht sieht, und die Texte sind knappe Autorennotizen) und ist gestrichen. In der Finanzmathematik sind die Texte Korrekturhinweise statt Fehlerbenennungen, einzelne sind vage („Vorzeichenfehler“).
- `BRAUCHT_AUSWAHL` ist eine Heuristik über den Wortlaut. Sauberer wäre eine Kennzeichnung in den Testdateien. Nicht erfasst ist z. B. Differentialrechnung Check 6, Frage 4 („An welcher Stelle verläuft der Graph am steilsten?“).
- 12 Zettel sind für die Quoten der Vier-Felder-Tafel eine kleine Stichprobe; die Auswertung sagt das und bietet die Tafel über alle Stapel an.
- Je Check fällt in einem Stapel höchstens ein Zettel an, wenn viele Checks gewählt sind; die Liste „Hier nachlegen“ beruht dann auf einzelnen Fehlurteilen.
- Keine Anbindung an die Plattform; die Links führen auf die Trainingsseite des Lernbereichs, nicht zum Check.
