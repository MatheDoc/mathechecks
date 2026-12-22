---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Vier-Felder-Tafeln vervollständigen"
check_id: stochastik__bedingte-wahrscheinlichkeiten__04
gebiet: stochastik
lernbereich: bedingte-wahrscheinlichkeiten
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/arbeitsblatt/04-vierfelder-erstellen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller prüft jeden Fahrradrahmen mit einem Ultraschallgerät auf Haarrisse. 4 % der Rahmen haben einen Haarriss. Bei einem Rahmen mit Haarriss schlägt das Gerät mit einer Wahrscheinlichkeit von 95 % Alarm, bei einem intakten Rahmen mit 5 % (Fehlalarm). Wir betrachten die Ereignisse

- $D$: Ein Rahmen hat einen Haarriss (ist defekt).
- $G$: Das Gerät schlägt Alarm.

{% include baumdiagramm.html
    pa="0.04"
    pba="0.95"
    pbna="0.05"
    label_a="D"
    label_b="G"
%}

An den Pfadenden stehen die Wahrscheinlichkeiten dafür, dass beide Ereignisse des Pfads zusammen eintreten, ganz oben zum Beispiel $P(D\cap G)=0{,}038$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Die Wahrscheinlichkeit, dass ein Rahmen intakt ist und das Gerät trotzdem Alarm schlägt, beträgt $0{,}048$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>95 % aller Rahmen haben einen Haarriss und lösen Alarm aus.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die vier Werte an den Pfadenden ergeben zusammen 1.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$D$ und $G$ sind stochastisch unabhängig.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Mit welcher Rechnung erhält man die Wahrscheinlichkeit $P(G)$, dass das Gerät bei einem Rahmen Alarm schlägt? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">$0{,}038+0{,}002$</span><span class="ab-kreuz">$0{,}038+0{,}048$</span><span class="ab-kreuz">$0{,}95+0{,}05$</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Richtig: Das ist das Pfadende von $\overline{D}$ nach $G$, also $P(\overline{D}\cap G)=0{,}048$.
2. Falsch: $0{,}95$ ist $P_D(G)$ und bezieht sich nur auf die Rahmen mit Haarriss. Auf alle Rahmen bezogen ist es $P(D\cap G)=0{,}038$.
3. Richtig: $0{,}038+0{,}002+0{,}048+0{,}912=1$.
4. Falsch: Die Wahrscheinlichkeit für einen Alarm hängt davon ab, ob ein Haarriss vorliegt ($0{,}95\neq 0{,}05$).

b) $0{,}038+0{,}048=0{,}086$: Zum Ereignis $G$ gehören die beiden Pfadenden mit $G$. Die Summe $0{,}038+0{,}002=0{,}04$ ist $P(D)$.
</div>
</section>

<div class="ab-info" markdown="1">
Zwei Ereignisse $A$ und $B$ lassen sich statt im Baumdiagramm auch in einer **Vier-Felder-Tafel** darstellen. Im Inneren stehen die vier „und“-Wahrscheinlichkeiten, also die Pfadenden des Baumdiagramms. Am Rand stehen die Wahrscheinlichkeiten der einzelnen Ereignisse. Das Summenzeichen $\Sigma$ bedeutet: Jeder Randwert ist die Summe der beiden inneren Werte in seiner Zeile oder Spalte.

|                | $A$ | $\overline{A}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $B$ | ① $P(A\cap B)$ | ③ $P(\overline{A}\cap B)$ | ⑦ $P(B)$ |
| $\overline{B}$ | ② $P(A\cap\overline{B})$ | ④ $P(\overline{A}\cap\overline{B})$ | ⑧ $P(\overline{B})$ |
| $\Sigma$ | ⑤ $P(A)$ | ⑥ $P(\overline{A})$ | $1$ |
{: .vft-table}


Die Kreisziffern zählen die Felder immer gleich: ①–④ innen, ⑤ und ⑥ am unteren Rand, ⑦ und ⑧ am rechten Rand.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Jeder Rahmen wird geschweißt und danach in einer anderen Halle lackiert. Die Lackierung gelingt unabhängig von der Schweißnaht. Wir betrachten die Ereignisse $S$: Die Schweißnaht eines Rahmens ist fehlerhaft, und $L$: Die Lackierung eines Rahmens ist fehlerhaft.

a) Übertrage die Pfadenden des Baumdiagramms in die Vier-Felder-Tafel und berechne die Randwerte.

<div style="display:flex; align-items:center; gap:6mm">
<div style="flex:1 1 50%; min-width:0">
{% include baumdiagramm.html
    pa="0.05"
    pba="0.08"
    pbna="0.08"
    label_a="S"
    label_b="L"
%}
</div>
<div style="flex:1 1 50%; min-width:0">
<table class="ab-ausfuelltabelle vft-table">
<thead><tr><th></th><th>$S$</th><th>$\overline{S}$</th><th>$\Sigma$</th></tr></thead>
<tbody>
<tr><td>$L$</td><td></td><td></td><td></td></tr>
<tr><td>$\overline{L}$</td><td></td><td></td><td></td></tr>
<tr><td>$\Sigma$</td><td></td><td></td><td>$1$</td></tr>
</tbody>
</table>
</div>
</div>

b) Berechne die Produkte der Randwerte und vergleiche mit den inneren Feldern der Tafel. Was fällt dir auf?

$P(S)\cdot P(L)=$ $\luecke[50mm]$ und $P(\overline{S})\cdot P(\overline{L})=$ $\luecke[50mm]$

<div class="ab-raum" style="--zeilen:2"></div>

c) Für die Ultraschallprüfung ($D$: Ein Rahmen hat einen Haarriss, $G$: Das Gerät schlägt Alarm) gilt $P(D)=0{,}04$, $P(G)=0{,}086$ und $P(D\cap G)=0{,}038$. Untersuche, ob deine Beobachtung auch hier zutrifft.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

|                | $S$ | $\overline{S}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $L$ | $0{,}004$ | $0{,}076$ | $0{,}08$ |
| $\overline{L}$ | $0{,}046$ | $0{,}874$ | $0{,}92$ |
| $\Sigma$ | $0{,}05$ | $0{,}95$ | $1$ |
{: .vft-table}


b) $P(S)\cdot P(L)=0{,}05\cdot 0{,}08=0{,}004$ und $P(\overline{S})\cdot P(\overline{L})=0{,}95\cdot 0{,}92=0{,}874$. Die Produkte stimmen mit den inneren Feldern $P(S\cap L)$ und $P(\overline{S}\cap\overline{L})$ überein.

c) Nein: $P(D)\cdot P(G)=0{,}04\cdot 0{,}086=0{,}00344\neq 0{,}038$. $D$ und $G$ sind stochastisch abhängig, $S$ und $L$ dagegen unabhängig.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Einstieg:** Suche eine Zeile oder Spalte, in der nur noch ein Wert fehlt.
- **Randwert gesucht:** innere Werte addieren oder den anderen Randwert von 1 abziehen, z. B. $P(\overline{A})=1-P(A)$.
- **Inneres Feld gesucht:** Randwert minus bekanntes inneres Feld, z. B. $P(A\cap\overline{B})=P(A)-P(A\cap B)$.
- **Nur bei stochastischer Unabhängigkeit** ist die Tafel **multiplikativ:** Jedes innere Feld ist das Produkt seiner beiden Randwerte, z. B. $P(A\cap B)=P(A)\cdot P(B)$. Rückwärts: $P(B)=\frac{P(A\cap B)}{P(A)}$.
- **Kontrolle:** Jede Zeile und jede Spalte muss aufgehen, auch die, mit der du nicht gerechnet hast.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Von einer Vier-Felder-Tafel sind nur die Werte in den genannten Feldern bekannt, alle sind größer als 0. Lässt sich die Tafel damit vollständig bestimmen? Kreuze an.

<div style="display:flex; align-items:center; gap:6mm">
<div style="flex:1 1 38%">
<table class="vft-table">
<thead><tr><th></th><th>$A$</th><th>$\overline{A}$</th><th>$\Sigma$</th></tr></thead>
<tbody>
<tr><td>$B$</td><td>①</td><td>③</td><td>⑦</td></tr>
<tr><td>$\overline{B}$</td><td>②</td><td>④</td><td>⑧</td></tr>
<tr><td>$\Sigma$</td><td>⑤</td><td>⑥</td><td>$1$</td></tr>
</tbody>
</table>
</div>
<div style="flex:1 1 62%">
<table>
<thead><tr><th>Bekannte Felder</th><th style="width:16mm; text-align:center">ja, immer</th><th style="width:28mm; text-align:center">nur bei Unabhängigkeit</th><th style="width:16mm; text-align:center">nein</th></tr></thead>
<tbody>
<tr><td>①, ⑤ und ⑦</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>⑤ und ⑦</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>⑤ und ⑥</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>①, ② und ③</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>①, ② und ⑤</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>①, ④ und ⑧</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>
</div>
</div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
1. Ja, immer: ② $=⑤-①$, ③ $=⑦-①$, dann die übrigen Felder.
2. Nur bei Unabhängigkeit: ① $=⑤\cdot⑦$. Ohne Unabhängigkeit ist über das Innere nichts bekannt.
3. Nein: ⑥ folgt aus ⑤. Über $B$ ist nichts bekannt.
4. Ja, immer: ⑤ $=①+②$, ⑦ $=①+③$, dann die übrigen Felder.
5. Nur bei Unabhängigkeit: ⑤ folgt aus ① und ②, die drei Werte enthalten also nur zwei Informationen. Bei Unabhängigkeit ist ⑦ $=\frac{①}{⑤}$.
6. Ja, immer: ② $=⑧-④$, ⑤ $=①+②$, dann die übrigen Felder.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Der Hersteller der Fahrradrahmen lässt einen Teil der Rahmen in einem zweiten Werk fertigen. Dort wird ein anderes Prüfgerät eingesetzt ($D$: Ein Rahmen hat einen Haarriss, $G$: Das Gerät schlägt Alarm). Vervollständige die Rechnung und trage die Werte in die Tafel ein.

<div style="display:flex; align-items:center; gap:6mm">
<div style="flex:1 1 44%; min-width:0">
<table class="ab-ausfuelltabelle vft-table">
<thead><tr><th></th><th>$D$</th><th>$\overline{D}$</th><th>$\Sigma$</th></tr></thead>
<tbody>
<tr><td>$G$</td><td>①</td><td>③</td><td>$0{,}066$</td></tr>
<tr><td>$\overline{G}$</td><td>$0{,}003$</td><td>④</td><td>⑧</td></tr>
<tr><td>$\Sigma$</td><td>⑤</td><td>$0{,}97$</td><td>$1$</td></tr>
</tbody>
</table>
</div>
<div style="flex:1 1 56%; min-width:0">
\(\displaystyle\begin{aligned} ⑤ &= 1-\luecke[20mm]=\luecke[20mm]\\ ① &= \luecke[20mm]-\luecke[20mm]=\luecke[20mm]\\ ③ &= \luecke[20mm]-\luecke[20mm]=\luecke[20mm]\\ ⑧ &= 1-\luecke[20mm]=\luecke[20mm]\\ ④ &= \luecke[20mm]-\luecke[20mm]=\luecke[20mm] \end{aligned}\)
</div>
</div>

Kontrolle mit der $\overline{D}$-Spalte: $③+④=\luecke[20mm]+\luecke[20mm]=\luecke[20mm]$

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">

$$
\begin{align*}
⑤ &= 1-0{,}97=0{,}03\\
① &= 0{,}03-0{,}003=0{,}027\\
③ &= 0{,}066-0{,}027=0{,}039\\
⑧ &= 1-0{,}066=0{,}934\\
④ &= 0{,}934-0{,}003=0{,}931
\end{align*}
$$

Kontrolle: $0{,}039+0{,}931=0{,}97$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Auch im zweiten Werk des Herstellers sind die Ereignisse $S$: Die Schweißnaht eines Rahmens ist fehlerhaft, und $L$: Die Lackierung eines Rahmens ist fehlerhaft, stochastisch unabhängig, also gilt $①=⑤\cdot⑦$. Vervollständige die Rechnung und trage die Werte in die Tafel ein.

<div style="display:flex; align-items:center; gap:6mm">
<div style="flex:1 1 44%; min-width:0">
<table class="ab-ausfuelltabelle vft-table">
<thead><tr><th></th><th>$S$</th><th>$\overline{S}$</th><th>$\Sigma$</th></tr></thead>
<tbody>
<tr><td>$L$</td><td>$0{,}003$</td><td>③</td><td>⑦</td></tr>
<tr><td>$\overline{L}$</td><td>②</td><td>④</td><td>⑧</td></tr>
<tr><td>$\Sigma$</td><td>$0{,}04$</td><td>⑥</td><td>$1$</td></tr>
</tbody>
</table>
</div>
<div style="flex:1 1 56%; min-width:0">
\(\displaystyle\begin{aligned} ⑦ &= \frac{\luecke[20mm]}{\luecke[20mm]}=\luecke[20mm]\\ ② &= \luecke[20mm]-\luecke[20mm]=\luecke[20mm]\\ ③ &= \luecke[20mm]-\luecke[20mm]=\luecke[20mm]\\ ⑥ &= 1-\luecke[20mm]=\luecke[20mm]\\ ⑧ &= 1-\luecke[20mm]=\luecke[20mm]\\ ④ &= \luecke[20mm]-\luecke[20mm]=\luecke[20mm] \end{aligned}\)
</div>
</div>

Kontrolle mit einem Produkt: $⑥\cdot⑧=\luecke[20mm]\cdot \luecke[20mm]=\luecke[20mm]$

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">

$$
\begin{align*}
⑦ &= \frac{0{,}003}{0{,}04}=0{,}075\\
② &= 0{,}04-0{,}003=0{,}037\\
③ &= 0{,}075-0{,}003=0{,}072\\
⑥ &= 1-0{,}04=0{,}96\\
⑧ &= 1-0{,}075=0{,}925\\
④ &= 0{,}96-0{,}072=0{,}888
\end{align*}
$$

Kontrolle: $0{,}96\cdot 0{,}925=0{,}888$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="6" data-raum="5" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
Gegeben: $②=0{,}0546$, $③=0{,}4144$ und $④=0{,}3256$.

- $⑥=0{,}4144+0{,}3256=0{,}74$, $⑤=1-0{,}74=0{,}26$
- $①=0{,}26-0{,}0546=0{,}2054$
- $⑧=0{,}0546+0{,}3256=0{,}3802$, $⑦=1-0{,}3802=0{,}6198$
- Kontrolle mit der $B$-Zeile: $0{,}2054+0{,}4144=0{,}6198$

|                | $A$ | $\overline{A}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $B$ | $0{,}2054$ | $0{,}4144$ | $0{,}6198$ |
| $\overline{B}$ | $0{,}0546$ | $0{,}3256$ | $0{,}3802$ |
| $\Sigma$ | $0{,}26$ | $0{,}74$ | $1$ |
{: .vft-table}

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

Die Ereignisse $A$ und $B$ sind stochastisch unabhängig mit $P(A)=0{,}45$ und $P(\overline{B})=0{,}8$. Vervollständige die Vier-Felder-Tafel.

<div style="display:flex; align-items:center; gap:6mm">
<div style="flex:1 1 42%; min-width:0">
<table class="ab-ausfuelltabelle vft-table">
<thead><tr><th></th><th>$A$</th><th>$\overline{A}$</th><th>$\Sigma$</th></tr></thead>
<tbody>
<tr><td>$B$</td><td></td><td></td><td></td></tr>
<tr><td>$\overline{B}$</td><td></td><td></td><td>$0{,}8$</td></tr>
<tr><td>$\Sigma$</td><td>$0{,}45$</td><td></td><td>$1$</td></tr>
</tbody>
</table>
</div>
<div style="flex:1 1 58%; min-width:0">
<div class="ab-raum" style="--zeilen:6"></div>
</div>
</div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
- $⑥=1-0{,}45=0{,}55$, $⑦=1-0{,}8=0{,}2$
- Unabhängigkeit: $②=0{,}45\cdot 0{,}8=0{,}36$
- $①=0{,}45-0{,}36=0{,}09$, $③=0{,}2-0{,}09=0{,}11$, $④=0{,}8-0{,}36=0{,}44$
- Kontrolle: $⑥\cdot⑦=0{,}55\cdot 0{,}2=0{,}11$

|                | $A$ | $\overline{A}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $B$ | $0{,}09$ | $0{,}11$ | $0{,}2$ |
| $\overline{B}$ | $0{,}36$ | $0{,}44$ | $0{,}8$ |
| $\Sigma$ | $0{,}45$ | $0{,}55$ | $1$ |
{: .vft-table}

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 8</h3>

<div data-ab-training="9" data-raum="7" data-titel="Aufgabe 8">
<div class="ab-training-loesung" data-aufgabe="9" markdown="1">
Gegeben: $③=0{,}234$ und $④=0{,}366$.

- $⑥=0{,}234+0{,}366=0{,}6$, $⑤=1-0{,}6=0{,}4$
- Unabhängigkeit: $③=⑥\cdot⑦$, also $⑦=\frac{0{,}234}{0{,}6}=0{,}39$
- $⑧=1-0{,}39=0{,}61$
- $①=0{,}39-0{,}234=0{,}156$, $②=0{,}61-0{,}366=0{,}244$
- Kontrolle: $⑤\cdot⑦=0{,}4\cdot 0{,}39=0{,}156$

|                | $A$ | $\overline{A}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $B$ | $0{,}156$ | $0{,}234$ | $0{,}39$ |
| $\overline{B}$ | $0{,}244$ | $0{,}366$ | $0{,}61$ |
| $\Sigma$ | $0{,}4$ | $0{,}6$ | $1$ |
{: .vft-table}

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 9</h3>

<div data-ab-fehler data-raum="3,5,2" data-titel="Aufgabe 9" data-zusatz="Woran hätte man an der fertigen Tafel erkennen können, dass sie nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 10</h3>

Die Ereignisse $A$ und $B$ sind stochastisch unabhängig, es gilt also $P(A\cap B)=P(A)\cdot P(B)$.

a) Zeige, dass dann auch $P(A\cap\overline{B})=P(A)\cdot P(\overline{B})$ gilt.

<div class="ab-raum" style="--zeilen:4"></div>

b) $A$ und $B$ haben außerdem dieselbe Wahrscheinlichkeit, und es gilt $P(\overline{A}\cap\overline{B})=0{,}49$. Bestimme die vollständige Vier-Felder-Tafel.

<div style="display:flex; align-items:center; gap:6mm">
<div style="flex:1 1 42%; min-width:0">
<table class="ab-ausfuelltabelle vft-table">
<thead><tr><th></th><th>$A$</th><th>$\overline{A}$</th><th>$\Sigma$</th></tr></thead>
<tbody>
<tr><td>$B$</td><td></td><td></td><td></td></tr>
<tr><td>$\overline{B}$</td><td></td><td>$0{,}49$</td><td></td></tr>
<tr><td>$\Sigma$</td><td></td><td></td><td>$1$</td></tr>
</tbody>
</table>
</div>
<div style="flex:1 1 58%; min-width:0">
<div class="ab-raum" style="--zeilen:5"></div>
</div>
</div>

<div class="ab-loesung" data-titel="Aufgabe 10" markdown="1">
a) In der $A$-Spalte gilt

$$
\begin{aligned}
P(A\cap\overline{B})&=P(A)-P(A\cap B)=P(A)-P(A)\cdot P(B)\\
&=P(A)\cdot\left(1-P(B)\right)=P(A)\cdot P(\overline{B})
\end{aligned}
$$

b) Wegen $P(A)=P(B)$ ist auch $P(\overline{A})=P(\overline{B})$. Aus der Unabhängigkeit folgt $P(\overline{A})\cdot P(\overline{B})=P(\overline{A})^2=0{,}49$, also $P(\overline{A})=P(\overline{B})=\sqrt{0{,}49}=0{,}7$ und $P(A)=P(B)=0{,}3$.

- $P(A\cap B)=0{,}3\cdot 0{,}3=0{,}09$
- $P(A\cap\overline{B})=P(\overline{A}\cap B)=0{,}3-0{,}09=0{,}21$
- Kontrolle: $0{,}21+0{,}49=0{,}7$

|                | $A$ | $\overline{A}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $B$ | $0{,}09$ | $0{,}21$ | $0{,}3$ |
| $\overline{B}$ | $0{,}21$ | $0{,}49$ | $0{,}7$ |
| $\Sigma$ | $0{,}3$ | $0{,}7$ | $1$ |
{: .vft-table}


</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="3,5,4,7,8" data-titel="Abschlusscheck"></div>
</section>
