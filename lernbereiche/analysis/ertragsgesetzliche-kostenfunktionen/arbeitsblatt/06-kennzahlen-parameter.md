---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Kostenkennzahlen mit Parameter"
check_id: analysis__ertragsgesetzliche-kostenfunktionen__06
gebiet: analysis
lernbereich: ertragsgesetzliche-kostenfunktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/arbeitsblatt/06-kennzahlen-parameter.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Velotec GmbH stellt Hundeanhänger für Fahrräder her. Die Kosten hängen auch von den Produktionsbedingungen ab. Diese beschreibt das Controlling durch einen Parameter $a$: Je besser die Abläufe eingespielt sind, desto größer ist $a$. Die ertragsgesetzliche Kostenfunktion lautet

$$K_a(x)=0{,}2x^3-ax^2+65x+100 \qquad \text{mit } 0 < a\leq 6.$$

Dabei ist $x$ die Menge in Mengeneinheiten (ME) und $K_a(x)$ der Betrag in Geldeinheiten (GE). Das Diagramm zeigt für drei Werte von $a$ die **variablen Stückkosten** $k_{v,a}$, also die Kosten pro ME ohne die Fixkosten. Ihre Tiefpunktstelle ist das **Betriebsminimum** $x_{BM}$, der Wert dort die **kurzfristige Preisuntergrenze** $KPU$.

{% include graph.html
   funktionen='[
    {"name":"k<sub>v,2</sub>(x)", "term":"0.2*x^2-2*x+65", "beschreibung":"a = 2", "beschriftung_x":13, "beschriftung_seite":"links"},
    {"name":"k<sub>v,4</sub>(x)", "term":"0.2*x^2-4*x+65", "beschreibung":"a = 4", "beschriftung_x":19, "beschriftung_seite":"links"},
    {"name":"k<sub>v,6</sub>(x)", "term":"0.2*x^2-6*x+65", "beschreibung":"a = 6", "beschriftung_x":22, "beschriftung_seite":"rechts_unten"}
   ]'
   titel="Variable Stückkosten der Hundeanhänger"
   xachse="Menge x in ME"
   yachse="Betrag y in GE/ME"
   xmin=0
   xmax=25
   ymin=0
   ymax=90
   xdtick=5
   ydtick=10
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Lies für jeden Wert von $a$ das Betriebsminimum und die kurzfristige Preisuntergrenze ab.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:40%">Parameter</th><th style="width:20%">$a=2$</th><th style="width:20%">$a=4$</th><th style="width:20%">$a=6$</th></tr></thead>
<tbody>
<tr><td style="width:40%">Betriebsminimum in ME</td><td></td><td></td><td></td></tr>
<tr><td style="width:40%">kurzfristige Preisuntergrenze in GE/ME</td><td></td><td></td><td></td></tr>
</tbody>
</table>

b) Der Parameter $a$ wird größer. Kreuze an.

Das Betriebsminimum wird &ensp;<span class="ab-kreuz"></span>&nbsp;größer &ensp;<span class="ab-kreuz"></span>&nbsp;kleiner. 

Die kurzfristige Preisuntergrenze wird &ensp;<span class="ab-kreuz"></span>&nbsp;größer &ensp;<span class="ab-kreuz"></span>&nbsp;kleiner.

c) Vermute einen Term, der das Betriebsminimum für jeden Wert von $a$ angibt: $x_{BM}=\luecke[25mm]$

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Parameter | $a=2$ | $a=4$ | $a=6$ |
|---|---|---|---|
| Betriebsminimum in ME | 5 | 10 | 15 |
| kurzfristige Preisuntergrenze in GE/ME | 60 | 45 | 20 |

b) Das Betriebsminimum wird größer, die kurzfristige Preisuntergrenze wird kleiner. Der Tiefpunkt wandert nach rechts unten.

c) $x_{BM}=2{,}5a$, denn $2{,}5\cdot 2=5$, $2{,}5\cdot 4=10$ und $2{,}5\cdot 6=15$. Aufgabe 3 bestätigt die Vermutung durch eine Rechnung.
</div>
</section>

<div class="ab-info" markdown="1">
Enthält die Kostenfunktion einen Parameter, können auch die Kostenkennzahlen von ihm abhängen. Neben Betriebsminimum und kurzfristiger Preisuntergrenze gehören dazu das **Betriebsoptimum** $x_{BO}$ (Tiefpunktstelle der Stückkosten $k_a(x)=\frac{K_a(x)}{x}$) und die **langfristige Preisuntergrenze** $LPU$ (der Wert von $k_a$ dort).

Beim Ableiten nach $x$ zählt der Parameter als feste Zahl: Aus $-ax^2$ wird $-2ax$, aus $-ax$ wird $-a$. Zwei Arten von Fragen kommen vor:

- **Kennzahl gesucht:** Der Parameter bleibt stehen, das Ergebnis ist ein Term mit $a$. Beim Betriebsoptimum entsteht meist eine Gleichung dritten Grades, die sich nicht einfach nach $x$ auflösen lässt. Deshalb ist dort meist die Menge vorgegeben.
- **Kennzahl vorgegeben:** Jetzt ist $a$ die Unbekannte. Das Ergebnis ist eine Zahl oder, wenn etwa ein Preis unterschritten werden soll, ein Bereich für $a$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Betriebsminimum als Term:** $k_{v,a}'(x)=0$ nach $x$ auflösen.
- **Kurzfristige Preisuntergrenze als Term:** diesen Term für $x$ in $k_{v,a}$ einsetzen, dabei Klammern setzen, z. B. $(3a)^2=9a^2$, und zusammenfassen.
- **Menge $x_0$ vorgegeben:** $x_0$ für $x$ einsetzen und nach $a$ auflösen. Beim Betriebsminimum gilt $k_{v,a}'(x_0)=0$, beim Betriebsoptimum $k_a'(x_0)=0$; dort ist $LPU=k_a(x_0)$.
- **Preisuntergrenze vorgegeben:** ihren Term gleich dem Wert setzen und nach $a$ auflösen.
- **Bereich für $a$ gesucht:** Ungleichung umformen (beim Multiplizieren mit einer negativen Zahl dreht sich das Zeichen um) oder die Grenze aus der Gleichung berechnen. Die Richtung mit einem Testwert prüfen und den zulässigen Bereich von $a$ beachten.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Bei drei Scharen ertragsgesetzlicher Kostenfunktionen steht der Parameter an verschiedenen Stellen ($x$ in ME, Kosten in GE). Es gilt $0 < a\leq 13$, $b\geq 27$ und $c>0$.

a) Bestimme die variablen Stückkosten und die Ableitungen der beiden Stückkostenfunktionen.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:35%">Kostenfunktion</th><th style="width:23%">variable Stückkosten</th><th style="width:17%">deren Ableitung</th><th style="width:25%">Ableitung der Stückkosten</th></tr></thead>
<tbody>
<tr><td style="width:35%; height:14mm">$K_a(x)=x^3-ax^2+60x+40$</td><td style="width:23%"></td><td style="width:17%"></td><td style="width:25%"></td></tr>
<tr><td style="width:35%; height:14mm">$K_b(x)=x^3-9x^2+bx+40$</td><td style="width:23%"></td><td style="width:17%"></td><td style="width:25%"></td></tr>
<tr><td style="width:35%; height:14mm">$K_c(x)=x^3-9x^2+60x+c$</td><td style="width:23%"></td><td style="width:17%"></td><td style="width:25%"></td></tr>
</tbody>
</table>

b) Welche Kennzahlen hängen vom Parameter ab? Kreuze an, auch mehrere Kreuze je Zeile sind möglich.

<table>
<thead><tr><th>Schar</th><th style="width:29mm; text-align:center">Betriebs&shy;minimum</th><th style="width:33mm; text-align:center">kurzfristige Preisuntergrenze</th><th style="width:29mm; text-align:center">Betriebs&shy;optimum</th><th style="width:33mm; text-align:center">langfristige Preisuntergrenze</th></tr></thead>
<tbody>
<tr><td>$K_a$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$K_b$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$K_c$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

c) In der Schar $K_b$ wird $b$ größer. Wird die langfristige Preisuntergrenze größer oder kleiner? Begründe ohne Rechnung.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

| Schar | variable Stückkosten | deren Ableitung | Ableitung der Stückkosten |
|---|---|---|---|
| $K_a$ | $x^2-ax+60$ | $2x-a$ | $2x-a-\frac{40}{x^2}$ |
| $K_b$ | $x^2-9x+b$ | $2x-9$ | $2x-9-\frac{40}{x^2}$ |
| $K_c$ | $x^2-9x+60$ | $2x-9$ | $2x-9-\frac{c}{x^2}$ |

b)

- $K_a$: alle vier Kennzahlen. Der Parameter steht in beiden Stückkostenfunktionen und in beiden Ableitungen.
- $K_b$: nur die beiden Preisuntergrenzen. In den Ableitungen fällt $b$ weg, die Tiefpunktstellen bleiben gleich, aber die Werte dort enthalten $b$.
- $K_c$: nur Betriebsoptimum und langfristige Preisuntergrenze. Die variablen Stückkosten enthalten die Fixkosten $c$ nicht.

c) Sie wird größer. Die Stückkosten $x^2-9x+b+\frac{40}{x}$ werden bei jeder Menge um denselben Betrag größer, also auch ihr kleinster Wert.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Die Gesamtkosten der Hundeanhänger von Velotec werden durch $K_a(x)=0{,}2x^3-ax^2+65x+100$ mit $0 < a\leq 6$ beschrieben ($x$ in ME, $K_a(x)$ in GE). Der Parameter $a$ beschreibt die Produktionsbedingungen.

a) Bestimme das Betriebsminimum und die kurzfristige Preisuntergrenze in Abhängigkeit von $a$. Ergänze dazu die Rechnung.

$$
\begin{align*}
k_{v,a}(x)&=\luecke[50mm]\\
k_{v,a}'(x)=\luecke[35mm]&=0 \;\Rightarrow\; x_{BM}=\luecke[20mm]\\
k_{v,a}^{\prime\prime}(x)&=\luecke[15mm]>0 \text{ (Minimum)}
\end{align*}
$$

$$
\begin{align*}
KPU=k_{v,a}(\luecke[20mm])&=0{,}2\cdot(\luecke[20mm])^2-a\cdot\luecke[20mm]+65\\
&=\luecke[25mm]-\luecke[25mm]+65\\
&=\luecke[40mm]
\end{align*}
$$

b) Das Betriebsoptimum soll bei 10 ME liegen. Bestimme den zugehörigen Wert von $a$ und die langfristige Preisuntergrenze für diesen Wert.

$$
\begin{align*}
k_a(x)&=\luecke[60mm]\\
k_a'(x)&=\luecke[50mm]\\
k_a'(\luecke[15mm])=\luecke[50mm]&=0 \;\Rightarrow\; a=\luecke[15mm]
\end{align*}
$$

<div class="ab-raum" style="--zeilen:2"></div>

Die langfristige Preisuntergrenze beträgt dann <span class="ab-luecke"></span> GE/ME.

c) Ein Konkurrent bietet Hundeanhänger für 33,75 GE/ME an. Bestimme die Werte von $a$, für die die kurzfristige Preisuntergrenze von Velotec unter diesem Preis liegt.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

$$
\begin{align*}
k_{v,a}(x)&=0{,}2x^2-ax+65\\
k_{v,a}'(x)=0{,}4x-a&=0 \;\Rightarrow\; x_{BM}=\tfrac{a}{0{,}4}=2{,}5a\\
k_{v,a}^{\prime\prime}(x)&=0{,}4>0 \text{ (Minimum)}
\end{align*}
$$

$$
\begin{align*}
KPU=k_{v,a}(2{,}5a)&=0{,}2\cdot(2{,}5a)^2-a\cdot 2{,}5a+65\\
&=1{,}25a^2-2{,}5a^2+65\\
&=65-1{,}25a^2
\end{align*}
$$

b)

$$
\begin{align*}
k_a(x)&=0{,}2x^2-ax+65+\frac{100}{x}\\
k_a'(x)&=0{,}4x-a-\frac{100}{x^2}\\
k_a'(10)=0{,}4\cdot 10-a-\frac{100}{10^2}=3-a&=0 \;\Rightarrow\; a=3
\end{align*}
$$

Wegen $k_3^{\prime\prime}(10)=0{,}4+\frac{200}{10^3}=0{,}6>0$ liegt ein Minimum vor. $k_3(10)=20-30+65+10=65$. Die langfristige Preisuntergrenze beträgt 65 GE/ME.

c) Grenze: $65-1{,}25a^2=33{,}75 \Rightarrow a^2=25 \Rightarrow a=5$ (wegen $a>0$). Test mit $a=6$: $KPU=65-1{,}25\cdot 36=20<33{,}75$. Die kurzfristige Preisuntergrenze liegt für $5 < a\leq 6$ unter dem Preis des Konkurrenten.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="2" data-raum="4,8,2,0,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="2" markdown="1">
a) $k_c(x)=0{,}1x^2-cx+9{,}4+\frac{100}{x}$ und $k_c'(x)=0{,}2x-c-\frac{100}{x^2}$. $\;k_c'(10)=2-c-1=0 \Rightarrow c=1$. Mit $k_1^{\prime\prime}(10)=0{,}2+\frac{200}{10^3}=0{,}4>0$ liegt ein Minimum vor.

b) $k_{v,c}(x)=0{,}1x^2-cx+9{,}4$. $\;k_{v,c}'(x)=0{,}2x-c=0 \Rightarrow x_{BM}=5c$ und $k_{v,c}^{\prime\prime}(x)=0{,}2>0$ (Minimum).

$$
\begin{align*}
KPU=k_{v,c}(5c)&=0{,}1\cdot 25c^2-5c^2+9{,}4\\
&=9{,}4-2{,}5c^2
\end{align*}
$$

Grenze: $9{,}4-2{,}5c^2=4{,}5 \Rightarrow c^2=1{,}96 \Rightarrow c=1{,}4$ (wegen $c>0$). Test mit $c=1$: $KPU=9{,}4-2{,}5=6{,}9>4{,}5$. Die kurzfristige Preisuntergrenze liegt für $c$ kleiner als $1{,}4$ über dem Preis, im zulässigen Bereich also für $0{,}9\leq c < 1{,}4$.

c) Mit $x_{BM}=5c$ aus b): $5c=6{,}5 \Rightarrow c=1{,}3$.

d) Abnahme. Wird $c$ größer, wird bei jeder Menge mehr abgezogen ($-cx$). Die Stückkosten sinken überall, also auch ihr kleinster Wert.

e) Aus b): $KPU=9{,}4-\frac{5}{2}c^2$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,2,3" data-titel="Aufgabe 5" data-zusatz="Zeige mit einem Testwert für $b$, dass das falsche Ergebnis nicht stimmen kann."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Die Kosten eines Unternehmens werden durch die ertragsgesetzliche Kostenfunktion $K_t(x)=0{,}1x^3-1{,}5x^2+12x+t$ mit $t>0$ beschrieben ($x$ in ME, $K_t(x)$ in GE). Der Parameter $t$ gibt die Fixkosten an.

a) Das Betriebsoptimum soll bei 10 ME liegen. Bestimme die zugehörigen Fixkosten $t$ und die langfristige Preisuntergrenze.

<div class="ab-raum" style="--zeilen:5"></div>

b) Der Marktpreis beträgt 12 GE/ME. Für welche Fixkosten kann das Unternehmen auf Dauer ohne Verlust produzieren? Begründe.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) $k_t(x)=0{,}1x^2-1{,}5x+12+\frac{t}{x}$ und $k_t'(x)=0{,}2x-1{,}5-\frac{t}{x^2}$

$$
\begin{align*}
k_t'(10)=2-1{,}5-\frac{t}{100}&=0\\
\frac{t}{100}&=0{,}5\\
t&=50
\end{align*}
$$

Die Fixkosten betragen 50 GE. $k_{50}^{\prime\prime}(10)=0{,}2+\frac{100}{10^3}=0{,}3>0$ bestätigt das Minimum. $k_{50}(10)=10-15+12+5=12$. Die langfristige Preisuntergrenze beträgt 12 GE/ME.

b) Bei Fixkosten von 50 GE ist die langfristige Preisuntergrenze genauso hoch wie der Marktpreis. Höhere Fixkosten erhöhen die Stückkosten bei jeder Menge und damit auch die langfristige Preisuntergrenze, niedrigere senken sie. Das Unternehmen kann also für $0 < t\leq 50$ auf Dauer ohne Verlust produzieren.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,4,6,5,9" data-titel="Abschlusscheck"></div>
</section>
