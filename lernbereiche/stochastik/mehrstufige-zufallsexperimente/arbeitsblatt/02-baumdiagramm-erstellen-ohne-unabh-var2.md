---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Baumdiagramme vervollständigen mit der umgeformten Pfadmultiplikationsregel"
check_id: stochastik__mehrstufige-zufallsexperimente__02
gebiet: stochastik
lernbereich: mehrstufige-zufallsexperimente
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/mehrstufige-zufallsexperimente/arbeitsblatt/02-baumdiagramm-erstellen-ohne-unabh-var2.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Für den Autoführerschein muss man zuerst die Theorieprüfung und danach die praktische Prüfung bestehen. Eine Fahrschule gibt ihre Ergebnisse so an: 65 % ihrer Fahrschülerinnen und Fahrschüler bestehen die Theorieprüfung im ersten Versuch. 52 % aller Fahrschülerinnen und Fahrschüler bestehen beide Prüfungen im ersten Versuch. Von denen, die bei der ersten Theorieprüfung durchfallen, bestehen 60 % die praktische Prüfung im ersten Versuch. Wählen wir eine Person zufällig aus, sind die Anteile zugleich Wahrscheinlichkeiten. Wir betrachten die Ereignisse

- $A$: Die Person besteht die Theorieprüfung im ersten Versuch.
- $B$: Die Person besteht die praktische Prüfung im ersten Versuch.

Im Baumdiagramm stehen die drei Angaben, die Kreisziffern markieren die übrigen Stellen.

{% include baumdiagramm.html
    pa="0.65"
    pba="0.8"
    pbna="0.6"
    mode="slots"
    givenSlots="1,5,7"
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>35 % fallen bei der ersten Theorieprüfung durch.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>52 % derer, die die Theorieprüfung im ersten Versuch bestehen, bestehen auch die praktische Prüfung im ersten Versuch.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Von denen, die bei der ersten Theorieprüfung durchfallen, fallen 40 % auch bei der ersten praktischen Prüfung durch.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Was vermutest du: Wie viel Prozent derer, die die Theorieprüfung im ersten Versuch bestehen, bestehen auch die praktische Prüfung im ersten Versuch? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">34 %</span><span class="ab-kreuz">52 %</span><span class="ab-kreuz">80 %</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Richtig: $1-0{,}65=0{,}35$.
2. Falsch: Die 52 % beziehen sich auf alle Personen („52 % aller“), nicht nur auf die, die die Theorieprüfung bestehen.
3. Richtig: $1-0{,}6=0{,}4$.

b) 80 %: Die 52 % aller Personen sind ein Teil der 65 %, und zwar $\frac{0{,}52}{0{,}65}=0{,}8$ (siehe die Erklärung nach dieser Aufgabe). 34 % entstehen, wenn man $0{,}65\cdot 0{,}52$ rechnet.
</div>
</section>

<div class="ab-info" markdown="1">
Die 52 % beziehen sich auf alle Personen und auf zwei Merkmale zugleich, sie stehen deshalb am Ende des Pfades von $A$ nach $B$ (Stelle ⑦). Gesucht ist der Ast dazwischen (Stelle ③). Die Pfadmultiplikationsregel gilt auch hier, nur ist jetzt ein Faktor unbekannt: $0{,}65\cdot ③=0{,}52$. Wir lösen die Gleichung, indem wir die Pfadendwahrscheinlichkeit durch die bekannte Astwahrscheinlichkeit teilen. Von den drei Werten eines Pfades, erster Ast, zweiter Ast und Pfadende, legen also zwei den dritten fest; fehlt der erste Ast, teilen wir durch den zweiten.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Angaben zuordnen:** Anteil innerhalb einer Gruppe („von denen, die …“) am Ast; Anteil aller mit zwei Merkmalen („… aller … und …“) am Pfadende.
- **An jedem Knoten** summieren sich die ausgehenden Wahrscheinlichkeiten zu 1.
- **Pfadmultiplikationsregel:** erster Ast mal zweiter Ast ergibt das Pfadende. Rückwärts: $\text{fehlender Ast}=\frac{\text{Pfadende}}{\text{bekannter Ast}}$.
- **Kontrolle:** Probe mit der Pfadmultiplikationsregel; alle Pfadenden ergeben zusammen 1.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Ein Basketballspieler wirft zwei Freiwürfe nacheinander. Wir betrachten die Ereignisse $A$: Er trifft den ersten Freiwurf, und $B$: Er trifft den zweiten Freiwurf. Nach einem Treffer trifft er den zweiten Freiwurf mit einer Wahrscheinlichkeit von 75 %, nach einem Fehlwurf mit 65 %. Beide Freiwürfe trifft er mit einer Wahrscheinlichkeit von 60 %.

{% include baumdiagramm.html
    pa="0.8"
    pba="0.75"
    pbna="0.65"
    mode="slots"
%}

Trage die drei Angaben in das Baumdiagramm ein. Vervollständige dann die Rechnung (erst die linke, dann die rechte Spalte). Für den Pfad von $A$ nach $B$ gilt $①\cdot\luecke[15mm]=\luecke[15mm]$.

$$
\begin{align*}
① &= \luecke[15mm] : \luecke[15mm]=\luecke[15mm] & ⑧ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[15mm]\\[1mm]
② &= 1-\luecke[15mm]=\luecke[15mm] & ⑨ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[15mm]\\[1mm]
④ &= 1-\luecke[15mm]=\luecke[15mm] & ⑩ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[15mm]\\[1mm]
⑥ &= 1-\luecke[15mm]=\luecke[15mm] & &
\end{align*}
$$

Kontrolle: $⑦+⑧+⑨+⑩=\luecke[15mm]$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
Eingetragen: $③=0{,}75$, $⑤=0{,}65$, $⑦=0{,}6$. Pfad von $A$ nach $B$: $①\cdot 0{,}75=0{,}6$

$$
\begin{align*}
① &= \frac{0{,}6}{0{,}75}=0{,}8 & ⑧ &= 0{,}8\cdot 0{,}25=0{,}2\\
② &= 1-0{,}8=0{,}2 & ⑨ &= 0{,}2\cdot 0{,}65=0{,}13\\
④ &= 1-0{,}75=0{,}25 & ⑩ &= 0{,}2\cdot 0{,}35=0{,}07\\
⑥ &= 1-0{,}65=0{,}35 & &
\end{align*}
$$

Kontrolle: $0{,}6+0{,}2+0{,}13+0{,}07=1$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="6" data-raum="6" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
Gegeben: $④=0{,}29$, $⑧=0{,}145$ und $⑩=0{,}15$.

- $③=1-0{,}29=0{,}71$
- $①=\frac{0{,}145}{0{,}29}=0{,}5$, $②=1-0{,}5=0{,}5$
- $⑥=\frac{0{,}15}{0{,}5}=0{,}3$, $⑤=1-0{,}3=0{,}7$
- $⑦=0{,}5\cdot 0{,}71=0{,}355$, $⑨=0{,}5\cdot 0{,}7=0{,}35$
- Kontrolle: $0{,}355+0{,}145+0{,}35+0{,}15=1$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-fehler data-raum="6" data-titel="Aufgabe 4" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass der Wert an der Stelle ③ nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 5</h3>

Ein Pfad eines zweistufigen Baumdiagramms hat die Pfadendwahrscheinlichkeit $0{,}49$.

a) Gib an, welche Werte die Wahrscheinlichkeit am ersten Ast dieses Pfades annehmen kann. Begründe.

<div class="ab-raum" style="--zeilen:3"></div>

b) Bestimme die Wahrscheinlichkeiten der beiden Äste dieses Pfades für den Fall, dass sie gleich groß sind.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) Alle Werte von $0{,}49$ bis 1: Der zweite Ast ist $\frac{0{,}49}{\text{erster Ast}}$ und darf höchstens 1 sein, also ist der erste Ast mindestens $0{,}49$.

b) Ist $x$ die Wahrscheinlichkeit an beiden Ästen, gilt $x\cdot x=0{,}49$, also $x=0{,}7$: Beide Äste haben die Wahrscheinlichkeit $0{,}7$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,3,5,6,9" data-titel="Abschlusscheck"></div>
</section>
