---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/fehlerloesungen/01-quadratisch-erkennen.html
fehlvorstellung: "Wachsende erste Differenzen werden vorschnell als quadratisch gedeutet, ohne die zweiten Differenzen zu prüfen."
---
## Aufgabe

Auf einem See breiten sich Seerosen aus. Jede Woche wird die bedeckte Fläche gemessen. Entscheide, ob die Fläche linear, quadratisch oder weder linear noch quadratisch von der Zeit abhängt.

| Zeit in Wochen | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| bedeckte Fläche in m² | $16$ | $24$ | $36$ | $54$ | $81$ |

## Fehlerhafte Lösung

Die Zeit wächst in gleichen Schritten. Erste Differenzen:

$$24-16=8 \qquad 36-24=12 \qquad 54-36=18 \qquad 81-54=27$$

Die ersten Differenzen sind nicht konstant, also ist der Zusammenhang nicht linear. Die Fläche wächst von Woche zu Woche stärker, also hängt sie quadratisch von der Zeit ab.

## Auflösung

**Fehler:** Aus immer größeren Zuwächsen folgt noch nicht, dass der Zusammenhang quadratisch ist. Dafür müssen die Zuwächse gleichmäßig wachsen, die zweiten Differenzen also konstant sein. Das wurde nicht geprüft.

**Richtig:** Zweite Differenzen bilden:

$$12-8=4 \qquad 18-12=6 \qquad 27-18=9$$

Die zweiten Differenzen sind nicht konstant: Der Zusammenhang ist weder linear noch quadratisch. Tatsächlich wird die Fläche jede Woche mit 1,5 multipliziert, z. B. $16\cdot 1{,}5=24$ und $24\cdot 1{,}5=36$.

**Zusatz:** Die zweite Differenz müsste immer 4 sein. Auf die ersten Differenzen 8 und 12 würden dann 16 und 20 folgen. Nach 3 Wochen wären $36+16=52$ m² bedeckt, nach 4 Wochen $52+20=72$ m², nicht 54 m² und 81 m².
