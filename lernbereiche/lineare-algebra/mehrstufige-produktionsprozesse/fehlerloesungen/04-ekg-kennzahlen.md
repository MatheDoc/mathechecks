---
layout: null
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/fehlerloesungen/04-ekg-kennzahlen.html
fehlvorstellung: "Die variablen Stückkosten werden als Summe der Kostenvektoren der drei Stufen berechnet, ohne die Kosten mit den Produktionsmatrizen auf die Endprodukte umzurechnen."
---
## Aufgabe

Eine Kerzenmanufaktur fertigt aus den Wachsen R1 und R2 die Rohlinge Z1 und Z2 und daraus die Kerzen E1 und E2. Gegeben sind

$$
RE = \begin{pmatrix} 5 & 3 \\ 4 & 3 \end{pmatrix}, \quad
ZE = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}
$$

sowie die Kosten in GE/ME $\vec{k}_R = \begin{pmatrix} 4 & 3 \end{pmatrix}$ der Wachse, $\vec{k}_Z = \begin{pmatrix} 6 & 5 \end{pmatrix}$ der Fertigung der Rohlinge und $\vec{k}_E = \begin{pmatrix} 8 & 7 \end{pmatrix}$ der Fertigung der Kerzen. Die Kerzen werden für $\vec{p} = \begin{pmatrix} 90 & 60 \end{pmatrix}$ GE/ME verkauft; hergestellt und verkauft werden 30 ME E1 und 50 ME E2 (Produktionsvektor $\vec{m}$). Berechne die variablen Stückkosten und den Deckungsbeitrag.

## Fehlerhafte Lösung

Variable Stückkosten:

$$
\vec{k}_v = \vec{k}_R + \vec{k}_Z + \vec{k}_E
= \begin{pmatrix} 4 & 3 \end{pmatrix} + \begin{pmatrix} 6 & 5 \end{pmatrix} + \begin{pmatrix} 8 & 7 \end{pmatrix}
= \begin{pmatrix} 18 & 15 \end{pmatrix}
$$

Stückdeckungsbeiträge und Deckungsbeitrag:

$$
\begin{align*}
\vec{db} &= \vec{p} - \vec{k}_v = \begin{pmatrix} 72 & 45 \end{pmatrix} \\
DB &= \vec{db} \cdot \vec{m} = 72 \cdot 30 + 45 \cdot 50 = 4\,410
\end{align*}
$$

Der Deckungsbeitrag beträgt 4 410 GE.

## Auflösung

**Fehler bei den variablen Stückkosten:** Die drei Kostenvektoren werden einfach addiert. Sie gehören aber zu verschiedenen Gütern: $\vec{k}_R$ gilt je ME Wachs, $\vec{k}_Z$ je ME Rohling und nur $\vec{k}_E$ je ME Kerze. Dass die Vektoren hier gleich lang sind, ist Zufall. Erst die Produktionsmatrizen rechnen die Kosten auf 1 ME Endprodukt um: Eine Kerze E1 braucht z. B. 5 ME R1 und 4 ME R2, nicht je 1 ME.

**Richtig:**

$$
\begin{align*}
\vec{k}_v &= \vec{k}_R \cdot RE + \vec{k}_Z \cdot ZE + \vec{k}_E \\
&= \begin{pmatrix} 32 & 21 \end{pmatrix} + \begin{pmatrix} 17 & 11 \end{pmatrix} + \begin{pmatrix} 8 & 7 \end{pmatrix}
= \begin{pmatrix} 57 & 39 \end{pmatrix} \\
\vec{db} &= \vec{p} - \vec{k}_v = \begin{pmatrix} 33 & 21 \end{pmatrix} \\
DB &= 33 \cdot 30 + 21 \cdot 50 = 2\,040
\end{align*}
$$

Der Deckungsbeitrag beträgt 2 040 GE.

**Ohne Rechnung erkennbar:** Eine Kerze E1 braucht 5 ME R1 zu je 4 GE. Allein dieses Wachs kostet schon 20 GE je Kerze, die variablen Stückkosten von E1 können also nicht nur 18 GE betragen.
