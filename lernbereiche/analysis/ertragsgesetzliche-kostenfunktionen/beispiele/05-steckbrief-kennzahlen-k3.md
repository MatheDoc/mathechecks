---
layout: null
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/beispiele/05-steckbrief-kennzahlen-k3.html
---
Gegeben: Für eine ertragsgesetzliche Kostenfunktion $K(x)$ sei bekannt:

1. Die Kosten bei 2 ME betragen 88 GE.
2. Das Betriebsminimum liegt bei 6 ME.
3. Die Fixkosten betragen 48 GE.
4. Die Grenzkosten bei 1 ME betragen 19,5 GE/ME.

Gesucht: $K(x)=ax^3+bx^2+cx+d$.

Um die gegebenen Informationen verwerten zu können, werden wir noch weitere Funktionen benötigen:

- variable Stückkosten: $k_v(x)=ax^2+bx+c$
- Ableitung der variablen Stückkosten: $k_v'(x)=2ax+b$
- Grenzkosten: $K'(x)=3ax^2+2bx+c$

Nun müssen wir Gleichungen finden, die den Vorgaben 1 - 4 entsprechen. Erwähnenswert ist die 2. Vorgabe. Da das Betriebsminimum eine Extremstelle der variablen Stückkostenfunktion $k_v(x)$ ist, gilt $k_v'(6)=0$.

Wir setzen die Vorgaben 1 - 4 ein:

1. $K(2)=88$, also $a\cdot 2^3+b\cdot 2^2+c\cdot 2+d=88$
2. $k_v'(6)=0$, also $2a\cdot 6+b=0$
3. $K(0)=48$, also $d=48$
4. $K'(1)=19{,}5$, also $3a\cdot 1^2+2b\cdot 1+c=19{,}5$

Zusammengefasst ist das ein lineares Gleichungssystem mit vier Gleichungen und vier Unbekannten:

$$
\begin{align*}
8a+4b+2c+d&=88\\
12a+b&=0\\
d&=48\\
3a+2b+c&=19{,}5
\end{align*}
$$

Es kann mit Hilfe des Gauß-Algorithmus oder des Taschenrechners eindeutig gelöst werden. Wir erhalten:

$$
a=0{,}5,\quad b=-6,\quad c=30,\quad d=48
$$

Damit ist $K(x)=0{,}5x^3-6x^2+30x+48$.