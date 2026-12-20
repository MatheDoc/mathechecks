---
layout: null
permalink: /lernbereiche/finanzmathematik/tilgungsrechnung/fehlerloesungen/06-tilgung-zinssatzwechsel.html
fehlvorstellung: "Die Restschuld zum Zeitpunkt des Wechsels wird schon mit dem neuen Zinssatz berechnet, obwohl bis dahin der alte Zinssatz galt."
---
## Aufgabe

Ein Tonstudio nimmt für neue Aufnahmetechnik ein Annuitätendarlehen über $40\,000$ € mit einer Laufzeit von 8 Jahren auf. Der Zinssatz beträgt zunächst $4\,\%$. Nach 4 Jahren steigt er auf $6\,\%$; die Gesamtlaufzeit bleibt unverändert. Berechne die Annuität für die letzten 4 Jahre.

## Fehlerhafte Lösung

Ursprüngliche Annuität:

$$
A_1=\frac{40\,000\cdot 1{,}04^8\cdot 0{,}04}{1{,}04^8-1}\approx 5\,941{,}11\,\text{€}
$$

Restschuld zum Zeitpunkt des Wechsels, ab dem jetzt $6\,\%$ gelten:

$$
RK_4=40\,000\cdot 1{,}06^4-\frac{5\,941{,}11\cdot(1{,}06^4-1)}{0{,}06}\approx 50\,499{,}08-25\,990{,}07=24\,509{,}01\,\text{€}
$$

Neue Annuität für die restlichen $8-4=4$ Jahre:

$$
A_2=\frac{24\,509{,}01\cdot 1{,}06^4\cdot 0{,}06}{1{,}06^4-1}\approx 7\,073{,}09\,\text{€}
$$

## Auflösung

**Fehler:** Die Restschuld nach 4 Jahren wurde mit dem neuen Zinssatz von $6\,\%$ berechnet. In diesen 4 Jahren galten aber noch $4\,\%$; der neue Zinssatz gilt erst ab dem 5. Jahr.

**Richtig:** Die ursprüngliche Annuität stimmt. Die Restschuld ist

$$
RK_4=40\,000\cdot 1{,}04^4-\frac{5\,941{,}11\cdot(1{,}04^4-1)}{0{,}04}\approx 46\,794{,}34-25\,228{,}71=21\,565{,}63\,\text{€},
$$

die neue Annuität

$$
A_2=\frac{21\,565{,}63\cdot 1{,}06^4\cdot 0{,}06}{1{,}06^4-1}\approx 6\,223{,}66\,\text{€}.
$$

**Plausibilität:** Im 1. Jahr fallen $40\,000\cdot 0{,}04=1\,600$ € Zinsen an, getilgt werden also $5\,941{,}11-1\,600=4\,341{,}11$ €. Weil die Tilgung jedes Jahr wächst, sind nach 4 Jahren mindestens $4\cdot 4\,341{,}11=17\,364{,}44$ € getilgt. Die Restschuld kann also höchstens $40\,000-17\,364{,}44=22\,635{,}56$ € betragen; $24\,509{,}01$ € ist zu groß.
