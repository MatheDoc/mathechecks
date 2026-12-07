---
layout: null
permalink: /lernbereiche/analysis/marktgleichgewicht-grundlagen/fehlerloesungen/01-kennzahlen-graphisch-linear.html
fehlvorstellung: "Die Sättigungsmenge wird mit der Gleichgewichtsmenge verwechselt."
---
## Aufgabe

Das Diagramm zeigt die Graphen der Nachfragefunktion $p_N$ und der Angebotsfunktion $p_A$ eines Marktes ($x$ in ME, $p$ in GE/ME). Bestimmen Sie anhand des Diagramms den Höchstpreis, die Sättigungsmenge, den Mindestangebotspreis, das Marktgleichgewicht und den Umsatz im Marktgleichgewicht.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-2*x+30", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"x+6", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   titel="Angebot und Nachfrage"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=16
   ymin=0
   ymax=32
   xdtick=1
   ydtick=2
%}

## Fehlerhafte Lösung

- **Höchstpreis:** Der Graph von $p_N$ schneidet die $y$-Achse bei $30$. Der Höchstpreis beträgt $30$ GE/ME.
- **Sättigungsmenge:** Gesättigt ist der Markt, wo Angebot und Nachfrage übereinstimmen, also im Schnittpunkt der Graphen: $x_S=8$ ME.
- **Mindestangebotspreis:** Der Graph von $p_A$ schneidet die $y$-Achse bei $6$. Der Mindestangebotspreis beträgt $6$ GE/ME.
- **Marktgleichgewicht:** Die Graphen schneiden sich im Punkt $(8\mid 14)$, also $x_G=8$ ME und $p_G=14$ GE/ME.
- **Umsatz im Marktgleichgewicht:** $U_G=8\cdot 14=112$ GE.

## Auflösung

**Fehler:** Die Sättigungsmenge ist mit der Gleichgewichtsmenge verwechselt. Die Sättigungsmenge gehört allein zur Nachfrage: Mehr wird nicht nachgefragt, selbst wenn das Produkt verschenkt würde. Im Graphen ist sie die Nullstelle von $p_N$, nicht der Schnittpunkt mit $p_A$.

**Richtig:** Der Graph von $p_N$ schneidet die $x$-Achse bei $15$. Die Sättigungsmenge beträgt $x_S=15$ ME. Alle anderen Angaben stimmen.

**Ohne Rechnung erkennbar:** Bei $x=8$ beträgt der Preis auf der Nachfragegeraden noch $14$ GE/ME. Zu einem positiven Preis werden also noch mehr als 8 ME gekauft; gesättigt ist die Nachfrage erst beim Preis $0$.
