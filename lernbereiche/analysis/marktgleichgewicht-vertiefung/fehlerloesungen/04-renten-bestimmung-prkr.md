---
layout: null
permalink: /lernbereiche/analysis/marktgleichgewicht-vertiefung/fehlerloesungen/04-renten-bestimmung-prkr.html
fehlvorstellung: "Das Integral über die Nachfragefunktion wird schon für die Konsumentenrente gehalten, der Umsatz wird nicht abgezogen."
---
## Aufgabe

Auf einem Markt gilt $p_N(x)=-0{,}02x^2+50$ und $p_A(x)=0{,}6x+14$ ($x$ in ME, $p$ in GE/ME). Das Marktgleichgewicht liegt bei $(30\mid 32)$. Berechne die Konsumentenrente und deute sie.

## Fehlerhafte Lösung

Die Konsumentenrente ist die Fläche unter dem Graphen von $p_N$ bis zur Gleichgewichtsmenge:

$$
\begin{aligned}
KR&=\int_0^{30}\left(-0{,}02x^2+50\right)dx\\
&=\left[-\frac{0{,}02}{3}x^3+50x\right]_0^{30}\\
&=-180+1\,500=1\,320
\end{aligned}
$$

Die Konsumenten sparen im Marktgleichgewicht insgesamt 1 320 GE.

## Auflösung

**Fehler:** Das Integral gibt die gesamte Zahlungsbereitschaft an, also den Betrag, den die Konsumenten höchstens bezahlt hätten. Gespart wird nur, was davon nach dem Bezahlen übrig bleibt. Der Umsatz wurde nicht abgezogen.

**Richtig:** $KR=1\,320-30\cdot 32=1\,320-960=360$. Die Konsumenten, die mehr als 32 GE/ME bezahlt hätten, sparen insgesamt 360 GE.

**Ohne Integral erkennbar:** Der Höchstpreis beträgt 50 GE/ME, bezahlt werden 32 GE/ME. Pro ME werden also höchstens 18 GE gespart, bei 30 ME höchstens $30\cdot 18=540$ GE. 1 320 GE sind also zu viel.
