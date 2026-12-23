---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/fehlerloesungen/05-nullstellen-pq-formel.html
fehlvorstellung: "Die pq-Formel wird auf jede quadratische Gleichung angewendet, auf deren rechter Seite 0 steht: p und q werden abgelesen, ohne vorher durch a zu teilen."
---
## Aufgabe

Berechne die Nullstellen von $f(x)=-0{,}5x^2+6x-16$.

## Fehlerhafte Lösung

- Ansatz

    $$-0{,}5x^2+6x-16=0$$

    Auf der rechten Seite steht $0$, also lassen sich $p=6$ und $q=-16$ ablesen.

- Diskriminante

    $$D=\left(\frac{6}{2}\right)^2-(-16)=9+16=25>0$$

    Es gibt zwei Nullstellen.

- pq-Formel

    $$x_{1,2}=-\frac{6}{2}\pm\sqrt{25}=-3\pm 5$$

    Die Nullstellen sind $x_1=-8$ und $x_2=2$.

## Auflösung

**Fehler:** Dass rechts $0$ steht, reicht für die pq-Formel nicht aus. Vor $x^2$ muss außerdem der Faktor $1$ stehen, hier steht dort $-0{,}5$. Vor dem Ablesen von $p$ und $q$ muss die Gleichung also durch $-0{,}5$ geteilt werden.

**Richtig:** Normierte Form $x^2-12x+32=0$ mit $p=-12$ und $q=32$

$$D=\left(\frac{-12}{2}\right)^2-32=36-32=4>0$$

$$x_{1,2}=-\frac{-12}{2}\pm\sqrt{4}=6\pm 2$$

Die Nullstellen sind $x_1=4$ und $x_2=8$.

**Zusatz:** Eine Probe zeigt den Fehler: $f(2)=-0{,}5\cdot 2^2+6\cdot 2-16=-2+12-16=-6$. Das ist nicht $0$, also ist $2$ keine Nullstelle.
