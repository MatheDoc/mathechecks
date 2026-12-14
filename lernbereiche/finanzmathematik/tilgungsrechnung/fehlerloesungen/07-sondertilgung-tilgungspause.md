---
layout: null
permalink: /lernbereiche/finanzmathematik/tilgungsrechnung/fehlerloesungen/07-sondertilgung-tilgungspause.html
fehlvorstellung: "Das Pausenjahr wird bei der Restlaufzeit als Tilgungsjahr mitgezählt, sodass die neue Annuität bei fester Gesamtlaufzeit mit einem Jahr zu viel berechnet wird."
---
## Aufgabe

Eine Tischlerei nimmt ein Annuitätendarlehen über $80\,000$ € zu $4\,\%$ mit einer Laufzeit von 12 Jahren auf; die Annuität beträgt $8\,524{,}17$ €. Im 5. Jahr setzt sie die Tilgung aus und zahlt nur die Zinsen. Die Gesamtlaufzeit von 12 Jahren soll unverändert bleiben. Berechne die Annuität für die Jahre nach der Tilgungspause.

## Fehlerhafte Lösung

Restschuld nach 4 Jahren:

$$
RK_4=80\,000\cdot 1{,}04^4-\frac{8\,524{,}17\cdot(1{,}04^4-1)}{0{,}04}\approx 93\,588{,}68-36\,197{,}58=57\,391{,}10\,\text{€}
$$

Im 5. Jahr zahlt die Tischlerei nur die Zinsen von $57\,391{,}10\cdot 0{,}04\approx 2\,295{,}64$ €, die Restschuld bleibt bei $57\,391{,}10$ €.

Nach 4 Jahren bleiben von der Gesamtlaufzeit noch $12-4=8$ Jahre:

$$
A'=\frac{57\,391{,}10\cdot 1{,}04^8\cdot 0{,}04}{1{,}04^8-1}=\frac{57\,391{,}10\cdot 1{,}368569\cdot 0{,}04}{0{,}368569}\approx 8\,524{,}18\,\text{€}
$$

Die Annuität bleibt also praktisch gleich.

## Auflösung

**Fehler:** Das Pausenjahr wurde als Tilgungsjahr mitgezählt. Es gehört zwar zur Gesamtlaufzeit von 12 Jahren, in ihm wird aber nicht getilgt. Nach der Pause bleiben nur $12-5=7$ Jahre für die Tilgung.

**Richtig:** Restschuld und Zinszahlung im 5. Jahr stimmen. Die neue Annuität ist

$$
A'=\frac{57\,391{,}10\cdot 1{,}04^7\cdot 0{,}04}{1{,}04^7-1}\approx 9\,561{,}91\,\text{€}.
$$

**Plausibilität:** Wird ein Jahr lang nicht getilgt, muss dieselbe Schuld in kürzerer Zeit zurückgezahlt werden, die Annuität muss also steigen. Die fehlerhafte Lösung liefert bis auf einen Cent die alte Annuität. Das ist kein Zufall: Mit der alten Annuität wäre die Schuld erst 8 Jahre nach der Pause getilgt, also nach insgesamt 13 Jahren.
