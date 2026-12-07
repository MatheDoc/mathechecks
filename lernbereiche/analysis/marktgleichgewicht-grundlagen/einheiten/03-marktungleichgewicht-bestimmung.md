---
layout: arbeitsblatt
title: "Nachfrage- und Angebotsüberschuss"
description: "Prototyp Lernformat Arbeitsblatt: Check-Einheit Nachfrage- und Angebotsüberschuss."
check_id: analysis__marktgleichgewicht-grundlagen__03
gebiet: analysis
lernbereich: marktgleichgewicht-grundlagen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/marktgleichgewicht-grundlagen/einheiten/03-marktungleichgewicht-bestimmung.html
---

<div class="ab-szenario" markdown="1">
{% include_relative 00-szenario.md %}

**Zur Kontrolle:** Im Marktgleichgewicht werden $x_G=2000$ Helme zum Gleichgewichtspreis $p_G=120$ € verkauft.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1 <span class="ab-sozialform">Einzelarbeit</span></h3>

Die Politik will Fahrradhelme für alle erschwinglich machen und legt einen Preis von $P=90$ € pro Helm fest. Das liegt unter dem Gleichgewichtspreis von $120$ €. Was vermutest du?

<span class="ab-optionen"><span class="ab-kreuz">Es werden mehr Helme nachgefragt als angeboten.</span><span class="ab-kreuz">Es werden mehr Helme angeboten als nachgefragt.</span></span>

Begründe deine Vermutung in einem Satz.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
Es werden mehr Helme nachgefragt als angeboten: Der günstige Preis lockt mehr Käufer an, aber für weniger Hersteller lohnt sich die Produktion.
</div>
</section>

## Zwei Mengen zu einem Preis

<div class="ab-info" markdown="1">
Zu einem festgelegten Preis $P$ gehören zwei verschiedene Mengen:

- Die **nachgefragte Menge** $x_N$ ist die Lösung von $p_N(x)=P$. So viel wollen die Konsumenten zu diesem Preis kaufen.
- Die **angebotene Menge** $x_A$ ist die Lösung von $p_A(x)=P$. So viel wollen die Produzenten zu diesem Preis verkaufen.

Im Diagramm schneidet die waagerechte Gerade $p=P$ die beiden Graphen an verschiedenen Stellen. Ist $x_N>x_A$, liegt ein **Nachfrageüberschuss** von $x_N-x_A$ vor, ist $x_A>x_N$, ein **Angebotsüberschuss** von $x_A-x_N$. Der Überschuss ist eine Menge, hier eine Anzahl von Helmen.
</div>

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

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2 <span class="ab-sozialform">Einzelarbeit</span></h3>

Erkläre zum Musterbeispiel: Warum wird die nachgefragte Menge mit $p_N$ berechnet und nicht mit $p_A$? Und warum kann man am Ende ohne Rechnung prüfen, ob die Art des Überschusses stimmt?

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
Die Nachfragefunktion beschreibt die Konsumenten: Sie gibt an, zu welchem Preis welche Menge gekauft wird. Die nachgefragte Menge zum Preis $P$ ist deshalb die Stelle, an der $p_N$ den Wert $P$ annimmt. Die Angebotsfunktion beschreibt dagegen die Produzenten.

Prüfung ohne Rechnung: Der festgelegte Preis $10$ GE/ME liegt über dem Gleichgewichtspreis von etwa $9{,}14$ GE/ME. Ein Preis über $p_G$ führt immer zu einem Angebotsüberschuss.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3 <span class="ab-sozialform">Einzelarbeit</span></h3>

Zurück zum Helmmarkt mit dem festgelegten Preis $P=90$ €. Vervollständige die Rechnung.

**Nachgefragte Menge**

$$
\begin{align*}
-0{,}12x+360&=90 \quad |-360\\
-0{,}12x&=\underline{\hspace{2cm}} \quad |:(-0{,}12)\\
x_N&=\underline{\hspace{2cm}}
\end{align*}
$$

**Angebotene Menge**

$$
\begin{align*}
0{,}04x+40&=90 \quad |-40\\
0{,}04x&=\underline{\hspace{2cm}} \quad |:0{,}04\\
x_A&=\underline{\hspace{2cm}}
\end{align*}
$$

Es liegt ein <span class="ab-luecke" style="min-width:45mm"></span> von <span class="ab-luecke"></span> Helmen vor.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$-0{,}12x=-270$, also $x_N=2250$. $\quad 0{,}04x=50$, also $x_A=1250$.

Es liegt ein Nachfrageüberschuss von $x_N-x_A=2250-1250=1000$ Helmen vor.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4 <span class="ab-sozialform">Einzelarbeit</span></h3>

<div class="ab-zeichnen" markdown="1">
Jetzt wird ein Preis über dem Gleichgewichtspreis festgelegt, z. B. für Agrarprodukte typisch.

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
   ydtick=20
%}
</div>

1. Zeichne die Preisgerade für $P=180$ € in das Diagramm ein.
2. Lies $x_N$ und $x_A$ ab. Gib Art und Höhe des Überschusses an.
3. Bei welchem Preis gibt es keinen Überschuss? Begründe mit dem Diagramm.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
1. Waagerechte Gerade auf der Höhe $p=180$.
2. $x_N=1500$, $x_A=3500$. Es liegt ein Angebotsüberschuss von $3500-1500=2000$ Helmen vor.
3. Beim Gleichgewichtspreis $p_G=120$ €: Dort schneiden sich die beiden Geraden, angebotene und nachgefragte Menge sind gleich ($x_G=2000$).
</div>
</section>


<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5 <span class="ab-sozialform">Einzelarbeit</span></h3>

Löse die Aufgabe mit vollständigem Rechenweg.

<div data-ab-training="auto" data-raum="0,6" data-titel="Aufgabe 5"></div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6 <span class="ab-sozialform">Partnerarbeit</span></h3>

<div data-ab-fehler data-raum="7" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7 <span class="ab-sozialform">Zusatz</span></h3>

Für den Helmmarkt wird ein Preis von $P=400$ € festgelegt. Bestimme die nachgefragte und die angebotene Menge sowie Art und Höhe des Überschusses. Was fällt dir bei der nachgefragten Menge auf?

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
$-0{,}12x+360=400$ liefert $x\approx -333{,}33$. Eine negative Menge ist nicht sinnvoll: Der Preis liegt über dem Höchstpreis von $360$ €, niemand kauft, also $x_N=0$.

$0{,}04x+40=400$ liefert $x_A=9000$. Es liegt ein Angebotsüberschuss von $9000$ Helmen vor.
</div>
</section>

<section class="ab-merk" markdown="1">
<h3>Merkkasten</h3>

Halte fest, wie du vorgehst.

<div data-ab-merkkasten data-titel="Merkkasten"></div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Selbstkontrolle</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="auto" data-titel="Selbstkontrolle"></div>
</section>
