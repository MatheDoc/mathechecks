---
layout: null
permalink: /lernbereiche/analysis/produktlebenszyklus/fehlerloesungen/05-integrale-gemischt.html
fehlvorstellung: "Der Zeitpunkt, zu dem ein Gesamtabsatz erreicht ist, wird über den monatlichen Absatz a(z) statt über das Integral bestimmt."
---
## Aufgabe

Ein Start-up bringt einen Fahrradcomputer auf den Markt. Sein monatlicher Absatz wird beschrieben durch

$$
a(t)=(-t^2+15t)\cdot e^{-0{,}3t} \qquad (t \text{ in Monaten},\ a(t) \text{ in ME/Monat}).
$$

Bestimme den Zeitpunkt, zu dem seit der Markteinführung insgesamt 10 ME abgesetzt sind.

## Fehlerhafte Lösung

Gesucht ist der Zeitpunkt $z$, zu dem der Absatz 10 ME erreicht:

$$
a(z)=10 \quad\Leftrightarrow\quad (-z^2+15z)\cdot e^{-0{,}3z}=10
$$

Mit dem Rechner: $z_1\approx 0{,}94$ und $z_2\approx 5{,}52$. Die 10 ME werden zum ersten Mal bei $z_1$ erreicht.

Nach ca. 0,94 Monaten sind insgesamt 10 ME abgesetzt.

## Auflösung

**Fehler:** Der monatliche Absatz wurde mit dem Gesamtabsatz verwechselt. $a(z)=10$ bedeutet: Zum Zeitpunkt $z$ werden 10 ME *pro Monat* abgesetzt. Der Gesamtabsatz seit der Markteinführung ist die Fläche unter dem Graphen von $0$ bis $z$, also ein Integral.

**Richtig:**

$$
\int_0^{z} a(t)\,dt=10 \quad\Rightarrow\quad z\approx 1{,}36
$$

Nach ca. 1,36 Monaten sind insgesamt 10 ME abgesetzt.

**Ohne Rechnung erkennbar:** Bis $z_1\approx 0{,}94$ liegt der monatliche Absatz unter 10 ME/Monat. In weniger als einem Monat werden dann weniger als $0{,}94\cdot 10=9{,}4$ ME abgesetzt, nicht 10 ME (tatsächlich $\int_0^{0{,}94} a(t)\,dt\approx 5{,}28$ ME). Außerdem liefert $a(z)=10$ zwei Zeitpunkte, der Gesamtabsatz wächst aber ständig und erreicht 10 ME nur einmal.
