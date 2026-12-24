---
layout: null
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/fehlerloesungen/06-venn-ohne-bedingt.html
fehlvorstellung: "Der Buchstabe A wird nur für den Teil des Kreises außerhalb der Überlappung gelesen statt für den ganzen Kreis."
---
## Aufgabe

In einer Stadtbibliothek wird eine Person zufällig ausgewählt. Wir betrachten die Ereignisse:

- $A$: Die Person leiht ein Buch aus.
- $B$: Die Person leiht einen Film aus.

Gib jeweils in Symbolen und im Sachzusammenhang an, welche Wahrscheinlichkeit durch den Inhalt der markierten Fläche dargestellt wird.

<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:4mm 3mm; margin:2mm 0 4mm; break-inside:avoid" markdown="0">
<div style="text-align:center"><p style="margin:0 0 1mm">(1)</p>{% include venn-druck.html markiert="ab,b" breite="50mm" %}</div>
<div style="text-align:center"><p style="margin:0 0 1mm">(2)</p>{% include venn-druck.html markiert="a" breite="50mm" %}</div>
<div style="text-align:center"><p style="margin:0 0 1mm">(3)</p>{% include venn-druck.html markiert="n" breite="50mm" %}</div>
</div>

## Fehlerhafte Lösung

(1) $P(B)$: die Wahrscheinlichkeit, dass die Person einen Film ausleiht.

(2) $P(A)$: die Wahrscheinlichkeit, dass die Person ein Buch ausleiht.

(3) $P(\overline{A}\cap\overline{B})$: die Wahrscheinlichkeit, dass die Person weder ein Buch noch einen Film ausleiht.

## Auflösung

**Fehler bei (2):** $A$ wurde nur als der Teil links neben der Überlappung gelesen. Zu $A$ gehört aber der ganze Kreis, auch die Überlappung: Wer ein Buch und einen Film ausleiht, leiht ein Buch aus. Diese Personen sind in (2) nicht markiert.

**Richtig:** Die Fläche in (2) stellt $P(A\cap\overline{B})$ dar, die Wahrscheinlichkeit, dass die Person ein Buch, aber keinen Film ausleiht. (1) und (3) sind richtig.

**Am Vergleich erkennbar:** In (1) ist der ganze Kreis $B$ markiert, einschließlich der Überlappung. Wäre in (2) $P(A)$ dargestellt, müsste dort genauso der ganze Kreis $A$ markiert sein. Die Überlappung ist aber nicht markiert.
