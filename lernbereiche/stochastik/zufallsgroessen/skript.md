---
layout: module
title: "Zufallsgrößen erklärt – Erwartungswert, Standardabweichung, Verteilungen"
description: "Zufallsgrößen erklärt: Wahrscheinlichkeitsverteilungen aufstellen, Erwartungswert und Standardabweichung berechnen und interpretieren – mit Beispielen."
page_context: Lernbereich
body_class: page-module
module_key: skript
published: true
lernbereich: zufallsgroessen
gebiet: stochastik
permalink: /lernbereiche/stochastik/zufallsgroessen/skript.html
---

# Zufallsgrößen: Verteilungen, Erwartungswert und Standardabweichung

## Einführung

Die Abiturstufe plant für das Schulfest ein Glücksrad. Ein Spiel kostet 2&nbsp;€ Einsatz. Mit der Wahrscheinlichkeit $0{,}5$ landet der Zeiger auf einer Niete, mit $0{,}3$ auf einem Feld, das 2&nbsp;€ auszahlt, und mit $0{,}2$ auf einem Feld, das 5&nbsp;€ auszahlt. Wie viel gewinnt oder verliert man bei einem Spiel?

Die Ergebnisse von Zufallsexperimenten sind im Allgemeinen keine Zahlen, sondern beliebige Elemente (beim Glücksrad z. B. „Niete“ oder „5-€-Feld“, beim Münzwurf „Kopf“ und „Zahl“). Von solchen Ergebnissen können Wahrscheinlichkeiten bestimmt werden, aber keine Kennzahlen wie ein Mittelwert (beim Münzwurf ist die Frage „Welches Ergebnis werfe ich im Durchschnitt?“ sinnlos). Dazu ist es nötig, dass wir den Ergebnissen Zahlen zuordnen.

Eine **Zufallsgröße** $X$ ordnet jedem Ergebnis eines Zufallsexperiments eine reelle Zahl zu. Beim Glücksrad interessiert die Spielenden ihr **Gewinn**, also Auszahlung minus Einsatz: Bei einer Niete ist der Gewinn $0 - 2 = -2$&nbsp;€, beim 2-€-Feld $2 - 2 = 0$&nbsp;€ und beim 5-€-Feld $5 - 2 = 3$&nbsp;€. Wir sprechen in der Regel direkt von den Werten einer Zufallsgröße $x_1, x_2, \ldots$ und ihren Wahrscheinlichkeiten $P(X=x_1)$, $P(X=x_2)$, $\ldots$. Diese **Wahrscheinlichkeitsverteilung** stellen wir häufig als Tabelle oder als Histogramm dar. Für den Gewinn $X_A$ bei diesem Rad (Variante A) gilt:

| $x_i$          | $-2$     | $0$      | $3$      |
| -------------- | -------- | -------- | -------- |
| $P(X_A = x_i)$ | $0{,}5$  | $0{,}3$  | $0{,}2$  |

Beispielsweise bedeutet $P(X_A=3)=0{,}2$, dass man mit einer Wahrscheinlichkeit von 20&nbsp;% einen Gewinn von 3&nbsp;€ macht. Die Werte einer Zufallsgröße können also negativ sein, und sie müssen nicht in gleichen Abständen liegen. Das zugehörige Histogramm hat folgende Darstellung:

{% include histogramm-allgemein.html
    x="[-2, 0, 3]"
    y="[0.5, 0.3, 0.2]"
    titel="Variante A: Gewinn in €"
    balkenbreite="1"
%}

## Wahrscheinlichkeitsverteilungen

Oft ist die Verteilung nicht direkt gegeben, sondern muss aus einem mehrstufigen Zufallsexperiment gewonnen werden.

### Verteilung aus einem Baumdiagramm aufstellen

Die Abiturstufe überlegt sich für das Glücksrad eine zweite Variante B mit einem Jackpot. Ein Rad mit einem Sternfeld wird zweimal gedreht, bei jeder Drehung landet der Zeiger mit der Wahrscheinlichkeit $0{,}2$ auf dem Stern ($S$). Bei zwei Sternen werden 20&nbsp;€ ausgezahlt, bei genau einem Stern 2,50&nbsp;€, sonst nichts. Der Einsatz beträgt wieder 2&nbsp;€. Gesucht ist die Verteilung des Gewinns $X_B$.

Soll die Wahrscheinlichkeitsverteilung einer Zufallsgröße aufgestellt werden, so benötigen wir

1. die Wahrscheinlichkeiten des zugrunde liegenden Zufallsexperiments (z. B. in Form eines Baumdiagramms) und
2. eine weitere Information, die jedem Ergebnis eine reelle Zahl zuordnet.

Im Baumdiagramm stehen am Ende jedes Pfades seine Wahrscheinlichkeit und der zugehörige Gewinn:

{% include baumdiagramm-allgemein.html baum="S[0,2](S[0,2|0,04 · 18 €] S̅[0,8|0,16 · 0,50 €]) S̅[0,8](S[0,2|0,16 · 0,50 €] S̅[0,8|0,64 · −2 €])" %}

Beim Aufstellen der Tabelle gehen wir in drei Schritten vor:

- **Werte zuordnen:** Jeder Pfad bekommt den Wert der Zufallsgröße. Hier ist das der Gewinn, also Auszahlung minus Einsatz: $20 - 2 = 18$, $2{,}50 - 2 = 0{,}50$ und $0 - 2 = -2$.
- **Pfadwahrscheinlichkeiten:** Die Wahrscheinlichkeiten entlang eines Pfades werden multipliziert (Pfadmultiplikationsregel), z. B. $0{,}2 \cdot 0{,}8 = 0{,}16$.
- **Gleiche Werte zusammenfassen:** „Genau ein Stern“ tritt auf zwei Pfaden auf ($S\overline{S}$ und $\overline{S}S$). In der Tabelle steht jeder Wert nur einmal, die Wahrscheinlichkeiten dieser Pfade werden addiert (Pfadadditionsregel): $0{,}16 + 0{,}16 = 0{,}32$.

| $x_i$          | $-2$      | $0{,}5$   | $18$      |
| -------------- | --------- | --------- | --------- |
| $P(X_B = x_i)$ | $0{,}64$  | $0{,}32$  | $0{,}04$  |

Zur Kontrolle muss die Summe aller Wahrscheinlichkeiten $1$ ergeben: $0{,}64 + 0{,}32 + 0{,}04 = 1$. Das Histogramm zeigt, wie anders Variante B aufgebaut ist: Meist verliert man den Einsatz, selten gibt es einen großen Gewinn.

{% include histogramm-allgemein.html
    x="[-2, 0.5, 18]"
    y="[0.64, 0.32, 0.04]"
    titel="Variante B: Gewinn in €"
    balkenbreite="1"
%}

Typische Fehler:

- „In die Tabelle gehört die Auszahlung.“ Stimmt das? Nein, wenn nach dem Gewinn gefragt ist. Dann muss der Einsatz abgezogen werden. Bei wirtschaftlichen Aufgaben gilt dasselbe: Der Deckungsbeitrag ist Erlös minus variable Kosten, Ausschuss hat daher einen negativen Deckungsbeitrag.
- Derselbe Wert steht zweimal in der Tabelle. Pfade mit gleichem Wert werden zu einer Spalte zusammengefasst.
- Die Summe der Wahrscheinlichkeiten ist nicht $1$. Dann fehlt ein Pfad oder es wurde falsch multipliziert.

{% include check-anker.html nummer="1" %}

## Kennzahlen

Welche Variante des Glücksrads ist für die Spielenden günstiger, welche für die Stufe? Um das zu beurteilen, fassen wir eine Verteilung in Kennzahlen zusammen.

### Erwartungswert und Standardabweichung berechnen

Für den Gewinn (in €) beim Glücksrad der Abiturstufe gilt bei Variante A (einmal drehen)

| $x_i$          | $-2$     | $0$      | $3$      |
| -------------- | -------- | -------- | -------- |
| $P(X_A = x_i)$ | $0{,}5$  | $0{,}3$  | $0{,}2$  |

und bei Variante B (zweimal drehen, Jackpot):

| $x_i$          | $-2$      | $0{,}5$   | $18$      |
| -------------- | --------- | --------- | --------- |
| $P(X_B = x_i)$ | $0{,}64$  | $0{,}32$  | $0{,}04$  |

Wie lässt sich nun feststellen, welche Variante günstiger ist? Um dies zu entscheiden, können wir die Werte der Zufallsgröße unter Berücksichtigung ihrer Wahrscheinlichkeiten zusammenfassen. Dazu verwenden wir den **Erwartungswert**. Er gibt uns den Wert, den wir im Mittel erwarten können, wenn ein Zufallsexperiment sehr oft wiederholt wird.

Der Erwartungswert einer (diskreten) Zufallsgröße $X$ ergibt sich aus der Summe der Produkte der einzelnen Werte $x_i$ mit ihren jeweiligen Wahrscheinlichkeiten $P(X = x_i)$:

$$
\begin{align*}
E(X) &= x_1 \cdot P(X = x_1) + x_2 \cdot P(X = x_2) + \ldots + x_n \cdot P(X = x_n) \\
&= \sum_{i=1}^{n} x_i \cdot P(X = x_i)
\end{align*}
$$

In der Statistik, in der Wahrscheinlichkeiten häufig als relative Häufigkeiten interpretiert werden, entspricht der Erwartungswert dem **gewichteten arithmetischen Mittel**. Das bedeutet: Häufigere (wahrscheinlichere) Werte fließen stärker in den Mittelwert ein als seltenere.

Für das Glücksrad ergibt sich:

$$
\begin{align*}
E(X_A) &= (-2) \cdot 0{,}5 + 0 \cdot 0{,}3 + 3 \cdot 0{,}2 = -0{,}4 \\
E(X_B) &= (-2) \cdot 0{,}64 + 0{,}5 \cdot 0{,}32 + 18 \cdot 0{,}04 = -0{,}4
\end{align*}
$$

Die Stufe hat beide Varianten so geplant, dass die Erwartungswerte gleich sind. Wären sie unterschiedlich, hätten wir bereits eine Entscheidungsgrundlage. So aber brauchen wir eine weitere Kennzahl.

Wie lassen sich die Varianten noch unterscheiden? Im Mittel erwarten wir denselben Gewinn. Hilfreich könnte es jedoch sein, festzustellen, wie stark die Werte schwanken. Anhand der Histogramme erkennen wir, dass bei Variante B die Werte deutlich stärker schwanken: Bei A liegen alle Gewinne zwischen $-2$&nbsp;€ und $3$&nbsp;€, bei B liegt der Jackpot mit $18$&nbsp;€ weit vom Erwartungswert entfernt.

Wir suchen nun eine Kennzahl, mit der wir messen können, wie stark eine Zufallsgröße von ihrem Erwartungswert abweicht. Die grundlegende Idee ist es, die Summe der quadrierten, mit den Wahrscheinlichkeiten gewichteten Abweichungen vom Erwartungswert zu betrachten und anschließend die Wurzel zu ziehen. Diese Kennzahl nennen wir **Standardabweichung** $\sigma(X)$ (lies: Sigma von X):

$$
\begin{align*}
\sigma(X) &= \sqrt{(x_1-E(X))^2 \cdot P(X = x_1) + (x_2-E(X))^2 \cdot P(X = x_2) + \ldots + (x_n-E(X))^2 \cdot P(X = x_n)} \\
&= \sqrt{\sum_{i=1}^{n} (x_i - E(X))^2\cdot P(X=x_i)}
\end{align*}
$$

Auch der Ausdruck unter der Wurzel eignet sich, die Schwankungen zu messen. Er wird **Varianz** genannt und mit $\sigma^2$ bezeichnet. Weil quadriert wird, hat die Varianz die Einheit €²; erst die Wurzel liefert wieder eine Größe in €.

Für das Glücksrad erhalten wir:

$$
\begin{align*}
\sigma(X_A) &= \sqrt{(-2+0{,}4)^2 \cdot 0{,}5 + (0+0{,}4)^2 \cdot 0{,}3 + (3+0{,}4)^2 \cdot 0{,}2} = \sqrt{3{,}64} \approx 1{,}91 \\
\sigma(X_B) &= \sqrt{(-2+0{,}4)^2 \cdot 0{,}64 + (0{,}5+0{,}4)^2 \cdot 0{,}32 + (18+0{,}4)^2 \cdot 0{,}04} = \sqrt{15{,}44} \approx 3{,}93
\end{align*}
$$

Die Gewinne schwanken bei Variante B also etwa doppelt so stark um den Erwartungswert wie bei Variante A.

Typische Fehler:

- Bei negativem Erwartungswert wird aus $x_i - E(X)$ ein „Minus minus“: $-2 - (-0{,}4) = -1{,}6$.
- Ohne Quadrat heben sich positive und negative Abweichungen auf, die Summe ist immer $0$.
- Ohne Wurzel erhält man nur die Varianz.

{% include check-anker.html nummer="2" %}

### Kennzahlen im Sachzusammenhang deuten

Für den Gewinn beim Glücksrad der Abiturstufe gilt $E(X_A) = E(X_B) = -0{,}4$ sowie $\sigma(X_A) \approx 1{,}91$ und $\sigma(X_B) \approx 3{,}93$, jeweils in €. Variante B ist die Variante mit dem seltenen Jackpot.

**Erwartungswert:** Der Erwartungswert ist ein Durchschnitt auf lange Sicht. Bei beiden Varianten verliert man im Mittel $0{,}40$&nbsp;€ pro Spiel. „Bei jedem Spiel verliert man $0{,}40$&nbsp;€.“ Stimmt das? Nein, dieser Betrag kommt in keinem einzelnen Spiel vor; der Erwartungswert muss kein möglicher Wert der Zufallsgröße sein.

Was die Spielenden im Mittel verlieren, nimmt die Stufe im Mittel ein: $0{,}40$&nbsp;€ pro Spiel. Bei $500$ Spielen erwartet die Stufe also etwa $500 \cdot 0{,}40 = 200$&nbsp;€ Einnahmen. Ein Spiel heißt **fair**, wenn der Erwartungswert des Gewinns $0$ ist, die Auszahlung also im Mittel genau dem Einsatz entspricht. Das Glücksrad ist nicht fair, es begünstigt die Stufe. Ebenso beurteilt man wirtschaftliche Entscheidungen: Eine Maßnahme lohnt sich im Mittel, wenn der Erwartungswert des Gewinns (bzw. des Deckungsbeitrags) positiv ist.

**Standardabweichung:** Eine präzise Interpretation der Standardabweichung ist an dieser Stelle nicht unmittelbar möglich. Vereinfacht gesagt, liegt ein Großteil der Werte in einem Intervall von etwa einer Standardabweichung um den Erwartungswert. Dieses Intervall umfasst also die „gewöhnlichen“ Werte der Zufallsgröße. Liegt ein Wert zwischen einer und zwei Standardabweichungen vom Erwartungswert entfernt, ist das eine erhöhte, aber noch übliche Abweichung. Als ungewöhnlich gilt ein Wert erst, wenn sein Abstand zum Erwartungswert größer als zwei Standardabweichungen ist.

Für Variante A gilt:

$$
\begin{align*}
E(X_A) - \sigma(X_A) &\approx -0{,}4 - 1{,}91 = -2{,}31 \\
E(X_A) + \sigma(X_A) &\approx -0{,}4 + 1{,}91 = 1{,}51
\end{align*}
$$

Für Variante B gilt:

$$
\begin{align*}
E(X_B) - \sigma(X_B) &\approx -0{,}4 - 3{,}93 = -4{,}33 \\
E(X_B) + \sigma(X_B) &\approx -0{,}4 + 3{,}93 = 3{,}53
\end{align*}
$$

Bei A liegen die Gewinne $-2$&nbsp;€ und $0$&nbsp;€ im Intervall, der Gewinn von $3$&nbsp;€ liegt außerhalb. Sein Abstand zum Erwartungswert beträgt $3-(-0{,}4)=3{,}4$ und liegt zwischen $\sigma(X_A)\approx 1{,}91$ und $2\sigma(X_A)\approx 3{,}82$: eine erhöhte, aber noch übliche Abweichung. Bei B liegt der Jackpot mit $18$&nbsp;€ sehr weit außerhalb des Intervalls; sein Abstand $18{,}4$ ist mehr als viermal so groß wie $\sigma(X_B)$, er ist ein ausgesprochen ungewöhnlicher Wert.

Welche Variante ist nun die „bessere“? Diese Frage lässt sich nicht pauschal beantworten. Die Erwartungswerte sind gleich, die Spielenden verlieren also im Mittel gleich viel. Die Standardabweichung zeigt aber, dass die Gewinne bei Variante B stärker schwanken als bei Variante A. Das kann je nach Blickwinkel unterschiedliche Bedeutung haben:

- Wer vorsichtig spielt, wählt eher A: Man bekommt öfter etwas zurück und weiß ungefähr, worauf man sich einlässt.
- Wer auf einen großen Gewinn hofft, wählt eher B: Der Jackpot ist zwar selten, aber er macht das Spiel spannend.
- Für die Stufe ist A planbarer. B lockt vielleicht mehr Menschen an, birgt aber ein Risiko: Gibt es an einem Nachmittag zufällig mehrere Jackpots, schrumpfen die Einnahmen stark.

Letztlich hängt die Entscheidung davon ab, ob der Fokus auf Planbarkeit oder auf der Chance auf einen hohen Gewinn liegt.

In vielen Anwendungssituationen ist eine kleine Standardabweichung vorteilhaft, weil sie weniger Unsicherheit bedeutet. So ist es für die meisten Menschen vorteilhaft, monatlich in etwa die gleichen Einnahmen und Ausgaben zu haben, da sie dadurch mehr Planungssicherheit gewinnen. Das Gleiche gilt für Unternehmen oder Regierungen, die ebenfalls von stabilen Einnahmen und Ausgaben profitieren, um langfristig erfolgreich agieren zu können.

{% include check-anker.html nummer="3" %}

## Verteilungen vervollständigen

Häufig stehen wir vor der Aufgabe, eine teilweise gegebene Verteilung so zu vervollständigen, dass der Erwartungswert einen gewünschten Wert annimmt.

### Einen fehlenden Wert bestimmen

Beim Glücksrad der Abiturstufe wird bei Variante B ein Rad mit Sternfeld zweimal gedreht; der Einsatz beträgt 2&nbsp;€, bei genau einem Stern werden 2,50&nbsp;€ ausgezahlt. Die Stufe möchte die Auszahlung $a$ für zwei Sterne neu festlegen: Pro Spiel will sie im Mittel $0{,}60$&nbsp;€ einnehmen. Für den Gewinn $X$ der Spielenden gilt dann:

| $x_i$        | $-2$     | $0{,}5$   | $a-2$     |
| ------------ | -------- | --------- | --------- |
| $P(X = x_i)$ | $y$      | $0{,}32$  | $0{,}04$  |

Fehlt eine Wahrscheinlichkeit wie hier $y$ für „kein Stern“, folgt sie aus der Bedingung, dass die Summe aller Wahrscheinlichkeiten $1$ ist: $y = 1 - 0{,}32 - 0{,}04 = 0{,}64$.

Die Bedingung an den Erwartungswert wird zu einer Gleichung. Was die Stufe einnimmt, verlieren die Spielenden, also muss $E(X) = -0{,}6$ gelten:

$$
(-2) \cdot 0{,}64 + 0{,}5 \cdot 0{,}32 + (a-2) \cdot 0{,}04 = -0{,}6
$$

Die Gleichung ist linear in $a$ und liefert $a = 15$. Bei zwei Sternen dürfen also nur noch 15&nbsp;€ ausgezahlt werden. Soll das Spiel dagegen fair sein, ist $E(X) = 0$ zu setzen; das ergibt $a = 30$.

Typische Fehler:

- Das Vorzeichen der Bedingung: Nimmt die Stufe $0{,}60$&nbsp;€ ein, ist der Erwartungswert des Gewinns der Spielenden $-0{,}6$, nicht $+0{,}6$.
- Die Unbekannte steckt oft in mehreren Werten. Ist z. B. der Einsatz $e$ gesucht, lauten die Gewinne $-e$, $2{,}5-e$ und $20-e$. Die Erwartungswertgleichung bleibt trotzdem eine lineare Gleichung mit einer Unbekannten. Ebenso bei einem Verkaufspreis $p$, wenn B-Ware für $0{,}7p$ verkauft wird.

{% include check-anker.html nummer="4" %}

### Zwei fehlende Wahrscheinlichkeiten bestimmen

Für das Glücksrad der Abiturstufe (Einsatz 2&nbsp;€) wird ein neues Rad geplant. Es soll Auszahlungen $Y$ von 0&nbsp;€, 2&nbsp;€, 5&nbsp;€ und 10&nbsp;€ geben. Die Nieten sollen $55$&nbsp;% des Rades ausmachen, das 10-€-Feld $5$&nbsp;%. Wie groß müssen die Felder für 2&nbsp;€ und 5&nbsp;€ sein, damit die Stufe weiterhin im Mittel $0{,}40$&nbsp;€ pro Spiel einnimmt?

Hier ist es bequemer, mit der Auszahlung $Y$ statt mit dem Gewinn zu rechnen. Nimmt die Stufe im Mittel $0{,}40$&nbsp;€ ein, beträgt die mittlere Auszahlung $E(Y) = 2 - 0{,}4 = 1{,}6$.

| $y_i$        | $0$       | $2$  | $5$  | $10$      |
| ------------ | --------- | ---- | ---- | --------- |
| $P(Y = y_i)$ | $0{,}55$  | $x$  | $z$  | $0{,}05$  |

Mit zwei Unbekannten brauchen wir zwei Gleichungen:

1. Die Summe der Wahrscheinlichkeiten ist $1$: $\quad 0{,}55 + x + z + 0{,}05 = 1$
2. Der Erwartungswert ist vorgegeben: $\quad 0 \cdot 0{,}55 + 2x + 5z + 10 \cdot 0{,}05 = 1{,}6$

Vereinfacht ergibt sich das lineare Gleichungssystem $x + z = 0{,}4$ und $2x + 5z = 1{,}1$ mit der Lösung $x = 0{,}3$ und $z = 0{,}1$. Das 2-€-Feld muss also $30$&nbsp;% und das 5-€-Feld $10$&nbsp;% des Rades ausmachen.

Typische Fehler:

- Nur die Erwartungswertgleichung aufstellen: Eine Gleichung reicht für zwei Unbekannte nicht.
- Eine Unbekannte beim Wert $0$: Der Summand $0 \cdot P(Y=0)$ fällt im Erwartungswert weg. Fehlt diese Wahrscheinlichkeit, liefert die Erwartungswertgleichung die andere Unbekannte direkt.

{% include check-anker.html nummer="5" %}
