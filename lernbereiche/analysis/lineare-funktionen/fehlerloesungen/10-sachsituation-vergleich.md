---
layout: null
permalink: /lernbereiche/analysis/lineare-funktionen/fehlerloesungen/10-sachsituation-vergleich.html
fehlvorstellung: "Das Angebot mit der niedrigeren Grundgebühr gilt als immer günstiger, unabhängig vom Preis je Einheit."
---
## Aufgabe

Zwei Kletterhallen bieten Jahreskarten an:

- Gipfelwerk: 30 € Jahresbeitrag und 9 € pro Besuch.
- Steilwand: 105 € Jahresbeitrag und 6 € pro Besuch.

a) Bestimme die Gleichungen der Funktionen $K_G(x)$ und $K_S(x)$, die die jährlichen Kosten in € in Abhängigkeit von der Anzahl $x$ der Besuche im Jahr angeben.

b) Bestimme die Anzahl der Besuche, bei der beide Hallen gleich teuer sind.

c) Gib an, für welche Anzahl von Besuchen die Steilwand günstiger ist.

## Fehlerhafte Lösung

a) $x$: Anzahl der Besuche im Jahr, $K(x)$: jährliche Kosten in €.

$$K_G(x)=9x+30 \qquad K_S(x)=6x+105$$

b)

$$
\begin{align*}
9x+30 &= 6x+105 \quad | -6x \\
3x+30 &= 105 \quad | -30 \\
3x &= 75 \quad | \div 3 \\
x_S &= 25
\end{align*}
$$

Bei 25 Besuchen kosten beide Hallen $K_G(25)=9\cdot 25+30=255$, also 255 €.

c) Die Steilwand hat den höheren Jahresbeitrag ($105>30$). Sie ist deshalb für keine Anzahl von Besuchen günstiger als Gipfelwerk; bei 25 Besuchen sind beide gleich teuer.

## Auflösung

**Fehler:** In c) wird nur der Jahresbeitrag verglichen. Die Fehlvorstellung: Das Angebot mit der niedrigeren Grundgebühr ist immer günstiger. Der Preis je Besuch ist bei der Steilwand aber um 3 € niedriger. Mit jedem Besuch holt sie also 3 € auf, und nach 25 Besuchen ist der Unterschied von 75 € beim Jahresbeitrag ausgeglichen.

**Richtig:** Testwert $x=30$:

$$K_G(30)=9\cdot 30+30=300 \qquad K_S(30)=6\cdot 30+105=285$$

Für mehr als 25 Besuche im Jahr ist die Steilwand günstiger, für weniger als 25 Besuche Gipfelwerk.

**Plausibilität:** In b) wurde eine Stelle gefunden, an der beide gleich teuer sind. Weil die Preise je Besuch verschieden sind, schneiden sich die Geraden dort, und die Reihenfolge wechselt: Auf einer Seite der Stelle ist Gipfelwerk günstiger, auf der anderen die Steilwand. Wäre die Steilwand nie günstiger, gäbe es keinen Wechsel.
