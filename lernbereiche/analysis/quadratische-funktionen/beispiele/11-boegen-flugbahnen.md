---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/beispiele/11-boegen-flugbahnen.html
---

Das Tor einer Lagerhalle hat die Form eines Parabelbogens. Es ist am Boden 10 m breit und in der Mitte 5 m hoch. Im Koordinatensystem entspricht eine Einheit einem Meter, der Ursprung liegt am linken Rand des Tors auf dem Boden.

**a)** Bestimme die Gleichung der Funktion $f$, die das Tor beschreibt, in Normalform.

- Punkte im Koordinatensystem

    Fußpunkte $(0 \mid 0)$ und $(10 \mid 0)$, höchster Punkt in der Mitte: $S(5 \mid 5)$.

- Ansatz über die Nullstellen

    $$f(x)=a\cdot x\cdot(x-10)$$

- $a$ über den Scheitelpunkt

    $$\begin{align*}
    a\cdot 5\cdot(5-10) &= 5 \\
    -25a &= 5 \\
    a &= -0{,}2
    \end{align*}$$

    $$f(x)=-0{,}2x(x-10)=-0{,}2x^2+2x$$

**b)** Berechne die Höhe des Tors 2 m vom linken Rand entfernt.

$$f(2)=-0{,}2\cdot 4+4=3{,}2$$

Das Tor ist dort 3,2 m hoch.

**c)** Bestimme, wie breit das Tor in 3,2 m Höhe ist.

$$\begin{align*}
-0{,}2x^2+2x &= 3{,}2 \\
x^2-10x+16 &= 0 \\
x_{1,2} &= 5\pm\sqrt{25-16}=5\pm 3
\end{align*}$$

Die Stellen sind $2$ und $8$. In 3,2 m Höhe ist das Tor $8-2=6$ m breit.

**d)** Ein Lkw ist 2,5 m breit und 4,5 m hoch. Passt er genau in der Mitte durch das Tor?

Der Lkw reicht von $5-1{,}25=3{,}75$ bis $6{,}25$. Am Rand des Lkws ist das Tor

$$f(3{,}75)=-0{,}2\cdot 14{,}0625+7{,}5=4{,}6875\approx 4{,}69$$

Meter hoch. Wegen $4{,}69>4{,}5$ passt der Lkw durch.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"-0.2*x^2+2*x"}]'
   punkte='[{"x":5,"y":5,"text":"S(5 | 5)"},{"x":2,"y":3.2,"text":"(2 | 3,2)"},{"x":8,"y":3.2,"text":"(8 | 3,2)"}]'
   xachse="x in m" yachse="Höhe in m"
   xmin=-1 xmax=11 ymin=0 ymax=6
%}
