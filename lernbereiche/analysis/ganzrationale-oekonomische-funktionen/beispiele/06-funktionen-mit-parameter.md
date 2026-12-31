---
layout: null
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/beispiele/06-funktionen-mit-parameter.html
---
Ein Unternehmen ist alleiniger Anbieter eines Produkts mit der Preis-Absatz-Funktion $p(x)=-8x+108$. Die Kosten hängen von den Rohstoffpreisen ab und werden durch $K_a(x)=0{,}5x^3-6x^2+ax+48$ mit $24\le a\le 72$ beschrieben ($x$ in ME, $p(x)$ in GE/ME, $K_a(x)$ in GE).

- Funktionen aufstellen

    Mit dem Parameter $a$ wird gerechnet wie mit einer Zahl, abgeleitet wird nach $x$:

    $$
    \begin{align*}
    E(x)&=p(x)\cdot x=-8x^2+108x\\
    G_a(x)&=E(x)-K_a(x)=-0{,}5x^3-2x^2+(108-a)x-48\\
    G_a^{\prime}(x)&=-1{,}5x^2-4x+108-a\\
    G_a^{\prime\prime}(x)&=-3x-4
    \end{align*}
    $$

- Übergang vom degressiven zum progressiven Kostenwachstum

    Mit $K_a^{\prime}(x)=1{,}5x^2-12x+a$, $K_a^{\prime\prime}(x)=3x-12$ und $K_a^{\prime\prime\prime}(x)=3$:

    Notwendige Bedingung: $3x-12=0 \Rightarrow x=4$

    Hinreichende Bedingung: $K_a^{\prime\prime\prime}(4)=3\neq 0$

    Der Übergang liegt bei 4 ME. Die Gleichung enthält $a$ nicht, die Menge bleibt also gleich, wenn $a$ größer wird.

- Parameter bei vorgegebener gewinnmaximaler Menge

    Die gewinnmaximale Menge soll 5 ME betragen. Die Menge wird für $x$ eingesetzt, gesucht ist $a$:

    $$
    \begin{align*}
    G_a^{\prime}(5)&=0\\
    -1{,}5\cdot 5^2-4\cdot 5+108-a&=0\\
    50{,}5-a&=0\\
    a&=50{,}5
    \end{align*}
    $$

    Wegen $G_a^{\prime\prime}(5)=-19<0$ liegt ein Maximum vor. Der maximale Gewinn beträgt für diesen Wert 127 GE:

    $$
    G_{50{,}5}(5)=-0{,}5\cdot 5^3-2\cdot 5^2+57{,}5\cdot 5-48=127
    $$

- Parameterbereich für Gewinn bei 6 ME

    Zuerst der Wert von $a$, für den bei 6 ME weder Gewinn noch Verlust entsteht:

    $$
    \begin{align*}
    G_a(6)&=0\\
    -0{,}5\cdot 6^3-2\cdot 6^2+(108-a)\cdot 6-48&=0\\
    420-6a&=0\\
    a&=70
    \end{align*}
    $$

    Der Term $420-6a$ ist positiv, solange $a$ kleiner als 70 ist. Bei 6 ME wird also nur für kleinere Werte von $a$ Gewinn erzielt.

- Einfluss des Parameters auf die gewinnmaximale Menge

    Die notwendige Bedingung wird allgemein nach $x$ aufgelöst:

    $$
    \begin{align*}
    -1{,}5x^2-4x+108-a&=0 \quad |\cdot(-2)\\
    3x^2+8x+2a-216&=0\\
    x_{1,2}&=\frac{-8\pm\sqrt{8^2-4\cdot 3\cdot(2a-216)}}{2\cdot 3}=\frac{-8\pm\sqrt{2\,656-24a}}{6}\\
    x_{Gmax}&=\frac{-4+\sqrt{664-6a}}{3}
    \end{align*}
    $$

    Die negative Lösung liegt nicht im ökonomischen Definitionsbereich. Wird $a$ größer, wird der Term unter der Wurzel kleiner: Die gewinnmaximale Menge nimmt ab.
