---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Matrizen addieren, subtrahieren und vervielfachen"
check_id: lineare-algebra__matrizenrechnung__02
gebiet: lineare-algebra
lernbereich: matrizenrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/arbeitsblatt/02-addition-subtraktion-skalarmultiplikation.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Bäckerei mit zwei Filialen hält ihre Verkäufe in Matrizen fest: Zeile 1 gehört zu Filiale 1, Zeile 2 zu Filiale 2; die Spalten stehen für Brötchen, Brezeln und Croissants (in Stück). Die Matrix $M$ enthält die Verkäufe vom Montag, die Matrix $D$ die vom Dienstag:

$$
M = \begin{pmatrix} 120 & 45 & 30 \\ 95 & 60 & 25 \end{pmatrix}, \qquad
D = \begin{pmatrix} 110 & 50 & 35 \\ 100 & 55 & 20 \end{pmatrix}
$$

Beide Matrizen haben 2 Zeilen und 3 Spalten, also die Dimension $2 \times 3$ (Zeilen × Spalten); man nennt sie $2 \times 3$-Matrizen. Der Eintrag $m_{ij}$ steht in Zeile $i$ und Spalte $j$ von $M$, entsprechend $d_{ij}$ in $D$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Beantworte die Fragen mithilfe der Matrizen $M$ und $D$.

a) Wie viele Brezeln hat Filiale 2 an beiden Tagen zusammen verkauft? <span class="ab-luecke"></span>

b) Wie viele Brötchen hat Filiale 1 am Dienstag weniger verkauft als am Montag? <span class="ab-luecke"></span>

c) Für Samstag rechnet die Bäckerei mit doppelt so vielen Verkäufen wie am Montag. Wie viele Croissants erwartet Filiale 1? <span class="ab-luecke"></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) $m_{22} + d_{22} = 60 + 55 = 115$ Brezeln.

b) $m_{11} - d_{11} = 120 - 110 = 10$ Brötchen weniger.

c) $2 \cdot m_{13} = 2 \cdot 30 = 60$ Croissants.

In allen drei Fällen werden nur Zahlen an derselben Stelle der Matrizen verrechnet.
</div>
</section>

<div class="ab-info" markdown="1">
Die Verkäufe beider Tage zusammen ergeben sich, indem man die Einträge an gleicher Stelle, also mit gleichem Index $ij$, addiert. So rechnet man allgemein: Zwei Matrizen $A$ und $B$ gleicher Dimension werden **addiert** bzw. **subtrahiert**, indem man die Einträge an gleicher Stelle addiert bzw. subtrahiert. Den Eintrag in Zeile $i$ und Spalte $j$ der Summe schreibt man $(A + B)\_{ij}$. Im folgenden Beispiel ist $(A + B)\_{12} = -1 + 5 = 4$.


$$
\begin{pmatrix} 3 & -1 \\ 2 & 4 \end{pmatrix} + \begin{pmatrix} 1 & 5 \\ -2 & 0 \end{pmatrix} = \begin{pmatrix} 4 & 4 \\ 0 & 4 \end{pmatrix}.
$$

Eine Matrix wird mit einer Zahl $\lambda$ (in diesem Zusammenhang auch **Skalar** genannt) **multipliziert**, indem man **jeden** Eintrag mit $\lambda$ multipliziert: $\lambda \cdot A = (\lambda \cdot a_{ij})$. Die erwarteten Verkäufe am Samstag sind also $2 \cdot M$, kurz $2M$. Ein Minuszeichen vor einer Matrix bedeutet $-A = (-1) \cdot A$.

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Dimensionen prüfen:** Summe und Differenz sind nur definiert, wenn beide Matrizen gleich viele Zeilen **und** gleich viele Spalten haben. Gleich viele Einträge genügen nicht, und fehlende Einträge darf man nicht mit Nullen auffüllen. Das Ergebnis hat dieselbe Dimension.
2. **Vervielfachen vor Addieren und Subtrahieren**, wie bei Termen mit Zahlen; was in Klammern steht, zuerst.
3. **Eintragsweise rechnen:** Negative Einträge beim Subtrahieren in Klammern schreiben, z. B. $0 - (-2) = 2$; ein Minuszeichen vor einer Matrix ändert das Vorzeichen jedes Eintrags.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

$P$ und $R$ sind $2 \times 3$-Matrizen, $Q$ ist eine $3 \times 2$-Matrix und $S$ eine $2 \times 2$-Matrix. Entscheide, ob der Ausdruck definiert ist, und gib gegebenenfalls die Dimension des Ergebnisses an; sonst setze einen Strich.

| Ausdruck | definiert (ja/nein) | Dimension des Ergebnisses |
|---|---|---|
| $P + R$ | | |
| $P + Q$ | | |
| $3 \cdot Q$ | | |
| $S - P$ | | |
| $2 \cdot P - R$ | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Ausdruck | definiert | Dimension |
|---|---|---|
| $P + R$ | ja | $2 \times 3$ |
| $P + Q$ | nein (Zeilen- und Spaltenzahl verschieden, obwohl beide 6 Einträge haben) | – |
| $3 \cdot Q$ | ja | $3 \times 2$ |
| $S - P$ | nein (gleiche Zeilenzahl, aber verschiedene Spaltenzahl) | – |
| $2 \cdot P - R$ | ja | $2 \times 3$ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Gegeben sind

$$
A = \begin{pmatrix} 4 & -1 & 0 \\ 2 & 3 & -5 \end{pmatrix}, \quad
B = \begin{pmatrix} 1 & -2 & 3 \\ -1 & 2 & -2 \end{pmatrix}.
$$

Berechne $A - 2 \cdot B$. Vervollständige dazu die Rechnung.

**Schritt 1:** Dimensionen prüfen

$A$ und $B$ sind beide <span class="ab-luecke"></span>-Matrizen. Die Differenz ist also definiert, und das Ergebnis hat dieselbe Dimension.

**Schritt 2:** $B$ mit der Zahl $2$ multiplizieren

$$
2 \cdot B = \begin{pmatrix} 2 \cdot 1 & 2 \cdot (-2) & 2 \cdot 3 \\[1mm] \luecke[25mm] & \luecke[25mm] & \luecke[25mm] \end{pmatrix} = \begin{pmatrix} 2 & -4 & 6 \\[1mm] \luecke[15mm] & \luecke[15mm] & \luecke[15mm] \end{pmatrix}
$$

**Schritt 3:** $2 \cdot B$ von $A$ subtrahieren

$$
\begin{aligned}
A - 2 \cdot B &= \begin{pmatrix} 4 - 2 & -1 - (-4) & 0 - 6 \\[1mm] \luecke[40mm] & \luecke[40mm] & \luecke[40mm] \end{pmatrix} \\[2mm]
&= \begin{pmatrix} \luecke[15mm] & \luecke[15mm] & \luecke[15mm] \\[1mm] \luecke[15mm] & \luecke[15mm] & \luecke[15mm] \end{pmatrix}
\end{aligned}
$$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
Schritt 1: $A$ und $B$ sind beide $2 \times 3$-Matrizen.

$$
2 \cdot B = \begin{pmatrix} 2 \cdot 1 & 2 \cdot (-2) & 2 \cdot 3 \\ 2 \cdot (-1) & 2 \cdot 2 & 2 \cdot (-2) \end{pmatrix} = \begin{pmatrix} 2 & -4 & 6 \\ -2 & 4 & -4 \end{pmatrix}
$$

$$
A - 2 \cdot B = \begin{pmatrix} 4 - 2 & -1 - (-4) & 0 - 6 \\ 2 - (-2) & 3 - 4 & -5 - (-4) \end{pmatrix} = \begin{pmatrix} 2 & 3 & -6 \\ 4 & -1 & -1 \end{pmatrix}
$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="5" data-raum="4" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="5" markdown="1">
Beide Matrizen sind $2 \times 2$-Matrizen. Zuerst die Klammer, dann mit $4$ multiplizieren:

$$
A + B = \begin{pmatrix} 0 + (-1) & 2 + 5 \\ 7 + (-5) & 9 + (-2) \end{pmatrix} = \begin{pmatrix} -1 & 7 \\ 2 & 7 \end{pmatrix}
$$

$$
4 \cdot (A + B) = \begin{pmatrix} 4 \cdot (-1) & 4 \cdot 7 \\ 4 \cdot 2 & 4 \cdot 7 \end{pmatrix} = \begin{pmatrix} -4 & 28 \\ 8 & 28 \end{pmatrix}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="13" data-raum="6" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
Beide Matrizen sind $3 \times 2$-Matrizen. Zuerst $-A$ und $3 \cdot B$, dann addieren:

$$
-A = \begin{pmatrix} -7 & -1 \\ 3 & -2 \\ 8 & 7 \end{pmatrix}, \qquad
3 \cdot B = \begin{pmatrix} -6 & -15 \\ -21 & -27 \\ -15 & -9 \end{pmatrix}
$$

$$
-A + 3 \cdot B = \begin{pmatrix} -7 + (-6) & -1 + (-15) \\ 3 + (-21) & -2 + (-27) \\ 8 + (-15) & 7 + (-9) \end{pmatrix} = \begin{pmatrix} -13 & -16 \\ -18 & -29 \\ -7 & -2 \end{pmatrix}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,5,3" data-titel="Aufgabe 6" data-zusatz="Alle Einträge der fehlerhaften Lösung sind durch $3$ teilbar. Warum ist das bei $3 \cdot A - B$ im Allgemeinen nicht zu erwarten?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

a) Bestimme die Zahlen $\lambda$, $x$ und $y$ so, dass gilt:

$$
\lambda \cdot \begin{pmatrix} 1 & x \\ -2 & 3 \end{pmatrix} + \begin{pmatrix} 2 & 5 \\ y & -1 \end{pmatrix} = \begin{pmatrix} 5 & 11 \\ -8 & 8 \end{pmatrix}
$$

<div class="ab-raum" style="--zeilen:4"></div>

b) Begründe, ob es eine Zahl $\lambda$ gibt, sodass gilt:

$$
\lambda \cdot \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} = \begin{pmatrix} 2 & 4 \\ 6 & 9 \end{pmatrix}
$$

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Man vergleicht die Einträge an gleicher Stelle und beginnt mit einem Eintrag, in dem nur eine Unbekannte vorkommt.

- Zeile 1, Spalte 1: $\lambda \cdot 1 + 2 = 5$, also $\lambda = 3$.
- Zeile 1, Spalte 2: $3x + 5 = 11$, also $x = 2$.
- Zeile 2, Spalte 1: $3 \cdot (-2) + y = -8$, also $y = -2$.

Probe mit dem letzten Eintrag: $3 \cdot 3 + (-1) = 8$, das stimmt.

b) Nein. Aus dem Eintrag oben links folgt $\lambda = 2$, das passt auch zu $4$ und $6$. Unten rechts müsste dann aber $2 \cdot 4 = 8$ stehen, nicht $9$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,4,6,8" data-titel="Abschlusscheck"></div>
</section>
