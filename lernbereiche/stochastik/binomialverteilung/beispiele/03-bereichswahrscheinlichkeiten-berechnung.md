---
layout: null
permalink: /lernbereiche/stochastik/binomialverteilung/beispiele/03-bereichswahrscheinlichkeiten-berechnung.html
---
Wir suchen die Wahrscheinlichkeiten der angegebenen Ereignisse

1. mit Hilfe kumulierter Wahrscheinlichkeiten,
2. mit Hilfe des Taschenrechners: $\operatorname{Bcd}(a;b;n;p)$ liefert $P(a\leq X\leq b)$.

Eine Basketballspielerin wirft 20-mal von der Dreierlinie und trifft jeweils mit einer Wahrscheinlichkeit von 10 % ($n=20$ und $p=0{,}1$). Sie erzielt


- genau 6 Treffer.

    $$
    \begin{align*}
    P(X=6) &= P(X\leq 6) - P(X\leq 5) \approx 0{,}9976 - 0{,}9887 = 0{,}0089 \\
    P(X=6) &= \operatorname{Bcd}(6;6;20;0{,}1) \approx 0{,}0089
    \end{align*}
    $$

* höchstens 4 Treffer.

    $$
    \begin{align*}
    P(X\leq 4) &\approx 0{,}9568 \\
    P(X\leq 4) &= \operatorname{Bcd}(0;4;20;0{,}1) \approx 0{,}9568
    \end{align*}
    $$

- mindestens 6 Treffer.

    $$
    \begin{align*}
    P(X\geq 6) &= 1 - P(X\leq 5) \approx 1-0{,}9887= 0{,}0113 \\
    P(X\geq 6) &= \operatorname{Bcd}(6;20;20;0{,}1) \approx 0{,}0113
    \end{align*}
    $$

- weniger als 3 Treffer.

    $$
    \begin{align*}
    P(X<3) &= P(X\leq 2) \approx 0{,}6769 \\
    P(X<3) &= \operatorname{Bcd}(0;2;20;0{,}1) \approx 0{,}6769
    \end{align*}
    $$

- mehr als 3 Treffer.

    $$
    \begin{align*}
    P(X>3) &= 1 - P(X\leq 3) \approx 1-0{,}8670=0{,}1330 \\
    P(X>3) &= \operatorname{Bcd}(4;20;20;0{,}1) \approx 0{,}1330
    \end{align*}
    $$

- mehr als 1 und höchstens 5 Treffer.

    $$
    \begin{align*}
    P(1 < X \leq 5) &= P(X\leq 5) - P(X\leq 1) \approx 0{,}9887-0{,}3917=0{,}5970 \\
    P(1 < X \leq 5) &= \operatorname{Bcd}(2;5;20;0{,}1) \approx 0{,}5970
    \end{align*}
    $$

- zwischen einschließlich 3 und ausschließlich 9 Treffer.

    $$
    \begin{align*}
    P(3 \leq X < 9) &= P(X\leq 8) - P(X\leq 2) \approx 0{,}9999-0{,}6769 = 0{,}3230 \\
    P(3 \leq X < 9) &= \operatorname{Bcd}(3;8;20;0{,}1) \approx 0{,}3230
    \end{align*}
    $$

- weniger als 4 oder mehr als 6 Treffer.

    Das gegebene Ereignis setzt sich aus den beiden Ereignissen $X<4$ und $X>6$ zusammen:

    $$
    \begin{align*}
    P(X<4 \text{ oder } X>6) &= P(X\leq 3) + (1 - P(X\leq 6)) \approx 0{,}8670 + 0{,}0024=0{,}8694 \\
    P(X<4 \text{ oder } X>6) &= \operatorname{Bcd}(0;3;20;0{,}1) + \operatorname{Bcd}(7;20;20;0{,}1) \approx 0{,}8670 + 0{,}0024=0{,}8694
    \end{align*}
    $$

- in höchstens 13 % der Würfe einen Treffer.

    Hier berechnen wir zunächst die Intervallgrenzen: $0{,}13\cdot 20=2{,}6$. Dann haben wir:

    $$
    \begin{align*}
    P(X \leq 2{,}6) &= P(X \leq 2) \approx 0{,}6769\\
    P(X \leq 2{,}6) &= \operatorname{Bcd}(0;2;20;0{,}1) \approx 0{,}6769
    \end{align*}
    $$

- in mehr als einem Drittel der Würfe einen Treffer.

    Hier berechnen wir zunächst die Intervallgrenzen: $\frac{20}{3} \approx 6{,}7$. Dann haben wir:

    $$
    \begin{align*}
    P(X > 6{,}7) &= P(X \geq 7) = 1 - P(X \leq 6) \approx 1 - 0{,}9976 = 0{,}0024 \\
    P(X > 6{,}7) &= P(X \geq 7)= \operatorname{Bcd}(7;20;20;0{,}1) \approx 0{,}0024
    \end{align*}
    $$

- höchstens 15 Fehlwürfe.

    Hier werden die Fehlwürfe gezählt und nicht die Treffer. Die Zufallsgröße $Y$ gibt die Anzahl der Fehlwürfe an, für sie ist $p=0{,}9$.

    $$
    \begin{align*}
    P(Y \leq 15) &\approx 0{,}0432\\
    P(Y \leq 15)&=\operatorname{Bcd}(0;15;20;0{,}9) \approx 0{,}0432
    \end{align*}
    $$

- nur im ersten und letzten Wurf einen Treffer.

    Es liegt keine binomialverteilte Zufallsgröße vor, da es nicht um die Anzahl der Treffer von 20 Würfen geht, sondern um eine konkrete Wurffolge: 1. Treffer, 2. Fehlwurf, 3. Fehlwurf, …, 19. Fehlwurf, 20. Treffer. Das Ereignis entspricht also genau einem Pfad im Baumdiagramm.

    $$
    P(\text{1. und 20. Treffer, Rest Fehlwurf})=0{,}1^2 \cdot 0{,}9^{18} \approx 0{,}0015
    $$


- im 3. und 14. Wurf einen Treffer.

    Hier geht es nur um den 3. und 14. Wurf, alles andere ist irrelevant. Daher ist

    $$
    P(\text{3. und 14. Treffer})=0{,}1\cdot 0{,}1=0{,}01
    $$
