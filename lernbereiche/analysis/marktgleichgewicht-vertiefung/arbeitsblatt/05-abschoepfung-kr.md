---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Konsumentenrente durch einen Teilmarkt abschöpfen"
check_id: analysis__marktgleichgewicht-vertiefung__05
gebiet: analysis
lernbereich: marktgleichgewicht-vertiefung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/marktgleichgewicht-vertiefung/arbeitsblatt/05-abschoepfung-kr.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Auf dem Markt für Fahrradhelme gelten die **Nachfragefunktion** $p_N(x)=460e^{-0{,}0004x}-70$ und die **Angebotsfunktion** $p_A(x)=0{,}03x+60$ ($x$ ist die Anzahl der Helme, die Preise sind in € pro Helm angegeben). Im **Marktgleichgewicht** werden rund 2 151 Helme zu je etwa 124,54 € verkauft. Viele Käuferinnen und Käufer hätten mehr bezahlt. Was sie zusammen sparen, ist die **Konsumentenrente**, im Diagramm die graue Fläche.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"460*exp(-0.0004*x)-70", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "beschriftung_x":600, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A</sub>(x)", "term":"0.03*x+60", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   flaechen='[
    {"term":"460*exp(-0.0004*x)-70", "von":0, "bis":2151.4332, "basis":124.543, "farbe":"rgba(120,120,120,0.3)"}
   ]'
   hilfslinien='[
    {"x":2151.4332,"y":124.543}
   ]'
   titel="Markt für Fahrradhelme"
   xachse="Menge x in Helmen"
   yachse="Preis p in € pro Helm"
   xmin=0
   xmax=3500
   ymin=0
   ymax=400
   xdtick=500
   ydtick=50
%}

Ein Hersteller möchte einen Teil dieser Ersparnis selbst einnehmen. Er verkauft die neue Kollektion in den ersten Wochen für 200 € pro Helm und erst danach zum Gleichgewichtspreis.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Lies ab: Für 200 € lassen sich etwa <span class="ab-luecke"></span> Helme verkaufen.

b) Wie viel mehr als zum Gleichgewichtspreis nimmt der Hersteller pro Helm ein? Etwa <span class="ab-luecke"></span> €

c) Wie verhalten sich diese Personen vermutlich? Kreuze an.

<table>
<thead><tr><th>Person würde höchstens zahlen</th><th style="width:32mm; text-align:center">kauft sofort<br>für 200 €</th><th style="width:32mm; text-align:center">kauft später<br>für 124,54 €</th><th style="width:32mm; text-align:center">kauft<br>nicht</th></tr></thead>
<tbody>
<tr><td>Anton: 300 €</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Berta: 150 €</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Cem: 100 €</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Etwa 1 300 Helme (genauer 1 332): Dort hat der Graph von $p_N$ die Höhe 200.

b) $200-124{,}54=75{,}46$, also etwa 75 €.

c) Anton kauft sofort, Berta später, Cem gar nicht. Das Modell nimmt an, dass alle sofort kaufen, die mindestens 200 € zahlen würden.
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
Verkauft ein Anbieter das gleiche Produkt zu verschiedenen Preisen, spricht man von **Preisdifferenzierung**. Auf dem **Teilmarkt** gilt der höhere Teilmarktpreis $p_2$. Dort kaufen alle, die mindestens $p_2$ zahlen würden, zusammen die Teilmarktmenge $x_2$. Alle übrigen Käufer bis zur Gleichgewichtsmenge $x_G$ zahlen weiterhin den Gleichgewichtspreis $p_G$. Die ersten $x_2$ Stück werden also um $p_2-p_G$ teurer verkauft. Dieser **abgeschöpfte Betrag** $A$ geht von den Konsumenten an die Produzenten. Im Diagramm ist er ein Rechteck zwischen dem Graphen von $p_N$ und der Geraden $p=p_G$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Welcher Teilmarktpreis bringt am meisten? Das Diagramm zeigt die Nachfragefunktion $p_N$ des Marktes für Fahrradhelme und den Gleichgewichtspreis $p_G\approx 125$ € pro Helm. Das Rechteck gehört zur Teilmarktmenge $x_2=500$.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"460*exp(-0.0004*x)-70", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "xmin":0, "xmax":2500, "beschriftung_x":250, "beschriftung_seite":"rechts"},
    {"name":"p<sub>G</sub>", "term":"124.543", "beschreibung":"Gleichgewichtspreis", "color":"#444444", "dash":"dash", "xmin":0, "xmax":2500}
   ]'
   flaechen='[
    {"term":"306.62", "von":0, "bis":500, "basis":124.543, "farbe":"rgba(120,120,120,0.45)"}
   ]'
   punkte='[
    {"x":500,"y":306.62,"text":"P","label":"P(x<sub>2</sub> | p<sub>2</sub>)","label_seite":"rechts"}
   ]'
   titel="Abgeschöpfter Betrag als Rechteck"
   xachse="Menge x in Helmen"
   yachse="Preis p in € pro Helm"
   xmin=0
   xmax=2600
   ymin=0
   ymax=400
   xdtick=250
   ydtick=50
%}

a) Zeichne die Rechtecke für $x_2=1\,000$, $x_2=1\,500$ und $x_2=2\,000$ ein. Lies jeweils $p_2$ ab und berechne den abgeschöpften Betrag.

| $x_2$ in Helmen | 500 | 1 000 | 1 500 | 2 000 |
|---|---|---|---|---|
| $p_2$ in € pro Helm | 305 | | | |
| $p_2-p_G$ in € pro Helm | 180 | | | |
| $A$ in € | 90 000 | | | |
{: .ab-ausfuelltabelle}

b) Bei welcher der vier Teilmarktmengen ist der Betrag am größten? Beschreibe, warum weder ein sehr hoher Teilmarktpreis noch ein Preis knapp über $p_G$ viel einbringt.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Abgelesene Werte, kleine Abweichungen sind möglich:

| $x_2$ in Helmen | 500 | 1 000 | 1 500 | 2 000 |
|---|---|---|---|---|
| $p_2$ in € pro Helm | 305 | 240 | 180 | 135 |
| $p_2-p_G$ in € pro Helm | 180 | 115 | 55 | 10 |
| $A$ in € | 90 000 | 115 000 | 82 500 | 20 000 |

b) Am größten ist der Betrag bei 1 000 Helmen. Bei einem sehr hohen Preis kaufen nur wenige auf dem Teilmarkt, das Rechteck ist hoch und schmal. Knapp über $p_G$ kaufen viele, zahlen aber kaum mehr, das Rechteck ist breit und flach.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Marktgleichgewicht:** Falls nicht gegeben, $p_N(x)=p_A(x)$ nach $x_G$ lösen, dann $p_G=p_N(x_G)$.
2. **Teilmarktpreis gegeben:** $p_N(x_2)=p_2$ nach $x_2$ lösen, dann $A=x_2\cdot(p_2-p_G)$.
3. **Maximale Abschöpfung:** Weil $p_2=p_N(x_2)$ gilt, hängt $A$ nur von $x_2$ ab. **Zielfunktion:** $A(x_2)=x_2\cdot\left(p_N(x_2)-p_G\right)$
   - Notwendige Bedingung $A'(x_2)=0$, hinreichende Bedingung $A'(x_2)=0$ und $A^{\prime\prime}(x_2)<0$
   - Teilmarktpreis $p_2=p_N(x_2)$, größter Betrag $A(x_2)$
4. **Einheiten:** Mengen in Mengeneinheiten (ME), Preise in Geldeinheiten pro Mengeneinheit (GE/ME), Beträge in GE.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Für den Markt für Fahrradhelme gilt $p_N(x)=460e^{-0{,}0004x}-70$ ($x$ in Helmen, Preis in € pro Helm). Der Gleichgewichtspreis beträgt $p_G\approx 124{,}54$ € pro Helm. Ein Hersteller bringt seine neue Kollektion zuerst auf einem Teilmarkt heraus. Vervollständige.

a) Auf dem Teilmarkt kostet ein Helm 220 €. Rechne mit ungerundeten Werten weiter und runde die Teilmarktmenge auf ganze Helme.

$$
\begin{align*}
460e^{-0{,}0004x}-70&=\luecke[20mm]\quad |+70\\
460e^{-0{,}0004x}&=\luecke[20mm]\quad |:460\\
e^{-0{,}0004x}&\approx\luecke[25mm]\quad |\ln\ \ |:(-0{,}0004)\\
x_2&\approx\luecke[25mm]
\end{align*}
$$

Abgeschöpfter Betrag: $A\approx\luecke[22mm]\cdot\left(\luecke[20mm]-\luecke[22mm]\right)\approx\luecke[30mm]$ €

b) Die Konsumentenrente soll maximal abgeschöpft werden.

Zielfunktion: $A(x_2)=x_2\cdot\left(460e^{-0{,}0004x_2}-70-\luecke[22mm]\right)=x_2\cdot\left(460e^{-0{,}0004x_2}-\luecke[22mm]\right)$

Notwendige Bedingung: $A'(x_2)=0$ ergibt mit dem Rechner $x_2\approx\luecke[22mm]$.

Hinreichende Bedingung: $A^{\prime\prime}(x_2)\approx\luecke[22mm]$, also liegt ein <span class="ab-luecke"></span> vor.

Teilmarktpreis: $p_2=p_N(x_2)\approx\luecke[25mm]$ € pro Helm

c) Deute die Ergebnisse aus b) im Sachzusammenhang. Berechne dazu auch den größten abgeschöpften Betrag.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

$$
\begin{align*}
460e^{-0{,}0004x}-70&=220\quad |+70\\
460e^{-0{,}0004x}&=290\quad |:460\\
e^{-0{,}0004x}&\approx 0{,}63043\quad |\ln\ \ |:(-0{,}0004)\\
x_2&\approx 1\,153
\end{align*}
$$

$A\approx 1\,153\cdot(220-124{,}54)\approx 110\,065$ €

b) $A(x_2)=x_2\cdot\left(460e^{-0{,}0004x_2}-70-124{,}54\right)=x_2\cdot\left(460e^{-0{,}0004x_2}-194{,}54\right)$

$A'(x_2)=0$ ergibt $x_2\approx 952$. Wegen $A^{\prime\prime}(952)\approx -0{,}20<0$ liegt ein Maximum vor. $p_2=p_N(952)\approx 244{,}32$ € pro Helm

c) $A(952)\approx 952\cdot(244{,}32-124{,}54)\approx 114\,031$ €. Verkauft der Hersteller rund 952 Helme zu je etwa 244 € auf dem Teilmarkt, schöpft er am meisten ab: Er nimmt etwa 114 000 € mehr ein, als wenn er alle Helme zum Gleichgewichtspreis verkaufen würde.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="5" data-raum="7,8" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="5" markdown="1">
a) Marktgleichgewicht: $p_A(x)=p_N(x)$ ergibt mit dem Rechner $x_G\approx 11{,}70$ und $p_G\approx 11{,}98$.

Teilmarktmenge:

$$
\begin{aligned}
30e^{-0{,}075x}-0{,}5&=17\\
e^{-0{,}075x}&=\frac{17{,}5}{30}\\
x_2&\approx 7{,}19
\end{aligned}
$$

$A\approx 7{,}19\cdot(17-11{,}98)\approx 36{,}09$. Mit ungerundeten Werten sind es 36,10 GE.

b) Zielfunktion:

$$
A(x_2)=x_2\cdot\left(30e^{-0{,}075x_2}-0{,}5-11{,}98\right)=x_2\cdot\left(30e^{-0{,}075x_2}-12{,}48\right)
$$

$A'(x_2)=0$ ergibt $x_2\approx 5{,}16$. Wegen $A^{\prime\prime}(5{,}16)\approx -2{,}46<0$ liegt ein Maximum vor.

$p_2=p_N(5{,}16)\approx 19{,}87$. Die Teilmarktmenge beträgt etwa 5,16 ME, der Teilmarktpreis etwa 19,87 GE/ME.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Auf dem Markt für Tagesrucksäcke gilt $p_N(x)=-0{,}02x^2-0{,}1x+60$ ($x$ in ME, $p$ in GE/ME). Das Marktgleichgewicht liegt bei $(35\mid 32)$. Dabei ist 1 ME = 1 000 Rucksäcke und 1 GE = 1 000 €. Ein Hersteller verkauft sein neues Modell zuerst nur im eigenen Laden zu einem höheren Preis. Löse die Aufgabe ohne Computeralgebrasystem.

a) Im eigenen Laden soll ein Rucksack 57 € kosten. Berechne den abgeschöpften Betrag.

<div class="ab-raum" style="--zeilen:5"></div>

b) Bestimme den Teilmarktpreis, bei dem die Konsumentenrente maximal abgeschöpft wird.

<div class="ab-raum" style="--zeilen:8"></div>

c) Die Vertriebsleiterin meint: „57 € sind besser, denn an jedem Rucksack verdienen wir dann mehr.“ Beurteile die Aussage mit deinen Ergebnissen, mit Beträgen in Euro.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) 57 € pro Rucksack entsprechen 57 GE/ME.

$$
\begin{align*}
-0{,}02x^2-0{,}1x+60&=57\\
x^2+5x-150&=0\\
x&=-2{,}5\pm\sqrt{6{,}25+150}=-2{,}5\pm 12{,}5
\end{align*}
$$

$x_2=10$ ($x=-15$ entfällt), $A=10\cdot(57-32)=250$. Es werden 250 GE abgeschöpft.

b)

$$
\begin{align*}
A(x_2)&=x_2\cdot(-0{,}02x_2^2-0{,}1x_2+60-32)=-0{,}02x_2^3-0{,}1x_2^2+28x_2\\
A'(x_2)&=-0{,}06x_2^2-0{,}2x_2+28=0\quad |:(-0{,}06)\\
x_2^2+\frac{10}{3}x_2-\frac{1\,400}{3}&=0\\
x_2&=-\frac{5}{3}\pm\sqrt{\frac{25}{9}+\frac{1\,400}{3}}=-\frac{5}{3}\pm\frac{65}{3}
\end{align*}
$$

Das ergibt $x_2=20$ ($x_2\approx -23{,}33$ entfällt). Wegen $A^{\prime\prime}(20)=-0{,}12\cdot 20-0{,}2=-2{,}6<0$ liegt ein Maximum vor. $p_2=p_N(20)=50$. Der Teilmarktpreis beträgt 50 GE/ME.

c) Bei 57 € werden pro Rucksack 25 € mehr als zum Gleichgewichtspreis eingenommen, bei 50 € nur 18 €. Zu 50 € kaufen aber 20 000 statt 10 000 Personen. Abgeschöpft werden $20\cdot(50-32)=360$ GE, also 360 000 € statt 250 000 €. Pro Rucksack stimmt die Aussage, insgesamt ist der Preis von 50 € aber besser.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,6,3" data-titel="Aufgabe 6" data-zusatz="Wie groß ist die gesamte Konsumentenrente (Dreiecksfläche)? Woran hätte man also erkennen können, dass der berechnete Betrag nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Die Nachfragefunktion eines Marktes ist linear: $p_N(x)=-mx+b$ mit $m>0$. Der Gleichgewichtspreis ist $p_G=p_N(x_G)$, deshalb gilt $p_N(x)-p_G=m\cdot(x_G-x)$.

a) Zeige, dass die Konsumentenrente bei der Teilmarktmenge $x_2=\frac{1}{2}x_G$ maximal abgeschöpft wird.

<div class="ab-raum" style="--zeilen:5"></div>

b) Welcher Anteil der gesamten Konsumentenrente wird dabei abgeschöpft?

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Die Zielfunktion ist $A(x_2)=x_2\cdot m\cdot(x_G-x_2)=m\cdot(x_Gx_2-x_2^2)$. Aus $A'(x_2)=m\cdot(x_G-2x_2)=0$ folgt $x_2=\frac{1}{2}x_G$. Wegen $A^{\prime\prime}(x_2)=-2m<0$ liegt ein Maximum vor.

b) $A\left(\frac{1}{2}x_G\right)=\frac{1}{2}x_G\cdot m\cdot\frac{1}{2}x_G=\frac{1}{4}m\,x_G^2$. Die Konsumentenrente ist ein Dreieck mit der Breite $x_G$ und der Höhe $p_N(0)-p_G=m\,x_G$, also $KR=\frac{1}{2}m\,x_G^2$. Abgeschöpft wird genau die Hälfte.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,4,7,8" data-titel="Abschlusscheck"></div>
</section>
