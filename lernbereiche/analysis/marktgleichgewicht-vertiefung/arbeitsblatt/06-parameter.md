---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Marktgleichgewicht mit Parameter untersuchen"
check_id: analysis__marktgleichgewicht-vertiefung__06
gebiet: analysis
lernbereich: marktgleichgewicht-vertiefung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/marktgleichgewicht-vertiefung/arbeitsblatt/06-parameter.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Fahrradhelme bestehen zum großen Teil aus Kunststoff. Steigt der Kunststoffpreis, verlangen die Hersteller für jede Menge einen höheren Preis. In der **Angebotsfunktion** steht deshalb statt einer festen Zahl der **Parameter** $w$, die **Nachfragefunktion** bleibt unverändert ($x$ ist die Anzahl der Helme, die Preise sind in € pro Helm angegeben):

$$
p_{A,w}(x)=0{,}03x+w\quad\text{mit } w>0\qquad\text{und}\qquad p_N(x)=460e^{-0{,}0004x}-70.
$$

Das Diagramm zeigt die Graphen für vier Werte von $w$.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"460*exp(-0.0004*x)-70", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "beschriftung_x":500, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A,20</sub>(x)", "term":"0.03*x+20", "beschreibung":"w = 20", "color":"#d62728", "xmin":0, "xmax":3500, "beschriftung_x":3500, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A,60</sub>(x)", "term":"0.03*x+60", "beschreibung":"w = 60", "color":"#d62728", "xmin":0, "xmax":3500, "beschriftung_x":3500, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A,100</sub>(x)", "term":"0.03*x+100", "beschreibung":"w = 100", "color":"#d62728", "xmin":0, "xmax":3500, "beschriftung_x":3500, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A,140</sub>(x)", "term":"0.03*x+140", "beschreibung":"w = 140", "color":"#d62728", "xmin":0, "xmax":3500, "beschriftung_x":3500, "beschriftung_seite":"rechts"}
   ]'
   titel="Markt für Fahrradhelme bei verschiedenen Kunststoffpreisen"
   xachse="Menge x in Helmen"
   yachse="Preis p in € pro Helm"
   xmin=0
   xmax=4000
   ymin=0
   ymax=400
   xdtick=500
   ydtick=50
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Lies zu jedem Wert von $w$ das Marktgleichgewicht näherungsweise ab.

| $w$ | 20 | 60 | 100 | 140 |
|---|---|---|---|---|
| Gleichgewichtsmenge $x_G$ in Helmen | | | | |
| Gleichgewichtspreis $p_G$ in € pro Helm | | | | |
{: .ab-ausfuelltabelle}

b) Welche Kennzahl des Marktes gibt $w$ an? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">Höchstpreis</span><span class="ab-kreuz">Mindestangebotspreis</span><span class="ab-kreuz">Sättigungsmenge</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Abgelesene Werte, kleine Abweichungen sind möglich:

| $w$ | 20 | 60 | 100 | 140 |
|---|---|---|---|---|
| Gleichgewichtsmenge $x_G$ in Helmen | 2 550 | 2 150 | 1 800 | 1 500 |
| Gleichgewichtspreis $p_G$ in € pro Helm | 95 | 125 | 155 | 185 |

Je teurer der Kunststoff, desto weniger Helme werden verkauft und desto mehr kostet ein Helm.

b) Mindestangebotspreis: $p_{A,w}(0)=w$ ist der $y$-Achsenabschnitt der Angebotsfunktion.
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
Zu jedem Wert des Parameters gehört eine eigene Funktion, der Index gibt den Parameter an: $p_{A,60}$ ist die Angebotsfunktion für $w=60$. Hängt nur eine der beiden Funktionen vom Parameter ab, wandert der Schnittpunkt auf dem Graphen der anderen. Wohin, erkennt man daran, wie der Parameter den Graphen verändert: Ein größerer Summand verschiebt ihn nach oben, ein größerer positiver Faktor vor der ganzen Funktion streckt ihn in $y$-Richtung. Auch die **Konsumentenrente** $KR$ (Fläche zwischen dem Graphen von $p_N$ und der Geraden $p=p_G$) und die **Produzentenrente** $PR$ (Fläche zwischen dieser Geraden und dem Graphen von $p_A$) hängen dann vom Parameter ab.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Einfluss beurteilen:** Skizziere die Graphen für zwei Werte des Parameters und vergleiche Schnittpunkt und Flächen.
- **Kennzahl in Abhängigkeit vom Parameter:** Rechne wie gewohnt nach $x$. Der Parameter bleibt wie eine Zahl stehen, auch beim Integrieren.
- **Parameter aus einer Vorgabe:** Schreibe die Vorgabe als Gleichung und löse sie nach dem Parameter auf.
  - Beim Preis $P$ wird die Menge $x_0$ angeboten bzw. nachgefragt: $p_A(x_0)=P$ bzw. $p_N(x_0)=P$
  - Die Gleichgewichtsmenge ist $x_0$: $p_N(x_0)=p_A(x_0)$
  - Der Gleichgewichtspreis oder eine Rente ist gegeben: Term der Kennzahl gleich dem Wert setzen.
- **Grenze für ein Marktgleichgewicht:** Höchstpreis gleich Mindestangebotspreis setzen, $p_N(0)=p_A(0)$.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Auf vier Märkten hängt jeweils eine Funktion vom Parameter $w>0$ ab ($x$ in ME, $p$ in GE/ME). Wie verändern sich die Kennzahlen, wenn $w$ größer wird und es weiterhin ein Marktgleichgewicht gibt? Trage ein: + (steigt), − (sinkt) oder 0 (bleibt gleich). Skizzen helfen.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:34%">Markt</th><th style="width:14%">$x_G$</th><th style="width:14%">$p_G$</th><th style="width:17%">Höchstpreis</th><th style="width:21%">Mindest&shy;angebotspreis</th></tr></thead>
<tbody>
<tr><td style="width:36%; height:14mm">① $p_{A,w}(x)=0{,}5x+w$<br>$p_N(x)=-2x+60$</td><td></td><td></td><td></td><td></td></tr>
<tr><td style="width:36%; height:14mm">② $p_A(x)=x^2+5$<br>$p_{N,w}(x)=-3x+w$</td><td></td><td></td><td></td><td></td></tr>
<tr><td style="width:36%; height:14mm">③ $p_A(x)=2x+8$<br>$p_{N,w}(x)=w\cdot e^{-0{,}1x}$</td><td></td><td></td><td></td><td></td></tr>
<tr><td style="width:36%; height:14mm">④ $p_A(x)=2x+8$<br>$p_{N,w}(x)=-w\cdot x+50$</td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>

Platz für Skizzen:

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Markt | $x_G$ | $p_G$ | Höchstpreis | Mindestangebotspreis |
|---|---|---|---|---|
| ① | − | + | 0 | + |
| ② | + | + | + | 0 |
| ③ | + | + | + | 0 |
| ④ | − | − | 0 | 0 |

① Der Graph von $p_{A,w}$ rückt nach oben, der Schnittpunkt wandert auf dem fallenden Graphen von $p_N$ nach links oben. ② und ③ Der Graph von $p_{N,w}$ liegt höher, der Schnittpunkt wandert auf dem steigenden Graphen von $p_A$ nach rechts oben. ④ Der Graph von $p_{N,w}$ fällt steiler, beginnt aber immer bei 50. Der Schnittpunkt wandert auf dem Graphen von $p_A$ nach links unten.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Auch Kinderhelme werden teurer, wenn der Kunststoffpreis steigt. Für ihren Markt gilt $p_{A,w}(x)=0{,}01x+w$ mit $w>0$ und $p_N(x)=-0{,}04x+100$ ($x$ in Helmen, Preise in € pro Helm).

a) Bestimme Gleichgewichtsmenge und Gleichgewichtspreis in Abhängigkeit von $w$. Ergänze die Rechnung.

$$
\begin{align*}
0{,}01x+w&=-0{,}04x+100\quad |+0{,}04x\ \ |-w\\
\luecke[20mm]\cdot x&=\luecke[30mm]\quad |:\luecke[15mm]\\
x_G&=\luecke[45mm]\\
p_G&=p_{A,w}(x_G)=0{,}01\cdot(\luecke[35mm])+w=\luecke[35mm]
\end{align*}
$$

b) Bestimme den Wert von $w$, für den ein Kinderhelm im Marktgleichgewicht 44 € kostet.

<div class="ab-raum" style="--zeilen:3"></div>

c) Die Konsumentenrente ist hier eine Dreiecksfläche: $KR=\frac{1}{2}\cdot x_G\cdot(100-p_G)$. Zeige, dass $KR=8\,(100-w)^2$ gilt.

<div class="ab-raum" style="--zeilen:3"></div>

d) Ab welchem Wert von $w$ gibt es kein Marktgleichgewicht mehr? Begründe mit der Grenze aus Höchstpreis und Mindestangebotspreis.

<div class="ab-raum" style="--zeilen:3"></div>

e) Der Kunststoff wird so viel teurer, dass $w$ um 10 € steigt. Zahlen die Käufer im Marktgleichgewicht auch 10 € mehr? Begründe mit dem Term für $p_G$.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

$$
\begin{align*}
0{,}05x&=100-w\quad |:0{,}05\\
x_G&=20\cdot(100-w)=2\,000-20w\\
p_G&=0{,}01\cdot(2\,000-20w)+w=20+0{,}8w
\end{align*}
$$

b) $20+0{,}8w=44$ ergibt $0{,}8w=24$, also $w=30$. Für $w=30$ kostet ein Kinderhelm im Marktgleichgewicht 44 €.

c)

$$
\begin{align*}
KR&=\frac{1}{2}\cdot 20(100-w)\cdot(80-0{,}8w)\\
&=10(100-w)\cdot 0{,}8\,(100-w)=8\,(100-w)^2
\end{align*}
$$

d) $p_{A,w}(0)=p_N(0)$ ergibt $w=100$. Ab $w=100$ verlangen die Hersteller schon für den ersten Helm mindestens so viel, wie höchstens gezahlt wird. Auch $x_G=20\cdot(100-w)$ ist nur für $w<100$ positiv.

e) Nein. Wächst $w$ um 10, wächst $p_G=20+0{,}8w$ um $0{,}8\cdot 10=8$. Ein Helm wird nur 8 € teurer.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Auf einem Markt steht der Parameter $a>0$ in beiden Funktionen: $p_N(x)=-2ax+6a^2$ und $p_A(x)=3x^2+a^2$ ($x$ in ME, $p$ in GE/ME).

a) Bestätige durch Einsetzen, dass sich die Graphen im Punkt $S(a\mid 4a^2)$ schneiden.

$p_N(a)=\luecke[45mm]=4a^2$ und $p_A(a)=\luecke[35mm]=4a^2$

b) Berechne beide Renten in Abhängigkeit von $a$. Ergänze die Rechnung.

$$
\begin{align*}
KR&=\int_0^{a}\left(-2ax+6a^2\right)dx-a\cdot 4a^2=\Big[\,\luecke[40mm]\,\Big]_0^{a}-4a^3\\
&=\luecke[20mm]-4a^3=\luecke[20mm]\\
PR&=a\cdot 4a^2-\int_0^{a}\left(3x^2+a^2\right)dx=4a^3-\Big[\,\luecke[35mm]\,\Big]_0^{a}\\
&=4a^3-\luecke[20mm]=\luecke[20mm]
\end{align*}
$$

c) Wie verändert sich der Gleichgewichtspreis, wenn $a$ verdoppelt wird? Setze dazu $2a$ statt $a$ ein.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) $p_N(a)=-2a\cdot a+6a^2=4a^2$ und $p_A(a)=3a^2+a^2=4a^2$

b)

$$
\begin{align*}
KR&=\left[-ax^2+6a^2x\right]_0^{a}-4a^3=5a^3-4a^3=a^3\\
PR&=4a^3-\left[x^3+a^2x\right]_0^{a}=4a^3-2a^3=2a^3
\end{align*}
$$

c) $4\cdot(2a)^2=16a^2=4\cdot 4a^2$: Der Gleichgewichtspreis vervierfacht sich.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="6" data-raum="0,6,3,2" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
a) Sie steigt: Der Graph von $p_{N,w}$ liegt für größeres $w$ höher, es wird mehr zu einem höheren Preis verkauft.

b) Gleichgewichtsmenge, dann Gleichgewichtspreis:

$$
\begin{aligned}
10e^{0{,}1x}&=w\cdot e^{-0{,}1x}\\
e^{0{,}2x}&=\frac{w}{10}\\
x_G&=5\ln\left(\frac{w}{10}\right)\\
p_G&=10e^{0{,}1x_G}=10\cdot\sqrt{\frac{w}{10}}=\sqrt{10w}
\end{aligned}
$$

c) $w\cdot e^{-0{,}1\cdot 9}=22$ ergibt $w=22e^{0{,}9}\approx 54{,}11$. Für $w\approx 54{,}11$ werden zum Preis von 22 GE/ME genau 9 ME nachgefragt.

d) Höchstpreis gleich Mindestangebotspreis: $p_{N,w}(0)=p_A(0)$ ergibt $w=10$. Für kleinere Werte liegt der Höchstpreis unter dem Mindestangebotspreis.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="13" data-raum="5,5,2,2" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
a)

$$
\begin{aligned}
PR&=t\cdot 5t^2-\int_0^{t}\left(x^2+tx+3t^2\right)dx\\
&=5t^3-\left[\frac{1}{3}x^3+\frac{1}{2}tx^2+3t^2x\right]_0^{t}=5t^3-\frac{23}{6}t^3=\frac{7}{6}t^3
\end{aligned}
$$

Weil $(2t)^3=8t^3$ gilt, verachtfacht sich die Produzentenrente.

b)

$$
\begin{aligned}
KR&=\int_0^{t}\left(-4tx+9t^2\right)dx-t\cdot 5t^2\\
&=\left[-2tx^2+9t^2x\right]_0^{t}-5t^3=7t^3-5t^3=2t^3
\end{aligned}
$$

c) $2t^3=54$ ergibt $t^3=27$, also $t=3$.

d) Mit $KR=2t^3$ und $PR=\frac{7}{6}t^3$ gilt $KR>PR$, denn $2>\frac{7}{6}$. Deshalb ist die Konsumentenrente für alle $t>0$ größer.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,4,4" data-titel="Aufgabe 7" data-zusatz="Mache die Probe zur fehlerhaften Lösung: Welche Gleichgewichtsmenge ergibt sich für \(w=22\)?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Auf einem Markt gilt $p_{A,w}(x)=x+w$ mit $w>0$ und $p_N(x)=-2x+60$ ($x$ in ME, $p$ in GE/ME). Steigt $w$, wird weniger zu einem höheren Preis verkauft. Untersuche, für welchen Wert von $w$ der Umsatz im Marktgleichgewicht $U=x_G\cdot p_G$ am größten ist, und gib diesen Umsatz an.

<div class="ab-raum" style="--zeilen:9"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
$x+w=-2x+60$ ergibt $x_G=\frac{60-w}{3}$ und $p_G=x_G+w=\frac{60+2w}{3}$.

$$
\begin{align*}
U(w)&=\frac{60-w}{3}\cdot\frac{60+2w}{3}=\frac{1}{9}\left(-2w^2+60w+3\,600\right)\\
U'(w)&=\frac{1}{9}(-4w+60)=0\\
w&=15
\end{align*}
$$

Wegen $U^{\prime\prime}(w)=-\frac{4}{9}<0$ liegt ein Maximum vor. Mit $x_G=15$ ME und $p_G=30$ GE/ME beträgt der größte Umsatz $15\cdot 30=450$ GE. Bis $w=15$ gleicht der höhere Preis die kleinere Menge mehr als aus, danach nicht mehr.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,5,7,9" data-titel="Abschlusscheck"></div>
</section>
