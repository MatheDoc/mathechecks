---
layout: null
permalink: /lernbereiche/analysis/lineare-funktionen/fehlerloesungen/09-sachsituation-eine-funktion.html
fehlvorstellung: "Die Änderungsrate wird als Betrag aus dem Text übernommen, auch wenn die Größe abnimmt; das Minuszeichen fehlt."
---
## Aufgabe

In einem Lager stehen zu Beginn einer Woche 480 Kartons. Jeden Tag werden 32 Kartons ausgeliefert, Nachschub kommt nicht.

a) Bestimme die Gleichung der Funktion $B(t)$, die den Lagerbestand in Kartons in Abhängigkeit von der Zeit $t$ in Tagen angibt.

b) Berechne den Lagerbestand nach 5 Tagen.

## Fehlerhafte Lösung

a) $t$: Zeit in Tagen, $B(t)$: Lagerbestand in Kartons.

- Änderungsrate: 32 Kartons pro Tag → $m=32$
- Startwert (bei $t=0$): 480 Kartons → $b=480$

$$B(t)=32t+480$$

b)

$$B(5)=32\cdot 5+480=160+480=640$$

Nach 5 Tagen stehen 640 Kartons im Lager.

## Auflösung

**Fehler:** In a) wurde die Änderungsrate mit $m=32$ angesetzt. Der Bestand nimmt aber jeden Tag um 32 Kartons ab. Die Fehlvorstellung: Die Zahl aus dem Text wird übernommen, ohne zu prüfen, ob die Größe zu- oder abnimmt. Bei einer Abnahme ist die Änderungsrate negativ.

**Richtig:**

$$B(t)=-32t+480$$

$$B(5)=-32\cdot 5+480=-160+480=320$$

Nach 5 Tagen stehen noch 320 Kartons im Lager.

**Plausibilität:** Es werden nur Kartons ausgeliefert, Nachschub kommt nicht. Der Bestand kann also nie größer werden als die 480 Kartons zu Beginn. 640 Kartons sind mehr als am Anfang und können deshalb nicht stimmen.
