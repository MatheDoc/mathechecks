---
layout: null
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/beispiele/02-nachweis-parameter.html
---
Für welche Werte von $a$ ist $K_a(x)=x^3-9x^2+ax+60$ ertragsgesetzlich?

- Funktionsart: $K_a$ ist ganzrational dritten Grades mit dem Leitkoeffizienten $1>0$.
- Fixkosten: Da $K_a(0)=60$ für alle $a$ gilt, ist der $y$-Achsenabschnitt immer positiv.
- Wendestelle: $K_a^{\prime\prime}(x)=6x-18=0$ ergibt $x_w=3$. Die Wendestelle ist also für alle $a$ positiv.
- Monotonie: Wir berechnen die Nullstellen von $K_a'(x)=3x^2-18x+a$.

$$
\begin{align*}
3x^2-18x+a&=0\quad |:3\\
x^2-6x+\frac{a}{3}&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=-\frac{-6}{2}\pm\sqrt{\left(\frac{-6}{2}\right)^2-\frac{a}{3}}\\
x_{1,2}&=3\pm\sqrt{9-\frac{a}{3}}
\end{align*}
$$

Die Funktion $K_a$ ist genau dann monoton wachsend, wenn der Leitkoeffizient positiv ist und keine Extremstellen existieren. Dies ist genau dann der Fall, wenn der Term unter der Wurzel nicht positiv ist:

$$
\begin{align*}
9-\frac{a}{3}&\leq 0\quad |+\frac{a}{3}\\
9&\leq \frac{a}{3}\quad |\cdot 3\\
27&\leq a
\end{align*}
$$

Also ist $K_a$ für $a\geq 27$ ertragsgesetzlich.
