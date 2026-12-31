---
layout: null
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/beispiele/04-gesetz-der-grossen-zahlen.html
---

Ein Legostein wird immer wieder geworfen. Gesucht ist die Wahrscheinlichkeit, dass er mit den Noppen nach oben landet. In Reihe 1 landete er bei $40$ Würfen $13$-mal mit den Noppen nach oben, in Reihe 2 bei $1\,500$ Würfen $594$-mal.

**Relative Häufigkeiten:**

$$
\begin{align*}
h_{40}&=\frac{13}{40}=0{,}325\\
h_{1\,500}&=\frac{594}{1\,500}=0{,}396
\end{align*}
$$

**Verlässlicherer Schätzwert:** Reihe 2. Nach dem Gesetz der großen Zahlen schwankt die relative Häufigkeit bei wenigen Würfen stark und stabilisiert sich erst bei vielen Würfen in der Nähe der Wahrscheinlichkeit. Man schätzt deshalb $P(\text{Noppen oben})\approx 0{,}396$.

**Vorhersage:** Bei $500$ weiteren Würfen ist ungefähr mit

$$
500\cdot 0{,}396=198
$$

Würfen mit den Noppen nach oben zu rechnen. Die tatsächliche Anzahl wird davon etwas abweichen.

**Aussagen prüfen:**

- „Nach fünfmal ‚Noppen nicht oben‘ ist ‚Noppen oben‘ beim nächsten Wurf wahrscheinlicher.“ Falsch: Der Stein hat kein Gedächtnis, die Wahrscheinlichkeit ist bei jedem Wurf dieselbe.
- „Bei $500$ weiteren Würfen landet der Stein genau $198$-mal mit den Noppen nach oben.“ Falsch: $198$ ist nur ein ungefährer Wert.
- „Je mehr Würfe, desto weniger schwankt die relative Häufigkeit.“ Richtig: Das ist die Aussage des Gesetzes der großen Zahlen.
- „Je mehr Würfe, desto kleiner wird die Abweichung der Trefferzahl vom erwarteten Wert.“ Falsch: Die Abweichung der *relativen Häufigkeit* von der Wahrscheinlichkeit wird in der Regel kleiner, die der *Anzahl* eher größer. $6$ Treffer zu viel sind bei $100$ Würfen eine Abweichung von $0{,}06$, $60$ Treffer zu viel bei $10\,000$ Würfen nur von $0{,}006$.
