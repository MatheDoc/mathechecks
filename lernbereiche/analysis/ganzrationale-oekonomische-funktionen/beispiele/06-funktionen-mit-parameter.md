---
layout: null
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/beispiele/06-funktionen-mit-parameter.html
---
Ein Unternehmen ist alleiniger Anbieter eines Produkts mit der Preis-Absatz-Funktion $p(x)=-6x+84$. Die Kosten hängen von den Rohstoffpreisen ab und werden durch $K_a(x)=0{,}5x^3-6x^2+ax+48$ mit $24\le a\le 60$ beschrieben.

- Funktionen aufstellen

    Mit dem Parameter $a$ wird gerechnet wie mit einer Zahl, abgeleitet wird nach $x$:

    $$
    \begin{align*}
    E(x)&=p(x)\cdot x=-6x^2+84x\\
    G_a(x)&=E(x)-K_a(x)=-0{,}5x^3+(84-a)x-48\\
    G_a^{\prime}(x)&=-1{,}5x^2+84-a\\
    G_a^{\prime\prime}(x)&=-3x
    \end{align*}
    $$

- Übergang vom degressiven zum progressiven Kostenwachstum

    Mit $K_a^{\prime}(x)=1{,}5x^2-12x+a$, $K_a^{\prime\prime}(x)=3x-12$ und $K_a^{\prime\prime\prime}(x)=3$:

    $$
    \begin{align*}
    \text{Notwendige Bedingung: }& 3x-12=0 \Rightarrow x=4\\
    \text{Hinreichende Bedingung: }& K_a^{\prime\prime\prime}(4)=3\neq 0
    \end{align*}
    $$

    Der Übergang liegt bei 4 ME. Die Gleichung enthält $a$ nicht, die Menge bleibt also gleich, wenn $a$ größer wird.

- Parameter bei vorgegebener gewinnmaximaler Menge

    Die gewinnmaximale Menge soll 5 ME betragen. Die Menge wird für $x$ eingesetzt, gesucht ist $a$:

    $$
    \begin{align*}
    G_a^{\prime}(5)&=0\\
    -1{,}5\cdot 5^2+84-a&=0\\
    46{,}5-a&=0\\
    a&=46{,}5
    \end{align*}
    $$

    Wegen $G_a^{\prime\prime}(5)=-15<0$ liegt ein Maximum vor. Der maximale Gewinn beträgt für diesen Wert $G_{46{,}5}(5)=-0{,}5\cdot 5^3+37{,}5\cdot 5-48=77$ GE.

- Parameterbereich für Gewinn bei 6 ME

    Zuerst der Wert von $a$, für den bei 6 ME weder Gewinn noch Verlust entsteht:

    $$
    \begin{align*}
    G_a(6)&=0\\
    -0{,}5\cdot 6^3+(84-a)\cdot 6-48&=0\\
    348-6a&=0\\
    a&=58
    \end{align*}
    $$

    Der Term $348-6a$ ist positiv, solange $a$ kleiner als 58 ist. Bei 6 ME wird also nur für kleinere Werte von $a$ Gewinn erzielt.

- Einfluss des Parameters auf die gewinnmaximale Menge

    Die notwendige Bedingung wird allgemein nach $x$ aufgelöst:

    $$
    \begin{align*}
    -1{,}5x^2+84-a&=0\\
    x^2&=\frac{84-a}{1{,}5}\\
    x_{Gmax}&=\sqrt{\frac{84-a}{1{,}5}}
    \end{align*}
    $$

    Die negative Lösung liegt nicht im ökonomischen Definitionsbereich. Wird $a$ größer, wird der Term unter der Wurzel kleiner: Die gewinnmaximale Menge nimmt ab.
