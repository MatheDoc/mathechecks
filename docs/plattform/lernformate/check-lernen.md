# Neu lernen (`check-lernen`)

## Dokumentstatus

Stand 2026-12-07. Format-Dokument zum Zielbild in `../lernformate.md` (Schichten, Player, Regler, Stationen). Dort steht, was für alle Formate gilt; hier steht nur, was Neu lernen ausmacht. Abschnitt **Offene Fragen** ist Diskussionsgrundlage, nicht entschieden.

Prototyp gebaut, noch nicht verlinkt (siehe **Umsetzung**). Oberfläche „Neu lernen“, intern `check-lernen`.

## Zweck

Neuen Stoff eines Checks so erarbeiten, dass man am Ende eine Standardaufgabe des Checks zum ersten Mal selbst löst. Es ist der Einstieg in einen Check und der Weg, den Suche, Lernbereichsseite und Lehrkraft-Links standardmäßig öffnen.

| Angabe | Festlegung |
|---|---|
| Lernziel | Eine Standardaufgabe des Checks erstmals selbst lösen |
| Auswahl | Genau ein Check |
| Reihenfolge | Video (zuschauen) → Warm-Up (Idee, Zuschauen, Mitmachen) → Training (selbst rechnen) |
| Ende | Nach der ersten vollständig bearbeiteten Trainingsaufgabe; eine zweite wird angeboten, nicht verlangt. Kein hartes Tor: Der Abschluss ist immer erreichbar, auch nach Überspringen |
| Abschluss | „Check erarbeitet“, wenn mindestens eine Teilaufgabe selbst gelöst wurde, sonst „Einheit beendet“; Trainingsergebnis; Hinweis, dass der Kompetenznachweis (Test) später in Festigen kommt |
| Anschluss | Nächster Check neu lernen oder (später) Festigen |

Dauer je nach Check etwa 15–25 Minuten.

## Didaktische Grundlage

- **Video zuerst**, weil es der niedrigschwelligste Einstieg ist. Die Videos beginnen direkt mit der Frage „Wie mache ich …?“; die Idee steht im Warm-Up (Orientierung). Eine vorgeschaltete Einblendung (z. B. Kompetenztext) ist möglich, aber nicht nötig (entschieden 2026-12-05).
- **Fading** (vom ausgearbeiteten Beispiel zur eigenen Lösung): zuschauen (Video, Warm-Up-Phase Zuschauen), ergänzen (Warm-Up-Phase Mitmachen, Lücken im Lösungsweg), selbst lösen (Training). Die Hilfe nimmt von Schritt zu Schritt ab, die eigene Leistung zu.
- **Inhaltliche Voraussetzung:** Video und Warm-Up zusammen bereiten ausreichend auf eine typische Trainingsaufgabe vor (Regel in `docs/inhalte.md`, „Vorbereitung aufs Training“). Spezialfälle einzelner Varianten müssen nicht abgedeckt sein. Video, Warm-Up (Zuschauen) und Beispiel nutzen dasselbe Musterbeispiel; Variation bringen Mitmachen und Training. Dass man im Warm-Up kurz nach dem Video eine gleiche oder ähnliche Frage noch einmal beantwortet, ist gewollt und didaktisch vertretbar (entschieden 2026-12-05).
- **Kein Test direkt danach.** Unmittelbar nach dem Training misst er vor allem das Kurzzeitgedächtnis; er gehört ans Ende von Festigen.
- **Abschluss ist ein Ereignis, kein Kompetenznachweis.** „Check erarbeitet“ heißt „ich habe den Weg einmal ganz gemacht“, nicht „ich kann es“. Die Oberfläche formuliert entsprechend.

## Ablauf

| Schritt | Modul | Rolle im Fading | Fertig, wenn | Übergang |
|---|---|---|---|---|
| Video | `video` | zuschauen | Video bis zum Ende gesehen | Countdown „Weiter zum Warm-Up“ |
| Warm-Up | `warmup` | Idee, zuschauen, mitmachen | letzte Karte erreicht (Abschlussbereitschaft des Moduls) | Countdown „Weiter zum Training“ |
| Training | `training` | selbst rechnen | jede Teilaufgabe gelöst oder aufgedeckt | kein Countdown; „Weiter zum Abschluss“ |
| Abschluss | – | Rückmeldung | – | Anschluss-Knöpfe |

- Player-Zeile: ein Streifen je Schritt, der sich mit dem Fortschritt im Modul füllt (Video: Abspielstand; Warm-Up: fertige Karten, wie die Punkte im Kartenkopf; Training: erledigte Teilaufgaben). „Weiter zum …“ erscheint erst nach dem Fertig-Ereignis; einen Knopf „Überspringen“ gibt es nicht. Die Schritte sind über die Streifen frei wählbar, ohne Sperren; nach vorn übergangene gelten als übersprungen.
- Regler: Werkzeugleiste je laufendem Modul; im Training Abschluss „meldet an das Format“ (`freeComplete: false`), im Warm-Up kein eigenes Popup. Alle Ereignisse tragen `context_key = check-lernen`.

## Ausbaustand und Ersatzwege

Der Ausbaustand wird aus den Daten abgeleitet, nicht gepflegt.

Ziel ist, dass jeder Lernbereich Video und Warm-Up zu allen Checks bekommt. Bis dahin gilt der Ersatzweg pragmatisch; Neu lernen wird auch ohne beides angeboten (entschieden 2026-12-05).

| Vorhanden | Ablauf | Checks (2026-12-05, von 135) |
|---|---|---|
| Video und Warm-Up | Video → Warm-Up → Training | 58 |
| nur Warm-Up | Warm-Up → Training | 18 |
| nur Video | Video → Beispiel und Tipps → Training | 1 |
| keins von beiden | Beispiel und Tipps → Training | 58 |

Vollständig ausgebaut sind Binomialverteilung, Hypothesentests, Lineare Gleichungssysteme, Matrizenrechnung, Mehrstufige Produktionsprozesse, Ganzrationale ökonomische Funktionen, Produktlebenszyklus sowie die Finanzmathematik. Ganz ohne Video und Warm-Up sind u. a. Lineare und Quadratische Funktionen, Regression, Mehrstufige Zufallsexperimente, Zufallsexperimente und Wahrscheinlichkeiten.

## Abschluss und Anschluss

Aufbau wie in allen Formaten (gemeinsamer Abschlussbildschirm des Players, siehe `../lernformate.md`, „Player“). Formatspezifisch sind nur die Inhalte:

- **Ereignis:** „Check erarbeitet“, wenn das Training fertig ist und mindestens eine Teilaufgabe selbst gelöst wurde (ohne „Alle Lösungen zeigen“). Sonst „Einheit beendet“. Nur „erarbeitet“ wird gespeichert und trägt später die Station „Gelernt“.
- **Dein Durchlauf**, eine Zeile je Schritt mit einem Wert: Video (angesehen / angefangen / übersprungen), Warm-Up (Anteil der Schritte auf Anhieb), Training (Quote dieser Einheit). Die Trainingsquote ist der Taskscore je Aufgabe (`quoten.md`), bei mehreren Aufgaben in der Einheit deren Mittel; Aufgaben mit „Alle Lösungen zeigen“ zählen wie auf dem Server nicht. Mit Konto liefert der Server den Taskscore, ohne Konto rechnet der Player ihn nach derselben Formel aus den Feldversuchen (Versuchsabzug 0,5). Keine Check-Quote-Zeile, aber mit Konto die Tendenzzeile „Check-Quote vorher → nachher“ über alle Trainingsaufgaben der Einheit (siehe `../lernformate.md`).
- **Wie geht es weiter?** Der Anschluss legt den kleinsten sinnvollen Schritt nahe, statt zu sperren:

| Lage | Empfehlung | Hauptknopf | daneben |
|---|---|---|---|
| Training übersprungen | eine Aufgabe selbst rechnen, erst dann erarbeitet | Zum Training | – |
| nichts selbst gelöst oder alle Lösungen eingeblendet | neue Aufgabe, solange der Lösungsweg frisch ist | Neue Aufgabe rechnen | – |
| erarbeitet, aber Lösung aufgedeckt oder unter 80 % | zweite Aufgabe; ggf. Übersprungenes nachholen | Noch eine Aufgabe | Nächster Check |
| erarbeitet, alles selbst, ab 80 % | Festigen mit Abstand | Nächster Check (am Ende des Lernbereichs: Zum Lernbereich) | Noch eine Aufgabe |

Fußzeile: „Zum Lernbereich“, „Von vorn beginnen“. Sobald Festigen gebaut ist, verweist der Anschluss darauf.

### Gezielt Teilaufgaben wiederholen (geprüft 2026-12-05, nicht umgesetzt)

Idee: nach dem Training nur die Teilaufgaben noch einmal rechnen, die nicht selbst gelöst wurden, mit neuen Zahlen. Befund in den Aufgabensammlungen:

| Aufbau der Sammlung | Anzahl (von 145) |
|---|---|
| parallel: Teilaufgabe *i* hat in jeder Aufgabe denselben Wortlaut bis auf Zahlen | 48 |
| gleiche Zahl an Teilaufgaben, Wortlaut variiert (z. B. Sachkontexte) | 64 |
| nur eine Teilaufgabe | 30 |
| ungleiche Zahl an Teilaufgaben | 3 |

- Die Permutation (`questionOrder: shuffle`, 70 von 135 Checks) ist lösbar: Die Mischung ist mit einem Seed reproduzierbar und lässt sich auf den Index in der JSON zurückführen.
- Das eigentliche Hindernis: Nur in einem Drittel der Sammlungen ist sicher, dass Teilaufgabe *i* in einer anderen Aufgabe dieselbe Kompetenz abfragt. Verlässlich ginge es erst mit einer Kennung je Teilaufgabe aus dem Generator (Arbeitstitel `typ`), also einer Änderung am Aufgabenformat.
- Pragmatische Zwischenlösung wäre, dieselbe Aufgabe mit zurückgesetzten Teilaufgaben noch einmal zu rechnen; didaktisch schwächer (gleiche Zahlen, Lösung gerade gesehen). Bis zur Entscheidung bleibt „Noch eine Aufgabe“ (neue, vollständige Aufgabe).

## Konto

Läuft vollständig ohne Konto. Ohne Konto gibt es keine Quoten im Abschluss („bearbeitet, Quote nur mit Konto“); der Fortschritt der Einheit liegt im Browser. Mit Konto zählen alle Aktivitäten wie in der Bibliothek (Gutschrift, Quoten, XP).

## Bedienung und Gestaltung

Ziel ist eine professionelle, sofort verständliche Bedienung (Maßstab: Fremde überzeugen sich in der ersten Minute). Was für alle Formate gilt (Player-Zeile, Übergänge, Abschluss), steht in `../lernformate.md`.

- **Einstieg:** Die Einheit beginnt direkt mit dem Video, ohne Vorschaltseite.
- **Fokus:** Während der Einheit keine Kopfzeile der Seite; oben nur ✕, Streifen und „Weiter“.
- **Orientierung:** Streifen je Schritt, die sich mit dem Fortschritt füllen (Vorbild: `docs/prototypen/lernformate/`); Fortsetzen am letzten Schritt.
- **Kein Hängenbleiben:** Jeder Schritt lässt sich überspringen, der Abschluss ist immer erreichbar; Übersprungenes wird im Abschluss benannt und der Anschluss empfiehlt den fehlenden Schritt.
- **Ehrliche Rückmeldung:** Ereignis nach dem, was wirklich passiert ist („Einheit beendet“ statt „Check erarbeitet“, wenn nichts selbst gelöst wurde), ohne Tadel.
- **Ein Hauptknopf** im Anschluss; alles andere sekundär.
- **Barrierefreiheit (Grundlage):** Fokus springt beim Schrittwechsel auf die neue Aktivität und im Abschluss auf die Überschrift; Schrittwechsel, Countdown und Abschluss werden über eine Live-Region angesagt; Schritt, Position und „erledigt“/„übersprungen“ der Streifen auch für Screenreader; Ergebnis-Töne zusätzlich als Text; Countdown anhaltbar, ohne Animation bei `prefers-reduced-motion`.
- **Offen für Strang D:** Abschluss auf breiten Bildschirmen (heute linksbündig mit viel Leerraum rechts), Gestaltung der Ergebniszeilen, motivierende Wirkung von „Check erarbeitet“.

## Umsetzung

- Seite `/lernen.html?format=check-lernen&check_id=…` (`lernen.md`, `_includes/module/lernen-content.html`); ohne `check_id` Auswahl per `?lernbereich=…` bzw. der Lernbereiche.
- Player und Format: `assets/js/modules/lernen.js` (`createCheckLernenFormat`), Stil `assets/css/lernen.css`; Module liefern Einzelkarten über `renderVideoCardForCheck`, `renderWarmupForCheck`, `renderTrainingCardForCheck`.
- Warm-Up-Daten je Lernbereich als JSON: `lernbereiche/<gebiet>/<lb>/warmup-data.json` (Stub, Layout `_layouts/warmup-data.html`, Quelle bleibt `_data/warmup/`). Neuer Lernbereich → Stub anlegen.
- Übergang: `startCountdown` (sich füllender Weiter-Knopf, 8 s, mit ✕ anhaltbar, stoppt auch bei Interaktion, wartet bei Video-Vollbild) nach Videoende und fertigem Warm-Up. Training fertig ohne Haken, wenn jede Teilaufgabe gelöst oder aufgedeckt ist.
- Fortschritt im `localStorage` (`mathechecks.lernen.v1`, Schlüssel `check-lernen:<check_id>`): Status je Schritt (`done` / `skipped`), Ergebnisse je Schritt, aktueller Schritt, `finishedAt` (letzter Abschluss), `erarbeitet` (einmal gesetzt, sinkt nicht).
- Training meldet `onReady(rates, task)`: Quoten (nur mit Konto) und Teilaufgaben-Ergebnis (`correctCount`, `revealedCount`, `checkableCount`, `solutionsRevealedGlobally`).
- Abschluss: `buildCheckLernenFinish` liefert das Modell, `renderFinishScreen` (Player, formatunabhängig) zeichnet es.
- Freies Springen behält den Stand: Jede Aktivität bleibt nach dem ersten Aufruf ausgeblendet im Dokument (Warm-Up-Karte, Trainingseingaben, Videoposition); nach Neuladen beginnt der Schritt neu.

## Offene Fragen

1. **Gezielt Teilaufgaben wiederholen:** wünschenswert, aber nicht überall möglich: Teilaufgaben hängen teils voneinander ab, und eine neue Zufallsaufgabe kann andere Teilfragen bringen (mal passt die Variante genau, mal nicht). Je Aufgabensammlung prüfen, wo es geht (Befund oben); bis dahin „Noch eine Aufgabe“ (Stand 2026-12-07).
2. **Verdeckte Wiederholung zum Einstieg:** ein bis zwei Abruffragen zum vorigen Check (Player-Funktion laut Konzept), sobald der Kurzfragen-Pool steht?
3. **Abschluss und Anschluss nach Ergebnissen:** Wie Ereignis und Empfehlung von den einzelnen Ergebnissen abhängen (heute 80 % bzw. „Lösung aufgedeckt“ als Grenze für „Noch eine Aufgabe“), wird formatübergreifend grundsätzlich diskutiert (`../lernformate.md`, Nächste Schritte, Strang A); bis dahin bleibt der jetzige Bildschirm.
