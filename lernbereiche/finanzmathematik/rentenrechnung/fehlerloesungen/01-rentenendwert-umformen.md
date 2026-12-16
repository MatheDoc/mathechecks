---
layout: null
permalink: /lernbereiche/finanzmathematik/rentenrechnung/fehlerloesungen/01-rentenendwert-umformen.html
fehlvorstellung: "Beim Auflösen nach $q^n$ wird das $-1$ in der Klammer $(q^n-1)$ übergangen, als stünde wie in der Zinseszinsformel nur $q^n$ da."
---
## Aufgabe

Gegeben ist eine vorschüssige Rente mit der Rate $r=1\,800$ € und dem Zinssatz $p=4\,\%$. Bestimme die Laufzeit $n$, nach der der Rentenendwert $64\,000$ € beträgt.

## Fehlerhafte Lösung

$$
\begin{aligned}
64\,000&=\frac{1\,800\cdot 1{,}04\cdot(1{,}04^n-1)}{1{,}04-1}\\
64\,000\cdot 0{,}04&=1\,872\cdot(1{,}04^n-1)\\
\frac{2\,560}{1\,872}&=1{,}04^n\\
1{,}04^n&\approx 1{,}3675\\
n&=\log_{1{,}04}(1{,}3675)\approx 7{,}98
\end{aligned}
$$

Die Laufzeit beträgt etwa 7,98 Jahre.

## Auflösung

**Fehler:** in der dritten Zeile. Nach dem Teilen durch $1\,872$ steht rechts noch $1{,}04^n-1$, nicht $1{,}04^n$. Das $-1$ in der Klammer wurde übergangen, als stünde wie in der Zinseszinsformel nur $q^n$ da.

**Richtig:**

$$
\begin{aligned}
\frac{2\,560}{1\,872}+1&=1{,}04^n\\
1{,}04^n&\approx 2{,}3675\\
n&=\log_{1{,}04}(2{,}3675)\approx 21{,}97
\end{aligned}
$$

Die Laufzeit beträgt etwa 21,97 Jahre.

**Plausibilität:** In knapp 8 Jahren zahlt man höchstens $8\cdot 1\,800=14\,400$ € ein. Die Zinsen können die Lücke bis $64\,000$ € in so kurzer Zeit nicht schließen. Ohne Zinsen bräuchte man $64\,000:1\,800\approx 36$ Raten, mit Zinsen etwas weniger.
