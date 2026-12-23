---
layout: null
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/fehlerloesungen/01-funktionsterme.html
fehlvorstellung: "Beim Abziehen der Kostenfunktion ändert nur der erste Summand sein Vorzeichen."
---
## Aufgabe

Eine Tischlerei verkauft Holzpaletten auf einem Markt mit vielen Anbietern zum Marktpreis von 25 GE/ME. Für die Kosten gilt $K(x)=0{,}1x^3-1{,}5x^2+12x+40$ ($x$ in ME, $K(x)$ in GE). Bestimme die Erlös- und die Gewinnfunktion. Berechne den Gewinn bei 10 ME.

## Fehlerhafte Lösung

$$
\begin{align*}
E(x)&=25x\\
G(x)&=E(x)-K(x)\\
&=25x-(0{,}1x^3-1{,}5x^2+12x+40)\\
&=25x-0{,}1x^3-1{,}5x^2+12x+40\\
&=-0{,}1x^3-1{,}5x^2+37x+40\\
G(10)&=-100-150+370+40=160
\end{align*}
$$

Bei 10 ME beträgt der Gewinn 160 GE.

## Auflösung

**Fehler:** Beim Auflösen der Klammer hat nur der erste Summand sein Vorzeichen geändert. Abgezogen wird aber die ganze Kostenfunktion, deshalb ändern alle Summanden von $K$ ihr Vorzeichen, auch die Fixkosten.

**Richtig:**

$$
\begin{align*}
G(x)&=25x-(0{,}1x^3-1{,}5x^2+12x+40)\\
&=25x-0{,}1x^3+1{,}5x^2-12x-40\\
&=-0{,}1x^3+1{,}5x^2+13x-40\\
G(10)&=-100+150+130-40=140
\end{align*}
$$

Bei 10 ME beträgt der Gewinn 140 GE.

**Ohne Rechnung erkennbar:** Der konstante Summand von $G$ ist der Gewinn bei der Menge null. Nach der fehlerhaften Gleichung wäre $G(0)=40$: Die Tischlerei würde Gewinn machen, ohne etwas zu verkaufen. Tatsächlich bleiben ihr dann die Fixkosten als Verlust, $G(0)=-40$.
