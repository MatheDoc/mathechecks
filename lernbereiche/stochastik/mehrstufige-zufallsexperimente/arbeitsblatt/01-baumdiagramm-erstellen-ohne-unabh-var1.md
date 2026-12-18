---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Baumdiagramme vervollständigen mit der Pfadmultiplikationsregel"
check_id: stochastik__mehrstufige-zufallsexperimente__01
gebiet: stochastik
lernbereich: mehrstufige-zufallsexperimente
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/mehrstufige-zufallsexperimente/arbeitsblatt/01-baumdiagramm-erstellen-ohne-unabh-var1.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Wer den Autoführerschein machen will, muss zuerst die Theorieprüfung und danach die praktische Prüfung bestehen. Eine Fahrschule wertet die Ergebnisse aus: 60 % ihrer Fahrschülerinnen und Fahrschüler bestehen die Theorieprüfung im ersten Versuch. Von ihnen bestehen 75 % auch die praktische Prüfung im ersten Versuch, von denen, die in der Theorie zunächst durchfallen, nur 55 %. Hier laufen zwei Zufallsexperimente nacheinander ab, ein **mehrstufiges Zufallsexperiment**. Wählen wir eine Person zufällig aus, sind die Anteile zugleich Wahrscheinlichkeiten. Wir betrachten die Ereignisse

- $A$: Die Person besteht die Theorieprüfung im ersten Versuch.
- $B$: Die Person besteht die praktische Prüfung im ersten Versuch.

Das Gegenereignis $\overline{A}$ bedeutet: Die Person fällt bei der ersten Theorieprüfung durch, entsprechend $\overline{B}$. Das **Baumdiagramm** zeigt die beiden Stufen mit den Angaben; die Kreisziffern markieren die übrigen Stellen.

{% include baumdiagramm.html
    pa="0.6"
    pba="0.75"
    pbna="0.55"
    mode="slots"
    givenSlots="1,3,5"
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>40 % fallen bei der ersten Theorieprüfung durch.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die 75 % beziehen sich auf alle Fahrschülerinnen und Fahrschüler.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Von denen, die bei der ersten Theorieprüfung durchfallen, fallen 45 % auch bei der ersten praktischen Prüfung durch.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Mehr als 60 % aller Personen bestehen beide Prüfungen im ersten Versuch.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $1-0{,}6=0{,}4$.
2. Falsch: Die 75 % beziehen sich nur auf die Personen, die die Theorieprüfung im ersten Versuch bestehen.
3. Richtig: $1-0{,}55=0{,}45$.
4. Falsch: Wer beide Prüfungen im ersten Versuch besteht, gehört zu den 60 %, die die Theorieprüfung im ersten Versuch bestehen. Es sind 75 % davon, also 45 % aller Personen (siehe die Erklärung nach dieser Aufgabe).
</div>
</section>

<div class="ab-info" markdown="1">
An einem **Ast** steht die Wahrscheinlichkeit innerhalb der Gruppe, aus der er herausführt: Die $0{,}75$ gilt nur für die Personen mit $A$. Am Ende jedes **Pfades** steht die **Pfadendwahrscheinlichkeit**, sie bezieht sich auf alle Personen. Von 1 000 Personen bestehen 600 die Theorieprüfung im ersten Versuch und 75 % davon, also 450, auch die praktische Prüfung. Das sind 450 von 1 000, also $⑦=0{,}6\cdot 0{,}75=0{,}45$: Am Pfadende steht ein Anteil vom Anteil. Jedes Pfadende gehört zu einem „und“-Ereignis, hier ist $P(A\cap B)=0{,}45$ die Wahrscheinlichkeit, beide Prüfungen im ersten Versuch zu bestehen.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Angaben aus dem Text:** Ein Anteil „von denen, die …“ steht am Ast, der aus dieser Gruppe herausführt.
- **An jedem Knoten** summieren sich die ausgehenden Wahrscheinlichkeiten zu 1: Gegenast $=1-\text{Ast}$.
- **Pfadmultiplikationsregel:** Die Pfadendwahrscheinlichkeit ist das Produkt der Wahrscheinlichkeiten entlang des Pfades, bei mehr als zwei Stufen aller Äste.
- **Kontrolle:** Alle Pfadendwahrscheinlichkeiten ergeben zusammen 1.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Ein Kino wertet die Käufe an der Theke aus. 65 % der Besucher kaufen kein Popcorn. Von denen, die Popcorn kaufen, nehmen 72 % auch ein Getränk. Von den Besuchern ohne Popcorn kaufen 60 % kein Getränk. Wir betrachten die Ereignisse $A$: Ein Besucher kauft Popcorn, und $B$: Ein Besucher kauft ein Getränk.

{% include baumdiagramm.html
    pa="0.35"
    pba="0.72"
    pbna="0.4"
    mode="slots"
%}

a) Gib an, an welcher Stelle die drei Angaben im Baumdiagramm stehen: 65 % an der Stelle <span class="ab-luecke"></span>, 72 % an der Stelle <span class="ab-luecke"></span>, 60 % an der Stelle <span class="ab-luecke"></span>.

b) Vervollständige die Rechnung (erst die linke, dann die rechte Spalte).

$$
\begin{align*}
① &= 1-\luecke[15mm]=\luecke[15mm] & ⑦ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[18mm]\\[1mm]
④ &= 1-\luecke[15mm]=\luecke[15mm] & ⑧ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[18mm]\\[1mm]
⑤ &= 1-\luecke[15mm]=\luecke[15mm] & ⑨ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[18mm]\\[1mm]
 & & ⑩ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[18mm]
\end{align*}
$$

Kontrolle: $⑦+⑧+⑨+⑩=\luecke[15mm]$

c) Gib an, was der Wert an der Stelle ⑧ im Sachzusammenhang bedeutet.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) 65 % an der Stelle ② (kein Popcorn ist $\overline{A}$), 72 % an der Stelle ③, 60 % an der Stelle ⑥ (kein Getränk ist $\overline{B}$, nach $\overline{A}$).

b)

$$
\begin{align*}
① &= 1-0{,}65=0{,}35 & ⑦ &= 0{,}35\cdot 0{,}72=0{,}252\\
④ &= 1-0{,}72=0{,}28 & ⑧ &= 0{,}35\cdot 0{,}28=0{,}098\\
⑤ &= 1-0{,}6=0{,}4 & ⑨ &= 0{,}65\cdot 0{,}4=0{,}26\\
 & & ⑩ &= 0{,}65\cdot 0{,}6=0{,}39
\end{align*}
$$

Kontrolle: $0{,}252+0{,}098+0{,}26+0{,}39=1$

c) $0{,}098$: 9,8 % aller Besucher kaufen Popcorn, aber kein Getränk.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="8" data-raum="5" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="8" markdown="1">
Gegeben: $①=0{,}64$, $④=0{,}38$ und $⑤=0{,}2$.

- $②=1-0{,}64=0{,}36$, $③=1-0{,}38=0{,}62$, $⑥=1-0{,}2=0{,}8$
- $⑦=0{,}64\cdot 0{,}62=0{,}3968$, $⑧=0{,}64\cdot 0{,}38=0{,}2432$
- $⑨=0{,}36\cdot 0{,}2=0{,}072$, $⑩=0{,}36\cdot 0{,}8=0{,}288$
- Kontrolle: $0{,}3968+0{,}2432+0{,}072+0{,}288=1$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-fehler data-raum="6" data-titel="Aufgabe 4" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Ergebnis in b) nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 5</h3>

In einem Baumdiagramm mit $A$ und $\overline{A}$ auf der ersten und $B$ und $\overline{B}$ auf der zweiten Stufe steht am Ast zu $A$ die Wahrscheinlichkeit $p$, am Ast von $A$ nach $B$ die Wahrscheinlichkeit $q$ und am Ast von $\overline{A}$ nach $B$ die Wahrscheinlichkeit $r$.

a) Gib die vier Pfadendwahrscheinlichkeiten als Terme in $p$, $q$ und $r$ an.

<div class="ab-raum" style="--zeilen:2"></div>

b) Zeige, dass die vier Pfadendwahrscheinlichkeiten für alle Werte von $p$, $q$ und $r$ zusammen 1 ergeben.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) Pfad $A$ → $B$: $pq$, Pfad $A$ → $\overline{B}$: $p(1-q)$, Pfad $\overline{A}$ → $B$: $(1-p)r$, Pfad $\overline{A}$ → $\overline{B}$: $(1-p)(1-r)$

b)

$$
\begin{aligned}
&pq+p(1-q)+(1-p)r+(1-p)(1-r)\\
&=p\,(q+1-q)+(1-p)(r+1-r)=p+(1-p)=1
\end{aligned}
$$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="4,5,6,8,9" data-titel="Abschlusscheck"></div>
</section>
