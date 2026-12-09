# Berechnung von Flächeninhalten

## Satz

<div style="display:flex; align-items:center; gap:1.5em; break-inside:avoid">
<div style="flex:1; min-width:0">

Es seien $f$ eine auf dem Intervall $[a;\,b]$ stetige Funktion, $F$ eine Stammfunktion von $f$ und $a, b \in \mathbb{R}$.
Dann gilt für den **orientierten Flächeninhalt** zwischen dem Graphen von $f$ und der $x$-Achse im Intervall von $a$ bis $b$:

$$
I = \int_a^b f(x)\, dx = \bigl[F(x)\bigr]_a^b = F(b) - F(a)
$$

</div>
<div style="width:34%; flex:none"><img src="bilder/satz.svg" alt="Graph von f; Fläche zwischen a und b, oberhalb der x-Achse mit +, unterhalb mit − markiert" style="width:100%; height:auto"></div>
</div>

**Sprechweise** $\displaystyle\int_a^b f(x)\,dx$: „Das Integral von $a$ bis $b$ über $f$ von $x$ $dx$.“

> **Integrieren, d. h. die Bestimmung von Flächeninhalten, ist also (im oben genannten Sinn) das Gegenteil vom Ableiten, d. h. der Bestimmung von Steigungen. Diese Erkenntnis ist ein zentrales Resultat der Analysis.**

## Schema

Die Berechnung von Flächeninhalten läuft nach folgendem Schema ab:

1. Gesuchtes Integral formulieren
2. Stammfunktion bestimmen
3. Grenzen in Stammfunktion einsetzen
4. Wert berechnen

## Info

Mit diesem Schema wird immer der sogenannte *orientierte* Flächeninhalt berechnet. Das heißt: Inhalte von Flächen **oberhalb** der $x$-Achse werden als **positiv** interpretiert, Inhalte von Flächen **unterhalb** der $x$-Achse als **negativ**.

> **Achtung:** Beim Einsetzen der unteren Grenze immer eine Klammer um $F(a)$ setzen: $F(b) - \bigl(F(a)\bigr)$.

<div style="page-break-after: always;"></div>

## Beispiele

### Beispiel 1

<div style="display:flex; align-items:center; gap:1.5em; break-inside:avoid">
<div style="flex:1; min-width:0">

**Gegeben:** $f(x) = 0{,}3x^2$\
**Gesucht:** orientierte Fläche zwischen $G_f$ und $x$-Achse von $2$ bis $4$

$$
\begin{aligned}
I &= \int_2^4 0{,}3x^2\, dx \\
&= \bigl[0{,}1x^3\bigr]_2^4 \\
&= 0{,}1 \cdot 4^3 - 0{,}1 \cdot 2^3 \\
&= 5{,}6
\end{aligned}
$$

Der Graph liegt im ganzen Intervall oberhalb der $x$-Achse – daher das positive Ergebnis.

</div>
<div style="width:32%; flex:none"><img src="bilder/beispiel-1.svg" alt="Parabel f(x) = 0,3x², Fläche von 2 bis 4 oberhalb der x-Achse" style="width:100%; height:auto"></div>
</div>

### Beispiel 2

<div style="display:flex; align-items:center; gap:1.5em; break-inside:avoid">
<div style="flex:1; min-width:0">

**Gegeben:** $f(x) = -0{,}6x^2 + x - 2$\
**Gesucht:** orientierte Fläche zwischen $G_f$ und $x$-Achse von $-1$ bis $3$

$$
\begin{aligned}
I &= \int_{-1}^{3} \left(-0{,}6x^2 + x - 2\right) dx \\
&= \bigl[-0{,}2x^3 + 0{,}5x^2 - 2x\bigr]_{-1}^{3} \\
&= -0{,}2 \cdot 3^3 + 0{,}5 \cdot 3^2 - 2 \cdot 3 \\
&\quad - \bigl(-0{,}2 \cdot (-1)^3 + 0{,}5 \cdot (-1)^2 - 2 \cdot (-1)\bigr) \\
&= -6{,}9 - 2{,}7 \\
&= -9{,}6
\end{aligned}
$$

Der Graph liegt im ganzen Intervall unterhalb der $x$-Achse – daher das negative Ergebnis.

</div>
<div style="width:32%; flex:none"><img src="bilder/beispiel-2.svg" alt="Nach unten geöffnete Parabel, Fläche von −1 bis 3 unterhalb der x-Achse" style="width:100%; height:auto"></div>
</div>

### Beispiel 3

<div style="display:flex; align-items:center; gap:1.5em; break-inside:avoid">
<div style="flex:1; min-width:0">

**Gegeben:** $f(x) = 0{,}1x^3 - x$\
**Gesucht:** orientierte Fläche zwischen $G_f$ und $x$-Achse von $-2{,}5$ bis $2{,}5$

$$
\begin{aligned}
I &= \int_{-2{,}5}^{2{,}5} \left(0{,}1x^3 - x\right) dx \\
&= \bigl[0{,}025x^4 - 0{,}5x^2\bigr]_{-2{,}5}^{2{,}5} \\
&= 0{,}025 \cdot 2{,}5^4 - 0{,}5 \cdot 2{,}5^2 \\
&\quad - \bigl(0{,}025 \cdot (-2{,}5)^4 - 0{,}5 \cdot (-2{,}5)^2\bigr) \\
&= 0
\end{aligned}
$$

Der Graph ist punktsymmetrisch zum Ursprung: Die Fläche oberhalb und die Fläche unterhalb der $x$-Achse sind gleich groß (je etwa $2{,}15$) und heben sich auf.

</div>
<div style="width:32%; flex:none"><img src="bilder/beispiel-3.svg" alt="Kubische Funktion, Fläche von −2,5 bis 0 oberhalb, von 0 bis 2,5 unterhalb der x-Achse" style="width:100%; height:auto"></div>
</div>

### Beispiel 4

<div style="display:flex; align-items:center; gap:1.5em; break-inside:avoid">
<div style="flex:1; min-width:0">

**Gegeben:** $f(x) = 0{,}42x^2 - 0{,}8x - 3$\
**Gesucht:** orientierte Fläche zwischen $G_f$ und $x$-Achse von $0$ bis $5$

$$
\begin{aligned}
I &= \int_0^5 \left(0{,}42x^2 - 0{,}8x - 3\right) dx \\
&= \bigl[0{,}14x^3 - 0{,}4x^2 - 3x\bigr]_0^5 \\
&= 0{,}14 \cdot 5^3 - 0{,}4 \cdot 5^2 - 3 \cdot 5 - 0 \\
&= -7{,}5
\end{aligned}
$$

Ein kleiner Teil der Fläche liegt oberhalb der $x$-Achse (etwa $1{,}99$), ein größerer Teil unterhalb (etwa $-9{,}49$). Das Integral fasst beide orientierten Anteile zusammen: $1{,}99 + (-9{,}49) \approx -7{,}5$.

</div>
<div style="width:32%; flex:none"><img src="bilder/beispiel-4.svg" alt="Parabel, Fläche von 0 bis 3,79 unterhalb, von 3,79 bis 5 oberhalb der x-Achse" style="width:100%; height:auto"></div>
</div>

<div style="break-before:page"></div>

# Übungsaufgaben
 
> **Hinweis:** In allen Aufgaben ist der **orientierte** Flächeninhalt gemeint.
 
---
 
## Aufgabe 1 – Integrale berechnen
 
Berechne die folgenden Integrale nach dem Vier-Schritte-Schema.
 
<div style="break-inside:avoid">

a) $\displaystyle\int_{1}^{3} 2x \, dx$

<div style="height:30mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
<div style="break-inside:avoid">

b) $\displaystyle\int_{0}^{2} \left(3x^2 - 1\right) dx$

<div style="height:35mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
<div style="break-inside:avoid">

c) $\displaystyle\int_{-1}^{1} \left(0{,}6x^2 - 2x\right) dx$

<div style="height:40mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
<div style="break-inside:avoid">

d) $\displaystyle\int_{0}^{4} \left(0{,}5x^3 - 2x\right) dx$

<div style="height:40mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
<div style="break-inside:avoid">

e) $\displaystyle\int_{-2}^{0} \left(-0{,}3x^2 + 4\right) dx$

<div style="height:40mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
---
 
## Aufgabe 2 – Oberhalb, unterhalb, beides
 
Gegeben ist $f(x) = -0{,}3x^2 + 1{,}2x$.
 
<div style="break-inside:avoid">

a) Bestimme die Nullstellen von $f$ und skizziere den Graphen im Intervall $[0;\,6]$.

<div style="height:65mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
<div style="break-inside:avoid">

b) Berechne den orientierten Flächeninhalt zwischen $G_f$ und der $x$-Achse
   - (1) von $0$ bis $4$,
   - (2) von $4$ bis $6$,
   - (3) von $0$ bis $6$.

<div style="height:70mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
<div style="break-inside:avoid">

c) Erkläre mithilfe deiner Skizze, warum das Ergebnis in (3) nicht der Größe der eingeschlossenen Fläche entspricht.

<div style="height:30mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
---
 
## Aufgabe 3 – Ohne Rechnung begründen
 
Begründe jeweils, ohne das Integral zu berechnen:
 
<div style="break-inside:avoid">

a) $\displaystyle\int_{1}^{2} \left(x^2 + 1\right) dx > 0$

<div style="height:20mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
<div style="break-inside:avoid">

b) $\displaystyle\int_{-3}^{3} x^3 \, dx = 0$

<div style="height:20mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
<div style="break-inside:avoid">

c) $\displaystyle\int_{0}^{2} \left(-x^2 - 1\right) dx < 0$

<div style="height:20mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
---
 
## Aufgabe 4 – Fehler finden
 
<div style="break-inside:avoid">

Zwei Schüler berechnen $\displaystyle\int_{-2}^{1} \left(0{,}9x^2 - 1\right) dx$. Finde jeweils den Fehler und gib die richtige Lösung an.
 
**Lösung von Schüler A:**
 
$$
\int_{-2}^{1} \left(0{,}9x^2 - 1\right) dx = \left[1{,}8x\right]_{-2}^{1} = 1{,}8 \cdot 1 - 1{,}8 \cdot (-2) = 5{,}4
$$
 
**Lösung von Schüler B:**
 
$$
\begin{aligned}
\int_{-2}^{1} \left(0{,}9x^2 - 1\right) dx &= \left[0{,}3x^3 - x\right]_{-2}^{1} \\
&= 0{,}3 \cdot 1^3 - 1 - 0{,}3 \cdot (-2)^3 - (-2) \\
&= 3{,}7
\end{aligned}
$$

<div style="height:65mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
---
 
## Aufgabe 5 – Grenze oder Parameter gesucht
 
<div style="break-inside:avoid">

a) Bestimme $b > 0$ so, dass gilt: $\displaystyle\int_{0}^{b} 0{,}3x^2 \, dx = 12{,}5$

<div style="height:40mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
<div style="break-inside:avoid">

b) Bestimme $k$ so, dass gilt: $\displaystyle\int_{0}^{2} \left(kx + 1\right) dx = 8$

<div style="height:40mm; margin:0.4em 0 1.4em; border:1px solid #c8c8c8; background-image:linear-gradient(#dcdcdc 1px, transparent 1px), linear-gradient(90deg, #dcdcdc 1px, transparent 1px); background-size:5mm 5mm; background-position:-1px -1px"></div>
</div>
 
---

<div style="page-break-after: always;"></div>

<div style="break-before:page"></div>

# Lösungen
 
**Aufgabe 1**
 
| | Stammfunktion | Ergebnis |
|---|---|---|
| a) | $x^2$ | $9 - 1 = 8$ |
| b) | $x^3 - x$ | $6 - 0 = 6$ |
| c) | $0{,}2x^3 - x^2$ | $-0{,}8 - (-1{,}2) = 0{,}4$ |
| d) | $0{,}125x^4 - x^2$ | $16 - 0 = 16$ |
| e) | $-0{,}1x^3 + 4x$ | $0 - (-7{,}2) = 7{,}2$ |
 
**Aufgabe 2**
 
a) $f(x) = -0{,}3x(x - 4)$, Nullstellen $x_1 = 0$, $x_2 = 4$; nach unten geöffnete Parabel, Scheitel bei $(2 \mid 1{,}2)$.
 
b) Stammfunktion $F(x) = -0{,}1x^3 + 0{,}6x^2$
- (1) $F(4) - F(0) = 3{,}2$
- (2) $F(6) - F(4) = 0 - 3{,}2 = -3{,}2$
- (3) $F(6) - F(0) = 0$
 
c) Die Fläche oberhalb der $x$-Achse (Inhalt $3{,}2$) und die Fläche unterhalb (Inhalt $3{,}2$, negativ gewertet) heben sich auf. Die tatsächlich eingeschlossene Fläche beträgt $6{,}4$ FE.
 
**Aufgabe 3**
 
a) $x^2 + 1 > 0$ für alle $x$ → Graph liegt im ganzen Intervall oberhalb der $x$-Achse.
 
b) $x^3$ ist punktsymmetrisch zum Ursprung → die Flächen links und rechts von $0$ sind gleich groß, aber mit entgegengesetztem Vorzeichen.
 
c) $-x^2 - 1 < 0$ für alle $x$ → Graph liegt vollständig unterhalb der $x$-Achse.
 
**Aufgabe 4**
 
- Schüler A hat **abgeleitet statt integriert** (und den Term $-1$ dabei verloren).
- Schüler B hat beim Einsetzen der unteren Grenze die **Klammer um $F(-2)$ vergessen**; dadurch wird $-(-2)$ statt $+(-2)$ gerechnet.
 
Richtig:
$$
\left[0{,}3x^3 - x\right]_{-2}^{1} = (0{,}3 - 1) - \bigl(0{,}3 \cdot (-8) + 2\bigr) = -0{,}7 - (-0{,}4) = -0{,}3
$$
 
**Aufgabe 5**
 
a) $\left[0{,}1x^3\right]_0^b = 0{,}1b^3 = 12{,}5 \;\Rightarrow\; b^3 = 125 \;\Rightarrow\; b = 5$
 
b) $\left[0{,}5kx^2 + x\right]_0^2 = 2k + 2 = 8 \;\Rightarrow\; k = 3$
 