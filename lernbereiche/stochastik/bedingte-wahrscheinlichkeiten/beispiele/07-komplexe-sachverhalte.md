---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/beispiele/07-komplexe-sachverhalte.html
---

Ein Unternehmen bezieht ein Bauteil von drei Lieferanten $L$, $M$ und $N$. 50&nbsp;% der Bauteile stammen von $L$, 30&nbsp;% von $M$ und der Rest von $N$. Insgesamt sind 3,2&nbsp;% aller Bauteile fehlerhaft ($F$). 1&nbsp;% aller Bauteile stammen von $L$ und sind fehlerhaft, 1,2&nbsp;% aller Bauteile stammen von $M$ und sind fehlerhaft.

1. Bestimme für jeden Lieferanten den Anteil fehlerhafter Bauteile.
2. Ein Bauteil ist fehlerhaft. Bestimme die Wahrscheinlichkeit, dass es von $N$ stammt.
3. Überprüfe die Behauptung: Ob ein Bauteil fehlerhaft ist, ist stochastisch unabhängig davon, ob es von $N$ stammt.
4. Durch einen Lieferengpass ändern sich die Anteile von $M$ und $N$, $L$ liefert weiterhin 50&nbsp;%. Die Fehlerquoten der Lieferanten bleiben gleich. Insgesamt sind nun 3,3&nbsp;% der Bauteile fehlerhaft. Bestimme den neuen Anteil von $M$.

**Baumdiagramm aufstellen.** Auf der ersten Stufe steht der Lieferant mit drei Ästen, auf der zweiten Stufe „fehlerhaft“ oder „fehlerfrei“. Der Anteil von $N$ ist $1-0{,}5-0{,}3=0{,}2$. Die Angaben „1&nbsp;% aller Bauteile …“ und „1,2&nbsp;% aller Bauteile …“ beziehen sich auf alle Bauteile, sie stehen also an Pfadenden. Die 3,2&nbsp;% sind die Summe der drei Pfade, die zu $F$ führen.

{% include baumdiagramm-allgemein.html baum="L[0,5](F[①|0,01] F̅) M[0,3](F[②|0,012] F̅) N[0,2](F[③|④] F̅)" %}

**1. Fehlerquoten.** Mit der Pfadmultiplikationsregel rückwärts:

$$
\begin{align*}
① &= 0{,}01 : 0{,}5 = 0{,}02\\
② &= 0{,}012 : 0{,}3 = 0{,}04
\end{align*}
$$

Das Pfadende von $N\to F$ ist der Rest der 3,2&nbsp;%:

$$
\begin{align*}
④ &= 0{,}032-0{,}01-0{,}012 = 0{,}01\\
③ &= 0{,}01 : 0{,}2 = 0{,}05
\end{align*}
$$

Bei $L$ sind 2&nbsp;%, bei $M$ 4&nbsp;% und bei $N$ 5&nbsp;% der Bauteile fehlerhaft.

**2. Lieferant bei fehlerhaftem Bauteil.** Die Bedingung „fehlerhaft“ steht auf der zweiten Stufe. Das Ganze sind alle fehlerhaften Bauteile, also die Summe der drei $F$-Pfade, der Teil ist der Pfad $N\to F$:

$$
P_F(N)=\frac{P(N\cap F)}{P(F)}=\frac{0{,}01}{0{,}032}=0{,}3125.
$$

Obwohl $N$ nur 20&nbsp;% der Bauteile liefert, stammen 31,25&nbsp;% der fehlerhaften Bauteile von $N$.

**3. Unabhängigkeit prüfen.** Wir vergleichen den Anteil fehlerhafter Bauteile bei $N$ mit dem Anteil fehlerhafter Bauteile insgesamt:

$$
P_N(F)=0{,}05\neq 0{,}032=P(F).
$$

Bei $N$ sind fehlerhafte Bauteile häufiger als insgesamt. Die Behauptung ist falsch: Ob ein Bauteil fehlerhaft ist, hängt stochastisch davon ab, ob es von $N$ stammt.

**4. Unbekannter Anteil.** Wir bezeichnen den neuen Anteil von $M$ mit $x$, dann liefert $N$ den Anteil $0{,}5-x$. Die Fehlerquoten bleiben an den Ästen der zweiten Stufe stehen. Die Summe der $F$-Pfade ergibt die Gleichung

$$
\begin{align*}
0{,}5\cdot 0{,}02 + x\cdot 0{,}04 + (0{,}5-x)\cdot 0{,}05 &= 0{,}033\\
0{,}01 + 0{,}04x + 0{,}025 - 0{,}05x &= 0{,}033\\
0{,}035 - 0{,}01x &= 0{,}033\\
x &= 0{,}2
\end{align*}
$$

$M$ liefert nun 20&nbsp;% und $N$ 30&nbsp;% der Bauteile.
