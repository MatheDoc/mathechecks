---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/beispiele/12-wendestellen-kruemmung-spezialfaelle.html
---

Untersuche die Funktion $f(x)=0{,}75x^5-7{,}5x^3-15x^2$ mit der zweiten Ableitung $f^{\prime\prime}(x)=15(x+1)(x^2-x-2)$ auf Wendestellen und Krümmung.

**Kandidatenstellen bestimmen**

$$15(x+1)(x^2-x-2)=0 \quad\Rightarrow\quad x=-1 \quad\text{oder}\quad x^2-x-2=0$$

Die $pq$-Formel liefert

$$x_{1,2}=0{,}5\pm\sqrt{0{,}5^2+2}=0{,}5\pm 1{,}5.$$

Die Kandidaten sind also $x=-1$ und $x=2$. Die Stelle $-1$ kommt doppelt vor, deshalb gilt auch $f^{\prime\prime}(x)=15(x+1)^2(x-2)$.

**Dritte Ableitung berechnen**

Aus $f^{\prime\prime}(x)=15x^3-45x-30$ (zweite Ableitung von $f$ ohne Faktorisierung) folgt

$$f^{\prime\prime\prime}(x)=45x^2-45.$$

**Kandidaten mit der dritten Ableitung prüfen**

$$\begin{aligned}
f^{\prime\prime\prime}(-1) &= 45\cdot(-1)^2-45 = 0 \\
f^{\prime\prime\prime}(2) &= 45\cdot 2^2-45 = 180-45 = 135 \neq 0
\end{aligned}$$

Also ist $x=2$ sicher eine Wendestelle. Bei $x=-1$ entscheidet dieser Test nicht. Deshalb betrachten wir den Vorzeichenwechsel von $f^{\prime\prime}$ und setzen in jedem Bereich eine Teststelle in $f^{\prime\prime}$ ein.

**Graph von $f^{\prime\prime}$ und Vorzeichentabelle**

<div class="diagramm-row">
    <div style="flex: 1 1 420px; min-width: 0;">
        {% include graph.html
                         funktionen='[{"name":"f\u2033", "term":"15*(x+1)^2*(x-2)", "color":"#4363d8"}]'
             titel="Graph der zweiten Ableitung f″"
                             xmin=-2 xmax=3 ymin=-80 ymax=40
        %}
    </div>
    <div style="flex: 1 1 320px; min-width: 0;">
        <table>
            <thead>
                <tr>
                    <th>Bereich</th>
                    <th>$(-\infty;-1)$</th>
                    <th>$x=-1$</th>
                    <th>$(-1;2)$</th>
                    <th>$x=2$</th>
                    <th>$(2;\infty)$</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Teststelle</td>
                    <td>$f^{\prime\prime}(-2)=-60$</td>
                    <td></td>
                    <td>$f^{\prime\prime}(0)=-30$</td>
                    <td></td>
                    <td>$f^{\prime\prime}(3)=240$</td>
                </tr>
                <tr>
                    <td>Vorzeichen von $f^{\prime\prime}$</td>
                    <td>$-$</td>
                    <td>$0$</td>
                    <td>$-$</td>
                    <td>$0$</td>
                    <td>$+$</td>
                </tr>
                <tr>
                    <td>Folgerung</td>
                    <td>rechtsgekrümmt</td>
                    <td>kein Wechsel</td>
                    <td>rechtsgekrümmt</td>
                    <td>Wendestelle</td>
                    <td>linksgekrümmt</td>
                </tr>
            </tbody>
        </table>
    </div>
</div>

Bei $x=-1$ gibt es **keinen Vorzeichenwechsel** von $f^{\prime\prime}$. Also ist $x=-1$ trotz $f^{\prime\prime}(-1)=0$ **keine** Wendestelle.

Bei $x=2$ wechselt das Vorzeichen von $f^{\prime\prime}$ von $-$ nach $+$. Also liegt dort eine Wendestelle vor.

**Punkt und Krümmungsintervalle angeben**

$$f(2)=0{,}75\cdot 2^5-7{,}5\cdot 2^3-15\cdot 2^2=24-60-60=-96$$

Damit gilt

$$W(2\mid -96).$$

Außerdem ist $f$ auf $(-\infty;2]$ rechtsgekrümmt bzw. konkav und auf $[2;\infty)$ linksgekrümmt bzw. konvex.

