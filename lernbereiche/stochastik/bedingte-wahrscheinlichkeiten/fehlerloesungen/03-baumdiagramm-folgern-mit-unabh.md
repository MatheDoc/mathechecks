---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/fehlerloesungen/03-baumdiagramm-folgern-mit-unabh.html
fehlvorstellung: "Die bedingte Wahrscheinlichkeit P_B(A) wird am Ast von A nach B abgelesen, Bedingung und Ereignis werden also vertauscht."
---
## Aufgabe

An einer Schule fahren 30 % der Schülerinnen und Schüler mit dem Bus. Von ihnen kommen an einem Tag 20 % zu spät, von den übrigen 10 %. Wir betrachten die Ereignisse

- $A$: Eine Person fährt mit dem Bus.
- $B$: Eine Person kommt zu spät.

**a)** Bestimme die Wahrscheinlichkeit, dass eine Person zu spät kommt.

**b)** Eine Person kommt zu spät. Bestimme die Wahrscheinlichkeit, dass sie mit dem Bus fährt.

**c)** Prüfe, ob $A$ und $B$ stochastisch unabhängig sind.

## Fehlerhafte Lösung

{% include baumdiagramm.html
    pa="0.3"
    pba="0.2"
    pbna="0.1"
%}

**a)** $P(B)=0{,}3\cdot 0{,}2+0{,}7\cdot 0{,}1=0{,}06+0{,}07=0{,}13$

**b)** Gesucht ist die Wahrscheinlichkeit, dass eine Person, die zu spät kommt, mit dem Bus fährt. Sie steht im Baum auf dem Ast von $A$ nach $B$: $P_A(B)=0{,}2$. Eine Person, die zu spät kommt, fährt also mit einer Wahrscheinlichkeit von 20 % mit dem Bus.

**c)** $P_A(B)=0{,}2\neq 0{,}1=P_{\overline{A}}(B)$. Also sind $A$ und $B$ stochastisch abhängig.

## Auflösung

**Fehler in b):** Gesucht ist die Wahrscheinlichkeit von $A$ unter der Bedingung $B$, also $P_B(A)$. Am Ast von $A$ nach $B$ steht aber $P_A(B)$, die Wahrscheinlichkeit, dass eine Person, die mit dem Bus fährt, zu spät kommt. Bedingung und Ereignis wurden vertauscht. $P_B(A)$ lässt sich im Baum nicht ablesen.

**Richtig:** $P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{0{,}06}{0{,}13}\approx 0{,}4615$. Eine Person, die zu spät kommt, fährt mit einer Wahrscheinlichkeit von etwa 46,15 % mit dem Bus. Teil a) und c) sind richtig.

**Ohne Rechnung erkennbar:** Wer mit dem Bus fährt, kommt häufiger zu spät als die übrigen. Unter den Verspäteten muss der Anteil der Busfahrenden deshalb größer sein als ihr Anteil von 30 % an allen. 20 % ist kleiner und kann nicht stimmen.
