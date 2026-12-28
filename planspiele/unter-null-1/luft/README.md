# Die Luft wird knapp (Unter Null, Stufe „Der Abstieg“)

Gebaut am 2026-12-28, vom Autor am selben Tag gesichtet. Checks: Lineare Funktionen 03, 05, 07, 09, 10. Aufbau und Prüfung stehen in `../README.md`.

## Ablauf

1. Auswahl: Seepferd, Nautika, Leviathan (bestimmt Tempo und Dauer).
2. Fragen zum Luftvorrat und zum Akku.
3. **Entscheidung 1**: Auf wie viel Prozent je Stunde darf der Regler höchstens stehen? Vorrat jetzt, Ende des Umsteigens und Reserve bestimmen eine Gerade durch zwei Punkte. Abrunden auf zwei Nachkommastellen.
4. Ereignis, je nach Fall. Die alte Gleichung gilt nicht mehr.
5. **Entscheidung 2**: Wann wird umgeschaltet? Schnittpunkt der neuen Geraden mit der Geraden, die am Ende genau die Reserve erreicht.

Wechselnder Fall `lage`: `leck` (wann spätestens in den Ruhebetrieb, abrunden) oder `tank` (wann frühestens zurück in den Normalbetrieb, aufrunden).

Der Kapitelplan fragte in Entscheidung 1 nach der spätesten Ankunft der Kapsel. Das wäre dieselbe Aufgabe wie Frage 3 gewesen, deshalb der Regler.

## Fragen

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Vorrat am Anfang ablesen |
| 2 | groß | Gleichung aus dem Graphen |
| 3 | klein | Zeitpunkt des Alarms (umformen) |
| 4 | groß | Um wie viel früher ist der Akku leer? (zwei Nullstellen) |
| 5 | klein | neuer Verbrauch aus zwei Messungen |
| 6 | groß | neue Gleichung, b wurde nie gemessen |
| 7 | klein | Verbrauch in einer Schicht von 4 Stunden |
| 8 | klein | Wert am Ende, beim Leck meist negativ |

## Wertung

Der genaue Wert ist sehr gut. Brauchbar ist eine Stufe auf der gefährlichen Seite, etwas mehr auf der sicheren (`stufeGanz` in `fn.js`). Mats' Rat bringt 0 Punkte: erst rechnet er mit dem Anfangsvorrat, dann vergisst er, was der Ruhebetrieb verbraucht.
