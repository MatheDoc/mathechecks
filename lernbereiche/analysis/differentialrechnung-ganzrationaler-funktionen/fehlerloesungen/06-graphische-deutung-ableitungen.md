---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/06-graphische-deutung-ableitungen.html
fehlvorstellung: "Die Nullstellen von f und von f' liegen an denselben Stellen."
---
## Aufgabe

Das Diagramm zeigt den Graphen einer Funktion $f$ und zwei Parabeln $a$ und $b$. Entscheide, welche der beiden Parabeln der Graph der Ableitung $f'$ ist.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.25*x^3+0.75*x^2-1", "color":"#4363d8", "beschriftung_x":-3.3, "beschriftung_seite":"rechts_unten"},{"name":"a", "term":"0.5*x^2+0.5*x-1", "color":"#333333", "beschriftung_x":2.6, "beschriftung_seite":"rechts_unten"},{"name":"b", "term":"0.75*x^2+1.5*x", "color":"#333333", "beschriftung_x":1.3, "beschriftung_seite":"links"}]'
   xmin=-4 xmax=3 ymin=-3 ymax=5 xdtick=1
%}

## Fehlerhafte Lösung

$f$ ist eine Funktion dritten Grades, $f'$ muss also eine Parabel sein. Das passt zu beiden Graphen.

$f$ hat die Nullstellen $x=-2$ und $x=1$. Parabel $a$ hat ebenfalls die Nullstellen $x=-2$ und $x=1$, Parabel $b$ dagegen $x=-2$ und $x=0$. Also ist $a$ der Graph von $f'$.

## Auflösung

**Fehler:** Es wurden die Nullstellen von $f$ und $f'$ verglichen. Eine Nullstelle von $f$ sagt aber nichts über die Steigung von $f$ aus. Die Nullstellen von $f'$ gehören zu den Stellen, an denen $f$ eine waagrechte Tangente hat.

**Richtig:** $f$ hat bei $x=-2$ einen Hochpunkt und bei $x=0$ einen Tiefpunkt. $f'$ hat also die Nullstellen $x=-2$ und $x=0$. Das trifft nur auf Parabel $b$ zu.

**Sofort erkennbar:** Zwischen $x=0$ und $x=1$ steigt $f$, die Ableitung muss dort also positiv sein. Parabel $a$ liegt dort aber unter der $x$-Achse.
