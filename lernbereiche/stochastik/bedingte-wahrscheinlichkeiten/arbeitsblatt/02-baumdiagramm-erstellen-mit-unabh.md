---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Baumdiagramme bei Unabhängigkeit vervollständigen"
check_id: stochastik__bedingte-wahrscheinlichkeiten__02
gebiet: stochastik
lernbereich: bedingte-wahrscheinlichkeiten
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/arbeitsblatt/02-baumdiagramm-erstellen-mit-unabh.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller fertigt Fahrradrahmen. Jeder Rahmen wird zuerst geschweißt und danach in einer anderen Halle lackiert. 5 % der Schweißnähte sind fehlerhaft. Bei 8 % der Rahmen mit fehlerhafter Schweißnaht ist auch die Lackierung fehlerhaft. Wie die Lackierung gelingt, hängt nicht davon ab, wie die Schweißnaht ausgefallen ist. Wir betrachten die Ereignisse

- $S$: Die Schweißnaht eines Rahmens ist fehlerhaft.
- $L$: Die Lackierung eines Rahmens ist fehlerhaft.

Die Wahrscheinlichkeiten der zweiten Stufe des Baumdiagramms sind **bedingte Wahrscheinlichkeiten**: $P_S(L)$ ist die Wahrscheinlichkeit von $L$ unter der Bedingung $S$. Im Index steht die Bedingung, in der Klammer das Ereignis, nach dessen Wahrscheinlichkeit gefragt ist.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>$P(\overline{S})=0{,}95$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P_S(L)=0{,}08$ ist die Wahrscheinlichkeit, dass ein Rahmen mit fehlerhafter Schweißnaht eine fehlerhafte Lackierung hat.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P_S(\overline{L})=0{,}08$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P(S\cap L)$ ist die Wahrscheinlichkeit, dass ein Rahmen beide Fehler hat.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Weil die Lackierung nicht von der Schweißnaht abhängt, kann kein Rahmen beide Fehler haben.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Was vermutest du: Wie groß ist die Wahrscheinlichkeit, dass ein Rahmen mit einwandfreier Schweißnaht eine fehlerhafte Lackierung hat? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">$0{,}05$</span><span class="ab-kreuz">$0{,}08$</span><span class="ab-kreuz">$0{,}92$</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Richtig: An jedem Knoten summieren sich die Äste zu 1, also $P(\overline{S})=1-0{,}05=0{,}95$.
2. Richtig: Die Bedingung $S$ (fehlerhafte Schweißnaht) steht im Index.
3. Falsch: $P_S(\overline{L})=1-0{,}08=0{,}92$. Beide Äste nach $S$ ergeben zusammen 1.
4. Richtig: Sie steht am Pfadende von $S$ nach $L$, $P(S\cap L)=0{,}05\cdot 0{,}08=0{,}004$.
5. Falsch: Ein Rahmen hat beide Fehler mit der Wahrscheinlichkeit $0{,}004$. Unabhängig heißt nur, dass das eine Ereignis die Wahrscheinlichkeit des anderen nicht verändert.

b) $0{,}08$: Die Lackierung gelingt unabhängig von der Schweißnaht, also ist auch bei einwandfreier Schweißnaht der Anteil fehlerhafter Lackierungen 8 % (siehe die Erklärung nach dieser Aufgabe).
</div>
</section>

<div class="ab-info" markdown="1">
Bei den Fahrradrahmen hängt die Wahrscheinlichkeit von $L$ nicht davon ab, ob $S$ eingetreten ist: $P_S(L)=P_{\overline{S}}(L)=0{,}08$. Wir sagen dann, dass $S$ und $L$ **stochastisch unabhängig** sind. Allgemein: Zwei Ereignisse $A$ und $B$ sind stochastisch unabhängig, falls $P_A(B)=P_{\overline{A}}(B)$. Im Baumdiagramm sind dann die beiden Wahrscheinlichkeitspaare auf der zweiten Stufe gleich:

{% include baumdiagramm.html
    pa="0.05"
    pba="0.08"
    pbna="0.08"
    label_a="S"
    label_b="L"
%}

Unabhängig heißt nicht, dass $S$ und $L$ nicht zusammen auftreten können: Ein Rahmen hat beide Fehler mit der Wahrscheinlichkeit $0{,}004$. Bei unabhängigen Ereignissen reichen oft zwei Angaben, um ein Baumdiagramm vollständig zu bestimmen. Die Kreisziffern zählen die Stellen dabei immer gleich: ① und ② auf der ersten Stufe, ③–⑥ auf der zweiten, ⑦–⑩ an den Pfadenden, jeweils von oben nach unten.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **An jedem Knoten** summieren sich die ausgehenden Wahrscheinlichkeiten zu 1.
- **Pfadmultiplikationsregel:** Erster Ast mal zweiter Ast ergibt das Pfadende. Rückwärts: $\text{fehlender Ast}=\frac{\text{Pfadende}}{\text{bekannter Ast}}$.
- **Pfadadditionsregel:** $P(A)=P(A\cap B)+P(A\cap\overline{B})$, ebenso für $\overline{A}$. Entsprechend ist $P(B)=P(A\cap B)+P(\overline{A}\cap B)$.
- **Unabhängigkeit:** $P_A(B)=P_{\overline{A}}(B)$ und $P_A(\overline{B})=P_{\overline{A}}(\overline{B})$. Ein bekannter Ast der zweiten Stufe liefert so den entsprechenden Ast am anderen Knoten.
- **Kontrolle:** Die vier Pfadenden ergeben zusammen 1.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Ereignisse $A$ und $B$ sind stochastisch unabhängig. Bekannt sind jeweils nur die Werte an den zwei genannten Stellen des Baumdiagramms. Lässt sich das Baumdiagramm damit vollständig bestimmen? Kreuze an.

<div style="display:flex; align-items:center; gap:6mm">
<div style="flex:1 1 55%">
{% include baumdiagramm.html
    pa="0.5"
    pba="0.5"
    pbna="0.5"
    mode="slots"
%}
</div>
<div style="flex:1 1 45%">
<table>
<thead><tr><th>Bekannte Stellen</th><th style="width:16mm; text-align:center">ja</th><th style="width:16mm; text-align:center">nein</th></tr></thead>
<tbody>
<tr><td>① und ③</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>③ und ⑤</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>① und ②</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>⑤ und ⑦</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>② und ⑩</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>④ und ⑥</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>
</div>
</div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
1. Ja: ② $=1-①$, ⑤ $=③$, dann alle Gegenäste und Pfadenden.
2. Nein: Wegen der Unabhängigkeit sagt ⑤ dasselbe wie ③. Die erste Stufe fehlt.
3. Nein: ② folgt aus ①. Über die zweite Stufe ist nichts bekannt.
4. Ja: ③ $=⑤$, dann ① $=\frac{⑦}{③}$.
5. Ja: ① $=1-②$, ⑥ $=\frac{⑩}{②}$, dann ④ $=⑥$.
6. Nein: Wegen der Unabhängigkeit sagt ⑥ dasselbe wie ④. Die erste Stufe fehlt.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Der Hersteller der Fahrradrahmen lässt einen Teil der Rahmen in einem zweiten Werk fertigen. Auch dort wird jeder Rahmen zuerst geschweißt und danach lackiert, und wie die Lackierung gelingt, hängt nicht von der Schweißnaht ab. Wir betrachten die Ereignisse $S$: Die Schweißnaht eines Rahmens ist fehlerhaft, und $L$: Die Lackierung eines Rahmens ist fehlerhaft. Im zweiten Werk sind 4 % der Schweißnähte fehlerhaft. Bei 9,6 % aller Rahmen ist die Schweißnaht einwandfrei und die Lackierung fehlerhaft.

{% include baumdiagramm.html
    pa="0.04"
    pba="0.1"
    pbna="0.1"
    label_a="S"
    label_b="L"
    mode="slots"
    givenSlots="1,9"
%}

a) Vervollständige die Rechnung.

$$
\begin{align*}
② &= 1-\luecke[15mm]=\luecke[15mm]\\
⑤ &= \frac{\luecke[15mm]}{\luecke[15mm]}=\luecke[15mm]\\
⑥ &= 1-\luecke[15mm]=\luecke[15mm]
\end{align*}
$$

Da $S$ und $L$ stochastisch unabhängig sind, gilt $③=\luecke[15mm]$ und $④=\luecke[15mm]$.

$$
\begin{align*}
⑦ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[15mm]\\
⑧ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[15mm]\\
⑩ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[15mm]
\end{align*}
$$

Kontrolle: $⑦+⑧+⑨+⑩=\luecke[15mm]$

b) Gib an, was der Wert an der Stelle ⑧ im Sachzusammenhang bedeutet.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

$$
\begin{align*}
② &= 1-0{,}04=0{,}96\\
⑤ &= \frac{0{,}096}{0{,}96}=0{,}1\\
⑥ &= 1-0{,}1=0{,}9
\end{align*}
$$

Da $S$ und $L$ stochastisch unabhängig sind, gilt $③=⑤=0{,}1$ und $④=⑥=0{,}9$.

$$
\begin{align*}
⑦ &= 0{,}04\cdot 0{,}1=0{,}004\\
⑧ &= 0{,}04\cdot 0{,}9=0{,}036\\
⑩ &= 0{,}96\cdot 0{,}9=0{,}864
\end{align*}
$$

Kontrolle: $0{,}004+0{,}036+0{,}096+0{,}864=1$

b) $P(S\cap\overline{L})=0{,}036$: Bei 3,6 % aller Rahmen des zweiten Werks ist die Schweißnaht fehlerhaft und die Lackierung einwandfrei.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="0" data-raum="5" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="0" markdown="1">
Gegeben: $⑤=0{,}22$ und $⑧=0{,}5148$.

- $⑥=1-0{,}22=0{,}78$
- Unabhängigkeit: $③=⑤=0{,}22$, $④=⑥=0{,}78$
- $①=\frac{0{,}5148}{0{,}78}=0{,}66$, $②=1-0{,}66=0{,}34$
- $⑦=0{,}66\cdot 0{,}22=0{,}1452$, $⑨=0{,}34\cdot 0{,}22=0{,}0748$, $⑩=0{,}34\cdot 0{,}78=0{,}2652$
- Kontrolle: $0{,}1452+0{,}5148+0{,}0748+0{,}2652=1$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="6" data-titel="Aufgabe 5" data-zusatz="Woran hätte man am fertigen Baumdiagramm ohne Rechnung erkennen können, dass es nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Die Ereignisse $A$ und $B$ sind stochastisch unabhängig, im Baumdiagramm mit $A$ und $\overline{A}$ auf der ersten und $B$ und $\overline{B}$ auf der zweiten Stufe gilt also $P_A(B)=P_{\overline{A}}(B)=p$.

a) Zeige mit der Pfadadditionsregel: $P(B)=p$.

<div class="ab-raum" style="--zeilen:3"></div>

b) Bekannt sind nur $P(A\cap B)=0{,}15$ und $P(\overline{A}\cap B)=0{,}1$. Vervollständige das Baumdiagramm.

{% include baumdiagramm.html
    pa="0.6"
    pba="0.25"
    pbna="0.25"
    mode="slots"
    givenSlots="7,9"
%}

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a)

$$
\begin{aligned}
P(B)&=P(A\cap B)+P(\overline{A}\cap B)=P(A)\cdot p+P(\overline{A})\cdot p\\
&=\left(P(A)+P(\overline{A})\right)\cdot p=1\cdot p=p
\end{aligned}
$$

b) Mit a): $③=⑤=P(B)=0{,}15+0{,}1=0{,}25$, also $④=⑥=0{,}75$.

- $①=\frac{0{,}15}{0{,}25}=0{,}6$, $②=1-0{,}6=0{,}4$
- $⑧=0{,}6\cdot 0{,}75=0{,}45$, $⑩=0{,}4\cdot 0{,}75=0{,}3$
- Kontrolle: $0{,}15+0{,}45+0{,}1+0{,}3=1$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,5,6,7" data-titel="Abschlusscheck"></div>
</section>
