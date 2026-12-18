---
layout: null
permalink: /lernbereiche/stochastik/mehrstufige-zufallsexperimente/fehlerloesungen/01-baumdiagramm-erstellen-ohne-unabh-var1.html
fehlvorstellung: "Eine Angabe zum Gegenereignis („nutzt keine Kurse“) wird an den Ast des Ereignisses geschrieben."
---
## Aufgabe

Ein Fitnessstudio wertet aus, wie seine Mitglieder das Angebot nutzen. 70 % der Mitglieder haben einen Jahresvertrag. Von ihnen nutzen 40 % die Kurse. Von den Mitgliedern ohne Jahresvertrag nutzen 85 % keine Kurse. Wir betrachten die Ereignisse

- $A$: Ein Mitglied hat einen Jahresvertrag.
- $B$: Ein Mitglied nutzt die Kurse.

a) Vervollständige das Baumdiagramm.

b) Bestimme den Anteil aller Mitglieder, die keinen Jahresvertrag haben und die Kurse nutzen.

## Fehlerhafte Lösung

a) Eingetragen: Ast zu $A$: $0{,}7$, Ast von $A$ nach $B$: $0{,}4$, Ast von $\overline{A}$ nach $B$: $0{,}85$. Daraus folgen:

- Ast zu $\overline{A}$: $1-0{,}7=0{,}3$
- Ast von $A$ nach $\overline{B}$: $1-0{,}4=0{,}6$, Ast von $\overline{A}$ nach $\overline{B}$: $1-0{,}85=0{,}15$
- Pfadenden: $0{,}7\cdot 0{,}4=0{,}28$, $0{,}7\cdot 0{,}6=0{,}42$, $0{,}3\cdot 0{,}85=0{,}255$, $0{,}3\cdot 0{,}15=0{,}045$

b) Pfadende von $\overline{A}$ nach $B$: $0{,}255$, also 25,5 % aller Mitglieder.

## Auflösung

**Fehler in a):** Die 85 % beschreiben Mitglieder ohne Jahresvertrag, die **keine** Kurse nutzen. Sie gehören an den Ast von $\overline{A}$ nach $\overline{B}$, nicht an den Ast von $\overline{A}$ nach $B$. Die Fehlvorstellung: Die Verneinung im Text wird übersehen, die Angabe landet am Ast des Ereignisses statt am Ast des Gegenereignisses. Die Pfadenden unter $\overline{A}$ und b) sind Folgefehler; die Kontrolle mit der Summe 1 deckt den Fehler nicht auf, weil die beiden Pfadenden nur vertauscht sind.

**Richtig:** Ast von $\overline{A}$ nach $\overline{B}$: $0{,}85$, Ast von $\overline{A}$ nach $B$: $1-0{,}85=0{,}15$. Pfadenden: $0{,}3\cdot 0{,}15=0{,}045$ und $0{,}3\cdot 0{,}85=0{,}255$. Der Zweig $A$ bleibt unverändert.

{% include baumdiagramm.html
    pa="0.7"
    pba="0.4"
    pbna="0.15"
%}

b) $0{,}045$: 4,5 % aller Mitglieder haben keinen Jahresvertrag und nutzen die Kurse.

**Ohne Rechnung erkennbar:** Nur 30 % der Mitglieder haben keinen Jahresvertrag, und von ihnen nutzt laut Text nur eine kleine Minderheit die Kurse. 25,5 % aller Mitglieder wären aber fast die ganze Gruppe ohne Jahresvertrag.
