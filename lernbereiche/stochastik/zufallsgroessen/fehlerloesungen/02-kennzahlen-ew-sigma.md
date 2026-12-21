---
layout: null
permalink: /lernbereiche/stochastik/zufallsgroessen/fehlerloesungen/02-kennzahlen-ew-sigma.html
fehlvorstellung: "Die Varianz wird als Standardabweichung angegeben, weil die Wurzel am Ende fehlt."
---
## Aufgabe

Ein Fahrradverleih verdient an einer Stundenmiete 4&nbsp;€ und an einer Tagesmiete 11&nbsp;€. Wird ein Rad beschädigt zurückgegeben, macht der Verleih 10&nbsp;€ Verlust. Die Zufallsgröße $X$ beschreibt den Gewinn pro Ausleihe in €:

| $x_i$        | $-10$    | $4$      | $11$    |
| ------------ | -------- | -------- | ------- |
| $P(X = x_i)$ | $0{,}05$ | $0{,}55$ | $0{,}4$ |

Berechne den Erwartungswert und die Standardabweichung von $X$.

## Fehlerhafte Lösung

$$
\begin{align*}
E(X) &= (-10) \cdot 0{,}05 + 4 \cdot 0{,}55 + 11 \cdot 0{,}4 \\
&= -0{,}5 + 2{,}2 + 4{,}4 \\
&= 6{,}1
\end{align*}
$$

$$
\begin{align*}
\sigma(X) &= (-10-6{,}1)^2 \cdot 0{,}05 + (4-6{,}1)^2 \cdot 0{,}55 + (11-6{,}1)^2 \cdot 0{,}4 \\
&= 259{,}21 \cdot 0{,}05 + 4{,}41 \cdot 0{,}55 + 24{,}01 \cdot 0{,}4 \\
&= 12{,}9605 + 2{,}4255 + 9{,}604 \\
&= 24{,}99
\end{align*}
$$

Der Erwartungswert beträgt 6,10&nbsp;€, die Standardabweichung 24,99&nbsp;€.

## Auflösung

**Fehler bei der Standardabweichung:** Die gewichteten quadrierten Abweichungen sind richtig addiert, aber die Wurzel fehlt. $24{,}99$ ist die Varianz $\sigma^2(X)$ mit der Einheit €², nicht die Standardabweichung. Dahinter steckt die Vorstellung, Varianz und Standardabweichung seien dasselbe. Der Erwartungswert ist richtig.

**Richtig:**

$$
\sigma(X) = \sqrt{24{,}99} \approx 5{,}00
$$

Die Standardabweichung beträgt etwa 5,00&nbsp;€.

**Ohne Rechnung erkennbar:** Kein Wert liegt weiter als $16{,}1$&nbsp;€ vom Erwartungswert $6{,}1$&nbsp;€ entfernt (am weitesten $-10$). Eine Standardabweichung von fast 25&nbsp;€ ist größer als jede mögliche Abweichung und kann deshalb nicht stimmen.
