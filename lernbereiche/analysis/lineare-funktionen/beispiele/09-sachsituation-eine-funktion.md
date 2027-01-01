---
layout: null
permalink: /lernbereiche/analysis/lineare-funktionen/beispiele/09-sachsituation-eine-funktion.html
---

**Beispiel 1: Startwert und Änderungsrate gegeben**

Ein Wasserreservoir in einem Dorf enthält zu Beginn der Messung 200 Liter. Durch einen gleichmäßigen Abfluss verliert das Reservoir pro Stunde genau 15 Liter Wasser. Die Gemeinde möchte wissen, wann das Reservoir leer sein wird.

**a) Modellierung: Gleichung $ V(t) = m \cdot t + b $**

- Größen: $t$ ist die Zeit in Stunden, $V(t)$ die Wassermenge in Litern
- Änderungsrate: $-15$ Liter pro Stunde → $m = -15$
- Startwert (bei $t = 0$ Stunden): $200$ Liter → $b = 200$

$$V(t) = -15t + 200$$

**b) Funktionswert:** Wie viel Wasser ist nach $t = 6$ Stunden im Reservoir?

$$V(6) = -15 \cdot 6 + 200 = -90 + 200 = 110$$

Nach 6 Stunden sind noch $110$ Liter im Reservoir.

**c) Stelle zu einem Wert:** Wann sind noch $50$ Liter vorhanden?

$$
\begin{align*}
-15t + 200 &= 50 \quad | -200 \\
-15t &= -150 \quad | :(-15) \\
t &= 10
\end{align*}
$$

Nach $10$ Stunden sind noch $50$ Liter vorhanden.

**d) Nullstelle:** Wann ist das Reservoir leer?

$$
\begin{align*}
-15t + 200 &= 0 \quad | -200 \\
-15t &= -200 \quad | :(-15) \\
t &\approx 13{,}3
\end{align*}
$$

Nach etwa $13{,}3$ Stunden ist das Reservoir leer.

**Beispiel 2: Zwei Wertepaare gegeben**

Der Preis eines Fotobuchs steigt linear mit der Seitenzahl. Ein Buch mit 40 Seiten kostet 22 €, eines mit 100 Seiten kostet 40 €.

- Größen: $x$ ist die Seitenzahl, $K(x)$ der Preis in €. Die Wertepaare sind $(40 \mid 22)$ und $(100 \mid 40)$.
- Änderungsrate: Preisunterschied geteilt durch Unterschied der Seitenzahl

    $$m = \frac{40 - 22}{100 - 40} = \frac{18}{60} = 0{,}3$$

    Jede Seite kostet 0,30 €.

- Startwert: $(40 \mid 22)$ einsetzen

    $$
    \begin{align*}
    22 &= 0{,}3 \cdot 40 + b \\
    22 &= 12 + b \quad | -12 \\
    b &= 10
    \end{align*}
    $$

$$K(x) = 0{,}3x + 10$$
