---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Gewinnsituationen im Monopol analysieren"
check_id: analysis__ganzrationale-oekonomische-funktionen__05
gebiet: analysis
lernbereich: ganzrationale-oekonomische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/arbeitsblatt/05-gewinnanalyse.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Velotec GmbH hat für ihre Hundeanhänger eine Federung patentieren lassen. Niemand sonst darf solche Anhänger anbieten, Velotec ist alleinige Anbieterin (**Angebotsmonopol**). Eine Mengeneinheit (ME) sind 100 Anhänger, eine Geldeinheit (GE) sind 1 000 €. Ein Preis von 50 GE/ME bedeutet also 500 € je Anhänger. Zur Menge $x$ (in ME) gehören der Preis $p(x)$ (in GE/ME), die Kosten $K(x)$ und der Gewinn $G(x)=p(x)\cdot x-K(x)$ (beide in GE):

<div style="display:flex; gap:5mm; align-items:center">
<div style="flex:0 0 64mm" markdown="1">
$$
\begin{align*}
p(x)&=-2x+62\\
K(x)&=0{,}5x^3-6x^2+30x+96\\
G(x)&=-0{,}5x^3+4x^2+32x-96
\end{align*}
$$

</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
    {"name":"p(x)", "term":"-2*x+62", "beschreibung":"Preis-Absatz-Funktion (GE/ME)", "color":"#9467bd", "beschriftung_x":1.5, "beschriftung_seite":"oben"},
    {"name":"G(x)", "term":"-0.5*x^3+4*x^2+32*x-96", "beschreibung":"Gewinnfunktion (GE)", "color":"#1f77b4", "beschriftung_x":5, "beschriftung_seite":"links"}
   ]'
   xachse="Menge x in ME"
   yachse="p in GE/ME, G in GE"
   xmin=0
   xmax=14
   ymin=-100
   ymax=200
%}
</div>
</div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Will Velotec 10 ME absetzen, darf ein Anhänger höchstens 420&nbsp;€ kosten.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Verlangt Velotec einen höheren Preis, werden weniger Anhänger verkauft.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Je mehr Anhänger Velotec verkauft, desto größer ist der Gewinn.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei 12 ME sind Erlös und Kosten gleich groß.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $p(10)=-2\cdot 10+62=42$. 42 GE/ME sind 420 € je Anhänger.
2. Richtig: Der Graph von $p$ fällt. Zu einem höheren Preis gehört eine kleinere Menge.
3. Falsch: Der Gewinn steigt nur bis zum Hochpunkt von $G$, danach fällt er.
4. Richtig: $G(12)=0$, also decken die Erlöse genau die Kosten.
</div>
</section>

<div class="ab-info" markdown="1">
Ein Monopolist kann Preis und Absatzmenge nicht unabhängig voneinander festlegen: Zu jeder Menge gehört über die Preis-Absatz-Funktion genau ein Preis. Er wählt deshalb die **gewinnmaximale Menge** $x_{Gmax}$ und verlangt den Preis, zu dem sich genau diese Menge absetzen lässt. Beide zusammen bilden den **Cournotschen Punkt** $C\bigl(x_{Gmax}\mid p(x_{Gmax})\bigr)$. Er liegt auf dem Graphen von $p$, nicht auf dem von $G$; seine zweite Koordinate ist ein Preis in GE/ME, kein Gewinn.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Der Gewinn mit den Hundeanhängern wird beschrieben durch $G(x)=-0{,}5x^3+4x^2+32x-96$ ($x$ in ME, $G(x)$ in GE). Die Fixkosten betragen 96 GE. Nun steigt die Miete für die Fertigungshalle, die Fixkosten erhöhen sich um 50 GE.

a) Zeichne den Graphen der neuen Gewinnfunktion in das Diagramm ein.

{% include graph.html
   funktionen='[
    {"name":"G(x)", "term":"-0.5*x^3+4*x^2+32*x-96", "beschreibung":"Gewinnfunktion", "color":"#1f77b4", "beschriftung_x":5, "beschriftung_seite":"links"}
   ]'
   xachse="Menge x in ME"
   yachse="Gewinn in GE"
   xmin=0
   xmax=14
   ymin=-150
   ymax=200
%}

b) Lies die Kennzahlen vor und nach der Erhöhung ab. Zwischen Gewinnschwelle und Gewinngrenze macht Velotec Gewinn.

| Kennzahl | vorher | nachher |
|---|---|---|
| Gewinnschwelle | | |
| Gewinngrenze | | |
| gewinnmaximale Menge | | |
| maximaler Gewinn $G_{max}$ | | |
{: .ab-ausfuelltabelle}

c) Wie verändert sich der Cournotsche Punkt? Begründe.

<div class="ab-raum" style="--zeilen:2"></div>

d) Wie hoch dürfen die Fixkosten höchstens sein, damit Velotec keinen Verlust machen muss?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Der Graph verschiebt sich um 50 GE nach unten.

<div style="display:flex; gap:5mm; align-items:center">
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
    {"name":"G(x)", "term":"-0.5*x^3+4*x^2+32*x-96", "beschreibung":"Gewinnfunktion vorher", "color":"#1f77b4", "beschriftung_x":5, "beschriftung_seite":"links"},
    {"name":"G<sub>neu</sub>(x)", "term":"-0.5*x^3+4*x^2+32*x-146", "beschreibung":"Gewinnfunktion nachher", "color":"#d62728", "dash":"dash", "beschriftung_x":6, "beschriftung_seite":"rechts_unten"}
   ]'
   xachse="Menge x in ME"
   yachse="Gewinn in GE"
   xmin=0
   xmax=14
   ymin=-150
   ymax=200
%}
</div>
<div style="flex:0 0 80mm" markdown="1">
b)

| Kennzahl | vorher | nachher |
|---|---|---|
| Gewinnschwelle | 2,5 ME | 3,7 ME |
| Gewinngrenze | 12 ME | 11,4 ME |
| gewinnmaximale Menge | 8 ME | 8 ME |
| maximaler Gewinn | 160 GE | 110 GE |

</div>
</div>

Die Gewinnzone wird kleiner, der maximale Gewinn sinkt genau um die 50 GE.

c) Er bleibt gleich. Die gewinnmaximale Menge ändert sich nicht, denn der konstante Summand fällt beim Ableiten weg. Zur selben Menge gehört auch derselbe Preis.

d) Die Fixkosten dürfen höchstens um den bisherigen maximalen Gewinn steigen: $96+160=256$. Bei Fixkosten von 256 GE ist der maximale Gewinn null.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Funktionen aufstellen:** $p$ aus Höchstpreis und Preisrückgang je ME oder aus zwei Punkten, dann $E(x)=p(x)\cdot x$ und $G(x)=E(x)-K(x)$.
- **Cournotscher Punkt:** Menge mit $G'(x)=0$ und $G^{\prime\prime}(x)<0$ bestimmen, dann in $p(x)$ einsetzen.
- **Gewinn von mindestens $c$ GE:** $G(x)=c$ lösen; gesucht ist der Bereich zwischen den positiven Lösungen.
- **Grenzgewinn $G'(x_0)$:** ungefähre Gewinnänderung durch eine weitere ME. Ist er positiv, ist das Gewinnmaximum noch nicht erreicht, ist er negativ, ist es überschritten.
- **Veränderte Situation:** Zuerst klären, welcher Teil von $G$ sich ändert (Fixkosten: konstanter Summand; fester Marktpreis $p_M$ statt eigener Preise: $E(x)=p_M\cdot x$). Bei einer Maßnahme wie einer Werbekampagne zählt der **Gewinnzuwachs** $G(x_2)-G(x_1)$.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Auch einen neuen Campinganhänger für Fahrräder bietet nur Velotec an. Die Kosten beschreibt $K(x)=0{,}5x^3-3x^2+10x+60$ ($x$ in ME, $K(x)$ in GE). Der Höchstpreis beträgt 66 GE/ME, mit jeder zusätzlich abgesetzten ME sinkt der erzielbare Preis um 7 GE/ME. Vervollständige die Rechnung. Runde auf zwei Nachkommastellen.

**Funktionen aufstellen**

$$
\begin{align*}
p(x)&=\luecke[40mm]\\
E(x)&=\luecke[45mm]\\
G(x)&=-0{,}5x^3-4x^2+\luecke[15mm]\,x-\luecke[15mm]
\end{align*}
$$

**Cournotscher Punkt** mit $G'(x)=\luecke[45mm]$ und $G^{\prime\prime}(x)=\luecke[30mm]$

Notwendige Bedingung: $\luecke[45mm]=0 \Rightarrow x_1\approx-9{,}33,\ x_2=\luecke[15mm]$

Hinreichende Bedingung: $G^{\prime\prime}(\luecke[15mm])=\luecke[15mm]<0$ (Maximum)

Zugehöriger Preis: $p(\luecke[15mm])=\luecke[15mm]$, also $C(\luecke[15mm]\mid\luecke[15mm])$

**Mengenbereich mit einem Gewinn von mindestens 32 GE**

$$
\begin{align*}
G(x)&=\luecke[15mm]\\
-0{,}5x^3-4x^2+\luecke[15mm]\,x-\luecke[15mm]&=0 \Rightarrow x_1\approx-15{,}82,\ x_2=\luecke[15mm],\ x_3\approx\luecke[20mm]
\end{align*}
$$

Bei Absatzmengen zwischen <span class="ab-luecke"></span> ME und <span class="ab-luecke"></span> ME beträgt der Gewinn mindestens 32 GE.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$p(x)=-7x+66$, $E(x)=-7x^2+66x$, $G(x)=-0{,}5x^3-4x^2+56x-60$.

$G'(x)=-1{,}5x^2-8x+56$, $G^{\prime\prime}(x)=-3x-8$. Aus $-1{,}5x^2-8x+56=0$ folgt $x_1\approx-9{,}33$, $x_2=4$; $G^{\prime\prime}(4)=-20<0$ (Maximum).

$p(4)=-28+66=38$, also $C(4\mid 38)$.

$G(x)=32$ führt auf $-0{,}5x^3-4x^2+56x-92=0$ mit $x_1\approx-15{,}82$, $x_2=2$, $x_3\approx 5{,}82$. Bei Absatzmengen zwischen 2 ME und 5,82 ME beträgt der Gewinn mindestens 32 GE.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Von den Hundeanhängern mit patentierter Federung setzt Velotec zurzeit 4 ME ab. Bei Fixkosten von 96 GE beträgt der Gewinn $G(x)=-0{,}5x^3+4x^2+32x-96$ ($x$ in ME, $G(x)$ in GE).

a) Berechne den Grenzgewinn bei 4 ME und deute den Wert im Sachzusammenhang.

<div class="ab-raum" style="--zeilen:4"></div>

b) Eine Werbekampagne für 80 GE soll den Absatz auf 6 ME steigern. Beurteile, ob sie sich lohnt.

<div class="ab-raum" style="--zeilen:4"></div>

c) Bestimme, bei welchen Fixkosten Velotec mit 4 ME weder Gewinn noch Verlust macht. Entscheide mithilfe von a), ob 4 ME dann die Gewinnschwelle oder die Gewinngrenze ist.

<div class="ab-raum" style="--zeilen:4"></div>

d) Bestimme, bei welchen Absatzmengen der Gewinn mindestens 124 GE beträgt (Fixkosten 96 GE).

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) $G'(x)=-1{,}5x^2+8x+32$, $G'(4)=-24+32+32=40$. Der Grenzgewinn beträgt 40 GE/ME: Eine weitere ME bringt ungefähr 40 GE mehr Gewinn. Der Gewinn steigt bei 4 ME noch, das Gewinnmaximum ist nicht erreicht.

b) $G(4)=-32+64+128-96=64$ und $G(6)=-108+144+192-96=132$. Der Gewinnzuwachs beträgt $132-64=68$ GE. Das ist weniger als die 80 GE für die Kampagne, sie lohnt sich nicht.

c) $G(4)=64$: Bei 4 ME bleibt kein Gewinn, wenn die Fixkosten um 64 GE höher sind, also bei $96+64=160$ GE. Der Grenzgewinn hängt nicht von den Fixkosten ab, es gilt weiterhin $G'(4)=40>0$. Der Gewinn steigt bei 4 ME, dort beginnt also die Gewinnzone: 4 ME ist die Gewinnschwelle.

d) $G(x)=124$ führt auf $-0{,}5x^3+4x^2+32x-220=0$ mit $x_1\approx-7{,}71$, $x_2\approx5{,}71$, $x_3=10$. $x_1$ liegt nicht im ökonomischen Definitionsbereich. Bei Absatzmengen zwischen 5,71 ME und 10 ME beträgt der Gewinn mindestens 124 GE.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="3" data-raum="7,3,0,2,0" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
a) $E(x)=-2{,}6x^2+42x$ und $G(x)=-0{,}063x^3-1{,}93x^2+34{,}7x-80$. $G'(x)=-0{,}189x^2-3{,}86x+34{,}7$ und $G^{\prime\prime}(x)=-0{,}378x-3{,}86$. Notwendige Bedingung: $G'(x)=0 \Rightarrow x_1\approx -27{,}18,\ x_2\approx 6{,}76$. Hinreichende Bedingung: $G^{\prime\prime}(6{,}76)\approx -6{,}42<0$ (Maximum). $p(6{,}76)\approx 24{,}42$ (mit ungerundeter Menge 24,44; beides ist richtig). Der Cournotsche Punkt ist etwa $C(6{,}76\mid 24{,}44)$.

b) $G_{neu}(x)=-0{,}063x^3-1{,}93x^2+34{,}7x-92=0 \Rightarrow x_1\approx -43{,}93,\ x_2\approx 3{,}34,\ x_3\approx 9{,}96$. Die neue Gewinnschwelle liegt bei etwa 3,34 ME.

c) Er bleibt unverändert, denn die Fixkosten fallen beim Ableiten weg.

d) $G'(4)=-0{,}189\cdot 16-3{,}86\cdot 4+34{,}7\approx 16{,}24$. Der Grenzgewinn beträgt etwa 16,24 GE/ME.

e) Gewinnzone, das Gewinnmaximum ist noch nicht erreicht: 4 ME liegt über der Gewinnschwelle, und $G'(4)>0$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="1" data-raum="9,3,0,6,3" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="1" markdown="1">
a) Steigung von $p$: $\frac{41-73{,}76}{20-8{,}3}=-2{,}8$. Aus $p(20)=41$ folgt der Höchstpreis $41+2{,}8\cdot 20=97$, also $p(x)=-2{,}8x+97$. $G(x)=-0{,}033x^3-1{,}8x^2+77x-400$, $G'(x)=-0{,}099x^2-3{,}6x+77$ und $G^{\prime\prime}(x)=-0{,}198x-3{,}6$. Notwendige Bedingung: $G'(x)=0 \Rightarrow x_1\approx -51{,}47,\ x_2\approx 15{,}11$. Hinreichende Bedingung: $G^{\prime\prime}(15{,}11)\approx -6{,}59<0$ (Maximum). $p(15{,}11)\approx 54{,}69$. Der Cournotsche Punkt ist etwa $C(15{,}11\mid 54{,}69)$.

b) $G(8{,}6)\approx 108{,}08$. Die Fixkosten müssten um diesen Betrag höher sein: $400+108{,}08=508{,}08$ GE.

c) Gewinnschwelle, weil der Gewinn dort steigt: $G'(8{,}6)\approx 38{,}72>0$.

d) $G_P(x)=35x-K(x)=-0{,}033x^3+x^2+15x-400$, $G_P'(x)=-0{,}099x^2+2x+15$ und $G_P^{\prime\prime}(x)=-0{,}198x+2$. $G_P'(x)=0 \Rightarrow x_1\approx -5{,}82,\ x_2\approx 26{,}02$; $G_P^{\prime\prime}(26{,}02)\approx -3{,}15<0$ (Maximum). Die neue gewinnmaximale Menge beträgt etwa 26,02 ME.

e) $G(15{,}11)\approx 238{,}66$ und $G_P(26{,}02)\approx 85{,}99$. Der maximale Gewinn sinkt um etwa $238{,}66-85{,}99=152{,}67$ GE.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,3,3" data-titel="Aufgabe 7" data-zusatz="Angenommen, das Unternehmen könnte 5&nbsp;ME tatsächlich zu 49&nbsp;GE/ME verkaufen. Warum passt das nicht zu den Angaben vor der Kostenerhöhung?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Eine Töpferei ist alleinige Anbieterin handbemalter Teekannen. Es gilt $K(x)=0{,}1x^3-1{,}2x^2+10x+60$ und $p(x)=-3x+58$ ($x$ in ME, $K(x)$ in GE, $p(x)$ in GE/ME). 

Nach einer Imagekampagne sind die Teekannen beliebter: Der Graph der Preis-Absatz-Funktion verschiebt sich parallel nach oben, die gewinnmaximale Menge steigt von 8 ME auf 10 ME. Bestimme den neuen Höchstpreis und den neuen gewinnmaximalen Preis.

<div class="ab-raum" style="--zeilen:8"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
Die Steigung bleibt gleich, nur der Höchstpreis $h$ ist unbekannt: $p_{neu}(x)=-3x+h$.

$$
\begin{aligned}
G_{neu}(x)&=(-3x+h)\cdot x-K(x)\\
&=-0{,}1x^3-1{,}8x^2+(h-10)x-60\\
G_{neu}'(x)&=-0{,}3x^2-3{,}6x+h-10
\end{aligned}
$$

Bei 10 ME soll das Maximum liegen: $G_{neu}'(10)=-30-36+h-10=0 \Rightarrow h=76$. Wegen $G_{neu}^{\prime\prime}(10)=-0{,}6\cdot 10-3{,}6=-9{,}6<0$ ist es ein Maximum. Der neue Höchstpreis beträgt 76 GE/ME, der neue gewinnmaximale Preis $p_{neu}(10)=-30+76=46$ GE/ME.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,1,4,5,6" data-titel="Abschlusscheck"></div>
</section>
