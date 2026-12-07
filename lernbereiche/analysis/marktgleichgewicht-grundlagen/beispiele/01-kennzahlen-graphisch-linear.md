---
layout: null
permalink: /lernbereiche/analysis/marktgleichgewicht-grundlagen/beispiele/01-kennzahlen-graphisch-linear.html
---
Das Diagramm zeigt die Graphen der Nachfragefunktion $p_N$ und der Angebotsfunktion $p_A$ eines Marktes ($x$ in ME, $p$ in GE/ME). Bestimmen Sie anhand des Diagramms den Höchstpreis, die Sättigungsmenge, den Mindestangebotspreis, die Gleichgewichtsmenge, den Gleichgewichtspreis und den Umsatz im Marktgleichgewicht.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-2*x+42", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"1.5*x+14", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   flaechen='[
    {"term":"26", "von":0, "bis":8, "farbe":"rgba(120,120,120,0.25)", "name":"Umsatz im Marktgleichgewicht"}
   ]'
   punkte='[
    {"x":0,"y":42,"text":"Höchstpreis"},
    {"x":0,"y":14,"text":"Mindestangebotspreis"},
    {"x":8,"y":26,"text":"Marktgleichgewicht"},
    {"x":21,"y":0,"text":"Sättigungsmenge"}
   ]'
   hilfslinien='[
    {"x":8,"y":26,"xLabel":"x<sub>G</sub>","yLabel":"p<sub>G</sub>"}
   ]'
   titel="Angebot und Nachfrage"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=22
   ymin=0
   ymax=46
%}

- **Höchstpreis:** Der Graph von $p_N$ schneidet die $y$-Achse bei $42$. Der Höchstpreis beträgt $42$ GE/ME.
- **Sättigungsmenge:** Der Graph von $p_N$ schneidet die $x$-Achse bei $21$. Die Sättigungsmenge beträgt $21$ ME.
- **Mindestangebotspreis:** Der Graph von $p_A$ schneidet die $y$-Achse bei $14$. Der Mindestangebotspreis beträgt $14$ GE/ME.
- **Gleichgewichtsmenge und Gleichgewichtspreis:** Die Graphen schneiden sich im Punkt $(8\mid 26)$. Die $x$-Koordinate ist die Gleichgewichtsmenge, die $y$-Koordinate der Gleichgewichtspreis: $x_G=8$ ME und $p_G=26$ GE/ME.
- **Umsatz im Marktgleichgewicht:** Das ist die Fläche des grauen Rechtecks mit den Seitenlängen $x_G$ und $p_G$:

  $$
  U_G=x_G\cdot p_G=8\cdot 26=208
  $$

  Der Umsatz im Marktgleichgewicht beträgt $208$ GE.
