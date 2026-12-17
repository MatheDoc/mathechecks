---
layout: module
title: "Lineare Gleichungssysteme erklärt – Lösungsverfahren und Lösungsarten"
description: "Lineare Gleichungssysteme erklärt: Lösungsverfahren Schritt für Schritt, Lösungsarten, Rangkriterium und LGS mit Parameter – mit Beispielen."
page_context: Lernbereich
nav: dashboard
body_class: page-module
module_key: skript
published: true
lernbereich: lineare-gleichungssysteme
gebiet: lineare-algebra
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/skript.html
---

# Lineare Gleichungssysteme: Lösungsverfahren, Lösungsarten und Rangkriterium

## Einführung

Ein lineares Gleichungssystem (LGS) besteht aus mehreren linearen Gleichungen, die alle zugleich erfüllt sein sollen. In diesen Gleichungen treten eine oder mehrere Unbekannte auf, jeweils nur mit Zahlen multipliziert, nie miteinander oder als Potenz. Ein einfaches Beispiel ist das folgende LGS mit den Unbekannten $x$ und $y$:

$$
\begin{align*}
x + 2y &= 21 \\
4x - 2y &= -6
\end{align*}
$$

Ein LGS zu **lösen** bedeutet, Werte für die Unbekannten zu bestimmen, sodass alle Gleichungen des Systems gleichzeitig erfüllt sind. Im Beispiel ist das $x = 3$ und $y = 9$. Ob ein Ergebnis stimmt, zeigt die **Probe**: Einsetzen in jede Gleichung liefert $3 + 2\cdot 9 = 21$ und $4\cdot 3 - 2\cdot 9 = -6$, beide Gleichungen sind erfüllt.

In diesem Lernbereich geht es um drei Fragen: Wie löst man ein LGS systematisch? Wie viele Lösungen kann ein LGS haben? Und wie hängt das von einem Parameter in den Gleichungen ab? LGS treten in vielen Anwendungen auf, etwa bei Gleichgewichtsanalysen in der Ökonomie, bei Stromnetzberechnungen oder beim Ausgleichen chemischer Reaktionsgleichungen. Wie man ein LGS aus einer Sachsituation aufstellt, zeigen andere Lernbereiche, zum Beispiel die mehrstufigen Produktionsprozesse.

## Lösungsverfahren

Alle Verfahren verfolgen dieselbe Idee: Die Gleichungen werden so kombiniert, dass nur noch eine Unbekannte in einer Gleichung auftritt.

### LGS mit zwei Unbekannten lösen

Im LGS aus der Einführung lassen sich $x$ und $y$ nicht direkt berechnen, da in jeder Gleichung zwei Unbekannte auftreten. Für solche LGS mit zwei Unbekannten gibt es drei klassische Verfahren. Wir zeigen sie am LGS

$$
\begin{align*}
\mathrm{I}:\quad & 2x + y = 13 \\
\mathrm{II}:\quad & 3x - y = 7
\end{align*}
$$

**Gleichsetzungsverfahren:** Wir lösen beide Gleichungen nach derselben Unbekannten auf und setzen die Ergebnisse gleich. Hier lösen wir beide Gleichungen nach $y$ auf:

$$
\begin{align*}
\mathrm{I}:\quad & 2x + y = 13 \Rightarrow y = 13 - 2x \\
\mathrm{II}:\quad & 3x - y = 7 \Rightarrow y = 3x - 7
\end{align*}
$$

Gleichsetzen der beiden rechten Seiten liefert eine Gleichung mit nur einer Unbekannten:

$$
13 - 2x = 3x - 7 \;\Rightarrow\; 20 = 5x \;\Rightarrow\; x = 4.
$$

Eingesetzt in eine der Ausgangsgleichungen, etwa $\mathrm{I}$, folgt $2\cdot 4 + y = 13$, also $y = 5$.

**Einsetzungsverfahren:** Wir lösen eine Gleichung nach einer Unbekannten auf und setzen den Ausdruck in die andere Gleichung ein. Aus $\mathrm{II}$ erhalten wir $y = 3x - 7$. Einsetzen in $\mathrm{I}$ ergibt:

$$
2x + (3x - 7) = 13 \;\Rightarrow\; 5x - 7 = 13 \;\Rightarrow\; 5x = 20 \;\Rightarrow\; x = 4.
$$

Mit $x = 4$ folgt $y = 3\cdot 4 - 7 = 5$.

**Additionsverfahren:** Die Gleichungen werden (ggf. nach geeigneter Multiplikation) so addiert oder subtrahiert, dass eine Unbekannte herausfällt. Im Beispiel heben sich die $y$-Terme bereits direkt auf:

$$
\mathrm{I} + \mathrm{II}:\quad (2x + y) + (3x - y) = 13 + 7 \;\Rightarrow\; 5x = 20 \;\Rightarrow\; x = 4.
$$

Einsetzen in $\mathrm{I}$ liefert wieder $2\cdot 4 + y = 13$, also $y = 5$.

**Welches Verfahren?** Alle drei führen zum selben Ergebnis. Das Gleichsetzungsverfahren lohnt sich, wenn beide Gleichungen schon nach derselben Unbekannten aufgelöst sind, das Einsetzungsverfahren, wenn eine Unbekannte allein steht. Das Additionsverfahren ist am vielseitigsten: Stehen vor einer Unbekannten Gegenzahlen oder Vielfache, fällt sie durch Addieren oder Subtrahieren heraus. Eine Probe in **beiden** Gleichungen deckt Rechenfehler auf: Mit $x = 4$ und $y = 5$ gilt $2\cdot 4 + 5 = 13$ und $3\cdot 4 - 5 = 7$.

{% include check-anker.html nummer="1" %}

### Gauß-Algorithmus

Der Gauß-Algorithmus ist im Grunde eine systematische Erweiterung des Additionsverfahrens. Durch geschickte Umformungen der Gleichungen wird das System schrittweise vereinfacht, bis sich die Lösungen direkt berechnen lassen.

Die Stärke des Gauß-Algorithmus liegt darin, dass er grundsätzlich für beliebig viele Gleichungen und Unbekannte anwendbar ist. Der Einfachheit halber verzichten wir dabei meist auf die Bezeichnung der Unbekannten und stellen das Gleichungssystem stattdessen in einer übersichtlichen Matrixform dar, der **erweiterten Koeffizientenmatrix**. Diese Matrixform erhalten wir, indem wir die Unbekannten und Rechenzeichen auslassen; die Koeffizienten müssen dabei konsequent untereinander geschrieben werden. Aus dem LGS

$$
\begin{align*}
a_{11}x_1 + a_{12}x_2 + a_{13}x_3 &= b_1 \\
a_{21}x_1 + a_{22}x_2 + a_{23}x_3 &= b_2 \\
a_{31}x_1 + a_{32}x_2 + a_{33}x_3 &= b_3
\end{align*}
$$

wird so beispielsweise

$$
\left(\begin{array}{ccc|c}
a_{11} & a_{12} & a_{13} & b_1\\
a_{21} & a_{22} & a_{23} & b_2\\
a_{31} & a_{32} & a_{33} & b_3
\end{array}\right)
$$

Im Anschluss wird diese Matrix mit Hilfe der sogenannten elementaren Zeilenumformungen in eine obere Dreiecksform überführt, das heißt in eine Matrix, bei der alle Elemente unterhalb der Diagonalen gleich null sind. Diese elementaren Zeilenumformungen sind:

- Vertauschen zweier Zeilen
- Multiplizieren einer Zeile mit einem von null verschiedenen Faktor
- Addieren oder Subtrahieren eines Vielfachen einer Zeile zu einer anderen Zeile

Sie ändern die Lösungsmenge nicht, denn jede lässt sich durch eine entsprechende Umformung wieder rückgängig machen. Das folgende interaktive Beispiel zeigt das Vorgehen am LGS

$$
\begin{align*}
x_1 + 2x_2 + 3x_3 &= 6 \\
2x_1 + 3x_2 + x_3 &= 6 \\
3x_1 + x_2 + 2x_3 &= 6
\end{align*}
$$

Klicke auf „weiter", um schrittweise die rechts notierten Zeilenumformungen anzuwenden, bis die Matrix in oberer Dreiecksform vorliegt.

{% include widgets/widget-gauss-schritte.html
  id="gauss-bsp-grundlegend"
  matrix='[[1,2,3,6],[2,3,1,6],[3,1,2,6]]'
  steps='[{"title":"erste Spalte unterhalb der Diagonalen räumen","ops":[["addMul",1,0,-2,"\\mathrm{II}-2\\cdot \\mathrm{I}"],["addMul",2,0,-3,"\\mathrm{III}-3\\cdot \\mathrm{I}"]]},{"title":"zweite Spalte unterhalb der Diagonalen räumen","ops":[["addMul",2,1,-5,"\\mathrm{III}-5\\cdot \\mathrm{II}"]]}]'
%}

In der Dreiecksform enthält die letzte Zeile nur noch eine Unbekannte: $18x_3 = 18$, also $x_3 = 1$. Beim **Rückwärtseinsetzen** werden die Zeilen von unten nach oben gelöst: Aus $-x_2 - 5x_3 = -6$ folgt $x_2 = 1$, aus der ersten Zeile $x_1 = 1$.

Das folgende Beispiel zeigt den Fall, in dem zu Beginn ein Zeilentausch nötig ist, um in der linken oberen Ecke eine Zahl ungleich null zu erhalten.

{% include widgets/widget-gauss-schritte.html
  id="gauss-bsp-tausch"
  matrix='[[0,1,2,7],[1,2,1,8],[2,3,1,13]]'
  steps='[{"title":"Zeilen tauschen, damit oben links keine 0 steht","ops":[["swap",0,1,"\\mathrm{I} \\leftrightarrow \\mathrm{II}"]]},{"title":"erste Spalte unterhalb der Diagonalen räumen","ops":[["addMul",2,0,-2,"\\mathrm{III}-2\\cdot \\mathrm{I}"]]},{"title":"zweite Spalte unterhalb der Diagonalen räumen","ops":[["addMul",2,1,1,"\\mathrm{III}+\\mathrm{II}"]]}]'
%}

**Diagonalform:** Statt rückwärts einzusetzen, kann man die Umformungen auch nach oben fortsetzen, bis über und unter der Diagonalen nur Nullen stehen und auf der Diagonalen Einsen. In dieser **Diagonalform** (auch reduzierte Stufenform) steht die Lösung direkt rechts vom Strich. Für das erste Beispiel lautet sie

$$
\left(\begin{array}{ccc|c}
1 & 0 & 0 & 1\\
0 & 1 & 0 & 1\\
0 & 0 & 1 & 1
\end{array}\right),
$$

also $x_1 = x_2 = x_3 = 1$. Taschenrechner und Computeralgebrasysteme geben das Ergebnis des Gauß-Algorithmus meist in dieser Form aus.

{% include check-anker.html nummer="2" %}

## Lösbarkeit

Bisher hatten alle LGS genau eine Lösung. Das muss nicht so sein: Ein LGS kann auch keine oder unendlich viele Lösungen haben.

### LGS mit unendlich vielen Lösungen lösen

Der Gauß-Algorithmus zeigt, welcher Fall vorliegt. Entscheidend ist die letzte Zeile der Stufenform. Für drei LGS mit drei Unbekannten ergibt sich zum Beispiel:

$$
\left(\begin{array}{ccc|c}
1 & 0 & 3 & 9\\
0 & 2 & -5 & -8\\
0 & 0 & 4 & 8
\end{array}\right)
\qquad
\left(\begin{array}{ccc|c}
1 & 2 & 1 & 3\\
0 & -1 & -1 & -4\\
0 & 0 & 0 & -3
\end{array}\right)
\qquad
\left(\begin{array}{ccc|c}
1 & 2 & 1 & 3\\
0 & -1 & -1 & -4\\
0 & 0 & 0 & 0
\end{array}\right)
$$

- **Links:** Die letzte Zeile $4x_3 = 8$ liefert $x_3 = 2$, Rückwärtseinsetzen ergibt $x_2 = 1$ und $x_1 = 3$. Das LGS hat **genau eine Lösung**.
- **Mitte:** Die letzte Zeile bedeutet $0 = -3$. Das ist eine falsche Aussage, kein Zahlentripel erfüllt sie. Das LGS hat **keine Lösung**.
- **Rechts:** Die letzte Zeile bedeutet $0 = 0$. Sie ist immer erfüllt und liefert keine Bedingung. Für drei Unbekannte bleiben nur zwei Gleichungen, das LGS hat **unendlich viele Lösungen**.

**Parameter:** Im rechten Fall ist für $x_3$ jede reelle Zahl möglich. Wir setzen $x_3 = t$ mit $t\in\mathbb{R}$ und lösen die übrigen Zeilen rückwärts in Abhängigkeit von $t$:

$$
\begin{align*}
\mathrm{II}:\quad & -x_2 - t = -4 \Rightarrow x_2 = 4 - t\\
\mathrm{I}:\quad & x_1 + 2(4 - t) + t = 3 \Rightarrow x_1 = t - 5
\end{align*}
$$

Jeder Wert von $t$ liefert eine Lösung, etwa $t = 0$ die Lösung $x_1 = -5$, $x_2 = 4$, $x_3 = 0$ und $t = 5$ die Lösung $x_1 = 0$, $x_2 = -1$, $x_3 = 5$. Statt $x_3$ hätten wir auch $x_1$ oder $x_2$ gleich $t$ setzen können. Die Gestalt der Lösung sähe dann anders aus, die Menge der Lösungen ist aber dieselbe.

**Lösungsvektor:** Die drei Werte lassen sich untereinander als Vektor schreiben und nach konstanten Anteilen und Vielfachen von $t$ trennen:

$$
\vec x = \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = \begin{pmatrix} t - 5 \\ 4 - t \\ t \end{pmatrix} = \begin{pmatrix} -5 \\ 4 \\ 0 \end{pmatrix} + t \cdot \begin{pmatrix} 1 \\ -1 \\ 1 \end{pmatrix}
$$

Der erste Vektor enthält die Zahlen ohne $t$, der zweite die Faktoren vor $t$. In der dritten Komponente stehen $0$ und $1$, denn $x_3 = 0 + 1\cdot t$.

**Unterbestimmte LGS:** Unendlich viele Lösungen treten typischerweise auf, wenn ein LGS weniger Gleichungen als Unbekannte hat, zum Beispiel

$$
\begin{align*}
x_1 + 4x_2 + 3x_3 &= 2 \\
2x_1 + 6x_2 + 8x_3 &= 3
\end{align*}
$$

Nach dem Gauß-Algorithmus ($\mathrm{II} - 2\cdot \mathrm{I}$) lautet die zweite Zeile $-2x_2 + 2x_3 = -1$. Mit $x_3 = t$ ergibt sich $x_2 = 0{,}5 + t$ und aus der ersten Zeile $x_1 = -7t$, also

$$
\vec x = \begin{pmatrix} 0 \\ 0{,}5 \\ 0 \end{pmatrix} + t \cdot \begin{pmatrix} -7 \\ 1 \\ 1 \end{pmatrix}.
$$

**Aus der Diagonalform ablesen:** Liefert der Rechner eine Diagonalform mit Nullzeile, wird die Unbekannte ohne eigene Diagonal-Eins zum Parameter. Aus

$$
\left(\begin{array}{ccc|c}
1 & 0 & 2 & 8\\
0 & 1 & -1 & 3
\end{array}\right)
$$

folgt mit $x_3 = t$: $x_1 + 2t = 8$ und $x_2 - t = 3$, also $x_1 = 8 - 2t$ und $x_2 = 3 + t$. Beim Auflösen wechselt der $t$-Term die Seite und damit sein Vorzeichen.

{% include check-anker.html nummer="3" %}

### Anzahl der Lösungen mit dem Rangkriterium bestimmen

Mit Hilfe des Rangkriteriums können wir systematisch angeben, wie viele Lösungen ein LGS besitzt. Zunächst benötigen wir die Definition des **Rangs** einer Matrix: Eine Matrix liege in Zeilenstufenform vor. Dann heißt die Anzahl der Zeilen, in denen nicht alle Elemente 0 sind, Rang der Matrix, in Kurzschreibweise $\operatorname{rg}(A)$. Die **Zeilenstufenform** verallgemeinert die obere Dreiecksform: In jeder Zeile liegt das erste von null verschiedene Element weiter rechts als in der darüberliegenden Zeile, und unterhalb dieser führenden Elemente stehen nur Nullen.

Diese Definition ist anwendbar auf gewöhnliche Koeffizientenmatrizen, z. B.

$$
A=
\begin{pmatrix}
-4 & 5  & 0\\
0 & 8  & 1\\
0 & 0  & 0
\end{pmatrix}
$$

als auch auf erweiterte Koeffizientenmatrizen, z. B.

$$
(A\mid y)=
\left(\begin{array}{ccc|c}
-4 & 5 & 0 & 2\\
0 & 8 & 1  & 0\\
0 & 0 & 0  & 1
\end{array}\right).
$$

In diesen Beispielen ist $\operatorname{rg}(A)=2$, da die letzte Zeile von $A$ nur aus Nullen besteht, und $\operatorname{rg}(A\mid y)=3$, da alle drei Zeilen von $(A\mid y)$ von 0 verschiedene Elemente haben.

**Rangkriterium:** Wir betrachten das LGS $(A\mid y)$. Die Anzahl der Spalten von $A$, d. h. die Anzahl der Unbekannten, bezeichnen wir mit $n$. Dann gilt für die Anzahl der Lösungen:

* $\operatorname{rg}(A)=\operatorname{rg}(A\mid y)=n$: genau eine Lösung
* $\operatorname{rg}(A)=\operatorname{rg}(A\mid y)<n$: unendlich viele Lösungen
* $\operatorname{rg}(A)<\operatorname{rg}(A\mid y)$: keine Lösung

Das passt zu den drei Fällen der Lösbarkeit: Ist $\operatorname{rg}(A)<\operatorname{rg}(A\mid y)$, gibt es eine Zeile der Form $0 = c$ mit $c\neq 0$, also einen Widerspruch. Ist $\operatorname{rg}(A)=\operatorname{rg}(A\mid y)<n$, bleiben weniger Gleichungen als Unbekannte, und es entsteht mindestens ein Parameter.

**Unter- und überbestimmte LGS:** In einem LGS muss die Anzahl der Unbekannten nicht mit der Anzahl der Gleichungen übereinstimmen. Wir nennen LGS mit mehr Unbekannten als Gleichungen **unterbestimmt** und LGS mit weniger Unbekannten als Gleichungen **überbestimmt**. Auch sie werden mit dem Gauß-Algorithmus auf Zeilenstufenform gebracht. Zum Beispiel führt das überbestimmte LGS

$$
\begin{align*}
x_1 + 2x_2  &= 4 \\
3x_1 + 4x_2  &= 3 \\
2x_1 + x_2  &= 5
\end{align*}
$$

mit $\mathrm{II}-3\cdot \mathrm{I}$, $\mathrm{III}-2\cdot \mathrm{I}$ und anschließend $3\cdot \mathrm{II}-2\cdot \mathrm{III}$ auf die letzte Zeile $0 = -21$: Hier ist $\operatorname{rg}(A) = 2 < 3 = \operatorname{rg}(A\mid y)$, das LGS hat keine Lösung. Im häufigen, aber nicht ausnahmslosen Fall gilt:

- Anzahl Gleichungen = Anzahl Unbekannte: genau eine Lösung
- unterbestimmtes LGS: unendlich viele Lösungen
- überbestimmtes LGS: keine Lösung

„Ein überbestimmtes LGS hat nie eine Lösung.“ Stimmt das? Nein: Sind überzählige Gleichungen Kombinationen der übrigen, entstehen Nullzeilen $0 = 0$, und das LGS kann sehr wohl lösbar sein. Ebenso kann ein LGS mit gleich vielen Gleichungen und Unbekannten keine oder unendlich viele Lösungen haben. Sicher entscheidet nur das Rangkriterium.

**Homogene LGS:** Stehen rechts vom Strich nur Nullen, heißt das LGS homogen. Es ist immer lösbar, denn $x_1 = x_2 = \dots = 0$ erfüllt jede Gleichung. Die Frage ist nur, ob es weitere Lösungen gibt: Das ist genau dann der Fall, wenn $\operatorname{rg}(A) < n$ gilt.

{% include check-anker.html nummer="4" %}

### Lösbarkeit in Abhängigkeit von einem Parameter untersuchen

Enthält ein LGS neben den Unbekannten einen Parameter, etwa $r\in\mathbb{R}$, hängt die Anzahl der Lösungen oft von dessen Wert ab:

$$
\begin{align*}
\mathrm{I}:\quad & 2x_1 + x_3 = 0 \\
\mathrm{II}:\quad & -2x_2 + 4x_3 = 0 \\
\mathrm{III}:\quad & 2x_2 - r\,x_3 = 2
\end{align*}
$$

Der Gauß-Algorithmus läuft wie gewohnt, der Parameter wird dabei wie eine Zahl mitgeführt. Hier genügt $\mathrm{II} + \mathrm{III}$:

$$
(4 - r)\cdot x_3 = 2
$$

An dieser Zeile hängt alles. Ob man durch $4 - r$ teilen darf, hängt von $r$ ab, deshalb unterscheiden wir zwei Fälle:

- **$r = 4$:** Die Zeile wird zu $0\cdot x_3 = 2$, also $0 = 2$. Das LGS hat **keine Lösung**.
- **$r \neq 4$:** Dann ist $4 - r \neq 0$ und $x_3 = \frac{2}{4-r}$. Mit $\mathrm{II}$ und $\mathrm{I}$ folgen $x_2$ und $x_1$ eindeutig, das LGS hat **genau eine Lösung**.

Unendlich viele Lösungen gibt es hier für kein $r$, denn auf der rechten Seite steht $2 \neq 0$. Steht der Parameter auch rechts, kann sich das ändern. Lautet die dritte Gleichung $2x_2 - r\,x_3 = r - 4$, ergibt dieselbe Rechnung $(4 - r)\cdot x_3 = r - 4$:

- **$r = 4$:** $0\cdot x_3 = 0$ ist immer erfüllt, das LGS hat **unendlich viele Lösungen**.
- **$r \neq 4$:** $x_3 = -1$, das LGS hat **genau eine Lösung**.

Allgemein führt die letzte Zeile auf die Form $a\cdot x_3 = b$, wobei $a$ und $b$ vom Parameter abhängen:

| letzte Zeile $a\cdot x_3 = b$ | Anzahl der Lösungen |
|---|---|
| $a \neq 0$ | genau eine |
| $a = 0$ und $b \neq 0$ | keine |
| $a = 0$ und $b = 0$ | unendlich viele |

Das ist das Rangkriterium in kurzer Form: Für $a = 0$ sinkt $\operatorname{rg}(A)$ unter $n$, und $b$ entscheidet, ob $\operatorname{rg}(A\mid y)$ größer ist.

„Ich teile durch $4 - r$ und erhalte $x_3 = \frac{2}{4-r}$, also ist das LGS immer eindeutig lösbar.“ Stimmt das? Nein: Für $r = 4$ wäre das eine Division durch 0. Bevor man durch einen Term mit Parameter teilt, wird der Fall „Term $= 0$“ getrennt untersucht. Der Parameter sollte deshalb möglichst erst in der letzten Zeile stehen; notfalls lohnt ein Zeilentausch, damit nicht schon früh durch einen solchen Term geteilt werden muss.

{% include check-anker.html nummer="5" %}
