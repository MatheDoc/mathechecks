---
layout: null
permalink: /lernbereiche/analysis/marktgleichgewicht-vertiefung/fehlerloesungen/02-kennzahlen-rechnerisch-lqe.html
fehlvorstellung: "Der festgelegte Preis wird als Menge in die Funktionen eingesetzt, statt die Funktionsterme mit dem Preis gleichzusetzen."
---
## Aufgabe

Auf dem Markt für Wanderschuhe gibt es viele Hersteller und sehr viele Käuferinnen und Käufer. Nachfrage und Angebot werden beschrieben durch $p_N(x)=-0{,}01x^2+36$ und $p_A(x)=0{,}01x^2+4$. Dabei ist $x$ die Menge in ME und $p$ der Preis in GE/ME. Berechne das Marktgleichgewicht. Bestimme außerdem Art und Höhe des Überschusses, wenn der Preis auf 27 GE/ME festgelegt wird.

## Fehlerhafte Lösung

**Marktgleichgewicht:**

$$
\begin{align*}
-0{,}01x^2+36&=0{,}01x^2+4 \quad |\text{ CAS}\\
x_G&=40 \quad (x=-40 \text{ entfällt})\\
p_G&=p_N(40)=20
\end{align*}
$$

Die Gleichgewichtsmenge beträgt 40 ME, der Gleichgewichtspreis 20 GE/ME.

**Überschuss bei festgelegtem Preis von 27 GE/ME:**

$$
\begin{align*}
x_N&=p_N(27)=-0{,}01\cdot 27^2+36=28{,}71\\
x_A&=p_A(27)=0{,}01\cdot 27^2+4=11{,}29
\end{align*}
$$

Es werden 28,71 ME nachgefragt und 11,29 ME angeboten. Es besteht ein Nachfrageüberschuss von $28{,}71-11{,}29=17{,}42$ ME.

## Auflösung

**Fehler:** Der festgelegte Preis 27 GE/ME wurde für $x$ eingesetzt. $x$ steht aber für die Menge, und die Funktionen liefern Preise: $p_N(27)=28{,}71$ ist der Preis, zu dem 27 ME nachgefragt werden, keine Menge. Gesucht sind die Mengen, zu denen der Preis 27 GE/ME gehört.

**Richtig:**

$$
\begin{align*}
-0{,}01x^2+36=27 &\;\Rightarrow\; x_N=30 \quad (x=-30 \text{ entfällt})\\
0{,}01x^2+4=27 &\;\Rightarrow\; x_A\approx 47{,}96 \quad (x\approx -47{,}96 \text{ entfällt})
\end{align*}
$$

Es besteht ein Angebotsüberschuss von $47{,}96-30=17{,}96$ ME. Das Marktgleichgewicht stimmt.

**Ohne Rechnung erkennbar:** Der festgelegte Preis von 27 GE/ME liegt über dem Gleichgewichtspreis von 20 GE/ME. Dann wird mehr angeboten als nachgefragt, es muss also ein Angebotsüberschuss entstehen.
