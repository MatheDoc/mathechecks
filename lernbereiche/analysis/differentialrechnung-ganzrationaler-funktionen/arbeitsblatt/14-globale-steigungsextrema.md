---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Am steilsten und am flachsten"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__14
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/14-globale-steigungsextrema.html
---

<style>
/* Nur dieses Blatt: Graphen flacher als der Standard */
.ab-szenario .graph-auto { height: 56mm; margin: -4mm 0 -1mm; }
.ab-neben { display: flex; gap: 6mm; break-inside: avoid; }
.ab-neben > div { flex: 1; min-width: 0; }
.ab-neben .graph-auto { height: 48mm; margin: -4mm 0 -3mm; }
.ab-inhalt table.ab-werte th, .ab-inhalt table.ab-werte td { text-align: center; min-width: 18mm; }
[data-ab-training] .ab-training > p { margin-top: 0; margin-bottom: 1mm; }
</style>

<div class="ab-szenario" markdown="1">
**Szenario.** Im Freibad steht eine Wasserrutsche. Das Bild zeigt sie von der Seite. Ihr Verlauf wird für $0\le x\le 9$ beschrieben durch

$$h(x)=0{,}01x^3-0{,}12x^2-0{,}3x+5{,}4$$

Dabei ist $x$ die waagerechte Entfernung vom Start in Metern (m) und $h(x)$ die Höhe über dem Wasser in Metern.

{% include graph.html
   funktionen='[{"name":"h(x)", "term":"0.01*x^3-0.12*x^2-0.3*x+5.4", "beschriftung_x":3, "beschriftung_seite":"rechts"}]'
   xmin=0 xmax=9 ymin=0 ymax=6 xachse="x in m" yachse="h(x) in m" xdtick=1
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) In welcher Höhe beginnt die Rutsche? $\;\luecke[15mm]$ m

b) Welches Vorzeichen hat die Steigung $h'(x)$ auf der ganzen Rutsche? <span class="ab-optionen"><span class="ab-kreuz">positiv</span><span class="ab-kreuz">negativ</span></span>

c) Wo ist die Rutsche am steilsten? <span class="ab-optionen"><span class="ab-kreuz">am Start</span><span class="ab-kreuz">etwa in der Mitte</span><span class="ab-kreuz">am Ende</span></span>

d) Wo ist sie am flachsten? <span class="ab-optionen"><span class="ab-kreuz">am Start</span><span class="ab-kreuz">etwa in der Mitte</span><span class="ab-kreuz">am Ende</span></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) in 5,4 m Höhe

b) negativ, denn es geht überall abwärts

c) etwa in der Mitte

d) am Ende, dort verläuft sie fast waagerecht
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
Die Steigung von $f$ an einer Stelle $x$ ist $f'(x)$. Wer die größte oder kleinste Steigung auf einem Definitionsbereich $D$ sucht, sucht also die **globalen Extremwerte von $f'$** (globale Steigungsextrema), nicht die von $f$. Im Beispiel auf $D=[0;5]$ liegt die kleinste Steigung im Wendepunkt $W$, die größte am rechten Rand.

<div class="ab-neben">
<div>
{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.25*x^3-1.5*x^2+2*x+1", "color":"#4363d8", "beschriftung_x":4.6, "beschriftung_seite":"links", "xmin":0, "xmax":5}]'
   punkte='[{"x":2,"y":1,"text":"Wendepunkt","label":"W","label_seite":"rechts"}]'
   xmin=-1 xmax=6 ymin=-3 ymax=7 xdtick=1
%}
</div>
<div>
{% include graph.html
   funktionen='[{"name":"f\u2032(x)", "term":"0.75*x^2-3*x+2", "color":"#e6194b", "beschriftung_x":4.6, "beschriftung_seite":"links", "xmin":0, "xmax":5}]'
   punkte='[
     {"x":2,"y":-1,"text":"kleinste Steigung","label":"kleinste Steigung","label_seite":"unten"},
     {"x":5,"y":5.75,"text":"größte Steigung","label":"größte Steigung","label_seite":"links"}
   ]'
   xmin=-1 xmax=6 ymin=-3 ymax=7 xdtick=1
%}
</div>
</div>

Im Inneren kann $f'$ nur dort einen Extremwert haben, wo die Ableitung von $f'$ null ist, also bei $f^{\prime\prime}(x)=0$. Hat $f'$ dort einen Extremwert, ist die Stelle eine Wendestelle von $f$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ableiten:** $f'(x)$ und $f^{\prime\prime}(x)$ bestimmen.
2. **Kandidaten:** $f^{\prime\prime}(x)=0$ lösen und nur Lösungen in $D$ behalten. Dazu die Randstellen von $D$ nehmen.
3. **Steigungen berechnen:** jeden Kandidaten in $f'$ einsetzen, nicht in $f$.
4. **Unbeschränkte Seiten:** Ob $f'(x)$ für $x\to\pm\infty$ gegen $\infty$ oder $-\infty$ geht, entscheidet der Summand von $f'$ mit der höchsten Potenz. Bei $\infty$ gibt es keine größte, bei $-\infty$ keine kleinste Steigung.
5. **Vergleichen:** Vorzeichen beachten, $-5$ ist kleiner als $-1$. Bei negativen Steigungen fällt der Graph dort am steilsten, wo die Steigung am kleinsten ist.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Eine ganzrationale Funktion $f$ dritten Grades ist auf $D=[0;6]$ definiert. Die Tabelle enthält alle Stellen mit $f'(x)=0$ oder $f^{\prime\prime}(x)=0$ und die Ränder.

<table class="ab-werte">
<tbody>
<tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$3$</td><td>$5$</td><td>$6$</td></tr>
<tr><th>$f(x)$</th><td>$10$</td><td>$3$</td><td>$19$</td><td>$35$</td><td>$28$</td></tr>
<tr><th>$f'(x)$</th><td>$-15$</td><td>$0$</td><td>$12$</td><td>$0$</td><td>$-15$</td></tr>
<tr><th>$f^{\prime\prime}(x)$</th><td>$18$</td><td>$12$</td><td>$0$</td><td>$-12$</td><td>$-18$</td></tr>
</tbody>
</table>

a) Welche Stellen sind Kandidaten für die größte und kleinste Steigung? $\;x=\luecke[40mm]$

b) Größte Steigung: $\;\luecke[15mm]\;$ bei $\;x=\luecke[30mm]$

c) Kleinste Steigung: $\;\luecke[15mm]\;$ bei $\;x=\luecke[30mm]$

d) Größter Funktionswert: $\;\luecke[15mm]\;$ bei $\;x=\luecke[30mm]$. Wie groß ist dort die Steigung? $\;\luecke[15mm]$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $x=0$, $x=3$ und $x=6$, also die beiden Ränder und die Stelle mit $f^{\prime\prime}(x)=0$

b) $12$ bei $x=3$

c) $-15$ bei $x=0$ und $x=6$. Der kleinste Wert wird an beiden Rändern angenommen.

d) $35$ bei $x=5$. Dort ist die Steigung $0$, denn es ist ein Hochpunkt.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Gegeben ist die Funktion $f(x)=0{,}5x^4-2x^3-9x^2+4x+1$.

a) Bestimme die größte und die kleinste Steigung auf $D=[0;4]$. Vervollständige die Rechnung.

Kandidaten im Inneren:

$$f'(x)=\luecke[60mm]$$

$$
\begin{aligned}
f^{\prime\prime}(x)=\luecke[60mm]&=0 && \mid :\luecke[15mm]\\[2mm]
x^2-\luecke[15mm]\,x-\luecke[15mm]&=0
\end{aligned}
$$

Mit der $pq$-Formel: $\;x_{1,2}=\luecke[15mm]\pm\sqrt{\luecke[30mm]}=\luecke[15mm]\pm\luecke[15mm]$

Ergebnis: $\;x_1=\luecke[15mm]\;$ und $\;x_2=\luecke[15mm]$. Davon liegt nur $\;x=\luecke[15mm]\;$ in $D$.

Steigungen an allen Kandidaten:

$$
\begin{aligned}
f'(0)&=\luecke[100mm]=\luecke[15mm]\\[2mm]
f'(\luecke[15mm])&=\luecke[100mm]=\luecke[15mm]\\[2mm]
f'(4)&=\luecke[100mm]=\luecke[15mm]
\end{aligned}
$$

Größte Steigung: $\;\luecke[15mm]\;$ bei $\;x=\luecke[15mm]$

Kleinste Steigung: $\;\luecke[15mm]\;$ bei $\;x=\luecke[15mm]$

b) Was ändert sich, wenn $D=[0;\infty)$ ist? Begründe.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Kandidaten im Inneren:

$$
\begin{aligned}
f'(x)&=2x^3-6x^2-18x+4\\
f^{\prime\prime}(x)=6x^2-12x-18&=0 && \mid :6\\
x^2-2x-3&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=1\pm\sqrt{1^2+3}=1\pm 2$, also $x_1=-1$ und $x_2=3$. Nur $x=3$ liegt in $D$.

$$
\begin{aligned}
f'(0)&=4\\
f'(3)&=54-54-54+4=-50\\
f'(4)&=128-96-72+4=-36
\end{aligned}
$$

Größte Steigung: $4$ bei $x=0$. Kleinste Steigung: $-50$ bei $x=3$.

b) Für $x\to\infty$ entscheidet in $f'$ der Summand $2x^3$, also gilt $f'(x)\to\infty$. Es gibt keine größte Steigung mehr. Die kleinste bleibt $-50$ bei $x=3$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="17" data-raum="9,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
a) $(x-1)(x^2-2x+7)=0$, also $x=1$ oder $x^2-2x+7=0$.

Mit der $pq$-Formel: $x_{1,2}=1\pm\sqrt{1^2-7}$. Unter der Wurzel steht $-6$, es gibt keine weitere Lösung.

$$
\begin{aligned}
f'(x)&=0{,}25x^4-x^3+4{,}5x^2-7x+6\\
f'(1)&=0{,}25-1+4{,}5-7+6=2{,}75\\
f'(2)&=4-8+18-14+6=6
\end{aligned}
$$

Für $x\to-\infty$ entscheidet $0{,}25x^4$, also gilt $f'(x)\to\infty$. Die größte Steigung existiert nicht.

b) Die kleinste Steigung ist $m_{\min}=2{,}75$ bei $x_{\min}=1$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Der Verlauf der Wasserrutsche wird für $0\le x\le 9$ beschrieben durch

$$h(x)=0{,}01x^3-0{,}12x^2-0{,}3x+5{,}4$$

Dabei ist $x$ die waagerechte Entfernung vom Start und $h(x)$ die Höhe über dem Wasser, beides in Metern.

a) Berechne die größte und die kleinste Steigung der Rutsche.

<div class="ab-raum" style="--zeilen:8"></div>

b) Die Rutsche darf an keiner Stelle ein Gefälle von mehr als 80 % haben. Hält sie das ein? Wie groß ist das Gefälle an der flachsten Stelle?

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a)

$$
\begin{aligned}
h'(x)&=0{,}03x^2-0{,}24x-0{,}3\\
h^{\prime\prime}(x)=0{,}06x-0{,}24&=0\\
x&=4
\end{aligned}
$$

$$
\begin{aligned}
h'(0)&=-0{,}3\\
h'(4)&=0{,}48-0{,}96-0{,}3=-0{,}78\\
h'(9)&=2{,}43-2{,}16-0{,}3=-0{,}03
\end{aligned}
$$

Die größte Steigung ist $-0{,}03$ bei $x=9$, die kleinste $-0{,}78$ bei $x=4$.

b) Die Rutsche ist dort am steilsten, wo die Steigung am kleinsten ist: 4 m vom Start entfernt mit einem Gefälle von 78 %. Sie hält die Vorgabe ein. Am flachsten ist sie am Ende mit einem Gefälle von nur 3 %.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,5,2" data-titel="Aufgabe 6" data-zusatz="Der Graph von $f$ hat zwischen $x=3$ und $x=7$ einen Hochpunkt. Was bedeutet das für die Steigung bei $x=7$?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Gegeben ist eine beliebige Funktion dritten Grades $f(x)=ax^3+bx^2+cx+d$ auf $D=(-\infty;\infty)$. Dabei ist $a>0$.

a) Begründe, dass $f$ eine kleinste, aber keine größte Steigung hat. Gib die Stelle der kleinsten Steigung mit $a$ und $b$ an.

<div class="ab-raum" style="--zeilen:6"></div>

b) Was ändert sich, wenn $a<0$ ist?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) $f'(x)=3ax^2+2bx+c$ ist für $a>0$ eine nach oben geöffnete Parabel. Für $x\to\pm\infty$ gilt $f'(x)\to\infty$, es gibt also keine größte Steigung. Die kleinste liegt im Scheitelpunkt der Parabel:

$$
\begin{aligned}
f^{\prime\prime}(x)=6ax+2b&=0\\
x&=-\frac{b}{3a}
\end{aligned}
$$

b) Die Parabel ist nach unten geöffnet. An derselben Stelle liegt nun die größte Steigung, eine kleinste gibt es nicht.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,4,8,9" data-titel="Abschlusscheck"></div>
</section>
