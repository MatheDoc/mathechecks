---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/beispiele/09-scheitelpunktform-faktorisierte-form.html
---

Gegeben ist $f(x)=2x^2-8x+6$. Bestimme den Scheitelpunkt und gib $f$ in Scheitelpunktform an. Bestimme die Nullstellen und gib $f$ in faktorisierter Form an.

- $a$ aus den Gliedern mit $x$ ausklammern

    $$f(x)=2(x^2-4x)+6$$

- Quadratisch ergänzen

    Zu $x^2-4x$ gehört $(x-2)^2=x^2-4x+4$. Die $4$ wird ergänzt und wieder abgezogen:

    $$\begin{align*}
    f(x) &= 2(x^2-4x+4-4)+6 \\
    &= 2(x-2)^2-8+6 \\
    &= 2(x-2)^2-2
    \end{align*}$$

    Beim Herausziehen der $-4$ aus der Klammer wird sie mit $a=2$ multipliziert.

- Scheitelpunkt

    $$S(2 \mid -2)$$

    Kontrolle mit der Abkürzung: $d=-\frac{-8}{2\cdot 2}=2$ und $f(2)=8-16+6=-2$ $\checkmark$

- Nullstellen aus der Normalform

    $2x^2-8x+6=0$ durch $2$ teilen: $x^2-4x+3=0$. Die pq-Formel mit $p=-4$ und $q=3$ ergibt

    $$x_{1,2}=2\pm\sqrt{4-3}=2\pm 1$$

    also $x_1=1$ und $x_2=3$.

- Faktorisierte Form

    Die Nullstellen zusammen mit $a=2$ in $f(x)=a(x-x_1)(x-x_2)$ einsetzen:

    $$f(x)=2(x-1)(x-3)$$

    Die Scheitelstelle $2$ liegt genau in der Mitte zwischen $1$ und $3$.
