---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Fehlenden Wert und fehlende Wahrscheinlichkeit bestimmen"
check_id: stochastik__zufallsgroessen__04
gebiet: stochastik
lernbereich: zufallsgroessen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/zufallsgroessen/arbeitsblatt/04-kennzahlen-fehlende-wsk.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Abiturstufe plant für das Schulfest ein Glücksrad mit 2&nbsp;€ Einsatz und hat zwei Varianten entworfen. Bei Variante A wird einmal gedreht: Mit der Wahrscheinlichkeit $0{,}5$ gibt es nichts, mit $0{,}3$ werden 2&nbsp;€ und mit $0{,}2$ werden 5&nbsp;€ ausgezahlt. Bei Variante B wird ein Rad mit einem Sternfeld zweimal gedreht: Bei genau einem Stern (Wahrscheinlichkeit $0{,}32$) werden 2,50&nbsp;€ ausgezahlt, bei zwei Sternen (Wahrscheinlichkeit $0{,}04$) gibt es einen Jackpot von 20&nbsp;€, sonst nichts. Die Zufallsgrößen $X_A$ und $X_B$ beschreiben den Gewinn einer spielenden Person in €, also Auszahlung minus Einsatz. Für Variante A gilt:

| $x_i$          | $-2$     | $0$      | $3$      |
| -------------- | -------- | -------- | -------- |
| $P(X_A = x_i)$ | $0{,}5$  | $0{,}3$  | $0{,}2$  |

Zur Kontrolle: Bei beiden Varianten gilt $E(X_A)=E(X_B)=-0{,}4$. Vor dem Fest will die Stufe einzelne Auszahlungen noch einmal neu festlegen.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Bei Variante A macht die Abiturstufe im Mittel 0,40&nbsp;€ Gewinn pro Spiel.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wird bei Variante B der Jackpot erhöht, wird $E(X_B)$ größer.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wird der Einsatz erhöht, steigt der Gewinn der Spielenden bei jedem Ausgang.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei einem fairen Spiel gewinnt und verliert man in keinem einzelnen Spiel etwas.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Soll die Abiturstufe im Mittel mehr Gewinn machen, muss der Erwartungswert des Gewinns der Spielenden kleiner werden.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $E(X_A)=-0{,}4$ heißt, die Spielenden verlieren im Mittel 0,40&nbsp;€ pro Spiel; genau das gewinnt die Stufe im Mittel.
2. Richtig: Der Jackpot ist ein Wert mit positiver Wahrscheinlichkeit; wird er größer, wird auch sein Beitrag zum Erwartungswert größer.
3. Falsch: Der Einsatz wird in jedem Ausgang abgezogen, ein höherer Einsatz senkt also jeden Gewinn.
4. Falsch: Fair heißt $E(X)=0$; man gewinnt und verliert nur im Mittel nichts, in einzelnen Spielen schon.
5. Richtig: Was die Stufe im Mittel gewinnt, verlieren die Spielenden im Mittel; mehr Gewinn für die Stufe bedeutet einen kleineren (negativeren) Erwartungswert.
</div>
</section>

<div class="ab-info" markdown="1">
Häufig ist eine Verteilung nur teilweise bekannt: Eine Wahrscheinlichkeit fehlt, und ein Wert wie eine Auszahlung, der Einsatz oder ein Preis soll erst festgelegt werden. Zwei Bedingungen legen das Fehlende fest: Alle Wahrscheinlichkeiten ergeben zusammen $1$, und der Erwartungswert soll einen vorgegebenen Wert annehmen.

Die Unbekannte kann in mehreren Werten stecken. Ist bei Variante B der Einsatz $e$ (in €) gesucht, lauten die Gewinne $-e$, $2{,}5-e$ und $20-e$. Ebenso steckt ein Verkaufspreis $p$ in mehreren Werten, wenn B-Ware mit 20&nbsp;% Rabatt für $0{,}8p$ verkauft wird. Weil jeder Wert nur mit einer festen Wahrscheinlichkeit multipliziert wird, bleibt die Gleichung linear und lässt sich wie gewohnt umstellen.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Fehlende Wahrscheinlichkeit:** $1$ minus die Summe der gegebenen Wahrscheinlichkeiten. Das Ergebnis muss zwischen $0$ und $1$ liegen.
2. **Zielwert:** Fair heißt $E(X)=0$. Beschreibt $X$ den Gewinn der Spielenden und macht der Betreiber im Mittel $c$&nbsp;€ Gewinn pro Spiel, gilt $E(X)=-c$.
3. **Werte aufstellen:** Gewinn gleich Auszahlung minus Einsatz, die Unbekannte wird mitgeführt (z.&nbsp;B. Gewinn $a-2$ bei Auszahlung $a$ und 2&nbsp;€ Einsatz).
4. **Gleichung aufstellen:** Jeden Wert mit seiner Wahrscheinlichkeit multiplizieren, Werte mit der Unbekannten in Klammern setzen, die Summe gleich dem Zielwert setzen.
5. **Umstellen:** Klammern ausmultiplizieren, Zahlen zusammenfassen, nach der Unbekannten auflösen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Beim Glücksrad der Abiturstufe beschreibt $X$ den Gewinn einer spielenden Person in € pro Spiel. Der Einsatz beträgt 2&nbsp;€. Übersetze jede Vorgabe in eine Gleichung für $E(X)$. Die erste Zeile ist vorgegeben.

<table>
<thead><tr><th>Vorgabe</th><th style="width:50mm">Gleichung</th></tr></thead>
<tbody>
<tr><td>Das Spiel ist fair.</td><td>$E(X)=0$</td></tr>
<tr><td>Die Abiturstufe macht pro Spiel im Mittel 0,60&nbsp;€ Gewinn.</td><td>$E(X)=\luecke[22mm]$</td></tr>
<tr><td>Die Spielenden gewinnen pro Spiel im Mittel 0,20&nbsp;€.</td><td>$E(X)=\luecke[22mm]$</td></tr>
<tr><td>Bei 200 Spielen macht die Abiturstufe im Mittel insgesamt 30&nbsp;€ Gewinn.</td><td>$E(X)=\luecke[22mm]$</td></tr>
<tr><td>Pro Spiel werden im Mittel 1,90&nbsp;€ ausgezahlt.</td><td>$E(X)=\luecke[22mm]$</td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Vorgabe                                                                  | Gleichung        |
| ------------------------------------------------------------------------ | ---------------- |
| Das Spiel ist fair.                                                      | $E(X)=0$         |
| Die Abiturstufe macht pro Spiel im Mittel 0,60&nbsp;€ Gewinn.            | $E(X)=-0{,}6$    |
| Die Spielenden gewinnen pro Spiel im Mittel 0,20&nbsp;€.                 | $E(X)=0{,}2$     |
| Bei 200 Spielen macht die Abiturstufe im Mittel insgesamt 30&nbsp;€ Gewinn. | $E(X)=-0{,}15$   |
| Pro Spiel werden im Mittel 1,90&nbsp;€ ausgezahlt.                       | $E(X)=-0{,}1$    |

Zur vierten Zeile: $30:200=0{,}15$, also macht die Stufe im Mittel 0,15&nbsp;€ Gewinn pro Spiel. Zur letzten Zeile: Gewinn gleich Auszahlung minus Einsatz, im Mittel $1{,}9-2=-0{,}1$.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Beim Glücksrad der Abiturstufe beträgt der Einsatz 2&nbsp;€. Bei Variante B wird ein Rad mit einem Sternfeld zweimal gedreht. Bei genau einem Stern (Wahrscheinlichkeit $0{,}32$) werden 2,50&nbsp;€ ausgezahlt, bei zwei Sternen (Wahrscheinlichkeit $0{,}04$) der Jackpot $a$ (in €), sonst nichts. Die Zufallsgröße $X$ beschreibt den Gewinn einer spielenden Person in €. Die Stufe will den Jackpot so festlegen, dass sie pro Spiel im Mittel 0,70&nbsp;€ Gewinn macht. Trage die Werte von $X$ in die Tabelle ein und vervollständige die Rechnung.

| $x_i$        |     |          |          |
| ------------ | --- | -------- | -------- |
| $P(X = x_i)$ | $y$ | $0{,}32$ | $0{,}04$ |
{: .ab-ausfuelltabelle}

$$
y = 1 - (\luecke[18mm] + \luecke[18mm]) = \luecke[18mm]
$$

$$
\begin{align*}
\luecke[18mm] \cdot \luecke[18mm] + \luecke[18mm] \cdot 0{,}32 + \luecke[22mm] \cdot 0{,}04 &= \luecke[18mm] \\
\luecke[20mm] + \luecke[18mm] + 0{,}04a - \luecke[18mm] &= \luecke[18mm] \\
0{,}04a - \luecke[18mm] &= \luecke[18mm] \quad |+\luecke[15mm] \\
0{,}04a &= \luecke[18mm] \quad |:0{,}04 \\
a &= \luecke[18mm]
\end{align*}
$$

Der Jackpot beträgt <span class="ab-luecke" style="width:30mm"></span> €.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
Werte: kein Stern $0-2=-2$, ein Stern $2{,}5-2=0{,}5$, zwei Sterne $a-2$.

$$
y = 1 - (0{,}32 + 0{,}04) = 0{,}64
$$

Die Stufe macht im Mittel 0,70&nbsp;€ Gewinn, also gilt $E(X)=-0{,}7$:

$$
\begin{align*}
(-2) \cdot 0{,}64 + 0{,}5 \cdot 0{,}32 + (a-2) \cdot 0{,}04 &= -0{,}7 \\
-1{,}28 + 0{,}16 + 0{,}04a - 0{,}08 &= -0{,}7 \\
0{,}04a - 1{,}2 &= -0{,}7 \quad |+1{,}2 \\
0{,}04a &= 0{,}5 \quad |:0{,}04 \\
a &= 12{,}5
\end{align*}
$$

Der Jackpot beträgt 12,50&nbsp;€.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="16" data-raum="1,5" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="16" markdown="1">
Fehlende Wahrscheinlichkeit: $P(X=-e) = 1 - (0{,}16 + 0{,}2 + 0{,}03) = 0{,}61$

Der Betreiber macht im Mittel 0,30&nbsp;€ Gewinn, also gilt $E(X)=-0{,}3$:

$$
\begin{align*}
(-e) \cdot 0{,}61 + (2-e) \cdot 0{,}16 + (5-e) \cdot 0{,}2 + (10-e) \cdot 0{,}03 &= -0{,}3 \\
-0{,}61e + 0{,}32 - 0{,}16e + 1 - 0{,}2e + 0{,}3 - 0{,}03e &= -0{,}3 \\
1{,}62 - e &= -0{,}3 \\
e &= 1{,}92
\end{align*}
$$

Der Einsatz beträgt 1,92&nbsp;€.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="8" data-raum="1,6" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="8" markdown="1">
Fehlende Wahrscheinlichkeit: $P(X=p-3{,}6) = 1 - (0{,}08 + 0{,}05) = 0{,}87$

Der Deckungsbeitrag soll im Mittel 3,80&nbsp;€ betragen, also gilt $E(X)=3{,}8$:

$$
\begin{align*}
(p-3{,}6) \cdot 0{,}87 + (0{,}7p-3{,}6) \cdot 0{,}08 + (-3{,}8) \cdot 0{,}05 &= 3{,}8 \\
0{,}87p - 3{,}132 + 0{,}056p - 0{,}288 - 0{,}19 &= 3{,}8 \\
0{,}926p - 3{,}61 &= 3{,}8 \\
0{,}926p &= 7{,}41 \\
p &\approx 8{,}00
\end{align*}
$$

Der Preis beträgt etwa 8,00&nbsp;€.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,5,3" data-titel="Aufgabe 6" data-zusatz="Prüfe dein Ergebnis aus b): Berechne, wie viel der Verein mit diesem Hauptgewinn pro Spiel im Mittel auszahlt, und vergleiche mit dem Einsatz."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Beim Glücksrad der Abiturstufe (Variante A) beträgt der Einsatz 2&nbsp;€. Mit der Wahrscheinlichkeit $0{,}5$ gibt es nichts, mit $0{,}3$ werden 2&nbsp;€ ausgezahlt und mit $0{,}2$ der Betrag $a$ (in €) des großen Feldes, bisher 5&nbsp;€. Die Stufe will nur $a$ ändern.

a) Bestimme $a$ so, dass die Stufe bei 250 Spielen im Mittel insgesamt 300&nbsp;€ Gewinn macht, und beurteile das Ergebnis.

<div class="ab-raum" style="--zeilen:8"></div>

b) Das große Feld soll mehr auszahlen als das 2-€-Feld. Begründe, dass die Stufe dann pro Spiel im Mittel weniger als 1&nbsp;€ Gewinn macht.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Pro Spiel macht die Stufe im Mittel $300:250=1{,}2$, also 1,20&nbsp;€ Gewinn. Für den Gewinn $X$ der Spielenden gilt deshalb $E(X)=-1{,}2$:

$$
\begin{align*}
(-2) \cdot 0{,}5 + 0 \cdot 0{,}3 + (a-2) \cdot 0{,}2 &= -1{,}2 \\
-1 + 0{,}2a - 0{,}4 &= -1{,}2 \\
0{,}2a - 1{,}4 &= -1{,}2 \quad |+1{,}4 \\
0{,}2a &= 0{,}2 \quad |:0{,}2 \\
a &= 1
\end{align*}
$$

Das große Feld müsste nur noch 1&nbsp;€ auszahlen, weniger als das 2-€-Feld. Rechnerisch ist das möglich, als Glücksrad aber unsinnig: Das „große“ Feld wäre das schlechteste Gewinnfeld.

b) Allgemein gilt $E(X) = -1 + 0{,}2(a-2) = 0{,}2a - 1{,}4$. Für $a>2$ ist $0{,}2a>0{,}4$, also $E(X)>-1$. Die Spielenden verlieren dann im Mittel weniger als 1&nbsp;€ pro Spiel, die Stufe macht also im Mittel weniger als 1&nbsp;€ Gewinn. Erst bei $a=2$ wären es genau 1&nbsp;€.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,4,7,8" data-titel="Abschlusscheck"></div>
</section>
