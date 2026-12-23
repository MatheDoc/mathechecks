---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/fehlerloesungen/02-zuordnung-graphen-quad.html
fehlvorstellung: "Das Vorzeichen in der Klammer der Scheitelpunktform wird direkt übernommen: Zu (x + 2)² wird die Scheitelstelle 2 statt −2 abgelesen."
---
## Aufgabe

Welche der Parabeln a, b, c und d ist der Graph von $f(x)=-0{,}5(x+2)^2+4$?

{% include graph.html
   funktionen='[{"name":"a", "term":"-0.5*(x-2)^2+4", "color":"#e6194b", "beschriftung_x":1, "beschriftung_seite":"links"},{"name":"b", "term":"-0.5*(x+2)^2+4", "color":"#3cb44b", "beschriftung_x":-4.5, "beschriftung_seite":"links"},{"name":"c", "term":"0.5*x^2-4", "color":"#4363d8", "beschriftung_x":2.2, "beschriftung_seite":"rechts_unten"},{"name":"d", "term":"-2*(x+2)^2+4", "color":"#f58231", "beschriftung_x":-3.7, "beschriftung_seite":"rechts"}]'
   xmin=-5 xmax=5 ymin=-5 ymax=5
%}

## Fehlerhafte Lösung

- Öffnung

    Es ist $a=-0{,}5<0$, die Parabel ist nach unten geöffnet. Das trifft auf die Graphen **a**, **b** und **d** zu.

- Scheitelpunkt

    Die Gleichung steht in Scheitelpunktform. In der Klammer steht $+2$, dahinter $+4$. Der Scheitelpunkt ist also $S(2 \mid 4)$. Ihn hat nur **Graph a**, das ist der Graph von $f$.

## Auflösung

**Fehler:** Im zweiten Schritt wird das Vorzeichen in der Klammer direkt übernommen. Die Scheitelpunktform lautet aber $a(x-d)^2+e$, mit einem Minus vor $d$. Wegen $x+2=x-(-2)$ ist $d=-2$.

**Richtig:** Der Scheitelpunkt ist $S(-2 \mid 4)$. Ihn haben die Graphen b und d. Jetzt entscheidet die Breite: Der Betrag von $a=-0{,}5$ ist klein, gesucht ist die breitere der beiden. Zur Kontrolle: Es ist $f(0)=-0{,}5\cdot 2^2+4=2$, und nur b schneidet die $y$-Achse bei $2$, d dagegen bei $-4$. Der Graph von $f$ ist **Graph b**.

**Zusatz:** Einen $x$-Wert einsetzen und mit Graph a vergleichen, z. B. $x=2$: Es ist $f(2)=-0{,}5\cdot 4^2+4=-4$, Graph a hat dort aber den Wert $4$. Nur $x=0$ eignet sich nicht, denn $f(0)=2$, und auch Graph a schneidet die $y$-Achse bei $2$.
