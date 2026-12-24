---
layout: null
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/fehlerloesungen/06-funktionen-mit-parameter.html
fehlvorstellung: "Der Parameterwert, bei dem weder Gewinn noch Verlust entsteht, wird wie eine Gewinnschwelle gedeutet: Oberhalb davon wird Gewinn erzielt."
---
## Aufgabe

Eine Schokoladenmanufaktur ist alleinige Anbieterin einer patentierten Fruchtschokolade. Die Kosten hängen über den Parameter $a$ vom Kakaopreis ab: Je teurer der Kakao, desto größer ist $a$. Es gilt ($x$ in ME, $p$ in GE/ME, $K_a$ in GE):

$$
\begin{align*}
p(x)&=-3x+70\\
K_a(x)&=0{,}5x^3-4x^2+ax+60 \quad\text{mit } 30\le a\le 60
\end{align*}
$$

Bestimme die Werte von $a$, für die bei 4 ME Gewinn erzielt wird.

## Fehlerhafte Lösung

Gewinnfunktion: $G_a(x)=p(x)\cdot x-K_a(x)=-0{,}5x^3+x^2+(70-a)x-60$

$$
\begin{align*}
G_a(4)&=0\\
-0{,}5\cdot 4^3+4^2+(70-a)\cdot 4-60&=0\\
204-4a&=0\\
a&=51
\end{align*}
$$

Für $a=51$ entsteht bei 4 ME weder Gewinn noch Verlust. Hier liegt also die Gewinnschwelle, ab ihr wird Gewinn erzielt: Bei 4 ME macht die Manufaktur für $a>51$ Gewinn.

## Auflösung

**Fehler:** Der Parameter wurde wie die Menge behandelt. Ab der Gewinnschwelle wird Gewinn erzielt, wenn die *Menge* wächst. Hier ist die Menge fest (4 ME) und $a$ verändert sich. Der Wert $a=51$ ist nur die Grenze; auf welcher Seite Gewinn entsteht, muss eigens geprüft werden.

**Richtig:** Der Gewinn bei 4 ME beträgt $G_a(4)=204-4a$. Wird $a$ größer, wird er kleiner. Testwert: $G_{50}(4)=204-4\cdot 50=4>0$. Bei 4 ME wird also für $a<51$ Gewinn erzielt, im angegebenen Bereich für $30\le a<51$.

**Ohne Rechnung erkennbar:** Ein größeres $a$ bedeutet teureren Kakao. Bei gleicher Menge und gleichem Preis kann der Gewinn dadurch nur sinken.
