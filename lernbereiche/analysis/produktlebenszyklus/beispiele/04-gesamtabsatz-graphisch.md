---
layout: null
permalink: /lernbereiche/analysis/produktlebenszyklus/beispiele/04-gesamtabsatz-graphisch.html
---
Ein Unternehmen hat ein neues Fitnessarmband auf den Markt gebracht. Der monatliche Absatz des Armbands wird durch $a(t)=t^2\cdot e^{-0{,}25t}+3$ beschrieben ($t$ in Monaten, $a(t)$ in ME/Monat).

{% include graph.html
   funktionen='[
    {"name":"a(t)", "term":"x^2*exp(-0.25*x)+3", "beschreibung":"monatlicher Absatz"}
   ]'
   flaechen='[
    {"term":"x^2*exp(-0.25*x)+3", "von":6, "bis":12, "farbe":"rgba(50,120,220,0.3)", "name":"Gesamtabsatz im 2. Halbjahr"}
   ]'
   titel="Gesamtabsatz als Fläche unter dem Graphen"
   xachse="Zeit t in Monaten"
   yachse="Absatz in ME/Monat"
   xmin=0
   xmax=24
   ymin=0
   ymax=13
   xdtick=3
   ydtick=1
%}

- **Fläche deuten:** Die markierte Fläche unter dem Graphen von $a$ über $[6;12]$ entspricht

    $$
    \int_6^{12} a(t)\,dt,
    $$

    dem Gesamtabsatz (in ME) vom Ende des 6. bis zum Ende des 12. Monats, also im zweiten Halbjahr. Gemeint ist die Fläche zwischen dem Graphen und der $t$-Achse; Rechtecke liefern dafür nur Näherungswerte.

- **Fläche abschätzen:** Am Gitter liest man ab: Auf $[6;12]$ liegt der Graph überall zwischen $10$ und $12$ ME/Monat (am tiefsten bei $t=12$ knapp über $10$, am höchsten bei $t=8$ etwas über $11{,}5$). Die Fläche liegt also zwischen zwei Rechtecken der Breite $6$:

    $$
    6\cdot 10=60 \text{ ME} \quad<\quad \int_6^{12} a(t)\,dt \quad<\quad 6\cdot 12=72 \text{ ME}
    $$

    Ein Schätzwert ist der Mittelwert aus Unter- und Obergrenze: $\frac{60+72}{2}=66$ ME. Der genaue Wert beträgt $\int_6^{12} a(t)\,dt\approx 67{,}36$ ME.

- **Durchschnitt deuten:** Ein Rechteck der Breite $6$ mit gleicher Fläche hat die Höhe $\frac{67{,}36}{6}\approx 11{,}23$. Im zweiten Halbjahr werden also durchschnittlich ca. $11{,}2$ ME pro Monat abgesetzt.

- **Aussage prüfen:** „Im ersten Halbjahr werden mindestens $60$ ME abgesetzt.“

    Auf $[0;6]$ steigt $a$. Zwei Rechtecke der Breite $3$ mit der Höhe am rechten Rand ragen deshalb über den Graphen hinaus, ihre Fläche ist größer als der Gesamtabsatz. Am Gitter liegt $a(3)$ zwischen $7$ und $7{,}5$, $a(6)$ knapp über $11$. Mit den aufgerundeten Höhen $7{,}5$ und $11{,}5$ liegen die Rechtecke sicher über dem Graphen. Jede Höhe wird mit der Breite $3$ multipliziert:

    $$
    \int_0^6 a(t)\,dt < 3\cdot 7{,}5+3\cdot 11{,}5 = 57 \text{ ME}
    $$

    Die Aussage ist falsch.
