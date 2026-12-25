---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/13-globale-extrema.html
fehlvorstellung: "Der Hochpunkt ist das globale Maximum und der Tiefpunkt das globale Minimum."
---
## Aufgabe

Bestimme die globalen Extremwerte der Funktion $f(x)=0{,}4x^3-1{,}8x^2-4{,}8x+3$ auf dem Intervall $D=[-2;8]$.

## Fehlerhafte Lösung

$$
\begin{aligned}
f'(x)=1{,}2x^2-3{,}6x-4{,}8&=0 && \mid :1{,}2\\
x^2-3x-4&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=1{,}5\pm\sqrt{1{,}5^2+4}=1{,}5\pm 2{,}5$, also $x_1=-1$ und $x_2=4$. Beide liegen in $D$.

$f^{\prime\prime}(x)=2{,}4x-3{,}6$

$f^{\prime\prime}(-1)=-6<0$, also Hochpunkt, und $f^{\prime\prime}(4)=6>0$, also Tiefpunkt

$$
\begin{aligned}
f(-1)&=-0{,}4-1{,}8+4{,}8+3=5{,}6\\
f(4)&=25{,}6-28{,}8-19{,}2+3=-19{,}4
\end{aligned}
$$

Ergebnis: Das globale Maximum ist $5{,}6$ bei $x=-1$, das globale Minimum ist $-19{,}4$ bei $x=4$.

## Auflösung

**Fehler:** Hoch- und Tiefpunkt wurden ohne Vergleich mit den Rändern als globale Extremwerte angesehen. Sie sind aber nur in ihrer Umgebung am höchsten bzw. am tiefsten. Zu den Kandidaten gehören immer auch die Randstellen.

**Richtig:** Die Funktionswerte an den Rändern sind

$$
\begin{aligned}
f(-2)&=-3{,}2-7{,}2+9{,}6+3=2{,}2\\
f(8)&=204{,}8-115{,}2-38{,}4+3=54{,}2
\end{aligned}
$$

Der größte der vier Werte ist $54{,}2$, der kleinste $-19{,}4$. Das globale Maximum ist also $54{,}2$ bei $x=8$, das globale Minimum bleibt $-19{,}4$ bei $x=4$.

**Am Verlauf erkennbar:** Rechts vom Tiefpunkt steigt der Graph bis zum Rand $x=8$. Er kann dort höher liegen als der Hochpunkt, der Randwert muss also geprüft werden.
