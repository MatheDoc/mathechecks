---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/fehlerloesungen/11-boegen-flugbahnen.html
fehlvorstellung: "Der Abstand vom linken Rand wird als x-Koordinate eingesetzt, obwohl der Ursprung nicht am linken Rand liegt."
---
## Aufgabe

Eine Unterführung hat einen parabelförmigen Querschnitt. Am Boden ist sie 5 m breit, in der Mitte 3 m hoch. Eine Einheit entspricht einem Meter, der Ursprung liegt auf dem Boden genau unter dem höchsten Punkt. In der Unterführung soll ein Radweg markiert werden, der 1 m vom linken Rand entfernt beginnt. Über dem ganzen Radweg müssen 2,5 m Höhe frei sein. Prüfe, ob das am Beginn des Radwegs erfüllt ist.

## Fehlerhafte Lösung

- Ansatz mit dem höchsten Punkt $S(0 \mid 3)$: $f(x)=ax^2+3$

- Rechten Fußpunkt $(2{,}5 \mid 0)$ einsetzen

    $$a\cdot 2{,}5^2+3=0 \quad\Rightarrow\quad 6{,}25a=-3 \quad\Rightarrow\quad a=-0{,}48$$

- Gleichung: $f(x)=-0{,}48x^2+3$

- Höhe 1 m vom linken Rand entfernt

    $$f(1)=-0{,}48\cdot 1^2+3=2{,}52$$

- Antwort: Wegen $2{,}52>2{,}5$ ist die Höhe am Beginn des Radwegs ausreichend.

## Auflösung

**Fehler:** Der Abstand 1 m vom linken Rand wurde als $x$-Koordinate eingesetzt. Koordinaten zählen aber vom Ursprung aus, und der liegt in der Mitte. $f(1)$ ist die Höhe 1 m rechts von der Mitte. Die Gleichung selbst ist richtig.

**Richtig:** Der linke Rand liegt bei $x=-2{,}5$, der Radweg beginnt also bei $x=-2{,}5+1=-1{,}5$.

$$f(-1{,}5)=-0{,}48\cdot 2{,}25+3=1{,}92$$

Am Beginn des Radwegs ist die Unterführung nur 1,92 m hoch. Wegen $1{,}92<2{,}5$ reicht die Höhe nicht aus.

**Zusatz:** Die fehlerhafte Rechnung liefert für den linken Rand $f(0)=3$, also 3 m. Dort beginnt der Bogen aber am Boden, die Höhe muss 0 m sein. 3 m ist die Höhe in der Mitte.
