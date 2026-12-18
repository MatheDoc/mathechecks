---
layout: null
permalink: /lernbereiche/stochastik/mehrstufige-zufallsexperimente/beispiele/03-baumdiagramm-erstellen-ohne-unabh-var3.html
---
Gegeben ist das folgende unvollständige Baumdiagramm eines mehrstufigen Zufallsexperiments:

{% include baumdiagramm.html
    pa="0.4"
    pba="0.8"
    pbna="0.3"
    mode="slots"
    givenSlots="{3,9,10}"
%}

Wie lauten die fehlenden Wahrscheinlichkeiten?

Mit Hilfe der Pfadadditionsregel erhalten wir

$$
②=0{,}18+0{,}42=0{,}6
$$

Die weiteren fehlenden Wahrscheinlichkeiten sind

- $①=1-0{,}6=0{,}4$
- $④=1-0{,}8=0{,}2$
- $⑤=\frac{0{,}18}{0{,}6}=0{,}3$
- $⑥=1-0{,}3=0{,}7$
- $⑦=0{,}4\cdot 0{,}8=0{,}32$
- $⑧=0{,}4\cdot 0{,}2=0{,}08$

Kontrolle: $0{,}32+0{,}08+0{,}18+0{,}42=1$
