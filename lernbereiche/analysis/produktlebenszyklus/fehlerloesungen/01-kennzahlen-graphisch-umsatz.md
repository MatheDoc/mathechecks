---
layout: null
permalink: /lernbereiche/analysis/produktlebenszyklus/fehlerloesungen/01-kennzahlen-graphisch-umsatz.html
fehlvorstellung: "Der stärkste Rückgang wird beim Marktaustritt vermutet, weil der Absatz dort am niedrigsten ist, statt an der Wendestelle."
---
## Aufgabe

Ein Hersteller bringt eine Sonderedition eines Fußballtrikots heraus. Das Diagramm zeigt den Graphen der Funktion $a$, die den monatlichen Absatz des Trikots in ME/Monat beschreibt ($t$ in Monaten seit der Markteinführung). Bestimme anhand des Graphen den Absatz bei der Markteinführung, Zeitpunkt und Höhe des höchsten Absatzes, die Zeitpunkte des stärksten Anstiegs und des stärksten Rückgangs sowie den Marktaustritt.

{% include graph.html
   funktionen='[
    {"name":"a(t)", "term":"(-x^2+12*x)*exp(-0.2*x)", "beschreibung":"monatlicher Absatz des Trikots", "color":"#1f77b4", "xmin":0, "xmax":12, "beschriftung_x":9, "beschriftung_seite":"rechts"}
   ]'
   titel="Absatz der Trikot-Sonderedition"
   xachse="Zeit t in Monaten"
   yachse="Absatz in ME/Monat"
   xmin=0
   xmax=14
   ymin=0
   ymax=16
   xdtick=2
   ydtick=2
%}

## Fehlerhafte Lösung

- **Absatz bei der Markteinführung:** Der Graph beginnt im Ursprung. Bei der Markteinführung werden 0 ME/Monat abgesetzt.
- **Höchster Absatz:** Der Hochpunkt liegt bei ca. $(3{,}2\mid 14{,}8)$. Nach ca. 3,2 Monaten ist der Absatz mit ca. 14,8 ME/Monat am höchsten.
- **Stärkster Anstieg:** Der Graph ist von Anfang an rechtsgekrümmt. Der Absatz steigt deshalb bei der Markteinführung ($t=0$) am stärksten.
- **Stärkster Rückgang:** Nach 12 Monaten fällt der Absatz auf null. Dort ist der Rückgang am stärksten, also nach 12 Monaten.
- **Marktaustritt:** Der Graph schneidet die $t$-Achse bei $t=12$. Das Trikot wird nach 12 Monaten vom Markt genommen.

## Auflösung

**Fehler:** Beim stärksten Rückgang ist die Höhe des Absatzes mit seiner Änderung verwechselt. Bei $t=12$ ist der Absatz am niedrigsten, aber nicht der Rückgang am stärksten. Der stärkste Rückgang liegt dort, wo der Graph am steilsten fällt: an der Wendestelle nach dem Hochpunkt.

**Richtig:** Der Graph wechselt nach dem Hochpunkt bei ca. $t=6{,}7$ von rechts- zu linksgekrümmt. Der Rückgang ist nach ca. 6,7 Monaten am stärksten. Alle anderen Angaben stimmen.

**Am Graphen erkennbar:** Kurz vor $t=12$ verläuft der Graph flacher als um $t=7$ herum, er ist dort linksgekrümmt: Der Absatz sinkt immer langsamer.
