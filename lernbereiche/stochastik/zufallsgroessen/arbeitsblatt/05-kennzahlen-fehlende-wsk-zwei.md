---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Zwei fehlende Wahrscheinlichkeiten bestimmen"
check_id: stochastik__zufallsgroessen__05
gebiet: stochastik
lernbereich: zufallsgroessen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/zufallsgroessen/arbeitsblatt/05-kennzahlen-fehlende-wsk-zwei.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Abiturstufe betreibt beim Schulfest ein Glücksrad mit 2&nbsp;€ Einsatz. Mit dem bisherigen Rad macht sie pro Spiel im Mittel 0,40&nbsp;€ Gewinn. Für das nächste Fest plant sie ein neues Rad mit vier Arten von Feldern: Nieten sowie Felder, die 2&nbsp;€, 5&nbsp;€ oder 10&nbsp;€ auszahlen. Die Nieten sollen die Hälfte des Rades ausmachen, das 10-€-Feld 3&nbsp;%. Wie groß das 2-€-Feld und das 5-€-Feld werden, ist noch offen. Der Anteil eines Feldes am Rad ist die Wahrscheinlichkeit, dass der Zeiger darauf stehen bleibt. Die Zufallsgröße $X$ beschreibt die Auszahlung in € bei einem Spiel:

| $x_i$        | $0$     | $2$ | $5$ | $10$     |
| ------------ | ------- | --- | --- | -------- |
| $P(X = x_i)$ | $0{,}5$ | $x$ | $y$ | $0{,}03$ |

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Wie viel Prozent des neuen Rades machen das 2-€-Feld und das 5-€-Feld zusammen aus? <span class="ab-luecke" style="width:20mm"></span>&nbsp;%

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Mit dem Ergebnis aus a) liegt fest, wie groß das 2-€-Feld und das 5-€-Feld jeweils sind.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wird das 5-€-Feld größer und das 2-€-Feld um gleich viel kleiner, zahlt die Stufe im Mittel mehr aus.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Zahlt die Stufe im Mittel 1,80&nbsp;€ pro Spiel aus, macht sie im Mittel 0,20&nbsp;€ Gewinn pro Spiel.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wer auf dem 10-€-Feld landet, hat 10&nbsp;€ gewonnen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) $1 - (0{,}5 + 0{,}03) = 0{,}47$, also 47&nbsp;%.

b)

1. Falsch: Die 47&nbsp;% lassen sich auf viele Arten aufteilen, z.&nbsp;B. 40&nbsp;% und 7&nbsp;% oder 20&nbsp;% und 27&nbsp;%.
2. Richtig: Ein Teil des Rades zahlt dann 5&nbsp;€ statt 2&nbsp;€ aus, die mittlere Auszahlung steigt.
3. Richtig: Was vom Einsatz von 2&nbsp;€ nicht ausgezahlt wird, behält die Stufe: $2 - 1{,}8 = 0{,}2$.
4. Falsch: Ausgezahlt werden 10&nbsp;€, gewonnen sind nach Abzug des Einsatzes nur 8&nbsp;€.
</div>
</section>

<div class="ab-info" markdown="1">
Fehlen in einer Verteilung zwei Wahrscheinlichkeiten, reicht die Bedingung, dass alle Wahrscheinlichkeiten zusammen $1$ ergeben, nicht aus: Der Rest lässt sich auf viele Arten auf die beiden Unbekannten verteilen. Erst der vorgegebene Erwartungswert legt fest, welche Aufteilung passt. Beide Bedingungen zusammen ergeben ein lineares Gleichungssystem (kurz LGS) mit zwei Gleichungen und zwei Unbekannten.

Beim Glücksrad rechnet man hier bequemer mit der Auszahlung als mit dem Gewinn. Die mittlere Auszahlung ist der Einsatz minus dem Gewinn, den der Betreiber pro Spiel im Mittel macht.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Summengleichung:** gegebene Wahrscheinlichkeiten und beide Unbekannten addieren, gleich $1$ setzen, Zahlen zusammenfassen (z.&nbsp;B. zu $x+y=\ldots$).
2. **Erwartungswertgleichung:** jeden Wert mit seiner Wahrscheinlichkeit multiplizieren, die Summe gleich dem vorgegebenen Erwartungswert setzen, bekannte Produkte ausrechnen und auf die andere Seite bringen.
3. **LGS lösen:** die Summengleichung nach einer Unbekannten auflösen und in die Erwartungswertgleichung einsetzen.
4. **Zweite Unbekannte** aus der Summengleichung berechnen. Kontrolle: Beide Werte liegen zwischen $0$ und $1$.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Beim neuen Glücksrad der Abiturstufe (Einsatz 2&nbsp;€) beschreibt $X$ die Auszahlung in €. Die Nieten machen 50&nbsp;% des Rades aus, das 10-€-Feld 3&nbsp;%. Das 2-€-Feld hat den Anteil $x$, das 5-€-Feld den Anteil $y$. Die Stufe will wie bisher pro Spiel im Mittel 0,40&nbsp;€ Gewinn machen. Vervollständige die Rechnung.

| $x_i$        | $0$     | $2$ | $5$ | $10$     |
| ------------ | ------- | --- | --- | -------- |
| $P(X = x_i)$ | $0{,}5$ | $x$ | $y$ | $0{,}03$ |

Mittlere Auszahlung:

$$
E(X) = 2 - 0{,}4 = \luecke[18mm]
$$

1. Summengleichung: $0{,}5 + x + y + 0{,}03 = 1$, vereinfacht: $x + y = \luecke[18mm]$

2. Erwartungswertgleichung:

   $$
   \luecke[15mm] \cdot 0{,}5 + 2x + 5y + \luecke[15mm] \cdot 0{,}03 = \luecke[18mm]
   $$

   vereinfacht: $2x + 5y = \luecke[18mm]$

Summengleichung nach $x$ auflösen und einsetzen:

$$
\begin{align*}
x &= \luecke[18mm] - y \\
2(\luecke[18mm] - y) + 5y &= \luecke[18mm] \\
\luecke[18mm] + 3y &= \luecke[18mm] \quad |-\luecke[18mm] \\
3y &= \luecke[18mm] \quad |:3 \\
y &= \luecke[18mm]
\end{align*}
$$

Damit ist $x = \luecke[18mm] - \luecke[18mm] = \luecke[18mm]$.

Das 2-€-Feld macht <span class="ab-luecke" style="width:20mm"></span>&nbsp;% und das 5-€-Feld <span class="ab-luecke" style="width:20mm"></span>&nbsp;% des Rades aus.

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
$$
E(X) = 2 - 0{,}4 = 1{,}6
$$

1. $0{,}5 + x + y + 0{,}03 = 1$, vereinfacht: $x + y = 0{,}47$
2. $0 \cdot 0{,}5 + 2 \cdot x + 5 \cdot y + 10 \cdot 0{,}03 = 1{,}6$, vereinfacht: $2x + 5y = 1{,}3$

$$
\begin{align*}
x &= 0{,}47 - y \\
2(0{,}47 - y) + 5y &= 1{,}3 \\
0{,}94 + 3y &= 1{,}3 \quad |-0{,}94 \\
3y &= 0{,}36 \quad |:3 \\
y &= 0{,}12
\end{align*}
$$

Damit ist $x = 0{,}47 - 0{,}12 = 0{,}35$. Beide Werte liegen zwischen $0$ und $1$. Das 2-€-Feld macht 35&nbsp;% und das 5-€-Feld 12&nbsp;% des Rades aus.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="2" data-raum="10" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="2" markdown="1">
Mit $x = P(X=3)$ und $y = P(X=4)$:

1. $0{,}21 + 0{,}31 + 0{,}25 + x + y = 1$, vereinfacht: $x + y = 0{,}23$
2. $0 \cdot 0{,}21 + 1 \cdot 0{,}31 + 2 \cdot 0{,}25 + 3x + 4y = 1{,}58$, vereinfacht: $3x + 4y = 0{,}77$

$$
\begin{align*}
x &= 0{,}23 - y \\
3(0{,}23 - y) + 4y &= 0{,}77 \\
0{,}69 + y &= 0{,}77 \quad |-0{,}69 \\
y &= 0{,}08
\end{align*}
$$

Damit ist $x = 0{,}23 - 0{,}08 = 0{,}15$, also $P(X=3) = 0{,}15$ und $P(X=4) = 0{,}08$. Beide Werte liegen zwischen $0$ und $1$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="5" data-raum="11" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="5" markdown="1">
Der Betreiber macht im Mittel 0,68&nbsp;€ Gewinn, also beträgt die mittlere Auszahlung $E(X) = 2{,}5 - 0{,}68 = 1{,}82$.

Mit $x = P(X=5)$ und $y = P(X=10)$:

1. $0{,}54 + 0{,}26 + x + y = 1$, vereinfacht: $x + y = 0{,}2$
2. $0 \cdot 0{,}54 + 2 \cdot 0{,}26 + 5x + 10y = 1{,}82$, vereinfacht: $5x + 10y = 1{,}3$

$$
\begin{align*}
x &= 0{,}2 - y \\
5(0{,}2 - y) + 10y &= 1{,}3 \\
1 + 5y &= 1{,}3 \quad |-1 \\
5y &= 0{,}3 \quad |:5 \\
y &= 0{,}06
\end{align*}
$$

Damit ist $x = 0{,}2 - 0{,}06 = 0{,}14$, also $P(X=5) = 0{,}14$ und $P(X=10) = 0{,}06$. Beide Werte liegen zwischen $0$ und $1$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,6,3" data-titel="Aufgabe 5" data-zusatz="Prüfe dein Ergebnis aus b): Berechne die Summe aller Wahrscheinlichkeiten und den Erwartungswert."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Beim neuen Glücksrad der Abiturstufe (Einsatz 2&nbsp;€) zahlen die Felder 0&nbsp;€, 2&nbsp;€, 5&nbsp;€ oder 10&nbsp;€ aus. Die Nieten machen 50&nbsp;% des Rades aus, das 10-€-Feld 3&nbsp;%. Die Anteile $x$ des 2-€-Feldes und $y$ des 5-€-Feldes sind noch frei wählbar.

Jemand aus der Stufe schlägt vor, pro Spiel im Mittel 1&nbsp;€ einzunehmen. Zeige, dass das mit diesem Rad nicht möglich ist.

<div class="ab-raum" style="--zeilen:8"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Die mittlere Auszahlung müsste $2 - 1 = 1$ betragen. Aus $0{,}5 + x + y + 0{,}03 = 1$ folgt $x + y = 0{,}47$, aus $0 \cdot 0{,}5 + 2x + 5y + 10 \cdot 0{,}03 = 1$ folgt $2x + 5y = 0{,}7$:

$$
\begin{align*}
x &= 0{,}47 - y \\
2(0{,}47 - y) + 5y &= 0{,}7 \\
0{,}94 + 3y &= 0{,}7 \\
3y &= -0{,}24 \\
y &= -0{,}08
\end{align*}
$$

Eine Wahrscheinlichkeit kann nicht negativ sein, also gibt es kein solches Rad. Selbst ohne 5-€-Feld zahlt die Stufe im Mittel $2 \cdot 0{,}47 + 0{,}3 = 1{,}24$, also 1,24&nbsp;€ aus und macht höchstens 0,76&nbsp;€ Gewinn.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,1,2,4,9" data-titel="Abschlusscheck"></div>
</section>
