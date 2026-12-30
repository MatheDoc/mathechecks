---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Intervallwahrscheinlichkeiten im Histogramm der kumulierten Wahrscheinlichkeiten"
check_id: stochastik__binomialverteilung__05
gebiet: stochastik
lernbereich: binomialverteilung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/binomialverteilung/arbeitsblatt/05-histogramme-kumuliert.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Basketballspielerin verwandelt einen Freiwurf mit einer Wahrscheinlichkeit von 70 %, unabhängig vom Ausgang der anderen Würfe. Im Training wirft sie 10 Freiwürfe. Die Zufallsgröße $X$ gibt die Anzahl der Treffer an. Sie ist binomialverteilt mit $n=10$ und $p=0{,}7$.

Das Histogramm zeigt zu jeder Trefferanzahl $k$ die Wahrscheinlichkeit $P(X\leq k)$, dass sie höchstens $k$ Freiwürfe verwandelt.

{% include histogramm-binomial-kumuliert.html n="10" p="0.7" %}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Mit einer Wahrscheinlichkeit von etwa 0,15 verwandelt sie höchstens 5 Freiwürfe.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Mit einer Wahrscheinlichkeit von etwa 0,85 verwandelt sie genau 8 Freiwürfe.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Balken über 10 hat die Höhe 1, weil sie sicher höchstens 10 Treffer erzielt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P(X<7)=P(X\leq 6)$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P(X\geq 7)=1-P(X\leq 7)$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Der Balken über 5 ist etwa 0,15 hoch, also $P(X\leq 5)\approx 0{,}15$.
2. Falsch: Der Balken über 8 zeigt die Wahrscheinlichkeit für höchstens 8 Treffer, nicht für genau 8.
3. Richtig.
4. Richtig: „weniger als 7“ bedeutet „höchstens 6“.
5. Falsch: Das Gegenereignis zu „mindestens 7“ ist „höchstens 6“, also $P(X\geq 7)=1-P(X\leq 6)$.
</div>
</section>

<div class="ab-info" markdown="1">
Ein solches Diagramm heißt **Histogramm der kumulierten Wahrscheinlichkeiten**; „kumuliert“ bedeutet aufsummiert. Jeder Balken fasst alle Trefferanzahlen von 0 bis $k$ zusammen. Von einem Balken zum nächsten kommt genau eine Einzelwahrscheinlichkeit hinzu, deshalb nehmen die Höhen nie ab. Zu einem Intervall gehören mehrere solcher Stufen, seine Wahrscheinlichkeit ist also der **Höhenunterschied zweier Balken**.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ereignis übersetzen:** Welche Trefferanzahlen gehören dazu? Notiere die kleinste ($a$) und die größte ($b$).
2. **Mit „höchstens“ ausdrücken:** Abgezogen wird der Balken *vor* der kleinsten Trefferanzahl.
   - höchstens $b$ Treffer: $P(X\leq b)$
   - mindestens $a$ Treffer: $P(X\geq a)=1-P(X\leq a-1)$
   - $a$ bis $b$ Treffer: $P(a\leq X\leq b)=P(X\leq b)-P(X\leq a-1)$
   - genau $k$ Treffer: $P(X=k)=P(X\leq k)-P(X\leq k-1)$
3. **Balkenhöhen ablesen** (auf zwei Nachkommastellen) und einsetzen. Der Abstand zwischen zwei feinen Gitterlinien beträgt 0,02.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Von der Dreierlinie trifft die Basketballspielerin mit einer Wahrscheinlichkeit von 35 %, unabhängig vom Ausgang der anderen Würfe. Sie wirft 9 Dreier. Das Histogramm zeigt die kumulierten Wahrscheinlichkeiten $P(X\leq k)$ für die Anzahl $X$ ihrer Treffer.

{% include histogramm-binomial-kumuliert.html n="9" p="0.35" %}

a) Bestimme die Wahrscheinlichkeit für mehr als 1 und höchstens 4 Treffer. Vervollständige und markiere den Höhenunterschied im Histogramm.

$$
\begin{align*}
P(1<X\leq 4)&=P(X\leq \luecke[15mm])-P(X\leq\luecke[15mm])\\
&\approx \luecke[20mm]-\luecke[20mm]=\luecke[20mm]
\end{align*}
$$

b) Vervollständige die Tabelle.

| Anzahl der Treffer | mit $P(X\leq\ldots)$ ausgedrückt | Wahrscheinlichkeit |
|---|---|---|
| mindestens 4 | $1-P(X\leq 3)$ | $\approx 1-0{,}61=0{,}39$ |
| weniger als 3 | | |
| genau 5 | | |
| mehr als 5 | | |
| mindestens 2 und weniger als 6 | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
Abgelesene Werte dürfen hier und in den folgenden Aufgaben um etwa 0,01 abweichen, Differenzen um etwa 0,02.

a) Markiert ist der Höhenunterschied zwischen den Balken über 1 und über 4.

$$
P(1<X\leq 4)=P(X\leq 4)-P(X\leq 1)\approx 0{,}83-0{,}12=0{,}71
$$

b)

| Anzahl der Treffer | mit $P(X\leq\ldots)$ ausgedrückt | Wahrscheinlichkeit |
|---|---|---|
| mindestens 4 | $1-P(X\leq 3)$ | $\approx 1-0{,}61=0{,}39$ |
| weniger als 3 | $P(X\leq 2)$ | $\approx 0{,}34$ |
| genau 5 | $P(X\leq 5)-P(X\leq 4)$ | $\approx 0{,}95-0{,}83=0{,}12$ |
| mehr als 5 | $1-P(X\leq 5)$ | $\approx 1-0{,}95=0{,}05$ |
| mindestens 2 und weniger als 6 | $P(X\leq 5)-P(X\leq 1)$ | $\approx 0{,}95-0{,}12=0{,}83$ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="13" data-raum="2,2,2,1" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
a) $P(X=10)=P(X\leq 10)-P(X\leq 9)\approx 0{,}37-0{,}21=0{,}16$

b) $P(11<X\leq 14)=P(X\leq 14)-P(X\leq 11)\approx 0{,}95-0{,}56=0{,}39$

c) $P(X\geq 12)=1-P(X\leq 11)\approx 1-0{,}56=0{,}44$

d) $P(X<15)=P(X\leq 14)\approx 0{,}95$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Bei einem Glücksrad gewinnt man bei jeder Drehung mit einer Wahrscheinlichkeit von 30 %. Es wird fünfmal gedreht. Die Zufallsgröße $X$ gibt die Anzahl der Gewinne an. Die Tabelle enthält die auf zwei Nachkommastellen gerundeten Einzelwahrscheinlichkeiten $P(X=k)$.

a) Berechne die kumulierten Wahrscheinlichkeiten $P(X\leq k)$.

| $k$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $P(X=k)$ | $0{,}17$ | $0{,}36$ | $0{,}31$ | $0{,}13$ | $0{,}03$ | $0{,}00$ |
| $P(X\leq k)$ | | | | | | |
{: .ab-ausfuelltabelle}

b) Zeichne das Histogramm der kumulierten Wahrscheinlichkeiten in das Diagramm.

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[]'
   titel=""
   xachse="Anzahl der Treffer k"
   yachse="P(X ≤ k)"
   xmin=-0.5
   xmax=5.5
   ymin=0
   ymax=1
   xdtick=1
   ydtick=0.1
%}
</div>

c) Zwischen welchen benachbarten Balken deines Histogramms ist die Stufe am höchsten? Gib an, was das für die Anzahl der Gewinne bedeutet.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a)

| $k$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $P(X=k)$ | $0{,}17$ | $0{,}36$ | $0{,}31$ | $0{,}13$ | $0{,}03$ | $0{,}00$ |
| $P(X\leq k)$ | $0{,}17$ | $0{,}53$ | $0{,}84$ | $0{,}97$ | $1{,}00$ | $1{,}00$ |

b)

{% include histogramm-binomial-kumuliert.html n="5" p="0.3" %}

c) Zwischen den Balken über 0 und über 1: Die Stufe ist $0{,}53-0{,}17=0{,}36$ hoch, das ist $P(X=1)$. Genau ein Gewinn ist also am wahrscheinlichsten.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="2,2,2" data-titel="Aufgabe 5" data-zusatz="Wende das fehlerhafte Vorgehen auf „höchstens 4 Gäste“ an. Woran erkennst du, dass es falsch ist?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Bei einem Onlineshop werden 60 % der Bestellungen mit dem Smartphone aufgegeben, die übrigen am Computer. Es werden 12 Bestellungen zufällig ausgewählt. Die Zufallsgröße $X$ gibt an, wie viele davon mit dem Smartphone aufgegeben wurden. Das Histogramm zeigt die kumulierten Wahrscheinlichkeiten $P(X\leq k)$.

{% include histogramm-binomial-kumuliert.html n="12" p="0.6" %}

a) Jemand rechnet mit abgelesenen Werten $0{,}77-0{,}33=0{,}44$. Beschreibe das Ereignis, dessen Wahrscheinlichkeit so bestimmt wird, im Sachzusammenhang.

<div class="ab-raum" style="--zeilen:2"></div>

b) Bestimme die Wahrscheinlichkeit, dass höchstens 5 oder mindestens 10 der Bestellungen mit dem Smartphone aufgegeben wurden.

<div class="ab-raum" style="--zeilen:3"></div>

c) Bestimme die Wahrscheinlichkeit, dass höchstens 3 der Bestellungen am Computer aufgegeben wurden.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) $0{,}77\approx P(X\leq 8)$ und $0{,}33\approx P(X\leq 6)$. Die Differenz gehört zu den Trefferanzahlen 7 und 8: Genau 7 oder genau 8 der 12 Bestellungen wurden mit dem Smartphone aufgegeben.

b) Beide Teile schließen einander aus, die Wahrscheinlichkeiten werden addiert:

$$
\begin{aligned}
P(X\leq 5)+P(X\geq 10)&=P(X\leq 5)+1-P(X\leq 9)\\
&\approx 0{,}16+1-0{,}92=0{,}24
\end{aligned}
$$

c) Höchstens 3 Bestellungen am Computer bedeutet mindestens $12-3=9$ Bestellungen mit dem Smartphone:

$$
P(X\geq 9)=1-P(X\leq 8)\approx 1-0{,}77=0{,}23
$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,4,3,9,8" data-titel="Abschlusscheck"></div>
</section>
