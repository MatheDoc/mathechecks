---
layout: null
permalink: /lernbereiche/finanzmathematik/rentenrechnung/fehlerloesungen/06-kapitalvergleich-renten.html
fehlvorstellung: "Eine später beginnende nachschüssige Rente wird um so viele Jahre zusätzlich abgezinst, wie bis zur ersten Rate vergehen; der Rentenbarwert $R_0$ liegt aber schon ein Jahr vor der ersten Rate, abgezinst wird also ein Jahr weniger."
---
## Aufgabe

Frau Demir verkauft ihre Physiotherapiepraxis. Zwei Interessenten machen Angebote:

- Angebot A: 480 000 € sofort.
- Angebot B: 10 Jahreszahlungen von je 68 000 €, die erste Zahlung am Ende des 4. Jahres.

Für welches Angebot sollte sich Frau Demir bei einem Zinssatz von 4 % entscheiden?

## Fehlerhafte Lösung

Angebot A hat den Barwert $B_A=480\,000$ €.

Angebot B ist eine nachschüssige Rente mit $r=68\,000$ € und $n=10$:

$$
R_0=\frac{68\,000\cdot(1{,}04^{10}-1)}{1{,}04^{10}\cdot 0{,}04}\approx 551\,540{,}91\,\text{€}
$$

Die erste Rate kommt erst am Ende des 4. Jahres, die Rente beginnt also 4 Jahre später. Deshalb wird zusätzlich mit $1{,}04^4$ abgezinst:

$$
B_B=\frac{551\,540{,}91}{1{,}04^4}\approx 471\,459{,}48\,\text{€}
$$

Angebot A hat den höheren Barwert. Frau Demir sollte Angebot A annehmen.

## Auflösung

**Fehler:** beim zusätzlichen Abzinsen. Der Rentenbarwert $R_0$ gibt den Wert der Rente ein Jahr vor der ersten Rate an, hier also am Ende des 3. Jahres. Von dort aus sind es nur 3 Jahre bis heute; abgezinst wird mit $1{,}04^3$, nicht mit $1{,}04^4$.

**Richtig:**

$$
B_B=\frac{551\,540{,}91}{1{,}04^3}\approx 490\,317{,}86\,\text{€}
$$

Angebot B hat mit 490 317,86 € den höheren Barwert. Frau Demir sollte Angebot B annehmen.

**Plausibilität:** Käme die erste Rate schon am Ende des 1. Jahres, wäre es eine gewöhnliche nachschüssige Rente mit dem Barwert $R_0$; zusätzlich abgezinst würde mit $q^0$, also gar nicht. Die fehlerhafte Lösung hätte hier mit $q^1$ abgezinst. Der Exponent ist also immer um 1 kleiner als das Jahr der ersten Rate.
