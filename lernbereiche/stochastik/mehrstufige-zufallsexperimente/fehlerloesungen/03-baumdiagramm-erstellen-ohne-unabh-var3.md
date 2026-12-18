---
layout: null
permalink: /lernbereiche/stochastik/mehrstufige-zufallsexperimente/fehlerloesungen/03-baumdiagramm-erstellen-ohne-unabh-var3.html
fehlvorstellung: "Für P(B) werden die Äste zu B addiert statt der Pfadenden."
---
## Aufgabe

In einer Schulmensa wird erfasst, was die Schülerinnen und Schüler wählen. 20 % wählen das vegetarische Gericht. Von ihnen nehmen 35 % einen Nachtisch. Insgesamt nehmen 55 % aller Schülerinnen und Schüler einen Nachtisch. Wir betrachten die Ereignisse

- $A$: Eine Person wählt das vegetarische Gericht.
- $B$: Eine Person nimmt einen Nachtisch.

{% include baumdiagramm.html
    pa="0.2"
    pba="0.35"
    pbna="0.6"
    mode="slots"
    givenSlots="1,3"
%}

Vervollständige das Baumdiagramm.

## Fehlerhafte Lösung

- $②=1-0{,}2=0{,}8$, $④=1-0{,}35=0{,}65$, $⑦=0{,}2\cdot 0{,}35=0{,}07$, $⑧=0{,}2\cdot 0{,}65=0{,}13$
- Pfadadditionsregel: $P(B)=③+⑤$, also $⑤=0{,}55-0{,}35=0{,}2$ und $⑥=1-0{,}2=0{,}8$
- $⑨=0{,}8\cdot 0{,}2=0{,}16$, $⑩=0{,}8\cdot 0{,}8=0{,}64$
- Kontrolle: $0{,}07+0{,}13+0{,}16+0{,}64=1$

## Auflösung

**Fehler bei ⑤:** Nach der Pfadadditionsregel ist $P(B)$ die Summe der **Pfadenden** zu $B$, also $P(B)=⑦+⑨$ und nicht die Summe der Äste ③ und ⑤. Die Äste beziehen sich auf verschiedene Gruppen (vegetarisch und nicht vegetarisch) und lassen sich nicht addieren. ⑥, ⑨ und ⑩ sind Folgefehler.

**Richtig:**

- $⑨=0{,}55-0{,}07=0{,}48$
- $⑤=\frac{0{,}48}{0{,}8}=0{,}6$, $⑥=1-0{,}6=0{,}4$
- $⑩=0{,}8\cdot 0{,}4=0{,}32$
- Kontrolle: $0{,}07+0{,}13+0{,}48+0{,}32=1$

②, ④, ⑦ und ⑧ sind richtig.

**Ohne Rechnung erkennbar:** Die Kontrolle mit der Summe 1 geht auf und hilft hier nicht. Im fehlerhaften Baum nehmen von den vegetarisch Essenden 35 % einen Nachtisch und von den übrigen 20 %. Dann können insgesamt nicht 55 % einen Nachtisch nehmen: Der Gesamtanteil liegt immer zwischen den Anteilen der beiden Gruppen.
