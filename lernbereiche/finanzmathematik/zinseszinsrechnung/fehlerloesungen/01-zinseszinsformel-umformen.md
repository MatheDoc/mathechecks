---
layout: null
permalink: /lernbereiche/finanzmathematik/zinseszinsrechnung/fehlerloesungen/01-zinseszinsformel-umformen.html
fehlvorstellung: "Der Gesamtzuwachs wird gleichmäßig auf die Jahre verteilt, als würde linear statt mit Zinseszins verzinst."
---
## Aufgabe

Ein Sparer legt $4\,000$ € an. Die Zinsen bleiben auf dem Konto. Nach 8 Jahren beträgt das Guthaben $5\,000$ €. Bestimme den Zinssatz.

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

**Probe:** Mit dem Zinssatz der fehlerhaften Lösung wächst das Guthaben in 8 Jahren auf $4\,000\cdot 1{,}03125^8\approx 5\,116{,}48$ € statt auf $5\,000$ €. Der Zinssatz ist also zu hoch. Das liegt am Zinseszins: Weil auch die Zinsen Zinsen bringen, reicht für 25 % Zuwachs in 8 Jahren ein kleinerer Zinssatz als $25\,\%:8$.
