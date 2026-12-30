---
layout: null
permalink: /lernbereiche/analysis/regression/fehlerloesungen/04-regression.html
fehlvorstellung: "Zu steigenden Daten passt immer eine lineare Regression, auch wenn die Zuwächse selbst immer größer werden."
---
## Aufgabe

Wasserlinsen breiten sich auf einem großen Teich aus. Bestimme mit dem GTR eine passende Regressionsfunktion für die bedeckte Fläche und sage die Fläche nach 7 Wochen voraus.

| Zeit $x$ in Wochen | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|
| Fläche $y$ in m² | $2{,}0$ | $3{,}5$ | $6{,}6$ | $11{,}6$ | $21{,}0$ | $37{,}9$ |

## Fehlerhafte Lösung

- Regressionsart: Die Fläche nimmt von Woche zu Woche zu. Zu steigenden Werten gehört eine lineare Regression.

- Der GTR liefert $a=6{,}77$, $b=-3{,}16$ und $R^2=0{,}859$. Die Funktion lautet also $f(x)=6{,}77x-3{,}16$, die Anpassung ist akzeptabel.

- Prognose: $f(7)=6{,}77\cdot 7-3{,}16=44{,}23$. Nach 7 Wochen sind rund 44 m² bedeckt.

## Auflösung

**Fehler:** Dass die Werte steigen, reicht für eine lineare Regression nicht aus. Dazu müssten sie jede Woche um etwa denselben Betrag wachsen. Hier werden die Zuwächse immer größer: erst 1,5 m², zuletzt 16,9 m². Die Fläche wächst jede Woche um etwa denselben Faktor (rund 1,8), also passt eine exponentielle Regression.

**Richtig:** Der GTR liefert $a=1{,}99$, $b=0{,}59$ und $R^2=1{,}000$, also $f(x)=1{,}99\cdot e^{0{,}59x}$. Die Anpassung ist sehr gut.

$$f(7)=1{,}99\cdot e^{0{,}59\cdot 7}\approx 123{,}73$$

Nach 7 Wochen sind rund 124 m² bedeckt, wenn das Wachstum so weitergeht. Mit ungerundeten Koeffizienten sind es rund 123 m².

**Zusatz:** Die lineare Funktion liefert $f(0)=-3{,}16$, also eine negative Fläche. Das ist unmöglich, gemessen wurden 2,0 m².
