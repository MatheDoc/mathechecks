---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Matrizengleichungen"
check_id: lineare-algebra__matrizenrechnung__06
gebiet: lineare-algebra
lernbereich: matrizenrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/arbeitsblatt/06-matrizengleichungen.html
---

<div class="ab-szenario" markdown="1">
Eine Gleichung wie $3 \cdot x = 12$ löst man, indem man mit dem Kehrwert $\tfrac{1}{3}$ multipliziert. Bei Matrizen gibt es keine Division; die Rolle des Kehrwerts übernimmt die **Inverse** $A^{-1}$ einer quadratischen Matrix $A$. Für sie gilt $A^{-1} \cdot A = A \cdot A^{-1} = E$; die Einheitsmatrix $E$ hat auf der Hauptdiagonale Einsen und sonst Nullen. In einer **Matrizengleichung** wie $A \cdot X = B$ ist eine Matrix $X$ die Unbekannte.
</div>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Für alle $2 \times 2$-Matrizen $A$ und $B$ gilt $A \cdot B = B \cdot A$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Für jede $2 \times 2$-Matrix $X$ gilt $E \cdot X = X$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Ist $A$ invertierbar, so gilt $A^{-1} \cdot A \cdot X = X$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Jede quadratische Matrix besitzt eine Inverse.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Für eine $2 \times 2$-Matrix $A$ ist $A + 1$ definiert.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Verständnisfrage" markdown="1">
1. Falsch: Im Allgemeinen ist $A \cdot B \neq B \cdot A$; die Reihenfolge der Faktoren zählt.
2. Richtig: $E$ verhält sich beim Multiplizieren wie die Zahl $1$; jede Zeile von $E$ greift genau einen Eintrag der Spalte von $X$ heraus.
3. Richtig: $A^{-1} \cdot A = E$ und $E \cdot X = X$.
4. Falsch: Es gibt quadratische Matrizen ohne Inverse, z. B. wenn eine Zeile ein Vielfaches einer anderen ist.
5. Falsch: Eine Matrix plus eine Zahl ist nicht definiert. Die Rolle der $1$ übernimmt die Einheitsmatrix: $A + E$.
</div>

<div class="ab-info" markdown="1">
Eine Matrizengleichung löst man fast wie eine Gleichung mit Zahlen: Summanden bringt man durch Addieren oder Subtrahieren auf die andere Seite, einen Faktor neben $X$ beseitigt man durch Multiplizieren mit seiner Inversen. Weil die Reihenfolge zählt, multipliziert man mit $A^{-1}$ auf **derselben Seite**, auf der $A$ neben $X$ steht, und zwar auf beiden Seiten der Gleichung:

$$
\begin{align*}
A \cdot X = B \quad &\Rightarrow \quad A^{-1} \cdot A \cdot X = A^{-1} \cdot B \quad \Rightarrow \quad X = A^{-1} \cdot B \\
X \cdot A = B \quad &\Rightarrow \quad X \cdot A \cdot A^{-1} = B \cdot A^{-1} \quad \Rightarrow \quad X = B \cdot A^{-1}
\end{align*}
$$

In der Notiz neben der Gleichung zeigt der Malpunkt die Seite: $\mid A^{-1} \cdot$ heißt „von links“, $\mid \cdot\, A^{-1}$ heißt „von rechts“. Kommt $X$ mehrfach vor, klammert man $X$ aus und schreibt dafür $X = E \cdot X$ bzw. $X = X \cdot E$, z. B. $X - A \cdot X = (E - A) \cdot X$. Steht $X$ links vom Faktor, wird nach rechts ausgeklammert: $X \cdot (\ldots)$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. Die Gleichung formal nach $X$ auflösen, ohne schon zu rechnen: zuerst rückgängig machen, was zuletzt an $X$ herangerechnet wurde. Bei $A \cdot X - B$ zuerst $B$ addieren, bei $A \cdot (X - B)$ zuerst mit $A^{-1}$ multiplizieren.
2. Die benötigte Inverse bestimmen, mit dem Rechner oder dem Gauß-Jordan-Algorithmus. Gibt es keine, lässt sich die Gleichung so nicht nach $X$ auflösen.
3. Die Matrizen in der Reihenfolge des aufgelösten Terms einsetzen und ausrechnen, die Produkte mit dem Rechner.
4. Probe: $X$ in die Ausgangsgleichung einsetzen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Die Matrizen $A$, $B$ und $C$ sind quadratisch und invertierbar.

a) Ergänze die Lücken.

$$
\begin{align*}
X \cdot A - B &= C &&\mid +B \\
X \cdot A &= \luecke[25mm] &&\mid \cdot\, A^{-1} \\
X &= \luecke[50mm]
\end{align*}
$$

b) Ergänze die Umformungen in der rechten Spalte.

$$
\begin{align*}
A &= B - C \cdot X &&\mid \luecke[20mm] \\
A - B &= -C \cdot X &&\mid \luecke[20mm] \\
B - A &= C \cdot X &&\mid \luecke[20mm] \\
C^{-1} \cdot (B - A) &= X
\end{align*}
$$

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

$$
\begin{align*}
X \cdot A - B &= C &&\mid +B \\
X \cdot A &= C + B &&\mid \cdot\, A^{-1} \\
X &= (C + B) \cdot A^{-1}
\end{align*}
$$

Die Klammer ist nötig: $A^{-1}$ wird mit der ganzen Seite $C + B$ multipliziert.

b) $\mid -B$, dann $\mid \cdot\, (-1)$, dann $\mid C^{-1} \cdot$ (von links, weil $C$ links neben $X$ steht). Also $X = C^{-1} \cdot (B - A)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Löse die Gleichungen nach $X$ auf, ohne zu rechnen. Bringe dazu alle Summanden mit $X$ auf eine Seite und klammere $X$ aus. Die benötigten Inversen existieren.

a) $X = X \cdot A + B$

<div class="ab-raum" style="--zeilen:3"></div>

b) $A \cdot X = X + B$

<div class="ab-raum" style="--zeilen:4"></div>

c) $2 \cdot X + A \cdot X = B$

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $X$ steht links von $A$, also wird nach rechts ausgeklammert:

$$
\begin{align*}
X &= X \cdot A + B &&\mid -X \cdot A \\
X - X \cdot A = X \cdot (E - A) &= B &&\mid \cdot\, (E - A)^{-1} \\
X &= B \cdot (E - A)^{-1}
\end{align*}
$$

b)

$$
\begin{align*}
A \cdot X &= X + B &&\mid -X \\
A \cdot X - X = (A - E) \cdot X &= B &&\mid (A - E)^{-1} \cdot \\
X &= (A - E)^{-1} \cdot B
\end{align*}
$$

c) Aus $2 \cdot X = 2 \cdot E \cdot X$ folgt

$$
\begin{align*}
2 \cdot X + A \cdot X = (2 \cdot E + A) \cdot X &= B &&\mid (2 \cdot E + A)^{-1} \cdot \\
X &= (2 \cdot E + A)^{-1} \cdot B
\end{align*}
$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="16" data-raum="0,4" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="16" markdown="1">
a)

$$
\begin{align*}
(X + B) \cdot A &= C &&\mid \cdot\, A^{-1} \\
X + B &= C \cdot A^{-1} &&\mid -B \\
X &= C \cdot A^{-1} - B
\end{align*}
$$

b) Mit dem Rechner:

$$
A^{-1} = \begin{pmatrix} 1 & 3 \\ -1 & -2 \end{pmatrix}, \quad
C \cdot A^{-1} = \begin{pmatrix} 6 & 1 \\ -1 & -7 \end{pmatrix}, \quad
X = \begin{pmatrix} 6 & 1 \\ -1 & -7 \end{pmatrix} - \begin{pmatrix} 1 & 1 \\ 4 & -4 \end{pmatrix} = \begin{pmatrix} 5 & 0 \\ -5 & -3 \end{pmatrix}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="8" data-raum="0,4" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="8" markdown="1">
a)

$$
\begin{align*}
A \cdot X + X = (A + E) \cdot X &= B &&\mid (A + E)^{-1} \cdot \\
X &= (A + E)^{-1} \cdot B
\end{align*}
$$

b) Mit dem Rechner:

$$
A + E = \begin{pmatrix} 0 & 1 \\ -1 & 7 \end{pmatrix}, \quad
(A + E)^{-1} = \begin{pmatrix} 7 & -1 \\ 1 & 0 \end{pmatrix}, \quad
X = \begin{pmatrix} 5 & 2 \\ -1 & -4 \end{pmatrix}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,5,3" data-titel="Aufgabe 5" data-zusatz="Mache die Probe: Setze das Ergebnis der fehlerhaften Lösung in die Ausgangsgleichung ein."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Gegeben sind die Matrizen

$$
A = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}, \quad
B = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}, \quad
C = \begin{pmatrix} 2 & 3 \\ 7 & 11 \end{pmatrix}
$$

und die Matrizengleichung $A \cdot X \cdot B = C$.

a) Löse die Gleichung nach $X$ auf.

<div class="ab-raum" style="--zeilen:3"></div>

b) Bestimme $X$.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) $A$ steht links neben $X$, $B$ rechts. Deshalb wird einmal von links und einmal von rechts multipliziert:

$$
\begin{align*}
A \cdot X \cdot B &= C &&\mid A^{-1} \cdot \\
X \cdot B &= A^{-1} \cdot C &&\mid \cdot\, B^{-1} \\
X &= A^{-1} \cdot C \cdot B^{-1}
\end{align*}
$$

b) Mit dem Rechner:

$$
A^{-1} = \begin{pmatrix} 1 & 0 \\ -3 & 1 \end{pmatrix}, \quad
B^{-1} = \begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}, \quad
A^{-1} \cdot C = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}, \quad
X = \begin{pmatrix} 2 & -1 \\ 1 & 0 \end{pmatrix}
$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,5,7,8" data-titel="Abschlusscheck"></div>
</section>
