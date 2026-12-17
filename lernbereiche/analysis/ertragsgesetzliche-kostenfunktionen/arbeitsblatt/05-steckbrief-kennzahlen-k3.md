---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Ertragsgesetzliche Kostenfunktion aufstellen"
check_id: analysis__ertragsgesetzliche-kostenfunktionen__05
gebiet: analysis
lernbereich: ertragsgesetzliche-kostenfunktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/arbeitsblatt/05-steckbrief-kennzahlen-k3.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Velotec GmbH stellt Fahrradanhänger her und plant eine neue Produktionslinie für Lastenanhänger. Gerechnet wird in Mengeneinheiten (ME) und Geldeinheiten (GE). Die Gesamtkosten $K(x)$ für $x$ ME sollen durch eine **ertragsgesetzliche Kostenfunktion** beschrieben werden: eine ganzrationale Funktion dritten Grades, deren Graph erst degressiv, dann progressiv steigt. Aus $K$ ergeben sich die **Grenzkosten** $K'(x)$, die **variablen Stückkosten** $k_v(x)=\frac{K_v(x)}{x}$, wobei die variablen Kosten $K_v(x)$ die Gesamtkosten ohne die Fixkosten sind, und die **Stückkosten** $k(x)=\frac{K(x)}{x}$.

Die Kostenfunktion ist noch unbekannt, aber das Controlling hat Informationen gesammelt:

- Die Fixkosten betragen 60 GE.
- Der Übergang vom degressiven zum progressiven Kostenanstieg liegt bei 5 ME.
- Die Grenzkosten bei 2 ME betragen 21 GE/ME.
- Die Kosten für 10 ME betragen 260 GE.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Was bedeuten die Informationen des Controllings mathematisch? Verbinde jede Information mit ihrer Bedeutung. Eine Bedeutung bleibt übrig.

<table class="ab-zuordnung">
<tr><td>Die Fixkosten betragen 60 GE.&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Wendestelle von $K$</td></tr>
<tr><td>Übergang vom degressiven zum progressiven Kostenanstieg bei 5 ME&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Funktionswert von $K$ an einer Stelle $x>0$</td></tr>
<tr><td>Die Grenzkosten bei 2 ME betragen 21 GE/ME.&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Tiefpunktstelle von $k_v$</td></tr>
<tr><td>Die Kosten für 10 ME betragen 260 GE.&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$y$-Achsenabschnitt von $K$</td></tr>
<tr><td></td><td></td><td>●&nbsp;&nbsp;Funktionswert von $K'$</td></tr>
</table>

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Das Betriebsminimum ist die Tiefpunktstelle der Gesamtkosten $K$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Das Betriebsoptimum ist die Tiefpunktstelle der Stückkosten $k$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die kurzfristige Preisuntergrenze ist ein Funktionswert der variablen Stückkosten $k_v$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Eine Gerade $y=mx+n$ ist durch zwei ihrer Punkte eindeutig festgelegt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Information | Bedeutung |
|---|---|
| Fixkosten 60 GE | $y$-Achsenabschnitt von $K$: $K(0)=60$ |
| Übergang bei 5 ME | Wendestelle von $K$: $K^{\prime\prime}(5)=0$ |
| Grenzkosten bei 2 ME | Funktionswert von $K'$: $K'(2)=21$ |
| Kosten für 10 ME | Funktionswert von $K$ an einer Stelle $x>0$: $K(10)=260$ |

Übrig bleibt die Tiefpunktstelle von $k_v$: Sie gehört zum Betriebsminimum.

b)

1. Falsch: Eine ertragsgesetzliche Kostenfunktion wächst monoton und hat keinen Tiefpunkt. Das Betriebsminimum ist die Tiefpunktstelle der variablen Stückkosten $k_v$.
2. Richtig.
3. Richtig: Sie ist der Funktionswert von $k_v$ im Betriebsminimum.
4. Richtig: Zwei Punkte liefern zwei Gleichungen für die zwei Unbekannten $m$ und $n$.
</div>
</section>

<div class="ab-info" markdown="1">
Ist eine Kostenfunktion unbekannt, setzt man sie allgemein an: $K(x)=ax^3+bx^2+cx+d$. Gesucht sind die vier Koeffizienten $a$, $b$, $c$ und $d$. Dafür braucht man vier Informationen, so wie zwei Punkte eine Gerade festlegen. Die Informationen betreffen oft nicht $K$ selbst, sondern die Grenzkosten oder die Stückkosten. Das Betriebsminimum ist die Tiefpunktstelle der variablen Stückkosten $k_v$, die kurzfristige Preisuntergrenze ihr Wert dort. Ebenso gehören Betriebsoptimum und langfristige Preisuntergrenze zu den Stückkosten $k$, der Übergang vom degressiven zum progressiven Kostenanstieg ist die Wendestelle von $K$. Deshalb stellt man alle diese Funktionen allgemein auf:

$$
\begin{align*}
K(x)&=ax^3+bx^2+cx+d & K'(x)&=3ax^2+2bx+c & K^{\prime\prime}(x)&=6ax+2b\\
k_v(x)&=ax^2+bx+c & k_v'(x)&=2ax+b\\
k(x)&=ax^2+bx+c+\frac{d}{x} & k'(x)&=2ax+b-\frac{d}{x^2}
\end{align*}
$$

Setzt man die Zahlen einer Information ein, entsteht eine lineare Gleichung in $a$, $b$, $c$ und $d$. Aus „Die Grenzkosten bei 3 ME betragen 20 GE/ME“ wird $K'(3)=20$, also $3a\cdot 3^2+2b\cdot 3+c=20$ bzw. $27a+6b+c=20$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Bedingungen aufstellen:** Für jede Information klären, um welche Funktion es geht und ob ein Funktionswert, eine Extremstelle oder eine Wendestelle gegeben ist. Daraus die Bedingung formulieren.
2. **Einsetzen:** die Stelle in die allgemeine Funktion einsetzen und zu einer linearen Gleichung in $a$, $b$, $c$ und $d$ zusammenfassen.
3. **Lösen:** das lineare Gleichungssystem aus vier Gleichungen mit dem Taschenrechner oder dem Gauß-Algorithmus lösen und $K(x)$ angeben.
4. **Probe:** Erfüllt $K$ alle Informationen? Ist $K$ ertragsgesetzlich ($a>0$, $d>0$, $K$ monoton wachsend, Wendestelle positiv)?
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Übersetze jede Information über eine Kostenfunktion $K(x)=ax^3+bx^2+cx+d$ in Bedingungen und lineare Gleichungen in $a$, $b$, $c$ und $d$.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:44%">Information</th><th style="width:22%">Bedingung</th><th style="width:34%">lineare Gleichung</th></tr></thead>
<tbody>
<tr><td style="width:44%">Die Kosten für 5 ME betragen 150 GE.</td><td></td><td></td></tr>
<tr><td style="width:44%">Der Kostenanstieg ist bei 4 ME am geringsten.</td><td></td><td></td></tr>
<tr><td style="width:44%">Das Betriebsminimum liegt bei 9 ME, die kurzfristige Preisuntergrenze beträgt 20 GE/ME.</td><td></td><td></td></tr>
<tr><td style="width:44%">Das Betriebsoptimum liegt bei 8 ME.</td><td></td><td></td></tr>
<tr><td style="width:44%">Die Stückkosten bei 8 ME betragen 25 GE/ME.</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Information | Bedingung | lineare Gleichung |
|---|---|---|
| Kosten für 5 ME: 150 GE | $K(5)=150$ | $125a+25b+5c+d=150$ |
| Kostenanstieg bei 4 ME am geringsten | $K^{\prime\prime}(4)=0$ | $24a+2b=0$ |
| Betriebsminimum bei 9 ME, kurzfristige Preisuntergrenze 20 GE/ME | $k_v'(9)=0$ und $k_v(9)=20$ | $18a+b=0$ und $81a+9b+c=20$ |
| Betriebsoptimum bei 8 ME | $k'(8)=0$ | $16a+b-\frac{d}{64}=0$ |
| Stückkosten bei 8 ME: 25 GE/ME | $k(8)=25$ | $64a+8b+c+\frac{d}{8}=25$ |

Der Kostenanstieg ist dort am geringsten, wo die Grenzkosten $K'$ ihren Tiefpunkt haben, also an der Wendestelle von $K$. Die Information zum Betriebsminimum liefert zwei Gleichungen: eine für die Stelle, eine für den Wert. Die Gleichungen mit $\frac{d}{64}$ und $\frac{d}{8}$ dürfen auch mit 64 bzw. 8 multipliziert werden, z. B. $512a+64b+8c+d=200$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Die Velotec GmbH sucht die Kostenfunktion $K(x)=ax^3+bx^2+cx+d$ für ihre Lastenanhänger ($x$ in ME, $K(x)$ in GE). Bekannt ist: Die Fixkosten betragen 60 GE. Der Übergang vom degressiven zum progressiven Kostenanstieg liegt bei 5 ME. Die Grenzkosten bei 2 ME betragen 21 GE/ME. Die Kosten für 10 ME betragen 260 GE.

a) Vervollständige das Gleichungssystem und löse es mit dem Taschenrechner.

$$
\begin{alignat*}{5}
&K(0)=60 \;&\Rightarrow\;&\; a\cdot 0^3+b\cdot 0^2+c\cdot 0+d=60 \;&\Rightarrow\;&\; 0a+0b+0c+1d=60\\
&\luecke[25mm] \;&\Rightarrow\;&\; 6a\cdot 5+2b=0 \;&\Rightarrow\;&\; \luecke[45mm]\\
&K'(2)=21 \;&\Rightarrow\;&\; \luecke[40mm] \;&\Rightarrow\;&\; \luecke[45mm]\\
&\luecke[25mm] \;&\Rightarrow\;&\; \luecke[40mm] \;&\Rightarrow\;&\; 1000a+100b+10c+1d=260
\end{alignat*}
$$

$$
\begin{gathered}
a=\luecke[15mm],\quad b=\luecke[15mm],\quad c=\luecke[15mm],\quad d=\luecke[15mm]\\[1mm]
K(x)=\luecke[80mm]
\end{gathered}
$$

b) Prüfe, ob die Kostenfunktion aus a) ertragsgesetzlich ist.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

$$
\begin{alignat*}{5}
&K(0)=60 \;&\Rightarrow\;&\; a\cdot 0^3+b\cdot 0^2+c\cdot 0+d=60 \;&\Rightarrow\;&\; 0a+0b+0c+1d=60\\
&K^{\prime\prime}(5)=0 \;&\Rightarrow\;&\; 6a\cdot 5+2b=0 \;&\Rightarrow\;&\; 30a+2b+0c+0d=0\\
&K'(2)=21 \;&\Rightarrow\;&\; 3a\cdot 2^2+2b\cdot 2+c=21 \;&\Rightarrow\;&\; 12a+4b+1c+0d=21\\
&K(10)=260 \;&\Rightarrow\;&\; a\cdot 10^3+b\cdot 10^2+c\cdot 10+d=260 \;&\Rightarrow\;&\; 1000a+100b+10c+1d=260
\end{alignat*}
$$

$a=0{,}5$, $b=-7{,}5$, $c=45$, $d=60$, also $K(x)=0{,}5x^3-7{,}5x^2+45x+60$.

b) Funktionsart: ganzrational dritten Grades mit $a=0{,}5>0$. Fixkosten: $K(0)=60>0$. Wendestelle: $x_w=5>0$ (vorgegeben).

Monotonie: $K'(x)=1{,}5x^2-15x+45=0$, geteilt durch 1,5: $x^2-10x+30=0$, also $x_{1,2}=5\pm\sqrt{25-30}$. Der Term unter der Wurzel ist negativ, $K'$ hat keine Nullstelle. Wegen $K'(0)=45>0$ ist $K'(x)>0$ für alle $x$, $K$ wächst monoton.

$K$ ist ertragsgesetzlich.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="16" data-raum="7" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="16" markdown="1">
Ansatz $K(x)=ax^3+bx^2+cx+d$ mit $k_v(x)=ax^2+bx+c$, $K'(x)=3ax^2+2bx+c$, $K^{\prime\prime}(x)=6ax+2b$.

$$
\begin{alignat*}{3}
&K(0)=24{,}5 \;&\Rightarrow\;&\; d=24{,}5\\
&k_v(8)=10 \;&\Rightarrow\;&\; 64a+8b+c=10\\
&K^{\prime\prime}(4)=0 \;&\Rightarrow\;&\; 24a+2b=0\\
&K'(10)=33 \;&\Rightarrow\;&\; 300a+20b+c=33
\end{alignat*}
$$

$a=0{,}25$, $b=-3$, $c=18$, $d=24{,}5$, also $K(x)=0{,}25x^3-3x^2+18x+24{,}5$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="13" data-raum="7" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
Ansatz $K(x)=ax^3+bx^2+cx+d$ mit $k(x)=ax^2+bx+c+\frac{d}{x}$ und $k'(x)=2ax+b-\frac{d}{x^2}$.

$$
\begin{alignat*}{3}
&K(0)=1\,200 \;&\Rightarrow\;&\; d=1\,200\\
&k(25)=110{,}5 \;&\Rightarrow\;&\; 625a+25b+c+\tfrac{d}{25}=110{,}5\\
&k'(20)=0 \;&\Rightarrow\;&\; 40a+b-\tfrac{d}{400}=0\\
&k(20)=100 \;&\Rightarrow\;&\; 400a+20b+c+\tfrac{d}{20}=100
\end{alignat*}
$$

Mit $d=1\,200$: $625a+25b+c=62{,}5$, $40a+b=3$ und $400a+20b+c=40$.

$a=0{,}3$, $b=-9$, $c=100$, $d=1\,200$, also $K(x)=0{,}3x^3-9x^2+100x+1\,200$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="8" data-titel="Aufgabe 6" data-zusatz="Wie hätte eine Probe am Ergebnis gezeigt, dass etwas nicht stimmt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Von einer ertragsgesetzlichen Kostenfunktion $K(x)=ax^3+bx^2+cx+d$ ($x$ in ME, $K(x)$ in GE) ist bekannt: Die Fixkosten betragen 50 GE. Der Übergang vom degressiven zum progressiven Kostenanstieg liegt bei 4 ME. Das Betriebsminimum liegt bei 6 ME. Die Kosten für 10 ME betragen 450 GE.

a) Zeige, dass diese vier Informationen die Kostenfunktion nicht eindeutig festlegen.

<div class="ab-raum" style="--zeilen:4"></div>

b) Gib zwei verschiedene Kostenfunktionen an, die alle vier Informationen erfüllen.

<div class="ab-raum" style="--zeilen:3"></div>

c) Begründe allgemein, dass das Betriebsminimum immer beim 1,5-Fachen der Wendestelle von $K$ liegt.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Die Bedingungen lauten

$$
\begin{alignat*}{3}
&K(0)=50 \;&\Rightarrow\;&\; d=50\\
&K^{\prime\prime}(4)=0 \;&\Rightarrow\;&\; 24a+2b=0\\
&k_v'(6)=0 \;&\Rightarrow\;&\; 12a+b=0\\
&K(10)=450 \;&\Rightarrow\;&\; 1000a+100b+10c+d=450
\end{alignat*}
$$

Die zweite Gleichung ist das Doppelte der dritten. Beide sagen $b=-12a$, es bleiben nur drei verschiedene Gleichungen für vier Unbekannte. Das Gleichungssystem hat unendlich viele Lösungen.

b) Mit $d=50$ und $b=-12a$ folgt aus der letzten Gleichung $-200a+10c=400$, also $c=40+20a$. Zum Beispiel:

- $a=0{,}5$: $K(x)=0{,}5x^3-6x^2+50x+50$
- $a=1$: $K(x)=x^3-12x^2+60x+50$

Beide sind ertragsgesetzlich: $a>0$, $d>0$, $x_w=4>0$, und $K'$ hat keine Nullstelle. Für $a=0{,}5$ ist $K'(x)=1{,}5x^2-12x+50$, geteilt durch 1,5: $x^2-8x+\frac{100}{3}=0$ mit $16-\frac{100}{3}<0$ unter der Wurzel. Für $a=1$ ist $K'(x)=3x^2-24x+60$, geteilt durch 3: $x^2-8x+20=0$ mit $16-20<0$ unter der Wurzel. Nicht jedes $a>0$ eignet sich: Für $a>\frac{10}{7}$ ist $K$ nicht mehr monoton wachsend.

c) $K^{\prime\prime}(x)=6ax+2b=0$ ergibt $x_w=-\frac{b}{3a}$, $k_v'(x)=2ax+b=0$ ergibt $x_{BM}=-\frac{b}{2a}$. Also ist $x_{BM}=\frac{3}{2}\cdot x_w=1{,}5\cdot x_w$. Wendestelle und Betriebsminimum zusammen liefern deshalb nur eine Gleichung.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,6,8,9" data-titel="Abschlusscheck"></div>
</section>
