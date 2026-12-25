---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/12-wendestellen-kruemmung-spezialfaelle.html
fehlvorstellung: "An jeder Nullstelle der zweiten Ableitung wechselt das Vorzeichen, also ist jede eine Wendestelle."
---
## Aufgabe

Bestimme die Wendepunkte und die Krümmungsintervalle der Funktion $f(x)=0{,}15x^5-x^4+2x+3$.

## Fehlerhafte Lösung

$$
\begin{aligned}
f'(x)&=0{,}75x^4-4x^3+2\\
f^{\prime\prime}(x)&=3x^3-12x^2\\
x^2\cdot(3x-12)&=0
\end{aligned}
$$

Also gilt $x=0$ oder $3x-12=0$, das ergibt $x=4$.

$f^{\prime\prime}(5)=375-300=75>0$, also ist $f$ auf $[4;\infty)$ linksgekrümmt.

An den Nullstellen von $f^{\prime\prime}$ wechselt die Krümmung. Also ist $f$ auf $[0;4]$ rechtsgekrümmt und auf $(-\infty;0]$ wieder linksgekrümmt.

$$
\begin{aligned}
f(0)&=3\\
f(4)&=153{,}6-256+8+3=-91{,}4
\end{aligned}
$$

Ergebnis: Wendepunkte $W_1(0\mid 3)$ und $W_2(4\mid -91{,}4)$, linksgekrümmt auf $(-\infty;0]$ und $[4;\infty)$, rechtsgekrümmt auf $[0;4]$

## Auflösung

**Fehler:** Es wurde angenommen, dass die Krümmung an jeder Nullstelle von $f^{\prime\prime}$ wechselt. Eine Nullstelle ist aber nur ein Kandidat. Ob das Vorzeichen wechselt, muss mit einer Teststelle in jedem Intervall geprüft werden.

**Richtig:** Die Kandidaten und die $y$-Werte stimmen. An den Teststellen gilt

$$
\begin{aligned}
f^{\prime\prime}(-1)&=-3-12=-15<0\\
f^{\prime\prime}(1)&=3-12=-9<0\\
f^{\prime\prime}(5)&=75>0
\end{aligned}
$$

Bei $x=0$ wechselt das Vorzeichen nicht, bei $x=4$ wechselt es von $-$ nach $+$. Der einzige Wendepunkt ist $W(4\mid -91{,}4)$. $f$ ist rechtsgekrümmt auf $(-\infty;4]$ und linksgekrümmt auf $[4;\infty)$.

**Am Term erkennbar:** Für jede negative Zahl $x$ sind beide Summanden $3x^3$ und $-12x^2$ negativ. Links von $0$ ist $f^{\prime\prime}(x)$ also negativ, $f$ kann dort nicht linksgekrümmt sein.
