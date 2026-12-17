---
layout: null
permalink: /lernbereiche/finanzmathematik/zinseszinsrechnung/fehlerloesungen/02-zinseszins-sachaufgaben.html
fehlvorstellung: "Der zuerst genannte Betrag wird als Anfangskapital genommen, auch wenn er erst in der Zukunft gebraucht wird; Anfangskapital und Endkapital werden vertauscht."
---
## Aufgabe

Ein Handwerksbetrieb muss in 6 Jahren eine neue Maschine für $45\,000$ € kaufen. Welchen Betrag muss er heute zu $4\,\%$ anlegen, damit das Geld dann reicht?

## Fehlerhafte Lösung

| $K_0$ | $K_n$ | $p$ | $n$ |
|---|---|---|---|
| $45\,000$ € | gesucht | $4\,\%$ | $6$ |

$$K_6 = 45\,000 \cdot 1{,}04^6 \approx 45\,000 \cdot 1{,}265319 \approx 56\,939{,}36$$

Der Betrieb muss heute etwa $56\,939{,}36$ € anlegen.

## Auflösung

**Fehler:** Schon die Zuordnung in der Tabelle ist falsch. Die $45\,000$ € werden erst in 6 Jahren gebraucht, sie sind also das Kapital $K_6$ am Ende der Anlage, nicht das Anfangskapital. Gesucht ist der Betrag, der heute angelegt wird, also $K_0$. Dass $45\,000$ € als erste Zahl im Text steht, sagt nichts über ihre Rolle.

**Richtig:**

| $K_0$ | $K_n$ | $p$ | $n$ |
|---|---|---|---|
| gesucht | $45\,000$ € | $4\,\%$ | $6$ |

$$
\begin{align*}
45\,000&=K_0\cdot 1{,}04^6\\
K_0&=\frac{45\,000}{1{,}265319}\approx 35\,564{,}15
\end{align*}
$$

Der Betrieb muss heute etwa $35\,564{,}15$ € anlegen.

**Plausibilität:** Bis zum Kauf kommen Zinsen hinzu. Der Betrag, der heute angelegt wird, muss deshalb kleiner sein als die $45\,000$ €, die in 6 Jahren gebraucht werden. Ein Ergebnis über $45\,000$ € kann nicht stimmen.
