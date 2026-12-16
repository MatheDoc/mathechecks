---
layout: null
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/fehlerloesungen/05-steckbrief-kennzahlen-k3.html
fehlvorstellung: "Das Betriebsminimum wird als Extremstelle der Gesamtkosten statt der variablen Stückkosten angesetzt, also $K'(x_0)=0$ statt $k_v'(x_0)=0$."
---
## Aufgabe

Für eine ertragsgesetzliche Kostenfunktion $K(x)=ax^3+bx^2+cx+d$ ($x$ in ME, $K(x)$ in GE) ist bekannt:

- Die Fixkosten betragen 50 GE.
- Das Betriebsminimum liegt bei 6 ME.
- Die Kosten für 8 ME betragen 106 GE.
- Die Grenzkosten bei 2 ME betragen 6 GE/ME.

Bestimme die Kostenfunktion.

## Fehlerhafte Lösung

Benötigt werden die Grenzkosten $K'(x)=3ax^2+2bx+c$.

$$
\begin{alignat*}{5}
&K(0)=50 \;&\Rightarrow\;&\; a\cdot 0^3+b\cdot 0^2+c\cdot 0+d=50 \;&\Rightarrow\;&\; 0a+0b+0c+1d=50\\
&K'(6)=0 \;&\Rightarrow\;&\; 3a\cdot 6^2+2b\cdot 6+c=0 \;&\Rightarrow\;&\; 108a+12b+1c+0d=0\\
&K(8)=106 \;&\Rightarrow\;&\; a\cdot 8^3+b\cdot 8^2+c\cdot 8+d=106 \;&\Rightarrow\;&\; 512a+64b+8c+1d=106\\
&K'(2)=6 \;&\Rightarrow\;&\; 3a\cdot 2^2+2b\cdot 2+c=6 \;&\Rightarrow\;&\; 12a+4b+1c+0d=6
\end{alignat*}
$$

Der Taschenrechner liefert $a=1$, $b=-12{,}75$, $c=45$, $d=50$. Die Kostenfunktion lautet $K(x)=x^3-12{,}75x^2+45x+50$.

## Auflösung

**Fehler:** Die Bedingung $K'(6)=0$ in der zweiten Zeile. Das Betriebsminimum ist die Tiefpunktstelle der variablen Stückkosten $k_v$, nicht eine Extremstelle der Gesamtkosten $K$. $K'(6)=0$ hieße, dass die Grenzkosten bei 6 ME null sind und der Graph von $K$ dort waagerecht verläuft.

**Richtig:** Mit $k_v(x)=ax^2+bx+c$ und $k_v'(x)=2ax+b$ lautet die Bedingung

$$
k_v'(6)=0 \;\Rightarrow\; 2a\cdot 6+b=0 \;\Rightarrow\; 12a+1b+0c+0d=0
$$

Mit den drei übrigen Gleichungen ergibt sich $a=0{,}25$, $b=-3$, $c=15$, $d=50$, also $K(x)=0{,}25x^3-3x^2+15x+50$.

**Probe:** Die fehlerhafte Funktion hat $K'(x)=3x^2-25{,}5x+45$ mit den Nullstellen $2{,}5$ und $6$. Zwischen 2,5 ME und 6 ME fallen die Kosten, z. B. ist $K(4)=90$, aber $K(6)=77$. Mehr Produktion würde weniger kosten; die Funktion ist nicht ertragsgesetzlich. Außerdem liegt der Tiefpunkt ihrer variablen Stückkosten $k_v(x)=x^2-12{,}75x+45$ bei $6{,}375$ ME, nicht bei 6 ME.
