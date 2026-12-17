---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Kapitalauf- und -abbau berechnen und umformen"
check_id: finanzmathematik__rentenrechnung__04
gebiet: finanzmathematik
lernbereich: rentenrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/rentenrechnung/arbeitsblatt/04-kapitalaufbau-abbau-umformen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Jonas spart für sein erstes Auto: Fünf Jahre lang zahlt er jeweils am Ende eines Jahres 1 200 € auf ein Konto ein, das mit 2,5 % pro Jahr verzinst wird. Auf dem Konto liegen aber schon 800 € aus Ferienjobs, bevor er mit den Einzahlungen beginnt.

Zwei Dinge kennst du schon. Ein einmaliger Betrag, das **Startkapital** $K_0$, wächst in $n$ Jahren mit der Zinseszinsformel auf $K_0\cdot q^n$, hier mit dem Zinsfaktor $q=1{,}025$. Gleich hohe jährliche Zahlungen, die **Raten** $r$, bilden eine **Rente**; ihr Wert am Ende der Laufzeit ist der **Rentenendwert** $R_n=\frac{r\cdot(q^n-1)}{q-1}$ bei Zahlung am Jahresende (nachschüssig) und $\overline{R}_n=\frac{r\cdot q\cdot(q^n-1)}{q-1}$ bei Zahlung am Jahresanfang (vorschüssig). Zur Kontrolle: Jonas' fünf Raten haben am Ende den Wert $R_5\approx 6\,307{,}59$ €.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Auf welchen Betrag wachsen Jonas' 800 € bis zum Ende des fünften Jahres?

<div class="ab-raum" style="--zeilen:2"></div>

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Nach fünf Jahren hat Jonas mehr als 6 307,59 € + 800 € auf dem Konto.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Ob Jonas die 800 € schon hat oder nicht, ändert nichts am Wert seiner fünf Raten am Ende des fünften Jahres.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Hebt Jonas jedes Jahr am Jahresende 100 € ab, statt einzuzahlen, hat er nach fünf Jahren weniger als 800 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Hebt Jonas jedes Jahr am Jahresende 15 € ab, statt einzuzahlen, sinkt sein Guthaben.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) $800\cdot 1{,}025^5\approx 905{,}13$ €

b)

1. Richtig: Auch die 800 € bringen Zinsen. Jonas hat $905{,}13+6\,307{,}59=7\,212{,}72$ €.
2. Richtig: Startkapital und Raten werden getrennt bewertet; die Raten haben in jedem Fall den Wert 6 307,59 €.
3. Richtig: Das Startkapital wächst auf 905,13 €, die Entnahmen haben am Ende den Wert $100\cdot\frac{1{,}025^5-1}{0{,}025}\approx 525{,}63$ €. Übrig bleiben etwa 379,49 €.
4. Falsch: Die 800 € bringen im ersten Jahr 20 € Zinsen, mehr als die 15 €, die Jonas abhebt. Das Guthaben wächst, nach fünf Jahren auf etwa 826,28 €.
</div>
</section>

<div class="ab-info" markdown="1">
Kommen zu einem Startkapital regelmäßige Zahlungen hinzu, werden beide Anteile getrennt bewertet und dann addiert oder subtrahiert: Das Startkapital wird mit der Zinseszinsformel aufgezinst, die Raten mit der Rentenendwertformel. Werden die Raten eingezahlt, heißt das **Kapitalaufbau**, werden sie entnommen, **Kapitalabbau**. Für das **Endkapital** $E_n$ nach $n$ Jahren gilt

$$
E_n=K_0\cdot q^n\pm R_n\qquad\qquad\overline{E}_n=K_0\cdot q^n\pm\overline{R}_n
$$

mit $+$ beim Kapitalaufbau und $-$ beim Kapitalabbau. Kurz: $E_n=K_n\pm R_n$ mit dem aufgezinsten Startkapital $K_n=K_0\cdot q^n$. Die Zahlungsweise betrifft nur die Raten; das Startkapital wird in beiden Fällen $n$ Jahre verzinst. Ist das Kapital vollständig aufgebraucht, gilt $E_n=0$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ansatz:** Kapitalaufbau oder -abbau? Zahlung am Jahresende oder -anfang? Danach $E_n$ bzw. $\overline{E}_n$ aufstellen.
2. **Einsetzen:** alle bekannten Werte.
3. **Nach der gesuchten Größe auflösen:**
   - $E_n$: beide Anteile ausrechnen und verrechnen.
   - $K_0$: den Rentenanteil ausrechnen und auf die andere Seite bringen, dann durch $q^n$ teilen.
   - $r$: den Zinseszinsanteil ausrechnen und auf die andere Seite bringen, dann durch den Faktor vor $r$ teilen.
   - $n$: den Bruch ausrechnen, ausmultiplizieren, $q^n$ ausklammern, nach $q^n$ auflösen, dann $n=\log_q(\ldots)$.
4. **Ergebnis** mit Einheit angeben, die Laufzeit $n$ in Jahren auf zwei Nachkommastellen gerundet.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Jonas' Konto wird mit 2,5 % pro Jahr verzinst. Nach dem Autokauf liegen noch 3 000 € auf dem Konto. Jonas hebt davon vier Jahre lang jeweils am Jahresende einen festen Betrag für die Versicherung ab; danach sollen noch 1 000 € übrig sein. Wie hoch ist der Betrag? Vervollständige die Rechnung.

$$
\begin{aligned}
1\,000&=3\,000\cdot 1{,}025^4-\frac{r\cdot(1{,}025^4-1)}{0{,}025}\\
1\,000&=\luecke[35mm]-r\cdot\luecke[40mm]\\
r\cdot\luecke[40mm]&=\luecke[35mm]\\
r&\approx\luecke[35mm]\,\text{€}
\end{aligned}
$$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
$3\,000\cdot 1{,}025^4\approx 3\,311{,}44$ und $\frac{1{,}025^4-1}{0{,}025}\approx 4{,}152516$, also $1\,000=3\,311{,}44-r\cdot 4{,}152516$. Daraus folgt $r\cdot 4{,}152516=2\,311{,}44$ und $r=\frac{2\,311{,}44}{4{,}152516}\approx 556{,}64$ €.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="6" data-raum="3,6,4,4" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
a) Aufbau, nachschüssig, gesucht $E_{12}$:

$$
E_{12}=9\,500\cdot 1{,}0225^{12}+\frac{250\cdot(1{,}0225^{12}-1)}{0{,}0225}\approx 12\,407{,}47+3\,400{,}56=15\,808{,}03\,\text{€}
$$

b) Aufbau, nachschüssig, gesucht $n$. Bruch ausrechnen: $\frac{1\,700}{0{,}0275}\approx 61\,818{,}18$.

$$
\begin{aligned}
78\,940&=20\,000\cdot 1{,}0275^n+\frac{1\,700\cdot(1{,}0275^n-1)}{0{,}0275}\\
78\,940&=20\,000\cdot 1{,}0275^n+61\,818{,}18\cdot 1{,}0275^n-61\,818{,}18\\
140\,758{,}18&=81\,818{,}18\cdot 1{,}0275^n\\
1{,}0275^n&=\frac{140\,758{,}18}{81\,818{,}18}\approx 1{,}720378\\
n&=\log_{1{,}0275}(1{,}720378)\approx 20{,}00\,\text{Jahre}
\end{aligned}
$$

c) Abbau, nachschüssig, gesucht $r$:

$$
\begin{aligned}
1\,910&=9\,000\cdot 1{,}0275^6-\frac{r\cdot(1{,}0275^6-1)}{0{,}0275}\\
1\,910&=10\,590{,}92-r\cdot 6{,}427940\\
r&=\frac{8\,680{,}92}{6{,}427940}\approx 1\,350{,}50\,\text{€}
\end{aligned}
$$

d) Aufbau, vorschüssig, gesucht $K_0$:

$$
\begin{aligned}
18\,860&=K_0\cdot 1{,}03^7+\frac{2\,000\cdot 1{,}03\cdot(1{,}03^7-1)}{0{,}03}\\
18\,860&=K_0\cdot 1{,}03^7+15\,784{,}67\\
K_0&=\frac{3\,075{,}33}{1{,}229874}\approx 2\,500{,}52\,\text{€}
\end{aligned}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="7" data-raum="4,4,6,4" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="7" markdown="1">
a) Abbau, vorschüssig, gesucht $\overline{E}_{10}$:

$$
\overline{E}_{10}=90\,000\cdot 1{,}0225^{10}-\frac{3\,500\cdot 1{,}0225\cdot(1{,}0225^{10}-1)}{0{,}0225}\approx 112\,428{,}31-39\,637{,}19=72\,791{,}12\,\text{€}
$$

b) Abbau, vorschüssig, gesucht $r$:

$$
\begin{aligned}
18\,100&=110\,000\cdot 1{,}03^{15}-\frac{r\cdot 1{,}03\cdot(1{,}03^{15}-1)}{0{,}03}\\
18\,100&=171\,376{,}42-r\cdot 19{,}156881\\
r&=\frac{153\,276{,}42}{19{,}156881}\approx 8\,001{,}12\,\text{€}
\end{aligned}
$$

c) Abbau, nachschüssig, gesucht $n$. Bruch ausrechnen: $\frac{7\,500}{0{,}0225}\approx 333\,333{,}33$.

$$
\begin{aligned}
57\,200&=75\,000\cdot 1{,}0225^n-\frac{7\,500\cdot(1{,}0225^n-1)}{0{,}0225}\\
57\,200&=75\,000\cdot 1{,}0225^n-333\,333{,}33\cdot 1{,}0225^n+333\,333{,}33\\
-276\,133{,}33&=-258\,333{,}33\cdot 1{,}0225^n\\
1{,}0225^n&=\frac{276\,133{,}33}{258\,333{,}33}\approx 1{,}068903\\
n&=\log_{1{,}0225}(1{,}068903)\approx 2{,}99\,\text{Jahre}
\end{aligned}
$$

d) Abbau, vorschüssig, gesucht $K_0$:

$$
\begin{aligned}
121\,600&=K_0\cdot 1{,}015^{10}-\frac{7\,500\cdot 1{,}015\cdot(1{,}015^{10}-1)}{0{,}015}\\
121\,600&=K_0\cdot 1{,}015^{10}-81\,474{,}47\\
K_0&=\frac{203\,074{,}47}{1{,}16054083}\approx 174\,982{,}62\,\text{€}
\end{aligned}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,5,2" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Startkapital der fehlerhaften Lösung zu groß ist?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Jonas' Großmutter hat 50 000 € zu 2 % pro Jahr angelegt. Sie hebt jeweils am Jahresende den Betrag $r$ ab.

a) Zeige, dass sich das Endkapital nach $n$ Jahren schreiben lässt als $E_n=\left(K_0-\frac{r}{q-1}\right)\cdot q^n+\frac{r}{q-1}$.

<div class="ab-raum" style="--zeilen:3"></div>

b) Begründe mit a): Hebt die Großmutter jährlich 1 000 € ab, bleiben immer genau 50 000 € auf dem Konto.

<div class="ab-raum" style="--zeilen:2"></div>

c) Begründe mit a), dass das Kapital nur dann irgendwann aufgebraucht ist, wenn sie jährlich mehr als 1 000 € abhebt.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Den Bruch der Rentenendwertformel aufteilen und $q^n$ ausklammern:

$$
E_n=K_0\cdot q^n-\frac{r\cdot(q^n-1)}{q-1}=K_0\cdot q^n-\frac{r}{q-1}\cdot q^n+\frac{r}{q-1}=\left(K_0-\frac{r}{q-1}\right)\cdot q^n+\frac{r}{q-1}
$$

b) Mit $r=1\,000$ ist $\frac{r}{q-1}=\frac{1\,000}{0{,}02}=50\,000=K_0$. Die Klammer ist $0$, also $E_n=50\,000$ € für jedes $n$. Die Großmutter hebt genau die Zinsen ab.

c) Für $r<1\,000$ ist die Klammer positiv, $E_n$ wächst mit $n$. Für $r>1\,000$ ist $\frac{r}{q-1}>50\,000$ und die Klammer negativ; weil $q^n$ unbegrenzt wächst, wird $E_n$ irgendwann $0$. Das Kapital wird also nur aufgebraucht, wenn die Entnahme größer ist als die Zinsen des Startkapitals, hier 1 000 €.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,4,5,6,8" data-titel="Abschlusscheck"></div>
</section>
