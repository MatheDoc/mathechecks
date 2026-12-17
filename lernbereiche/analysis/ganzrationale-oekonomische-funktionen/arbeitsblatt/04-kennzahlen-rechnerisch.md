---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Kennzahlen kubischer Funktionen berechnen"
check_id: analysis__ganzrationale-oekonomische-funktionen__04
gebiet: analysis
lernbereich: ganzrationale-oekonomische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/arbeitsblatt/04-kennzahlen-rechnerisch.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Velotec GmbH stellt Fahrradanhänger her (Menge $x$ in Mengeneinheiten ME, Beträge in Geldeinheiten GE, Preise in GE/ME). Ihre Kosten beschreibt $K(x)=0{,}5x^3-6x^2+30x+48$. Erlös und Gewinn ergeben sich aus der Preis-Absatz-Funktion $p$: $E(x)=p(x)\cdot x$ und $G(x)=E(x)-K(x)$.

<div style="display:flex; gap:6mm; align-items:flex-start">
<div style="flex:1; min-width:0" markdown="1">
**Angebotspolypol:** Es gibt viele Anbieter, der Markt gibt den Preis von 32 GE/ME vor. Velotec kann höchstens 13 ME herstellen (**Kapazitätsgrenze**).

$$
\begin{align*}
E(x)&=32x\\
G(x)&=-0{,}5x^3+6x^2+2x-48
\end{align*}
$$

</div>
<div style="flex:1; min-width:0" markdown="1">
**Angebotsmonopol:** Einen patentierten Lastenanhänger bietet nur Velotec an und legt den Preis selbst fest. Je höher der Preis, desto weniger wird gekauft.

$$
\begin{align*}
p(x)&=-8x+108\\
E(x)&=-8x^2+108x\\
G(x)&=-0{,}5x^3-2x^2+78x-48
\end{align*}
$$

</div>
</div>

<div style="display:flex; gap:6mm; margin-top:-9mm">
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
    {"name":"E(x)", "term":"32*x", "beschreibung":"Erlösfunktion", "color":"#2ca02c", "beschriftung_x":8, "beschriftung_seite":"links"},
    {"name":"K(x)", "term":"0.5*x^3-6*x^2+30*x+48", "beschreibung":"Kostenfunktion", "color":"#d62728"},
    {"name":"G(x)", "term":"-0.5*x^3+6*x^2+2*x-48", "beschreibung":"Gewinnfunktion", "color":"#1f77b4"}
   ]'
   punkte='[
     {"x":3.06,"y":0,"text":"Gewinnschwelle"},
     {"x":11.63,"y":0,"text":"Gewinngrenze"},
     {"x":8.16,"y":96.16,"text":"Hochpunkt von G"},
     {"x":13,"y":416,"text":"maximaler Erlös"}
   ]'
   hilfslinien='[
    {"x":3.06,"y":0,"xLabel":"x<sub>GS</sub>"},
    {"x":11.63,"y":0,"xLabel":"x<sub>GG</sub>"},
    {"x":8.16,"y":96.16,"xLabel":"x<sub>Gmax</sub>","yLabel":"G<sub>max</sub>"},
    {"x":13,"y":416,"yLabel":"E<sub>max</sub>"}
   ]'
   xachse="Menge x in ME"
   yachse="Betrag in GE"
   xmin=0
   xmax=14
   ymin=-100
   ymax=440
   xdtick=5
   ydtick=150
%}
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
    {"name":"p(x)", "term":"-8*x+108", "beschreibung":"Preis-Absatz-Funktion", "color":"#9467bd", "beschriftung_x":12, "beschriftung_seite":"oben"},
    {"name":"E(x)", "term":"-8*x^2+108*x", "beschreibung":"Erlösfunktion", "color":"#2ca02c"},
    {"name":"K(x)", "term":"0.5*x^3-6*x^2+30*x+48", "beschreibung":"Kostenfunktion", "color":"#d62728"},
    {"name":"G(x)", "term":"-0.5*x^3-2*x^2+78*x-48", "beschreibung":"Gewinnfunktion", "color":"#1f77b4"}
   ]'
   punkte='[
     {"x":0,"y":108,"text":"Höchstpreis"},
     {"x":13.5,"y":0,"text":"Sättigungsmenge"},
     {"x":4,"y":104,"text":"Wendepunkt von K"},
     {"x":6.75,"y":364.5,"text":"Hochpunkt von E"}
   ]'
   hilfslinien='[
    {"x":0,"y":108,"yLabel":"p<sub>H</sub>"},
    {"x":13.5,"y":0,"xLabel":"s<sub>m</sub>"},
    {"x":4,"y":104,"xLabel":"x<sub>w</sub>"},
    {"x":6.75,"y":364.5,"xLabel":"x<sub>Emax</sub>","yLabel":"E<sub>max</sub>"}
   ]'
   xachse="Menge x in ME"
   yachse="Betrag in GE"
   xmin=0
   xmax=14
   ymin=-100
   ymax=440
   xdtick=5
   ydtick=150
%}
</div>
</div>

- $x_{GS}$, $x_{GG}$: **Gewinnschwelle** und **Gewinngrenze**; dazwischen macht Velotec Gewinn.
- $x_{Gmax}$, $G_{max}$: **gewinnmaximale Menge** und **maximaler Gewinn**; $x_{Emax}$, $E_{max}$: **erlösmaximale Menge** und **maximaler Erlös**.
- $x_w$: **Übergang vom degressiven zum progressiven Kostenwachstum**; ab hier steigen die Kosten immer schneller.
- $p_H$: **Höchstpreis**, ab dem niemand mehr kauft; $s_m$: **Sättigungsmenge**, die beim Preis null abgesetzt wird.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Aus der Kurvendiskussion kennst du besondere Stellen einer Funktion $f$. Verbinde jede mit ihrem Ansatz.

<table class="ab-zuordnung">
<tr><td>Nullstelle&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f'(x)=0$ und $f^{\prime\prime}(x)&gt;0$</td></tr>
<tr><td>Maximalstelle&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$x_0$ in $f(x)$ einsetzen</td></tr>
<tr><td>Minimalstelle&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f(x)=0$</td></tr>
<tr><td>Wendestelle&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f'(x)=0$ und $f^{\prime\prime}(x)&lt;0$</td></tr>
<tr><td>Funktionswert an der Stelle $x_0$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f^{\prime\prime}(x)=0$ und $f^{\prime\prime\prime}(x)\neq 0$</td></tr>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
| Stelle | Ansatz |
|---|---|
| Nullstelle | $f(x)=0$ |
| Maximalstelle | $f'(x)=0$ und $f^{\prime\prime}(x)<0$ |
| Minimalstelle | $f'(x)=0$ und $f^{\prime\prime}(x)>0$ |
| Wendestelle | $f^{\prime\prime}(x)=0$ und $f^{\prime\prime\prime}(x)\neq 0$ |
| Funktionswert an der Stelle $x_0$ | $x_0$ in $f(x)$ einsetzen |

</div>
</section>

<div class="ab-info" markdown="1">
Am Graphen lassen sich die Kennzahlen nur ungefähr ablesen. Genau berechnet man sie mit diesen Ansätzen, denn jede Kennzahl ist eine besondere Stelle oder ein Funktionswert einer der Funktionen $p$, $E$, $K$ oder $G$. So ist die Gewinnschwelle eine Nullstelle von $G$ und der maximale Gewinn der Funktionswert von $G$ an der gewinnmaximalen Menge. Eine Ausnahme ist der Erlös im Polypol: $E'(x)$ ist dort der Marktpreis und nie null. Die Erlösgerade steigt immer, der Erlös ist deshalb an der Kapazitätsgrenze am größten.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Kennzahl zuordnen:** Worum geht es? Zu welcher Funktion gehört die Kennzahl, und ist sie eine Nullstelle, eine Maximalstelle, eine Wendestelle oder ein Funktionswert?
2. **Ansatz formulieren:** die passende Bedingung aufschreiben und die nötigen Ableitungen bilden.
3. **Lösen:** Gleichungen dritten Grades wie $G(x)=0$ mit dem Taschenrechner. Es zählen nur Lösungen im **ökonomischen Definitionsbereich**, also Mengen von 0 bis zur Kapazitätsgrenze (Polypol) bzw. bis zur Sättigungsmenge (Monopol).
4. **Antworten** im Sachzusammenhang, mit Einheit: Mengen in ME, Preise in GE/ME, Erlöse, Kosten und Gewinne in GE.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Velotec GmbH stellt sich die folgenden Fragen. Gib jeweils an, welche Kennzahl gesucht ist und mit welchem Ansatz man sie berechnet. Rechnen musst du nicht.

| Frage | Kennzahl | Ansatz |
|---|---|---|
| Ab welcher Menge machen wir Gewinn? | | |
| Ab welcher Menge steigen die Kosten immer schneller? | | |
| Wie viel Gewinn ist höchstens möglich? | | |
| Monopol: Ab welchem Preis kauft niemand mehr? | | |
| Monopol: Wie viel lässt sich höchstens absetzen? | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Frage | Kennzahl | Ansatz |
|---|---|---|
| Ab welcher Menge machen wir Gewinn? | Gewinnschwelle $x_{GS}$ | $G(x)=0$, erste positive Lösung |
| Ab welcher Menge steigen die Kosten immer schneller? | Übergang degressiv → progressiv $x_w$ | $K^{\prime\prime}(x)=0$ und $K^{\prime\prime\prime}(x)\neq 0$ |
| Wie viel Gewinn ist höchstens möglich? | maximaler Gewinn $G_{max}$ | $G'(x)=0$ und $G^{\prime\prime}(x)<0$ liefert $x_{Gmax}$, dann $G(x_{Gmax})$ |
| Monopol: Ab welchem Preis kauft niemand mehr? | Höchstpreis $p_H$ | $p(0)$ |
| Monopol: Wie viel lässt sich höchstens absetzen? | Sättigungsmenge $s_m$ | $p(x)=0$ |

Beim maximalen Gewinn ist ein Betrag gesucht: Erst wird die Stelle bestimmt, dann der Funktionswert.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Der Marktpreis für Fahrradanhänger sinkt auf 30 GE/ME. Kosten und Kapazitätsgrenze (13 ME) von Velotec bleiben gleich. Damit gilt

$$
G(x)=-0{,}5x^3+6x^2-48
$$

Vervollständige die Rechnung. Runde auf zwei Nachkommastellen.

**Gewinnschwelle und Gewinngrenze:**

$$
-0{,}5x^3+6x^2-48=0 \Rightarrow x_1\approx-2{,}57,\ x_2\approx\luecke[20mm],\ x_3\approx\luecke[20mm]
$$

**Gewinnmaximale Menge** mit $G'(x)=\luecke[30mm]$ und $G^{\prime\prime}(x)=\luecke[25mm]$:

Notwendige Bedingung: $\luecke[30mm]=0 \Rightarrow x_1=\luecke[15mm],\ x_2=\luecke[15mm]$

Hinreichende Bedingung: $G^{\prime\prime}(0)=12>0$ (Minimum) und $G^{\prime\prime}(\luecke[15mm])=\luecke[15mm]<0$ (Maximum)

**Maximaler Gewinn:**

$$
G(\luecke[15mm])=\luecke[20mm]
$$

Die Gewinnschwelle liegt bei <span class="ab-luecke"></span> ME, die Gewinngrenze bei <span class="ab-luecke"></span> ME. Die gewinnmaximale Menge beträgt <span class="ab-luecke"></span> ME, der maximale Gewinn <span class="ab-luecke"></span> GE.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$G(x)=0$: $x_1\approx-2{,}57$ (fällt weg), $x_2\approx 3{,}33$, $x_3\approx 11{,}24$.

$G'(x)=-1{,}5x^2+12x$, $G^{\prime\prime}(x)=-3x+12$. Aus $-1{,}5x^2+12x=0$ folgt $x_1=0$, $x_2=8$; $G^{\prime\prime}(8)=-12<0$ (Maximum).

$G(8)=-0{,}5\cdot 512+6\cdot 64-48=80$.

Die Gewinnschwelle liegt bei 3,33 ME, die Gewinngrenze bei 11,24 ME. Die gewinnmaximale Menge beträgt 8 ME, der maximale Gewinn 80 GE.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Bestimme jeweils die erlösmaximale Menge und den maximalen Erlös. Kreuze zuerst an, wie du vorgehst.

a) Ein Unternehmen verkauft auf einem Markt mit vielen Anbietern zum Marktpreis von 45 GE/ME. Seine Kapazitätsgrenze beträgt 20 ME. <span class="ab-optionen"><span class="ab-kreuz">$E'(x)=0$ lösen</span><span class="ab-kreuz">Kapazitätsgrenze</span></span>

<div class="ab-raum" style="--zeilen:2"></div>

b) Ein Unternehmen ist alleiniger Anbieter. Es gilt $p(x)=-5x+90$ ($x$ in ME, $p$ in GE/ME). <span class="ab-optionen"><span class="ab-kreuz">$E'(x)=0$ lösen</span><span class="ab-kreuz">Kapazitätsgrenze</span></span>

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) Kapazitätsgrenze: $E(x)=45x$ und $E'(x)=45$ wird nie null, die Erlösgerade steigt immer. Erlösmaximale Menge 20 ME, maximaler Erlös $E(20)=45\cdot 20=900$ GE.

b) $E'(x)=0$ lösen: $E(x)=(-5x+90)\cdot x=-5x^2+90x$, $E'(x)=-10x+90=0 \Rightarrow x=9$, $E^{\prime\prime}(9)=-10<0$ (Maximum). 9 ME liegt unter der Sättigungsmenge von 18 ME. Erlösmaximale Menge 9 ME, maximaler Erlös $E(9)=-405+810=405$ GE.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="4" data-raum="6,5,1,2,3,2" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
a) $G'(x)=-0{,}36x^2+3{,}12x+5{,}4$ und $G^{\prime\prime}(x)=-0{,}72x+3{,}12$. Notwendige Bedingung: $G'(x)=0 \Rightarrow x_1\approx -1{,}48,\ x_2\approx 10{,}15$. Hinreichende Bedingung: $G^{\prime\prime}(10{,}15)\approx -4{,}19<0$ (Maximum). Die gewinnmaximale Menge beträgt etwa 10,15 ME, sie liegt unterhalb der Kapazitätsgrenze.

b) $K^{\prime\prime}(x)=0{,}72x-3{,}12=0 \Rightarrow x_w\approx 4{,}33$, und $K^{\prime\prime\prime}(x)=0{,}72\neq 0$. Der Übergang vom degressiven zum progressiven Kostenwachstum liegt bei etwa 4,33 ME.

c) Der Marktpreis ist der konstante Wert von $p$: 15,4 GE/ME.

d) $G(10{,}15)\approx 63{,}04$. Der maximale Gewinn beträgt etwa 63,04 GE.

e) $G(x)=0 \Rightarrow x_1=-5,\ x_2=3,\ x_3=15$. $x_1$ liegt nicht im ökonomischen Definitionsbereich. Die Gewinnschwelle liegt bei 3 ME.

f) $E$ ist eine steigende Gerade, der Erlös ist an der Kapazitätsgrenze am größten: $E(19)=15{,}4\cdot 19=292{,}6$. Der maximale Erlös beträgt 292,6 GE.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="19" data-raum="5,1,2,7,1,3" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="19" markdown="1">
a) $K^{\prime\prime}(x)=0{,}276x-1{,}66=0 \Rightarrow x_w\approx 6{,}01$, und $K^{\prime\prime\prime}(x)=0{,}276\neq 0$. Der Übergang vom degressiven zum progressiven Kostenwachstum liegt bei etwa 6,01 ME.

b) $p(0)=85$. Der Höchstpreis beträgt 85 GE/ME.

c) $p(x)=0$: $-3{,}8x+85=0 \Rightarrow x\approx 22{,}37$. Die Sättigungsmenge beträgt etwa 22,37 ME.

d) Zuerst die gewinnmaximale Menge bestimmen (Rechnung siehe e)): $x\approx 10{,}23$. Dann $G(10{,}23)\approx 321{,}23$. Der maximale Gewinn beträgt etwa 321,23 GE.

e) $G'(x)=-0{,}138x^2-5{,}94x+75{,}2$ und $G^{\prime\prime}(x)=-0{,}276x-5{,}94$. Notwendige Bedingung: $G'(x)=0 \Rightarrow x_1\approx -53{,}27,\ x_2\approx 10{,}23$. Hinreichende Bedingung: $G^{\prime\prime}(10{,}23)\approx -8{,}76<0$ (Maximum). Die gewinnmaximale Menge beträgt etwa 10,23 ME.

f) $G(x)=0 \Rightarrow x_1\approx -84{,}24,\ x_2\approx 1{,}23,\ x_3\approx 18{,}44$. Die Gewinngrenze ist die zweite positive Lösung: etwa 18,44 ME.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="2,6,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man ohne neue Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Die Druckerei Lettra verkauft Flyer auf einem Markt mit vielen Anbietern zum Marktpreis von 40 GE/ME. Ihre Kapazitätsgrenze beträgt 12 ME. Für die Kosten gilt

$$
K(x)=0{,}1x^3-1{,}5x^2+17{,}5x+100
$$

Bestimme die gewinnmaximale Menge und den maximalen Gewinn. Bis zu welcher Kapazitätsgrenze würde eine Erweiterung der Produktion den maximalen Gewinn noch steigern?

<div class="ab-raum" style="--zeilen:8"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
$G(x)=40x-K(x)=-0{,}1x^3+1{,}5x^2+22{,}5x-100$, $G'(x)=-0{,}3x^2+3x+22{,}5$.

$G'(x)=0 \Rightarrow x_1=-5,\ x_2=15$. Beide liegen außerhalb des ökonomischen Definitionsbereichs von 0 bis 12 ME: $-5$ ist negativ, 15 ME kann Lettra nicht herstellen.

Zwischen $-5$ und $15$ ist $G'(x)>0$ (nach unten geöffnete Parabel), z. B. $G'(12)=15{,}3$. Der Gewinn steigt also bis zur Kapazitätsgrenze: Die gewinnmaximale Menge beträgt 12 ME, der maximale Gewinn $G(12)=-172{,}8+216+270-100=213{,}2$ GE.

Erst bei 15 ME hört der Gewinn auf zu steigen ($G^{\prime\prime}(15)=-6<0$, Maximum). Eine Erweiterung lohnt sich bis zu einer Kapazitätsgrenze von 15 ME; darüber steigt der maximale Gewinn nicht mehr.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,4,5,7" data-titel="Abschlusscheck"></div>
</section>
