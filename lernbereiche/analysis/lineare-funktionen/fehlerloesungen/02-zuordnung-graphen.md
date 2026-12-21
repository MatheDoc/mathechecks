---
layout: null
permalink: /lernbereiche/analysis/lineare-funktionen/fehlerloesungen/02-zuordnung-graphen.html
fehlvorstellung: "Die Steilheit wird am Wert von m statt am Betrag gemessen: Eine Gerade mit m = −3 wird für flacher gehalten als eine mit m = −0,5."
---
## Aufgabe

Im Koordinatensystem sind vier Geraden (a–d) dargestellt. Welche ist der Graph der Funktion $f(x)=-3x+2$?

{% include graph.html
   funktionen='[{"name":"a", "term":"-0.5*x+2", "color":"#e6194b"},{"name":"b", "term":"-3*x+2", "color":"#3cb44b"},{"name":"c", "term":"-3*x-1", "color":"#4363d8"},{"name":"d", "term":"2*x+2", "color":"#f58231"}]'
   xmin=-4 xmax=4 ymin=-6 ymax=6 xdtick=1 ydtick=1
%}

## Fehlerhafte Lösung

- $y$-Achsenabschnitt bestimmen

    Es ist $b=2$. Durch den Punkt $(0 \mid 2)$ verlaufen die Geraden **a**, **b** und **d**.

- Steigung prüfen

    Die Steigung ist $m=-3<0$, der Graph fällt. Von den drei Kandidaten fallen **a** und **b**. Graph a fällt mit der Steigung $-0{,}5$. Da $-3$ kleiner ist als $-0{,}5$, ist die gesuchte Gerade die flachere der beiden.

- Zuordnung

    Der Graph von $f$ ist **Graph a**.

## Auflösung

**Fehler:** Im zweiten Schritt wird die Steilheit am Wert von $m$ gemessen. Wie steil eine Gerade ist, hängt aber vom Betrag der Steigung ab: Je größer der Betrag von $m$, desto steiler. Der Betrag von $-3$ ist $3$, der von $-0{,}5$ nur $0{,}5$. Die gesuchte Gerade ist also die steilere der beiden fallenden.

**Richtig:** Durch $(0 \mid 2)$ verlaufen a, b und d; fallend sind a und b; steiler ist b. Der Graph von $f$ ist **Graph b**. Graph a gehört zu $-0{,}5x+2$.

**Zusatz:** Gehst du von $(0 \mid 2)$ eine Einheit nach rechts, muss es bei $m=-3$ um 3 Einheiten nach unten gehen, zum Punkt $(1 \mid -1)$. Graph a liegt bei $x=1$ aber erst bei $1{,}5$, nur eine halbe Einheit tiefer.
