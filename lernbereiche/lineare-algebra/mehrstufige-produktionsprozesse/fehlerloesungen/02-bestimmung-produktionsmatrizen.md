---
layout: null
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/fehlerloesungen/02-bestimmung-produktionsmatrizen.html
fehlvorstellung: "Beim Auflösen von BK · KM = BM wird die Inverse von der falschen Seite multipliziert, als wäre die Matrizenmultiplikation vertauschbar."
---
## Aufgabe

Eine Kaffeerösterei stellt in einem zweistufigen Produktionsprozess aus den Bohnensorten B1 und B2 zunächst die Kaffeesorten K1 und K2 her und daraus die Mischungen M1 und M2. Gegeben sind

$$
BK = \begin{pmatrix} 1 & 2 \\ 1 & 3 \end{pmatrix}, \quad
BM = \begin{pmatrix} 8 & 7 \\ 10 & 10 \end{pmatrix}.
$$

Berechne die Kaffeesorten-Mischung-Matrix $KM$.

## Fehlerhafte Lösung

Es gilt $BK \cdot KM = BM$, also

$$
\begin{align*}
KM &= BM \cdot BK^{-1}\\
   &= \begin{pmatrix} 8 & 7 \\ 10 & 10 \end{pmatrix} \cdot \begin{pmatrix} 3 & -2 \\ -1 & 1 \end{pmatrix}\\
   &= \begin{pmatrix} 17 & -9 \\ 20 & -10 \end{pmatrix}.
\end{align*}
$$

## Auflösung

**Fehler in der Umstellung:** $BK$ steht in $BK\cdot KM=BM$ links von $KM$. Die Inverse muss deshalb auf beiden Seiten von links dazukommen. In der fehlerhaften Lösung steht sie rechts von $BM$, als dürfte man die Faktoren eines Matrizenprodukts vertauschen. Die Inverse $BK^{-1}$ selbst ist richtig berechnet.

**Richtig:**

$$
\begin{align*}
KM &= BK^{-1} \cdot BM\\
   &= \begin{pmatrix} 3 & -2 \\ -1 & 1 \end{pmatrix} \cdot \begin{pmatrix} 8 & 7 \\ 10 & 10 \end{pmatrix}\\
   &= \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}.
\end{align*}
$$

Probe für den Eintrag oben links von $BM$: $1\cdot 4+2\cdot 2=8$.

**Ohne Probe erkennbar:** Das fehlerhafte Ergebnis enthält negative Einträge. Die Einträge einer Produktionsmatrix sind benötigte Mengen und deshalb nie negativ.
