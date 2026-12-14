---
layout: arbeitsblatt
title: "Kennzahlen mit Integralen berechnen"
check_id: analysis__produktlebenszyklus__05
gebiet: analysis
lernbereich: produktlebenszyklus
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/produktlebenszyklus/arbeitsblatt/05-integrale-gemischt.html
---

<div class="ab-szenario" markdown="1">
**Szenario: Spielkonsole.** Ein Hersteller bringt eine neue Spielkonsole auf den Markt. Ihr monatlicher Absatz wird beschrieben durch

$$
a(t)=(t^2+t-4)e^{-0{,}25t}+4
$$

Dabei ist $t$ die Zeit in Monaten seit der Markteinführung und $a(t)$ der Absatz in Mengeneinheiten pro Monat (ME/Monat); 1 ME entspricht 1 000 Konsolen. Langfristig pendelt sich der monatliche Absatz bei ca. 4 ME/Monat ein.

{% include graph.html
   funktionen='[
    {"name":"a(t)", "term":"(x^2+x-4)*exp(-0.25*x)+4", "beschreibung":"monatlicher Absatz der Spielkonsole", "color":"#1f77b4", "beschriftung_x":20, "beschriftung_seite":"oben"},
    {"name":"y = 4", "term":"4+0*x", "beschreibung":"langfristiger Absatz", "dash":"dash", "color":"#888888", "beschriftung_x":22, "beschriftung_seite":"unten"}
   ]'
   flaechen='[
    {"term":"(x^2+x-4)*exp(-0.25*x)+4", "von":0, "bis":6, "farbe":"rgba(31,119,180,0.25)", "name":"markierte Fläche"}
   ]'
   xachse="Zeit t in Monaten"
   yachse="Absatz in ME/Monat"
   xmin=0
   xmax=24
   ymin=0
   ymax=16
   xdtick=2
   ydtick=2
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Bei der Markteinführung werden noch keine Konsolen verkauft. (Berechne dazu $a(0)$.)</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Etwa 8 Monate nach der Markteinführung werden pro Monat die meisten Konsolen verkauft.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Nach dem 8. Monat nimmt die Anzahl der insgesamt verkauften Konsolen ab.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$a(6)\approx 12{,}48$ bedeutet: Im ersten Halbjahr werden insgesamt ca. 12 480 Konsolen verkauft.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die markierte Fläche steht für die Anzahl der Konsolen, die im ersten Halbjahr insgesamt verkauft werden.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $a(0)=(0-4)\cdot e^0+4=0$.
2. Richtig: Der Graph hat bei $t=8$ seinen Hochpunkt; dort ist der monatliche Absatz am größten.
3. Falsch: Der monatliche Absatz sinkt, bleibt aber positiv (nach dem Hochpunkt stets über 4 ME/Monat). Es kommen also weiter Konsolen hinzu, nur langsamer.
4. Falsch: $a(6)$ ist der Absatz *pro Monat* nach 6 Monaten: Zu diesem Zeitpunkt werden ca. 12 480 Konsolen pro Monat verkauft.
5. Richtig: Die Fläche unter dem Graphen von $t=0$ bis $t=6$ ist der Gesamtabsatz im ersten Halbjahr.
</div>
</section>

<div class="ab-info" markdown="1">
Der Funktionswert $a(t)$ ist eine **Rate**: Er gibt den **monatlichen Absatz** zum Zeitpunkt $t$ in ME/Monat an. Den **Gesamtabsatz** in einem Zeitraum liefert die Fläche zwischen dem Graphen und der $t$-Achse, also das Integral: Breite in Monaten mal Höhe in ME/Monat ergibt ME. Mit dem Rechner wird das Integral bestimmt, z. B. $\int_0^3 a(t)\,dt\approx 11{,}52$: In den ersten drei Monaten werden insgesamt ca. 11 520 Konsolen verkauft.

Der **durchschnittliche monatliche Absatz** ist die Höhe des Rechtecks, das über demselben Zeitraum dieselbe Fläche hat: der Gesamtabsatz geteilt durch die Länge des Zeitraums.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Monatlicher Absatz** nach $t_0$ Monaten in ME/Monat: Funktionswert $a(t_0)$.
- **Gesamtabsatz** von $t_1$ bis $t_2$ in ME: $\int_{t_1}^{t_2} a(t)\,dt$.
- **Durchschnittlicher monatlicher Absatz** von $t_1$ bis $t_2$ in ME/Monat: $\frac{1}{t_2-t_1}\int_{t_1}^{t_2} a(t)\,dt$.
- **Zeitpunkt**, zu dem der Gesamtabsatz $X$ erreicht ist: $\int_0^{z} a(t)\,dt=X$ mit dem Rechner nach $z$ lösen.
- **Grenzen** aus dem Text: Die Markteinführung ist $t=0$, das Ende des 3. Monats $t=3$. Der gesamte Lebenszyklus reicht bis zum angegebenen Ende oder bis zum Marktaustritt (Nullstelle von $a$); danach kommt kein Absatz mehr hinzu.
- Für den **jährlichen Umsatz** $u(t)$ in GE/Jahr gilt dasselbe: Gesamtumsatz in GE, durchschnittlicher jährlicher Umsatz in GE/Jahr.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Der monatliche Absatz einer Spielkonsole wird beschrieben durch $a(t)=(t^2+t-4)e^{-0{,}25t}+4$ ($t$ in Monaten seit der Markteinführung, $a(t)$ in ME/Monat, 1 ME entspricht 1 000 Konsolen). Der Hersteller stellt sich die folgenden Fragen. Gib jeweils den Ansatz und die Einheit des Ergebnisses an. Rechnen musst du nicht.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:60%">Frage</th><th>Ansatz und Einheit</th></tr></thead>
<tbody>
<tr><td>Wie viele Konsolen werden ein Jahr nach der Markteinführung pro Monat verkauft?</td><td></td></tr>
<tr><td>Wie viele Konsolen werden im zweiten Jahr insgesamt verkauft?</td><td></td></tr>
<tr><td>Wie viele Konsolen werden vom Ende des 3. bis zum Ende des 8. Monats durchschnittlich pro Monat verkauft?</td><td></td></tr>
<tr><td>Die Konsole wird nach drei Jahren durch ein Nachfolgemodell ersetzt und vom Markt genommen. Wie viele Konsolen werden insgesamt verkauft?</td><td></td></tr>
<tr><td>Nach wie vielen Monaten sind insgesamt 150 000 Konsolen verkauft?</td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Frage | Ansatz und Einheit |
|---|---|
| pro Monat ein Jahr nach der Markteinführung | $a(12)$ in ME/Monat |
| insgesamt im zweiten Jahr | $\int_{12}^{24} a(t)\,dt$ in ME |
| durchschnittlich pro Monat vom Ende des 3. bis zum Ende des 8. Monats | $\frac{1}{5}\int_3^8 a(t)\,dt$ in ME/Monat |
| insgesamt in drei Jahren | $\int_0^{36} a(t)\,dt$ in ME |
| Zeitpunkt für 150 000 Konsolen | $\int_0^{z} a(t)\,dt=150$, $z$ in Monaten (150 000 Konsolen sind 150 ME) |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Der monatliche Absatz einer Spielkonsole wird beschrieben durch $a(t)=(t^2+t-4)e^{-0{,}25t}+4$ ($t$ in Monaten seit der Markteinführung, $a(t)$ in ME/Monat, 1 ME entspricht 1 000 Konsolen).

Vervollständige die Rechnungen. Integrale und Gleichungen löst du mit dem Rechner. Runde auf zwei Nachkommastellen.

a) Gesamtabsatz im ersten Jahr:

$$
t_2=\luecke[15mm],\qquad \int_0^{t_2} a(t)\,dt\approx\luecke[25mm]\text{ ME}
$$

b) Durchschnittlicher monatlicher Absatz im ersten Jahr (nutze das Ergebnis aus a):

$$
\luecke[25mm]\,:\,\luecke[15mm]\approx\luecke[20mm]\text{ ME/Monat}
$$

c) Zeitpunkt, zu dem seit der Markteinführung insgesamt 100 000 Konsolen verkauft sind:

$$
\luecke[40mm]=\luecke[15mm]\quad\Rightarrow\quad z\approx\luecke[20mm]
$$

d) Deute $\int_6^{12} a(t)\,dt\approx 76{,}33$ im Sachzusammenhang.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $t_2=12$: $\int_0^{12} a(t)\,dt\approx 119{,}44$ ME

b) $119{,}44:12\approx 9{,}95$ ME/Monat

c) $\int_0^{z} a(t)\,dt=100 \Rightarrow z\approx 10{,}39$: Nach ca. 10,39 Monaten sind insgesamt 100 000 Konsolen verkauft.

d) Vom Ende des 6. bis zum Ende des 12. Monats, also im zweiten Halbjahr, werden insgesamt ca. 76 330 Konsolen verkauft.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Löse die Aufgabe mit vollständigem Ansatz. Integrale und Gleichungen löst du mit dem Rechner.

<div data-ab-training="7" data-raum="2,2,2,2,1" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="7" markdown="1">
a) $\int_3^9 u(t)\,dt\approx 47{,}06$ GE

b) $\int_0^{10} u(t)\,dt\approx 65{,}56$ GE

c) $\frac{1}{2-0}\int_0^2 u(t)\,dt\approx\frac{6{,}16}{2}=3{,}08$ GE/Jahr

d) $\int_0^{z} u(t)\,dt=33 \Rightarrow z\approx 5{,}74$, also nach ca. 5,74 Jahren

e) $u(3)\approx 6{,}42$ GE/Jahr

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Löse die Aufgabe mit vollständigem Ansatz. Integrale und Gleichungen löst du mit dem Rechner.

<div data-ab-training="6" data-raum="1,4,2,2,2" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
Marktaustritt: $-1{,}8t^2+36t=t\cdot(-1{,}8t+36)=0 \Rightarrow t=0$ oder $t=20$. Das Produkt wird nach 20 Monaten vom Markt genommen.

a) $a(9)\approx 4{,}87$ ME/Monat

b) $\int_0^{20} a(t)\,dt\approx 168{,}84$ ME

c) $\frac{1}{2-0}\int_0^2 a(t)\,dt\approx\frac{40{,}35}{2}\approx 20{,}18$ ME/Monat

d) $\int_0^{z} a(t)\,dt=104 \Rightarrow z\approx 4{,}42$, also nach ca. 4,42 Monaten

e) $\int_6^{15} a(t)\,dt\approx 36{,}93$ ME

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="6" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne neue Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Der monatliche Absatz einer Spielkonsole wird beschrieben durch $a(t)=(t^2+t-4)e^{-0{,}25t}+4$ ($t$ in Monaten seit der Markteinführung, $a(t)$ in ME/Monat, 1 ME entspricht 1 000 Konsolen). Für die Zeit nach dem ersten Halbjahr hat der Hersteller einen Vorrat von 60 ME angelegt und produziert nichts nach.

a) Bestimme, wann der Vorrat aufgebraucht ist.

<div class="ab-raum" style="--zeilen:3"></div>

b) Bestimme den durchschnittlichen monatlichen Absatz in dieser Zeit, ohne ein weiteres Integral zu berechnen.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Das erste Halbjahr endet bei $t=6$. Gesucht ist die obere Grenze $z$ mit

$$
\int_6^{z} a(t)\,dt=60 \quad\Rightarrow\quad z\approx 10{,}64
$$

Nach ca. 10,64 Monaten ist der Vorrat aufgebraucht, also ca. 4,64 Monate nach dem Ende des ersten Halbjahrs.

b) In den 4,64 Monaten werden 60 ME verkauft: $\frac{60}{4{,}64}\approx 12{,}93$ ME/Monat.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an. Dabei beschreibt $u(t)$ den jährlichen Umsatz eines Produkts nach $t$ Jahren.

<div data-ab-test="0,1,4,5,6" data-titel="Abschlusscheck"></div>
</section>
