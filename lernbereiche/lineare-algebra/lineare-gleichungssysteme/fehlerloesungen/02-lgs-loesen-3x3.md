---
layout: null
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/fehlerloesungen/02-lgs-loesen-3x3.html
fehlvorstellung: "Die Zeilenumformungen werden nur auf die Koeffizienten links vom Strich angewendet, die rechte Seite bleibt unverändert."
---
## Aufgabe

Lösen Sie das lineare Gleichungssystem.

$$
\begin{align*}
x_1 + x_2 + x_3 &= 6 \\
2x_1 + 3x_2 + x_3 &= 11 \\
x_1 + 3x_2 + x_3 &= 10
\end{align*}
$$

## Fehlerhafte Lösung

$$
\begin{pmatrix}
1 & 1 & 1 & | & 6\\
2 & 3 & 1 & | & 11\\
1 & 3 & 1 & | & 10
\end{pmatrix}
\quad
\begin{matrix}
\\
II-2\cdot I\\
III-I
\end{matrix}
$$

$$
\begin{pmatrix}
1 & 1 & 1 & | & 6\\
0 & 1 & -1 & | & 11\\
0 & 2 & 0 & | & 10
\end{pmatrix}
\quad
\begin{matrix}
\\
\\
III-2\cdot II
\end{matrix}
$$

$$
\begin{pmatrix}
1 & 1 & 1 & | & 6\\
0 & 1 & -1 & | & 11\\
0 & 0 & 2 & | & 10
\end{pmatrix}
$$

Rückwärtseinsetzen: $2x_3=10$, also $x_3=5$. Aus $x_2-5=11$ folgt $x_2=16$, aus $x_1+16+5=6$ folgt $x_1=-15$.

## Auflösung

**Fehler:** Die rechten Seiten wurden nicht mit umgeformt. Bei $II-2\cdot I$ wurden nur die Koeffizienten links vom Strich verrechnet, rechts blieb $11$ stehen; ebenso bei den anderen Umformungen. Eine Zeile der Matrix ist aber eine ganze Gleichung: Jede Umformung wirkt auf alle Einträge, auch rechts vom Strich.

**Richtig:**

$$
\begin{pmatrix}
1 & 1 & 1 & | & 6\\
0 & 1 & -1 & | & -1\\
0 & 2 & 0 & | & 4
\end{pmatrix}
\xrightarrow{III-2\cdot II}
\begin{pmatrix}
1 & 1 & 1 & | & 6\\
0 & 1 & -1 & | & -1\\
0 & 0 & 2 & | & 6
\end{pmatrix}
$$

$x_3=3$, $x_2=-1+3=2$, $x_1=6-2-3=1$.

**Ohne Nachrechnen erkennbar:** Die Probe zeigt den Fehler. Setzt man $x_1=-15$, $x_2=16$, $x_3=5$ in die zweite Gleichung ein, ergibt sich $2\cdot(-15)+3\cdot 16+5=23\neq 11$. Die erste Gleichung allein ist erfüllt ($-15+16+5=6$), weil sie unverändert blieb; die Probe muss deshalb mit allen Gleichungen gemacht werden.
