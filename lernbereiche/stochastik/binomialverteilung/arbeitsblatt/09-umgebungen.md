---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Umgebungen des Erwartungswerts"
check_id: stochastik__binomialverteilung__09
gebiet: stochastik
lernbereich: binomialverteilung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/binomialverteilung/arbeitsblatt/09-umgebungen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Basketballspielerin wirft an jedem Trainingstag 50 Freiwürfe. Jeden verwandelt sie mit einer Wahrscheinlichkeit von 70 %, unabhängig vom Ausgang der anderen Würfe. Die Zufallsgröße $X$ gibt die Anzahl der Treffer an einem Tag an. Sie ist binomialverteilt mit $n=50$ und $p=0{,}7$.

Das Histogramm zeigt den Bereich von 20 bis 50 Treffern.

{% include histogramm-allgemein.html x="[20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50]" y="[0.0000,0.0000,0.0001,0.0002,0.0006,0.0014,0.0032,0.0067,0.0128,0.0227,0.0370,0.0558,0.0772,0.0983,0.1147,0.1223,0.1189,0.1050,0.0838,0.0602,0.0386,0.0220,0.0110,0.0048,0.0018,0.0006,0.0001,0.0000,0.0000,0.0000,0.0000]" %}

Im langfristigen Mittel sind $\mu=50\cdot 0{,}7=35$ Treffer zu erwarten, das ist der Erwartungswert. Die Standardabweichung $\sigma=\sqrt{50\cdot 0{,}7\cdot 0{,}3}\approx 3{,}24$ beschreibt, wie stark die Trefferanzahl schwankt. An einzelnen Tagen trifft die Spielerin also öfter oder seltener als 35-mal. Welche Trefferanzahlen sind noch normal, welche ungewöhnlich?
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) An drei Tagen trifft die Spielerin 33-, 27- und 40-mal. Wie weit weicht die Trefferanzahl jeweils vom Erwartungswert 35 ab? Trage die Abweichung ohne Vorzeichen ein und kreuze alles an, was zutrifft.

<table class="ab-ausfuelltabelle">
<thead><tr><th>Treffer</th><th>Abweichung von 35</th><th>höchstens 5</th><th>mindestens 5</th></tr></thead>
<tbody>
<tr><td style="height:9mm">33</td><td></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td style="height:9mm">27</td><td></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td style="height:9mm">40</td><td></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Was vermutest du: Welche Trefferanzahl ist an einem Trainingstag ungewöhnlich? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">32</span><span class="ab-kreuz">37</span><span class="ab-kreuz">45</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Treffer | Abweichung von 35 | trifft zu |
|---|---|---|
| 33 | 2 | höchstens 5 |
| 27 | 8 | mindestens 5 |
| 40 | 5 | höchstens 5 und mindestens 5 |

b) 45 Treffer. Diese Anzahl liegt 10 über dem Erwartungswert, ihr Balken ist im Histogramm kaum zu sehen.
</div>
</section>

<div class="ab-info" markdown="1">
Werte in der Nähe des Erwartungswerts haben die größten Wahrscheinlichkeiten. Einen Bereich, der auf beiden Seiten gleich weit um $\mu$ reicht, nennt man **Umgebung des Erwartungswerts**. Wie weit er reicht, lässt sich auf drei Arten festlegen:

- **absolute Umgebung:** durch einen festen Wert, z. B. „um höchstens 4“
- **relative Umgebung:** durch einen Anteil des Erwartungswerts, z. B. „um höchstens 20 %“
- **Sigma-Umgebung:** durch ein Vielfaches der Standardabweichung, z. B. „um höchstens $1{,}5\,\sigma$“. Schwankt die Zufallsgröße stark, ist auch diese Umgebung breit.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Abweichung als Zahl angeben:** Prozentsatz mit $\mu$ bzw. Faktor mit $\sigma$ multiplizieren, einen festen Wert übernehmen.
2. **Grenzen berechnen:** $\mu$ minus Abweichung und $\mu$ plus Abweichung, noch nicht auf ganze Zahlen runden.
3. **Bereich wählen:** „Höchstens“ heißt innerhalb der Grenzen, „mindestens“ heißt außerhalb. Die Grenzen selbst gehören jeweils dazu.
4. **Ganzzahlige Werte bestimmen:** Ganzzahlige Grenzen bleiben, wie sie sind. Andere Grenzen werden für „innerhalb“ nach innen gerundet, für „außerhalb“ nach außen.
5. **Wahrscheinlichkeit berechnen:** mit dem Rechner, auf vier Nachkommastellen. Außerhalb geht es schnell mit $1-{}$Wahrscheinlichkeit der übrigen Werte.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Basketballspielerin wirft 50 Dreier. $X$ gibt die Anzahl der Treffer an und ist binomialverteilt mit $\mu=17{,}5$ und $\sigma\approx 3{,}37$. Ergänze die Tabelle wie in der ersten Zeile. Wahrscheinlichkeiten musst du nicht berechnen.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:42mm">$X$ weicht von $\mu$ ab um …</th><th style="width:42mm">Abweichung</th><th style="width:46mm">Grenzen</th><th>ganzzahlige Werte</th></tr></thead>
<tbody>
<tr><td>höchstens 4</td><td>$4$</td><td>$13{,}5$ und $21{,}5$</td><td>$14\leq X\leq 21$</td></tr>
<tr><td style="height:12mm">mindestens 4</td><td></td><td></td><td></td></tr>
<tr><td style="height:12mm">mindestens 20 %</td><td></td><td></td><td></td></tr>
<tr><td style="height:12mm">höchstens die 1,5-fache Standardabweichung</td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">

| $X$ weicht ab um … | Abweichung | Grenzen | ganzzahlige Werte |
|---|---|---|---|
| mindestens 4 | $4$ | $13{,}5$ und $21{,}5$ | $X\leq 13$ oder $X\geq 22$ |
| mindestens 20 % | $0{,}2\cdot 17{,}5=3{,}5$ | $14$ und $21$ | $X\leq 14$ oder $X\geq 21$ |
| höchstens $1{,}5\,\sigma$ | $1{,}5\cdot 3{,}37\approx 5{,}06$ | $12{,}44$ und $22{,}56$ | $13\leq X\leq 22$ |

Bei „mindestens 20 %“ sind die Grenzen schon ganzzahlig. Sie gehören dazu, also wird nicht weiter gerundet.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Die Basketballspielerin wirft an einem Trainingstag 50 Freiwürfe. $X$ gibt die Anzahl der Treffer an und ist binomialverteilt mit $n=50$, $p=0{,}7$, $\mu=35$ und $\sigma\approx 3{,}24$.

a) Berechne die Wahrscheinlichkeit, dass $X$ um höchstens 4 vom Erwartungswert abweicht. Vervollständige:

$$
\begin{align*}
P(35-\luecke[15mm]\leq X\leq 35+\luecke[15mm])&=P(\luecke[15mm]\leq X\leq \luecke[15mm])\\
&\approx \luecke[30mm]
\end{align*}
$$

b) Berechne die Wahrscheinlichkeit, dass $X$ um mindestens 15 % vom Erwartungswert abweicht. Vervollständige:

Abweichung: $0{,}15\cdot \luecke[15mm]=\luecke[25mm]$

$$
\begin{align*}
P(X\leq \luecke[25mm] \text{ oder } X\geq \luecke[25mm])&=P(X\leq \luecke[15mm])+P(X\geq \luecke[15mm])\\
&=1-P(\luecke[15mm]\leq X\leq \luecke[15mm])\\
&\approx \luecke[30mm]
\end{align*}
$$

c) Ein Trainingstag heißt ungewöhnlich, wenn $X$ um mindestens die 2-fache Standardabweichung vom Erwartungswert abweicht. Berechne die Wahrscheinlichkeit für einen ungewöhnlichen Trainingstag. Entscheide, ob 45 Treffer ungewöhnlich sind.

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

$$
P(35-4\leq X\leq 35+4)=P(31\leq X\leq 39)\approx 0{,}8363
$$

b) Abweichung: $0{,}15\cdot 35=5{,}25$

$$
\begin{aligned}
P(X\leq 29{,}75 \text{ oder } X\geq 40{,}25)&=P(X\leq 29)+P(X\geq 41)\\
&=1-P(30\leq X\leq 40)\\
&\approx 1-0{,}9120=0{,}0880
\end{aligned}
$$

c) Abweichung: $2\cdot 3{,}24=6{,}48$

$$
\begin{aligned}
P(X\leq 28{,}52 \text{ oder } X\geq 41{,}48)&=P(X\leq 28)+P(X\geq 42)\\
&=1-P(29\leq X\leq 41)\\
&\approx 1-0{,}9567=0{,}0433
\end{aligned}
$$

Ein Trainingstag ist mit einer Wahrscheinlichkeit von etwa 4,33 % ungewöhnlich. 45 Treffer sind ungewöhnlich, denn $45\geq 42$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Mia spielt im selben Team wie die Basketballspielerin und wirft 20 Dreier. $X$ gibt die Anzahl ihrer Treffer an und ist binomialverteilt mit $n=20$, $p=0{,}4$, $\mu=8$ und $\sigma\approx 2{,}19$. Im Histogramm ist eine Umgebung des Erwartungswerts hervorgehoben: die Balken über 6 bis 10.

{% include histogramm-binomial-einzel.html n="20" p="0.4" a="6" b="10" %}

a) Beschreibe die hervorgehobene Umgebung auf zwei Arten.

$X$ weicht um höchstens <span class="ab-luecke"></span> vom Erwartungswert ab.

$X$ weicht um höchstens <span class="ab-luecke"></span> % vom Erwartungswert ab.

b) Mia behauptet: „Das ist auch die Umgebung für ‚höchstens eine Standardabweichung‘.“ Prüfe die Behauptung durch eine Rechnung.

<div class="ab-raum" style="--zeilen:3"></div>

c) Bestimme mit dem Histogramm die Wahrscheinlichkeit der hervorgehobenen Umgebung und die Wahrscheinlichkeit, dass $X$ um mindestens 3 vom Erwartungswert abweicht.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) höchstens 2, denn $8-2=6$ und $8+2=10$; höchstens 25 %, denn $\frac{2}{8}=0{,}25$. Auch etwas größere Prozentsätze (unter 37,5 %) ergeben dieselben Balken und sind richtig.

b) Die Behauptung stimmt: Die Grenzen sind $8-2{,}19=5{,}81$ und $8+2{,}19=10{,}19$. Dazwischen liegen die ganzen Zahlen 6 bis 10.

c)

$$
\begin{aligned}
P(6\leq X\leq 10)&\approx 0{,}12+0{,}17+0{,}18+0{,}16+0{,}12\\
&=0{,}75
\end{aligned}
$$

„Mindestens 3“ umfasst $X\leq 5$ oder $X\geq 11$, das sind genau die nicht hervorgehobenen Balken:

$$
P(X\leq 5 \text{ oder } X\geq 11)\approx 1-0{,}75=0{,}25
$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="10" data-raum="5,4,5" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
$X$ zählt die Samen, die in der ersten Woche keimen. Es ist $\mu=82\cdot 0{,}76=62{,}32$ und $\sigma=\sqrt{82\cdot 0{,}76\cdot 0{,}24}\approx 3{,}87$.

a) Abweichung: 3

$$
\begin{aligned}
P(X\leq 59{,}32 \text{ oder } X\geq 65{,}32)&=1-P(60\leq X\leq 65)\\
&\approx 1-0{,}5626=0{,}4374
\end{aligned}
$$

b) Abweichung: $0{,}09\cdot 62{,}32\approx 5{,}61$

$$
P(56{,}71\leq X\leq 67{,}93)=P(57\leq X\leq 67)\approx 0{,}8440
$$

c) Abweichung: $3\cdot 3{,}87=11{,}61$

$$
\begin{aligned}
P(X\leq 50{,}71 \text{ oder } X\geq 73{,}93)&=1-P(51\leq X\leq 73)\\
&\approx 1-0{,}9974=0{,}0026
\end{aligned}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,4,2" data-titel="Aufgabe 6" data-zusatz="Formuliere eine Frage, zu der die fehlerhafte Rechnung passen würde."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Eine Münze wird $n$-mal geworfen und zeigt jeweils mit der Wahrscheinlichkeit 0,5 Kopf. $X$ gibt an, wie oft Kopf fällt, und ist binomialverteilt.

a) Für $n=100$ ist $\mu=50$ und $\sigma=5$, für $n=400$ ist $\mu=200$ und $\sigma=10$. Berechne für beide $n$ die Wahrscheinlichkeit, dass $X$ um höchstens 10, und die, dass $X$ um höchstens $2\sigma$ von $\mu$ abweicht.

<div class="ab-raum" style="--zeilen:5"></div>

b) Mit welcher der beiden Umgebungen lässt sich für verschiedene $n$ besser angeben, welche Werte normal sind? Begründe mit deinen Ergebnissen.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Für $n=100$ ist $2\sigma=10$. Beide Umgebungen sind gleich:

$$
P(40\leq X\leq 60)\approx 0{,}9648
$$

Für $n=400$ ist $2\sigma=20$:

$$
\begin{aligned}
\text{höchstens }10\text{:}\quad P(190\leq X\leq 210)&\approx 0{,}7063\\
\text{höchstens }2\sigma\text{:}\quad P(180\leq X\leq 220)&\approx 0{,}9598
\end{aligned}
$$

b) Mit der Sigma-Umgebung. Bei $n=400$ schwankt $X$ stärker als bei $n=100$, deshalb erfasst die absolute Umgebung nur noch etwa 71 % statt 96 %. Die Sigma-Umgebung wächst mit der Schwankung mit, ihre Wahrscheinlichkeit bleibt bei etwa 96 %.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,3,7,8" data-titel="Abschlusscheck"></div>
</section>
