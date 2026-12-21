---
layout: null
permalink: /lernbereiche/stochastik/zufallsgroessen/fehlerloesungen/03-interpretationen.html
fehlvorstellung: "Der Erwartungswert des Gewinns der Spielenden wird ohne Vorzeichenwechsel als Gewinn des Betreibers übernommen."
---
## Aufgabe

Ein Sportverein verkauft beim Stadtfest Lose zu je 2&nbsp;€. Die Zufallsgröße $X$ beschreibt den Gewinn einer Person, die ein Los kauft, in €, also Auszahlung minus Lospreis. Es gilt $E(X)=-0{,}35$ und $\sigma(X)=3{,}10$.

a) Deute den Erwartungswert im Sachzusammenhang.

b) Eine Person gewinnt mit einem Los 3&nbsp;€. Ordne diesen Wert ein.

c) Bestimme den Gewinn, den der Verein bei 800 verkauften Losen im Mittel erzielt.

## Fehlerhafte Lösung

a) Auf lange Sicht beträgt der Gewinn einer Person, die ein Los kauft, im Mittel $-0{,}35$&nbsp;€ pro Los. Sie verliert also im Mittel 0,35&nbsp;€ pro Los; bei einem einzelnen Los kann der Gewinn ganz anders ausfallen.

b) Der Abstand zum Erwartungswert beträgt $3-(-0{,}35)=3{,}35$. Es gilt $3{,}10 < 3{,}35 < 2 \cdot 3{,}10 = 6{,}20$. Der Wert liegt zwischen einer und zwei Standardabweichungen vom Erwartungswert entfernt: eine erhöhte, aber noch übliche Abweichung.

c) Der Verein erzielt pro Los im Mittel den Gewinn $E(X)=-0{,}35$&nbsp;€.

$$
800 \cdot (-0{,}35) = -280
$$

Der Verein macht bei 800 Losen im Mittel 280&nbsp;€ Verlust.

## Auflösung

**Fehler in c):** $X$ ist der Gewinn der Person, die ein Los kauft, nicht der Gewinn des Vereins. Was die Käuferinnen und Käufer im Mittel verlieren, nimmt der Verein im Mittel ein: Sein Gewinn pro Los ist der Gewinn der Käufer mit umgekehrtem Vorzeichen. Dahinter steckt die Vorstellung, der Erwartungswert gelte unabhängig davon, aus wessen Sicht der Gewinn gezählt wird. a) und b) sind richtig.

**Richtig:** Der Gewinn des Vereins pro Los beträgt im Mittel $0{,}35$&nbsp;€.

$$
800 \cdot 0{,}35 = 280
$$

Der Verein erzielt bei 800 Losen im Mittel einen Gewinn von 280&nbsp;€.

**Ohne Rechnung erkennbar:** Der Erwartungswert $E(X)$ ist negativ, die Käufer verlieren also im Mittel Geld. Das Geld bleibt beim Verein, der deshalb im Mittel Gewinn machen muss, nicht Verlust.
