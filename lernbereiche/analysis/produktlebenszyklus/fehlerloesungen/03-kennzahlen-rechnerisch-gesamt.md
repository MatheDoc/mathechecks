---
layout: null
permalink: /lernbereiche/analysis/produktlebenszyklus/fehlerloesungen/03-kennzahlen-rechnerisch-gesamt.html
fehlvorstellung: "Der stärkste Anstieg wird nur an den Wendestellen gesucht; dass er am Rand bei der Markteinführung liegen kann, wird übersehen."
---
## Aufgabe

Eine Brauerei bringt eine neue Limonade auf den Markt. Der monatliche Absatz wird beschrieben durch

$$
\begin{align*}
a(t)&=(2t+4)e^{-0{,}25t}+1{,}5\\
a'(t)&=(1-0{,}5t)e^{-0{,}25t}\\
a^{\prime\prime}(t)&=(0{,}125t-0{,}75)e^{-0{,}25t}
\end{align*}
$$

($t$ in Monaten seit der Markteinführung, $a(t)$ in ME/Monat). Bestimme die Zeitpunkte des höchsten Absatzes, des stärksten Anstiegs und des stärksten Rückgangs.

## Fehlerhafte Lösung

- **Höchster Absatz:** $a'(t)=0 \Leftrightarrow 1-0{,}5t=0 \Leftrightarrow t=2$. Der Klammerterm wechselt bei $t=2$ das Vorzeichen von $+$ nach $-$, also liegt ein Maximum vor. Nach 2 Monaten ist der Absatz am höchsten, mit $a(2)=8\cdot e^{-0{,}5}+1{,}5\approx 6{,}35$ ME/Monat.
- **Stärkster Rückgang:** $a^{\prime\prime}(t)=0 \Leftrightarrow 0{,}125t-0{,}75=0 \Leftrightarrow t=6$. Der Klammerterm wechselt bei $t=6$ das Vorzeichen von $-$ nach $+$, also hat $a'$ dort ein Minimum. Mit $a'(6)=-2\cdot e^{-1{,}5}\approx-0{,}45$ geht der Absatz nach 6 Monaten am stärksten zurück.
- **Stärkster Anstieg:** $a^{\prime\prime}$ hat nur die eine Nullstelle $t=6$. Es gibt also keinen Zeitpunkt des stärksten Anstiegs.

## Auflösung

**Fehler:** beim stärksten Anstieg. Gesucht ist der größte Wert von $a'$, und der kann auch am Rand liegen. Wer nur die Nullstellen von $a^{\prime\prime}$ betrachtet, übersieht die Randstelle $t=0$.

**Richtig:** Für $0\le t<6$ ist der Klammerterm $0{,}125t-0{,}75$ negativ, also $a^{\prime\prime}(t)<0$: $a'$ fällt dort von Anfang an. Der größte Wert von $a'$ liegt deshalb am Rand: $a'(0)=1$. Der Absatz steigt bei der Markteinführung am stärksten, um 1 ME/Monat pro Monat. Höchster Absatz und stärkster Rückgang stimmen.

**Ohne Rechnung:** Steigt der Absatz bei der Markteinführung, ist $a'(0)>0$. Von der Markteinführung bis zum höchsten Absatz ist $a'$ positiv, danach negativ. Auf diesem Zeitraum hat $a'$ einen größten Wert, und der ist der stärkste Anstieg: an einer Wendestelle oder, wenn $a'$ von Anfang an fällt, am Rand $t=0$.
