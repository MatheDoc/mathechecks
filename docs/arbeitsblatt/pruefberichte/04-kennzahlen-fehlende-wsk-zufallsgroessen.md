# Prüfbericht: 04-kennzahlen-fehlende-wsk-zufallsgroessen

Unabhängige Prüfung vom 2026-12-21 (frische Instanz, nur Seitenbilder und Text, Auftrag `pruefauftrag-fachlich.md`). Fachlich ohne Befund, alle Zahlen nachgerechnet. Berechtigte Befunde zum Blatt sind eingearbeitet; offen ist nur, was unten steht.

## Offen

- Test `stochastik__zufallsgroessen__04`: Frage 7 (Reihenfolge) hat schwache Distraktoren. Frage 8 prüft seit 2026-12-21 das Vorzeichen der Bedingung ($E(X)=-c$) und steht im Abschlusscheck.
- `arbeitsblatt.js` (`trainingsaufgaben`): Steht eine Eingabe in der Darstellung (hier die fehlende Wahrscheinlichkeit in der Tabelle) und gibt es weitere Teilfragen, ist die Karofläche unter der Tabelle fest 4 Zeilen hoch; `data-raum` greift dort nicht. Für $1-(\ldots)$ genügt eine Zeile. Eine Korrektur verschiebt auch Lineare Funktionen 04 (dort `data-raum="0,0,0"`), deshalb noch nicht umgesetzt.
- Darstellung `wkt-tabelle` in Aufgabe 5 (Generator `kennzahlen-fehlende-wsk`, Deckungsbeitrag): Der Wert $-3{,}8$ des Ausschusses steht fett wie eine Kopfzelle.
