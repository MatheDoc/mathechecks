---
layout: null
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/fehlerloesungen/04-inverse-2x2.html
fehlvorstellung: "Für A · B = E genügt es, dass auf der Diagonale von A · B Einsen stehen; die übrigen Einträge werden nicht mit 0 verglichen."
---
## Aufgabe

Gegeben sind

$$
A = \begin{pmatrix} 4 & 3 \\ 1 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} 1 & t - 5 \\ -1 & t \end{pmatrix}.
$$

Bestimme $t$ so, dass $B$ die Inverse von $A$ ist.

## Fehlerhafte Lösung

$$
A \cdot B = \begin{pmatrix} 4 \cdot 1 + 3 \cdot (-1) & 4 \cdot (t - 5) + 3 \cdot t \\ 1 \cdot 1 + 1 \cdot (-1) & 1 \cdot (t - 5) + 1 \cdot t \end{pmatrix} = \begin{pmatrix} 1 & 7t - 20 \\ 0 & 2t - 5 \end{pmatrix}
$$

Damit $A \cdot B = E_2$ gilt, müssen auf der Diagonale Einsen stehen. Oben links steht bereits $1$, unten rechts muss $2t - 5 = 1$ gelten, also $t = 3$.

Für $t = 3$ ist $B$ die Inverse von $A$.

## Auflösung

**Fehler:** Es wurde nur die Diagonale verglichen. $E_2$ hat außerhalb der Diagonale Nullen, deshalb muss auch $7t - 20 = 0$ gelten. Die Berechnung von $A \cdot B$ ist richtig.

**Richtig:** Alle vier Einträge von $A \cdot B$ werden mit $E_2$ verglichen. Die erste Spalte stimmt. Aus $2t - 5 = 1$ folgt $t = 3$, aus $7t - 20 = 0$ folgt $t = \frac{20}{7}$. Die Bedingungen widersprechen sich: Es gibt kein $t$, für das $B$ die Inverse von $A$ ist.

**Kontrolle:** Mit $t = 3$ steht oben rechts in $A \cdot B$ der Eintrag $7 \cdot 3 - 20 = 1$ statt $0$:

$$
A \cdot B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} \neq E_2.
$$

Wer das gefundene $t$ in alle vier Einträge einsetzt, bemerkt den Fehler sofort.
