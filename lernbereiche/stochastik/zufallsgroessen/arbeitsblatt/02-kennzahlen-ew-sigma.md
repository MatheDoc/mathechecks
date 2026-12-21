---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Erwartungswert und Standardabweichung berechnen"
check_id: stochastik__zufallsgroessen__02
gebiet: stochastik
lernbereich: zufallsgroessen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/zufallsgroessen/arbeitsblatt/02-kennzahlen-ew-sigma.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Abiturstufe plant für das Schulfest ein Glücksrad mit 2&nbsp;€ Einsatz und hat zwei Varianten entworfen. Bei Variante A wird einmal gedreht: Mit der Wahrscheinlichkeit $0{,}5$ landet der Zeiger auf einer Niete, mit $0{,}3$ auf einem Feld, das 2&nbsp;€ auszahlt, und mit $0{,}2$ auf einem Feld, das 5&nbsp;€ auszahlt. Bei Variante B wird ein Rad mit einem Sternfeld zweimal gedreht; bei zwei Sternen gibt es einen Jackpot von 20&nbsp;€, bei genau einem Stern 2,50&nbsp;€, sonst nichts. Die Zufallsgrößen $X_A$ und $X_B$ beschreiben den Gewinn einer spielenden Person in €, also Auszahlung minus Einsatz. Die Wahrscheinlichkeiten geben an, welcher Anteil der Spiele auf lange Sicht mit dem jeweiligen Gewinn endet.

Die Wahrscheinlichkeitsverteilungen der beiden Varianten:

| $x_i$          | $-2$     | $0$      | $3$      |
| -------------- | -------- | -------- | -------- |
| $P(X_A = x_i)$ | $0{,}5$  | $0{,}3$  | $0{,}2$  |

| $x_i$          | $-2$      | $0{,}5$   | $18$      |
| -------------- | --------- | --------- | --------- |
| $P(X_B = x_i)$ | $0{,}64$  | $0{,}32$  | $0{,}04$  |

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Bei einem Schulfest wird Variante A 100-mal gespielt. Trage ein, wie oft jeder Gewinn ungefähr vorkommt und wie viel Gewinn er insgesamt bringt.

| Gewinn in €                     | $-2$ | $0$ | $3$ |
| ------------------------------- | ---- | --- | --- |
| ungefähre Anzahl der Spiele     |      |     |     |
| Gewinn insgesamt in €           |      |     |     |
{: .ab-ausfuelltabelle}

Gewinn insgesamt: <span class="ab-luecke" style="width:30mm"></span> €, im Durchschnitt pro Spiel: <span class="ab-luecke" style="width:30mm"></span> €

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Bei Variante A gewinnt man im Durchschnitt $\frac{-2+0+3}{3}\approx 0{,}33$&nbsp;€ pro Spiel.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei Variante B liegen die möglichen Gewinne weiter auseinander als bei Variante A.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei Variante B ist der Jackpot der häufigste Ausgang eines Spiels.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei Variante B verliert man häufiger 2&nbsp;€ als bei Variante A.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Auf lange Sicht endet der Anteil $0{,}5$ der Spiele mit $-2$&nbsp;€, also etwa 50 von 100 Spielen:

| Gewinn in €                 | $-2$   | $0$ | $3$  |
| --------------------------- | ------ | --- | ---- |
| ungefähre Anzahl der Spiele | $50$   | $30$ | $20$ |
| Gewinn insgesamt in €       | $-100$ | $0$ | $60$ |

Gewinn insgesamt: $-100+0+60=-40$, also $-40$&nbsp;€; im Durchschnitt pro Spiel: $-40:100=-0{,}40$, also $-0{,}40$&nbsp;€.

b)

1. Falsch: Die drei Gewinne kommen nicht gleich oft vor. Der Durchschnitt aus a) ist $-0{,}40$&nbsp;€, weil der Verlust von 2&nbsp;€ in der Hälfte der Spiele vorkommt.
2. Richtig: Bei A liegen die Gewinne zwischen $-2$&nbsp;€ und $3$&nbsp;€, bei B zwischen $-2$&nbsp;€ und $18$&nbsp;€.
3. Falsch: Der Jackpot hat nur die Wahrscheinlichkeit $0{,}04$, am häufigsten verliert man 2&nbsp;€.
4. Richtig: $0{,}64>0{,}5$.
</div>
</section>

<div class="ab-info" markdown="1">
Wird ein Zufallsexperiment sehr oft wiederholt, tritt jeder Wert $x_i$ ungefähr mit dem Anteil $P(X=x_i)$ auf. Der Mittelwert auf lange Sicht ist deshalb ein **gewichtetes Mittel**: Wahrscheinlichere Werte zählen stärker als seltene. Diese Kennzahl heißt **Erwartungswert**:

$$
E(X) = x_1 \cdot P(X = x_1) + x_2 \cdot P(X = x_2) + \ldots + x_n \cdot P(X = x_n) = \sum_{i=1}^{n} x_i \cdot P(X = x_i)
$$

Wie stark die Werte um den Erwartungswert schwanken, misst die **Standardabweichung** $\sigma(X)$ (lies: Sigma von $X$). Sie fasst die Abweichungen $x_i-E(X)$ zusammen; diese werden quadriert, damit sich positive und negative Abweichungen nicht gegenseitig aufheben:

$$
\sigma(X) = \sqrt{\sum_{i=1}^{n} (x_i - E(X))^2 \cdot P(X = x_i)}
$$

Der Ausdruck unter der Wurzel heißt **Varianz** $\sigma^2(X)$. Weil quadriert wird, hat sie bei einem Gewinn in € die Einheit €²; erst die Wurzel liefert wieder eine Größe in €.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Erwartungswert:** Jeden Wert mit seiner Wahrscheinlichkeit multiplizieren und die Produkte addieren. Negative Werte stehen in Klammern.
2. **Abweichungen:** Von jedem Wert den Erwartungswert abziehen. Ist $E(X)$ negativ, wird aus „minus minus“ ein Plus, z.&nbsp;B. $3-(-1{,}5)=4{,}5$.
3. **Varianz:** Jede Abweichung quadrieren, mit der Wahrscheinlichkeit ihres Werts multiplizieren und alles addieren.
4. **Standardabweichung:** Aus der Varianz die Wurzel ziehen.
5. **Hochrechnen:** Bei $n$ Durchführungen ist insgesamt etwa $n \cdot E(X)$ zu erwarten.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Beim Glücksrad der Abiturstufe beschreibt $X_B$ den Gewinn einer spielenden Person in € bei Variante B (zweimal drehen, Jackpot):

| $x_i$          | $-2$      | $0{,}5$   | $18$      |
| -------------- | --------- | --------- | --------- |
| $P(X_B = x_i)$ | $0{,}64$  | $0{,}32$  | $0{,}04$  |

a) Vervollständige die Berechnung des Erwartungswerts.

$$
\begin{align*}
E(X_B) &= (-2) \cdot 0{,}64 + \luecke[15mm] \cdot \luecke[15mm] + \luecke[15mm] \cdot \luecke[15mm] \\
&= -1{,}28 + \luecke[20mm] + \luecke[20mm] \\
&= \luecke[20mm]
\end{align*}
$$

b) Vervollständige die Berechnung der Standardabweichung (auf zwei Nachkommastellen gerundet).

$$
\begin{align*}
\sigma(X_B) &= \sqrt{(-2-(\luecke[18mm]))^2 \cdot 0{,}64 + (0{,}5-(\luecke[18mm]))^2 \cdot 0{,}32 + (18-(\luecke[18mm]))^2 \cdot 0{,}04} \\
&= \sqrt{(\luecke[20mm])^2 \cdot 0{,}64 + (\luecke[20mm])^2 \cdot 0{,}32 + (\luecke[20mm])^2 \cdot 0{,}04} \\
&= \sqrt{\luecke[25mm] + \luecke[25mm] + \luecke[25mm]} \\
&= \sqrt{\luecke[20mm]} \\
&\approx \luecke[20mm]
\end{align*}
$$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

$$
\begin{align*}
E(X_B) &= (-2) \cdot 0{,}64 + 0{,}5 \cdot 0{,}32 + 18 \cdot 0{,}04 \\
&= -1{,}28 + 0{,}16 + 0{,}72 \\
&= -0{,}4
\end{align*}
$$

b) Wegen $E(X_B)=-0{,}4$ ist z.&nbsp;B. $-2-(-0{,}4)=-2+0{,}4=-1{,}6$.

$$
\begin{align*}
\sigma(X_B) &= \sqrt{(-2-(-0{,}4))^2 \cdot 0{,}64 + (0{,}5-(-0{,}4))^2 \cdot 0{,}32 + (18-(-0{,}4))^2 \cdot 0{,}04} \\
&= \sqrt{(-1{,}6)^2 \cdot 0{,}64 + 0{,}9^2 \cdot 0{,}32 + 18{,}4^2 \cdot 0{,}04} \\
&= \sqrt{1{,}6384 + 0{,}2592 + 13{,}5424} \\
&= \sqrt{15{,}44} \\
&\approx 3{,}93
\end{align*}
$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="4" data-raum="4,6,2" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
a) $E(X) = 0 \cdot 0{,}31 + 1 \cdot 0{,}37 + 2 \cdot 0{,}2 + 3 \cdot 0{,}05 + 4 \cdot 0{,}07 = 0 + 0{,}37 + 0{,}4 + 0{,}15 + 0{,}28 = 1{,}2$

b) Abweichungen vom Erwartungswert: $-1{,}2$; $-0{,}2$; $0{,}8$; $1{,}8$; $2{,}8$

$$
\begin{align*}
\sigma(X) &= \sqrt{1{,}44 \cdot 0{,}31 + 0{,}04 \cdot 0{,}37 + 0{,}64 \cdot 0{,}2 + 3{,}24 \cdot 0{,}05 + 7{,}84 \cdot 0{,}07} \\
&= \sqrt{0{,}4464 + 0{,}0148 + 0{,}128 + 0{,}162 + 0{,}5488} \\
&= \sqrt{1{,}3} \approx 1{,}14
\end{align*}
$$

c) $300 \cdot 1{,}2 = 360$: In 300 Tagen sind etwa 360 Notfalleinsätze zu erwarten.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="6" data-raum="4,7,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
a) $E(X) = (-1) \cdot 0{,}69 + 0 \cdot 0{,}2 + 4 \cdot 0{,}09 + 9 \cdot 0{,}02 = -0{,}69 + 0 + 0{,}36 + 0{,}18 = -0{,}15$&nbsp;€

b) Abweichungen vom Erwartungswert: $-1-(-0{,}15)=-0{,}85$; $0{,}15$; $4{,}15$; $9{,}15$

$$
\begin{align*}
\sigma(X) &= \sqrt{0{,}7225 \cdot 0{,}69 + 0{,}0225 \cdot 0{,}2 + 17{,}2225 \cdot 0{,}09 + 83{,}7225 \cdot 0{,}02} \\
&= \sqrt{0{,}498525 + 0{,}0045 + 1{,}550025 + 1{,}67445} \\
&= \sqrt{3{,}7275} \approx 1{,}93
\end{align*}
$$

Die Standardabweichung beträgt etwa 1,93&nbsp;€.

c) $500 \cdot (-0{,}15) = -75$: Die Spielenden haben zusammen einen Gewinn von etwa $-75$&nbsp;€ zu erwarten, verlieren also etwa 75&nbsp;€.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="6" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass die angegebene Standardabweichung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Beim Dosenwerfen auf dem Schulfest kostet ein Durchgang 2&nbsp;€. Mit der Wahrscheinlichkeit $0{,}55$ fällt keine Dose um, dann gibt es nichts. Mit $0{,}3$ fallen einige Dosen um, dann werden 2&nbsp;€ ausgezahlt; mit $0{,}15$ fallen alle Dosen um, dann werden 6&nbsp;€ ausgezahlt. Die Zufallsgröße $X$ beschreibt den Gewinn einer werfenden Person in €.

a) Berechne den Erwartungswert und die Standardabweichung von $X$ (auf zwei Nachkommastellen gerundet).

<div class="ab-raum" style="--zeilen:8"></div>

b) Der Einsatz wird auf 1,50&nbsp;€ gesenkt, die Auszahlungen bleiben gleich. Die Zufallsgröße $Y$ beschreibt den neuen Gewinn in €. Gib $E(Y)$ und $\sigma(Y)$ ohne neue Rechnung an und begründe allgemein.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Werte: $0-2=-2$, $2-2=0$, $6-2=4$.

$$
\begin{align*}
E(X) &= (-2) \cdot 0{,}55 + 0 \cdot 0{,}3 + 4 \cdot 0{,}15 = -1{,}1 + 0 + 0{,}6 = -0{,}5 \\
\sigma(X) &= \sqrt{(-1{,}5)^2 \cdot 0{,}55 + 0{,}5^2 \cdot 0{,}3 + 4{,}5^2 \cdot 0{,}15} \\
&= \sqrt{1{,}2375 + 0{,}075 + 3{,}0375} \\
&= \sqrt{4{,}35} \approx 2{,}09
\end{align*}
$$

Der Erwartungswert beträgt $-0{,}50$&nbsp;€, die Standardabweichung etwa 2,09&nbsp;€.

b) $E(Y)=0$&nbsp;€ und $\sigma(Y)\approx 2{,}09$&nbsp;€. Jeder Wert steigt um $0{,}5$, die Wahrscheinlichkeiten bleiben gleich. Im Erwartungswert kommt deshalb $0{,}5 \cdot (0{,}55+0{,}3+0{,}15)=0{,}5$ hinzu. Die Abweichungen $y_i-E(Y)$ sind dieselben wie $x_i-E(X)$, weil Wert und Erwartungswert um denselben Betrag steigen; deshalb ändert sich die Standardabweichung nicht. Allgemein verschiebt ein fester Zuschlag auf alle Werte den Erwartungswert um diesen Betrag und lässt die Standardabweichung gleich.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,5,7,8,9" data-titel="Abschlusscheck"></div>
</section>
