---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Baumdiagramme vervollständigen mit der Pfadadditionsregel"
check_id: stochastik__mehrstufige-zufallsexperimente__03
gebiet: stochastik
lernbereich: mehrstufige-zufallsexperimente
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/mehrstufige-zufallsexperimente/arbeitsblatt/03-baumdiagramm-erstellen-ohne-unabh-var3.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Für den Autoführerschein muss man zuerst die Theorieprüfung und danach die praktische Prüfung bestehen. Eine Fahrschule wertet die Ergebnisse aus: 45 % aller Fahrschülerinnen und Fahrschüler bestehen beide Prüfungen im ersten Versuch. 15 % aller bestehen die Theorieprüfung im ersten Versuch, die praktische Prüfung aber nicht. Von denen, die bei der ersten Theorieprüfung durchfallen, bestehen 55 % die praktische Prüfung im ersten Versuch. Wählen wir eine Person zufällig aus, sind die Anteile zugleich Wahrscheinlichkeiten. Wir betrachten die Ereignisse

- $A$: Die Person besteht die Theorieprüfung im ersten Versuch.
- $B$: Die Person besteht die praktische Prüfung im ersten Versuch.

Im Baumdiagramm stehen die drei Angaben, die Kreisziffern markieren die übrigen Stellen.

{% include baumdiagramm.html
    pa="0.6"
    pba="0.75"
    pbna="0.55"
    mode="slots"
    givenSlots="5,7,8"
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Die 45 % und die 15 % beziehen sich auf alle Personen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wer zu den 15 % gehört, hat die Theorieprüfung im ersten Versuch bestanden.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die 55 % beziehen sich auf alle Personen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Insgesamt bestehen $45\,\%+15\,\%=60\,\%$ die praktische Prüfung im ersten Versuch.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: „45 % aller“ und „15 % aller“.
2. Richtig: Sie bestehen die Theorieprüfung im ersten Versuch, die praktische Prüfung aber nicht.
3. Falsch: Die 55 % beziehen sich nur auf die Personen, die bei der ersten Theorieprüfung durchfallen.
4. Falsch: Beide Gruppen haben die Theorieprüfung bestanden, $0{,}45+0{,}15=0{,}6$ ist der Anteil derer, die die Theorieprüfung im ersten Versuch bestehen (siehe die Erklärung nach dieser Aufgabe).
</div>
</section>

<div class="ab-info" markdown="1">
Die 45 % und die 15 % stehen an den beiden Pfadenden unter dem Ast zu $A$ (Stellen ⑦ und ⑧): Wer zu ihnen gehört, hat die Theorieprüfung im ersten Versuch bestanden. Nach der **Pfadadditionsregel** ist die Wahrscheinlichkeit eines Ereignisses die Summe der Pfadendwahrscheinlichkeiten der Pfade, die zu ihm führen, hier $P(A)=⑦+⑧=0{,}45+0{,}15=0{,}6$. Addieren ist erlaubt, weil sich die Pfade gegenseitig ausschließen: Jede Person liegt auf genau einem Pfad. Das Ereignis $B$ dagegen tritt auf den Pfaden von $A$ nach $B$ und von $\overline{A}$ nach $B$ ein, also ist $P(B)=⑦+⑨$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **An jedem Knoten** summieren sich die ausgehenden Wahrscheinlichkeiten zu 1.
- **Pfadmultiplikationsregel:** erster Ast mal zweiter Ast ergibt das Pfadende; rückwärts teilen.
- **Pfadadditionsregel:** Die Pfadenden ⑦ bis ⑩ sind $P(A\cap B)$, $P(A\cap\overline{B})$, $P(\overline{A}\cap B)$, $P(\overline{A}\cap\overline{B})$. Es gilt $P(A)=⑦+⑧$, $P(\overline{A})=⑨+⑩$, $P(B)=⑦+⑨$.
- **Rückwärts:** Ist eine Summe bekannt und ein Summand gesucht, subtrahieren.
- **Kontrolle:** Alle Pfadenden ergeben zusammen 1.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Eine Pizzeria wertet ihre Bestellungen aus. Wir betrachten die Ereignisse $A$: Eine Bestellung wird geliefert (sonst wird sie abgeholt), und $B$: Eine Bestellung enthält ein Getränk. 50 % der Bestellungen werden geliefert. Von den gelieferten Bestellungen enthalten 70 % ein Getränk. Insgesamt enthalten 47,5 % aller Bestellungen ein Getränk.

{% include baumdiagramm.html
    pa="0.5"
    pba="0.7"
    pbna="0.25"
    mode="slots"
    givenSlots="1,3"
%}

a) Vervollständige die Rechnung (erst die linke, dann die rechte Spalte).

$$
\begin{align*}
② &= 1-\luecke[15mm]=\luecke[15mm] & ⑨ &= \luecke[18mm]-\luecke[15mm]=\luecke[18mm]\\[1mm]
④ &= 1-\luecke[15mm]=\luecke[15mm] & ⑤ &= \luecke[18mm] : \luecke[15mm]=\luecke[15mm]\\[1mm]
⑦ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[15mm] & ⑥ &= 1-\luecke[15mm]=\luecke[15mm]\\[1mm]
⑧ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[15mm] & ⑩ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[18mm]
\end{align*}
$$

Kontrolle: $⑦+⑧+⑨+⑩=\luecke[15mm]$

b) Gib an, was der Wert an der Stelle ⑤ im Sachzusammenhang bedeutet.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Pfadadditionsregel für $B$: $0{,}475=⑦+⑨$.

$$
\begin{align*}
② &= 1-0{,}5=0{,}5 & ⑨ &= 0{,}475-0{,}35=0{,}125\\
④ &= 1-0{,}7=0{,}3 & ⑤ &= \frac{0{,}125}{0{,}5}=0{,}25\\
⑦ &= 0{,}5\cdot 0{,}7=0{,}35 & ⑥ &= 1-0{,}25=0{,}75\\
⑧ &= 0{,}5\cdot 0{,}3=0{,}15 & ⑩ &= 0{,}5\cdot 0{,}75=0{,}375
\end{align*}
$$

Kontrolle: $0{,}35+0{,}15+0{,}125+0{,}375=1$

b) $0{,}25$: 25 % der abgeholten Bestellungen enthalten ein Getränk.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="19" data-raum="6" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="19" markdown="1">
Gegeben: $⑧=0{,}286$, $⑨=0{,}2976$ und $⑩=0{,}1824$.

- $②=0{,}2976+0{,}1824=0{,}48$, $①=1-0{,}48=0{,}52$
- $⑦=0{,}52-0{,}286=0{,}234$
- $③=\frac{0{,}234}{0{,}52}=0{,}45$, $④=1-0{,}45=0{,}55$
- $⑤=\frac{0{,}2976}{0{,}48}=0{,}62$, $⑥=1-0{,}62=0{,}38$
- Kontrolle: $0{,}234+0{,}286+0{,}2976+0{,}1824=1$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-fehler data-raum="7" data-titel="Aufgabe 4" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass der Wert an der Stelle ⑤ nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 5</h3>

Bei einer Fahrschule bestehen von denen, die die Theorieprüfung im ersten Versuch bestehen, 80 % auch die praktische Prüfung im ersten Versuch, von den übrigen 50 %. Insgesamt bestehen 71 % die praktische Prüfung im ersten Versuch. Bestimme den Anteil der Fahrschülerinnen und Fahrschüler, die die Theorieprüfung im ersten Versuch bestehen.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
Mit $x$ für den Ast zur bestandenen Theorieprüfung ist der Ast zum Durchfallen $1-x$. Pfadadditionsregel für die bestandene praktische Prüfung:

$$
\begin{align*}
0{,}8x+0{,}5\,(1-x) &= 0{,}71\\
0{,}3x+0{,}5 &= 0{,}71\\
x &= 0{,}7
\end{align*}
$$

70 % bestehen die Theorieprüfung im ersten Versuch.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,3,4,8,9" data-titel="Abschlusscheck"></div>
</section>
