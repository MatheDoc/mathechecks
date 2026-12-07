---
layout: null
permalink: /lernbereiche/analysis/marktgleichgewicht-vertiefung/beispiele/06-parameter.html
---
Auf einem Markt werden Angebot und Nachfrage durch die Funktionen

$$
\begin{align*}
p_{A,w}(x)&=w\cdot e^{0{,}1x} \quad \text{mit } w>0\\
p_N(x)&=40e^{-0{,}1x}
\end{align*}
$$

beschrieben ($x$ in ME, $p$ in GE/ME).

1. Beschreiben Sie den Einfluss steigender Werte von $w$ auf den Graphen von $p_{A,w}$ und auf die Gleichgewichtsmenge.
2. Ermitteln Sie die Gleichgewichtsmenge und den Gleichgewichtspreis in Abhängigkeit von $w$.
3. Bestimmen Sie den Wert von $w$, für den der Gleichgewichtspreis $20$ GE/ME beträgt.
4. Bestimmen Sie den Wert von $w$, ab dem es kein Marktgleichgewicht mehr gibt.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"40*exp(-0.1*x)", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A,5</sub>(x)", "term":"5*exp(0.1*x)", "beschreibung":"w = 5"},
    {"name":"p<sub>A,10</sub>(x)", "term":"10*exp(0.1*x)", "beschreibung":"w = 10"},
    {"name":"p<sub>A,20</sub>(x)", "term":"20*exp(0.1*x)", "beschreibung":"w = 20"}
   ]'
   titel="Angebotsfunktionen für verschiedene Werte von w"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=20
   ymin=0
   ymax=45
%}

**1. Einfluss von $w$**

$w$ ist ein Faktor vor $e^{0{,}1x}$. Ein größeres $w$ streckt den Graphen von $p_{A,w}$ in $y$-Richtung, er liegt also höher; $w$ ist zugleich der Mindestangebotspreis, denn $p_{A,w}(0)=w$. Der Graph der fallenden Nachfragefunktion bleibt unverändert, der Schnittpunkt rückt deshalb nach links. Die Gleichgewichtsmenge wird kleiner.

**2. Gleichgewicht in Abhängigkeit von $w$**

Im Marktgleichgewicht sind beide Preise gleich. Gelöst wird nach $x$, $w$ bleibt wie eine Zahl stehen:

$$
\begin{align*}
w\cdot e^{0{,}1x}&=40e^{-0{,}1x} \quad |\cdot e^{0{,}1x}\\
w\cdot e^{0{,}2x}&=40 \quad |:w\\
e^{0{,}2x}&=\frac{40}{w} \quad |\ln\\
0{,}2x&=\ln\left(\frac{40}{w}\right) \quad |:0{,}2\\
x_G&=5\ln\left(\frac{40}{w}\right)
\end{align*}
$$

Den Gleichgewichtspreis liefert $x_G$ eingesetzt in $p_N$:

$$
\begin{align*}
p_G&=40e^{-0{,}1\cdot 5\ln\left(\frac{40}{w}\right)}=40\cdot\left(\frac{40}{w}\right)^{-0{,}5}=40\cdot\sqrt{\frac{w}{40}}\\
p_G&=\sqrt{40w}
\end{align*}
$$

Ein CAS liefert die Terme direkt. Zur Probe passt $w=5$ zur Abbildung: $x_G=5\ln(8)\approx 10{,}40$ ME und $p_G=\sqrt{200}\approx 14{,}14$ GE/ME. Auch der Einfluss aus Teil 1 ist ablesbar: Je größer $w$, desto kleiner $\frac{40}{w}$ und damit $x_G$.

**3. Vorgegebener Gleichgewichtspreis**

Mit dem Term aus Teil 2:

$$
\begin{align*}
\sqrt{40w}&=20 \quad |\,(\ )^2\\
40w&=400 \quad |:40\\
w&=10
\end{align*}
$$

Für $w=10$ beträgt der Gleichgewichtspreis $20$ GE/ME.

**4. Grenze für ein Marktgleichgewicht**

Die Graphen schneiden sich nur, solange der Höchstpreis über dem Mindestangebotspreis liegt. An der Grenze sind beide gleich:

$$
\begin{align*}
p_{A,w}(0)&=p_N(0)\\
w&=40
\end{align*}
$$

Für $w\geq 40$ liegt der Graph von $p_{A,w}$ nirgends unter dem von $p_N$. Das passt zu Teil 2: $x_G=5\ln\left(\frac{40}{w}\right)$ ist nur für $w<40$ positiv. Ab $w=40$ gibt es kein Marktgleichgewicht mehr.
