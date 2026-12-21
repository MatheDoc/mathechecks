---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Erwartungswert und Standardabweichung im Sachzusammenhang deuten"
check_id: stochastik__zufallsgroessen__03
gebiet: stochastik
lernbereich: zufallsgroessen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/zufallsgroessen/arbeitsblatt/03-interpretationen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Abiturstufe plant für das Schulfest ein Glücksrad mit 2&nbsp;€ Einsatz und hat zwei Varianten entworfen. Bei Variante A wird einmal gedreht; man verliert den Einsatz, bekommt ihn zurück oder gewinnt 3&nbsp;€. Bei Variante B wird zweimal gedreht, und es gibt einen seltenen Jackpot. Die Zufallsgrößen $X_A$ und $X_B$ beschreiben den Gewinn einer spielenden Person in €, also Auszahlung minus Einsatz:

| $x_i$          | $-2$     | $0$      | $3$      |
| -------------- | -------- | -------- | -------- |
| $P(X_A = x_i)$ | $0{,}5$  | $0{,}3$  | $0{,}2$  |

| $x_i$          | $-2$      | $0{,}5$   | $18$      |
| -------------- | --------- | --------- | --------- |
| $P(X_B = x_i)$ | $0{,}64$  | $0{,}32$  | $0{,}04$  |

Zur Kontrolle: Es gilt $E(X_A)=E(X_B)=-0{,}4$, $\sigma(X_A)\approx 1{,}91$ und $\sigma(X_B)\approx 3{,}93$, jeweils in €.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Bei Variante A verliert man in jedem Spiel 0,40&nbsp;€.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei beiden Varianten verliert man im Mittel gleich viel.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei Variante B liegen die einzelnen Gewinne stärker gestreut als bei Variante A.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wer 100-mal Variante A spielt, verliert dabei sicher genau 40&nbsp;€.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Falsch: Bei Variante A sind nur die Gewinne $-2$&nbsp;€, $0$&nbsp;€ und $3$&nbsp;€ möglich. Der Betrag 0,40&nbsp;€ ist ein Durchschnitt auf lange Sicht und kommt in keinem einzelnen Spiel vor.
2. Richtig: Die Erwartungswerte sind gleich, $E(X_A)=E(X_B)=-0{,}4$.
3. Richtig: Die Standardabweichung von B ist größer, $3{,}93>1{,}91$.
4. Falsch: Auf lange Sicht ist ein Verlust von etwa $100\cdot 0{,}40=40$&nbsp;€ zu erwarten; bei 100 Spielen kann es durch Zufall mehr oder weniger sein.
</div>
</section>

<div class="ab-info" markdown="1">
Der **Erwartungswert** $E(X)$ ist ein Durchschnitt auf lange Sicht: Wird das Zufallsexperiment sehr oft wiederholt, liegt der Mittelwert der Ergebnisse nahe bei $E(X)$. Er muss kein möglicher Wert der Zufallsgröße sein. Ein Spiel heißt **fair**, wenn der Erwartungswert des Gewinns $0$ ist, die Auszahlung also im Mittel genau dem Einsatz entspricht.

Die **Standardabweichung** $\sigma(X)$ misst, wie stark die Werte um den Erwartungswert schwanken. Vereinfacht gesagt liegt ein Großteil der Werte nicht weiter als eine Standardabweichung vom Erwartungswert entfernt; diese Werte heißen „gewöhnlich“. Eine kleine Standardabweichung bedeutet Planbarkeit; bei einer großen kommen auch Werte weit über oder weit unter dem Erwartungswert vor.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Erwartungswert deuten:** „Auf lange Sicht beträgt … im Mittel … pro …“, mit Einheit und Bezugsgröße (Spiel, Tag, Vertrag).
- **Hochrechnen:** Bei $n$ Durchführungen ist insgesamt etwa $n\cdot E(X)$ zu erwarten.
- **Sicht des Betreibers:** Sein Gewinn ist der Gewinn der Spielenden mit umgekehrtem Vorzeichen. Ist die Auszahlung $A$ gegeben, rechnet er mit Einsatz minus $E(A)$.
- **Vergleichen:** Erst die Erwartungswerte (im Mittel mehr oder weniger), dann die Standardabweichungen (gleichmäßiger oder schwankender).
- **Einen Wert einordnen:** Abstand zum Erwartungswert berechnen und mit $\sigma(X)$ und $2\sigma(X)$ vergleichen: kleiner als $\sigma(X)$ gewöhnlich, zwischen $\sigma(X)$ und $2\sigma(X)$ eine erhöhte, aber noch übliche Abweichung, größer als $2\sigma(X)$ ungewöhnlich.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Beim Glücksrad der Abiturstufe beschreiben $X_A$ und $X_B$ den Gewinn einer spielenden Person in €. Es gilt $E(X_A)=E(X_B)=-0{,}4$, $\sigma(X_A)\approx 1{,}91$ und $\sigma(X_B)\approx 3{,}93$. Ordne die Gewinne ein. Die erste Zeile ist vorgegeben.

| Gewinn                | Abstand zu $E(X)$         | Vergleich mit $\sigma$ und $2\sigma$ | Einordnung   |
| --------------------- | ------------------------- | ------------------------------------ | ------------ |
| A: $-2$&nbsp;€        | $\lvert -2-(-0{,}4)\rvert=1{,}6$ | $1{,}6<1{,}91$                | gewöhnlich   |
| A: $3$&nbsp;€         |                           |                                      |              |
| B: $-2$&nbsp;€        |                           |                                      |              |
| B: $18$&nbsp;€        |                           |                                      |              |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
Es gilt $2\sigma(X_A)\approx 3{,}82$ und $2\sigma(X_B)\approx 7{,}86$.

| Gewinn          | Abstand zu $E(X)$                   | Vergleich mit $\sigma$ und $2\sigma$ | Einordnung                         |
| --------------- | ----------------------------------- | ------------------------------------ | ---------------------------------- |
| A: $-2$&nbsp;€  | $\lvert -2-(-0{,}4)\rvert=1{,}6$    | $1{,}6<1{,}91$                       | gewöhnlich                         |
| A: $3$&nbsp;€   | $\lvert 3-(-0{,}4)\rvert=3{,}4$     | $1{,}91<3{,}4<3{,}82$                | erhöht, aber noch üblich           |
| B: $-2$&nbsp;€  | $\lvert -2-(-0{,}4)\rvert=1{,}6$    | $1{,}6<3{,}93$                       | gewöhnlich                         |
| B: $18$&nbsp;€  | $\lvert 18-(-0{,}4)\rvert=18{,}4$   | $18{,}4>7{,}86$                      | ungewöhnlich                       |

Derselbe Verlust von 2&nbsp;€ ist bei beiden Varianten gewöhnlich; der Jackpot von B liegt fast fünf Standardabweichungen über dem Erwartungswert.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Beim Glücksrad der Abiturstufe beschreibt $X_A$ den Gewinn einer spielenden Person in € pro Spiel bei Variante A, mit $E(X_A)=-0{,}4$ und $\sigma(X_A)\approx 1{,}91$.

a) Deute $E(X_A)$ im Sachzusammenhang und beurteile, ob das Spiel fair ist.

<div class="ab-raum" style="--zeilen:4"></div>

b) Die Abiturstufe überlegt, statt Variante A eine Variante C anzubieten. Für den Gewinn $X_C$ einer spielenden Person in € gilt $E(X_C)=-0{,}6$ und $\sigma(X_C)=5{,}20$. Vergleiche die beiden Varianten aus Sicht der Abiturstufe und nenne einen Vorteil und einen Nachteil von Variante C.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Auf lange Sicht beträgt der Gewinn einer spielenden Person bei Variante A im Mittel $-0{,}40$&nbsp;€ pro Spiel; sie verliert also im Mittel 0,40&nbsp;€ pro Spiel. In einem einzelnen Spiel kommt dieser Betrag nicht vor, möglich sind nur $-2$&nbsp;€, $0$&nbsp;€ und $3$&nbsp;€. Das Spiel ist nicht fair, weil $E(X_A)\neq 0$; es begünstigt die Abiturstufe.

b) Die Spielenden verlieren bei C im Mittel 0,60&nbsp;€ pro Spiel, bei A nur 0,40&nbsp;€. Vorteil von C: Die Abiturstufe gewinnt im Mittel 0,60&nbsp;€ statt 0,40&nbsp;€ pro Spiel. Nachteil von C: Die Standardabweichung ist mit 5,20&nbsp;€ deutlich größer als 1,91&nbsp;€; der Gewinn der Abiturstufe schwankt stärker und ist schlechter planbar, an einem Nachmittag kann er durch Zufall deutlich niedriger ausfallen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="9" data-raum="3,0,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="9" markdown="1">
a) Gewinn des Betreibers pro Spiel im Mittel: Einsatz minus mittlere Auszahlung, $2-2{,}05=-0{,}05$.

$$
500\cdot(-0{,}05)=-25
$$

Der Betreiber macht bei 500 Spielen im Mittel 25&nbsp;€ Verlust, sein Gewinn beträgt $-25$&nbsp;€.

b) Das Spiel ist nicht fair, es begünstigt auf lange Sicht die Spielenden: Die mittlere Auszahlung von 2,05&nbsp;€ ist höher als der Einsatz von 2&nbsp;€.

c) Auf lange Sicht beträgt die Auszahlung im Mittel 2,05&nbsp;€ pro Spiel.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="16" data-raum="0,0,1,1" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="16" markdown="1">
a) Shop B, denn $890>810$.

b) Shop A, denn $\sigma(K_A)=125<188=\sigma(K_B)$.

c) Abstand: $810-530=280$. Es gilt $280>2\cdot 125=250$: ungewöhnlicher Wert, der Abstand ist größer als zwei Standardabweichungen.

d) Abstand: $890-645=245$. Es gilt $188<245<2\cdot 188=376$: erhöhte, aber noch übliche Abweichung.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="7" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass die Lösung einen Fehler enthält?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Bei einem Würfelspiel kostet ein Spiel 1&nbsp;€ Einsatz. Die Zufallsgröße $X$ beschreibt den Gewinn einer spielenden Person in €, also Auszahlung minus Einsatz. Es gilt $E(X)=-0{,}25$ und $\sigma(X)=1{,}50$.

a) Die Zufallsgröße $Y$ beschreibt den Gewinn des Betreibers pro Spiel in €. Gib $E(Y)$ und $\sigma(Y)$ an und begründe.

<div class="ab-raum" style="--zeilen:4"></div>

b) Ein anderes Spiel mit 1&nbsp;€ Einsatz hat ebenfalls einen Erwartungswert des Gewinns von $-0{,}25$&nbsp;€, aber die Standardabweichung $0$. Beschreibe, was bei diesem Spiel in jeder Runde passiert, und beurteile, ob es sich noch um ein Glücksspiel handelt.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) $E(Y)=0{,}25$&nbsp;€ und $\sigma(Y)=1{,}50$&nbsp;€. Was die spielende Person gewinnt, verliert der Betreiber und umgekehrt: Jeder Wert von $Y$ ist der Wert von $X$ mit umgekehrtem Vorzeichen, bei gleichen Wahrscheinlichkeiten. Deshalb kehrt sich das Vorzeichen des Erwartungswerts um. Die Abstände der Werte zum Erwartungswert bleiben gleich groß, nur ihr Vorzeichen kehrt sich um; durch das Quadrieren ändert sich die Standardabweichung nicht.

b) Bei der Standardabweichung $0$ weicht kein Wert vom Erwartungswert ab: In jeder Runde verliert man genau 0,25&nbsp;€, man bekommt also immer 0,75&nbsp;€ zurück. Der Ausgang ist sicher, es ist kein Glücksspiel mehr, und niemand hätte einen Grund mitzuspielen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,4,6,7,9" data-titel="Abschlusscheck"></div>
</section>
