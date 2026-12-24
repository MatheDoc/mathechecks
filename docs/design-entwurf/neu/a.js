// Richtung A „Lehrbuch“: Satz wie in einem sehr guten Fachbuch, Randspalte statt Karten
{const kopf=()=>`<header class="kopf">${go('start','MatheChecks','marke')}<nav class="scroll">${Object.entries(SEITEN).filter(([k])=>k!='rechner').map(([k,t])=>go(k,t)).join('')}</nav>${go('rechner','Rechner','rechts')}</header>`;
const titel=t=>`<div class="titel"><p>Check 12</p><h1>${t}</h1></div>`;
D.a={
start:()=>kopf()+`<main><section class="auftakt"><div><p>Oberstufe bis Abitur</p><h1>Mathematik, Check für Check</h1><p class="lead">${SATZ}</p>${go('warmup','Weiter mit Check 12: Warm-up','haupt')}</div><ol class="regal">${MEINE.map(l=>`<li>${goLb(l,`<span class="bild">${mini(l.n)}</span><span><b>${l.n}</b><small>${l.gn}, ${l.f} von ${l.alle} Modulen fertig</small></span>`)}</li>`).join('')}</ol></section>
<h2 class="inhalt-t">Inhalt</h2>${GEBIETE.map(g=>`<section class="kap verz"><h2>${g.n}</h2><ol>${g.lb.map(([n,c])=>`<li>${goLb(lbVon(n),`<span>${n}</span><i></i><small>${c} Checks</small>`)}</li>`).join('')}</ol></section>`).join('')}</main>`,
uebersicht:()=>kopf()+`<main><section class="auftakt"><div><p>Analysis</p><h1>Quadratische Funktionen</h1><p class="lead">Doppeltes Tempo bedeutet vierfachen Bremsweg. Warum das so ist und was sich damit berechnen lässt, klärst du in zwölf Checks.</p>${go('warmup','Weiter mit Check 12: Warm-up','haupt')}</div>
<svg viewBox="0 0 520 330" role="img" aria-label="Bremsweg: 25 m bei 50 km/h, 100 m bei 100 km/h"><path d="M20 290H505" stroke="var(--ink)"/><path d="M20 290Q250 290 480 40" fill="none" stroke="var(--ac)" stroke-width="5"/><path d="M250 290V227.5M480 290V40" stroke="var(--ink)" stroke-dasharray="4 4"/><circle cx="250" cy="227.5" r="7" fill="var(--ac)"/><circle cx="480" cy="40" r="7" fill="var(--ac)"/><text x="238" y="212" text-anchor="end">25 m</text><text x="466" y="38" text-anchor="end">100 m</text><text class="s" x="250" y="314" text-anchor="middle">50 km/h</text><text class="s" x="470" y="314" text-anchor="middle">100 km/h</text></svg></section>
<div class="stand"><span>${FERTIG} von ${ALLE} Modulen fertig</span><i><b style="width:${FERTIG/ALLE*100}%"></b></i>${go('skript','Skript lesen')}</div>
${GRUPPEN.map(([g,a,b])=>`<section class="kap"><h2>${g}</h2><ol>${CHECKS.slice(a-1,b).map(c=>`<li><span class="nr">${c.n}</span><div><h3>${c.t}</h3><p>${MODULE.map((x,i)=>mod(x,`${x}<small>${STAND[c.s[i]]}</small>`,'m s'+c.s[i])).join('')}</p></div></li>`).join('')}</ol></section>`).join('')}</main>`,
skript:()=>kopf()+`<main class="buch">${titel('Optimierung')}
<p class="lead">Ein Gemüsebeet soll an einer Hauswand angelegt werden. Für die drei übrigen Seiten stehen 40 m Zaun bereit. Wie lang müssen die Seiten sein, damit das Beet möglichst groß wird?</p><aside>Was schätzt du: Ist ein quadratisches Beet am größten?</aside>
<figure>${labor()}<figcaption>Verändere die Tiefe. Links das Beet von oben, rechts der Flächeninhalt.</figcaption></figure>
<h2>Von zwei Seiten zu einer Variablen</h2>
<div><p>Die Größe, die möglichst groß oder klein werden soll, ist der Flächeninhalt. Sie hängt von zwei Seiten ab, die nicht unabhängig sind: Sind die beiden Seiten senkrecht zur Wand je ${m('$x$')} Meter lang, bleiben für die Seite parallel zur Wand ${m('$40-2x$')} Meter. Damit ist</p>${F('A(x)=x(40-2x)=-2x^2+40x')}</div><aside><b>Nebenbedingung</b> Die Gleichung, die beide Seiten verbindet. Erst mit ihr hängt der Flächeninhalt nur noch von ${m('$x$')} ab.</aside>
<p>Die Zielfunktion ist quadratisch mit ${m('$a<0$')}. Ihr Scheitelpunkt ist der höchste Punkt, also das Maximum. Er liegt bei ${m('$x=10$')} mit ${m('$A(10)=200$')}. Das beste Beet ist 10 m tief und 20 m breit, also kein Quadrat.</p><aside><b>Typischer Fehler</b> Stelle und Wert verwechselt: 10 m ist die beste Tiefe, 200 m² der größte Flächeninhalt.</aside>
<h2>Das Vorgehen</h2><ol class="schritte">${TIPPS.map(([a,b])=>`<li><b>${a}</b> ${m(b)}</li>`).join('')}</ol>
<div class="fuss">${go('training','Im Training üben','haupt')}</div></main>`,
warmup:()=>kopf()+`<main class="buch">${titel('Die Zielfunktion')}<ol class="phasen"><li aria-current="step">Idee</li><li>Vormachen</li><li>Mitmachen</li></ol>
<p class="lead">Drei Seiten Zaun, eine Seite Hauswand, zusammen 40 m Zaun. Wann ist das Beet am größten?</p>
<figure>${labor(4)}</figure>
<div><h2>Bei welcher Länge ${m('$x$')} ist der Flächeninhalt am größten?</h2><div class="wahl">${wahl()}</div></div><aside data-rueck aria-live="polite">${RUECK[0]}</aside>
<div class="fuss">${go('uebersicht','Zurück')}${go('training','Weiter','haupt')}</div></main>`,
training:()=>kopf()+`<main class="buch b-${aufg}"><div class="titel"><p>${wo().lb}, Check ${wo().n}</p><h1>${A().titel}</h1></div><div class="lead">${aText()}</div>
<aside><b>Tipps</b><ol>${A().tipps.map(([a,b])=>`<li><details><summary>${m(a)}</summary>${m(b)}</details></li>`).join('')}</ol></aside>${aBild()}${aKern()}
<div class="fuss"><button data-loesung>Lösungen zeigen</button><span data-status aria-live="polite">Noch nicht richtig: Schau dir an, was rot markiert ist.</span><button class="haupt" data-pruefen>Prüfen</button></div></main>`,
feynman:()=>kopf()+`<main class="buch">${titel('Erkläre es mit eigenen Worten')}<p class="lead">Schreib so, dass es jemand versteht, der den Stoff noch nicht kennt.</p>
${FEYN.map((f,i)=>`<div class="paar" data-teil><div><h2>${f}</h2>${frei(i)}</div><aside>${urteil(i)}</aside></div>`).join('')}
<div class="fuss"><span>Beispieltexte und Beispielauswertung</span><button class="haupt" data-auswerten>Auswerten</button></div></main>`,
rechner:()=>kopf()+`<main class="rech"><section><h1>Rechner</h1>${modi()}${verlauf()}<div class="anz">${eingabe()}</div>${tasten()}</section><section class="lab"><h2>${m('$f(x)=-x^2+2x+12$')}</h2>${pqBild()}<p>Scheitelpunkt ${m('$S(1\\mid 13)$')}, Nullstellen ${m('$x_1\\approx-2{,}61$')} und ${m('$x_2\\approx4{,}61$')}</p></section></main>`};}
