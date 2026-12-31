---
layout: null
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/beispiele/05-gewinnanalyse.html
---
Ein Unternehmen ist alleiniger Anbieter eines patentierten Produkts. Es gilt $K(x)=0{,}5x^3-6x^2+30x+48$ ($x$ in ME, $K(x)$ in GE). Der Höchstpreis beträgt 108 GE/ME, mit jeder zusätzlich abgesetzten ME sinkt der erzielbare Preis um 8 GE/ME.

- Funktionen aufstellen

    Aus Höchstpreis und Preisrückgang ergibt sich die Preis-Absatz-Funktion, daraus Erlös und Gewinn:

    $$
    \begin{align*}
    p(x)&=-8x+108\\
    E(x)&=p(x)\cdot x=-8x^2+108x\\
    G(x)&=E(x)-K(x)=-0{,}5x^3-2x^2+78x-48
    \end{align*}
    $$

- Cournotscher Punkt

    Zuerst die gewinnmaximale Menge mit $G^{\prime}(x)=-1{,}5x^2-4x+78$ und $G^{\prime\prime}(x)=-3x-4$:

    $$
    \begin{align*}
    \text{Notwendige Bedingung: }& -1{,}5x^2-4x+78=0 \Rightarrow x_1\approx-8{,}67,\ x_2=6\\
    \text{Hinreichende Bedingung: }& G^{\prime\prime}(6)=-22<0 \text{ (Maximum)}
    \end{align*}
    $$

    Der zugehörige Preis ist $p(6)=-8\cdot6+108=60$. Der Cournotsche Punkt ist $C(6\mid 60)$: Das Unternehmen verdient am meisten, wenn es 6 ME zu je 60 GE/ME anbietet. Der maximale Gewinn beträgt 240 GE:

    $$
    G(6)=-0{,}5\cdot6^3-2\cdot6^2+78\cdot6-48=240
    $$

- Mengenbereich mit einem Gewinn von mindestens 200 GE

    $$
    \begin{align*}
    G(x)&=200\\
    -0{,}5x^3-2x^2+78x-48&=200\\
    -0{,}5x^3-2x^2+78x-248&=0
    \end{align*}
    $$

    Die Lösungen sind $x_1\approx-15{,}83$, $x_2=4$ und $x_3\approx7{,}83$. $x_1$ liegt nicht im ökonomischen Definitionsbereich. Zwischen den beiden anderen Lösungen liegt der Hochpunkt von $G$, dort ist der Gewinn größer als 200 GE. Bei Absatzmengen zwischen 4 ME und 7,83 ME beträgt der Gewinn mindestens 200 GE.

- Patent läuft aus

    Nach Ablauf des Patents bieten weitere Unternehmen das Produkt an, der Marktpreis liegt dann bei 32 GE/ME. Für den Gewinn $G_P$ zu diesem festen Preis gilt:

    $$
    \begin{align*}
    G_P(x)&=32x-K(x)\\
    &=-0{,}5x^3+6x^2+2x-48\\
    G_P^{\prime}(x)&=-1{,}5x^2+12x+2\\
    G_P^{\prime\prime}(x)&=-3x+12
    \end{align*}
    $$

    Daraus folgen die gewinnmaximale Menge und der maximale Gewinn:

    $$
    \begin{align*}
    -1{,}5x^2+12x+2=0 &\Rightarrow x_1\approx-0{,}16,\ x_2\approx8{,}16\\
    G_P^{\prime\prime}(8{,}16)\approx-12{,}48&<0 \text{ (Maximum)}\\
    G_P(8{,}16)&\approx96{,}16
    \end{align*}
    $$

    Die gewinnmaximale Menge steigt auf 8,16 ME, der maximale Gewinn sinkt um $240-96{,}16=143{,}84$ GE.
