# Nachhilfe (Prototyp)

Lernformat unter `/nachhilfe/`, Stand 2026-12-30: Prototyp zu vier Checks, seit 2027-01-02 zurückgestellt und nicht mehr in der Leiste links verlinkt (nur über die Adresse erreichbar), `noindex`. Nichts wird gespeichert.

**Idee:** Lernende geben Nachhilfe. Mika rechnet immer mit demselben Denkfehler. Man findet ihn, erklärt, wie es richtig geht, und sieht, ob die Erklärung wirkt. Geübt werden das Aufspüren von Fehlern und das Erklären, im Gespräch auch das Wählen aussagekräftiger Beispiele.

Zwei Formen zum Vergleich:

- **Gespräch** (alle vier Checks): Man stellt Mika Aufgaben, bis der Fehler auffällt.
- **Mikas Übungsblatt** (`&form=blatt`, bisher nur `binomial`): Mika schickt vier gelöste Aufgaben, man tippt eine falsche an.

| Datei | Inhalt |
|---|---|
| `index.html` | Seite (Layout `shell`); ohne `?check=` die Auswahl von Form und Check |
| `nachhilfe.js`, `nachhilfe.css` | Oberfläche und Ablauf, für beide Formen und alle Checks gleich |
| `logik.js` | Regeln ohne Oberfläche, für alle Checks gleich: Vermutung prüfen, Tipp, Gegenbeispiel |
| `checks/<id>.js` | alles, was einen Check ausmacht (siehe unten) |
| `ki.js` | freier Text: Aufruf der Edge Function `supabase/functions/nachhilfe-erklaeren` |
| `zahlen.js` | Zahlen in deutscher Schreibweise |
| `pruefe_logik.js` | prüft alle Checks, Situationen, Fehler und Aufgaben: `node nachhilfe/pruefe_logik.js` |

## Ablauf

Alles läuft als Chat, Mika schreibt zuerst.

1. **Fehler finden.** Im Gespräch wählt man die Art der Aufgabe, dabei entsteht die Nachricht an Mika. Mika rechnet vor und fragt, ob es stimmt. Solange alles richtig war, schlägt Mika vor, welche Art von Aufgabe noch fehlt. Auf dem Übungsblatt sind bei jedem Fehler zwei von vier Aufgaben falsch.
2. **„Echt? Warum nicht?“** Man antwortet Mika in eigenen Worten: Fehler benennen und erklären in einem. Beschreibt der Text nur, was Mika tut, fragt Mika nach, wie es richtig geht. Bei den Vorschlägen (ohne Konto oder auf Wunsch) sind es zwei Schritte: erst der Fehler, den Mika an den eigenen Ergebnissen misst (widerlegt, offen, bestätigt), dann die Erklärung.
3. **Mika rechnet neu**, wörtlich nach der Erklärung. Ein halbrichtiger Rat („Zieh dein Ergebnis von 1 ab“) wird zu einer neuen falschen Regel. Im Gespräch rechnet Mika die falsche Aufgabe von eben und, falls sie zufällig aufgeht, eine zweite, an der die Regel scheitert (`gegenbeispiel`). Auf dem Übungsblatt rechnet Mika alle vier neu; dabei können vorher richtige Aufgaben falsch werden.
4. **Weiter:** Jeder Check hat drei Denkfehler. Nach dem dritten wird der Test des Checks empfohlen. Eine Probe oder Klausur am Ende gibt es bewusst nicht: Sie wiederholte nur, was man schon wusste.

## Regeln

- **Die Seite kommentiert nicht.** Es sprechen nur Mika und die lernende Person. Ob ein Ergebnis stimmt, weiß Mika von Jule aus dem Kurs (dasselbe oder etwas anderes heraus). Das richtige Ergebnis wird nie genannt. Ausnahme sind technische Hinweise, etwa wenn die KI ausfällt.
- **Mikas Ergebnisse rechnet der Code**, nie ein Text. Die KI führt nur das Gespräch und ordnet freien Text einer Regel zu.
- **Jeder Fehler bleibt manchmal verborgen.** Ein Fehler, der immer auffällt, taugt nicht.
- Zum Prüfen fest einstellbar: `?check=binomial&fehler=einschluss&kontext=bus` (dazu `&form=blatt`).

## KI

Die Edge Function bekommt den Text, das bisherige Gespräch, die falsche Aufgabe (`klartext`) mit Mikas und dem richtigen Rechenweg und die möglichen Regeln (`regeln`). Sie gibt eine davon oder `unklar` zurück, dazu Mikas Antwort. Eine unbekannte Regel wird verworfen. Die Seite nutzt nur noch `art: "erklaeren"`; `art: "fehler"` ist in der Funktion noch vorhanden, wird aber nicht mehr aufgerufen.

Nur mit Konto, 30 Anfragen am Tag (Bereich `nachhilfe_erklaeren`, Standardlimit, keine Migration nötig). Ohne Konto, am Limit oder bei Ausfall gibt es die Vorschläge. Gemini-Schlüssel wie bei Feynman. Hochladen, solange die Funktion nicht in `supabase/deploy-remote.ps1` steht: `supabase functions deploy nachhilfe-erklaeren`.

## Fehler je Check

| Check | Fehler | verborgen, wenn |
|---|---|---|
| `aenderungsrate` | kleinerer Wert vom größeren abgezogen | der Wert insgesamt nicht sinkt |
| | durch das Ende statt durch die Länge geteilt | das Intervall bei 0 beginnt |
| | nicht geteilt | das Intervall die Länge 1 hat |
| `ableitungsgraph` | Graph von f′ als Graph von f gelesen | nach Wendestellen gefragt ist |
| | jede Nullstelle von f′ ist Extremstelle | der Graph die x-Achse nirgends nur berührt |
| | Hoch- und Tiefpunkt verwechselt | es keinen Vorzeichenwechsel gibt |
| `matrizen` | nur Einträge an derselben Stelle multipliziert | beide Matrizen Diagonalmatrizen sind |
| | B · A statt A · B | beide gleich sind oder eine die Einheitsmatrix ist |
| | Zeile mal Zeile | die rechte Matrix symmetrisch ist |
| `binomial` (Eingabe in den Taschenrechner) | bei „weniger/mehr als k“ k mitgenommen | „höchstens“ oder „mindestens“ gefragt ist |
| | bei „höchstens“ und „weniger als“ bei 1 statt bei 0 angefangen | „mindestens“ oder „mehr als“ gefragt ist |
| | bei „mindestens“ und „mehr als“ den Bereich von 0 bis k eingegeben | „höchstens“ oder „weniger als“ gefragt ist |

## Neuer Check

Eine Datei in `checks/` nach dem Muster der vorhandenen, dann in `nachhilfe.js` und `pruefe_logik.js` eintragen. Quellen für die Denkfehler: die falschen Antworten im Test des Checks (Feld `fehler`) und die Fehlerlösung. Nötig sind:

- drei Fehler als Rechenregel, dazu eine vierte Vermutung, die nie zutrifft, und je Fehler eine neue falsche Regel nach halbrichtigem Rat (`rechne`, `vermutungen`, `falscheRegeln`)
- je Fehler vier Erklärungen: richtig, halbrichtig, eine Rückfrage, „rechne noch einmal nach“ (`erklaerungen`)
- die Aufgaben, aus denen man wählt (`felder`, `alle`), der Rechenweg und, wo nötig, ein Bild mit seinem Platz (`bildOrt`: `stellen`, `aufgabe` oder `antwort`)
- für das Übungsblatt `blatt`: vier Aufgaben, bei denen jeder Fehler mal auffällt, mal nicht, und jede falsche Regel an mindestens einer scheitert
- für die KI jede Regel in einem Satz und die Aufgabe als Text (`regeln`, `klartext`)
- Arten von Aufgaben für den Tipp (`arten`); mindestens eine macht jeden Fehler sicher sichtbar

## Offen

- Welche der beiden Formen bleibt.
- Die KI-Antwort sprach vereinzelt von Mika in der dritten Person statt als „ich“ (1 von 6 am 2026-12-30). Die Anweisung ist ergänzt und hochgeladen, mit echten Antworten noch nicht geprüft.
- Treffsicherheit der KI: Stichprobe vom 2026-12-30 mit 14 Texten, 12 wie erwartet zugeordnet, 2-mal eine Rückfrage statt einer Zuordnung. Mit Texten von Lernenden noch nicht erprobt.
- Spracheingabe wie bei Feynman.
- Abgrenzung zum Modul Feynman, offen.
- Für welche Checks es sich eignet: Schwierig wird es, wo eine Aufgabe viele Rechenschritte hat oder es nur einen typischen Fehler gibt.
- Mit Lernenden noch nicht erprobt.
