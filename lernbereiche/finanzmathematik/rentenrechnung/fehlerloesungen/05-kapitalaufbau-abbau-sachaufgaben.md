---
layout: null
permalink: /lernbereiche/finanzmathematik/rentenrechnung/fehlerloesungen/05-kapitalaufbau-abbau-sachaufgaben.html
fehlvorstellung: "Ein Betrag, der am Ende der Laufzeit noch vorhanden sein soll, wird vorab vom Startkapital abgezogen, als läge er die ganze Zeit unverzinst daneben; er ist aber das Endkapital $E_n$."
---
## Aufgabe

Frau Sommer hat 80 000 € zu 4 % pro Jahr angelegt. Sie möchte acht Jahre lang jeweils am Jahresende denselben Betrag entnehmen; danach sollen noch 20 000 € vorhanden sein. Welchen Betrag kann sie jährlich entnehmen?

## Fehlerhafte Lösung

Die 20 000 € sollen übrig bleiben. Für die Entnahmen stehen also $80\,000-20\,000=60\,000$ € zur Verfügung, die nach acht Jahren aufgebraucht sind. Kapitalabbau, nachschüssig, gesucht ist $r$:

$$
\begin{aligned}
0&=60\,000\cdot 1{,}04^8-\frac{r\cdot(1{,}04^8-1)}{0{,}04}\\
0&=82\,114{,}14-r\cdot 9{,}214226\\
r&=\frac{82\,114{,}14}{9{,}214226}\approx 8\,911{,}67\,\text{€}
\end{aligned}
$$

Frau Sommer kann jährlich etwa 8 911,67 € entnehmen.

## Auflösung

**Fehler:** im Ansatz. Die 20 000 € sind der Betrag, der am Ende der acht Jahre vorhanden sein soll, also das Endkapital $E_8$. Sie dürfen nicht vorab vom Startkapital abgezogen werden: Verzinst wird das ganze Startkapital von 80 000 €.

**Richtig:**

$$
\begin{aligned}
20\,000&=80\,000\cdot 1{,}04^8-\frac{r\cdot(1{,}04^8-1)}{0{,}04}\\
20\,000&=109\,485{,}52-r\cdot 9{,}214226\\
r&=\frac{89\,485{,}52}{9{,}214226}\approx 9\,711{,}67\,\text{€}
\end{aligned}
$$

Frau Sommer kann jährlich etwa 9 711,67 € entnehmen.

**Plausibilität:** In der fehlerhaften Lösung liegen 20 000 € acht Jahre lang unangetastet auf dem Konto. Sie bringen Zinsen, am Ende wären also mehr als 20 000 € vorhanden (etwa 27 371,38 €). Verlangt sind aber nur 20 000 €; Frau Sommer kann deshalb mehr entnehmen.
