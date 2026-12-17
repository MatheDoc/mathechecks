---
layout: null
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/fehlerloesungen/01-verflechtungsdiagramm-matrizen.html
fehlvorstellung: "In der Matrix ZE wird das Rezept eines Endprodukts als Zeile statt als Spalte notiert, Zeile und Spalte sind also vertauscht."
---
## Aufgabe

In einem zweistufigen Produktionsprozess werden aus den Rohstoffen R1 und R2 die Zwischenprodukte Z1, Z2 und Z3 hergestellt und daraus die Endprodukte E1 und E2.

<div class="verflechtungsdiagramm-auto"
  data-rohstoffe='["R1","R2"]'
  data-zwischenprodukte='["Z1","Z2","Z3"]'
  data-endprodukte='["E1","E2"]'
  data-stufe1='[[0,0,"2"],[0,2,"5"],[1,0,"1"],[1,1,"3"],[1,2,"1"]]'
  data-stufe2='[[0,0,"4"],[0,1,"1"],[1,1,"2"],[2,0,"3"]]'>
</div>

a) Stelle die Produktionsmatrizen $RZ$ und $ZE$ auf.

b) Deute den Eintrag $(RZ)_{2,2}$ im Sachzusammenhang.

## Fehlerhafte Lösung

a) Aus dem Diagramm abgelesen:

$$
RZ = \begin{pmatrix} 2 & 0 & 5 \\ 1 & 3 & 1 \end{pmatrix}
$$

Für E1 werden 4 ME Z1 und 3 ME Z3 benötigt, für E2 1 ME Z1 und 2 ME Z2:

$$
ZE = \begin{pmatrix} 4 & 0 & 3 \\ 1 & 2 & 0 \end{pmatrix}
$$

b) $(RZ)_{2,2}=3$: Für 1 ME Z2 werden 3 ME R2 benötigt.

## Auflösung

**Fehler in a), Matrix $ZE$:** Das Rezept jedes Endprodukts wurde als Zeile notiert. In einer Produktionsmatrix gilt aber immer Zeile = Input, Spalte = Output: Das Rezept eines Endprodukts ist eine **Spalte** von $ZE$. Zeile und Spalte sind vertauscht.

**Richtig:**

$$
ZE = \begin{pmatrix} 4 & 1 \\ 0 & 2 \\ 3 & 0 \end{pmatrix}
$$

$RZ$ und b) sind richtig.

**Ohne Blick auf die Pfeile erkennbar:** am Format. Es gibt drei Zwischenprodukte und zwei Endprodukte, also muss $ZE$ eine $3\times 2$-Matrix sein. Die fehlerhafte Matrix ist eine $2\times 3$-Matrix.
