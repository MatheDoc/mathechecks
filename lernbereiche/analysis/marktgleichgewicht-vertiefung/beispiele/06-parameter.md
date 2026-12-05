---
layout: null
permalink: /lernbereiche/analysis/marktgleichgewicht-vertiefung/beispiele/06-parameter.html
---
Auf einem Markt werden Angebot und Nachfrage durch die Funktionen

$$
\begin{align*}
p_{A,w}(x)&=w\cdot e^{0{,}08x} \quad \text{mit } w>0\\
p_N(x)&=-0{,}05x^2-x+60
\end{align*}
$$

beschrieben ($x$ in ME, $p$ in GE/ME).

1. Beschreiben Sie den Einfluss steigender Werte von $w$ auf den Graphen von $p_{A,w}$ und auf die Gleichgewichtsmenge.
2. Bestimmen Sie den Wert von $w$, für den bei einem Preis von $12$ GE/ME genau $10$ ME angeboten werden.
3. Bestimmen Sie den Wert von $w$, für den die Gleichgewichtsmenge $15$ ME beträgt.
4. Berechnen Sie für $w=5$ die Konsumentenrente.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-0.05*x^2-x+60", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A,3</sub>(x)", "term":"3*exp(0.08*x)", "beschreibung":"w = 3"},
    {"name":"p<sub>A,5</sub>(x)", "term":"5*exp(0.08*x)", "beschreibung":"w = 5"},
    {"name":"p<sub>A,8</sub>(x)", "term":"8*exp(0.08*x)", "beschreibung":"w = 8"}
   ]'
   titel="Angebotsfunktionen für verschiedene Werte von w"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=27
   ymin=0
   ymax=65
%}

**1. Einfluss von $w$**

$w$ ist ein Faktor vor $e^{0{,}08x}$. Ein größeres $w$ streckt den Graphen von $p_{A,w}$ in $y$-Richtung, er liegt also höher; $w$ ist zugleich der Mindestangebotspreis, denn $p_{A,w}(0)=w$. Der Graph der fallenden Nachfragefunktion bleibt unverändert, der Schnittpunkt rückt deshalb nach links. Die Gleichgewichtsmenge wird kleiner.

**2. Angebotene Menge bei vorgegebenem Preis**

Die Menge $10$ ME wird für $x$ eingesetzt, gesucht ist $w$:

$$
\begin{align*}
p_{A,w}(10)&=12\\
w\cdot e^{0{,}8}&=12 \quad |:e^{0{,}8}\\
w&\approx 5{,}39
\end{align*}
$$

Für $w\approx 5{,}39$ werden bei einem Preis von $12$ GE/ME genau $10$ ME angeboten.

**3. Vorgegebene Gleichgewichtsmenge**

Im Marktgleichgewicht bei $x=15$ sind beide Preise gleich:

$$
\begin{align*}
p_{A,w}(15)&=p_N(15)\\
w\cdot e^{1{,}2}&=-0{,}05\cdot 15^2-15+60=33{,}75 \quad |:e^{1{,}2}\\
w&\approx 10{,}17
\end{align*}
$$

Für $w\approx 10{,}17$ beträgt die Gleichgewichtsmenge $15$ ME.

**4. Konsumentenrente für $w=5$**

Zuerst das Marktgleichgewicht:

$$
\begin{align*}
5e^{0{,}08x}&=-0{,}05x^2-x+60 \quad |\text{ CAS}\\
x_G&\approx 19{,}02\\
p_G&=p_N(19{,}02)\approx 22{,}90
\end{align*}
$$

Dann die Konsumentenrente:

$$
\begin{align*}
KR&=\int_0^{x_G}p_N(x)\,dx-x_G\cdot p_G\\
  &\approx 845{,}61-435{,}44\\
  &=410{,}17
\end{align*}
$$

Die Integrale und Produkte sind mit den ungerundeten Werten von $x_G$ und $p_G$ berechnet. Die Konsumentenrente beträgt für $w=5$ etwa $410{,}17$ GE.

---

Auf einem anderen Markt gilt in Abhängigkeit vom Parameter $a>0$ ($x$ in ME, $p$ in GE/ME):

$$
\begin{align*}
p_N(x)&=-2ax+6a^2\\
p_A(x)&=x^2+ax+2a^2
\end{align*}
$$

5. Bestätigen Sie, dass $S(a\mid 4a^2)$ der Schnittpunkt der Graphen von $p_N$ und $p_A$ ist, und ermitteln Sie die Konsumentenrente in Abhängigkeit von $a$.

**5. Konsumentenrente in Abhängigkeit von $a$**

Schnittpunkt bestätigen, indem $x=a$ in beide Funktionen eingesetzt wird:

$$
\begin{align*}
p_N(a)&=-2a\cdot a+6a^2=4a^2\\
p_A(a)&=a^2+a\cdot a+2a^2=4a^2
\end{align*}
$$

Beide Funktionen haben bei $x=a$ den Wert $4a^2$, also ist $S(a\mid 4a^2)$ der Schnittpunkt: $x_G=a$ und $p_G=4a^2$.

Konsumentenrente mit der Stammfunktion $F(x)=-ax^2+6a^2x$ von $p_N$, in der $a$ wie eine Zahl behandelt wird:

$$
\begin{align*}
KR&=\int_0^{a}p_N(x)\,dx-x_G\cdot p_G\\
  &=\left[-ax^2+6a^2x\right]_0^{a}-a\cdot 4a^2\\
  &=-a^3+6a^3-4a^3\\
  &=a^3
\end{align*}
$$

Die Konsumentenrente beträgt $a^3$ GE.
