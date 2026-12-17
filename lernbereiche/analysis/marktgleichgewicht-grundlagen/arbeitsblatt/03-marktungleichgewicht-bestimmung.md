---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Nachfrage- und Angebotsüberschuss"
description: "Arbeitsblatt: Nachfrage- und Angebotsüberschuss."
check_id: analysis__marktgleichgewicht-grundlagen__03
gebiet: analysis
lernbereich: marktgleichgewicht-grundlagen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/marktgleichgewicht-grundlagen/arbeitsblatt/03-marktungleichgewicht-bestimmung.html
---

<div class="ab-szenario" markdown="1">
{% include_relative 00-szenario.md %}

**Zur Kontrolle:** Im Marktgleichgewicht werden $x_G=2\,000$ Helme zum Gleichgewichtspreis $p_G=120$ € verkauft.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Die Politik will Fahrradhelme für alle erschwinglich machen und legt einen Preis von 90 € pro Helm fest. Das liegt unter dem Gleichgewichtspreis von 120 €. Was vermutest du?

<span class="ab-optionen"><span class="ab-kreuz">Es werden mehr Helme nachgefragt als angeboten.</span><span class="ab-kreuz">Es werden mehr Helme angeboten als nachgefragt.</span></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
Es werden mehr Helme nachgefragt als angeboten: Der günstige Preis lockt mehr Käufer an, aber für weniger Hersteller lohnt sich die Produktion.
</div>
</section>

<div class="ab-info" markdown="1">
Wird ein Preis $P$ festgelegt, der vom Gleichgewichtspreis abweicht, gehören zu diesem einen Preis zwei verschiedene Mengen: die **nachgefragte Menge** $x_N$, die die Käuferinnen und Käufer zu diesem Preis kaufen wollen, und die **angebotene Menge** $x_A$, die die Hersteller zu diesem Preis verkaufen wollen. Im Diagramm schneidet die waagerechte Gerade auf der Höhe $P$ die beiden Graphen an verschiedenen Stellen.

Wird mehr nachgefragt als angeboten, spricht man von einem **Nachfrageüberschuss**: Nicht alle, die einen Helm kaufen wollen, bekommen einen. Wird mehr angeboten als nachgefragt, liegt ein **Angebotsüberschuss** vor: Die Hersteller bleiben auf einem Teil ihrer Helme sitzen.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-0.12*x+360", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"0.04*x+40", "beschreibung":"Angebotsfunktion", "color":"#d62728"},
    {"name":"p = 90", "term":"90", "beschreibung":"festgelegter Preis", "color":"#6b7280", "dash":"dash"}
   ]'
   hilfslinien='[
    {"x":1250,"y":90,"xLabel":"x<sub>A</sub>"},
    {"x":2250,"y":90,"xLabel":"x<sub>N</sub>"}
   ]'
   titel="Helmmarkt bei einem festgelegten Preis von 90 €"
   xachse="Menge x in Helmen"
   yachse="Preis p in €"
   xmin=0
   xmax=4000
   ymin=0
   ymax=400
   xdtick=500
   ydtick=40
%}
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Nachgefragte Menge:** $p_N(x)=P$ nach $x$ auflösen, die Lösung ist $x_N$.
- **Angebotene Menge:** $p_A(x)=P$ nach $x$ auflösen, die Lösung ist $x_A$.
- **Art des Überschusses:** Für $x_N>x_A$ ist es ein Nachfrageüberschuss, für $x_A>x_N$ ein Angebotsüberschuss.
- **Höhe des Überschusses:** größere Menge minus kleinere Menge. Der Überschuss ist eine Menge (z. B. in ME oder in Helmen), kein Preis.
- **Kontrolle:** Ein Preis unter $p_G$ führt zu einem Nachfrageüberschuss, ein Preis über $p_G$ zu einem Angebotsüberschuss.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Im Musterbeispiel liegt der Gleichgewichtspreis bei etwa 9,14 GE/ME.

a) Erkläre, warum die nachgefragte Menge mit $p_N$ berechnet wird und nicht mit $p_A$.

<div class="ab-raum" style="--zeilen:2"></div>

b) Statt 10 GE/ME wird ein Preis von 8 GE/ME festgelegt. Gib ohne Rechnung an, welche Art von Überschuss entsteht, und begründe.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Die Nachfragefunktion beschreibt die Käuferseite: Sie gibt an, zu welchem Preis welche Menge gekauft wird. Die nachgefragte Menge zum Preis $P$ ist deshalb die Stelle, an der $p_N$ den Wert $P$ annimmt. Die Angebotsfunktion beschreibt dagegen die Hersteller.

b) Es entsteht ein Nachfrageüberschuss: Der Preis 8 GE/ME liegt unter dem Gleichgewichtspreis. Zu einem niedrigeren Preis wird mehr nachgefragt und weniger angeboten als im Marktgleichgewicht.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Für den Helmmarkt wird ein Preis von $P=90$ € pro Helm festgelegt. Vervollständige die Rechnung.

**Nachgefragte Menge**

$$
\begin{align*}
-0{,}12x+360&=90 \quad |-360\\
-0{,}12x&=\luecke[3cm] \quad |:(-0{,}12)\\
x_N&=\luecke[3cm]
\end{align*}
$$

**Angebotene Menge**

$$
\begin{align*}
0{,}04x+40&=90 \quad |-40\\
0{,}04x&=\luecke[3cm] \quad |:0{,}04\\
x_A&=\luecke[3cm]
\end{align*}
$$

Es liegt ein <span class="ab-luecke" style="min-width:45mm"></span> von <span class="ab-luecke"></span> Helmen vor.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$-0{,}12x=-270$, also $x_N=2\,250$. $\quad 0{,}04x=50$, also $x_A=1\,250$.

Es liegt ein Nachfrageüberschuss von $x_N-x_A=2\,250-1\,250=1\,000$ Helmen vor.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Um die Hersteller zu stützen, wird für den Helmmarkt ein Preis von $P=180$ € pro Helm festgelegt.

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-0.12*x+360", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"0.04*x+40", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   titel="Helmmarkt"
   xachse="Menge x in Helmen"
   yachse="Preis p in €"
   xmin=0
   xmax=4000
   ymin=0
   ymax=400
   xdtick=500
   ydtick=60
%}
</div>

a) Zeichne die waagerechte Gerade zum Preis 180 € in das Diagramm ein.

b) Lies $x_N$ und $x_A$ ab. Gib Art und Höhe des Überschusses an.

<div class="ab-raum" style="--zeilen:2"></div>

c) Bei welchem Preis gibt es keinen Überschuss? Begründe mit dem Diagramm.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) Waagerechte Gerade auf der Höhe 180.

b) $x_N=1\,500$, $x_A=3\,500$. Es liegt ein Angebotsüberschuss von $3\,500-1\,500=2\,000$ Helmen vor.

c) Beim Gleichgewichtspreis $p_G=120$ €: Dort schneiden sich die beiden Geraden, angebotene und nachgefragte Menge sind gleich ($x_G=2\,000$).
</div>
</section>


<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="18" data-raum="0,8" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="18" markdown="1">
Nachgefragte Menge: $-x+230=85 \Rightarrow x_N=145$. Angebotene Menge: $0{,}8x+45=85 \Rightarrow 0{,}8x=40 \Rightarrow x_A=50$.

a) Es wird mehr nachgefragt als angeboten: Nachfrageüberschuss.

b) $x_N-x_A=145-50=95$. Der Nachfrageüberschuss beträgt 95 ME.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="3" data-raum="0,8" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
Nachgefragte Menge: $-0{,}4x+43=32 \Rightarrow -0{,}4x=-11 \Rightarrow x_N=27{,}5$. Angebotene Menge: $0{,}56x+8=32 \Rightarrow 0{,}56x=24 \Rightarrow x_A\approx 42{,}86$.

a) Es wird mehr angeboten als nachgefragt: Angebotsüberschuss.

b) $x_A-x_N\approx 42{,}86-27{,}5=15{,}36$. Der Angebotsüberschuss beträgt etwa 15,36 ME.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="6" data-titel="Aufgabe 7" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Für den Helmmarkt mit $p_N(x)=-0{,}12x+360$ und $p_A(x)=0{,}04x+40$ ($x$ in Helmen, $p$ in € pro Helm) wird ein Preis von $P=400$ € festgelegt. Bestimme die nachgefragte und die angebotene Menge sowie Art und Höhe des Überschusses. Was fällt dir bei der nachgefragten Menge auf?

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
$-0{,}12x+360=400$ liefert $x\approx -333{,}33$. Eine negative Menge ist nicht sinnvoll: Der Preis liegt über dem Höchstpreis $p_N(0)=360$ €, niemand kauft, also $x_N=0$.

$0{,}04x+40=400$ liefert $x_A=9\,000$. Es liegt ein Angebotsüberschuss von $9\,000$ Helmen vor.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,4,7,8" data-titel="Abschlusscheck"></div>
</section>
