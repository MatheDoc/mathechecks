---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Intervallwahrscheinlichkeiten im Histogramm der Einzelwahrscheinlichkeiten"
check_id: stochastik__binomialverteilung__04
gebiet: stochastik
lernbereich: binomialverteilung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/binomialverteilung/arbeitsblatt/04-histogramme-einzeln.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Basketballspielerin verwandelt einen Freiwurf mit einer Wahrscheinlichkeit von 70 %, unabhängig vom Ausgang der anderen Würfe. Im Training wirft sie 10 Freiwürfe. Die Zufallsgröße $X$ gibt die Anzahl der Treffer an. Sie ist binomialverteilt mit $n=10$ und $p=0{,}7$.

Einzelwahrscheinlichkeiten liefert die Bernoulli-Formel. Zur Kontrolle: Die Wahrscheinlichkeit für genau 7 Treffer beträgt

$$
P(X=7)=\binom{10}{7}\cdot 0{,}7^7\cdot 0{,}3^3\approx 0{,}2668.
$$
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>$X$ kann die Werte 0 bis 10 annehmen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P(X=7)$ ist die Wahrscheinlichkeit, dass sie genau 7 der 10 Freiwürfe verwandelt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P(X\leq 3)=P(X=0)+P(X=1)+P(X=2)+P(X=3)$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P(X>7)=P(X=7)+P(X=8)+P(X=9)+P(X=10)$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P(X=0)+P(X=1)+\ldots+P(X=10)=1$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Was vermutest du: Welche Trefferanzahl ist am wahrscheinlichsten? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">5</span><span class="ab-kreuz">7</span><span class="ab-kreuz">10</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Richtig: Sie trifft keinmal, einmal, … oder bei allen 10 Würfen.
2. Richtig.
3. Richtig: „höchstens 3“ umfasst die Trefferanzahlen 0, 1, 2 und 3.
4. Falsch: „mehr als 7“ schließt die 7 aus, richtig ist $P(X>7)=P(X=8)+P(X=9)+P(X=10)$.
5. Richtig: $X$ nimmt sicher einen der Werte 0 bis 10 an.

b) 7 Treffer. Das passt zu 70 % von 10 Würfen; das Histogramm nach dieser Aufgabe zeigt es: Der Balken über 7 ist der höchste.
</div>
</section>

<div class="ab-info" markdown="1">
Ein **Histogramm der Einzelwahrscheinlichkeiten** zeigt die ganze Verteilung von $X$ auf einen Blick. Für die 10 Freiwürfe sieht es so aus:

{% include histogramm-binomial-einzel.html n="10" p="0.7" a="7" b="7" %}

Der hervorgehobene Balken über 7 ist etwa $0{,}27$ hoch, das ist $P(X=7)$ aus dem Szenario. Statt jede Einzelwahrscheinlichkeit mit der Bernoulli-Formel zu berechnen, liest du sie im Histogramm ab. Weil $X$ sicher einen der Werte 0 bis 10 annimmt, ergeben alle Balkenhöhen zusammen 1.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ereignis übersetzen:** Welche Trefferanzahlen $k$ gehören dazu? „Mindestens“ und „höchstens“ schließen die Grenze ein, „mehr als“ und „weniger als“ schließen sie aus.
2. **Balkenhöhen ablesen:** auf zwei Nachkommastellen genau; kaum sichtbare Balken zählen als 0.
3. **Addieren:** Die Intervallwahrscheinlichkeit ist die Summe der Balkenhöhen im Intervall. Bei vielen Balken geht es schneller mit $1-{}$Summe der übrigen Balken.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Von der Dreierlinie trifft die Basketballspielerin mit einer Wahrscheinlichkeit von 30 %, unabhängig vom Ausgang der anderen Würfe. Sie wirft 12 Dreier. Das Histogramm zeigt die Verteilung der Anzahl $X$ ihrer Treffer.

{% include histogramm-binomial-einzel.html n="12" p="0.3" %}

a) Schraffiere im Histogramm die Balken, die zu $P(2<X\leq 5)$ gehören, und vervollständige:

$$
\begin{align*}
P(2<X\leq 5)&=P(X=3)+P(X=\luecke[15mm])+P(X=\luecke[15mm])\\
&\approx 0{,}24+\luecke[20mm]+\luecke[20mm]\approx\luecke[20mm]
\end{align*}
$$

b) Bestimme die Wahrscheinlichkeit für mindestens 4 Treffer über die übrigen Balken. Vervollständige:

$$
\begin{align*}
P(X\geq 4)&=1-\big(P(X=0)+P(X=\luecke[15mm])+P(X=\luecke[15mm])+P(X=\luecke[15mm])\big)\\
&\approx 1-\big(\luecke[20mm]+\luecke[20mm]+\luecke[20mm]+\luecke[20mm]\big)\approx\luecke[20mm]
\end{align*}
$$

c) Gib die Wahrscheinlichkeit, dass sie mehr als 6 Dreier verwandelt, symbolisch an und bestimme sie.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Schraffiert sind die Balken über 3, 4 und 5.

$$
P(2<X\leq 5)=P(X=3)+P(X=4)+P(X=5)\approx 0{,}24+0{,}23+0{,}16=0{,}63
$$

b) Die übrigen Balken liegen über 0, 1, 2 und 3.

$$
\begin{aligned}
P(X\geq 4)&=1-\big(P(X=0)+P(X=1)+P(X=2)+P(X=3)\big)\\
&\approx 1-(0{,}01+0{,}07+0{,}17+0{,}24)=1-0{,}49=0{,}51
\end{aligned}
$$

c) „Mehr als 6“ umfasst die Trefferanzahlen 7 bis 12. Die Balken über 9 bis 12 sind kaum zu sehen und zählen als 0.

$$
P(X>6)=P(X=7)+P(X=8)+\ldots+P(X=12)\approx 0{,}03+0{,}01=0{,}04
$$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="11" data-raum="2,1,2,2" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="11" markdown="1">
Abgelesene Werte dürfen um etwa 0,01 abweichen; die Balken über 18 und über 8 sind kaum zu sehen.

a)

$$
\begin{aligned}
P(X\leq 14)&=1-\big(P(X=15)+\ldots+P(X=18)\big)\\
&\approx 1-(0{,}17+0{,}10+0{,}03+0{,}01)=1-0{,}31=0{,}69
\end{aligned}
$$

b) $P(X=13)\approx 0{,}20$

c)

$$
\begin{aligned}
P(X>11)&=P(X=12)+\ldots+P(X=18)\\
&\approx 0{,}14+0{,}20+0{,}21+0{,}17+0{,}10+0{,}03+0{,}01=0{,}86
\end{aligned}
$$

d) $P(14\leq X<16)=P(X=14)+P(X=15)\approx 0{,}21+0{,}17=0{,}38$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Eine faire Münze wird viermal geworfen. Die Zufallsgröße $X$ gibt an, wie oft Kopf fällt (Treffer). Sie ist binomialverteilt mit $n=4$ und $p=0{,}5$.

a) Berechne die Einzelwahrscheinlichkeiten.

| $k$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $P(X=k)$ | | | | | |
{: .ab-ausfuelltabelle}

<div class="ab-raum" style="--zeilen:3"></div>

b) Zeichne das Histogramm der Einzelwahrscheinlichkeiten in das Diagramm.

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[]'
   titel=""
   xachse="Anzahl der Treffer k"
   yachse="P(X = k)"
   xmin=-1
   xmax=5
   ymin=0
   ymax=0.4
   xdtick=1
   ydtick=0.05
%}
</div>

c) Schraffiere die Balken für „mindestens einmal Kopf, aber nicht viermal“ und bestimme die Wahrscheinlichkeit.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) $P(X=k)=\binom{4}{k}\cdot 0{,}5^k\cdot 0{,}5^{4-k}=\binom{4}{k}\cdot 0{,}5^4$ mit $0{,}5^4=0{,}0625$:

| $k$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $P(X=k)$ | $0{,}0625$ | $0{,}25$ | $0{,}375$ | $0{,}25$ | $0{,}0625$ |

b) Balken der Breite 1 über jeder Anzahl $k$ der Würfe mit Kopf, mit diesen Höhen; das Histogramm ist symmetrisch zu $k=2$.

{% include histogramm-binomial-einzel.html n="4" p="0.5" a="1" b="3" %}

c) Schraffiert sind die Balken über 1, 2 und 3.

$$
P(1\leq X\leq 3)=0{,}25+0{,}375+0{,}25=0{,}875
$$

oder kürzer über die übrigen Balken: $1-(0{,}0625+0{,}0625)=0{,}875$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="6" data-titel="Aufgabe 5" data-zusatz="Wie hättest du den Fehler ohne Rechnung bemerken können?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

In einer Stadt fahren 60 % der Pendler mit dem Fahrrad zur Arbeit. Es werden 15 Pendler zufällig ausgewählt. Die Zufallsgröße $X$ gibt an, wie viele von ihnen mit dem Fahrrad fahren. Das Histogramm zeigt ihre Verteilung.

{% include histogramm-binomial-einzel.html n="15" p="0.6" %}

Beurteile auf der Grundlage des Histogramms, ob die Aussage wahr oder falsch ist.

a) Die Wahrscheinlichkeit, dass höchstens 6 der Pendler mit dem Fahrrad fahren, ist kleiner als die Wahrscheinlichkeit, dass genau 9 mit dem Fahrrad fahren.

<div class="ab-raum" style="--zeilen:2"></div>

b) Die Wahrscheinlichkeit, dass 8 oder 9 der Pendler mit dem Fahrrad fahren, ist größer als 0,5.

<div class="ab-raum" style="--zeilen:2"></div>

c) Die Wahrscheinlichkeit, dass höchstens 8 oder mindestens 10 der Pendler mit dem Fahrrad fahren, ist kleiner als 0,75.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Wahr: $P(X\leq 6)\approx 0{,}01+0{,}02+0{,}06=0{,}09$, die Balken über 0 bis 3 zählen als 0. Dagegen ist $P(X=9)\approx 0{,}21$.

b) Falsch: $P(8\leq X\leq 9)\approx 0{,}18+0{,}21=0{,}39<0{,}5$.

c) Falsch: Gemeint sind alle Trefferanzahlen außer 9, also das Gegenereignis zu $X=9$:

$$
P(X\leq 8 \text{ oder } X\geq 10)=1-P(X=9)\approx 1-0{,}21=0{,}79>0{,}75
$$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="4,1,9,3,8" data-titel="Abschlusscheck"></div>
</section>
