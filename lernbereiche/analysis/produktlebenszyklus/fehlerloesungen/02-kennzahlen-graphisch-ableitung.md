---
layout: null
permalink: /lernbereiche/analysis/produktlebenszyklus/fehlerloesungen/02-kennzahlen-graphisch-ableitung.html
fehlvorstellung: "Der Hochpunkt des Graphen von a′ wird als Zeitpunkt des höchsten Absatzes gedeutet, weil die Ableitung mit dem Absatz selbst verwechselt wird."
---
## Aufgabe

Ein Hersteller bringt einen E-Scooter auf den Markt. Die Funktion $a$ beschreibt den monatlichen Absatz des E-Scooters in ME/Monat ($t$ in Monaten seit der Markteinführung). Das Diagramm zeigt den Graphen der Ableitungsfunktion $a'$. Bestimme anhand des Graphen die Zeitpunkte des stärksten Absatzanstiegs, des höchsten Absatzes und des stärksten Absatzrückgangs und gib an, ob der Absatz nach 20 Monaten zu- oder abnimmt.

{% include graph.html
   funktionen='[
    {"name":"a\u2032(t)", "term":"0.2*x*(7.5-x)*exp(-0.2*x)", "beschreibung":"Änderungsrate des monatlichen Absatzes", "color":"#d62728", "beschriftung_x":22, "beschriftung_seite":"unten"}
   ]'
   titel="Änderungsrate des Absatzes des E-Scooters"
   xachse="Zeit t in Monaten"
   yachse="a′(t) in ME/Monat pro Monat"
   xmin=0
   xmax=25
   ymin=-1.5
   ymax=2
   xdtick=2.5
   ydtick=0.5
%}

## Fehlerhafte Lösung

- **Stärkster Anstieg:** Der Graph von $a'$ hat seinen Hochpunkt bei ca. $(2{,}5\mid 1{,}5)$. Nach ca. 2,5 Monaten steigt der Absatz am stärksten, um ca. 1,5 ME/Monat pro Monat.
- **Höchster Absatz:** Im Hochpunkt bei $t\approx 2{,}5$ ist der Graph von $a'$ am höchsten. Nach ca. 2,5 Monaten ist der Absatz am höchsten.
- **Stärkster Rückgang:** Der Graph von $a'$ hat seinen Tiefpunkt bei ca. $(15\mid -1{,}1)$. Nach ca. 15 Monaten geht der Absatz am stärksten zurück.
- **Nach 20 Monaten:** $a'(20)\approx -0{,}9<0$, der Graph liegt unterhalb der $t$-Achse. Der Absatz nimmt ab.

## Auflösung

**Fehler:** Beim höchsten Absatz ist die Änderungsrate $a'$ mit dem Absatz $a$ verwechselt. Der Hochpunkt von $a'$ zeigt, wann der Absatz am schnellsten wächst, nicht, wann er am höchsten ist.

**Richtig:** Der Absatz ist am höchsten, wenn er aufhört zu steigen: an der Nullstelle von $a'$ mit Vorzeichenwechsel von $+$ nach $-$. Sie liegt bei $t=7{,}5$, der Absatz ist also nach 7,5 Monaten am höchsten. Alle anderen Angaben stimmen.

**Ohne Ablesen begründbar:** Beim stärksten Anstieg ist $a'$ am größten, also positiv: Der Absatz nimmt dort noch zu. Am höchsten ist er erst, wenn er nicht mehr zunimmt, also bei $a'(t)=0$. Beide Zeitpunkte können deshalb nie zusammenfallen.
