---
layout: null
permalink: /lernbereiche/finanzmathematik/tilgungsrechnung/fehlerloesungen/02-annuitaetenformeln-umformen.html
fehlvorstellung: "In $A=T_1\\cdot q^n$ werden die Zinsen des ersten Jahres statt der Tilgung $T_1$ eingesetzt."
---
## Aufgabe

Ein Handwerksbetrieb finanziert eine neue Maschine mit einem Annuitätendarlehen über $80\,000$ € zu $4\,\%$. Die jährliche Annuität beträgt $12\,000$ €. Berechne die Laufzeit des Darlehens.

## Fehlerhafte Lösung

Im ersten Jahr fallen $80\,000\cdot 0{,}04=3\,200$ € an. Mit $A=T_1\cdot q^n$:

$$
\begin{aligned}
12\,000&=3\,200\cdot 1{,}04^n\\
1{,}04^n&=3{,}75\\
n&=\log_{1{,}04}(3{,}75)\approx 33{,}70
\end{aligned}
$$

Die Laufzeit beträgt etwa 33,70 Jahre.

## Auflösung

**Fehler:** Für $T_1$ wurden die Zinsen des ersten Jahres eingesetzt. Die 3 200 € sind der Zinsanteil der ersten Annuität; $T_1$ ist der Teil, der die Schuld verringert, also die Annuität minus die Zinsen.

**Richtig:** $T_1=12\,000-3\,200=8\,800$ €, also

$$
\begin{aligned}
12\,000&=8\,800\cdot 1{,}04^n\\
1{,}04^n&=\frac{12\,000}{8\,800}\approx 1{,}3636\\
n&=\log_{1{,}04}(1{,}3636)\approx 7{,}91
\end{aligned}
$$

Die Laufzeit beträgt etwa 7,91 Jahre.

**Plausibilität:** Die Zinsen sind im ersten Jahr am höchsten und sinken danach. Der Betrieb tilgt also jedes Jahr mindestens $12\,000-3\,200=8\,800$ € und ist nach spätestens $80\,000:8\,800\approx 9{,}09$ Jahren schuldenfrei. Auch grob: In 33,70 Jahren würde er über 400 000 € zahlen, das Fünffache der Darlehenssumme, obwohl die Zinsen höchstens 3 200 € im Jahr betragen.
