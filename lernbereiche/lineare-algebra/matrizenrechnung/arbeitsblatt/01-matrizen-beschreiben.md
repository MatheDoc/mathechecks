---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Matrizen beschreiben"
check_id: lineare-algebra__matrizenrechnung__01
gebiet: lineare-algebra
lernbereich: matrizenrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/arbeitsblatt/01-matrizen-beschreiben.html
---

<div class="ab-szenario" markdown="1">
Oft gehören Zahlen in Zeilen und Spalten zusammen, etwa in einer Tabelle. Eine Bäckerei notiert, wie viele Brötchen, Brezeln und Croissants ihre beiden Filialen an einem Vormittag verkauft haben:

| | Brötchen | Brezeln | Croissants |
|---|---|---|---|
| Filiale 1 | 120 | 45 | 30 |
| Filiale 2 | 95 | 60 | 25 |

Lässt man die Beschriftungen weg, bleibt ein rechteckiges Zahlenschema, eine **Matrix**:

$$
V = \begin{pmatrix} 120 & 45 & 30 \\ 95 & 60 & 25 \end{pmatrix}
$$

Mit Matrizen kann man rechnen. Zuerst braucht man aber eine Sprache dafür, wie groß eine Matrix ist und wo welche Zahl steht.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Die Aussagen beziehen sich auf die Matrix $V$ der Bäckerei. Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>$V$ hat 2 Zeilen und 3 Spalten.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Zahl in Zeile 2 und Spalte 1 gibt an, wie viele Brötchen Filiale 2 verkauft hat.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>In Zeile 1 und Spalte 2 steht dieselbe Zahl wie in Zeile 2 und Spalte 1.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Summe der Zahlen in Zeile 1 gibt an, wie viele Brötchen beide Filialen zusammen verkauft haben.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig.
2. Richtig: Zeile 2 gehört zu Filiale 2, Spalte 1 zu den Brötchen (95).
3. Falsch: In Zeile 1 und Spalte 2 steht 45 (Brezeln, Filiale 1), in Zeile 2 und Spalte 1 steht 95 (Brötchen, Filiale 2).
4. Falsch: Zeile 1 enthält alle Verkäufe von Filiale 1 ($120 + 45 + 30 = 195$ Backwaren). Die Brötchen beider Filialen stehen in Spalte 1.
</div>
</section>

<div class="ab-info" markdown="1">
Eine Matrix mit $m$ Zeilen und $n$ Spalten heißt $m \times n$-Matrix (gesprochen „$m$ kreuz $n$“); $m \times n$ ist ihre **Dimension**. Den **Eintrag** in der $i$-ten Zeile und $j$-ten Spalte bezeichnet man mit dem kleinen Buchstaben der Matrix und den beiden Nummern als Index: $V$ ist eine $2 \times 3$-Matrix mit $v_{13} = 30$ und $v_{22} = 60$. Kurz schreibt man $V = (v_{ij})$.

Einige Matrizen haben eigene Namen:

- Eine **quadratische Matrix** hat gleich viele Zeilen wie Spalten.
- Ein **Spaltenvektor** hat nur eine Spalte, ein **Zeilenvektor** nur eine Zeile. Vektoren schreibt man mit Pfeil, z. B. $\vec{s}$.
- Die **Nullmatrix** $O$ enthält nur Nullen.
- Die **Einheitsmatrix** $E$ (mit drei Zeilen: $E_3$) ist quadratisch und hat auf der Hauptdiagonale (von links oben nach rechts unten) Einsen, sonst Nullen.

Statt die Einträge aufzuzählen, kann man eine **Bildungsvorschrift** angeben: eine Regel, die jeden Eintrag aus seiner Zeilennummer $i$ und seiner Spaltennummer $j$ berechnet. Bei $a_{ij} = 3i - j$ ist zum Beispiel $a_{23} = 3 \cdot 2 - 3 = 3$. Eine Bildungsvorschrift darf auch Fälle unterscheiden, etwa $i = j$ und $i \neq j$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Dimension angeben:** erst die Zeilen zählen, dann die Spalten ($2 \times 3$ ist nicht $3 \times 2$).
- **Eintrag ablesen:** mit dem ersten Index die Zeile suchen, mit dem zweiten die Spalte. Im Allgemeinen ist $a_{12} \neq a_{21}$.
- **Matrix aus einer Bildungsvorschrift aufstellen:** Zeile für Zeile vorgehen und für jeden Eintrag $i$ und $j$ einsetzen; bei einer Fallunterscheidung zuerst prüfen, welcher Fall gilt.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gegeben sind

$$
C = \begin{pmatrix} 2 & -3 \\ 0 & 5 \\ 7 & 1 \end{pmatrix}, \quad
D = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \quad
F = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \quad
\vec{s} = \begin{pmatrix} 4 \\ -2 \\ 6 \end{pmatrix}, \quad
\vec{z} = \begin{pmatrix} 5 & 0 & -1 & 3 \end{pmatrix}.
$$

Ergänze die Tabelle. Als Name kommen Einheitsmatrix, Nullmatrix, Spaltenvektor und Zeilenvektor infrage; hat die Matrix keinen dieser Namen, setze einen Strich.

| Matrix | Dimension | quadratisch (ja/nein) | Name |
|---|---|---|---|
| $C$ | | | |
| $D$ | | | |
| $F$ | | | |
| $\vec{s}$ | | | |
| $\vec{z}$ | | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Matrix | Dimension | quadratisch | Name |
|---|---|---|---|
| $C$ | $3 \times 2$ | nein | – |
| $D$ | $2 \times 2$ | ja | Einheitsmatrix |
| $F$ | $2 \times 3$ | nein | Nullmatrix |
| $\vec{s}$ | $3 \times 1$ | nein | Spaltenvektor |
| $\vec{z}$ | $1 \times 4$ | nein | Zeilenvektor |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Die $3 \times 3$-Matrix $K = (k_{ij})$ ist gegeben durch die Bildungsvorschrift

$$
k_{ij} = \begin{cases} i \cdot j & \text{für } i \geq j \\ 0 & \text{für } i < j \end{cases}
$$

Bestimme $K$. Vervollständige dazu die Rechnung: Prüfe für jeden Eintrag zuerst, welcher Fall gilt.

$$
\begin{align*}
k_{11}&: \quad 1 \geq 1, \text{ also } k_{11} = 1 \cdot 1 = 1 \\[1mm]
k_{12}&: \quad 1 < 2, \text{ also } k_{12} = 0 \\[1mm]
k_{13}&: \quad 1 \;\luecke[15mm]\; 3, \text{ also } k_{13} = \luecke[25mm] \\[1mm]
k_{21}&: \quad 2 \;\luecke[15mm]\; 1, \text{ also } k_{21} = \luecke[25mm] \\[1mm]
k_{22}&: \quad \luecke[30mm], \text{ also } k_{22} = \luecke[25mm]
\end{align*}
$$

Bestimme die übrigen Einträge ohne Vorgaben und trage alle Einträge ein.

$$
K = \begin{pmatrix} 1 & 0 & \luecke[15mm] \\[1mm] \luecke[15mm] & \luecke[15mm] & \luecke[15mm] \\[1mm] \luecke[15mm] & \luecke[15mm] & \luecke[15mm] \end{pmatrix}
$$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">

$$
\begin{align*}
k_{13}&: \quad 1 < 3, \text{ also } k_{13} = 0 \\
k_{21}&: \quad 2 \geq 1, \text{ also } k_{21} = 2 \cdot 1 = 2 \\
k_{22}&: \quad 2 \geq 2, \text{ also } k_{22} = 2 \cdot 2 = 4 \\
k_{23}&: \quad 2 < 3, \text{ also } k_{23} = 0 \\
k_{31}&: \quad 3 \geq 1, \text{ also } k_{31} = 3 \cdot 1 = 3 \\
k_{32}&: \quad 3 \geq 2, \text{ also } k_{32} = 3 \cdot 2 = 6 \\
k_{33}&: \quad 3 \geq 3, \text{ also } k_{33} = 3 \cdot 3 = 9
\end{align*}
\qquad
K = \begin{pmatrix} 1 & 0 & 0 \\ 2 & 4 & 0 \\ 3 & 6 & 9 \end{pmatrix}
$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="12" data-raum="0,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="12" markdown="1">
a) $A$ hat 4 Zeilen und 2 Spalten: $m = 4$, $n = 2$.

b) $a_{21}$ steht in Zeile 2 und Spalte 1: $a_{21} = -4$. $a_{12}$ steht in Zeile 1 und Spalte 2: $a_{12} = 4$. $a_{32}$ steht in Zeile 3 und Spalte 2: $a_{32} = -1$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="14" data-raum="3" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="14" markdown="1">
Auf und über der Hauptdiagonale ist $i \leq j$, dort steht die Zeilennummer $i$. Unter der Hauptdiagonale ist $i > j$, dort steht $-j$, also die Spaltennummer mit Minuszeichen:

$$
\begin{align*}
a_{11} &= 1, & a_{12} &= 1, & a_{13} &= 1, \\
a_{21} &= -1, & a_{22} &= 2, & a_{23} &= 2, \\
a_{31} &= -1, & a_{32} &= -2, & a_{33} &= 3
\end{align*}
\qquad
A = \begin{pmatrix} 1 & 1 & 1 \\ -1 & 2 & 2 \\ -1 & -2 & 3 \end{pmatrix}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="2,5,2" data-titel="Aufgabe 6" data-zusatz="Um wie viel ändert sich ein Eintrag mit $a_{ij} = 2i + j$, wenn man in der Matrix eine Zeile nach unten geht? Prüfe damit die fehlerhafte Lösung."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Hier ist die Matrix gegeben und die Bildungsvorschrift gesucht. Gib jeweils eine Bildungsvorschrift an, die alle Einträge liefert.

a) Die Vorschrift hat die Form $g_{ij} = r \cdot i + s \cdot j$ mit zwei Zahlen $r$ und $s$.

$$
G = \begin{pmatrix} 2 & 5 & 8 \\ 1 & 4 & 7 \end{pmatrix}, \qquad g_{ij} = \luecke[50mm]
$$

b) Die Vorschrift braucht eine Fallunterscheidung.

$$
H = \begin{pmatrix} 2 & 1 & 1 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}
$$

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Nach rechts ($j$ wächst um $1$) wachsen die Einträge um $3$, also $s = 3$. Nach unten ($i$ wächst um $1$) sinken sie um $1$, also $r = -1$:

$$
g_{ij} = 3j - i
$$

Probe: $g_{11} = 3 \cdot 1 - 1 = 2$ und $g_{23} = 3 \cdot 3 - 2 = 7$.

b) Auf der Hauptdiagonale ($i = j$) steht $2$, darüber ($i < j$) steht $1$, darunter ($i > j$) steht $0$:

$$
h_{ij} = \begin{cases} 2 & \text{für } i = j \\ 1 & \text{für } i < j \\ 0 & \text{für } i > j \end{cases}
$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,1,2,3,6" data-titel="Abschlusscheck"></div>
</section>
