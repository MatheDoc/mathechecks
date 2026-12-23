---
layout: null
permalink: /lernbereiche/analysis/marktgleichgewicht-vertiefung/fehlerloesungen/01-kennzahlen-graphisch-allgemein.html
fehlvorstellung: "Beim Schnittpunkt werden Menge und Preis vertauscht, weil die Menge als vom Preis abhängig gedacht wird."
---
## Aufgabe

Das Diagramm zeigt die Graphen der Nachfragefunktion $p_N$ und der Angebotsfunktion $p_A$ eines Marktes ($x$ in ME, $p$ in GE/ME). Bestimme anhand des Diagramms den Höchstpreis, die Sättigungsmenge, den Mindestangebotspreis, das Marktgleichgewicht und den Umsatz im Marktgleichgewicht.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-0.075*x^2-0.75*x+90", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "xmin":0, "xmax":30, "beschriftung_x":8, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A</sub>(x)", "term":"0.0375*x^2+30", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   titel="Angebot und Nachfrage"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=35
   ymin=0
   ymax=105
   xdtick=5
   ydtick=15
%}

## Fehlerhafte Lösung

- **Höchstpreis:** Der Graph von $p_N$ schneidet die $y$-Achse bei $90$. Der Höchstpreis beträgt $90$ GE/ME.
- **Sättigungsmenge:** Der Graph von $p_N$ schneidet die $x$-Achse bei $30$. Die Sättigungsmenge beträgt $30$ ME.
- **Mindestangebotspreis:** Der Graph von $p_A$ schneidet die $y$-Achse bei $30$. Der Mindestangebotspreis beträgt $30$ GE/ME.
- **Marktgleichgewicht:** Die Graphen schneiden sich im Punkt $(20\mid 45)$. Wie viel gekauft wird, hängt vom Preis ab, also steht der Preis an erster Stelle: Der Gleichgewichtspreis beträgt $20$ GE/ME, die Gleichgewichtsmenge $45$ ME.
- **Umsatz im Marktgleichgewicht:** $U_G=45\cdot 20=900$ GE.

## Auflösung

**Fehler:** Beim Marktgleichgewicht sind Menge und Preis vertauscht. Zwar hängt die gekaufte Menge im Alltag vom Preis ab, die Funktionen $p_N$ und $p_A$ ordnen aber umgekehrt jeder Menge $x$ einen Preis zu. An erster Stelle steht deshalb die Menge, an zweiter der Preis.

**Richtig:** Im Punkt $(20\mid 45)$ beträgt die Gleichgewichtsmenge $x_G=20$ ME und der Gleichgewichtspreis $p_G=45$ GE/ME. Der Umsatz $U_G=20\cdot 45=900$ GE stimmt trotzdem, weil es beim Produkt nicht auf die Reihenfolge ankommt.

**Am Vergleich erkennbar:** Eine Gleichgewichtsmenge von 45 ME wäre größer als die Sättigungsmenge von 30 ME; mehr als 30 ME werden aber nie nachgefragt. Auch ein Gleichgewichtspreis von 20 GE/ME ist nicht möglich, denn unter dem Mindestangebotspreis von 30 GE/ME bietet niemand an.
