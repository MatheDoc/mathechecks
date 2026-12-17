---
layout: null
permalink: /lernbereiche/finanzmathematik/zinseszinsrechnung/fehlerloesungen/04-kapitalvergleich-einmalzahlungen.html
fehlvorstellung: "Bei einem Angebot mit einer sofortigen und einer späteren Zahlung wird die Summe beider Zahlungen abgezinst, als käme alles erst zum späteren Zeitpunkt; die sofortige Zahlung wird dabei zu Unrecht mit abgezinst."
---
## Aufgabe

Herr Kaya verkauft seinen Wohnwagen. Drei Interessenten machen folgende Angebote:

- Angebot A: $10\,800$ € sofort.
- Angebot B: $4\,000$ € sofort und $8\,000$ € in 3 Jahren.
- Angebot C: $12\,000$ € in 3 Jahren.

Für welches Angebot sollte sich Herr Kaya entscheiden, wenn ein Zinssatz von $5\,\%$ zugrunde gelegt wird?

## Fehlerhafte Lösung

Barwerte mit $q=1{,}05$:

$$
\begin{aligned}
B_A &= 10\,800\,\text{€}\\
B_B &= \frac{4\,000+8\,000}{1{,}05^3}=\frac{12\,000}{1{,}05^3}\approx 10\,366{,}05\,\text{€}\\
B_C &= \frac{12\,000}{1{,}05^3}\approx 10\,366{,}05\,\text{€}
\end{aligned}
$$

Herr Kaya bekommt das Geld und wählt den höchsten Barwert. Er sollte sich für Angebot A entscheiden.

## Auflösung

**Fehler:** Beim Barwert von Angebot B wurde die Summe beider Zahlungen abgezinst. Die $4\,000$ € werden aber sofort gezahlt, ihr Barwert ist der Betrag selbst. Abgezinst werden darf nur die Zahlung, die erst in 3 Jahren kommt. Jede Zahlung wird einzeln mit ihrem eigenen Zeitpunkt abgezinst.

**Richtig:**

$$
B_B = 4\,000+\frac{8\,000}{1{,}05^3}\approx 4\,000+6\,910{,}70=10\,910{,}70\,\text{€}
$$

Angebot B hat mit etwa $10\,910{,}70$ € den höchsten Barwert (A: $10\,800$ €, C: $10\,366{,}05$ €). Herr Kaya sollte sich für Angebot B entscheiden.

**Plausibilität:** Angebot B und Angebot C bringen beide $12\,000$ €. Bei C kommt alles erst in 3 Jahren, bei B kommt ein Teil schon sofort. B muss deshalb mehr wert sein als C; in der fehlerhaften Lösung sind beide gleich viel wert.
