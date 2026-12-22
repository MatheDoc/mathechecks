---
layout: null
permalink: /lernbereiche/analysis/marktgleichgewicht-grundlagen/fehlerloesungen/02-kennzahlen-rechnerisch-linear.html
fehlvorstellung: "Für die Sättigungsmenge wird $x=0$ eingesetzt, statt $p_N(x)=0$ nach $x$ aufzulösen."
---
## Aufgabe

Auf dem Markt für Regenschirme gibt es viele Hersteller und sehr viele Käuferinnen und Käufer. Angebot und Nachfrage werden beschrieben durch

$$
\begin{align*}
p_N(x)&=-0{,}4x+30\\
p_A(x)&=0{,}2x+3
\end{align*}
$$

($x$ in ME, $p$ in GE/ME). Berechne den Höchstpreis, die Sättigungsmenge, den Mindestangebotspreis, die Gleichgewichtsmenge, den Gleichgewichtspreis und den Umsatz im Marktgleichgewicht.

## Fehlerhafte Lösung

**Höchstpreis und Mindestangebotspreis:** $p_N(0)=30$ und $p_A(0)=3$. Der Höchstpreis beträgt 30 GE/ME, der Mindestangebotspreis 3 GE/ME.

**Sättigungsmenge:** Die Sättigungsmenge ist die Nullstelle von $p_N$, also setzen wir $x=0$ ein: $p_N(0)=30$. Die Sättigungsmenge beträgt 30 ME.

**Gleichgewichtsmenge und Gleichgewichtspreis:**

$$
\begin{align*}
-0{,}4x+30&=0{,}2x+3 \quad |+0{,}4x-3\\
27&=0{,}6x \quad |:0{,}6\\
x_G&=45
\end{align*}
$$

$p_G=p_N(45)=-0{,}4\cdot 45+30=12$, Probe: $p_A(45)=0{,}2\cdot 45+3=12$. Die Gleichgewichtsmenge beträgt 45 ME, der Gleichgewichtspreis 12 GE/ME.

**Umsatz im Marktgleichgewicht:** $U_G=45\cdot 12=540$. Der Umsatz beträgt 540 GE.

## Auflösung

**Fehler:** Bei der Sättigungsmenge wurde $x=0$ in $p_N$ eingesetzt. Das ergibt den Funktionswert an der Stelle $x=0$ und damit noch einmal den Höchstpreis. An einer Nullstelle ist aber der Funktionswert $0$: Gesucht ist die Menge $x$, bei der der Preis auf $0$ fällt.

**Richtig:**

$$
\begin{align*}
-0{,}4x+30&=0 \quad |-30\\
-0{,}4x&=-30 \quad |:(-0{,}4)\\
x&=75
\end{align*}
$$

Die Sättigungsmenge beträgt 75 ME. Alle anderen Angaben stimmen.

**Ohne Rechnung erkennbar:** Die Sättigungsmenge kann nicht kleiner sein als die Gleichgewichtsmenge. Im Marktgleichgewicht werden 45 ME zu einem positiven Preis gekauft; verschenkt würde man also noch mehr nachfragen. 30 ME < 45 ME kann daher nicht stimmen.
