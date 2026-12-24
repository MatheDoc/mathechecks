---
layout: null
permalink: /lernbereiche/stochastik/binomialverteilung/fehlerloesungen/08-kennzahlen-sigma.html
fehlvorstellung: "Der Quotient aus σ² und μ wird als Trefferwahrscheinlichkeit p gedeutet, obwohl er die Gegenwahrscheinlichkeit 1 − p angibt."
---
## Aufgabe

In den Bussen einer Stadt werden an einem Tag Fahrgäste kontrolliert. Die Zufallsgröße $X$ gibt die Anzahl der Fahrgäste ohne gültigen Fahrschein an. Sie ist binomialverteilt mit dem Erwartungswert 24 und der Standardabweichung 4,8. Berechne, mit welcher Wahrscheinlichkeit ein Fahrgast keinen gültigen Fahrschein hat und wie viele Fahrgäste kontrolliert werden.

## Fehlerhafte Lösung

Gegeben sind $\mu=24$ und $\sigma=4{,}8$.

**Wahrscheinlichkeit:**

$$
\begin{align*}
4{,}8^2 &= 24\cdot p\\
23{,}04 &= 24\cdot p \quad |:24\\
p &= 0{,}96
\end{align*}
$$

**Anzahl der Fahrgäste:**

$$
n=\frac{\mu}{p}=\frac{24}{0{,}96}=25
$$

**Antwort:** Ein Fahrgast hat mit einer Wahrscheinlichkeit von 96 % keinen gültigen Fahrschein. Es werden 25 Fahrgäste kontrolliert.

## Auflösung

a) **Fehler beim Ansatz für $p$:** In $\sigma^2=n\cdot p\cdot (1-p)$ wird $n\cdot p$ durch $\mu$ ersetzt. Übrig bleibt der Faktor $1-p$, nicht $p$. Die berechnete Zahl 0,96 ist also die Wahrscheinlichkeit dafür, dass ein Fahrgast einen gültigen Fahrschein hat.

b) **Richtig:**

$$
\begin{align*}
4{,}8^2 &= 24\cdot (1-p)\\
23{,}04 &= 24\cdot (1-p) \quad |:24\\
0{,}96 &= 1-p\\
p &= 0{,}04\\
n &= \frac{24}{0{,}04}=600
\end{align*}
$$

Ein Fahrgast hat mit einer Wahrscheinlichkeit von 4 % keinen gültigen Fahrschein. Es werden 600 Fahrgäste kontrolliert.

c) **Plausibilität:** Mit $p=0{,}96$ wäre fast jeder Fahrgast ohne gültigen Fahrschein unterwegs. Das ist unrealistisch, die meisten haben einen Fahrschein.
