---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/08-monotonieintervalle.html
fehlvorstellung: "Ist der Funktionswert an der Teststelle positiv, wächst die Funktion dort, ist er negativ, fällt sie."
---
## Aufgabe

Bestimme die Monotonieintervalle der Funktion $f(x)=0{,}2x^3+1{,}2x^2-3x-4$.

## Fehlerhafte Lösung

$$
\begin{aligned}
f'(x)=0{,}6x^2+2{,}4x-3&=0 && \mid :0{,}6\\
x^2+4x-5&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=-2\pm\sqrt{2^2+5}=-2\pm 3$, also $x_1=-5$ und $x_2=1$.

| Intervall | $(-\infty;-5]$ | $[-5;1]$ | $[1;\infty)$ |
|---|---|---|---|
| Teststelle | $x=-6$ | $x=0$ | $x=2$ |
| Wert | $f(-6)=14$ | $f(0)=-4$ | $f(2)=-3{,}6$ |
| Vorzeichen | $+$ | $-$ | $-$ |
| Folgerung | wachsend | fallend | fallend |

Ergebnis: $f$ ist streng monoton wachsend auf $(-\infty;-5]$ und streng monoton fallend auf $[-5;1]$ und $[1;\infty)$.

## Auflösung

**Fehler:** Die Teststellen wurden in $f$ statt in $f'$ eingesetzt. Das Vorzeichen von $f(x)$ sagt nur, ob der Graph über oder unter der $x$-Achse liegt. Ob er steigt oder fällt, zeigt das Vorzeichen von $f'(x)$.

**Richtig:** Die Nullstellen von $f'$ stimmen. An den Teststellen gilt

$$
\begin{aligned}
f'(-6)&=21{,}6-14{,}4-3=4{,}2>0\\
f'(0)&=-3<0\\
f'(2)&=2{,}4+4{,}8-3=4{,}2>0
\end{aligned}
$$

$f$ ist streng monoton wachsend auf $(-\infty;-5]$ und $[1;\infty)$ und streng monoton fallend auf $[-5;1]$.

**Am Ergebnis erkennbar:** Der Term beginnt mit $0{,}2x^3$, für sehr große $x$ werden die Funktionswerte also beliebig groß. Dann kann $f$ auf $[1;\infty)$ nicht fallen. Auch möglich: Die Parabel von $f'$ schneidet die $x$-Achse bei $x=1$, das Vorzeichen muss dort also wechseln.
