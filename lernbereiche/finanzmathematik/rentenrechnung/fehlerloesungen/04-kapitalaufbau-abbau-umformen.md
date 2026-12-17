---
layout: null
permalink: /lernbereiche/finanzmathematik/rentenrechnung/fehlerloesungen/04-kapitalaufbau-abbau-umformen.html
fehlvorstellung: "Das Startkapital wird im Endkapital nicht aufgezinst, als stünde es am Ende der Laufzeit noch mit seinem ursprünglichen Wert auf dem Konto: $E_n=K_0+R_n$ statt $E_n=K_0\\cdot q^n+R_n$."
---
## Aufgabe

Ein Konto wird mit 3 % pro Jahr verzinst. Zehn Jahre lang werden jeweils am Jahresanfang 1 500 € eingezahlt. Am Ende des zehnten Jahres sollen 28 000 € auf dem Konto sein. Bestimme das nötige Startkapital $K_0$.

## Fehlerhafte Lösung

Kapitalaufbau mit vorschüssigen Zahlungen:

$$
\begin{aligned}
\overline{R}_{10}&=\frac{1\,500\cdot 1{,}03\cdot(1{,}03^{10}-1)}{0{,}03}\approx 17\,711{,}69\\
28\,000&=K_0+17\,711{,}69\\
K_0&=28\,000-17\,711{,}69=10\,288{,}31
\end{aligned}
$$

Das Startkapital muss 10 288,31 € betragen.

## Auflösung

**Fehler:** in der zweiten Zeile. Das Startkapital liegt zehn Jahre auf dem Konto und wird verzinst; im Ansatz muss deshalb $K_0\cdot 1{,}03^{10}$ stehen, nicht $K_0$. Gerechnet wurde so, als hätte das Startkapital am Ende noch seinen ursprünglichen Wert.

**Richtig:**

$$
\begin{aligned}
28\,000&=K_0\cdot 1{,}03^{10}+17\,711{,}69\\
K_0\cdot 1{,}03^{10}&=10\,288{,}31\\
K_0&=\frac{10\,288{,}31}{1{,}343916}\approx 7\,655{,}47
\end{aligned}
$$

Das Startkapital muss etwa 7 655,47 € betragen.

**Plausibilität:** Die 10 288,31 € sind der Betrag, der am Ende neben den Raten noch fehlt. Ein Startkapital, das heute eingezahlt wird, bringt bis dahin aber selbst Zinsen. Es muss also kleiner sein als 10 288,31 €.
