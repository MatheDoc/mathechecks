---
layout: null
permalink: /lernbereiche/analysis/lineare-funktionen/fehlerloesungen/01-linear-erkennen.html
fehlvorstellung: "Gleiche Änderungen der Funktionswerte werden als linear gedeutet, obwohl die Schritte in x verschieden groß sind."
---
## Aufgabe

Während eines Regenschauers wird gemessen, wie viel Wasser in einem Regenfass steht. Entscheide, ob die Wassermenge linear von der Zeit abhängt.

| Zeit $t$ in Stunden | $0$ | $1$ | $2$ | $4$ | $5$ |
|---|---|---|---|---|---|
| Wassermenge in Litern | $20$ | $26$ | $32$ | $38$ | $44$ |

## Fehlerhafte Lösung

Die Wassermenge wächst von Messung zu Messung jeweils um 6 Liter:

$$26-20=6 \qquad 32-26=6 \qquad 38-32=6 \qquad 44-38=6$$

Jeder Schritt bewirkt dieselbe Änderung, also hängt die Wassermenge linear von der Zeit ab. Es laufen 6 Liter je Stunde zu.

## Auflösung

**Fehler:** Die Schritte in $t$ sind nicht gleich groß. Von 2 auf 4 Stunden vergehen zwei Stunden, nicht eine. Gleiche Änderungen der Wassermenge zeigen nur dann einen linearen Zusammenhang, wenn auch die Schritte in $t$ gleich sind.

**Richtig:** Jede Änderung durch den zugehörigen Schritt in $t$ teilen:

$$\frac{26-20}{1-0}=6 \qquad \frac{32-26}{2-1}=6 \qquad \frac{38-32}{4-2}=\frac{6}{2}=3 \qquad \frac{44-38}{5-4}=6$$

Zwischen 2 und 4 Stunden laufen nur 3 Liter je Stunde zu. Es kommt nicht stets derselbe Wert heraus: Die Wassermenge hängt nicht linear von der Zeit ab.

**Zusatz:** Laufen jede Stunde 6 Liter zu wie in der ersten Stunde, sind nach 4 Stunden $20+4\cdot 6=44$ Liter im Fass, nicht 38 Liter.
