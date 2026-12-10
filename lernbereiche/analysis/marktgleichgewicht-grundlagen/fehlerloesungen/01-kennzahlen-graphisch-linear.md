---
layout: null
permalink: /lernbereiche/analysis/marktgleichgewicht-grundlagen/fehlerloesungen/01-kennzahlen-graphisch-linear.html
fehlvorstellung: "Die Sättigungsmenge wird mit der Gleichgewichtsmenge verwechselt."
---
## Aufgabe

Das Diagramm zeigt die Graphen der Nachfragefunktion $p_N$ und der Angebotsfunktion $p_A$ eines Marktes ($x$ in ME, $p$ in GE/ME). Bestimme anhand des Diagramms den Höchstpreis, die Sättigungsmenge, den Mindestangebotspreis, das Marktgleichgewicht und den Umsatz im Marktgleichgewicht.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-2.5*x+40", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"1.25*x+10", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   titel="Angebot und Nachfrage"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=18
   ymin=0
   ymax=45
   xdtick=2
   ydtick=5
%}

## Fehlerhafte Lösung

- **Höchstpreis:** Der Graph von $p_N$ schneidet die $y$-Achse bei $40$. Der Höchstpreis beträgt $40$ GE/ME.
- **Sättigungsmenge:** Gesättigt ist der Markt, wo Angebot und Nachfrage übereinstimmen, also im Schnittpunkt der Graphen: $x_S=8$ ME.
- **Mindestangebotspreis:** Der Graph von $p_A$ schneidet die $y$-Achse bei $10$. Der Mindestangebotspreis beträgt $10$ GE/ME.
- **Marktgleichgewicht:** Die Graphen schneiden sich im Punkt $(8\mid 20)$, also $x_G=8$ ME und $p_G=20$ GE/ME.
- **Umsatz im Marktgleichgewicht:** $U_G=8\cdot 20=160$ GE.

## Auflösung

**Fehler:** Die Sättigungsmenge ist mit der Gleichgewichtsmenge verwechselt. Die Sättigungsmenge gehört allein zur Nachfrage: Mehr wird nicht nachgefragt, selbst wenn das Produkt verschenkt würde. Im Graphen ist sie die Nullstelle von $p_N$, nicht der Schnittpunkt mit $p_A$.

**Richtig:** Der Graph von $p_N$ schneidet die $x$-Achse bei $16$. Die Sättigungsmenge beträgt $x_S=16$ ME. Alle anderen Angaben stimmen.

**Ohne Rechnung erkennbar:** Bei $x=8$ beträgt der Preis auf der Nachfragegeraden noch $20$ GE/ME. Zu einem positiven Preis werden also noch mehr als 8 ME gekauft; gesättigt ist die Nachfrage erst beim Preis $0$.
