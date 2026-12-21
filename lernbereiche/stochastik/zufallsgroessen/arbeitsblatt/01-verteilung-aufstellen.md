---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Wahrscheinlichkeitsverteilung aus einem Baumdiagramm aufstellen"
check_id: stochastik__zufallsgroessen__01
gebiet: stochastik
lernbereich: zufallsgroessen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/zufallsgroessen/arbeitsblatt/01-verteilung-aufstellen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Abiturstufe plant für das Schulfest ein Glücksrad. Ein Spiel kostet 2&nbsp;€ Einsatz. Mit der Wahrscheinlichkeit $0{,}5$ landet der Zeiger auf einer Niete, mit $0{,}3$ auf einem Feld, das 2&nbsp;€ auszahlt, und mit $0{,}2$ auf einem Feld, das 5&nbsp;€ auszahlt. Die Wahrscheinlichkeiten geben an, welcher Anteil der Spiele auf lange Sicht auf dem jeweiligen Feld endet. Wer spielt, möchte wissen, wie viel er bei einem Spiel gewinnt oder verliert; die Abiturstufe möchte wissen, was für ihre Kasse übrig bleibt. Diese erste Fassung des Spiels heißt Variante A.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Landet der Zeiger auf dem 2-€-Feld, hat man weder gewonnen noch verloren.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei einer Niete verliert man 2&nbsp;€.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Landet der Zeiger auf dem 5-€-Feld, gewinnt man 5&nbsp;€.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Mit der Wahrscheinlichkeit $0{,}5$ verliert man bei einem Spiel Geld.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Mit der Wahrscheinlichkeit $0{,}5$ bekommt man mehr ausgezahlt, als man eingesetzt hat.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Landet der Zeiger auf dem 5-€-Feld, macht die Abiturstufe bei diesem Spiel 3&nbsp;€ Verlust.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Ausgezahlt werden 2&nbsp;€, eingesetzt wurden 2&nbsp;€, der Gewinn ist $2-2=0$.
2. Richtig: Der Gewinn ist $0-2=-2$.
3. Falsch: Vom ausgezahlten Betrag geht der Einsatz ab, der Gewinn ist $5-2=3$, also 3&nbsp;€.
4. Richtig: Geld verliert man nur bei einer Niete, und die hat die Wahrscheinlichkeit $0{,}5$.
5. Falsch: Mehr als den Einsatz bekommt man nur auf dem 5-€-Feld, also mit der Wahrscheinlichkeit $0{,}2$.
6. Richtig: Die Abiturstufe nimmt 2&nbsp;€ ein und zahlt 5&nbsp;€ aus, $2-5=-3$. Was die spielende Person gewinnt, verliert die Abiturstufe.
</div>
</section>

<div class="ab-info" markdown="1">
Wer spielt, interessiert sich weniger dafür, auf welchem Feld der Zeiger landet, als dafür, wie viel er gewinnt. Eine **Zufallsgröße** $X$ ordnet jedem Ergebnis eines Zufallsexperiments eine reelle Zahl zu, hier den **Gewinn** in €, also Auszahlung minus Einsatz. Die möglichen Werte $x_1, x_2, \ldots$ zusammen mit ihren Wahrscheinlichkeiten $P(X=x_1), P(X=x_2), \ldots$ bilden die **Wahrscheinlichkeitsverteilung** von $X$, meist als Tabelle notiert. Für den Gewinn $X_A$ bei Variante A gilt:

| $x_i$          | $-2$     | $0$      | $3$      |
| -------------- | -------- | -------- | -------- |
| $P(X_A = x_i)$ | $0{,}5$  | $0{,}3$  | $0{,}2$  |

Die Werte einer Zufallsgröße können negativ sein und müssen nicht in gleichen Abständen liegen. Oft entsteht die Verteilung aus einem mehrstufigen Zufallsexperiment: Dann liefert ein Baumdiagramm die Wahrscheinlichkeiten, und jedes Ergebnis ist ein Pfad.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Werte zuordnen:** Jeder Pfad bekommt den Wert der Zufallsgröße, z.&nbsp;B. Auszahlung minus Einsatz oder Erlös minus variable Kosten.
2. **Pfadwahrscheinlichkeiten:** Die Wahrscheinlichkeiten entlang eines Pfades werden multipliziert (Pfadmultiplikationsregel).
3. **Gleiche Werte zusammenfassen:** Jeder Wert steht nur einmal in der Tabelle; die Wahrscheinlichkeiten aller Pfade mit diesem Wert werden addiert (Pfadadditionsregel), auch wenn die Pfade in verschiedenen Ästen liegen.
4. **Kontrolle:** Die Wahrscheinlichkeiten der Tabelle ergeben zusammen $1$.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Abiturstufe überlegt sich für das Glücksrad eine Variante B mit einem Jackpot. Ein Rad mit einem Sternfeld wird zweimal gedreht. Bei jeder Drehung landet der Zeiger mit der Wahrscheinlichkeit $0{,}2$ auf dem Stern ($S$). Bei zwei Sternen werden 20&nbsp;€ ausgezahlt, bei genau einem Stern 2,50&nbsp;€, sonst nichts. Der Einsatz beträgt 2&nbsp;€. Die Zufallsgröße $X_B$ beschreibt den Gewinn einer spielenden Person in €.

{% include baumdiagramm-allgemein.html baum="S[0,2](S[0,2] S̅[0,8]) S̅[0,8](S[0,2] S̅[0,8])" %}

Vervollständige die Rechnung und die Tabelle der Wahrscheinlichkeitsverteilung von $X_B$.

**Werte zuordnen:**

- zwei Sterne: $20 - 2 = 18$
- genau ein Stern: $\luecke[20mm] - \luecke[15mm] = \luecke[20mm]$
- kein Stern: $\luecke[15mm] - \luecke[15mm] = \luecke[20mm]$

**Wahrscheinlichkeiten:**

$$
\begin{align*}
P(X_B = 18) &= 0{,}2 \cdot 0{,}2 = 0{,}04 \\
P(X_B = \luecke[20mm]) &= \luecke[75mm] \\
P(X_B = \luecke[20mm]) &= \luecke[15mm] \cdot \luecke[15mm] = \luecke[20mm]
\end{align*}
$$

| $x_i$          |  |  |  |
| -------------- | -- | -- | -- |
| $P(X_B = x_i)$ |  |  |  |
{: .ab-ausfuelltabelle}

Kontrolle: <span class="ab-luecke" style="width:80mm"></span>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
**Werte zuordnen:**

- zwei Sterne: $20 - 2 = 18$
- genau ein Stern: $2{,}50 - 2 = 0{,}5$
- kein Stern: $0 - 2 = -2$

**Wahrscheinlichkeiten:** Genau ein Stern tritt auf den Pfaden $S\overline{S}$ und $\overline{S}S$ auf.

$$
\begin{align*}
P(X_B = 18) &= 0{,}2 \cdot 0{,}2 = 0{,}04 \\
P(X_B = 0{,}5) &= 0{,}2 \cdot 0{,}8 + 0{,}8 \cdot 0{,}2 = 0{,}32 \\
P(X_B = -2) &= 0{,}8 \cdot 0{,}8 = 0{,}64
\end{align*}
$$

| $x_i$          | $-2$     | $0{,}5$  | $18$     |
| -------------- | -------- | -------- | -------- |
| $P(X_B = x_i)$ | $0{,}64$ | $0{,}32$ | $0{,}04$ |

Kontrolle: $0{,}64 + 0{,}32 + 0{,}04 = 1$ (die Reihenfolge der Spalten ist beliebig).

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="16" data-raum="7" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="16" markdown="1">
Werte (Erlös minus variable Kosten, bei beiden Fehlern auch Entsorgungskosten):

- einwandfrei: $15-3{,}90=11{,}10$
- genau ein Fehler: $10-3{,}90=6{,}10$
- beide Fehler: $0-3{,}90-1{,}50=-5{,}40$

Wahrscheinlichkeiten:

- $P(X=11{,}10)=0{,}94\cdot 0{,}9=0{,}846$
- $P(X=6{,}10)=0{,}06\cdot 0{,}9+0{,}94\cdot 0{,}1=0{,}054+0{,}094=0{,}148$
- $P(X=-5{,}40)=0{,}06\cdot 0{,}1=0{,}006$
- Kontrolle: $0{,}846+0{,}148+0{,}006=1$

| Ergebnis | einwandfrei | genau ein Fehler | beide Fehler |
| --- | --- | --- | --- |
| $x_i$ | $11{,}10$ | $6{,}10$ | $-5{,}40$ |
| $P(X=x_i)$ | $0{,}846$ | $0{,}148$ | $0{,}006$ |

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="7" data-raum="9" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="7" markdown="1">
Werte (monatliche Zahlung in €):

- Komfort mit Kurspaket: $50+12=62$
- Komfort ohne Kurspaket: $50$; Basis mit Kurspaket: $38+12=50$
- Basis ohne Kurspaket: $38$
- Probemonat: $0$

Wahrscheinlichkeiten:

- $P(X=62)=0{,}23\cdot 0{,}74=0{,}1702$
- $P(X=50)=0{,}23\cdot 0{,}26+0{,}48\cdot 0{,}39=0{,}0598+0{,}1872=0{,}247$
- $P(X=38)=0{,}48\cdot 0{,}61=0{,}2928$
- $P(X=0)=0{,}29$
- Kontrolle: $0{,}1702+0{,}247+0{,}2928+0{,}29=1$

| $x_i$ | $62$ | $50$ | $38$ | $0$ |
| --- | --- | --- | --- | --- |
| $P(X=x_i)$ | $0{,}1702$ | $0{,}247$ | $0{,}2928$ | $0{,}29$ |

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="6" data-titel="Aufgabe 5" data-zusatz="Woran hätte man an der Tabelle ohne Rechnung erkennen können, dass sie nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Die Abiturstufe plant für das Glücksrad noch eine Variante C. Ein Rad wird zweimal gedreht; bei jeder Drehung landet der Zeiger mit derselben Wahrscheinlichkeit $p$ auf einem Gewinnfeld. Die Gewinnfelder nehmen weniger als die Hälfte des Rades ein. Der Einsatz beträgt 1&nbsp;€. Bei zwei Gewinnfeldern werden 20&nbsp;€ ausgezahlt, bei genau einem Gewinnfeld 3&nbsp;€, sonst nichts. Die Wahrscheinlichkeit, genau ein Gewinnfeld zu treffen, beträgt $0{,}255$.

a) Bestimme $p$.

<div class="ab-raum" style="--zeilen:5"></div>

b) Die Zufallsgröße $X_C$ beschreibt den Gewinn einer spielenden Person in €. Stelle die Wahrscheinlichkeitsverteilung von $X_C$ auf.

<div class="ab-raum" style="--zeilen:7"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Genau ein Gewinnfeld tritt auf zwei Pfaden mit je der Wahrscheinlichkeit $p\cdot(1-p)$ auf:

$$
\begin{align*}
2p(1-p) &= 0{,}255 \\
p^2 - p + 0{,}1275 &= 0 \\
p &= 0{,}5 \pm \sqrt{0{,}25-0{,}1275} = 0{,}5 \pm 0{,}35
\end{align*}
$$

Also $p=0{,}15$ oder $p=0{,}85$. Weil die Gewinnfelder weniger als die Hälfte des Rades einnehmen, ist $p=0{,}15$.

b) Werte: $20-1=19$, $3-1=2$, $0-1=-1$.

$$
\begin{align*}
P(X_C = 19) &= 0{,}15 \cdot 0{,}15 = 0{,}0225 \\
P(X_C = 2) &= 0{,}255 \\
P(X_C = -1) &= 0{,}85 \cdot 0{,}85 = 0{,}7225
\end{align*}
$$

| $x_i$          | $-1$       | $2$       | $19$      |
| -------------- | ---------- | --------- | --------- |
| $P(X_C = x_i)$ | $0{,}7225$ | $0{,}255$ | $0{,}0225$ |

Kontrolle: $0{,}7225 + 0{,}255 + 0{,}0225 = 1$.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,5,7,9" data-titel="Abschlusscheck"></div>
</section>
