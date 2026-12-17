---
layout: null
permalink: /lernbereiche/finanzmathematik/rentenrechnung/fehlerloesungen/02-rentenbarwert-umformen.html
fehlvorstellung: "Beim Auflösen nach $n$ wird der Faktor $q^n$ im Nenner übergangen und wie beim Rentenendwert nach $q^n$ aufgelöst, als stünde $q^n$ nur an einer Stelle."
---
## Aufgabe

Gegeben ist eine vorschüssige Rente mit dem Rentenbarwert $\overline{R}_0=20\,000$ €, der Rate $r=2\,400$ € und dem Zinssatz $p=4\,\%$. Bestimme die Laufzeit $n$.

## Fehlerhafte Lösung

$$
\begin{aligned}
20\,000&=\frac{2\,400\cdot 1{,}04\cdot(1{,}04^n-1)}{1{,}04^n\cdot 0{,}04}\\
20\,000\cdot 0{,}04&=2\,496\cdot(1{,}04^n-1)\\
\frac{800}{2\,496}+1&=1{,}04^n\\
1{,}04^n&\approx 1{,}3205\\
n&=\log_{1{,}04}(1{,}3205)\approx 7{,}09
\end{aligned}
$$

Die Laufzeit beträgt etwa 7,09 Jahre.

## Auflösung

**Fehler:** in der zweiten Zeile. Die Gleichung wurde nur mit $0{,}04$ multipliziert, der Faktor $1{,}04^n$ im Nenner ist verschwunden. Gerechnet wurde so, als wäre der Rentenendwert gegeben, bei dem $q^n$ nur an einer Stelle steht. Beim Barwert steht $q^n$ im Zähler und im Nenner, die Gleichung muss mit dem ganzen Nenner $1{,}04^n\cdot 0{,}04$ multipliziert werden.

**Richtig:**

$$
\begin{aligned}
20\,000\cdot 0{,}04\cdot 1{,}04^n&=2\,496\cdot 1{,}04^n-2\,496\\
800\cdot 1{,}04^n-2\,496\cdot 1{,}04^n&=-2\,496\\
-1\,696\cdot 1{,}04^n&=-2\,496\\
1{,}04^n&=\frac{2\,496}{1\,696}\approx 1{,}4717\\
n&=\log_{1{,}04}(1{,}4717)\approx 9{,}85
\end{aligned}
$$

Die Laufzeit beträgt etwa 9,85 Jahre.

**Plausibilität:** Ohne Zinsen reichen 20 000 € für $20\,000:2\,400\approx 8{,}33$ Raten. Weil das restliche Geld bis zur Auszahlung Zinsen bringt, reicht es für mehr Raten, nicht für weniger. Eine Laufzeit von etwa 7 Jahren ist deshalb zu kurz.
