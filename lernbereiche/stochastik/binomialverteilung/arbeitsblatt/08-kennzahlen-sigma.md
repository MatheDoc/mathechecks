---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Kenngrößen aus der Standardabweichung berechnen"
check_id: stochastik__binomialverteilung__08
gebiet: stochastik
lernbereich: binomialverteilung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/binomialverteilung/arbeitsblatt/08-kennzahlen-sigma.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Basketballspielerin wertet ihr Training mit einer App aus. Die Zufallsgröße $X$ gibt die Anzahl der Treffer bei $n$ Würfen an. Jeder Wurf einer Wurfart trifft mit derselben Wahrscheinlichkeit $p$, unabhängig von den anderen Würfen. $X$ ist also binomialverteilt. Zwei weitere Kenngrößen beschreiben die Verteilung:

- der Erwartungswert $\mu=n\cdot p$: Trefferanzahl, die im langfristigen Mittel zu erwarten ist
- die Standardabweichung $\sigma=\sqrt{n\cdot p\cdot (1-p)}$: Maß dafür, wie stark die Trefferanzahl schwankt

Die App zeigt nicht für jede Wurfart alle Größen an:

| Wurfart | $n$ | $p$ | $\mu$ | $\sigma$ |
|---|---|---|---|---|
| Freiwürfe | 50 | 0,7 | 35 | 3,24 |
| Korbleger | ? | 0,8 | ? | 6 |
| Dreier | ? | ? | 36 | 4,8 |

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Was bedeuten die Zahlen zu den Freiwürfen? Verbinde.

<table class="ab-zuordnung">
<tr><td>$n=50$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Wahrscheinlichkeit, dass ein Wurf danebengeht</td></tr>
<tr><td>$p=0{,}7$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Schwankung der Trefferanzahl</td></tr>
<tr><td>$1-p=0{,}3$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Anzahl der Würfe</td></tr>
<tr><td>$\mu=35$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Wahrscheinlichkeit, dass ein Wurf trifft</td></tr>
<tr><td>$\sigma\approx 3{,}24$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;im Mittel zu erwartende Trefferanzahl</td></tr>
</table>

b) Bestimme jeweils $x$.

$\sqrt{x}=5$, also $x=$ <span class="ab-luecke"></span> &emsp; $\sqrt{2\cdot x}=4$, also $x=$ <span class="ab-luecke"></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Größe | Bedeutung |
|---|---|
| $n=50$ | Anzahl der Würfe |
| $p=0{,}7$ | Wahrscheinlichkeit, dass ein Wurf trifft |
| $1-p=0{,}3$ | Wahrscheinlichkeit, dass ein Wurf danebengeht |
| $\mu=35$ | im Mittel zu erwartende Trefferanzahl |
| $\sigma\approx 3{,}24$ | Schwankung der Trefferanzahl |

b) $x=5^2=25$ und $2\cdot x=4^2=16$, also $x=8$.
</div>
</section>

<div class="ab-info" markdown="1">
Ist die Standardabweichung gegeben, steht die gesuchte Größe in der Formel für $\sigma$ unter einer Wurzel. Quadrieren beseitigt die Wurzel und ergibt die Varianz $\sigma^2$:

$$
\sigma^2=n\cdot p\cdot (1-p)
$$

Ist zusätzlich $p$ bekannt, bleibt $n$ als einzige Unbekannte. Ist stattdessen $\mu$ bekannt, sind $n$ und $p$ beide unbekannt. Dann hilft, dass in der Formel das Produkt $n\cdot p$ steckt, und das ist gerade $\mu$:

$$
\sigma^2=\mu\cdot (1-p)
$$

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Angaben zuordnen:** Was zählt $X$? Welche zwei der Größen $n$, $p$, $\mu$ und $\sigma$ sind gegeben?
2. **Gleichung wählen:** diejenige für $\sigma^2$, in der nur noch eine Größe unbekannt ist.
3. **Einsetzen und auflösen:** nach $n$ oder nach $p$.
4. **Letzte Größe berechnen:** mit $\mu=n\cdot p$.
5. **Runden:** $\sigma^2$ auf vier Nachkommastellen. $n$ ist eine ganze Zahl; weil $\sigma$ meist gerundet angegeben ist, ergibt die Rechnung sie oft nur ungefähr.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

An einem anderen Tag übt die Basketballspielerin verschiedene Wurfarten. $X$ gibt jeweils die Anzahl der Treffer an und ist binomialverteilt. Notiere die gegebenen Größen und setze sie in die passende Gleichung für $\sigma^2$ ein. Du musst die Gleichung nicht lösen.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:68mm">Angabe</th><th style="width:38mm">gegeben</th><th>Gleichung</th></tr></thead>
<tbody>
<tr><td>Einen Freiwurf trifft sie mit einer Wahrscheinlichkeit von 70 %. Die Standardabweichung beträgt 4,2 Treffer.</td><td>$p=0{,}7$, $\sigma=4{,}2$</td><td>$4{,}2^2=n\cdot 0{,}7\cdot 0{,}3$</td></tr>
<tr><td style="height:14mm">Mit der schwachen Hand sind im Mittel 20 Treffer zu erwarten, bei einer Standardabweichung von 4 Treffern.</td><td></td><td></td></tr>
<tr><td style="height:14mm">Ein Sprungwurf geht mit einer Wahrscheinlichkeit von 60 % daneben. Die Standardabweichung beträgt 6 Treffer.</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- Schwache Hand: $\mu=20$, $\sigma=4$, also $4^2=20\cdot (1-p)$.
- Sprungwurf: Gezählt werden die Treffer, also ist $p=1-0{,}6=0{,}4$. Mit $\sigma=6$ folgt $6^2=n\cdot 0{,}4\cdot 0{,}6$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

$X$ gibt jeweils die Anzahl der Treffer der Basketballspielerin an und ist binomialverteilt.

a) Einen Korbleger trifft sie mit einer Wahrscheinlichkeit von 80 %. Die Standardabweichung beträgt 6 Treffer. Berechne die Anzahl der Korbleger und den Erwartungswert. Vervollständige:

$$
\begin{align*}
6^2 &= n\cdot 0{,}8\cdot \luecke[15mm]\\
\luecke[15mm] &= n\cdot \luecke[20mm] \quad |:\luecke[20mm]\\
n &= \luecke[20mm]\\
\mu &= \luecke[20mm]\cdot 0{,}8=\luecke[20mm]
\end{align*}
$$

b) Bei Dreiern sind im Mittel 36 Treffer zu erwarten. Die Standardabweichung beträgt 4,8 Treffer. Berechne die Trefferwahrscheinlichkeit und die Anzahl der Dreier. Vervollständige:

$$
\begin{align*}
4{,}8^2 &= \luecke[15mm]\cdot (1-p)\\
\luecke[25mm] &= \luecke[15mm]\cdot (1-p) \quad |:\luecke[15mm]\\
\luecke[20mm] &= 1-p\\
p &= \luecke[20mm]\\
n &= \frac{\mu}{p}=\luecke[20mm]
\end{align*}
$$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

$$
\begin{aligned}
6^2 &= n\cdot 0{,}8\cdot 0{,}2\\
36 &= n\cdot 0{,}16 \quad |:0{,}16\\
n &= 225\\
\mu &= 225\cdot 0{,}8=180
\end{aligned}
$$

Sie wirft 225 Korbleger, im Mittel sind 180 Treffer zu erwarten.

b)

$$
\begin{aligned}
4{,}8^2 &= 36\cdot (1-p)\\
23{,}04 &= 36\cdot (1-p) \quad |:36\\
0{,}64 &= 1-p\\
p &= 0{,}36\\
n &= \frac{36}{0{,}36}=100
\end{aligned}
$$

Sie trifft mit einer Wahrscheinlichkeit von 36 % und wirft 100 Dreier.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Lea und Mia spielen im selben Team wie die Basketballspielerin. Die Anzahl der Treffer im Training ist bei beiden binomialverteilt. Bei Lea sind im Mittel 12 Treffer zu erwarten, die Standardabweichung beträgt etwa 1,5492 Treffer. Mia trifft einen Wurf mit einer Wahrscheinlichkeit von 25 %, die Standardabweichung beträgt 3 Treffer. Die Histogramme zeigen den Bereich von 4 bis 20 Treffern. Die senkrechten Achsen sind verschieden eingeteilt.

<div style="display:flex; gap:6mm">
<div style="flex:1; min-width:0" markdown="1">
**Histogramm I**

{% include histogramm-allgemein.html x="[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]" y="[0.0024,0.0071,0.0169,0.0339,0.0579,0.0858,0.1115,0.1284,0.1320,0.1218,0.1015,0.0767,0.0527,0.0331,0.0190,0.0100,0.0048]" %}
</div>
<div style="flex:1; min-width:0" markdown="1">
**Histogramm II**

{% include histogramm-allgemein.html x="[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]" y="[0.0000,0.0001,0.0007,0.0035,0.0138,0.0430,0.1032,0.1876,0.2501,0.2309,0.1319,0.0352,0.0000,0.0000,0.0000,0.0000,0.0000]" %}
</div>
</div>

a) Welches Histogramm gehört zu wem?

Lea: Histogramm <span class="ab-luecke"></span> &emsp; Mia: Histogramm <span class="ab-luecke"></span>

b) Berechne für Lea die Trefferwahrscheinlichkeit und die Anzahl der Würfe, für Mia die Anzahl der Würfe und den Erwartungswert.

<div class="ab-raum" style="--zeilen:10"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) Lea: Histogramm II, Mia: Histogramm I. Bei Mia ist die Standardabweichung größer, die Balken verteilen sich breiter um 12.

b) Lea:

$$
\begin{aligned}
1{,}5492^2 &= 12\cdot (1-p)\\
2{,}4 &\approx 12\cdot (1-p) \quad |:12\\
0{,}2 &\approx 1-p\\
p &\approx 0{,}8\\
n &\approx \frac{12}{0{,}8}=15
\end{aligned}
$$

Lea trifft mit einer Wahrscheinlichkeit von etwa 80 % und wirft 15-mal.

Mia:

$$
\begin{aligned}
3^2 &= n\cdot 0{,}25\cdot 0{,}75\\
9 &= n\cdot 0{,}1875 \quad |:0{,}1875\\
n &= 48\\
\mu &= 48\cdot 0{,}25=12
\end{aligned}
$$

Mia wirft 48-mal, auch bei ihr sind im Mittel 12 Treffer zu erwarten.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="10" data-raum="5,2" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
$X$ zählt die Samen, die in der ersten Woche keimen ($p=0{,}7$, $\sigma=5{,}7966$). Zuerst wird $n$ berechnet, damit dann $\mu$:

$$
\begin{aligned}
5{,}7966^2 &= n\cdot 0{,}7\cdot 0{,}3\\
33{,}6006 &\approx n\cdot 0{,}21 \quad |:0{,}21\\
n &\approx 160\\
\mu &= 160\cdot 0{,}7=112
\end{aligned}
$$

Es sind 160 Samen, im Durchschnitt keimen 112 davon in der ersten Woche. Bei b) ist auch der direkte Weg möglich: Aus $\sigma^2=\mu\cdot (1-p)$ folgt $\mu\approx \frac{33{,}6006}{0{,}3}\approx 112$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="17" data-raum="5,2" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
$X$ zählt die Drehungen mit Gewinn ($\mu=58{,}75$, $\sigma=6{,}638$). Zuerst wird $p$ berechnet, damit dann $n$:

$$
\begin{aligned}
6{,}638^2 &= 58{,}75\cdot (1-p)\\
44{,}0630 &\approx 58{,}75\cdot (1-p) \quad |:58{,}75\\
0{,}75 &\approx 1-p\\
p &\approx 0{,}25\\
n &\approx \frac{58{,}75}{0{,}25}=235
\end{aligned}
$$

Eine Drehung bringt mit einer Wahrscheinlichkeit von etwa 25 % einen Gewinn. Das Rad wird 235-mal gedreht.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,6,2" data-titel="Aufgabe 7" data-zusatz="Woran hättest du am Ergebnis für $p$ erkennen können, dass die Lösung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Eine Zufallsgröße $X$ hat den Erwartungswert $\mu$ und die Standardabweichung $\sigma$.

a) Es ist $\mu=25$ und $\sigma=6$. Zeige, dass $X$ nicht binomialverteilt sein kann.

<div class="ab-raum" style="--zeilen:4"></div>

b) Begründe allgemein: Bei einer binomialverteilten Zufallsgröße ist $\sigma^2$ nie größer als $\mu$.

<div class="ab-raum" style="--zeilen:3"></div>

c) Nun ist $X$ binomialverteilt mit $n=300$ und $\sigma=7{,}5$. Bestimme alle möglichen Werte für $p$ und $\mu$.

<div class="ab-raum" style="--zeilen:7"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) Wäre $X$ binomialverteilt, müsste gelten:

$$
\begin{aligned}
6^2 &= 25\cdot (1-p) \quad |:25\\
1{,}44 &= 1-p\\
p &= -0{,}44
\end{aligned}
$$

Eine Wahrscheinlichkeit kann nicht negativ sein. Also ist $X$ nicht binomialverteilt.

b) Es gilt $\sigma^2=\mu\cdot (1-p)$. Der Faktor $1-p$ ist eine Wahrscheinlichkeit, also höchstens 1. Deshalb ist $\mu\cdot (1-p)$ höchstens so groß wie $\mu$.

c)

$$
\begin{aligned}
7{,}5^2 &= 300\cdot p\cdot (1-p) \quad |:300\\
0{,}1875 &= p-p^2\\
0 &= p^2-p+0{,}1875\\
p &= 0{,}5\pm \sqrt{0{,}25-0{,}1875}=0{,}5\pm 0{,}25
\end{aligned}
$$

Es gibt zwei Möglichkeiten: $p=0{,}25$ mit $\mu=300\cdot 0{,}25=75$ und $p=0{,}75$ mit $\mu=300\cdot 0{,}75=225$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,5,7,9" data-titel="Abschlusscheck"></div>
</section>
