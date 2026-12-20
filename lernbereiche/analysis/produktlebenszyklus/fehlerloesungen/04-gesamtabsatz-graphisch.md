---
layout: null
permalink: /lernbereiche/analysis/produktlebenszyklus/fehlerloesungen/04-gesamtabsatz-graphisch.html
fehlvorstellung: "Beim Abschätzen mit Rechtecken werden die Funktionswerte (Höhen) addiert, ohne sie mit der Breite der Rechtecke zu multiplizieren."
---
## Aufgabe

Ein Getränkehersteller bringt eine neue Eisteesorte auf den Markt. Ihr wöchentlicher Absatz wird beschrieben durch

$$
a(t)=0{,}5te^{-0{,}05t}+2
$$

($t$ in Wochen seit der Markteinführung, $a(t)$ in ME/Woche). Auf $[0;16]$ steigt $a$.

Bestimme mit vier Rechtecken der Breite 4 Wochen eine Obergrenze für den Gesamtabsatz in den ersten 16 Wochen.

## Fehlerhafte Lösung

Weil $a$ auf $[0;16]$ steigt, liegen Rechtecke mit der Höhe am rechten Rand über dem Graphen. Mit $a(4)\approx 3{,}6$, $a(8)\approx 4{,}7$, $a(12)\approx 5{,}3$ und $a(16)\approx 5{,}6$ gilt

$$
\int_0^{16} a(t)\,dt<a(4)+a(8)+a(12)+a(16)\approx 3{,}6+4{,}7+5{,}3+5{,}6=19{,}2\text{ ME}
$$

In den ersten 16 Wochen werden höchstens ca. 19,2 ME abgesetzt.

## Auflösung

**Fehler:** Es wurden nur die Höhen der Rechtecke addiert. Ein Rechteck hat aber den Flächeninhalt Breite mal Höhe, hier 4 Wochen mal ME/Woche. Die Summe der Funktionswerte wäre nur dann eine Näherung für die Fläche, wenn jedes Rechteck genau eine Woche breit wäre.

**Richtig:**

$$
\int_0^{16} a(t)\,dt<4\cdot 3{,}6+4\cdot 4{,}7+4\cdot 5{,}3+4\cdot 5{,}6=76{,}8\text{ ME}
$$

In den ersten 16 Wochen werden höchstens ca. 76,8 ME abgesetzt. (Mit dem Rechner: $\int_0^{16} a(t)\,dt\approx 70{,}24$ ME.)

**Ohne Rechtecke erkennbar:** Wegen $a(0)=2$ und weil $a$ steigt, werden in jeder Woche mindestens 2 ME abgesetzt, in 16 Wochen also mindestens $16\cdot 2=32$ ME. Eine Obergrenze von 19,2 ME kann deshalb nicht stimmen.
