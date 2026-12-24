---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Erwartungswert, Versuchsanzahl oder Trefferwahrscheinlichkeit und Standardabweichung berechnen"
check_id: stochastik__binomialverteilung__07
gebiet: stochastik
lernbereich: binomialverteilung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/binomialverteilung/arbeitsblatt/07-kennzahlen-mu.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Basketballspielerin verwandelt einen Freiwurf mit einer Wahrscheinlichkeit von 70 %, unabhängig vom Ausgang der anderen Würfe. An jedem Trainingstag wirft sie 50 Freiwürfe. Die Zufallsgröße $X$ gibt die Anzahl der Treffer an einem Tag an. Sie ist binomialverteilt mit $n=50$ und $p=0{,}7$, kurz $X\sim B(50;0{,}7)$. Das Histogramm zeigt die Verteilung von $X$.

{% include histogramm-binomial-einzel.html n="50" p="0.7" %}

Zwei Kenngrößen fassen eine solche Verteilung zusammen: der **Erwartungswert** und die **Standardabweichung**.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Der Erwartungswert von $X$ ist die Trefferanzahl, die sie an jedem Trainingstag erreicht.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Ein Erwartungswert kann eine Kommazahl sein, obwohl nur ganze Treffer gezählt werden.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Je größer die Standardabweichung ist, desto besser trifft eine Spielerin.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Eine Spielerin, die jeden Freiwurf sicher verwandelt, hat die Standardabweichung 0.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Über welcher Trefferanzahl steht der höchste Balken? Vergleiche mit 70 % von 50.

höchster Balken über <span class="ab-luecke"></span> &emsp; 70 % von 50 sind <span class="ab-luecke"></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Falsch: Der Erwartungswert ist ein Mittelwert auf lange Sicht. An einzelnen Tagen trifft sie öfter oder seltener.
2. Richtig: Auch ein Notendurchschnitt kann 2,3 sein, obwohl es nur ganze Noten gibt.
3. Falsch: Die Standardabweichung misst die Schwankung, nicht die Trefferquote.
4. Richtig: Sie trifft bei jedem Wurf, die Trefferanzahl schwankt nicht.

b) Der höchste Balken steht über 35, und 70 % von 50 sind ebenfalls $0{,}7\cdot 50=35$.
</div>
</section>

<div class="ab-info" markdown="1">
Der Erwartungswert $\mu$ beschreibt den Wert, der im langfristigen Mittel zu erwarten ist, die Standardabweichung $\sigma$ die Schwankung um diesen Wert. Im Allgemeinen braucht man für beide die ganze Verteilung. Bei einer binomialverteilten Zufallsgröße genügen $n$ und $p$:

$$
\mu=n\cdot p\qquad\qquad \sigma=\sqrt{n\cdot p\cdot (1-p)}
$$

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Angaben zuordnen:** Was ist ein Versuch, was ein Treffer? Formulierungen wie „im Mittel“, „im Durchschnitt“ und „zu erwarten“ gehören zu $\mu$.
2. **Fehlende Größe berechnen:** $\mu=n\cdot p$, umgestellt $p=\frac{\mu}{n}$ oder $n=\frac{\mu}{p}$. Setze $p$ als Dezimalzahl ein.
3. **Standardabweichung berechnen:** erst das Produkt $n\cdot p\cdot (1-p)$, dann die Wurzel.
4. **Runden:** $\mu$ nicht auf eine ganze Zahl runden, $\sigma$ auf zwei Nachkommastellen (2 NKS).
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Basketballspielerin übt verschiedene Würfe. $X$ gibt jeweils die Anzahl der Treffer an und ist binomialverteilt. Trage die beiden bekannten Größen ein und berechne die fehlende wie in der ersten Zeile.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:80mm">Angabe</th><th style="width:15mm">$n$</th><th style="width:15mm">$p$</th><th style="width:15mm">$\mu$</th><th>Rechnung</th></tr></thead>
<tbody>
<tr><td>Sie wirft 40 Dreier. Jeder trifft mit einer Wahrscheinlichkeit von 35 %.</td><td>40</td><td>0,35</td><td>?</td><td>$\mu=40\cdot 0{,}35=14$</td></tr>
<tr><td style="height:12mm">Bei 60 Korblegern sind im Durchschnitt 51 Treffer zu erwarten.</td><td></td><td></td><td></td><td></td></tr>
<tr><td style="height:12mm">Freiwürfe trifft sie mit einer Wahrscheinlichkeit von 70 %. Im Mittel sind 84 Treffer zu erwarten.</td><td></td><td></td><td></td><td></td></tr>
<tr><td style="height:12mm">Sie wirft 80 Freiwürfe. Jeder geht mit einer Wahrscheinlichkeit von 30 % daneben.</td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- 60 Korbleger: $n=60$, $\mu=51$, also $p=\frac{51}{60}=0{,}85$.
- 84 Treffer: $p=0{,}7$, $\mu=84$, also $n=\frac{84}{0{,}7}=120$.
- 80 Freiwürfe: $n=80$. Gezählt werden die Treffer, also ist $p=1-0{,}3=0{,}7$ und $\mu=80\cdot 0{,}7=56$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

$X$ gibt jeweils die Anzahl der Treffer der Basketballspielerin an und ist binomialverteilt.

a) Sie wirft 50 Freiwürfe. Jeden verwandelt sie mit einer Wahrscheinlichkeit von 70 %. Berechne Erwartungswert und Standardabweichung. Vervollständige:

$$
\begin{align*}
\mu &= n\cdot p = 50\cdot 0{,}7 = \luecke[20mm]\\
\sigma &= \sqrt{n\cdot p\cdot (1-p)} = \sqrt{50\cdot 0{,}7\cdot (1-\luecke[15mm])}\approx \luecke[25mm]
\end{align*}
$$

b) Bei 75 Würfen aus der Mitteldistanz sind im Durchschnitt 36 Treffer zu erwarten. Berechne die Trefferwahrscheinlichkeit und die Standardabweichung. Vervollständige:

$$
\begin{align*}
36 &= \luecke[20mm]\cdot p \quad |:\luecke[15mm]\\
p &= \luecke[20mm]\\
\sigma &= \sqrt{\luecke[15mm]\cdot \luecke[20mm]\cdot (1-\luecke[20mm])}\approx \luecke[25mm]
\end{align*}
$$

c) Einen Dreier trifft sie mit einer Wahrscheinlichkeit von 35 %. Im Mittel sollen 21 Treffer zu erwarten sein. Berechne, wie viele Dreier sie dafür werfen muss, und die Standardabweichung.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

$$
\begin{aligned}
\mu &= 50\cdot 0{,}7=35\\
\sigma &= \sqrt{50\cdot 0{,}7\cdot 0{,}3}=\sqrt{10{,}5}\approx 3{,}24
\end{aligned}
$$

b)

$$
\begin{aligned}
36 &= 75\cdot p \quad |:75\\
p &= 0{,}48\\
\sigma &= \sqrt{75\cdot 0{,}48\cdot 0{,}52}=\sqrt{18{,}72}\approx 4{,}33
\end{aligned}
$$

c)

$$
\begin{aligned}
21 &= n\cdot 0{,}35 \quad |:0{,}35\\
n &= 60\\
\sigma &= \sqrt{60\cdot 0{,}35\cdot 0{,}65}=\sqrt{13{,}65}\approx 3{,}69
\end{aligned}
$$

Sie muss 60 Dreier werfen. Die Standardabweichung beträgt etwa 3,69 Treffer.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Zwei Mitspielerinnen der Basketballspielerin, Lea und Mia, werfen je 20 Freiwürfe. Die Anzahl der Treffer ist jeweils binomialverteilt. Die Histogramme zeigen die beiden Verteilungen. Der Erwartungswert ist in beiden Fällen ganzzahlig und liegt beim höchsten Balken.

<div style="display:flex; gap:6mm">
<div style="flex:1; min-width:0" markdown="1">
**Lea**

{% include histogramm-binomial-einzel.html n="20" p="0.4" %}
</div>
<div style="flex:1; min-width:0" markdown="1">
**Mia**

{% include histogramm-binomial-einzel.html n="20" p="0.9" %}
</div>
</div>

a) Lies für beide den Erwartungswert ab. Berechne daraus die Trefferwahrscheinlichkeit und die Standardabweichung.

<div class="ab-raum" style="--zeilen:6"></div>

b) Bei welcher der beiden schwankt die Trefferanzahl stärker? Woran erkennst du das im Histogramm?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) Lea: Der höchste Balken steht über 8, also $\mu=8$.

$$
\begin{aligned}
p &= \frac{8}{20}=0{,}4\\
\sigma &= \sqrt{20\cdot 0{,}4\cdot 0{,}6}=\sqrt{4{,}8}\approx 2{,}19
\end{aligned}
$$

Mia: Der höchste Balken steht über 18, also $\mu=18$.

$$
\begin{aligned}
p &= \frac{18}{20}=0{,}9\\
\sigma &= \sqrt{20\cdot 0{,}9\cdot 0{,}1}=\sqrt{1{,}8}\approx 1{,}34
\end{aligned}
$$

b) Bei Lea, denn $2{,}19>1{,}34$. Ihr Histogramm ist breiter: Mehr verschiedene Trefferanzahlen haben deutlich sichtbare Balken.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="10" data-raum="3,3" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
$X$ zählt die zu trockenen Pflanzen ($n=196$, $\mu=54{,}88$).

a) $54{,}88=196\cdot p$, also $p=\frac{54{,}88}{196}=0{,}28$. Die Wahrscheinlichkeit beträgt 28 %.

b) $\sigma=\sqrt{196\cdot 0{,}28\cdot 0{,}72}=\sqrt{39{,}5136}\approx 6{,}29$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="5" data-raum="3,3" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="5" markdown="1">
$X$ zählt die nicht bestandenen Prüfungen ($p=0{,}29$, $\mu=59{,}74$).

a) $59{,}74=n\cdot 0{,}29$, also $n=\frac{59{,}74}{0{,}29}=206$. Es werden 206 Prüfungen betrachtet.

b) $\sigma=\sqrt{206\cdot 0{,}29\cdot 0{,}71}=\sqrt{42{,}4154}\approx 6{,}51$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,5,2" data-titel="Aufgabe 7" data-zusatz="Woran hättest du ohne Rechnung erkennen können, dass 54 Besucher nicht stimmen können?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Ein Glücksrad wird 100-mal gedreht. Jede Drehung gewinnt mit der Wahrscheinlichkeit $p$, unabhängig von den anderen Drehungen. Die Zufallsgröße $X$ gibt die Anzahl der Gewinne an.

a) Berechne die Standardabweichung für $p=0{,}2$ und für $p=0{,}8$. Erkläre, was dir auffällt.

<div class="ab-raum" style="--zeilen:5"></div>

b) Bestimme, für welches $p$ die Standardabweichung am größten ist, und gib sie an.

<div class="ab-raum" style="--zeilen:5"></div>

c) Das Rad wird nun 400-mal statt 100-mal gedreht, $p$ bleibt gleich. Untersuche, wie sich Erwartungswert und Standardabweichung verändern.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) In beiden Fällen ergibt sich dieselbe Standardabweichung:

$$
\begin{aligned}
p=0{,}2\text{:}\quad \sigma &= \sqrt{100\cdot 0{,}2\cdot 0{,}8}=\sqrt{16}=4\\
p=0{,}8\text{:}\quad \sigma &= \sqrt{100\cdot 0{,}8\cdot 0{,}2}=\sqrt{16}=4
\end{aligned}
$$

Die Faktoren $p$ und $1-p$ tauschen nur die Plätze. Auch anschaulich passt das: Die Anzahl der Nieten ist 100 minus die Anzahl der Gewinne, beide schwanken also gleich stark.

b) $\sigma$ ist am größten, wenn $f(p)=100\cdot p\cdot (1-p)$ am größten ist. Der Graph von $f$ ist eine nach unten geöffnete Parabel mit den Nullstellen 0 und 1. Der Scheitelpunkt liegt in der Mitte, also bei $p=0{,}5$. Dort gilt $\sigma=\sqrt{100\cdot 0{,}5\cdot 0{,}5}=\sqrt{25}=5$.

c) Der Erwartungswert vervierfacht sich: $400\cdot p=4\cdot (100\cdot p)$. Die Standardabweichung verdoppelt sich nur:

$$
\begin{aligned}
\sqrt{400\cdot p\cdot (1-p)}&=\sqrt{4}\cdot \sqrt{100\cdot p\cdot (1-p)}\\
&=2\cdot \sqrt{100\cdot p\cdot (1-p)}
\end{aligned}
$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,4,6,8,9" data-titel="Abschlusscheck"></div>
</section>
