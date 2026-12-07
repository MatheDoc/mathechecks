---
layout: null
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/fehlerloesungen/04-kennzahlen-rechnerisch.html
fehlvorstellung: "Im Polypol wird nicht nur der Erlös, sondern auch der Gewinn an der Kapazitätsgrenze maximal."
---
## Aufgabe

Ein Unternehmen verkauft sein Produkt auf einem Markt mit vielen Anbietern zum Marktpreis von $60$ GE/ME. Es gilt

$$
\begin{align*}
K(x)&=x^3-12x^2+60x+98\\
G(x)&=-x^3+12x^2-98
\end{align*}
$$

Die Kapazitätsgrenze beträgt 12 ME. Bestimmen Sie die gewinnmaximale Menge und den maximalen Gewinn.

## Fehlerhafte Lösung

Im Polypol steigt die Erlösgerade immer weiter. Der Gewinn ist deshalb an der Kapazitätsgrenze am größten: $x_{Gmax}=12$ ME.

$$
G(12)=-12^3+12\cdot 12^2-98=-1\,728+1\,728-98=-98
$$

Die gewinnmaximale Menge beträgt 12 ME, der maximale Gewinn $-98$ GE.

## Auflösung

**Fehler:** Was für den Erlös gilt, wurde auf den Gewinn übertragen. Der Erlös steigt im Polypol bis zur Kapazitätsgrenze, die Kosten steigen aber bei großen Mengen immer schneller. Der Gewinn hat deshalb in der Regel einen Hochpunkt vor der Kapazitätsgrenze, der mit $G'(x)=0$ bestimmt wird.

**Richtig:** $G'(x)=-3x^2+24x$ und $G^{\prime\prime}(x)=-6x+24$.

$$
\begin{align*}
\text{Notwendige Bedingung: }& -3x^2+24x=0 \Rightarrow x_1=0,\ x_2=8\\
\text{Hinreichende Bedingung: }& G^{\prime\prime}(8)=-24<0 \text{ (Maximum)}\\
& G(8)=-512+768-98=158
\end{align*}
$$

Die gewinnmaximale Menge beträgt 8 ME, sie liegt unterhalb der Kapazitätsgrenze. Der maximale Gewinn beträgt 158 GE.

**Ohne Rechnung erkennbar:** $-98$ GE ist genau der Verlust ohne Produktion, $G(0)=-98$ (die Fixkosten). Ein maximaler Gewinn in dieser Höhe hieße, dass sich keine Produktionsmenge mehr lohnt als gar keine. Tatsächlich liegt die Kapazitätsgrenze hier hinter der Gewinngrenze von etwa $11{,}22$ ME, bei 12 ME macht das Unternehmen also Verlust.
