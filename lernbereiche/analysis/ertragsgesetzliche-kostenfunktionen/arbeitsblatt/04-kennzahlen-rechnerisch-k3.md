---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Kostenkennzahlen berechnen"
check_id: analysis__ertragsgesetzliche-kostenfunktionen__04
gebiet: analysis
lernbereich: ertragsgesetzliche-kostenfunktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/arbeitsblatt/04-kennzahlen-rechnerisch-k3.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Velotec GmbH stellt Gepäckanhänger für Fahrräder her. Die Gesamtkosten steigen erst immer langsamer (degressiv), dann immer schneller (progressiv). Das Controlling beschreibt sie durch die **ertragsgesetzliche Kostenfunktion**

$$K(x)=0{,}1x^3-2{,}4x^2+30x+500.$$

Dabei ist $x$ die Menge in Mengeneinheiten (ME) und $K(x)$ der Betrag in Geldeinheiten (GE). Für Entscheidungen über Preis und Menge zählen drei weitere Funktionen, alle in GE/ME: die **Grenzkosten** $K'(x)$, die **Stückkosten** $k(x)=\frac{K(x)}{x}$ und die **variablen Stückkosten** $k_v(x)=\frac{K_v(x)}{x}$. Dabei sind die variablen Kosten $K_v(x)$ die Gesamtkosten ohne die Fixkosten.

{% include graph.html
   funktionen='[
    {"name":"K\u2032(x)", "term":"0.3*x^2-4.8*x+30", "beschreibung":"Grenzkostenfunktion", "beschriftung_x":23, "beschriftung_seite":"links"},
    {"name":"k(x)", "term":"0.1*x^2-2.4*x+30+500/x", "beschreibung":"Stückkostenfunktion", "beschriftung_x":9, "beschriftung_seite":"rechts"},
    {"name":"k<sub>v</sub>(x)", "term":"0.1*x^2-2.4*x+30", "beschreibung":"variable Stückkostenfunktion", "beschriftung_x":25, "beschriftung_seite":"rechts_unten"}
   ]'
   titel="Kosten der Gepäckanhänger"
   xachse="Menge x in ME"
   yachse="Betrag y in GE/ME"
   xmin=0
   xmax=28
   ymin=0
   ymax=100
   xdtick=4
   ydtick=10
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Lies die Tiefpunkte der drei Graphen näherungsweise ab.

$K'$: $(\luecke[15mm]\mid\luecke[15mm])$ &emsp; $k_v$: $(\luecke[15mm]\mid\luecke[15mm])$ &emsp; $k$: $(\luecke[15mm]\mid\luecke[15mm])$

b) Wie berechnet man besondere Stellen und Werte einer Funktion $f$? Verbinde. Ein Ansatz bleibt übrig.

<table class="ab-zuordnung">
<tr><td>Tiefpunktstelle von $f$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f(x)=0$ lösen</td></tr>
<tr><td>Wendestelle von $f$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f(5)$ berechnen</td></tr>
<tr><td>Funktionswert von $f$ an der Stelle 5&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f'(x)=0$ lösen</td></tr>
<tr><td></td><td></td><td>●&nbsp;&nbsp;$f^{\prime\prime}(x)=0$ lösen</td></tr>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Ungefähr $(8\mid 11)$ für $K'$, $(12\mid 16)$ für $k_v$ und $(19\mid 47)$ für $k$.

b)

| gesucht | Ansatz |
|---|---|
| Tiefpunktstelle von $f$ | $f'(x)=0$ lösen |
| Wendestelle von $f$ | $f^{\prime\prime}(x)=0$ lösen |
| Funktionswert von $f$ an der Stelle 5 | $f(5)$ berechnen |

Übrig bleibt $f(x)=0$: So berechnet man Nullstellen.
</div>
</section>

<div class="ab-info" markdown="1">
Am Graphen lassen sich die **Kostenkennzahlen** nur ungefähr ablesen. Genau werden sie mit der Differentialrechnung bestimmt. Entscheidend ist, welche mathematische Größe zu einer Kennzahl gehört:

<table>
<thead><tr><th style="width:38%">Kennzahl</th><th style="width:36%">Bedeutung</th><th style="width:26%">gesucht ist</th></tr></thead>
<tbody>
<tr><td>Übergang vom degressiven zum progressiven Kostenanstieg $x_w$</td><td>Menge, ab der die Gesamtkosten immer schneller steigen</td><td>Wendestelle von $K$, Tiefpunktstelle von $K'$</td></tr>
<tr><td>Betriebsminimum $x_{BM}$</td><td>Menge mit den geringsten variablen Stückkosten</td><td>Tiefpunktstelle von $k_v$</td></tr>
<tr><td>kurzfristige Preisuntergrenze $KPU$</td><td>geringste variable Stückkosten</td><td>Tiefpunktwert von $k_v$</td></tr>
<tr><td>Betriebsoptimum $x_{BO}$</td><td>Menge mit den geringsten Stückkosten</td><td>Tiefpunktstelle von $k$</td></tr>
<tr><td>langfristige Preisuntergrenze $LPU$</td><td>geringste Stückkosten</td><td>Tiefpunktwert von $k$</td></tr>
</tbody>
</table>

Kurzfristig genügt ein Preis, der die variablen Stückkosten deckt, denn die Fixkosten fallen auch ohne Produktion an. Auf Dauer muss der Preis alle Kosten decken.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Funktion aufstellen:** Für $k_v$ die Fixkosten in $K$ weglassen und jeden Summanden durch $x$ teilen. Bei $k$ kommt der Summand $\frac{\text{Fixkosten}}{x}$ hinzu.
2. **Ansatz formulieren:** Stelle gesucht: passende Ableitung gleich null setzen. Preisuntergrenze gesucht: zugehörige Menge in $k_v$ bzw. $k$ einsetzen.
3. **Ableiten:** Mit der Potenzregel gilt $\left(\frac{1}{x}\right)'=-\frac{1}{x^2}$ und $\left(\frac{1}{x^2}\right)'=-\frac{2}{x^3}$.
4. **Lösen:** Die Gleichung $k'(x)=0$ mit $x^2$ multiplizieren. So entsteht eine Gleichung dritten Grades für den Taschenrechner. Ob ein Minimum vorliegt, zeigt die zweite Ableitung ($>0$).
5. **Antworten:** Mengen in ME, Preisuntergrenzen in GE/ME angeben.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Eine Töpferei beschreibt ihre Gesamtkosten durch eine ertragsgesetzliche Kostenfunktion $K$ ($x$ in ME, $K(x)$ in GE). Das Betriebsoptimum liegt bei 10 ME. Deute jedes Ergebnis im Sachzusammenhang und gib die Einheit an.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:36%">Rechnung</th><th style="width:64%">Bedeutung für die Töpferei</th></tr></thead>
<tbody>
<tr><td style="width:36%; height:15mm">$K^{\prime\prime}(5)=0$</td><td></td></tr>
<tr><td style="width:36%; height:15mm">$k_v'(7{,}5)=0$ und $k_v^{\prime\prime}(7{,}5)>0$</td><td></td></tr>
<tr><td style="width:36%; height:15mm">$k_v(7{,}5)=17{,}5$</td><td></td></tr>
<tr><td style="width:36%; height:15mm">$k(10)=40$</td><td></td></tr>
<tr><td style="width:36%; height:15mm">$K(10)=400$</td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Rechnung | Bedeutung für die Töpferei |
|---|---|
| $K^{\prime\prime}(5)=0$ | Bei 5 ME geht der degressive in den progressiven Kostenanstieg über. |
| $k_v'(7{,}5)=0$ und $k_v^{\prime\prime}(7{,}5)>0$ | Das Betriebsminimum liegt bei 7,5 ME. |
| $k_v(7{,}5)=17{,}5$ | Die kurzfristige Preisuntergrenze beträgt 17,5 GE/ME. |
| $k(10)=40$ | Die Stückkosten bei 10 ME betragen 40 GE/ME. Weil 10 ME das Betriebsoptimum ist, ist das die langfristige Preisuntergrenze. |
| $K(10)=400$ | Die Gesamtkosten für 10 ME betragen 400 GE. Das ist kein Preis pro ME und keine Kostenkennzahl. |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Die Gesamtkosten der Gepäckanhänger von Velotec werden durch $K(x)=0{,}1x^3-2{,}4x^2+30x+500$ beschrieben ($x$ in ME, $K(x)$ in GE). Vervollständige die Rechnung. Runde auf zwei Nachkommastellen.

**Funktionen aufstellen**

$$
\begin{align*}
K'(x)&=\luecke[50mm]\\
k_v(x)&=\luecke[50mm]\\
k(x)&=\luecke[60mm]
\end{align*}
$$

**Übergang vom degressiven zum progressiven Kostenanstieg**

$$
\begin{align*}
K^{\prime\prime}(x)=\luecke[35mm]&=0 \;\Rightarrow\; x=\luecke[15mm]\\
K^{\prime\prime\prime}(x)&=\luecke[15mm]>0
\end{align*}
$$

Die Steigung von $K$ ist dort minimal. Der Übergang liegt bei <span class="ab-luecke"></span> ME.

**Betriebsminimum und kurzfristige Preisuntergrenze**

$$
\begin{align*}
k_v'(x)=\luecke[35mm]&=0 \;\Rightarrow\; x=\luecke[15mm]\\
k_v^{\prime\prime}(x)&=\luecke[15mm]>0 \text{ (Minimum)}\\
k_v(\luecke[15mm])&=\luecke[25mm]
\end{align*}
$$

Das Betriebsminimum beträgt <span class="ab-luecke"></span> ME, die kurzfristige Preisuntergrenze <span class="ab-luecke"></span> GE/ME.

**Betriebsoptimum und langfristige Preisuntergrenze**

$$
\begin{align*}
k'(x)=\luecke[50mm]&=0 \quad |\cdot x^2\\
\luecke[55mm]&=0 \;\Rightarrow\; x\approx\luecke[25mm]\\
k^{\prime\prime}(x)&=\luecke[45mm]\\
k^{\prime\prime}(\luecke[25mm])&\approx\luecke[20mm]>0 \text{ (Minimum)}\\
k(\luecke[25mm])&\approx\luecke[25mm]
\end{align*}
$$

Das Betriebsoptimum beträgt etwa <span class="ab-luecke"></span> ME, die langfristige Preisuntergrenze etwa <span class="ab-luecke"></span> GE/ME.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
**Funktionen:** $K'(x)=0{,}3x^2-4{,}8x+30$, $\;k_v(x)=0{,}1x^2-2{,}4x+30$, $\;k(x)=0{,}1x^2-2{,}4x+30+\frac{500}{x}$

**Übergang:** $K^{\prime\prime}(x)=0{,}6x-4{,}8=0 \Rightarrow x=8$ und $K^{\prime\prime\prime}(x)=0{,}6>0$. Der Übergang liegt bei 8 ME.

**Betriebsminimum:** $k_v'(x)=0{,}2x-2{,}4=0 \Rightarrow x=12$ und $k_v^{\prime\prime}(x)=0{,}2>0$. Das Betriebsminimum beträgt 12 ME.

**Kurzfristige Preisuntergrenze:** $k_v(12)=15{,}6$. Sie beträgt 15,6 GE/ME.

**Betriebsoptimum:**

$$
\begin{align*}
k'(x)=0{,}2x-2{,}4-\frac{500}{x^2}&=0 \quad |\cdot x^2\\
0{,}2x^3-2{,}4x^2-500&=0 \;\Rightarrow\; x\approx 18{,}96\\
k^{\prime\prime}(x)&=0{,}2+\frac{1\,000}{x^3}\\
k^{\prime\prime}(18{,}96)&\approx 0{,}35>0 \text{ (Minimum)}
\end{align*}
$$

Das Betriebsoptimum beträgt etwa 18,96 ME.

**Langfristige Preisuntergrenze:** $k(18{,}96)\approx 46{,}82$. Sie beträgt etwa 46,82 GE/ME.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="9" data-raum="6,7,1,1,3" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="9" markdown="1">
a) $k_v(x)=0{,}2x^2-3{,}6x+37$. $\;k_v'(x)=0{,}4x-3{,}6=0 \Rightarrow x=9$ und $k_v^{\prime\prime}(x)=0{,}4>0$ (Minimum). $\;k_v(9)=20{,}8$. Die kurzfristige Preisuntergrenze beträgt 20,8 GE/ME.

b) $k(x)=0{,}2x^2-3{,}6x+37+\frac{40}{x}$. $\;k'(x)=0{,}4x-3{,}6-\frac{40}{x^2}=0$, multipliziert mit $x^2$: $0{,}4x^3-3{,}6x^2-40=0 \Rightarrow x=10$. Mit $k^{\prime\prime}(x)=0{,}4+\frac{80}{x^3}$ ist $k^{\prime\prime}(10)=0{,}48>0$ (Minimum). $\;k(10)=25$. Die langfristige Preisuntergrenze beträgt 25 GE/ME.

c) Aus b): Das Betriebsoptimum beträgt 10 ME.

d) Aus a): Das Betriebsminimum beträgt 9 ME.

e) $K^{\prime\prime}(x)=1{,}2x-7{,}2=0 \Rightarrow x=6$ und $K^{\prime\prime\prime}(x)=1{,}2>0$. Der Übergang liegt bei 6 ME.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Ein Unternehmen stellt Fahrradschlösser her. Die Gesamtkosten werden beschrieben durch $K(x)=0{,}1x^3-2x^2+24x+225$ ($x$ in ME, $K(x)$ in GE). Dabei ist 1 ME = 1 000 Schlösser und 1 GE = 1 000 €, also 1 GE/ME = 1 € pro Schloss.

a) Berechne die kurzfristige und die langfristige Preisuntergrenze in Euro pro Schloss.

<div class="ab-raum" style="--zeilen:12"></div>

b) Der Marktpreis sinkt auf 25 € pro Schloss. Soll das Unternehmen kurzfristig weiterproduzieren? Und auf Dauer? Begründe.

<div class="ab-raum" style="--zeilen:4"></div>

c) Durch eine höhere Miete steigen die Fixkosten auf 300 000 €. Entscheide ohne Rechnung, welche Kennzahlen sich dadurch nicht ändern: Übergang vom degressiven zum progressiven Kostenanstieg, Betriebsminimum, Betriebsoptimum, kurzfristige und langfristige Preisuntergrenze. Begründe.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) $k_v(x)=0{,}1x^2-2x+24$ und $k(x)=0{,}1x^2-2x+24+\frac{225}{x}$

Kurzfristige Preisuntergrenze: $k_v'(x)=0{,}2x-2=0 \Rightarrow x=10$, $k_v^{\prime\prime}(x)=0{,}2>0$ (Minimum). Einsetzen ergibt $k_v(10)=14$, sie beträgt 14 € pro Schloss.

Langfristige Preisuntergrenze: $k'(x)=0{,}2x-2-\frac{225}{x^2}=0$, multipliziert mit $x^2$: $0{,}2x^3-2x^2-225=0 \Rightarrow x=15$. Mit $k^{\prime\prime}(x)=0{,}2+\frac{450}{x^3}$ ist $k^{\prime\prime}(15)\approx 0{,}33>0$ (Minimum), $k(15)=31{,}5$. Sie beträgt 31,50 € pro Schloss.

b) Kurzfristig ja: 25 € liegen über der kurzfristigen Preisuntergrenze von 14 €. Bei 10 000 Schlössern sind die variablen Kosten und ein Teil der Fixkosten gedeckt. Auf Dauer nein: 25 € liegen unter der langfristigen Preisuntergrenze von 31,50 €. Bei keiner Menge sind alle Kosten gedeckt.

c) Der Übergang vom degressiven zum progressiven Kostenanstieg, das Betriebsminimum und die kurzfristige Preisuntergrenze ändern sich nicht. Die Fixkosten fallen beim Ableiten von $K$ weg und kommen in $k_v$ nicht vor. Nur $k$ enthält sie, deshalb ändern sich das Betriebsoptimum und die langfristige Preisuntergrenze.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 6" data-zusatz="Der Marktpreis beträgt dauerhaft 45 GE/ME. Welche falsche Entscheidung würde die Rösterei mit der fehlerhaften Lösung treffen?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Von einer ertragsgesetzlichen Kostenfunktion $K(x)=0{,}2x^3-4{,}8x^2+50x+d$ ($x$ in ME, $K(x)$ in GE) sind die Fixkosten $d$ nicht bekannt. Das Betriebsoptimum liegt bei 15 ME.

a) Bestimme die Fixkosten und die langfristige Preisuntergrenze.

<div class="ab-raum" style="--zeilen:5"></div>

b) Zeige, dass die Gleichung $K'(x)=k(x)$ auf dieselbe Lösung führt wie $k'(x)=0$. Was bedeutet das für die Graphen von $K'$ und $k$?

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) $k(x)=0{,}2x^2-4{,}8x+50+\frac{d}{x}$ und $k'(x)=0{,}4x-4{,}8-\frac{d}{x^2}$

$k'(15)=0$: $\;0{,}4\cdot 15-4{,}8-\frac{d}{225}=0 \Rightarrow \frac{d}{225}=1{,}2 \Rightarrow d=270$. Die Fixkosten betragen 270 GE.

$k(15)=45-72+50+18=41$. Die langfristige Preisuntergrenze beträgt 41 GE/ME.

b) Mit $K'(x)=0{,}6x^2-9{,}6x+50$ und $d=270$ gilt

$$
\begin{align*}
0{,}6x^2-9{,}6x+50&=0{,}2x^2-4{,}8x+50+\frac{270}{x}\\
0{,}4x^2-4{,}8x-\frac{270}{x}&=0 \quad |:x\\
0{,}4x-4{,}8-\frac{270}{x^2}&=0
\end{align*}
$$

Das ist genau die Gleichung $k'(x)=0$. Der Graph von $K'$ schneidet den Graphen von $k$ also in dessen Tiefpunkt $(15\mid 41)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,4,6,9" data-titel="Abschlusscheck"></div>
</section>
