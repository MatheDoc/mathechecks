---
layout: null
permalink: /lernbereiche/finanzmathematik/tilgungsrechnung/fehlerloesungen/04-darlehen-sachaufgaben.html
fehlvorstellung: "Der jährlich zahlbare Betrag wird als Darlehenssumme $K_0$ gedeutet, obwohl er die Annuität $A$ ist; gerechnet wird dann eine Annuität statt der gesuchten Darlehenssumme."
---
## Aufgabe

Ein Fahrradladen will eine eigene Werkstatt einrichten. Er kann acht Jahre lang jährlich höchstens 6 000 € für Zins und Tilgung aufbringen. Welche Darlehenssumme ist bei einem Zinssatz von 4 % möglich?

## Fehlerhafte Lösung

Gegeben: $K_0=6\,000$ €, $p=4$ %, $n=8$. Mit der Annuitätenformel und $1{,}04^8\approx 1{,}36856905$:

$$
\frac{6\,000\cdot 1{,}04^8\cdot 0{,}04}{1{,}04^8-1}\approx\frac{6\,000\cdot 1{,}36856905\cdot 0{,}04}{0{,}36856905}\approx 891{,}17\,\text{€}
$$

Der Fahrradladen kann ein Darlehen von etwa $891{,}17$ € aufnehmen.

## Auflösung

**Fehler:** Die $6\,000$ € wurden als Darlehenssumme $K_0$ eingesetzt. Sie werden aber jedes Jahr gezahlt, sind also die Annuität $A$. Gesucht ist $K_0$. Mit $K_0=6\,000$ € berechnet die Formel die Annuität eines Darlehens über $6\,000$ €, nicht die gesuchte Darlehenssumme.

**Richtig:** Gegeben: $A=6\,000$ €, $p=4$ %, $n=8$. Gesucht: $K_0$.

$$
\begin{aligned}
6\,000&=K_0\cdot\frac{1{,}36856905\cdot 0{,}04}{0{,}36856905}=K_0\cdot 0{,}14852783\\
K_0&=\frac{6\,000}{0{,}14852783}\approx 40\,396{,}47\,\text{€}
\end{aligned}
$$

Der Fahrradladen kann ein Darlehen von etwa $40\,396{,}47$ € aufnehmen.

**Plausibilität:** Wer acht Jahre lang je $6\,000$ € zahlt, also $48\,000$ € insgesamt, kann sich deutlich mehr als eine einzige Jahresrate leihen. Eine Darlehenssumme von $891{,}17$ € wäre mit einer einzigen Zahlung getilgt; die Darlehenssumme muss zwischen $6\,000$ € und $48\,000$ € liegen.
