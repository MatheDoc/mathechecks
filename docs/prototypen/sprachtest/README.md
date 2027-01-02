# Testseite Spracheingabe

Lokaler Versuch (Stand 2027-01-02), nicht Teil der Website. Frage: Welcher Weg eignet sich für gesprochene Antworten, zuerst bei den Karteikarten?

- **A:** Die Spracherkennung des Browsers schreibt mit, Gemini bewertet den Text (wie heute bei Recall).
- **B:** Die Aufnahme geht direkt an Gemini, das hört und bewertet.

Jede Antwort läuft gleichzeitig über beide Wege, mit derselben Karte und demselben Maßstab.

## Starten

1. Im Projektordner eine Datei `.env` mit der Zeile `GEMINI_API_KEY=…` anlegen (von Git ausgeschlossen). Den Schlüssel gibt es in Google AI Studio.
2. `python docs/prototypen/sprachtest/server.py`
3. In Chrome `http://localhost:8020` öffnen.

## Dateien

| Datei | Inhalt |
|---|---|
| `server.py` | liefert die Seite aus, hält den Schlüssel, Prompts, Modelle und Preise (`VARIANTEN`) |
| `karten.json` | 15 Karten aus Recall- und Testfragen; `auftrag`: `richtig`, `falsch` oder `weissnicht` |
| `index.html`, `sprachtest.js`, `sprachtest.css` | Oberfläche |

## Ergebnis (2027-01-02)

- **Weg B versteht Mathematik deutlich besser** (ein Durchgang mit 15 Karten, Edge, Gemini 3.5 Flash-Lite: 14 statt 9 richtig verstanden, Wartezeit 1,1 bis 1,7 s).
- **Aber:** In weiteren Versuchen mit künstlicher Stimme schrieb B die richtige Lösung auf, obwohl etwas Falsches gesagt wurde (6 von 21), weil die Lösung im selben Aufruf steht. Ganz ohne Karte beim Hören: 0 von 21. Die Karteikarten trennen deshalb Hören und Bewerten (`supabase/functions/karte-hoeren`); diese Testseite hat noch den alten Aufbau.

## Gut zu wissen

- Die Aufträge „absichtlich falsch“ prüfen, ob Weg B die erwartete Antwort heraushört, obwohl sie nicht gesagt wurde.
- Wartezeit: vom Ende des Sprechens bis zum Urteil. Beide Wege laufen gleichzeitig; auf der Website kämen Supabase und langsamere Netze dazu.
- Beim Neubewerten mit einem anderen Modell wird der Text aus Weg A wiederverwendet, nicht neu erkannt.
- Aufnahmen bleiben im Arbeitsspeicher der Seite und gehen nur zur Bewertung an Google. In Chrome geht der Ton für Weg A zusätzlich an die Spracherkennung des Browsers.
