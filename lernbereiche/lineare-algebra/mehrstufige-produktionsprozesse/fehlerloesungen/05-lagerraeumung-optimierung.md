---
layout: null
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/fehlerloesungen/05-lagerraeumung-optimierung.html
fehlvorstellung: "Das Maximum einer Kennzahl liegt immer am oberen Rand des zulässigen Bereichs, unabhängig davon, ob die Kennzahl mit t steigt oder fällt."
---
## Aufgabe

Ein Gartenmöbelhersteller fertigt die Modelle E1, E2, E3 und E4. Um das Holzlager vollständig zu räumen, ergibt sich der mehrdeutige Produktionsvektor

$$
\vec{m}(t) = \begin{pmatrix} 60 - 3t \\ 25 + t \\ 44 - 2t \\ t \end{pmatrix}
$$

(Mengen in ME). Die variablen Stückkosten betragen $\vec{k}_v = \begin{pmatrix} 30 & 45 & 20 & 50 \end{pmatrix}$, die Preise $\vec{p} = \begin{pmatrix} 55 & 70 & 40 & 65 \end{pmatrix}$, jeweils in GE/ME. Bestimme den ökonomisch sinnvollen Bereich und den maximalen Deckungsbeitrag.

## Fehlerhafte Lösung

Zulässiger Bereich:

$$
\begin{align*}
60 - 3t &\geq 0 \quad\Leftrightarrow\quad t \leq 20 \\
25 + t &\geq 0 \quad\Leftrightarrow\quad t \geq -25 \\
44 - 2t &\geq 0 \quad\Leftrightarrow\quad t \leq 22 \\
t &\geq 0
\end{align*}
$$

Also $t \in [0;\,20]$.

Stückdeckungsbeiträge: $\vec{p} - \vec{k}_v = \begin{pmatrix} 25 & 25 & 20 & 15 \end{pmatrix}$.

$$
\begin{align*}
DB &= 25(60 - 3t) + 25(25 + t) + 20(44 - 2t) + 15t \\
&= 1\,500 - 75t + 625 + 25t + 880 - 40t + 15t \\
&= 3\,005 - 75t
\end{align*}
$$

Das Maximum liegt am oberen Rand des zulässigen Bereichs, also bei $t = 20$:

$$
DB = 3\,005 - 75 \cdot 20 = 1\,505
$$

Der maximale Deckungsbeitrag beträgt 1 505 GE.

## Auflösung

**Fehler bei der Wahl des Randes:** Bereich und Term $DB = 3\,005 - 75t$ stimmen. Der Vorfaktor von $t$ ist aber negativ, der Deckungsbeitrag fällt also mit wachsendem $t$. Ein Maximum liegt nicht automatisch am oberen Rand: Bei einer fallenden Funktion liegt es am unteren Rand. Bei $t = 20$ ist der Deckungsbeitrag sogar minimal.

**Richtig:** $DB$ wird maximal für $t = 0$:

$$
DB = 3\,005 - 75 \cdot 0 = 3\,005
$$

Der maximale Deckungsbeitrag beträgt 3 005 GE.

**Ohne den Term erkennbar:** Erhöht man $t$ um 1, fallen 3 ME E1 und 2 ME E3 weg, die je ME 25 GE bzw. 20 GE Deckungsbeitrag bringen. Dazu kommen nur je 1 ME E2 und E4 mit 25 GE bzw. 15 GE. Es geht mehr Deckungsbeitrag verloren ($75 + 40 = 115$ GE), als hinzukommt ($25 + 15 = 40$ GE).
