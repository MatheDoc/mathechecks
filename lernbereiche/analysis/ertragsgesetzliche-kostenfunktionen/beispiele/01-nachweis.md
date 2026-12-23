---
layout: null
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/beispiele/01-nachweis.html
---
Welche Funktionen haben einen ertragsgesetzlichen Verlauf?

- $K_1(x)=3x^2+4x+2$

    $K_1(x)$ ist keine Funktion dritten Grades, also nicht ertragsgesetzlich.

- $K_2(x)=0{,}5x^3-6x^2+30x-50$

    $K_2(x)$ besitzt den negativen $y$-Achsenabschnitt $-50$ und ist nicht ertragsgesetzlich.

- $K_3(x)=0{,}5x^3-6x^2+15x+48$

    Um zu prüfen, ob $K_3(x)=0{,}5x^3-6x^2+15x+48$ monoton wachsend ist, können wir versuchen, Extremstellen zu bestimmen. **Wenn es Extremstellen gibt, dann ist die Funktion nicht monoton wachsend.** Wir berechnen $K_3'(x)=1{,}5x^2-12x+15$. Die notwendige Bedingung für Extrema lautet:

    $$
    \begin{align*}
    1{,}5x^2-12x+15&=0\quad |:(1{,}5)\\
    x^2-8x+10&=0\quad |\text{ pq-Formel}\\
    x_{1,2}&=-\frac{-8}{2}\pm\sqrt{\left(\frac{-8}{2}\right)^2-10}\\
    x_{1,2}&=4\pm\sqrt{6}
    \end{align*}
    $$

    Da der Term unter der Wurzel positiv ist, existieren die einfachen Nullstellen $x_1$ und $x_2$. Es liegen also Extrema vor, $K_3(x)$ ist nicht ertragsgesetzlich.

    (Wären beide Extremstellen negativ, so könnte durchaus im ökonomischen Definitionsbereich ein monotones Wachstum vorliegen. Da die Wendestelle aber positiv sein muss und in der Mitte zwischen den Extremstellen liegt, ist zumindest die größere Extremstelle positiv.)

- $K_4(x)=0{,}5x^3+1{,}5x^2+7{,}5x+90$

    Wir bestimmen die Wendestelle von $K_4(x)$. Wir haben $K_4^{\prime\prime}(x)=3x+3$ und $K_4^{\prime\prime\prime}(x)=3$. Die notwendige Bedingung lautet:

    $$
    \begin{align*}
    3x+3&=0\\
    x&=-1
    \end{align*}
    $$

    Die hinreichende Bedingung:

    $$
    K_4^{\prime\prime\prime}(-1)=3>0
    $$

    Die Steigung ist dort minimal. Die Wendestelle ist also negativ, $K_4(x)$ ist nicht ertragsgesetzlich.

- $K_5(x)=0{,}5x^3-6x^2+30x+48$

    - Die Funktion ist ganzrational dritten Grades.
    - Der $y$-Achsenabschnitt ist positiv.
    - Wir versuchen die Extremstellen zu berechnen: Es ist $K_5'(x)=1{,}5x^2-12x+30$. Die notwendige Bedingung lautet

        $$
        \begin{align*}
        1{,}5x^2-12x+30&=0\quad |:(1{,}5)\\
        x^2-8x+20&=0\quad |\text{ pq-Formel}\\
        x_{1,2}&=-\frac{-8}{2}\pm\sqrt{\left(\frac{-8}{2}\right)^2-20}\\
        x_{1,2}&=4\pm\sqrt{-4}
        \end{align*}
        $$

        Da der Term unter der Wurzel negativ ist, existieren keine Extremstellen. Die Funktion $K_5(x)$ ist also monoton, und zwar monoton wachsend, weil z. B. der Leitkoeffizient $0{,}5>0$ ist.

    - Wir berechnen die Wendestelle: Es ist $K_5^{\prime\prime}(x)=3x-12$. Die notwendige Bedingung lautet:

        $$
        \begin{align*}
        3x-12&=0\\
        x&=4
        \end{align*}
        $$

        Die hinreichende Bedingung:

        $$
        K_5^{\prime\prime\prime}(4)=3>0
        $$

        Die Steigung ist dort minimal. Die Wendestelle $x_w$ ist also positiv.

    Damit sind alle Kriterien erfüllt, $K_5(x)$ ist ertragsgesetzlich.
