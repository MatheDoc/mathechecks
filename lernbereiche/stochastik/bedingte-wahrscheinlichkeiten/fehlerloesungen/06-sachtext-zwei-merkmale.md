---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/fehlerloesungen/06-sachtext-zwei-merkmale.html
fehlvorstellung: "Der Anteil einer Gruppe („Von den Gästen mit Wohnmobil …“) wird als Anteil aller gelesen und direkt als inneres Feld in die Vier-Felder-Tafel eingetragen."
---
## Aufgabe

Auf einem Campingplatz reisen 60 % der Gäste mit dem Wohnmobil an, die übrigen mit dem Zelt. Von den Gästen mit Wohnmobil bleiben 30 % länger als eine Woche. Insgesamt bleiben 34 % der Gäste länger als eine Woche. Wir betrachten die Ereignisse

- $A$: Ein Gast reist mit dem Wohnmobil an.
- $B$: Ein Gast bleibt länger als eine Woche.

a) Stelle den Sachverhalt in einer Vier-Felder-Tafel dar.

b) Ein Gast bleibt länger als eine Woche. Bestimme die Wahrscheinlichkeit, dass er mit dem Wohnmobil angereist ist.

## Fehlerhafte Lösung

a) Aus dem Text folgt $P(A)=0{,}6$, $P(B)=0{,}34$ und $P(A\cap B)=0{,}3$. Die übrigen Felder ergeben sich über die Zeilen- und Spaltensummen:

|                | $A$ | $\overline{A}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $B$ | $0{,}3$ | $0{,}04$ | $0{,}34$ |
| $\overline{B}$ | $0{,}3$ | $0{,}36$ | $0{,}66$ |
| $\Sigma$ | $0{,}6$ | $0{,}4$ | $1$ |
{: .vft-table}


b) $P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{0{,}3}{0{,}34}\approx 0{,}8824$. Der Gast ist mit einer Wahrscheinlichkeit von etwa 88,24 % mit dem Wohnmobil angereist.

## Auflösung

**Fehler in Teil a) der vorgegebenen Lösung:** Die 30 % beziehen sich nur auf die Gäste **mit Wohnmobil**, nicht auf alle Gäste. Die Angabe ist also die bedingte Wahrscheinlichkeit $P_A(B)=0{,}3$ und gehört nicht direkt in die Tafel. Der Rechenweg in Teil b) ist richtig, er verwendet aber den falschen Wert.

**Richtig:** $P(A\cap B)=P(A)\cdot P_A(B)=0{,}6\cdot 0{,}3=0{,}18$. Damit lautet die Tafel

|                | $A$ | $\overline{A}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $B$ | $0{,}18$ | $0{,}16$ | $0{,}34$ |
| $\overline{B}$ | $0{,}42$ | $0{,}24$ | $0{,}66$ |
| $\Sigma$ | $0{,}6$ | $0{,}4$ | $1$ |
{: .vft-table}


und es gilt $P_B(A)=\frac{0{,}18}{0{,}34}\approx 0{,}5294$. Der Gast ist mit einer Wahrscheinlichkeit von etwa 52,94 % mit dem Wohnmobil angereist.

**Zur Kontrolle:** Aus der fehlerhaften Tafel folgt $P_A(B)=\frac{0{,}3}{0{,}6}=0{,}5$. Danach würde die Hälfte der Gäste mit Wohnmobil länger als eine Woche bleiben, im Text sind es aber 30 %. Die richtige Tafel liefert $\frac{0{,}18}{0{,}6}=0{,}3$.
