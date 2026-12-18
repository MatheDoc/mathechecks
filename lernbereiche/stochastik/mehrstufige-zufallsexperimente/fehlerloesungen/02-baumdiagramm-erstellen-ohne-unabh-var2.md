---
layout: null
permalink: /lernbereiche/stochastik/mehrstufige-zufallsexperimente/fehlerloesungen/02-baumdiagramm-erstellen-ohne-unabh-var2.html
fehlvorstellung: "Ein fehlender Ast wird als Produkt aus bekanntem Ast und Pfadende berechnet, statt die Gleichung der Pfadmultiplikationsregel nach ihm aufzulösen."
---
## Aufgabe

Ein Lieferdienst wertet seine Bestellungen aus. 30 % der Bestellungen gehen nicht über die App ein. 28 % aller Bestellungen gehen über die App ein und enthalten Trinkgeld. Von den Bestellungen, die nicht über die App eingehen, enthalten 80 % kein Trinkgeld. Wir betrachten die Ereignisse

- $A$: Eine Bestellung geht über die App ein.
- $B$: Eine Bestellung enthält Trinkgeld.

{% include baumdiagramm.html
    pa="0.7"
    pba="0.4"
    pbna="0.2"
    mode="slots"
    givenSlots="2,6,7"
%}

Vervollständige das Baumdiagramm.

## Fehlerhafte Lösung

- $①=1-0{,}3=0{,}7$
- $⑤=1-0{,}8=0{,}2$
- $③=0{,}7\cdot 0{,}28=0{,}196$
- $④=1-0{,}196=0{,}804$
- $⑧=0{,}7\cdot 0{,}804=0{,}5628$
- $⑨=0{,}3\cdot 0{,}2=0{,}06$, $⑩=0{,}3\cdot 0{,}8=0{,}24$

## Auflösung

**Fehler bei ③:** Für den Pfad von $A$ nach $B$ gilt $0{,}7\cdot ③=0{,}28$. Statt diese Gleichung nach ③ aufzulösen, wurde ein zweites Mal multipliziert. Die Fehlvorstellung: Die Pfadmultiplikationsregel wird nur vorwärts angewendet, auch wenn ein Faktor und nicht das Produkt gesucht ist. ④ und ⑧ sind Folgefehler.

**Richtig:**

- $③=\frac{0{,}28}{0{,}7}=0{,}4$
- $④=1-0{,}4=0{,}6$
- $⑧=0{,}7\cdot 0{,}6=0{,}42$
- Kontrolle: $0{,}28+0{,}42+0{,}06+0{,}24=1$

①, ⑤, ⑨ und ⑩ sind richtig.

**Ohne Rechnung erkennbar:** Am Pfadende steht ein Anteil vom Anteil, deshalb ist das Pfadende nie größer als ein Ast dieses Pfades. Der Ast ③ muss also mindestens $0{,}28$ sein; $0{,}196$ ist kleiner als das Pfadende.
