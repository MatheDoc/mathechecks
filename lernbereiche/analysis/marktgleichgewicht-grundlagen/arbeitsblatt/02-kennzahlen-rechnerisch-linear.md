---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Kennzahlen berechnen"
check_id: analysis__marktgleichgewicht-grundlagen__02
gebiet: analysis
lernbereich: marktgleichgewicht-grundlagen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/marktgleichgewicht-grundlagen/arbeitsblatt/02-kennzahlen-rechnerisch-linear.html
---

<div class="ab-szenario" markdown="1">
{% include_relative 00-szenario.md %}

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-0.12*x+360", "xmin":0, "xmax":3000, "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"0.04*x+40", "xmin":0, "xmax":3500, "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   titel="Helmmarkt"
   xachse="Menge x in Helmen"
   yachse="Preis p in € pro Helm"
   xmin=0
   xmax=3500
   ymin=0
   ymax=400
   xdtick=500
   ydtick=40
%}

Aus den beiden Funktionen ergeben sich die Kennzahlen des Marktes. Zum **Höchstpreis** $p_H$ oder darüber kauft niemand mehr; mehr als die **Sättigungsmenge** $x_S$ wird nicht nachgefragt, selbst wenn das Produkt verschenkt würde. Erst über dem **Mindestangebotspreis** $p_M$ bieten die Hersteller überhaupt an. Im **Marktgleichgewicht** stimmen angebotene und nachgefragte Menge überein, es werden $x_G$ Helme (**Gleichgewichtsmenge**) zum **Gleichgewichtspreis** $p_G$ verkauft. Was die Käuferinnen und Käufer dabei insgesamt bezahlen, ist der **Umsatz im Marktgleichgewicht** $U_G$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Woran erkennt man die Kennzahlen im Graphen? Verbinde jede Kennzahl mit dem passenden Merkmal. Ein Merkmal bleibt übrig.

<table class="ab-zuordnung">
<tr><td>Höchstpreis&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Schnittpunkt der Graphen von $p_N$ und $p_A$</td></tr>
<tr><td>Sättigungsmenge&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$y$-Achsenabschnitt von $p_A$</td></tr>
<tr><td>Mindestangebotspreis&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Nullstelle von $p_A$</td></tr>
<tr><td>Marktgleichgewicht&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$y$-Achsenabschnitt von $p_N$</td></tr>
<tr><td></td><td></td><td>●&nbsp;&nbsp;Nullstelle von $p_N$</td></tr>
</table>

b) Berechne $p_N(1\,000)$ und $p_A(1\,000)$ für den Helmmarkt.

$$
p_N(1\,000)=\luecke[50mm] \qquad p_A(1\,000)=\luecke[50mm]
$$

Liegt bei 1 000 Helmen das Marktgleichgewicht vor? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">Ja, denn beide Preise sind positiv.</span><span class="ab-kreuz">Nein, denn die beiden Preise sind verschieden.</span><span class="ab-kreuz">Nein, denn 1 000 Helme sind nicht die Sättigungsmenge.</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Höchstpreis: $y$-Achsenabschnitt von $p_N$. Sättigungsmenge: Nullstelle von $p_N$. Mindestangebotspreis: $y$-Achsenabschnitt von $p_A$. Marktgleichgewicht: Schnittpunkt der Graphen von $p_N$ und $p_A$. Übrig bleibt die Nullstelle von $p_A$.

b) $p_N(1\,000)=-0{,}12\cdot 1\,000+360=240$ und $p_A(1\,000)=0{,}04\cdot 1\,000+40=80$.

Nein, denn die beiden Preise sind verschieden: Die Käuferinnen und Käufer würden 1 000 Helme zu je 240 € abnehmen, die Hersteller böten sie schon zu je 80 € an. Im Marktgleichgewicht liefern beide Funktionen an derselben Stelle denselben Preis.
</div>
</section>

<div class="ab-info" markdown="1">
Aus einem Graphen lassen sich die Kennzahlen eines Marktes nur ungefähr ablesen. Mit den Funktionstermen werden sie genau berechnet, indem man jedes Merkmal des Graphen in eine Rechnung übersetzt. Ein $y$-Achsenabschnitt ist der Funktionswert an der Stelle $0$, an einer Nullstelle ist der Funktionswert $0$, und im Schnittpunkt liefern $p_N$ und $p_A$ an derselben Stelle denselben Preis. Bei linearen Funktionen führt das immer auf lineare Gleichungen.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Höchstpreis** $p_H$ und **Mindestangebotspreis** $p_M$: $p_N(0)$ bzw. $p_A(0)$ berechnen.
- **Sättigungsmenge** $x_S$: $p_N(x)=0$ setzen und nach $x$ auflösen.
- **Gleichgewichtsmenge** $x_G$: $p_N(x)=p_A(x)$ setzen und nach $x$ auflösen.
- **Gleichgewichtspreis** $p_G$: $x_G$ in $p_N$ oder $p_A$ einsetzen. Das Einsetzen in die andere Funktion ist die Probe.
- **Umsatz im Marktgleichgewicht:** $U_G=x_G\cdot p_G$.
- **Ergebnis mit Einheit:** Mengen in ME, Preise in GE/ME, Umsatz in GE.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Für den Helmmarkt gilt $p_N(x)=-0{,}12x+360$ und $p_A(x)=0{,}04x+40$. Dabei ist $x$ die Anzahl der Helme, die Preise sind in € pro Helm angegeben. Vervollständige die Berechnung der Kennzahlen.

**Höchstpreis und Mindestangebotspreis**

$$
\begin{align*}
p_N(0)&=360\\
p_A(0)&=\luecke[15mm]
\end{align*}
$$

Der Höchstpreis beträgt 360 €, der Mindestangebotspreis <span class="ab-luecke"></span> €.

**Sättigungsmenge**

$$
\begin{align*}
-0{,}12x+360&=0 \quad |-360\\
\luecke[25mm]&=-360 \quad |:\luecke[20mm]\\
x&=\luecke[25mm]
\end{align*}
$$

Die Sättigungsmenge beträgt <span class="ab-luecke"></span> Helme.

**Gleichgewichtsmenge und Gleichgewichtspreis**

$$
\begin{align*}
\luecke[35mm]&=\luecke[35mm] \quad |+0{,}12x-40\\
320&=\luecke[20mm] \quad |:\luecke[15mm]\\
x_G&=\luecke[25mm]
\end{align*}
$$

$$
p_G=p_N(\luecke[20mm])=\luecke[70mm]=\luecke[15mm]
$$

Probe: $p_A(\luecke[20mm])=\luecke[70mm]=\luecke[15mm]$

Es werden <span class="ab-luecke"></span> Helme zu je <span class="ab-luecke"></span> € verkauft.

**Umsatz im Marktgleichgewicht**

$$
U_G=\luecke[85mm]
$$

Der Umsatz im Marktgleichgewicht beträgt <span class="ab-luecke"></span> €.

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
$p_A(0)=40$: Der Mindestangebotspreis beträgt 40 €.

Sättigungsmenge: $-0{,}12x+360=0$ ergibt $-0{,}12x=-360$, Division durch $-0{,}12$ liefert $x=3\,000$. Die Sättigungsmenge beträgt 3 000 Helme.

Gleichgewicht: $-0{,}12x+360=0{,}04x+40$ ergibt $320=0{,}16x$, Division durch $0{,}16$ liefert $x_G=2\,000$.

$p_G=p_N(2\,000)=-0{,}12\cdot 2\,000+360=120$, Probe: $p_A(2\,000)=0{,}04\cdot 2\,000+40=120$. Es werden 2 000 Helme zu je 120 € verkauft.

$U_G=2\,000\cdot 120=240\,000$. Der Umsatz im Marktgleichgewicht beträgt 240 000 €.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="1" data-raum="4,1,6,1,1" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="1" markdown="1">
a) $-2{,}5x+82=0$, also $-2{,}5x=-82$ und $x=32{,}8$. Die Sättigungsmenge beträgt 32,8 ME.

b) $p_N(0)=82$. Der Höchstpreis beträgt 82 GE/ME.

c) Zuerst die Gleichgewichtsmenge: $-2{,}5x+82=x+2$, also $80=3{,}5x$ und $x_G\approx 22{,}86$. Dann $p_G=p_A(22{,}86)=22{,}86+2=24{,}86$. Der Gleichgewichtspreis beträgt etwa 24,86 GE/ME.

d) Aus c): Die Gleichgewichtsmenge beträgt etwa 22,86 ME.

e) $p_A(0)=2$. Der Mindestangebotspreis beträgt 2 GE/ME.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Auf dem Markt für Gartenstühle gibt es viele Hersteller und sehr viele Käuferinnen und Käufer. Angebot und Nachfrage werden beschrieben durch $p_N(x)=-1{,}5x+75$ und $p_A(x)=x+15$ ($x$ in ME, $p$ in GE/ME).

a) Berechne den Umsatz im Marktgleichgewicht.

<div class="ab-raum" style="--zeilen:7"></div>

b) Berechne die Sättigungsmenge und deute sie im Sachzusammenhang.

<div class="ab-raum" style="--zeilen:5"></div>

c) Jemand behauptet: „Der Höchstpreis von 75 GE/ME ist der höchste Preis, den die Hersteller verlangen.“ Nimm Stellung.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) $-1{,}5x+75=x+15$, also $60=2{,}5x$ und $x_G=24$. $p_G=p_A(24)=24+15=39$, Probe: $p_N(24)=-1{,}5\cdot 24+75=39$. $U_G=24\cdot 39=936$. Der Umsatz im Marktgleichgewicht beträgt 936 GE.

b) $-1{,}5x+75=0$, also $-1{,}5x=-75$ und $x=50$. Die Sättigungsmenge beträgt 50 ME: Selbst wenn die Gartenstühle verschenkt würden, würden höchstens 50 ME nachgefragt.

c) Die Aussage stimmt nicht. Der Höchstpreis ist der $y$-Achsenabschnitt von $p_N$ und gehört damit zur Nachfrage: Ab 75 GE/ME kauft niemand mehr einen Gartenstuhl. Die Hersteller würden zu diesem Preis gern verkaufen, finden aber keine Käufer. Ihr Verhalten beschreibt $p_A$; diese Funktion steigt, je mehr angeboten wird, einen höchsten Preis der Hersteller gibt es also nicht.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="2,4,2" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne neue Rechnung erkennen können, dass die Sättigungsmenge nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Auf einem Markt ($x$ in ME, $p$ in GE/ME) gilt $p_N(x)=-0{,}8x+64$ und $p_A(x)=0{,}4x+c$. Dabei ist $c\geq 0$ der Mindestangebotspreis.

a) Bestimme $c$ so, dass die Gleichgewichtsmenge 20 ME beträgt.

<div class="ab-raum" style="--zeilen:4"></div>

b) Für welche Werte von $c$ gibt es ein Marktgleichgewicht? Begründe.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Im Marktgleichgewicht liefern beide Funktionen denselben Preis: $p_N(20)=-0{,}8\cdot 20+64=48$. Aus $p_A(20)=0{,}4\cdot 20+c=8+c=48$ folgt $c=40$. Der Mindestangebotspreis beträgt 40 GE/ME.

b) $-0{,}8x+64=0{,}4x+c$ ergibt $1{,}2x=64-c$, also $x_G=\frac{64-c}{1{,}2}$. Eine positive Gleichgewichtsmenge gibt es genau für $c<64$. Für $0\leq c<64$ gibt es also ein Marktgleichgewicht: Der Mindestangebotspreis muss unter dem Höchstpreis von 64 GE/ME liegen. Sonst verlangen die Hersteller mindestens so viel, wie irgendjemand zu zahlen bereit ist, und es kommt kein Handel zustande.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,3,6,8,9" data-titel="Abschlusscheck"></div>
</section>
