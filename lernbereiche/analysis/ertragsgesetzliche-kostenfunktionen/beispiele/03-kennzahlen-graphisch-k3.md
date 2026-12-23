---
layout: null
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/beispiele/03-kennzahlen-graphisch-k3.html
---
Das Diagramm zeigt die Graphen der Grenzkosten $K'$, der Stückkosten $k$ und der variablen Stückkosten $k_v$ eines Unternehmens. Bestimme anhand des Diagramms die Kostenkennzahlen.

{% include graph.html
   funktionen='[
    {"name":"K\u2032(x)", "term":"1.5*x^2-12*x+30", "beschreibung":"Grenzkostenfunktion"},
    {"name":"k(x)", "term":"0.5*x^2-6*x+30+48/x", "beschreibung":"Stückkostenfunktion"},
    {"name":"k<sub>v</sub>(x)", "term":"0.5*x^2-6*x+30", "beschreibung":"variable Stückkostenfunktion", "beschriftung_x":11.5, "beschriftung_seite":"rechts_unten"}
   ]'
   punkte='[
     {"x":4,"y":6,"text":"Übergang vom degressiven zum progressiven Kostenanstieg","label":"x<sub>w</sub>","ax":40,"ay":6},
     {"x":6,"y":12,"text":"BM und KPU","label":"BM und KPU","ax":85,"ay":12},
     {"x":6.98,"y":19.36,"text":"BO und LPU","label":"BO und LPU","ax":-10,"ay":-70}
   ]'
   titel="Kostenfunktionen"
   xachse="Menge x in ME"
   yachse="Betrag y in GE/ME"
   xmin=0
   xmax=12.5
   ymin=0
   ymax=80
   xdtick=1
   ydtick=10
%}

- **Übergang vom degressiven zum progressiven Kostenanstieg:** Der Tiefpunkt von $K'$ liegt bei $x=4$, also $x_w=4$ ME.
- **Betriebsminimum und kurzfristige Preisuntergrenze:** Der Tiefpunkt von $k_v$ liegt etwa bei $(6\mid 12),$ also $BM=6$ ME und $KPU\approx 12$ GE/ME.
- **Betriebsoptimum und langfristige Preisuntergrenze:** Der Tiefpunkt von $k$ liegt etwa bei $(7\mid 19),$ also $BO\approx 7$ ME und $LPU\approx 19$ GE/ME.
- **Kontrolle:** Der Graph von $K'$ schneidet die Graphen von $k_v$ und $k$ in deren Tiefpunkten.
