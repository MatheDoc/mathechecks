---
layout: null
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/fehlerloesungen/01-nachweis.html
fehlvorstellung: "Positive Nullstellen von $K'$ gelten als erfülltes Kriterium, obwohl sie Extremstellen sind und $K$ zwischen ihnen fällt."
---
## Aufgabe

Prüfe, ob die Funktion $K(x)=x^3-9x^2+15x+40$ ($x$ in ME, $K(x)$ in GE) einen ertragsgesetzlichen Kostenverlauf beschreibt.

## Fehlerhafte Lösung

**Funktionsart und Fixkosten:** $K$ ist ganzrational dritten Grades mit $a=1>0$, und es gilt $K(0)=40>0$.

**Monotonie:**

$$
\begin{align*}
K'(x)=3x^2-18x+15&=0\quad |:3\\
x^2-6x+5&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=3\pm\sqrt{9-5}=3\pm 2
\end{align*}
$$

Die Lösungen $x_1=1$ und $x_2=5$ sind beide positiv. Das Kriterium ist erfüllt.

**Wendestelle:** $K^{\prime\prime}(x)=6x-18=0$ ergibt $x_w=3>0$.

Alle vier Kriterien sind erfüllt, der Kostenverlauf ist ertragsgesetzlich.

## Auflösung

**Fehler:** Der Schluss bei der Monotonie. Die Rechnung stimmt, aber positive Nullstellen von $K'$ sprechen nicht für, sondern gegen das Kriterium: $x_1=1$ und $x_2=5$ sind Extremstellen von $K$. Positiv sein muss nur die Wendestelle.

**Richtig:** Der Term unter der Wurzel ist $4>0$, also hat $K$ zwei Extremstellen und fällt zwischen 1 ME und 5 ME. $K$ ist nicht monoton wachsend und damit nicht ertragsgesetzlich.

**Bestätigung:** Zum Beispiel ist $K(1)=47$, aber $K(5)=15$. Die größere Menge würde weniger kosten.
