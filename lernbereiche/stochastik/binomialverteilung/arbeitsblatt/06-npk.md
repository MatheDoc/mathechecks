---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Versuchsanzahl, Trefferwahrscheinlichkeit oder Trefferanzahl bestimmen"
check_id: stochastik__binomialverteilung__06
gebiet: stochastik
lernbereich: binomialverteilung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/binomialverteilung/arbeitsblatt/06-npk.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Basketballspielerin verwandelt einen Freiwurf mit einer Wahrscheinlichkeit von 70 %, unabhängig vom Ausgang der anderen Würfe. Die Zufallsgröße $X$ gibt die Anzahl der Treffer bei $n$ Würfen an. Sie ist binomialverteilt mit der Trefferwahrscheinlichkeit $p=0{,}7$.

Bei $n=10$ Würfen erzielt sie nur mit einer Wahrscheinlichkeit von $P(X\geq 8)\approx 0{,}3828$ mindestens 8 Treffer. Ihre Trainerin dreht die Frage um: Wie oft muss die Spielerin mindestens werfen, damit sie mit einer Wahrscheinlichkeit von mindestens 90 % mindestens 8 Treffer erzielt?
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Welche Bedingung stellt die Trainerin? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">$P(X\leq 8)\geq 0{,}9$</span><span class="ab-kreuz">$P(X\geq 8)\geq 0{,}9$</span><span class="ab-kreuz">$P(X\geq 8)\leq 0{,}9$</span><span class="ab-kreuz">$P(X=8)\geq 0{,}9$</span></div>

b) Beantworte die Frage der Trainerin mit der Tabelle.

| $n$ | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
|---|---|---|---|---|---|---|---|
| $P(X\geq 8)$ | 0,3828 | 0,5696 | 0,7237 | 0,8346 | 0,9067 | 0,9500 | 0,9743 |

Sie muss mindestens <span class="ab-luecke"></span> Freiwürfe werfen.

c) Wie verändert sich die Wahrscheinlichkeit für mindestens $k$ Treffer, wenn nur die genannte Größe wächst? Kreuze an.

<table>
<thead><tr><th>Es wächst nur …</th><th style="width:28mm; text-align:center">$P(X\geq k)$ wird größer</th><th style="width:28mm; text-align:center">$P(X\geq k)$ wird kleiner</th></tr></thead>
<tbody>
<tr><td>die Anzahl $n$ der Würfe</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>die Trefferwahrscheinlichkeit $p$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>die verlangte Trefferanzahl $k$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) $P(X\geq 8)\geq 0{,}9$: „Mindestens 90 %“ gehört zur Wahrscheinlichkeit, „mindestens 8 Treffer“ zur Trefferanzahl. „Mindestens werfen“ sagt, dass das kleinste $n$ gesucht ist.

b) Mindestens 14 Freiwürfe: Für $n=13$ ist die Wahrscheinlichkeit mit 0,8346 noch zu klein, für $n=14$ beträgt sie 0,9067.

c) Mit $n$ und mit $p$ wird $P(X\geq k)$ größer, mit $k$ wird die Wahrscheinlichkeit kleiner: Mehr Treffer zu verlangen macht es schwerer.
</div>
</section>

<div class="ab-info" markdown="1">
Sind $n$, $p$ und $k$ bekannt, lässt sich eine Intervallwahrscheinlichkeit direkt berechnen. Hier ist es umgekehrt: Die Wahrscheinlichkeit unterliegt einer Bedingung, und eine der drei Größen ist gesucht. Nach ihr lässt sich die Formel im Allgemeinen nicht auflösen, deshalb wird **systematisch probiert**.

Das gelingt, weil sich die Wahrscheinlichkeit nur in eine Richtung verändert, wenn eine der Größen wächst. Bei $P(X\leq k)$ sind alle Richtungen umgekehrt wie bei $P(X\geq k)$. Irgendwo **kippt** die Bedingung also: Bei einem Wert ist sie erfüllt, beim Nachbarwert nicht. Eine Trefferwahrscheinlichkeit $p$ wird dabei in Schritten von 0,01 verändert.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Bedingung aufschreiben:** Was ist gegeben, was gesucht? Notiere die Ungleichung.
2. **Kleinster oder größter Wert?** „Wie viele Versuche mindestens?“ sucht das kleinste, „wie viele höchstens?“ das größte $n$, ebenso bei $p$. Bei $P(X\geq k)\geq 0{,}9$ ist das größte $k$ gesucht, denn kleine $k$ erfüllen die Bedingung ohnehin; bei $P(X\leq k)\geq 0{,}9$ ist es umgekehrt.
3. **Startwert wählen:** $n\approx\frac{k}{p}$, $p\approx\frac{k}{n}$ oder $k\approx n\cdot p$.
4. **Probieren**, bis die Bedingung zwischen zwei Nachbarwerten kippt. Taschenrechner: $P(X\leq k)=\operatorname{Bcd}(0;k;n;p)$ und $P(X\geq k)=\operatorname{Bcd}(k;n;n;p)$.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Trainerin stellt weitere Fragen zu den Freiwürfen der Basketballspielerin. $X$ gibt wieder die Anzahl der Treffer an und ist binomialverteilt. Übersetze jede Frage wie in der ersten Zeile. Berechnen musst du nichts.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:92mm">Frage</th><th>gesucht</th><th>Bedingung</th></tr></thead>
<tbody>
<tr><td>Sie wirft 30-mal und trifft jeweils mit 70 %. Mit mindestens wie vielen Treffern kann sie mit einer Wahrscheinlichkeit von mindestens 80 % rechnen?</td><td>größtes $k$</td><td>$P(X\geq k)\geq 0{,}8$</td></tr>
<tr><td>Sie wirft 30-mal. Wie groß muss ihre Trefferwahrscheinlichkeit mindestens sein, damit sie mit einer Wahrscheinlichkeit von mindestens 50 % mindestens 25-mal trifft?</td><td></td><td></td></tr>
<tr><td>Sie trifft jeweils mit 70 %. Wie oft muss sie mindestens werfen, damit die Wahrscheinlichkeit für höchstens 12 Treffer höchstens 10 % beträgt?</td><td></td><td></td></tr>
<tr><td>Sie trifft jeweils mit 70 %. Wie oft darf sie höchstens werfen, damit die Wahrscheinlichkeit für mehr als 15 Treffer höchstens 20 % beträgt?</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- Zeile 2: kleinstes $p$ mit $P(X\geq 25)\geq 0{,}5$
- Zeile 3: kleinstes $n$ mit $P(X\leq 12)\leq 0{,}1$
- Zeile 4: größtes $n$ mit $P(X\geq 16)\leq 0{,}2$, denn „mehr als 15“ bedeutet „mindestens 16“. Auch $P(X>15)\leq 0{,}2$ ist richtig.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Nun zählt die Trainerin die **Fehlwürfe** der Basketballspielerin. Die Zufallsgröße $Y$ gibt die Anzahl der Fehlwürfe an und ist binomialverteilt. Zurzeit geht jeder Freiwurf mit einer Wahrscheinlichkeit von 30 % daneben. Vervollständige a) und b).

a) Wie oft darf sie höchstens werfen, damit die Wahrscheinlichkeit für höchstens 6 Fehlwürfe mindestens 75 % beträgt?

Gegeben sind $p=0{,}3$ und $k=6$. Gesucht ist das größte $n$ mit $P(Y\leq 6)\geq \luecke[20mm]$. Mit mehr Würfen wird diese Wahrscheinlichkeit <span class="ab-luecke"></span>. Startwert: $n\approx\frac{6}{0{,}3}=\luecke[15mm]$. Probiere weiter, bis die Bedingung kippt, und vergleiche beide Werte mit der Schranke.

$$
\begin{align*}
\text{für }n=\luecke[15mm] \text{ gilt: } P(Y\leq 6)&\approx\luecke[50mm]\\
\text{für }n=\luecke[15mm] \text{ gilt: } P(Y\leq 6)&\approx\luecke[50mm]
\end{align*}
$$

Das größte $n$ ist also $n=\luecke[15mm]$.

b) Sie trainiert weiter und wirft 40-mal. Wie groß darf die Wahrscheinlichkeit für einen Fehlwurf höchstens sein, damit sie mit einer Wahrscheinlichkeit von mindestens 80 % höchstens 10 Fehlwürfe hat (in Schritten von 0,01)?

Gegeben sind $n=\luecke[15mm]$ und $k=\luecke[15mm]$. Gesucht ist das größte $p$ mit $\luecke[45mm]$. Startwert: $p\approx\luecke[20mm]$.

$$
\begin{align*}
\text{für }p=\luecke[20mm] \text{ gilt: } P(Y\leq 10)&\approx\luecke[50mm]\\
\text{für }p=\luecke[20mm] \text{ gilt: } P(Y\leq 10)&\approx\luecke[50mm]
\end{align*}
$$

Das größte $p$ ist also $p=\luecke[20mm]$.

c) Wieder geht jeder Wurf mit einer Wahrscheinlichkeit von 30 % daneben, und sie wirft 40-mal. Mit höchstens wie vielen Fehlwürfen kann sie mit einer Wahrscheinlichkeit von mindestens 95 % rechnen?

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Gesucht ist das größte $n$ mit $P(Y\leq 6)\geq 0{,}75$. Mit mehr Würfen wird diese Wahrscheinlichkeit kleiner. Für den Startwert $n=20$ ist sie mit 0,6080 noch zu klein, also werden kleinere $n$ probiert.

$$
\begin{aligned}
\text{für }n=17 \text{ gilt: } P(Y\leq 6)&\approx 0{,}7752\geq 0{,}75\\
\text{für }n=18 \text{ gilt: } P(Y\leq 6)&\approx 0{,}7217<0{,}75
\end{aligned}
$$

Das größte $n$ ist also $n=17$.

b) Gegeben sind $n=40$ und $k=10$. Gesucht ist das größte $p$ mit $P(Y\leq 10)\geq 0{,}8$. Startwert: $p\approx\frac{10}{40}=0{,}25$. Dort ist die Wahrscheinlichkeit mit 0,5839 noch zu klein, also werden kleinere $p$ probiert.

$$
\begin{aligned}
\text{für }p=0{,}20 \text{ gilt: } P(Y\leq 10)&\approx 0{,}8392\geq 0{,}8\\
\text{für }p=0{,}21 \text{ gilt: } P(Y\leq 10)&\approx 0{,}7962<0{,}8
\end{aligned}
$$

Das größte $p$ ist also $p=0{,}20$.

c) Gesucht ist das kleinste $k$ mit $P(Y\leq k)\geq 0{,}95$. Startwert: $40\cdot 0{,}3=12$. Mit größerem $k$ wird die Wahrscheinlichkeit größer.

$$
\begin{aligned}
\text{für }k=16 \text{ gilt: } P(Y\leq 16)&\approx 0{,}9367<0{,}95\\
\text{für }k=17 \text{ gilt: } P(Y\leq 17)&\approx 0{,}9680\geq 0{,}95
\end{aligned}
$$

Das kleinste $k$ ist also $k=17$. Sie kann mit höchstens 17 Fehlwürfen rechnen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="8" data-raum="4" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="8" markdown="1">
$X$ zählt die pünktlichen Züge ($n=138$, $p=0{,}71$). Gesucht ist das größte $k$ mit $P(X\geq k)\geq 0{,}68$. Startwert: $138\cdot 0{,}71\approx 98$. Mit größerem $k$ wird die Wahrscheinlichkeit kleiner.

$$
\begin{aligned}
\text{für }k=96 \text{ gilt: } P(X\geq 96)&\approx 0{,}6827\geq 0{,}68\\
\text{für }k=97 \text{ gilt: } P(X\geq 97)&\approx 0{,}6139<0{,}68
\end{aligned}
$$

Der größte passende Wert ist $k=96$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="19" data-raum="4" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="19" markdown="1">
$X$ zählt die beim ersten Versuch zugestellten Pakete ($n=295$). Gesucht ist das kleinste $p$ mit $P(X\leq 193)\leq 0{,}44$. Startwert: $\frac{193}{295}\approx 0{,}65$. Mit größerem $p$ wird die Wahrscheinlichkeit kleiner.

$$
\begin{aligned}
\text{für }p=0{,}65 \text{ gilt: } P(X\leq 193)&\approx 0{,}5823>0{,}44\\
\text{für }p=0{,}66 \text{ gilt: } P(X\leq 193)&\approx 0{,}4389\leq 0{,}44
\end{aligned}
$$

Der kleinste passende Wert ist $p=0{,}66$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="3" data-raum="4" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
$X$ zählt die Gäste, die das vegetarische Gericht wählen ($p=0{,}27$). Gesucht ist das größte $n$ mit $P(X\geq 40)\leq 0{,}55$. Startwert: $\frac{40}{0{,}27}\approx 148$. Mit größerem $n$ wird die Wahrscheinlichkeit größer.

$$
\begin{aligned}
\text{für }n=149 \text{ gilt: } P(X\geq 40)&\approx 0{,}5480\leq 0{,}55\\
\text{für }n=150 \text{ gilt: } P(X\geq 40)&\approx 0{,}5675>0{,}55
\end{aligned}
$$

Es dürfen höchstens 149 Gäste sein.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,2,2" data-titel="Aufgabe 7" data-zusatz="Von 75 Samen keimen im Mittel 60. Warum genügen 75 Samen trotzdem nicht?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

In einer Müslipackung liegt mit einer Wahrscheinlichkeit von 12,5 % eine Sammelfigur, unabhängig von den anderen Packungen. Die Zufallsgröße $X$ gibt an, in wie vielen von $n$ gekauften Packungen eine Figur liegt. Geht es um **mindestens einen** Treffer, kommt man ohne Probieren aus.

a) Begründe, dass $P(X\geq 1)=1-0{,}875^n$ gilt.

<div class="ab-raum" style="--zeilen:3"></div>

b) Bestimme durch Umformen, wie viele Packungen man mindestens kaufen muss, um mit einer Wahrscheinlichkeit von mindestens 95 % mindestens eine Figur zu erhalten.

<div class="ab-raum" style="--zeilen:5"></div>

c) Der Hersteller möchte werben: „Wer 20 Packungen kauft, erhält mit einer Wahrscheinlichkeit von mindestens 95 % mindestens eine Figur.“ Bestimme durch Umformen, wie groß die Wahrscheinlichkeit $p$ für eine Figur in einer Packung dafür mindestens sein muss.

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) Das Gegenereignis zu „mindestens eine Figur“ ist „keine Figur“. Eine Packung enthält mit der Wahrscheinlichkeit $1-0{,}125=0{,}875$ keine Figur, alle $n$ Packungen also mit der Wahrscheinlichkeit $0{,}875^n$. Damit gilt $P(X\geq 1)=1-P(X=0)=1-0{,}875^n$.

b) Gesucht ist das kleinste $n$ mit $1-0{,}875^n\geq 0{,}95$, also $0{,}875^n\leq 0{,}05$. Gleichheit gilt für

$$
n=\log_{0{,}875}(0{,}05)\approx 22{,}43
$$

Mit größerem $n$ wird $0{,}875^n$ kleiner, die Bedingung ist also ab $n=23$ erfüllt. Man muss mindestens 23 Packungen kaufen.

c) Gesucht ist das kleinste $p$ mit $1-(1-p)^{20}\geq 0{,}95$.

$$
\begin{aligned}
(1-p)^{20}&\leq 0{,}05\\
1-p&\leq \sqrt[20]{0{,}05}\approx 0{,}8609\\
p&\geq 0{,}1391
\end{aligned}
$$

Die Wahrscheinlichkeit für eine Figur muss mindestens etwa 13,91 % betragen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,4,6,8" data-titel="Abschlusscheck"></div>
</section>
