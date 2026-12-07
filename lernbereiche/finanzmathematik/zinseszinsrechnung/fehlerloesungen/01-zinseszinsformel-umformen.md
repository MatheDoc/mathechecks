---
layout: null
permalink: /lernbereiche/finanzmathematik/zinseszinsrechnung/fehlerloesungen/01-zinseszinsformel-umformen.html
fehlvorstellung: "Der Gesamtzuwachs wird gleichmäßig auf die Jahre verteilt, als würde linear statt mit Zinseszins verzinst."
---
## Aufgabe

Ein Sparer legt $4\,000$ € an. Die Zinsen bleiben auf dem Konto. Nach 8 Jahren beträgt das Guthaben $5\,000$ €. Bestimmen Sie den Zinssatz.

## Fehlerhafte Lösung

Das Kapital ist um $1\,000$ € gewachsen, das sind $\frac{1\,000}{4\,000}=25\,\%$ von $4\,000$ €.

Verteilt auf 8 Jahre ergibt sich ein Zinssatz von

$$
p=\frac{25\,\%}{8}=3{,}125\,\%\approx 3{,}13\,\%.
$$

## Auflösung

**Fehler:** Der Zuwachs von 25 % wurde gleichmäßig auf 8 Jahre verteilt. Das gilt nur, wenn jedes Jahr nur das Anfangskapital verzinst wird. Beim Zinseszins werden die Zinsen mitverzinst, das Kapital wird jedes Jahr mit $q$ multipliziert.

**Richtig:**

$$
\begin{align*}
4\,000\cdot q^8&=5\,000\\
q^8&=1{,}25\\
q&=\sqrt[8]{1{,}25}\approx 1{,}0283
\end{align*}
$$

Der Zinssatz beträgt etwa $2{,}83\,\%$.

**Ohne neue Rechnung erkennbar:** Weil beim Zinseszins auch die Zinsen Zinsen bringen, reicht für 25 % in 8 Jahren ein kleinerer Zinssatz als $25\,\%:8$. Die Probe bestätigt das: $4\,000\cdot 1{,}03125^8\approx 5\,116{,}48$ € statt $5\,000$ €.
