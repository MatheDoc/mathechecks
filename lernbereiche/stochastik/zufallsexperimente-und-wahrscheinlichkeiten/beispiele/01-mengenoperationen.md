---
layout: null
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/beispiele/01-mengenoperationen.html
---

Ein Glücksrad mit zehn gleich großen Feldern, nummeriert von $1$ bis $10$, wird einmal gedreht. Die Ergebnismenge ist $\Omega=\lbrace 1,2,\ldots,10\rbrace$. Wir betrachten die Ereignisse

- $A$: Die angezeigte Zahl ist gerade, also $A=\lbrace 2,4,6,8,10\rbrace$,
- $B$: Die angezeigte Zahl ist größer als $6$, also $B=\lbrace 7,8,9,10\rbrace$.

Für die Gegenereignisse gilt: $\overline{A}$ heißt „ungerade“, $\overline{B}$ heißt „höchstens $6$“.

**Text → Menge:** „Die Zahl ist weder gerade noch größer als $6$.“ Das sind die ungeraden Zahlen bis $6$, also $\lbrace 1,3,5\rbrace$.

**Text → Symbol:** „Die Zahl ist ungerade oder größer als $6$.“ „Ungerade“ ist $\overline{A}$, „oder“ ist $\cup$: $\overline{A}\cup B$.

**Symbol → Menge:** $A\cap\overline{B}$ enthält die geraden Zahlen, die höchstens $6$ sind: $\lbrace 2,4,6\rbrace$.

**Symbol → Text:** $\overline{A\cap B}$ ist nach de Morgan $\overline{A}\cup\overline{B}$: „Die Zahl ist ungerade oder höchstens $6$.“

**Menge → Symbol:** In $\lbrace 7,9\rbrace$ liegen genau die ungeraden Zahlen, die größer als $6$ sind: $\overline{A}\cap B$.

**Menge → Text:** $\lbrace 2,4,6,7,9\rbrace$ enthält $2,4,6$ (gerade, nicht größer als $6$) und $7,9$ (größer als $6$, nicht gerade). Es fehlen $8$ und $10$, die beides erfüllen: „Die Zahl ist entweder gerade oder größer als $6$, aber nicht beides.“
