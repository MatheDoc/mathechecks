---
layout: null
permalink: /lernbereiche/finanzmathematik/rentenrechnung/fehlerloesungen/03-rente-sachaufgaben.html
fehlvorstellung: "Der Betrag, aus dem später Raten entnommen werden, wird als Rentenendwert gedeutet, weil das Geld erst am Ende der Laufzeit aufgebraucht ist; gesucht ist aber der Rentenbarwert."
---
## Aufgabe

Ein Ehepaar möchte im Ruhestand zwölf Jahre lang jeweils am Jahresende 6 000 € von einem Konto abheben; danach soll das Konto leer sein. Das Konto wird mit 2 % pro Jahr verzinst. Welchen Betrag müssen die beiden zu Beginn des Ruhestands auf das Konto einzahlen?

## Fehlerhafte Lösung

„Am Jahresende“ → nachschüssig. Das Geld ist erst nach zwölf Jahren vollständig ausgezahlt → Endwert. Gegeben sind $r=6\,000$ €, $p=2\,\%$ und $n=12$, gesucht ist $R_{12}$.

$$
R_{12}=\frac{6\,000\cdot(1{,}02^{12}-1)}{0{,}02}=6\,000\cdot 13{,}412090\approx 80\,472{,}54\,\text{€}
$$

Das Ehepaar muss etwa 80 472,54 € einzahlen.

## Auflösung

**Fehler:** bei der Einordnung „Endwert“. Gesucht ist der Betrag, der zu Beginn des Ruhestands eingezahlt wird, damit daraus alle Raten gezahlt werden können, also der Wert der Raten heute. Dass das Konto erst nach zwölf Jahren leer ist, macht den Betrag nicht zum Endwert: Der Endwert wäre das Guthaben am Ende, wenn die Raten eingezahlt würden.

**Richtig:** nachschüssig, Barwert, gesucht ist $R_0$.

$$
R_0=\frac{6\,000\cdot(1{,}02^{12}-1)}{1{,}02^{12}\cdot 0{,}02}=\frac{6\,000\cdot 0{,}26824179}{1{,}26824179\cdot 0{,}02}\approx 63\,452{,}05\,\text{€}
$$

Das Ehepaar muss etwa 63 452,05 € einzahlen.

**Plausibilität:** Insgesamt werden $12\cdot 6\,000=72\,000$ € abgehoben. Weil das restliche Geld bis zur Auszahlung Zinsen bringt, muss weniger als 72 000 € eingezahlt werden, nicht mehr.
