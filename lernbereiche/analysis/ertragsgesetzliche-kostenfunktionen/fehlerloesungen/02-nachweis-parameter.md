---
layout: null
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/fehlerloesungen/02-nachweis-parameter.html
fehlvorstellung: "Die Existenz einer Wendestelle gilt als erfülltes Kriterium, obwohl ihr Vorzeichen vom Parameter abhängt."
---
## Aufgabe

Bestimme die Werte von $b$, für die $K_b(x)=2x^3-bx^2+24x+30$ mit $b\in\mathbb{R}$ ($x$ in ME, $K_b(x)$ in GE) ertragsgesetzlich ist.

## Fehlerhafte Lösung

**Funktionsart und Fixkosten:** $K_b$ ist ganzrational dritten Grades mit dem Leitkoeffizienten $2>0$, und es gilt $K_b(0)=30>0$.

**Wendestelle:** $K_b^{\prime\prime}(x)=12x-2b=0$ ergibt $x_w=\frac{b}{6}$. Es gibt also für jedes $b$ eine Wendestelle, das Kriterium ist immer erfüllt.

**Monotonie:**

$$
\begin{align*}
K_b'(x)=6x^2-2bx+24&=0\quad |:6\\
x^2-\frac{b}{3}\,x+4&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=\frac{b}{6}\pm\sqrt{\frac{b^2}{36}-4}
\end{align*}
$$

Aus $\frac{b^2}{36}-4\leq 0$ folgt $b^2\leq 144$, also $-12\leq b\leq 12$.

$K_b$ ist ertragsgesetzlich für $-12\leq b\leq 12$.

## Auflösung

**Fehler:** Der Schluss bei der Wendestelle. Es genügt nicht, dass es eine Wendestelle gibt, sie muss positiv sein. Ihre Lage hängt hier von $b$ ab.

**Richtig:** $x_w=\frac{b}{6}>0$ gilt nur für $b>0$. Zusammen mit $-12\leq b\leq 12$ ist $K_b$ für $0 < b\leq 12$ ertragsgesetzlich.

**Kontrolle:** Zum Beispiel ergibt $b=0$ die Funktion $K_0(x)=2x^3+24x+30$ mit der Wendestelle $x_w=0$. Die Kosten steigen von Anfang an progressiv, die degressive Phase fehlt. Das Gleiche gilt für jeden negativen Wert von $b$.
