---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/beispiele/06-graphische-deutung-ableitungen.html
---

Die fünf Graphen $a$ bis $e$ zeigen die Funktionen $f$, $f'$, $g$, $g'$ sowie einen zusätzlichen Störgraphen. Zusätzlich ist bekannt: $g(0)=1$.

{% include graph.html
   funktionen='[{"name":"a", "term":"2*x", "color":"#e6194b", "beschriftung_x":-2.6, "beschriftung_seite":"links"},{"name":"b", "term":"x^2-2", "color":"#3cb44b", "beschriftung_x":0.2, "beschriftung_seite":"unten"},{"name":"c", "term":"-x^3+3*x+1", "color":"#4363d8", "beschriftung_x":1, "beschriftung_seite":"oben"},{"name":"d", "term":"-3*x^2+3", "color":"#f58231", "beschriftung_x":1.6, "beschriftung_seite":"links_unten"},{"name":"e", "term":"x^3-3*x", "color":"#911eb4", "beschriftung_x":-1, "beschriftung_seite":"oben"}]'
   xmin=-3 xmax=3 ymin=-6 ymax=6
%}

- Zuerst $g$ identifizieren

    Aus $g(0)=1$ folgt: Der Graph von $g$ muss die $y$-Achse bei $1$ schneiden. Das trifft nur auf **Graph $c$** zu.

- Dann $g'$ bestimmen

    Der Graph von $g$ ist kubisch. Seine Ableitung ist also quadratisch. Infrage kommen die Parabeln $b$ und $d$. Der Graph von $g$ hat bei $x=-1$ einen Tiefpunkt und bei $x=1$ einen Hochpunkt, daher muss $g'$ genau dort Nullstellen besitzen. Das trifft nur auf **Graph $d$** zu.

- Das verbleibende Funktions-Ableitungs-Paar untersuchen

    Übrig bleiben die Graphen $a$, $b$ und $e$. Graph $b$ ist eine Parabel, Graph $a$ eine Gerade. Das passt zu $f$ und $f'$. Der kubische Graph $e$ hat bei $x=-1$ und $x=1$ Extrempunkte, Parabel $b$ hat dort aber keine Nullstellen. Also ist $e$ der Störgraph.

    Zusätzlich hat Graph $b$ bei $x=0$ eine waagrechte Tangente. Genau dort hat Graph $a$ eine Nullstelle. Also gilt:

    $$f=b \quad\text{und}\quad f'=a$$

- Ergebnis

    $$f=b, \quad f'=a, \quad g=c, \quad g'=d$$

