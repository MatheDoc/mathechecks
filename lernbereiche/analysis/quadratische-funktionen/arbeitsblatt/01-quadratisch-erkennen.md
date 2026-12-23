---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Quadratische Zusammenhänge erkennen"
check_id: analysis__quadratische-funktionen__01
gebiet: analysis
lernbereich: quadratische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/quadratische-funktionen/arbeitsblatt/01-quadratisch-erkennen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Taucht vor einem Auto ein Hindernis auf, fährt es zunächst ungebremst weiter, bis der Fuß auf dem Bremspedal steht: Das ist der Reaktionsweg. Erst danach beginnt der Bremsweg. Für den Reaktionsweg $R(v)$ und den Bremsweg $s(v)$ lernt man in der Fahrschule Faustformeln. Dabei ist $v$ die Geschwindigkeit in km/h, die Wege ergeben sich in Metern:

$$R(v)=\frac{v}{10}\cdot 3=0{,}3v \qquad\qquad s(v)=\left(\frac{v}{10}\right)^2=0{,}01v^2$$

| Geschwindigkeit $v$ in km/h | $0$ | $10$ | $20$ | $30$ | $40$ | $50$ |
|---|---|---|---|---|---|---|
| Reaktionsweg $R(v)$ in m | $0$ | $3$ | $6$ | $9$ | $12$ | $15$ |
| Bremsweg $s(v)$ in m | $0$ | $1$ | $4$ | $9$ | $16$ | $25$ |

{% include graph.html
   funktionen='[{"name":"R(v)", "term":"0.3*x", "beschriftung_x":58, "beschriftung_seite":"rechts_unten"},{"name":"s(v)", "term":"0.01*x^2", "beschriftung_x":56, "beschriftung_seite":"links"}]'
   xachse="v in km/h" yachse="Weg in m"
   xmin=0 xmax=65 ymin=0 ymax=40
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Bei 30 km/h sind Reaktionsweg und Bremsweg gleich lang.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Je 10 km/h mehr wächst der Reaktionsweg immer um denselben Betrag.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Je 10 km/h mehr wächst der Bremsweg immer um denselben Betrag.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei 100 km/h ist der Bremsweg doppelt so lang wie bei 50 km/h.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Beide Wege sind 9 m lang. Die Graphen schneiden sich dort.
2. Richtig: Es kommen jedes Mal 3 m dazu. Der Reaktionsweg hängt linear von der Geschwindigkeit ab.
3. Falsch: Von 0 auf 10 km/h kommt 1 m dazu, von 40 auf 50 km/h sind es $25-16=9$, also 9 m.
4. Falsch: $s(100)=10^2=100$ und $s(50)=5^2=25$. Der Bremsweg ist viermal so lang, denn die Geschwindigkeit wird quadriert.
</div>
</section>

<div class="ab-info" markdown="1">
Reaktionsweg und Bremsweg ergeben zusammen den Anhalteweg $0{,}01v^2+0{,}3v$. Die Änderungen seiner Werte von Spalte zu Spalte heißen **erste Differenzen**, die Änderungen der ersten Differenzen heißen **zweite Differenzen**:

| $v$ in km/h | $0$ | $10$ | $20$ | $30$ | $40$ | $50$ |
|---|---|---|---|---|---|---|
| Anhalteweg in m | $0$ | $4$ | $10$ | $18$ | $28$ | $40$ |
| erste Differenzen | | $4$ | $6$ | $8$ | $10$ | $12$ |
| zweite Differenzen | | | $2$ | $2$ | $2$ | $2$ |

Der Anhalteweg wächst immer schneller, aber auf gleichmäßige Weise. Das ist typisch für **quadratische** Funktionen. Ihr Term lässt sich in der Form $f(x)=ax^2+bx+c$ mit $a\neq 0$ schreiben; hier ist $a=0{,}01$, $b=0{,}3$ und $c=0$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Wertetabelle mit gleichen Schritten in $x$:** Erste Differenzen bilden. Sind sie konstant, ist der Zusammenhang linear. Sonst zweite Differenzen bilden: Sind diese konstant, ist er quadratisch, andernfalls weder linear noch quadratisch.
- **Funktionsterm:** Klammern ausmultiplizieren, zusammenfassen, dann die höchste Potenz von $x$ ablesen: $x$ linear, $x^2$ quadratisch. Bei $x^3$, $x$ im Nenner oder $x$ im Exponenten ist die Funktion weder linear noch quadratisch.
- **Sachsituation:** Wenn möglich, einen Term aufstellen. Linear: Je Einheit kommt ein fester Betrag dazu oder geht ab. Quadratisch: Eine Größe wird quadriert, oder zwei Größen, die beide linear von $x$ abhängen, werden multipliziert. Weder noch, z. B.: Je Einheit verdoppelt oder halbiert sich der Wert oder ändert sich um einen festen Prozentsatz.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Entscheide jeweils, ob die Wertetabelle zu einem linearen, einem quadratischen oder einem weder linearen noch quadratischen Zusammenhang gehört.

a) Ergänze zuerst die fehlenden Differenzen.

| $x$ | $0$ | $2$ | $4$ | $6$ | $8$ |
|---|---|---|---|---|---|
| $p(x)$ | $2$ | $6$ | $6$ | $2$ | $-6$ |
| erste Differenzen | | $4$ | $0$ | $\luecke[15mm]$ | $\luecke[15mm]$ |
| zweite Differenzen | | | $-4$ | $\luecke[15mm]$ | $\luecke[15mm]$ |

Der Zusammenhang ist <span class="ab-luecke" style="min-width:70mm"></span>.

b)

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $q(x)$ | $2$ | $5$ | $10$ | $17$ | $27$ |

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Erste Differenzen: $4;\ 0;\ {-4};\ {-8}$. Zweite Differenzen: $-4;\ {-4};\ {-4}$. Die zweiten Differenzen sind konstant, der Zusammenhang ist quadratisch. Dass die $x$-Werte in Zweierschritten wachsen, stört nicht; die Schritte müssen nur gleich groß sein.

b) Erste Differenzen: $3;\ 5;\ 7;\ 10$. Zweite Differenzen: $2;\ 2;\ 3$. Ein einziger abweichender Wert genügt: Der Zusammenhang ist weder linear noch quadratisch. Mit $q(4)=26$ wäre er quadratisch.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

a) Vervollständige die Rechnung und gib an, welche Art von Funktion vorliegt.

$$\begin{aligned}
f(x) &= (x+6)^2-x(x+2) \\
&= x^2+\luecke[20mm]+36-x^2-\luecke[20mm] \\
&= \luecke[40mm]
\end{aligned}$$

Die Funktion $f$ ist <span class="ab-luecke" style="min-width:70mm"></span>.

b) Entscheide im Kopf. Kreuze an.

<table>
<thead><tr><th style="width:45mm">Funktionsterm</th><th style="width:20mm; text-align:center">linear</th><th style="width:24mm; text-align:center">quadratisch</th><th style="width:24mm; text-align:center">weder noch</th></tr></thead>
<tbody>
<tr><td>$8-x^2$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$3^x+1$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$\frac{x}{4}-7$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$x^2(x-1)$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$\frac{4}{x}+x$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $f(x)=x^2+12x+36-x^2-2x=10x+36$. $x^2$ hebt sich weg, $f$ ist linear.

b) Begründungen:

- $8-x^2$: quadratisch mit $a=-1$, $b=0$ und $c=8$
- $3^x+1$: weder noch, $x$ steht im Exponenten
- $\frac{x}{4}-7$: linear, denn $\frac{x}{4}=0{,}25x$
- $x^2(x-1)$: weder noch, ausmultipliziert steht dort $x^3-x^2$
- $\frac{4}{x}+x$: weder noch, $x$ steht im Nenner
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

a) Ein Karton mit quadratischer Grundfläche (Seitenlänge $x$ in cm) ist doppelt so hoch wie breit. Gib jeweils einen Term und die Art des Zusammenhangs an.

<table>
<thead><tr><th style="width:84mm">Größe in Abhängigkeit von $x$</th><th style="width:32mm">Term</th><th style="width:54mm">Art des Zusammenhangs</th></tr></thead>
<tbody>
<tr style="height:12mm"><td>Klebeband, das einmal um die vier Seitenwände läuft und sich 5 cm überlappt (Länge in cm)</td><td></td><td></td></tr>
<tr style="height:12mm"><td>Geschenkpapier, das alle sechs Flächen genau bedeckt (Flächeninhalt in cm²)</td><td></td><td></td></tr>
<tr style="height:12mm"><td>Volumen des Kartons (in cm³)</td><td></td><td></td></tr>
</tbody>
</table>

b) Mit 16 m Zaun wird ein rechteckiges Gehege vollständig eingezäunt. Eine Seite ist $x$ Meter lang. Gib die Länge der anderen Seite und den Flächeninhalt $A(x)$ in m² an. Entscheide dann, welche Art von Zusammenhang zwischen $x$ und $A(x)$ besteht.

andere Seite in Metern: $\luecke[30mm]$

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) Terme:

- Klebeband: $4x+5$, linear. Die Überlappung ist nur der Startwert.
- Geschenkpapier: $2\cdot x^2+4\cdot x\cdot 2x=10x^2$, quadratisch. Boden und Deckel haben je den Inhalt $x^2$, die vier Seitenwände je $x\cdot 2x$.
- Volumen: $x\cdot x\cdot 2x=2x^3$, weder linear noch quadratisch.

b) Zwei benachbarte Seiten sind zusammen $16:2=8$ Meter lang, die andere Seite also $8-x$ Meter. Damit ist $A(x)=x(8-x)=8x-x^2$. Der Zusammenhang ist quadratisch: Zwei Größen, die beide linear von $x$ abhängen, werden multipliziert.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="15" data-raum="2,2,2,0,2,0" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="15" markdown="1">
a) linear: Die ersten Differenzen sind konstant $5$.

b) weder linear noch quadratisch: erste Differenzen $3;\ 6;\ 12;\ 24$, zweite Differenzen $3;\ 6;\ 12$. Die Werte verdoppeln sich.

c) quadratisch: $h(x)=-2(x^2-8x+16)+4=-2x^2+16x-28$.

d) linear: Die höchste Potenz ist $x$.

e) quadratisch: Das Dreieck ist ein halbes Quadrat. Für die Schenkellänge $x$ gilt $A(x)=\frac{1}{2}\cdot x\cdot x=\frac{1}{2}x^2$.

f) weder linear noch quadratisch: Für die Kantenlänge $x$ gilt $V(x)=x^3$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="2,3,3" data-titel="Aufgabe 6" data-zusatz="Angenommen, der Zusammenhang wäre quadratisch und die ersten drei Werte der Tabelle stimmen. Welche Flächen wären dann nach 3 und nach 4 Wochen bedeckt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Die $x$-Werte einer Wertetabelle von $f(x)=ax^2+bx+c$ wachsen in Einerschritten. Dann ist $d(x)=f(x+1)-f(x)$ die erste Differenz zwischen den Stellen $x$ und $x+1$. Zeige, dass die zweite Differenz $d(x+1)-d(x)$ immer $2a$ ist.

<div class="ab-raum" style="--zeilen:7"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
Erste Differenz:

$$\begin{aligned}
d(x) &= a(x+1)^2+b(x+1)+c-(ax^2+bx+c) \\
&= ax^2+2ax+a+bx+b+c-ax^2-bx-c \\
&= 2ax+a+b
\end{aligned}$$

Sie hängt linear von $x$ ab. Zweite Differenz:

$$\begin{aligned}
d(x+1)-d(x) &= 2a(x+1)+a+b-(2ax+a+b) \\
&= 2a
\end{aligned}$$

$x$ kommt nicht mehr vor: Die zweiten Differenzen sind an jeder Stelle gleich, nämlich $2a$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,4,6,9" data-titel="Abschlusscheck"></div>
</section>
