---
layout: null
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/beispiele/06-kennzahlen-parameter.html
---
Die Kosten eines Unternehmens werden durch die ertragsgesetzliche Kostenfunktion $K_a(x)=x^3-ax^2+75x+128$ mit $0<a\le 15$ beschrieben ($x$ in ME, Kosten in GE). Der Parameter $a$ beschreibt die Produktionsbedingungen.

- Funktionen aufstellen

    Mit dem Parameter $a$ wird gerechnet wie mit einer Zahl, abgeleitet wird nach $x$. Die Fixkosten betragen 128 GE, die variablen Kosten sind $K_{v,a}(x)=x^3-ax^2+75x$.

    $$
    \begin{align*}
    k_{v,a}(x)&=x^2-ax+75\\
    k_{v,a}^{\prime}(x)&=2x-a\\
    k_a(x)&=x^2-ax+75+\frac{128}{x}\\
    k_a^{\prime}(x)&=2x-a-\frac{128}{x^2}
    \end{align*}
    $$

- Betriebsminimum und kurzfristige Preisuntergrenze in Abhängigkeit von $a$

    $$
    \begin{align*}
    k_{v,a}^{\prime}(x)&=0\\
    2x-a&=0\\
    x_{BM}&=\frac{a}{2}
    \end{align*}
    $$

    Wegen $k_{v,a}^{\prime\prime}(x)=2>0$ liegt ein Minimum vor. Die kurzfristige Preisuntergrenze ist der Wert von $k_{v,a}$ an dieser Stelle:

    $$
    \begin{align*}
    KPU&=k_{v,a}\!\left(\frac{a}{2}\right)\\
    &=\frac{a^2}{4}-\frac{a^2}{2}+75\\
    &=75-\frac{a^2}{4}
    \end{align*}
    $$

    Wird $a$ größer, liegt das Betriebsminimum bei einer größeren Menge, und die kurzfristige Preisuntergrenze sinkt.

- Parameter bei vorgegebenem Betriebsminimum

    Das Betriebsminimum soll bei 6 ME liegen:

    $$
    \begin{align*}
    \frac{a}{2}&=6\\
    a&=12
    \end{align*}
    $$

- Parameterbereich: kurzfristige Preisuntergrenze unter einem Konkurrenzpreis

    Ein Konkurrent bietet das Produkt für 50 GE/ME an. Gesucht sind die Werte von $a$, für die die kurzfristige Preisuntergrenze darunter liegt.

    $$
    \begin{align*}
    75-\frac{a^2}{4}&<50 \quad |-75\\
    -\frac{a^2}{4}&<-25 \quad |\cdot(-4)\\
    a^2&>100
    \end{align*}
    $$

    Wegen $a>0$ folgt $a>10$. Zusammen mit dem Definitionsbereich: Für $10<a\le 15$ liegt die kurzfristige Preisuntergrenze unter dem Konkurrenzpreis. Test mit $a=12$: $KPU=75-36=39<50$.

- Parameter bei vorgegebenem Betriebsoptimum

    Das Betriebsoptimum soll bei 8 ME liegen. Die Menge wird für $x$ eingesetzt, gesucht ist $a$:

    $$
    \begin{align*}
    k_a^{\prime}(8)&=0\\
    2\cdot 8-a-\frac{128}{8^2}&=0\\
    14-a&=0\\
    a&=14
    \end{align*}
    $$

    Wegen $k_{14}^{\prime\prime}(8)=2+\frac{256}{8^3}=2{,}5>0$ liegt ein Minimum vor. Die langfristige Preisuntergrenze beträgt dann $k_{14}(8)=64-112+75+16=43$ GE/ME.
