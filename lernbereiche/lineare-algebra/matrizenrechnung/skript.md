---
layout: module
title: "Matrizenrechnung erklärt – Multiplikation, Inverse, Matrizengleichungen"
description: "Matrizenrechnung erklärt: Addition, Multiplikation mit einer Zahl, Matrizenmultiplikation, inverse Matrix mit dem Gauß-Jordan-Algorithmus und Matrizengleichungen – Schritt für Schritt mit Beispielen."
page_context: Lernbereich
body_class: page-module
module_key: skript
published: true
lernbereich: matrizenrechnung
gebiet: lineare-algebra
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/skript.html
---

# Matrizenrechnung: Rechenoperationen, inverse Matrix und Matrizengleichungen

## Einführung

Eine **Matrix** ist ein rechteckiges Schema aus Zahlen, die in Zeilen und Spalten angeordnet sind. Ein Beispiel:

$$
A = \begin{pmatrix} 3 & 0 & -2 \\ 1 & 4 & 5 \end{pmatrix}
$$

Diese Matrix hat 2 Zeilen und 3 Spalten. Matrizen fassen viele Zahlen zu einem Objekt zusammen, mit dem man rechnen kann, etwa die Koeffizienten eines linearen Gleichungssystems, den Materialbedarf in einem Produktionsprozess oder Übergangsanteile zwischen Zuständen. Wie man Matrizen in solchen Anwendungen aufstellt und deutet, zeigen andere Lernbereiche. Hier geht es um das Rechnen selbst.

Vieles funktioniert dabei wie bei Zahlen, manches aber nicht. Addieren und Vervielfachen geschehen Eintrag für Eintrag. Die Multiplikation zweier Matrizen folgt einer eigenen Regel, und die Reihenfolge der Faktoren spielt eine Rolle. Eine Division gibt es nicht; an ihre Stelle tritt die **inverse Matrix**. Mit ihr lassen sich schließlich **Matrizengleichungen** lösen, in denen eine Matrix die Unbekannte ist.

## Grundbegriffe und lineare Rechenoperationen

Zuerst geht es um die Sprache, mit der man Matrizen und ihre Einträge beschreibt, dann um die Rechenarten, die Eintrag für Eintrag funktionieren.

### Matrizen beschreiben

**Dimension und Einträge:** Eine Matrix mit $m$ Zeilen und $n$ Spalten heißt $m \times n$-Matrix (gesprochen „$m$ kreuz $n$“). Die Zeilenzahl steht immer zuerst. Den Eintrag in der $i$-ten Zeile und $j$-ten Spalte bezeichnet man mit $a_{ij}$. Für

$$
A = \begin{pmatrix} 3 & 0 & -2 \\ 1 & 4 & 5 \end{pmatrix}
$$

gilt: $A$ ist eine $2 \times 3$-Matrix, $a_{13} = -2$ und $a_{23} = 5$. Kurz schreibt man $A = (a_{ij})$.

Sind $a_{12}$ und $a_{21}$ dasselbe? Nein. $a_{12}$ steht in Zeile 1 und Spalte 2, hier also $0$. $a_{21}$ steht in Zeile 2 und Spalte 1, hier also $1$. Der erste Index nennt immer die Zeile, der zweite die Spalte.

**Besondere Matrizen:**

- Eine **quadratische Matrix** hat gleich viele Zeilen wie Spalten ($m = n$).
- Eine Matrix mit nur einer Spalte heißt **Spaltenvektor**, eine Matrix mit nur einer Zeile **Zeilenvektor**. Zum Beispiel ist $\vec{v}$ ein Spaltenvektor ($3 \times 1$) und $\vec{w}$ ein Zeilenvektor ($1 \times 3$):

  $$
  \vec{v} = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}, \qquad \vec{w} = \begin{pmatrix} 4 & 0 & -2 \end{pmatrix}
  $$

- Die **Nullmatrix** $O$ enthält nur Nullen.
- Die **Einheitsmatrix** $E_n$ (oft kurz $E$) ist quadratisch, hat auf der Hauptdiagonale (von links oben nach rechts unten) Einsen und sonst Nullen, etwa

  $$
  E_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}.
  $$

**Bildungsvorschrift:** Statt die Einträge aufzuzählen, kann man eine Regel angeben, die jeden Eintrag aus seiner Zeilennummer $i$ und Spaltennummer $j$ berechnet. Die $3 \times 3$-Matrix mit $a_{ij} = i \cdot j$ hat in Zeile 2 und Spalte 3 den Eintrag $a_{23} = 2 \cdot 3 = 6$; insgesamt ergibt sich

$$
\begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 3 & 6 & 9 \end{pmatrix}.
$$

Bildungsvorschriften dürfen auch Fallunterscheidungen enthalten. Die Vorschrift $a_{ij} = 1$ für $i = j$ und $a_{ij} = 0$ für $i \neq j$ beschreibt gerade die Einheitsmatrix: Einsen dort, wo Zeilen- und Spaltennummer übereinstimmen, also auf der Hauptdiagonale. Beim Aufstellen geht man am besten Zeile für Zeile vor und prüft für jeden Eintrag, welcher Fall gilt.

{% include check-anker.html nummer="1" %}

### Matrizen addieren, subtrahieren und vervielfachen

Matrizen derselben Dimension lassen sich Eintrag für Eintrag verrechnen. Dabei kommt es auf die Bezeichnungen aus dem Beschreiben von Matrizen an: Einträge „an gleicher Stelle“ sind Einträge mit gleichem Index $ij$.

**Addition und Subtraktion:** Zwei Matrizen **gleicher Dimension** werden addiert bzw. subtrahiert, indem man die Einträge an gleicher Stelle addiert bzw. subtrahiert:

$$
\begin{pmatrix} 3 & -1 \\ 2 & 4 \end{pmatrix} + \begin{pmatrix} 1 & 5 \\ -2 & 0 \end{pmatrix} = \begin{pmatrix} 4 & 4 \\ 0 & 4 \end{pmatrix}
$$

„Eine $2 \times 3$-Matrix und eine $3 \times 2$-Matrix haben beide sechs Einträge, also kann man sie addieren.“ Stimmt das? Nein. Es gibt keine Zuordnung der Einträge an gleicher Stelle; die Summe ist nicht definiert. Auch fehlende Einträge mit Nullen aufzufüllen ist nicht erlaubt.

**Multiplikation mit einer Zahl:** Eine Matrix wird mit einer Zahl $\lambda$ (in diesem Zusammenhang auch **Skalar** genannt) multipliziert, indem man **jeden** Eintrag mit $\lambda$ multipliziert: $\lambda \cdot A = (\lambda \cdot a_{ij})$. Zum Beispiel ist

$$
3 \cdot \begin{pmatrix} 2 & -1 \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 6 & -3 \\ 0 & 12 \end{pmatrix}.
$$

**Rechenregeln:** Weil alles Eintrag für Eintrag geschieht, gelten die vertrauten Regeln: $A + B = B + A$, $(A + B) + C = A + (B + C)$, $A + O = A$ und $\lambda \cdot (A + B) = \lambda \cdot A + \lambda \cdot B$. Ausdrücke wie $2 \cdot A - B$ berechnet man wie Terme mit Zahlen: erst die Vervielfachung, dann die Subtraktion. Ein Minuszeichen vor einer Matrix ändert das Vorzeichen jedes Eintrags, denn $-A = (-1) \cdot A$.

„$2 \cdot A - B$ bedeutet dasselbe wie $2 \cdot (A - B)$.“ Stimmt das? Nein. Ohne Klammer wird nur $A$ verdoppelt; bei $2 \cdot (A - B)$ wird auch $B$ mit $2$ multipliziert. Für die Einträge in Zeile 2 und Spalte 2 mit $a_{22} = 4$ und $b_{22} = -1$ ergibt sich $2 \cdot 4 - (-1) = 9$, mit Klammer dagegen $2 \cdot (4 - (-1)) = 10$. Besonders bei negativen Einträgen lohnt es sich, Subtraktionen mit Klammer zu schreiben.

{% include check-anker.html nummer="2" %}

## Matrizenmultiplikation

Die Multiplikation zweier Matrizen geschieht nicht Eintrag für Eintrag. Ihr Grundbaustein ist das Produkt aus einer Zeile und einer Spalte.

### Matrizen und Vektoren multiplizieren

**Zeile mal Spalte:** Ein Zeilenvektor wird mit einem gleich langen Spaltenvektor multipliziert, indem man die Einträge paarweise multipliziert und die Produkte addiert. Das Ergebnis ist eine Zahl:

$$
\begin{pmatrix} 2 & 1 & 3 \end{pmatrix} \cdot \begin{pmatrix} 4 \\ 5 \\ 1 \end{pmatrix} = 2 \cdot 4 + 1 \cdot 5 + 3 \cdot 1 = 16
$$

**Matrix mal Vektor:** Bei einer Matrix mal einem Spaltenvektor wird jede Zeile der Matrix mit dem Vektor multipliziert. Jede Zeile liefert einen Eintrag des Ergebnisvektors:

$$
\begin{pmatrix} 1 & 2 \\ 3 & 0 \end{pmatrix} \cdot \begin{pmatrix} 4 \\ 1 \end{pmatrix} = \begin{pmatrix} 1 \cdot 4 + 2 \cdot 1 \\ 3 \cdot 4 + 0 \cdot 1 \end{pmatrix} = \begin{pmatrix} 6 \\ 12 \end{pmatrix}
$$

**Matrix mal Matrix:** Das Produkt $C = A \cdot B$ entsteht, indem man jede Zeile von $A$ mit jeder Spalte von $B$ multipliziert. Der Eintrag $c_{ij}$ ist die $i$-te Zeile von $A$ mal die $j$-te Spalte von $B$:

$$
c_{ij} = a_{i1} \cdot b_{1j} + a_{i2} \cdot b_{2j} + \cdots + a_{in} \cdot b_{nj}
$$

**Wann ist ein Produkt definiert?** Zeile mal Spalte funktioniert nur, wenn die Zeilen von $A$ genauso lang sind wie die Spalten von $B$. Das Produkt $A \cdot B$ ist also genau dann definiert, wenn die **Spaltenanzahl von $A$** gleich der **Zeilenanzahl von $B$** ist. Am einfachsten vergleicht man die Dimensionen:

$$
\underbrace{A}_{m \times \mathbf{n}} \cdot \underbrace{B}_{\mathbf{n} \times p} = \underbrace{C}_{m \times p}
$$

Die inneren Zahlen müssen übereinstimmen, die äußeren ergeben die Dimension des Ergebnisses. Eine $2 \times 3$-Matrix mal eine $3 \times 4$-Matrix ergibt eine $2 \times 4$-Matrix. Eine $2 \times 3$-Matrix mal eine $2 \times 2$-Matrix ist dagegen nicht definiert. Auch Vektoren passen in dieses Schema: Ein Spaltenvektor mit drei Einträgen ist eine $3 \times 1$-Matrix.

**Zeilenvektor mal Matrix mal Spaltenvektor:** Mehrere Faktoren multipliziert man schrittweise; ob man dabei vorne oder hinten beginnt, ist egal (Assoziativgesetz $(A \cdot B) \cdot C = A \cdot (B \cdot C)$). Die Dimensionen zeigen, was herauskommt: $(1 \times 2) \cdot (2 \times 2) \cdot (2 \times 1)$ ergibt $1 \times 1$, also eine Zahl. So ist

$$
\begin{pmatrix} 1 & 2 \end{pmatrix} \cdot \begin{pmatrix} 1 & 2 \\ 3 & 0 \end{pmatrix} \cdot \begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 \end{pmatrix} \cdot \begin{pmatrix} 3 \\ 3 \end{pmatrix} = 9.
$$

**Potenzen:** Für eine quadratische Matrix $A$ ist $A^2 = A \cdot A$, $A^3 = A \cdot A \cdot A$ usw. Für nicht quadratische Matrizen ist $A \cdot A$ nicht definiert. „$A^2$ erhält man, indem man jeden Eintrag quadriert.“ Stimmt das? Nein. Für die Matrix $A$ unten links ist $A^2$ die Matrix in der Mitte; die quadrierten Einträge rechts sind etwas ganz anderes:

$$
A = \begin{pmatrix} 1 & 2 \\ 3 & 0 \end{pmatrix}, \qquad
A^2 = A \cdot A = \begin{pmatrix} 7 & 2 \\ 3 & 6 \end{pmatrix}, \qquad
\text{Einträge quadriert: } \begin{pmatrix} 1 & 4 \\ 9 & 0 \end{pmatrix}
$$

**Die Reihenfolge zählt:** Für Zahlen gilt $a \cdot b = b \cdot a$, für Matrizen im Allgemeinen nicht. Mit

$$
P = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}, \qquad Q = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}
$$

ist

$$
P \cdot Q = \begin{pmatrix} 7 & 2 \\ 3 & 1 \end{pmatrix}, \qquad Q \cdot P = \begin{pmatrix} 1 & 2 \\ 3 & 7 \end{pmatrix}.
$$

Bei nicht quadratischen Matrizen kann sogar nur eines der beiden Produkte definiert sein. Deshalb prüft man vor jeder Multiplikation die Dimensionen in der gegebenen Reihenfolge.

**Einheitsmatrix:** Die Einheitsmatrix spielt die Rolle der Zahl $1$: Für eine quadratische Matrix $A$ gilt $A \cdot E = E \cdot A = A$.

{% include check-anker.html nummer="3" %}

## Die inverse Matrix

Für Matrizen gibt es keine Division. An ihre Stelle tritt die Multiplikation mit der inversen Matrix.

### Inverse einer 2×2-Matrix

**Idee:** Die Gleichung $5 \cdot x = 10$ löst man, indem man mit dem Kehrwert $5^{-1} = \frac{1}{5}$ multipliziert, denn $5^{-1} \cdot 5 = 1$. Für Matrizen übernimmt die Einheitsmatrix $E$ die Rolle der $1$. Gesucht ist also zu einer Matrix $A$ eine Matrix, die mit $A$ multipliziert $E$ ergibt.

**Definition:** Ist $A$ eine quadratische Matrix und gilt für eine Matrix $A^{-1}$

$$
A \cdot A^{-1} = A^{-1} \cdot A = E,
$$

dann heißt $A^{-1}$ die **inverse Matrix** (kurz: **Inverse**) von $A$. Eine Matrix, die eine Inverse besitzt, heißt **invertierbar** (oder regulär), sonst **singulär**.

**Prüfen, ob zwei Matrizen zueinander invers sind:** Man berechnet das Produkt und vergleicht mit $E$. Bei quadratischen Matrizen genügt ein Produkt: Ist $A \cdot B = E$, dann ist auch $B \cdot A = E$, und $B$ ist die Inverse von $A$. Enthält $B$ einen Parameter, liefert der Vergleich mit $E$ Bedingungen an den Parameter. Für

$$
A = \begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}, \qquad B = \begin{pmatrix} 2 & -1 \\ t & 3 \end{pmatrix}
$$

ist

$$
A \cdot B = \begin{pmatrix} 6 + t & 0 \\ 10 + 2t & 1 \end{pmatrix}.
$$

Damit $A \cdot B = E$ gilt, muss $6 + t = 1$ und $10 + 2t = 0$ sein. Beide Bedingungen liefern $t = -5$. Wichtig ist, **alle** Einträge zu prüfen: Widersprechen sich die Bedingungen, gibt es keinen passenden Parameterwert.

**Berechnen mit dem Gauß-Jordan-Algorithmus:** Man schreibt $A$ und die Einheitsmatrix nebeneinander und formt mit elementaren Zeilenumformungen (Zeilen vertauschen, eine Zeile mit einer Zahl ungleich null multiplizieren, ein Vielfaches einer Zeile zu einer anderen addieren) so lange um, bis links die Einheitsmatrix steht. Rechts steht dann die Inverse:

$$
(A \mid E) \;\sim\; \cdots \;\sim\; (E \mid A^{-1})
$$

Jede Umformung wird auf die **ganze** Zeile angewendet, links und rechts vom Strich. Die Umformungen sind dieselben wie beim Lösen eines linearen Gleichungssystems; im Grunde löst man mehrere Gleichungssysteme mit derselben Koeffizientenmatrix $A$ auf einmal.

Das folgende Widget zeigt das Vorgehen für

$$
A = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}.
$$

Klicke auf „weiter“ und achte darauf, in welcher Reihenfolge links die Nullen und Einsen entstehen. Welche Matrix steht am Ende rechts?

{% include widgets/widget-gauss-schritte.html
  id="gauss-inverse-2x2"
  matrix='[[2,1,1,0],[4,3,0,1]]'
  split="2"
  done="Links steht die Einheitsmatrix, rechts die Inverse."
  steps='[{"title":"unter der Diagonale eine Null erzeugen","ops":[["addMul",1,0,-2,"\\mathrm{II}-2\\cdot \\mathrm{I}"]]},{"title":"über der Diagonale eine Null erzeugen","ops":[["addMul",0,1,-1,"\\mathrm{I}-\\mathrm{II}"]]},{"title":"Diagonaleintrag auf 1 bringen","ops":[["scale",0,0.5,"\\tfrac{1}{2}\\cdot \\mathrm{I}"]]}]'
%}

Rechts steht am Ende

$$
A^{-1} = \begin{pmatrix} 1{,}5 & -0{,}5 \\ -2 & 1 \end{pmatrix}.
$$

Inverse ganzzahliger Matrizen enthalten also oft Dezimalzahlen oder Brüche. Zur Kontrolle multipliziert man $A \cdot A^{-1}$ und muss $E$ erhalten.

„Die Inverse erhält man, indem man jeden Eintrag durch seinen Kehrwert ersetzt.“ Stimmt das? Nein. Für die Matrix $A$ aus dem Widget ergäbe das

$$
A = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix} \quad \longrightarrow \quad \begin{pmatrix} \frac{1}{2} & 1 \\ \frac{1}{4} & \frac{1}{3} \end{pmatrix},
$$

und schon der erste Eintrag des Produkts mit $A$ ist $2 \cdot \frac{1}{2} + 1 \cdot \frac{1}{4} = 1{,}25$ statt $1$.

**Wann gibt es keine Inverse?**

- Ist $A$ **nicht quadratisch**, gibt es keine Inverse.
- Ist $A$ quadratisch, kann beim Gauß-Jordan-Algorithmus links eine **Nullzeile** entstehen. Dann lässt sich die linke Seite nicht mehr in die Einheitsmatrix überführen, und $A$ ist singulär. Bei

  $$
  A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}
  $$

  liefert $\mathrm{II} - 2 \cdot \mathrm{I}$ links die Zeile $\begin{pmatrix} 0 & 0 \end{pmatrix}$. Der Grund: Die zweite Zeile ist ein Vielfaches der ersten, die Matrix hat keinen vollen Rang.

{% include check-anker.html nummer="4" %}

### Inverse einer 3×3-Matrix

Bei einer $3 \times 3$-Matrix bleibt das Verfahren dasselbe: $(A \mid E_3)$ aufstellen und umformen, bis links $E_3$ steht. Es sind nur mehr Schritte nötig, und eine feste Reihenfolge hilft, den Überblick zu behalten:

1. **Unterhalb der Diagonale Nullen erzeugen,** Spalte für Spalte von links nach rechts. Steht dabei auf der Diagonale eine Null, tauscht man vorher mit einer Zeile darunter.
2. **Oberhalb der Diagonale Nullen erzeugen,** jetzt von der letzten Spalte aus nach links.
3. **Diagonaleinträge auf 1 bringen,** indem man jede Zeile durch ihren Diagonaleintrag teilt.
4. **Ablesen:** Rechts steht $A^{-1}$.

Mit dieser Reihenfolge zerstört kein Schritt eine Null, die vorher erzeugt wurde. Das Teilen am Schluss hat einen Vorteil: Brüche entstehen erst ganz am Ende, alle Zwischenschritte bleiben ganzzahlig, wenn die Matrix ganzzahlig ist.

Im Widget wird die Inverse von

$$
A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 1 & 2 & 1 \end{pmatrix}
$$

bestimmt. Verfolge, in welcher Spalte die jeweils neue Null entsteht. Warum ist hier am Ende kein Teilen nötig?

{% include widgets/widget-gauss-schritte.html
  id="gauss-inverse-3x3"
  matrix='[[1,2,0,1,0,0],[0,1,1,0,1,0],[1,2,1,0,0,1]]'
  split="3"
  done="Links steht die Einheitsmatrix, rechts die Inverse."
  steps='[{"title":"unterhalb der Diagonale Nullen erzeugen","ops":[["addMul",2,0,-1,"\\mathrm{III}-\\mathrm{I}"]]},{"title":"oberhalb der Diagonale: dritte Spalte","ops":[["addMul",1,2,-1,"\\mathrm{II}-\\mathrm{III}"]]},{"title":"oberhalb der Diagonale: zweite Spalte","ops":[["addMul",0,1,-2,"\\mathrm{I}-2\\cdot \\mathrm{II}"]]}]'
%}

Hier stehen nach dem Erzeugen der Nullen auf der Diagonale bereits Einsen, deshalb entfällt Schritt 3. Rechts steht

$$
A^{-1} = \begin{pmatrix} -1 & -2 & 2 \\ 1 & 1 & -1 \\ -1 & 0 & 1 \end{pmatrix}.
$$

**Probe:** Die vollständige Probe $A \cdot A^{-1} = E_3$ kostet neun Zeile-mal-Spalte-Produkte. Eine schnelle Teilprobe ist eine Spalte: $A$ mal die erste Spalte von $A^{-1}$ muss die erste Spalte von $E_3$ ergeben. Hier ist $1 \cdot (-1) + 2 \cdot 1 + 0 \cdot (-1) = 1$, $0 \cdot (-1) + 1 \cdot 1 + 1 \cdot (-1) = 0$ und $1 \cdot (-1) + 2 \cdot 1 + 1 \cdot (-1) = 0$, wie es sein soll.

**Typische Fehler:**

- Umformungen nur links ausführen und die rechte Seite vergessen. Die rechte Seite muss jede Umformung mitmachen, sonst steht am Ende nicht $A^{-1}$ dort.
- In einem Schritt eine Zeile verändern und dieselbe Zeile gleichzeitig als Quelle für eine andere Umformung benutzen. Gleichzeitige Umformungen müssen sich auf die Zeilen vor dem Schritt beziehen.
- Entsteht links eine Nullzeile, ist $A$ singulär. Weiterrechnen ergibt dann keine Inverse.

Für $4 \times 4$-Matrizen und größere funktioniert das Verfahren genauso, ist per Hand aber aufwendig. Solche Inversen bestimmt man mit dem Rechner.

{% include check-anker.html nummer="5" %}

## Matrizengleichungen

Mit der inversen Matrix lassen sich Gleichungen lösen, in denen eine unbekannte Matrix $X$ vorkommt.

### Matrizengleichungen lösen

**Idee:** Eine Matrizengleichung löst man fast wie eine Gleichung mit Zahlen: Summanden bringt man durch Addieren oder Subtrahieren auf die andere Seite, einen Faktor neben $X$ beseitigt man durch Multiplizieren mit seiner Inversen. Aus $A \cdot X + B = C$ wird so zuerst $A \cdot X = C - B$.

**Von links oder von rechts:** Weil die Reihenfolge der Faktoren zählt, muss man mit $A^{-1}$ auf **derselben Seite** multiplizieren, auf der $A$ neben $X$ steht, und zwar auf beiden Seiten der Gleichung:

$$
\begin{align*}
A \cdot X = B \quad &\Rightarrow \quad A^{-1} \cdot A \cdot X = A^{-1} \cdot B \quad \Rightarrow \quad X = A^{-1} \cdot B \\
X \cdot A = B \quad &\Rightarrow \quad X \cdot A \cdot A^{-1} = B \cdot A^{-1} \quad \Rightarrow \quad X = B \cdot A^{-1}
\end{align*}
$$

Dabei wird $A^{-1} \cdot A = E$ und $E \cdot X = X$ genutzt. „Aus $A \cdot X = B$ folgt $X = B \cdot A^{-1}$.“ Stimmt das? Nein. Dann wäre links von links, rechts aber von rechts multipliziert worden; im Allgemeinen ist $A^{-1} \cdot B \neq B \cdot A^{-1}$.

**Voraussetzung:** Die Matrix, mit deren Inverser man multipliziert, muss invertierbar sein. Ist sie es nicht, lässt sich die Gleichung auf diesem Weg nicht nach $X$ auflösen.

**Ausklammern:** Kommt $X$ mehrfach vor, klammert man $X$ aus. Bei $A \cdot X + X = B$ schreibt man $X = E \cdot X$ und erhält

$$
A \cdot X + E \cdot X = (A + E) \cdot X = B \quad \Rightarrow \quad X = (A + E)^{-1} \cdot B.
$$

„$A \cdot X + X = (A + 1) \cdot X$.“ Stimmt das? Nein. Eine Matrix plus eine Zahl ist nicht definiert; die Rolle der $1$ übernimmt die Einheitsmatrix $E$. Steht $X$ links, wird nach rechts ausgeklammert: $X \cdot A + X = X \cdot (A + E)$.

**Vorgehen:**

1. Die Gleichung formal nach $X$ auflösen, ohne schon zu rechnen.
2. Die benötigte Inverse bestimmen, zum Beispiel mit dem Gauß-Jordan-Algorithmus.
3. Die Matrizen in der richtigen Reihenfolge einsetzen und ausrechnen.
4. Probe: $X$ in die Ausgangsgleichung einsetzen.

{% include check-anker.html nummer="6" %}

## Ausblick

### Exkurs: Die Determinante

Die **Determinante** ordnet jeder quadratischen Matrix eine Zahl zu, geschrieben $\det(A)$. Für eine $2 \times 2$-Matrix ist sie das Produkt der Hauptdiagonale minus das Produkt der Nebendiagonale:

$$
\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = a \cdot d - b \cdot c, \qquad \text{z. B.} \quad \det \begin{pmatrix} 3 & 2 \\ 1 & 5 \end{pmatrix} = 3 \cdot 5 - 2 \cdot 1 = 13.
$$

Für eine $3 \times 3$-Matrix

$$
A = \begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix}
$$

gibt es die **Regel von Sarrus**: Man schreibt die ersten beiden Spalten rechts neben die Matrix, addiert die drei Produkte von links oben nach rechts unten und subtrahiert die drei Produkte von rechts oben nach links unten:

$$
\det(A) = a_{11} a_{22} a_{33} + a_{12} a_{23} a_{31} + a_{13} a_{21} a_{32} - a_{13} a_{22} a_{31} - a_{11} a_{23} a_{32} - a_{12} a_{21} a_{33}
$$

Zum Beispiel ist

$$
\det \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 0 \end{pmatrix} = 1 \cdot 5 \cdot 0 + 2 \cdot 6 \cdot 7 + 3 \cdot 4 \cdot 8 - 3 \cdot 5 \cdot 7 - 1 \cdot 6 \cdot 8 - 2 \cdot 4 \cdot 0 = 27.
$$

Größere Determinanten führt man mit der **Laplace-Entwicklung** auf kleinere zurück.

**Wozu?** Die Determinante entscheidet über die Invertierbarkeit:

$$
A \text{ ist invertierbar} \iff \det(A) \neq 0.
$$

Für $2 \times 2$-Matrizen liefert sie sogar eine Formel für die Inverse: Man vertauscht die Einträge der Hauptdiagonale, ändert die Vorzeichen der Nebendiagonale und teilt durch die Determinante,

$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{a \cdot d - b \cdot c} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}, \qquad \text{z. B.} \quad \begin{pmatrix} 3 & 2 \\ 1 & 5 \end{pmatrix}^{-1} = \frac{1}{13} \begin{pmatrix} 5 & -2 \\ -1 & 3 \end{pmatrix}.
$$

Daran sieht man auch: Eine Matrix mit ganzzahligen Einträgen hat genau dann eine ganzzahlige Inverse, wenn ihre Determinante $1$ oder $-1$ ist. Weitere Eigenschaften: $\det(A \cdot B) = \det(A) \cdot \det(B)$, $\det(E) = 1$ und $\det(A^{-1}) = \frac{1}{\det(A)}$.
