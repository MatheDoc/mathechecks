---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/beispiele/06-sachtext-zwei-merkmale.html
---

Ein Grippe-Schnelltest wird an 500 Personen erprobt. Wir betrachten die Ereignisse

- $I$: Eine Person ist infiziert.
- $T$: Der Test einer Person ist positiv.

Die Erprobung ergibt: 20&nbsp;% der Personen sind infiziert. Von den Infizierten erhalten 90&nbsp;% ein positives Testergebnis. 48 der 500 Personen sind nicht infiziert, werden aber positiv getestet.

1. Stelle den Sachverhalt in einer Vier-Felder-Tafel dar.
2. Eine Person wird positiv getestet. Bestimme die Wahrscheinlichkeit, dass sie infiziert ist.
3. Prüfe, ob $I$ und $T$ stochastisch unabhängig sind.
4. Beurteile die Behauptung: „Von den negativ Getesteten sind weniger als 3&nbsp;% infiziert.“

**Angaben zuordnen.** Entscheidend ist, worauf sich ein Anteil bezieht:

- „20&nbsp;% der Personen sind infiziert“ betrifft alle Personen: $P(I)=0{,}2$.
- „Von den Infizierten …“ betrifft nur die Infizierten, es ist eine bedingte Wahrscheinlichkeit: $P_I(T)=0{,}9$.
- „48 der 500 Personen sind nicht infiziert, werden aber positiv getestet“ betrifft alle Personen und beide Merkmale: $P(\overline{I}\cap T)=\frac{48}{500}=0{,}096$.

**1. Vier-Felder-Tafel.** Die bedingte Wahrscheinlichkeit steht nicht in der Tafel, wir rechnen sie mit der Pfadmultiplikationsregel in ein inneres Feld um:

$$
P(I\cap T)=P(I)\cdot P_I(T)=0{,}2\cdot 0{,}9=0{,}18.
$$

Die übrigen Felder ergeben sich über die Zeilen- und Spaltensummen, z. B. $P(I\cap\overline{T})=0{,}2-0{,}18=0{,}02$ und $P(T)=0{,}18+0{,}096=0{,}276$:

|                | $I$      | $\overline{I}$ | $\Sigma$  |
| -------------- | -------- | -------------- | --------- |
| $T$            | $0{,}18$ | $0{,}096$      | $0{,}276$ |
| $\overline{T}$ | $0{,}02$ | $0{,}704$      | $0{,}724$ |
| $\Sigma$       | $0{,}2$  | $0{,}8$        | $1$       |
{: .vft-table}

**2. Infiziert bei positivem Test.** Gesucht ist $P_T(I)$, die Bedingung ist $T$:

$$
P_T(I)=\frac{P(I\cap T)}{P(T)}=\frac{0{,}18}{0{,}276}\approx 0{,}6522.
$$

Nur etwa 65,22&nbsp;% der positiv Getesteten sind tatsächlich infiziert, obwohl der Test 90&nbsp;% der Infizierten erkennt.

**3. Unabhängigkeit.**

$$
P(I)\cdot P(T)=0{,}2\cdot 0{,}276=0{,}0552\neq 0{,}18=P(I\cap T).
$$

$I$ und $T$ sind stochastisch abhängig. Das Testergebnis hängt also mit der Infektion zusammen, wie es bei einem brauchbaren Test sein soll.

**4. Behauptung.** Gesucht ist der Anteil der Infizierten unter den negativ Getesteten, also $P_{\overline{T}}(I)$:

$$
P_{\overline{T}}(I)=\frac{P(I\cap\overline{T})}{P(\overline{T})}=\frac{0{,}02}{0{,}724}\approx 0{,}0276.
$$

Mit etwa 2,76&nbsp;% liegt der Anteil unter 3&nbsp;%. Die Behauptung ist richtig.
