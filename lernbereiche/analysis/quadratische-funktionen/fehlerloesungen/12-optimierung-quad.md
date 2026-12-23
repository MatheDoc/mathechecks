---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/fehlerloesungen/12-optimierung-quad.html
fehlvorstellung: "In der Nebenbedingung zum Umfang wird jede Seitenlänge nur einmal gezählt: Beide Seiten zusammen ergeben den ganzen statt den halben Umfang."
---
## Aufgabe

Für den Winter baut eine Stadt auf dem Marktplatz eine rechteckige Eisfläche auf. Sie wird ringsum von einer Bande begrenzt, dafür sind 120 m Bande vorhanden, die vollständig verbaut werden. Welche Maße muss die Eisfläche haben, damit sie möglichst groß wird? Gib auch ihren Flächeninhalt an.

## Fehlerhafte Lösung

- Zielgröße und Nebenbedingung

    Zielgröße ist der Flächeninhalt $A=x\cdot y$. Es sind 120 m Bande vorhanden. Ist eine Seite $x$ Meter lang, dann ist die andere $y=120-x$ Meter lang.

- Zielfunktion

    $$A(x)=x\cdot(120-x)=-x^2+120x$$

    Wegen $a=-1<0$ ist der Scheitelpunkt ein Hochpunkt.

- Scheitelpunkt

    $$\begin{aligned}
    d &= -\frac{120}{2\cdot(-1)}=60 \\
    A(60) &= -3\,600+7\,200=3\,600
    \end{aligned}$$

- Ergebnis: Die Eisfläche muss 60 m lang und 60 m breit sein. Sie ist dann 3 600 m² groß.

## Auflösung

**Fehler:** Die Nebenbedingung ist falsch aufgestellt. Ein Rechteck hat jede Seitenlänge zweimal, die Bande verläuft um alle vier Seiten. Hier wurde jede Länge nur einmal gezählt. Alle weiteren Schritte sind richtig gerechnet, aber mit der falschen Zielfunktion.

**Richtig:** $2x+2y=120$, also $x+y=60$ und $y=60-x$.

$$\begin{aligned}
A(x) &= x\cdot(60-x)=-x^2+60x \\
d &= -\frac{60}{2\cdot(-1)}=30 \\
A(30) &= -900+1\,800=900
\end{aligned}$$

Wegen $a=-1<0$ ist das der größte Wert. Die Eisfläche muss 30 m lang und 30 m breit sein und ist dann 900 m² groß.

**Zusatz:** Eine Eisfläche mit 60 m Länge und 60 m Breite braucht $4\cdot 60=240$, also 240 m Bande. Das ist doppelt so viel, wie vorhanden ist.
