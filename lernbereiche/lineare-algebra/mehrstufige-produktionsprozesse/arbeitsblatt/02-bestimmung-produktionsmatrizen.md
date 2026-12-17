---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Die dritte Produktionsmatrix berechnen"
check_id: lineare-algebra__mehrstufige-produktionsprozesse__02
gebiet: lineare-algebra
lernbereich: mehrstufige-produktionsprozesse
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/arbeitsblatt/02-bestimmung-produktionsmatrizen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller baut Smartphones in einem **zweistufigen Produktionsprozess**: In der 1. Stufe werden aus den **Rohstoffen** Silizium (R1), Lithium (R2) und Glas (R3) die **Zwischenprodukte** Chip (Z1), Akku (Z2) und Display (Z3) gefertigt, in der 2. Stufe werden daraus die **Endprodukte** montiert, die Smartphones. Die Tabelle zeigt, wie viele Mengeneinheiten (ME) eines Rohstoffs für 1 ME eines Zwischenprodukts benötigt werden.

| | Chip (Z1) | Akku (Z2) | Display (Z3) |
|---|:-:|:-:|:-:|
| Silizium (R1) | 5 | 2 | 1 |
| Lithium (R2) | 0 | 4 | 0 |
| Glas (R3) | 1 | 0 | 6 |

Das neue Modell Gamma wird aus 1 Chip, 2 Akkus und 1 Display montiert. Der Einkauf will wissen, wie viel von jedem Rohstoff in einem Gamma steckt.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Berechne, wie viele ME Silizium für ein Gamma benötigt werden.

<div class="ab-raum" style="--zeilen:2"></div>

b) Gib an, wie viele ME Lithium und wie viele ME Glas für ein Gamma benötigt werden.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Silizium steckt in allen drei Bauteilen: $5\cdot 1+2\cdot 2+1\cdot 1=10$ ME.

b) Lithium: $0\cdot 1+4\cdot 2+0\cdot 1=8$ ME. Glas: $1\cdot 1+0\cdot 2+6\cdot 1=7$ ME.
</div>
</section>

<div class="ab-info" markdown="1">
Die Tabelle des Szenarios ist, als Matrix geschrieben, die **Rohstoff-Zwischenprodukt-Matrix** $RZ$. Die „Rezepte“ der Endprodukte bilden die Spalten der **Zwischenprodukt-Endprodukt-Matrix** $ZE$. Beide heißen Stufenmatrizen, weil jede eine Stufe beschreibt. Der Bedarf eines Endprodukts an einem Rohstoff ist „Zeile mal Spalte“, nämlich die Zeile des Rohstoffs in $RZ$ mal die Spalte des Endprodukts in $ZE$. Alle diese Werte zusammen bilden die dritte Produktionsmatrix, die **Rohstoff-Endprodukt-Matrix**

$$
RE = RZ \cdot ZE.
$$

Ein Eintrag von $RE$ gibt an, wie viele ME eines Rohstoffs insgesamt für 1 ME eines Endprodukts nötig sind. Die Reihenfolge der Faktoren lässt sich nicht vertauschen; die Buchstaben „schließen sich“ in der Mitte: <span style="white-space:nowrap">R**Z** · **Z**E = RE.</span> Sind $RE$ und eine der beiden Stufenmatrizen bekannt, lässt sich die fehlende Matrix aus dieser Gleichung berechnen. Dabei hilft die Inverse der bekannten Stufenmatrix; sie ist nur ein Rechenwerkzeug und darf negative Einträge haben.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

Ausgangspunkt ist immer $RZ\cdot ZE=RE$, auch wenn die Güter andere Buchstaben tragen (z. B. $LK\cdot KT=LT$).

- **$RE$ gesucht:** $RE=RZ\cdot ZE$
- **$ZE$ gesucht:** $RZ$ steht links, also von links mit $RZ^{-1}$ multiplizieren: $ZE=RZ^{-1}\cdot RE$
- **$RZ$ gesucht:** $ZE$ steht rechts, also von rechts mit $ZE^{-1}$ multiplizieren: $RZ=RE\cdot ZE^{-1}$
- **Voraussetzung:** Die Matrix, die invertiert wird, ist quadratisch und invertierbar.
- **Rechnen und prüfen:** Inverse und Produkt liefert der Rechner. Zur Probe einen Eintrag von $RE$ mit „Zeile mal Spalte“ nachrechnen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

In den folgenden Betrieben heißen die Güter anders, die Produktionsmatrizen also auch. Trage die Ausgangsgleichung ein und wie die gesuchte Matrix daraus berechnet wird. Die erste Zeile ist ausgefüllt.

| gegeben | gesucht | Ausgangsgleichung | Rechnung |
|---|---|---|---|
| $LK$, $KT$ | $LT$ | $LK\cdot KT=LT$ | $LT=LK\cdot KT$ |
| $HP$, $HS$ | $PS$ | | |
| $VF$, $NF$ | $NV$ | | |
| $GW$, $WT$ | $GT$ | | |
| $KD$, $ND$ | $NK$ | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| gegeben | gesucht | Ausgangsgleichung | Rechnung |
|---|---|---|---|
| $HP$, $HS$ | $PS$ | $HP\cdot PS=HS$ | $PS=HP^{-1}\cdot HS$ |
| $VF$, $NF$ | $NV$ | $NV\cdot VF=NF$ | $NV=NF\cdot VF^{-1}$ |
| $GW$, $WT$ | $GT$ | $GW\cdot WT=GT$ | $GT=GW\cdot WT$ |
| $KD$, $ND$ | $NK$ | $NK\cdot KD=ND$ | $NK=ND\cdot KD^{-1}$ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

In einem zweistufigen Produktionsprozess werden aus drei Rohstoffen zwei Zwischenprodukte und daraus zwei Endprodukte hergestellt. Gegeben sind

$$
ZE = \begin{pmatrix} 2 & 1 \\ 3 & 2 \end{pmatrix}, \quad
RE = \begin{pmatrix} 11 & 6 \\ 13 & 8 \\ 17 & 11 \end{pmatrix}.
$$

Berechne die Rohstoff-Zwischenprodukt-Matrix $RZ$. Vervollständige dazu die Rechnung.

Es gilt $RZ\cdot \luecke[20mm] = \luecke[20mm]$. Die bekannte Stufenmatrix $ZE$ steht <span class="ab-luecke"></span> von $RZ$, also

$$
RZ = \luecke[25mm] \cdot \luecke[25mm].
$$

Der Rechner liefert

$$
ZE^{-1} = \begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix}
\quad\text{und damit}\quad
RZ = \begin{pmatrix} \luecke[15mm] & \luecke[15mm] \\ \luecke[15mm] & \luecke[15mm] \\ \luecke[15mm] & \luecke[15mm] \end{pmatrix}.
$$

Probe für den Eintrag oben links von $RE$ (1. Zeile von $RZ$ mal 1. Spalte von $ZE$):

$$
\luecke[15mm] \cdot 2 + \luecke[15mm] \cdot 3 = \luecke[15mm]
$$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
Es gilt $RZ\cdot ZE=RE$. $ZE$ steht rechts von $RZ$, also

$$
RZ = RE\cdot ZE^{-1}
= \begin{pmatrix} 11 & 6 \\ 13 & 8 \\ 17 & 11 \end{pmatrix}\cdot\begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix}
= \begin{pmatrix} 4 & 1 \\ 2 & 3 \\ 1 & 5 \end{pmatrix}.
$$

Probe: $4\cdot 2+1\cdot 3=11$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="9" data-raum="4,4,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="9" markdown="1">
a) Es gilt $FP\cdot PK=FK$. $FP$ steht links von $PK$, also

$$
PK = FP^{-1}\cdot FK
= \begin{pmatrix} 1 & -4 \\ 0 & 1 \end{pmatrix}\cdot\begin{pmatrix} 12 & 27 \\ 2 & 5 \end{pmatrix}
= \begin{pmatrix} 4 & 7 \\ 2 & 5 \end{pmatrix}.
$$

b) Es gilt $GF\cdot FM=GM$. $FM$ steht rechts von $GF$, also

$$
GF = GM\cdot FM^{-1}
= \begin{pmatrix} 15 & 24 \\ 9 & 14 \\ 12 & 18 \end{pmatrix}\cdot\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}
= \begin{pmatrix} 6 & 9 \\ 4 & 5 \\ 6 & 6 \end{pmatrix}.
$$

c) Gesucht ist das Produkt der beiden Stufenmatrizen:

$$
MB = MT\cdot TB
= \begin{pmatrix} 5 & 8 \\ 5 & 6 \\ 1 & 2 \end{pmatrix}\cdot\begin{pmatrix} 6 & 6 & 7 & 1 \\ 9 & 6 & 4 & 1 \end{pmatrix}
= \begin{pmatrix} 102 & 78 & 67 & 13 \\ 84 & 66 & 59 & 11 \\ 24 & 18 & 15 & 3 \end{pmatrix}.
$$

Probe für den Eintrag oben links: $5\cdot 6+8\cdot 9=102$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="2,4,2" data-titel="Aufgabe 5" data-zusatz="Woran hättest du auch ohne Probe sofort erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Von einem zweistufigen Produktionsprozess sind die Produktionsmatrizen bis auf die Einträge $a$ und $b$ bekannt:

$$
RZ = \begin{pmatrix} 2 & a & 1 \\ 1 & 3 & 0 \end{pmatrix}, \quad
ZE = \begin{pmatrix} 1 & 2 \\ b & 1 \\ 4 & 0 \end{pmatrix}, \quad
RE = \begin{pmatrix} 18 & 8 \\ 10 & 5 \end{pmatrix}.
$$

Keine der beiden Stufenmatrizen ist quadratisch, eine Inverse gibt es hier also nicht. Bestimme $a$ und $b$ trotzdem.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Aus $RZ\cdot ZE=RE$ folgt mit „Zeile mal Spalte“:

Eintrag oben rechts (1. Zeile mal 2. Spalte): $2\cdot 2+a\cdot 1+1\cdot 0=8$, also $a=4$.

Eintrag unten links (2. Zeile mal 1. Spalte): $1\cdot 1+3\cdot b+0\cdot 4=10$, also $b=3$.

Probe mit dem Eintrag oben links: $2\cdot 1+4\cdot 3+1\cdot 4=18$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,6,2,1,9" data-titel="Abschlusscheck"></div>
</section>
