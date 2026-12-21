---
layout: null
permalink: /lernbereiche/analysis/lineare-funktionen/fehlerloesungen/03-graph-zu-gleichung.html
fehlvorstellung: "Im Steigungsdreieck wird die Änderung nach rechts durch die Änderung nach oben geteilt, also Δx durch Δy statt Δy durch Δx."
---
## Aufgabe

Gegeben ist der Graph einer linearen Funktion $f$. Bestimme die Funktionsgleichung.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.4*x-1", "beschriftung_x":6, "beschriftung_seite":"links"}]'
   punkte='[{"x":0,"y":-1,"text":"(0 | −1)"},{"x":5,"y":1,"text":"(5 | 1)"}]'
   xmin=-2 xmax=7 ymin=-3 ymax=3 xdtick=1 ydtick=1
%}

## Fehlerhafte Lösung

- $y$-Achsenabschnitt ablesen

    Der Graph schneidet die $y$-Achse bei $y=-1$, also ist $b=-1$.

- Steigung ablesen

    Vom Punkt $(0 \mid -1)$ zum Gitterpunkt $(5 \mid 1)$ geht es 5 Einheiten nach rechts und 2 Einheiten nach oben.

    $$m=\frac{5}{2}=2{,}5$$

- Funktionsgleichung aufstellen

    $$f(x)=2{,}5x-1$$

## Auflösung

**Fehler:** Beim Berechnen der Steigung sind Zähler und Nenner vertauscht. Die Steigung ist die Änderung in $y$-Richtung geteilt durch die Änderung in $x$-Richtung, $m=\frac{\Delta y}{\Delta x}$; gerechnet wurde $\frac{\Delta x}{\Delta y}$.

**Richtig:**

$$m=\frac{\Delta y}{\Delta x}=\frac{2}{5}=0{,}4$$

$$f(x)=0{,}4x-1$$

Kontrolle mit $(5 \mid 1)$: $0{,}4\cdot 5-1=1$.

**Zusatz:** Die Gerade steigt flach: Geht man 1 Einheit nach rechts, geht es weniger als 1 Einheit nach oben. Bei $m=2{,}5$ müsste es je Einheit nach rechts 2,5 Einheiten nach oben gehen; die Gerade wäre deutlich steiler.
