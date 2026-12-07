---
layout: null
permalink: /lernbereiche/analysis/marktgleichgewicht-grundlagen/beispiele/03-marktungleichgewicht-bestimmung.html
---
Gegeben sind die Nachfragefunktion $p_N$ und die Angebotsfunktion $p_A$ eines Marktes mit

$$
\begin{align*}
p_N(x)&=-3x+22\\
p_A(x)&=0{,}5x+7.
\end{align*}
$$

Dabei ist $x$ die Menge in ME und $p$ der Preis in GE/ME. Auf dem Markt wird ein Preis von $10$ GE/ME festgelegt. Geben Sie an, ob ein Nachfrage- oder ein Angebotsüberschuss vorliegt, und bestimmen Sie die Höhe des Überschusses.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-3*x+22", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"0.5*x+7", "beschreibung":"Angebotsfunktion", "color":"#d62728"},
    {"name":"p = 10", "term":"10", "beschreibung":"festgelegter Preis", "color":"#6b7280", "dash":"dash"}
   ]'
   hilfslinien='[
    {"x":4,"y":10,"xLabel":"x<sub>N</sub>"},
    {"x":6,"y":10,"xLabel":"x<sub>A</sub>"}
   ]'
   titel="Festgelegter Preis von 10 GE/ME"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=10
   ymin=0
   ymax=24
%}

**Nachgefragte Menge**

Die nachgefragte Menge gehört zur Nachfragefunktion:

$$
\begin{align*}
-3x+22&=10 \quad |-22\\
-3x&=-12 \quad |:(-3)\\
x_N&=4
\end{align*}
$$

**Angebotene Menge**

Die angebotene Menge gehört zur Angebotsfunktion:

$$
\begin{align*}
0{,}5x+7&=10 \quad |-7\\
0{,}5x&=3 \quad |:0{,}5\\
x_A&=6
\end{align*}
$$

**Art und Höhe des Überschusses**

Zum Preis von $10$ GE/ME werden $6$ ME angeboten, aber nur $4$ ME nachgefragt. Es wird mehr angeboten als nachgefragt, also liegt ein Angebotsüberschuss vor:

$$
x_A-x_N=6-4=2
$$

Der Angebotsüberschuss beträgt $2$ ME. Das passt dazu, dass der festgelegte Preis über dem Gleichgewichtspreis von etwa $9{,}14$ GE/ME liegt.
