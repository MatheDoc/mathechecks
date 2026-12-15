---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/fehlerloesungen/02-baumdiagramm-erstellen-mit-unabh.html
fehlvorstellung: "Bei stochastischer Unabhängigkeit wird für den Ast von Ā nach B die Gegenwahrscheinlichkeit 1 − P_A(B) eingesetzt statt derselbe Wert P_A(B)."
---
## Aufgabe

Eine Buchhandlung wertet die Einkäufe ihrer Kundschaft aus. Wir betrachten die Ereignisse

- $A$: Ein Kunde zahlt mit Karte.
- $B$: Ein Kunde kauft ein Taschenbuch.

25 % der Kunden zahlen bar. 30 % aller Kunden zahlen mit Karte und kaufen ein Taschenbuch. Ob ein Kunde mit Karte zahlt, hat keinen Einfluss darauf, ob er ein Taschenbuch kauft.

{% include baumdiagramm.html
    pa="0.75"
    pba="0.4"
    pbna="0.4"
    mode="slots"
    givenSlots="2,7"
%}

Vervollständige das Baumdiagramm.

## Fehlerhafte Lösung

- $①=1-0{,}25=0{,}75$
- $③=\frac{0{,}3}{0{,}75}=0{,}4$ und $④=1-0{,}4=0{,}6$
- Da $A$ und $B$ stochastisch unabhängig sind, ist $⑤=1-0{,}4=0{,}6$ und $⑥=1-0{,}6=0{,}4$.
- $⑧=0{,}75\cdot 0{,}6=0{,}45$, $⑨=0{,}25\cdot 0{,}6=0{,}15$, $⑩=0{,}25\cdot 0{,}4=0{,}1$
- Kontrolle: $0{,}3+0{,}45+0{,}15+0{,}1=1$

{% include baumdiagramm.html
    pa="0.75"
    pba="0.4"
    pbna="0.6"
%}

## Auflösung

**Fehler bei ⑤ und ⑥:** Bei stochastischer Unabhängigkeit gilt $P_{\overline{A}}(B)=P_A(B)$: Die Äste nach $\overline{A}$ tragen **dieselben** Werte wie die Äste nach $A$. Eingesetzt wurde stattdessen die Gegenwahrscheinlichkeit $1-P_A(B)$, die zum anderen Ast desselben Knotens gehört. Dahinter steckt die Vorstellung, „unabhängig“ bedeute „entgegengesetzt“. ⑨ und ⑩ sind Folgefehler.

**Richtig:** $⑤=③=0{,}4$ und $⑥=④=0{,}6$, damit $⑨=0{,}25\cdot 0{,}4=0{,}1$ und $⑩=0{,}25\cdot 0{,}6=0{,}15$. ①, ③, ④ und ⑧ sind richtig. Die Kontrolle mit der Summe 1 deckt den Fehler nicht auf, weil ⑨ und ⑩ nur vertauscht sind.

**Ohne Rechnung erkennbar:** Bei unabhängigen Ereignissen sind die beiden Wahrscheinlichkeitspaare auf der zweiten Stufe gleich. Im fehlerhaften Baum stehen nach $A$ die Werte $0{,}4$ und $0{,}6$, nach $\overline{A}$ aber $0{,}6$ und $0{,}4$.
