---
layout: null
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/fehlerloesungen/04-gesetz-der-grossen-zahlen.html
fehlvorstellung: "Eine zu niedrige Trefferzahl am Anfang wird durch zusätzliche Treffer in den folgenden Versuchen wieder ausgeglichen."
---
## Aufgabe

In einem Handyspiel enthält jede Schatztruhe mit der Wahrscheinlichkeit $0{,}4$ einen Edelstein, unabhängig von allen anderen Truhen. Mia hat $50$ Truhen geöffnet und darin $14$ Edelsteine gefunden. Sie will noch $150$ weitere Truhen öffnen.

Bestimme (1) die relative Häufigkeit der Edelsteine in den ersten $50$ Truhen, (2) die Anzahl der Edelsteine, mit der in den nächsten $150$ Truhen ungefähr zu rechnen ist, (3) die relative Häufigkeit, die sich damit für alle $200$ Truhen zusammen ergibt.

## Fehlerhafte Lösung

(1) $h_{50}=\dfrac{14}{50}=0{,}28$

(2) In $200$ Truhen ist ungefähr mit $200\cdot 0{,}4=80$ Edelsteinen zu rechnen. Mia hat erst $14$ gefunden. In den nächsten $150$ Truhen ist also ungefähr mit $80-14=66$ Edelsteinen zu rechnen.

(3) $h_{200}=\dfrac{14+66}{200}=\dfrac{80}{200}=0{,}4$

## Auflösung

**Fehler bei (2):** Von den $80$ zu erwartenden Edelsteinen wurden die $14$ gefundenen abgezogen. Dahinter steckt die Vorstellung, dass die nächsten Truhen das Pech vom Anfang ausgleichen. Jede Truhe enthält aber mit derselben Wahrscheinlichkeit $0{,}4$ einen Edelstein, egal was in den ersten $50$ Truhen war.

**Richtig:** In den nächsten $150$ Truhen ist ungefähr mit $150\cdot 0{,}4=60$ Edelsteinen zu rechnen. Für alle $200$ Truhen ergibt sich damit

$$
h_{200}=\frac{14+60}{200}=\frac{74}{200}=0{,}37.
$$

Die relative Häufigkeit nähert sich also auch ohne Ausgleich der Wahrscheinlichkeit $0{,}4$.

**Erkennbar an der relativen Häufigkeit:** Für (2) müsste sie in den nächsten $150$ Truhen $\frac{66}{150}=0{,}44$ betragen. Zu rechnen ist aber mit einem Wert nahe bei $0{,}4$.
