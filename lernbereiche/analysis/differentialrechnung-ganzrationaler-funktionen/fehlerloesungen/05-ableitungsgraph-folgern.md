---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/05-ableitungsgraph-folgern.html
fehlvorstellung: "Hoch- und Tiefpunkte des Graphen von f' sind auch Hoch- und Tiefpunkte von f."
---
## Aufgabe

Das Diagramm zeigt den Graphen der **Ableitung** $f'$ einer Funktion $f$. Bestimme alle Stellen, an denen $f$ einen Hoch- oder Tiefpunkt hat.

{% include graph.html
   funktionen='[{"name":"f\u2032(x)", "term":"0.5*x^2+x-4", "color":"#e6194b", "beschriftung_x":2.9, "beschriftung_seite":"rechts_unten"}]'
   xmin=-6 xmax=4 ymin=-6 ymax=6 xdtick=1
%}

## Fehlerhafte Lösung

Der Graph fällt bis $x=-1$ und steigt danach. Also hat $f$ bei $x=-1$ einen Tiefpunkt. Einen Hochpunkt hat $f$ nicht.

## Auflösung

**Fehler:** Der Graph wurde gelesen, als würde er $f$ zeigen. Abgebildet ist aber die Ableitung $f'$. Ihr Tiefpunkt bei $x=-1$ bedeutet, dass die Steigung von $f$ dort am kleinsten ist. $f$ hat dort eine Wendestelle.

**Richtig:** Extremstellen von $f$ liegen an den Nullstellen von $f'$ mit Vorzeichenwechsel.

- Bei $x=-4$ wechselt $f'$ von $+$ nach $-$, also hat $f$ dort einen Hochpunkt.
- Bei $x=2$ wechselt $f'$ von $-$ nach $+$, also hat $f$ dort einen Tiefpunkt.

**Sofort erkennbar:** Bei $x=-1$ liegt der Graph von $f'$ weit unter der $x$-Achse. Die Steigung von $f$ ist dort negativ, $f$ fällt also. In einem Tiefpunkt müsste die Steigung $0$ sein.
