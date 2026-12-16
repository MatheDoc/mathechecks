---
layout: arbeitsblatt
title: "Baumdiagramme interpretieren (mit bedingten Wahrscheinlichkeiten)"
check_id: stochastik__bedingte-wahrscheinlichkeiten__03
gebiet: stochastik
lernbereich: bedingte-wahrscheinlichkeiten
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/arbeitsblatt/03-baumdiagramm-folgern-mit-unabh.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller prüft jeden Fahrradrahmen mit einem Ultraschallgerät auf Haarrisse. 4 % der Rahmen haben einen Haarriss. Bei einem Rahmen mit Haarriss schlägt das Gerät mit einer Wahrscheinlichkeit von 95 % Alarm, bei einem intakten Rahmen mit 5 % (Fehlalarm). Wir betrachten die Ereignisse

- $D$: Ein Rahmen hat einen Haarriss (ist defekt).
- $G$: Das Gerät schlägt Alarm.

Die Wahrscheinlichkeiten der zweiten Stufe des Baumdiagramms sind **bedingte Wahrscheinlichkeiten**: $P_D(G)$ ist die Wahrscheinlichkeit von $G$ unter der Bedingung $D$. Im Index steht die Bedingung, in der Klammer das Ereignis, nach dessen Wahrscheinlichkeit gefragt ist.

{% include baumdiagramm.html
    pa="0.04"
    pba="0.95"
    pbna="0.05"
    label_a="D"
    label_b="G"
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>$P_{\overline{D}}(G)=0{,}05$ ist die Wahrscheinlichkeit, dass das Gerät bei einem intakten Rahmen Alarm schlägt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P_D(G)=0{,}95$ bedeutet: Von den Rahmen, bei denen das Gerät Alarm schlägt, haben 95 % einen Haarriss.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Wahrscheinlichkeit, dass das Gerät Alarm schlägt, beträgt $0{,}038+0{,}048=0{,}086$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Das Gerät schlägt bei einem Rahmen Alarm. Was vermutest du: Mit welcher Wahrscheinlichkeit hat dieser Rahmen einen Haarriss? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">mehr als 90 %</span><span class="ab-kreuz">zwischen 30 % und 60 %</span><span class="ab-kreuz">weniger als 10 %</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Richtig: Die Bedingung $\overline{D}$ (intakter Rahmen) steht im Index.
2. Falsch: $P_D(G)=0{,}95$ bezieht sich auf die Rahmen **mit Haarriss**: Bei 95 % von ihnen schlägt das Gerät Alarm. Die Aussage beschreibt $P_G(D)$, Bedingung und Ereignis sind vertauscht.
3. Richtig: $P(G)$ ist die Summe der beiden Pfadenden mit $G$ (Haarriss und Alarm, intakt und Alarm).

b) Zwischen 30 % und 60 %: $P_G(D)=\frac{P(D\cap G)}{P(G)}=\frac{0{,}038}{0{,}086}\approx 0{,}4419$, also etwa 44 %. Es gibt viel mehr intakte als defekte Rahmen, deshalb fallen die Fehlalarme stark ins Gewicht.
</div>
</section>

<div class="ab-info" markdown="1">
Schlägt das Gerät Alarm, interessiert $P_G(D)$: die Wahrscheinlichkeit für einen Haarriss **unter der Bedingung Alarm**. Sie steht nicht im Baumdiagramm, denn auf der zweiten Stufe stehen nur Wahrscheinlichkeiten mit der Bedingung $D$ oder $\overline{D}$. Man berechnet sie als Anteil, Teil durch Ganzes:

$$
P_G(D)=\frac{P(D\cap G)}{P(G)}
$$

Das Ganze sind hier nur die Rahmen mit Alarm, also $P(G)$, die Summe der beiden Pfadenden mit $G$. Der Teil davon sind die Rahmen mit Haarriss und Alarm, also das Pfadende $P(D\cap G)$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

Für ein Baumdiagramm mit $A$ und $\overline{A}$ auf der ersten und $B$ und $\overline{B}$ auf der zweiten Stufe gilt:

- $P(A)$: Ast der ersten Stufe.
- $P_A(B)$, $P_{\overline{A}}(B)$ usw. (Bedingung $A$ oder $\overline{A}$): Ast der zweiten Stufe.
- $P(A\cap B)$: Pfadende (Produkt der Äste entlang des Pfads).
- $P(B)$: Summe der beiden Pfadenden mit $B$. $P(A\cup B)$: Summe der drei Pfadenden mit $A$ oder $B$.
- $P_B(A)$, $P_{\overline{B}}(A)$ usw. (Bedingung $B$ oder $\overline{B}$): **nicht ablesbar**, sondern $P_B(A)=\frac{P(A\cap B)}{P(B)}$.
- **Unabhängigkeit prüfen:** Äste der zweiten Stufe vergleichen. Bei $P_A(B)=P_{\overline{A}}(B)$ sind $A$ und $B$ stochastisch unabhängig, sonst abhängig.
- $P(A\cup\overline{A})=1$ (tritt immer ein), $P(A\cap\overline{A})=0$ (tritt nie ein).
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Der Hersteller prüft die Fahrradrahmen mit dem Ultraschallgerät auf Haarrisse. Wir betrachten die Ereignisse $D$: Ein Rahmen hat einen Haarriss, und $G$: Das Gerät schlägt Alarm.

{% include baumdiagramm.html
    pa="0.04"
    pba="0.95"
    pbna="0.05"
    label_a="D"
    label_b="G"
%}

Gib zu jeder Beschreibung die Wahrscheinlichkeit in Symbolen an und bestimme ihren Wert (gerundet auf vier Nachkommastellen). Die erste Zeile ist ausgefüllt.

| Beschreibung | Symbol | Wert |
|---|---|---|
| Ein Rahmen hat einen Haarriss, und das Gerät schlägt Alarm. | $P(D\cap G)$ | $0{,}038$ |
| Das Gerät schlägt bei einem intakten Rahmen keinen Alarm. | | |
| Ein Rahmen hat einen Haarriss, und das Gerät schlägt keinen Alarm. | | |
| Das Gerät schlägt keinen Alarm. | | |
| Ein Rahmen hat einen Haarriss, oder das Gerät schlägt Alarm. | | |
| Ein Rahmen, bei dem das Gerät keinen Alarm schlägt, hat einen Haarriss. | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Beschreibung | Symbol | Wert |
|---|---|---|
| intakt, kein Alarm | $P_{\overline{D}}(\overline{G})$ | $0{,}95$ (Ast der zweiten Stufe) |
| Haarriss und kein Alarm | $P(D\cap\overline{G})$ | $0{,}04\cdot 0{,}05=0{,}002$ |
| kein Alarm | $P(\overline{G})$ | $0{,}002+0{,}912=0{,}914$ |
| Haarriss oder Alarm | $P(D\cup G)$ | $0{,}038+0{,}002+0{,}048=0{,}088$ |
| Haarriss unter der Bedingung kein Alarm | $P_{\overline{G}}(D)$ | $\frac{0{,}002}{0{,}914}\approx 0{,}0022$ |

Ohne Alarm hat ein Rahmen nur mit einer Wahrscheinlichkeit von etwa 0,22 % einen Haarriss.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

In einem Fitnessstudio haben 60 % der Mitglieder einen Jahresvertrag. Von ihnen trainieren 50 % mindestens zweimal pro Woche, von den übrigen Mitgliedern 25 %. Wir betrachten die Ereignisse

- $A$: Ein Mitglied hat einen Jahresvertrag.
- $B$: Ein Mitglied trainiert mindestens zweimal pro Woche.

{% include baumdiagramm.html
    pa="0.6"
    pba="0.5"
    pbna="0.25"
%}

Vervollständige die Lösung.

a) Bestimme die Wahrscheinlichkeit, dass ein Mitglied, das mindestens zweimal pro Woche trainiert, einen Jahresvertrag hat.

$$
\luecke[20mm]=\frac{P(A\cap B)}{P(B)}=\frac{\luecke[15mm]}{\luecke[15mm]+\luecke[15mm]}=\luecke[15mm]
$$

b) Bestimme $P_{\overline{B}}(\overline{A})$ und deute den Wert im Sachzusammenhang.

$$
P_{\overline{B}}(\overline{A})=\frac{P(\luecke[30mm])}{P(\overline{B})}=\frac{\luecke[15mm]}{\luecke[25mm]}=\luecke[15mm]
$$

<div class="ab-raum" style="--zeilen:2"></div>

c) Prüfe, ob $A$ und $B$ stochastisch unabhängig sind.

$P_A(B)=\luecke[15mm]$ und $P_{\overline{A}}(B)=\luecke[15mm]$, also sind $A$ und $B$ stochastisch <span class="ab-luecke"></span>.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{0{,}3}{0{,}3+0{,}1}=0{,}75$

b) $P_{\overline{B}}(\overline{A})=\frac{P(\overline{A}\cap\overline{B})}{P(\overline{B})}=\frac{0{,}3}{0{,}6}=0{,}5$ mit $P(\overline{B})=0{,}3+0{,}3=0{,}6$. Ein Mitglied, das weniger als zweimal pro Woche trainiert, hat mit einer Wahrscheinlichkeit von 50 % keinen Jahresvertrag.

c) $P_A(B)=0{,}5$ und $P_{\overline{A}}(B)=0{,}25$, also sind $A$ und $B$ stochastisch abhängig.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="6" data-raum="1,1,1,1,1,2,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
Pfadenden: $P(A\cap B)=0{,}7\cdot 0{,}82=0{,}574$, $P(A\cap\overline{B})=0{,}7\cdot 0{,}18=0{,}126$, $P(\overline{A}\cap B)=0{,}3\cdot 0{,}77=0{,}231$, $P(\overline{A}\cap\overline{B})=0{,}3\cdot 0{,}23=0{,}069$.

a) $P(\overline{A})=1-0{,}7=0{,}3$ (Ast der ersten Stufe)

b) $P(A\cap\overline{B})=0{,}126$ (Pfadende)

c) $P(A\cup B)=0{,}574+0{,}126+0{,}231=0{,}931$

d) $P(A\cap\overline{A})=0$ (tritt nie ein)

e) $P_A(\overline{B})=0{,}18$ (Ast der zweiten Stufe)

f) $P_{\overline{B}}(A)=\frac{P(A\cap\overline{B})}{P(\overline{B})}=\frac{0{,}126}{0{,}126+0{,}069}=\frac{0{,}126}{0{,}195}\approx 0{,}6462$

g) Falsch: $P_A(B)=0{,}82\neq 0{,}77=P_{\overline{A}}(B)$, die Ereignisse sind stochastisch abhängig. Das Material beeinflusst also die Art des Griffes.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="4" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Ergebnis in b) nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Ein Spamfilter prüft eingehende E-Mails. 20 % der E-Mails sind Spam. Der Filter markiert 90 % der Spam-Mails als Spam, aber auch 5 % der übrigen E-Mails. Wir betrachten die Ereignisse

- $S$: Eine E-Mail ist Spam.
- $M$: Der Filter markiert eine E-Mail als Spam.

Stelle das Baumdiagramm mit $M$ und $\overline{M}$ auf der ersten und $S$ und $\overline{S}$ auf der zweiten Stufe auf (inverses Baumdiagramm). Beurteile damit, wie verlässlich eine Markierung des Filters ist und wie verlässlich das Fehlen einer Markierung ist.

<div class="ab-raum" style="--zeilen:7"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Aus dem Baum mit $S$ auf der ersten Stufe: $P(S\cap M)=0{,}2\cdot 0{,}9=0{,}18$, $P(S\cap\overline{M})=0{,}2\cdot 0{,}1=0{,}02$, $P(\overline{S}\cap M)=0{,}8\cdot 0{,}05=0{,}04$, $P(\overline{S}\cap\overline{M})=0{,}8\cdot 0{,}95=0{,}76$.

Erste Stufe des inversen Baums: $P(M)=0{,}18+0{,}04=0{,}22$, $P(\overline{M})=0{,}78$. Die Pfadenden bleiben dieselben, die zweite Stufe folgt mit der Formel:

$$
\begin{align*}
P_M(S)&=\frac{0{,}18}{0{,}22}\approx 0{,}8182, & P_M(\overline{S})&=\frac{0{,}04}{0{,}22}\approx 0{,}1818,\\
P_{\overline{M}}(S)&=\frac{0{,}02}{0{,}78}\approx 0{,}0256, & P_{\overline{M}}(\overline{S})&=\frac{0{,}76}{0{,}78}\approx 0{,}9744.
\end{align*}
$$

{% include baumdiagramm.html
    pa="0.22"
    pba="0.8182"
    pbna="0.0256"
    label_a="M"
    label_b="S"
%}

Eine markierte E-Mail ist nur mit etwa 81,82 % Spam; knapp jede fünfte Markierung trifft eine erwünschte E-Mail. Eine nicht markierte E-Mail ist dagegen mit etwa 97,44 % kein Spam. Das Fehlen einer Markierung ist also verlässlicher als eine Markierung.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,5,6,8" data-titel="Abschlusscheck"></div>
</section>
