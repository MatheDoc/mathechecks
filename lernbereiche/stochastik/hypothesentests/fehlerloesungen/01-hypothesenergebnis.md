---
layout: null
permalink: /lernbereiche/stochastik/hypothesentests/fehlerloesungen/01-hypothesenergebnis.html
fehlvorstellung: "Die Wahrscheinlichkeit für den Fehler 2. Art wird mit dem Anteil p₀ der Nullhypothese berechnet statt mit dem tatsächlichen Anteil p₁."
---
## Aufgabe

Bei einem Streamingdienst kündigen bisher 30 % der Neukunden im ersten Monat. Nach Einführung eines Willkommensrabatts vermutet der Anbieter, dass dieser Anteil gesunken ist. Dazu werden 120 Neukunden zufällig ausgewählt. Kündigen höchstens 27 von ihnen im ersten Monat, geht der Anbieter von einem gesunkenen Anteil aus. In der Stichprobe kündigen 31 Neukunden.

Entscheide über die Nullhypothese und bestimme die Wahrscheinlichkeiten für den Fehler 1. Art und für den Fehler 2. Art, wenn der Anteil tatsächlich auf 20 % gesunken ist.

## Fehlerhafte Lösung

$X$ ist die Anzahl der Kündigungen unter 120 Neukunden.

| Nullhypothese | Gegenhypothese |
|---|---|
| $H_0: p\geq 0{,}3$ | $H_1: p<0{,}3$ |
| $A=\\{28,29,\ldots,120\\}$ | $\overline{A}=\\{0,1,\ldots,27\\}$ |

*Entscheidung:* Da $31\in A$, wird $H_0$ beibehalten: Der Anbieter geht weiterhin von 30 % aus.

*Fehler 1. Art:*

$$
P(X\leq 27)=\operatorname{Bcd}(0;27;120;0{,}3)=0{,}0425
$$

*Fehler 2. Art:* Der Anbieter bleibt bei 30 %, obwohl der Anteil auf 20 % gesunken ist.

$$
P(X\geq 28)=\operatorname{Bcd}(28;120;120;0{,}3)=0{,}9575
$$

## Auflösung

**Fehler:** Die Wahrscheinlichkeit für den Fehler 2. Art wurde mit $p=0{,}3$ berechnet. Ein Fehler 2. Art setzt aber voraus, dass $H_1$ wahr ist; gerechnet wird deshalb mit dem tatsächlichen Anteil $p_1=0{,}2$. Mit $p_0=0{,}3$ erhält man die Wahrscheinlichkeit, $H_0$ zu Recht beizubehalten, also gerade $1-0{,}0425$.

**Richtig:**

$$
P(X\geq 28)=\operatorname{Bcd}(28;120;120;0{,}2)=0{,}2098
$$

**Plausibilität:** Beträgt der Anteil tatsächlich 20 %, kündigen im Mittel $120\cdot 0{,}2=24$ Neukunden, und das liegt im Ablehnungsbereich. Der Test erkennt den gesunkenen Anteil also meistens; eine Fehlerwahrscheinlichkeit von fast 1 kann nicht stimmen. Auffällig ist auch, dass sich die beiden Fehlerwahrscheinlichkeiten genau zu 1 ergänzen.
