---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Ökonomische Funktionen mit Parameter"
check_id: analysis__ganzrationale-oekonomische-funktionen__06
gebiet: analysis
lernbereich: ganzrationale-oekonomische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/arbeitsblatt/06-funktionen-mit-parameter.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Velotec GmbH ist alleinige Anbieterin von Hundeanhängern mit patentierter Federung. Eine Mengeneinheit (ME) sind 100 Anhänger, eine Geldeinheit (GE) sind 1 000 €. Zur Menge $x$ (in ME) gehören der Preis $p(x)$ (in GE/ME) und die Kosten (in GE). Die Anhänger bestehen zum großen Teil aus Aluminium, und der Aluminiumpreis schwankt. In der Kostenfunktion steht deshalb vor $x$ keine feste Zahl, sondern der Buchstabe $a$: Je teurer Aluminium ist, desto größer ist $a$.

$$
\begin{align*}
p(x)&=-2x+62\\
K_a(x)&=0{,}5x^3-6x^2+ax+96 \quad\text{mit } 24\le a\le 50
\end{align*}
$$

Beim heutigen Aluminiumpreis ist $a=30$. Die Kostenfunktion heißt dann $K_{30}$, es gilt $K_{30}(x)=0{,}5x^3-6x^2+30x+96$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Wie hoch sind die Kosten für 2 ME heute, und wie hoch sind sie, wenn $a$ auf 46 steigt?

$$
K_{30}(2)=\luecke[25mm]\text{ GE} \qquad\qquad K_{46}(2)=\luecke[25mm]\text{ GE}
$$

b) Für die Kennzahlen eines Unternehmens kennst du passende Ansätze. Verbinde.

<table class="ab-zuordnung">
<tr><td>Bei $x_0$ entsteht weder Gewinn noch Verlust.&nbsp;&nbsp;●</td><td></td><td style="white-space:nowrap">●&nbsp;&nbsp;$K^{\prime\prime}(x_0)=0$ und $K^{\prime\prime\prime}(x_0)\neq 0$</td></tr>
<tr><td>Bei $x_0$ ist der Gewinn am größten.&nbsp;&nbsp;●</td><td></td><td style="white-space:nowrap">●&nbsp;&nbsp;$p(x_0)=0$</td></tr>
<tr><td>Bei $x_0$ geht das Kostenwachstum von degressiv in progressiv über (Wendestelle $x_w$ von $K$).&nbsp;&nbsp;●</td><td></td><td style="white-space:nowrap">●&nbsp;&nbsp;$E'(x_0)=0$ und $E^{\prime\prime}(x_0)&lt;0$</td></tr>
<tr><td>Mehr als $x_0$ lässt sich nicht absetzen (Sättigungsmenge).&nbsp;&nbsp;●</td><td></td><td style="white-space:nowrap">●&nbsp;&nbsp;$G(x_0)=0$</td></tr>
<tr><td>Bei $x_0$ ist der Erlös im Monopol am größten.&nbsp;&nbsp;●</td><td></td><td style="white-space:nowrap">●&nbsp;&nbsp;$G'(x_0)=0$ und $G^{\prime\prime}(x_0)&lt;0$</td></tr>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) $K_{30}(2)=4-24+60+96=136$ und $K_{46}(2)=4-24+92+96=168$. Die Kosten für 2 ME betragen heute 136 GE, bei $a=46$ sind es 168 GE.

b)

| Kennzahl | Ansatz |
|---|---|
| weder Gewinn noch Verlust | $G(x_0)=0$ |
| größter Gewinn | $G'(x_0)=0$ und $G^{\prime\prime}(x_0)<0$ |
| Übergang vom degressiven zum progressiven Kostenwachstum, Wendestelle $x_w$ | $K^{\prime\prime}(x_0)=0$ und $K^{\prime\prime\prime}(x_0)\neq 0$ |
| Sättigungsmenge | $p(x_0)=0$ |
| größter Erlös (Monopol) | $E'(x_0)=0$ und $E^{\prime\prime}(x_0)<0$ |

</div>
</section>

<div class="ab-info" markdown="1">
Ein Buchstabe wie $a$, der für eine noch nicht festgelegte Zahl steht, heißt **Parameter**. Zu jedem Wert von $a$ gehört eine eigene Kostenfunktion $K_a$, alle zusammen bilden eine **Funktionenschar**. Die Variable bleibt die Menge $x$. Mit den Kosten hängt auch der Gewinn vom Parameter ab, aus $G$ wird $G_a$. Daraus ergeben sich zwei Arten von Fragen: Wie verändern sich die Kennzahlen, wenn $a$ größer wird? Und umgekehrt: Für welchen Wert von $a$ hat eine Kennzahl einen vorgegebenen Wert?
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Der Gewinn mit den Hundeanhängern wird beschrieben durch $G_a(x)=-0{,}5x^3+4x^2+(62-a)x-96$ <span style="white-space:nowrap">($x$ in ME,</span> $G_a(x)$ in GE). Der Parameter $a$ wird größer, wenn Aluminium teurer wird. Das Diagramm zeigt die Graphen für $a=30$ und $a=46$.

{% include graph.html
   funktionen='[
    {"name":"G<sub>30</sub>(x)", "term":"-0.5*x^3+4*x^2+32*x-96", "beschreibung":"Gewinnfunktion für a = 30", "color":"#1f77b4", "beschriftung_x":5, "beschriftung_seite":"links"},
    {"name":"G<sub>46</sub>(x)", "term":"-0.5*x^3+4*x^2+16*x-96", "beschreibung":"Gewinnfunktion für a = 46", "color":"#d62728", "dash":"dash", "beschriftung_x":9.5, "beschriftung_seite":"links_unten"}
   ]'
   xachse="Menge x in ME"
   yachse="Gewinn in GE"
   xmin=0
   xmax=14
   ymin=-150
   ymax=200
%}

a) Lies die Werte ab. Notiere in der letzten Spalte: steigt, sinkt oder bleibt gleich. Zwischen Gewinnschwelle und Gewinngrenze macht Velotec Gewinn.

| Kennzahl | $a=30$ | $a=46$ | wenn $a$ größer wird |
|---|---|---|---|
| Gewinnschwelle | | | |
| Gewinngrenze | | | |
| gewinnmaximale Menge | | | |
| maximaler Gewinn | | | |
{: .ab-ausfuelltabelle}

b) Skizziere im Diagramm den ungefähren Verlauf des Graphen für $a=38$.

c) Welchen Punkt haben alle Graphen gemeinsam? Was bedeutet das für Velotec?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

| Kennzahl | $a=30$ | $a=46$ | wenn $a$ größer wird |
|---|---|---|---|
| Gewinnschwelle | 2,5 ME | 4 ME | steigt |
| Gewinngrenze | 12 ME | 9,2 ME | sinkt |
| gewinnmaximale Menge | 8 ME | 6,9 ME | sinkt |
| maximaler Gewinn | 160 GE | 41 GE | sinkt |

Die Gewinnzone wird kleiner.

b) Der Graph für $a=38$ verläuft zwischen den beiden anderen, mit dem Hochpunkt bei etwa 7,5 ME und 98 GE.

{% include graph.html
   funktionen='[
    {"name":"G<sub>30</sub>(x)", "term":"-0.5*x^3+4*x^2+32*x-96", "beschreibung":"Gewinnfunktion für a = 30", "color":"#1f77b4", "beschriftung_x":5, "beschriftung_seite":"links"},
    {"name":"G<sub>38</sub>(x)", "term":"-0.5*x^3+4*x^2+24*x-96", "beschreibung":"Gewinnfunktion für a = 38", "color":"#2ca02c", "beschriftung_x":7, "beschriftung_seite":"unten"},
    {"name":"G<sub>46</sub>(x)", "term":"-0.5*x^3+4*x^2+16*x-96", "beschreibung":"Gewinnfunktion für a = 46", "color":"#d62728", "dash":"dash", "beschriftung_x":9.5, "beschriftung_seite":"links_unten"}
   ]'
   xachse="Menge x in ME"
   yachse="Gewinn in GE"
   xmin=0
   xmax=14
   ymin=-150
   ymax=200
%}

c) Alle Graphen beginnen im Punkt $(0\mid -96)$. Ohne Produktion wird kein Aluminium gebraucht: Der Verlust ist so hoch wie die Fixkosten von 96 GE, und diese hängen nicht vom Aluminiumpreis ab.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Rechnen mit Parameter:** Der Parameter wird wie eine feste Zahl behandelt, abgeleitet wird nach $x$, z. B. $(ax^2)'=2ax$ und $(ax)'=a$.
- **Parameter gesucht, Kennzahl vorgegeben:** den Ansatz der Kennzahl aufschreiben, die vorgegebene Menge für $x$ einsetzen, nach $a$ auflösen. Bei der gewinnmaximalen Menge zusätzlich $G_a^{\prime\prime}(x_0)<0$ prüfen.
- **Parameterbereich für Gewinn bei $x_0$:** mit $G_a(x_0)=0$ die Grenze bestimmen, dann entscheiden, auf welcher Seite $G_a(x_0)>0$ gilt, am Term oder mit einem Testwert.
- **Kennzahl in Abhängigkeit von $a$:** den Ansatz nach $x$ auflösen, $a$ bleibt im Ergebnis stehen. Kommt $a$ in der Gleichung nicht vor, hängt die Kennzahl nicht von $a$ ab.
- **Einfluss von $a$ auf eine Kennzahl:** am Ergebnis mit $a$ ablesen oder die Kennzahl für zwei Werte von $a$ vergleichen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Die Hundeanhänger von Velotec werden beliebter, der Höchstpreis $c$ steigt. Die Preis-Absatz-Funktion ist jetzt $p_c(x)=-2x+c$ mit $62\le c\le 90$. Die Kosten beschreibt weiterhin $K(x)=0{,}5x^3-6x^2+30x+96$ ($x$ in ME, $p_c(x)$ in GE/ME, $K(x)$ in GE).

a) Überlege ohne Rechnung: Mit welcher Funktion ($p_c$, $E_c$, $K$ oder $G_c$) bestimmt man die Kennzahl? Steigt sie, sinkt sie oder bleibt sie gleich, wenn $c$ größer wird?

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:50%">Kennzahl</th><th style="width:20%">Funktion</th><th style="width:30%">wenn $c$ größer wird</th></tr></thead>
<tbody>
<tr><td style="width:50%">Übergang vom degressiven zum progressiven Kostenwachstum</td><td></td><td></td></tr>
<tr><td style="width:50%">maximaler Erlös</td><td></td><td></td></tr>
<tr><td style="width:50%">Gewinnschwelle</td><td></td><td></td></tr>
</tbody>
</table>

b) Bestimme die Sättigungsmenge in Abhängigkeit von $c$.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

| Kennzahl | Funktion | wenn $c$ größer wird |
|---|---|---|
| Übergang vom degressiven zum progressiven Kostenwachstum | $K$ | bleibt gleich |
| maximaler Erlös | $E_c$ | steigt |
| Gewinnschwelle | $G_c$ | sinkt |

In $K$ kommt $c$ nicht vor. Mit $c$ steigen Erlös und Gewinn bei jeder Menge $x>0$. Die Gewinnzone wird größer, sie beginnt also schon bei einer kleineren Menge.

b) $p_c(x)=0$, also $-2x+c=0 \Rightarrow x=\frac{c}{2}$. Die Sättigungsmenge beträgt $\frac{c}{2}$ ME, sie steigt mit $c$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Kinderanhänger verkauft Velotec auf einem Markt mit vielen Anbietern zum Marktpreis von 60 GE/ME. Die Kosten hängen vom Fertigungsverfahren ab und werden durch $K_a(x)=0{,}5x^3-ax^2+50x+80$ mit $4\le a\le 8$ beschrieben ($x$ in ME, $K_a(x)$ in GE). Vervollständige die Rechnung.

**Funktionen aufstellen**

$$
\begin{align*}
G_a(x)&=60x-K_a(x)=-0{,}5x^3+\luecke[20mm]+\luecke[20mm]-\luecke[15mm]\\
G_a'(x)&=\luecke[50mm] \qquad G_a^{\prime\prime}(x)=\luecke[30mm]
\end{align*}
$$

**Übergang vom degressiven zum progressiven Kostenwachstum**

$$
K_a^{\prime\prime}(x)=\luecke[30mm]=0 \Rightarrow x=\luecke[20mm] \qquad K_a^{\prime\prime\prime}(x)=3\neq 0
$$

Wird $a$ größer, <span class="ab-optionen"><span class="ab-kreuz">steigt</span><span class="ab-kreuz">sinkt</span></span> diese Menge.

**Parameter bei einer gewinnmaximalen Menge von 10 ME**

$$
\begin{align*}
G_a'(10)&=0\\
\luecke[60mm]&=0\\
a&=\luecke[15mm]
\end{align*}
$$

Hinreichende Bedingung: Für diesen Wert von $a$ ist $G_a^{\prime\prime}(10)=\luecke[15mm]<0$ (Maximum).

**Parameterbereich für Gewinn bei 4 ME**

$$
\begin{align*}
G_a(4)&=0\\
\luecke[60mm]&=0\\
a&=\luecke[15mm]
\end{align*}
$$

Testwert: $G_5(4)=\luecke[15mm]$. Gewinn wird für <span class="ab-optionen"><span class="ab-kreuz">kleinere</span><span class="ab-kreuz">größere</span></span> Werte von $a$ erzielt.

**Gewinnmaximale Menge in Abhängigkeit von $a$**

$$
\begin{align*}
\luecke[50mm]&=0 \quad|\cdot(-2)\\
3x^2-\luecke[20mm]-\luecke[15mm]&=0 \Rightarrow x_{Gmax}=\frac{\luecke[15mm]+\sqrt{\luecke[20mm]+240}}{6}
\end{align*}
$$

Wird $a$ größer, <span class="ab-optionen"><span class="ab-kreuz">steigt</span><span class="ab-kreuz">sinkt</span></span> die gewinnmaximale Menge.

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
**Funktionen:** $G_a(x)=-0{,}5x^3+ax^2+10x-80$, $G_a'(x)=-1{,}5x^2+2ax+10$, $G_a^{\prime\prime}(x)=-3x+2a$.

**Übergang:** $K_a^{\prime\prime}(x)=3x-2a=0 \Rightarrow x=\frac{2}{3}a$. Wird $a$ größer, steigt diese Menge.

**Gewinnmaximale Menge 10 ME:** $-1{,}5\cdot 10^2+2a\cdot 10+10=0$, also $20a-140=0 \Rightarrow a=7$. $G_7^{\prime\prime}(10)=-30+14=-16<0$ (Maximum).

**Gewinn bei 4 ME:** $-0{,}5\cdot 4^3+a\cdot 4^2+10\cdot 4-80=0$, also $16a-72=0 \Rightarrow a=4{,}5$. Testwert: $G_5(4)=16\cdot 5-72=8>0$. Bei 4 ME wird für größere Werte von $a$ Gewinn erzielt, also für $a>4{,}5$.

**Gewinnmaximale Menge in Abhängigkeit von $a$:**

$$
\begin{align*}
-1{,}5x^2+2ax+10&=0 \quad|\cdot(-2)\\
3x^2-4ax-20&=0 \Rightarrow x_{Gmax}=\frac{4a+\sqrt{16a^2+240}}{6}
\end{align*}
$$

Die zweite Lösung ist negativ und entfällt. Probe mit $a=7$: $\frac{28+\sqrt{1\,024}}{6}=\frac{28+32}{6}=10$, wie oben vorgegeben. Wird $a$ größer, werden $4a$ und $16a^2$ größer: Die gewinnmaximale Menge steigt.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="3" data-raum="6,4,0,0,4" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
a) $G_t(x)=-0{,}25x^3+(t-8)x^2+133x-60$, $G_t'(x)=-0{,}75x^2+2(t-8)x+133$ und $G_t^{\prime\prime}(x)=-1{,}5x+2(t-8)$. $G_t'(10)=-75+20(t-8)+133=20t-102=0 \Rightarrow t=5{,}1$. Wegen $G_{5{,}1}^{\prime\prime}(10)=-20{,}8<0$ liegt ein Maximum vor.

b) $G_t(20)=-2\,000+400(t-8)+2\,660-60=400t-2\,600=0 \Rightarrow t=6{,}5$. Der Term $400t-2\,600$ ist positiv, wenn $t$ größer als 6,5 ist. Bei 20 ME wird für $t>6{,}5$ Gewinn erzielt.

c) Zunahme: Für $t=5{,}1$ beträgt die gewinnmaximale Menge 10 ME (siehe a)), für $t=4{,}5$ nur etwa 9,44 ME.

d) Keine Änderung: Die Fixkosten $K_t(0)=60$ enthalten $t$ nicht.

e) $K_t'(x)=0{,}75x^2-2tx+77$ und $K_t^{\prime\prime}(x)=1{,}5x-2t$. $K_t^{\prime\prime}(6)=9-2t=0 \Rightarrow t=4{,}5$, und $K_t^{\prime\prime\prime}(x)=1{,}5\neq 0$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="12" data-raum="0,5,7,3,0" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="12" markdown="1">
a) Keine Änderung: Der Parameter $a$ kommt in $K(x)$ nicht vor.

b) $G_a(x)=-0{,}2x^3-0{,}2x^2+(a-50)x-59$. $G_a(20)=-1\,600-80+20(a-50)-59=20a-2\,739=0 \Rightarrow a=136{,}95$. Der Term $20a-2\,739$ ist positiv, wenn $a$ größer als 136,95 ist. Bei 20 ME wird für $a>136{,}95$ Gewinn erzielt.

c) $G_{210}(x)=-0{,}2x^3-0{,}2x^2+160x-59$, $G_{210}'(x)=-0{,}6x^2-0{,}4x+160$ und $G_{210}^{\prime\prime}(x)=-1{,}2x-0{,}4$. Notwendige Bedingung: $G_{210}'(x)=0 \Rightarrow x_1\approx -16{,}67,\ x_2=16$. Hinreichende Bedingung: $G_{210}^{\prime\prime}(16)=-19{,}6<0$ (Maximum). $G_{210}(16)=-819{,}2-51{,}2+2\,560-59=1\,630{,}6$. Der maximale Gewinn beträgt 1 630,6 GE.

d) $E_a(x)=-5x^2+ax$, $E_a'(x)=-10x+a=0 \Rightarrow x_{Emax}=\frac{a}{10}$, und $E_a^{\prime\prime}(x)=-10<0$ (Maximum).

e) Zunahme: Mit $a$ steigt der Gewinn bei jeder Menge $x>0$, die Gewinnzone wird größer.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Eine Kerzenmanufaktur ist alleinige Anbieterin von Kerzen aus einem patentierten Pflanzenwachs. Für ihren Gewinn gilt $G_a(x)=-0{,}5x^3+2x^2+(80-a)x-75$ mit $30\le a\le 70$ ($x$ in ME, $G_a(x)$ in GE). Der Parameter $a$ steigt mit dem Wachspreis. Bis zu einem bestimmten Wert von $a$ lässt sich ein Verlust noch vermeiden. In diesem Grenzfall ist der maximale Gewinn genau null.

a) Stelle zwei Gleichungen auf, die im Grenzfall für $x$ und $a$ gelten.

<div class="ab-raum" style="--zeilen:2"></div>

b) Bestimme mithilfe des Taschenrechners diesen Wert von $a$ und die zugehörige Menge.

<div class="ab-raum" style="--zeilen:7"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) Der Gewinn hat bei $x$ ein Maximum: $G_a'(x)=-1{,}5x^2+4x+80-a=0$. Dieses Maximum ist null: $G_a(x)=-0{,}5x^3+2x^2+(80-a)x-75=0$.

b) Aus $G_a'(x)=0$ folgt $80-a=1{,}5x^2-4x$. Eingesetzt in $G_a(x)=0$:

$$
\begin{align*}
-0{,}5x^3+2x^2+(1{,}5x^2-4x)\cdot x-75&=0\\
x^3-2x^2-75&=0 \Rightarrow x=5
\end{align*}
$$

$x=5$ ist die einzige Lösung (Taschenrechner). Damit ist $80-a=1{,}5\cdot 25-4\cdot 5=17{,}5$, also $a=62{,}5$. Wegen $G_{62{,}5}^{\prime\prime}(5)=-3\cdot 5+4=-11<0$ liegt ein Maximum vor.

Bis $a=62{,}5$ kann die Manufaktur einen Verlust vermeiden, im Grenzfall nur mit genau 5 ME. Ist $a$ größer, sinkt der Gewinn bei jeder Menge $x>0$, und sie macht immer Verlust.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,5,6,7,9" data-titel="Abschlusscheck"></div>
</section>
