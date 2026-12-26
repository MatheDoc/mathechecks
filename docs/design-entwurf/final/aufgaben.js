// Vier typische Trainingsaufgaben, wörtlich aus aufgaben/exports/json (Quelle steht jeweils dabei).
// Jede Richtung setzt daraus ihre Trainingsseite: aText(), aBild(), aKern().
let aufg='diagramm',RICHT='';
const LISTE={
 'Ganzrationale ökonomische Funktionen':[['Funktionsgleichungen aufstellen','222222'],['Kennzahlen graphisch','222220'],['Grenzfunktionen graphisch','221000'],['Kennzahlen berechnen','200000'],['Gewinnsituationen analysieren','000000'],['Funktionen mit Parameter','000000']],
 'Mehrstufige Zufallsexperimente':[['Pfadmultiplikation direkt','222222'],['Pfadmultiplikation indirekt','222222'],['Pfadadditionsregel','222222'],['Baumdiagramm interpretieren (ohne bed. Wkt.)','222222'],['Komplexes Baumdiagramm','222222']],
 'Bedingte Wahrscheinlichkeiten':[['Bedingte Wkt. symbolisch','222222'],['Baumdiagramm vervollständigen bei Unabhängigkeit','222222'],['Baumdiagramm interpretieren (mit bed. Wkt.)','222222'],['Vier-Felder-Tafel vervollständigen','222222'],['Vier-Felder-Tafel interpretieren','222222'],['Bedingte Wkt. aus Sachtext','222100'],['Komplexe Sachverhalte','000000']]};
for(const k in LISTE)LISTE[k]=LISTE[k].map(([t,s],i)=>({n:i+1,t,s:[...s].map(Number)}));
LISTE['Quadratische Funktionen']=CHECKS;
// Auswahl: Genau zwei kurze Möglichkeiten stehen immer offen da, alles andere ist immer ein Feld zum Aufklappen (Klasse klapp).
const kurz=o=>o.length==2&&o.every(x=>x.replace(/\\[a-z]+|[\\${}^_]/g,'').length<=16);
let mcNr=0;
const mcf=(opt,l,wahl)=>{const id='opt'+ ++mcNr;return `<span class="mcf ${kurz(opt)?'':'klapp'}" data-l="${l}"><button class="wahl" popovertarget="${id}" aria-haspopup="true"><span>Auswählen</span>${ic('chevron-down')}</button><span class="opt" id="${id}" role="group" aria-label="Möglichkeiten">${opt.map((o,i)=>`<button data-mc aria-pressed="${i===wahl}">${m(o)}</button>`).join('')}</span><span class="lsgs">${m(opt[l])}</span></span>`};
const RF=['Richtig','Falsch'],P4={t:.0001,st:4};
const AUFGABEN={
// quadratische-funktionen, Check 5, Aufgabe 6
rechnung:{name:'Kurze Rechnung',lb:'Quadratische Funktionen',n:5,nr:6,titel:'Nullstellen mit der pq-Formel',
 text:()=>`<p>Gegeben ist die quadratische Funktion ${m('$f$')} mit</p>${F('f(x)=-x^2+2x+12')}`,
 fragen:()=>[['Berechne die Nullstellen von $f$ mit der pq-Formel. Runde, wenn nötig, auf zwei Nachkommastellen. Gib die Nullstellen in aufsteigender Reihenfolge an. Bei nur einer Nullstelle: beide Felder füllen.',`<span class="paarf">${m('$x_1=$')} ${feld(-2.61,'x1','−2,61')}</span><span class="paarf">${m('$x_2=$')} ${feld(4.61,'x2','5,61')}</span>`]],
 tipps:[['1. Ansatz','$f(x)=0$ setzen'],['2. normierte Form','durch $a$ teilen: $x^2+px+q=0$'],['3. pq-Formel','$x_{1,2}=-\\frac{p}{2}\\pm\\sqrt{\\left(\\frac{p}{2}\\right)^2-q}$'],['Beachte','Vorzeichen von $p$ und $q$ mitnehmen: aus $+4x$ wird $-\\frac{p}{2}=-2$']],
 log:['(−2:2)²+12','1−√(13)'],ein:'1+√(13)',notiz:'Erst durch −1 teilen, dann p und q ablesen!'},
// ganzrationale-oekonomische-funktionen, Check 3, Aufgabe 1
diagramm:{name:'Diagramm ablesen',lb:'Ganzrationale ökonomische Funktionen',n:3,nr:1,titel:'Grenzfunktionen graphisch',
 text:()=>`<p>${m("Die Agrargenossenschaft Elbtal verkauft Speisekartoffeln an den Großhandel, der Preis ergibt sich am Markt. Das Diagramm zeigt die Graphen der Grenzerlösfunktion $E'$ und der Grenzkostenfunktion $K'$ (in GE/ME) in Abhängigkeit von der Menge $x$ (in ME). Lies die Werte so genau wie möglich ab.")}</p>`,
 bild:()=>dia({x:[0,20,2],y:[0,40,5],xt:'Menge x in ME',yt:'GE/ME',k:[{f:()=>26.554955,name:'E′(x)',bei:[18,28]},{f:x=>.771162*x*x-8.645746*x+29.259627,name:'K′(x)',bei:[12.7,34.5]}],was:'Graphen von Grenzerlös und Grenzkosten'}),
 fragen:()=>[['Bestimme die Menge beim Übergang vom degressiven zum progressiven Kostenwachstum.',feld(5.6057,'Uebergang','5,5',{t:1,st:1})],['Bestimme die minimalen Grenzkosten.',feld(5.0271,'min-Grenzkosten','5',{t:1,st:1})],['Bestimme die gewinnmaximale Menge.',feld(10.8892,'gewinnmaximale-Menge','12',{t:.5,st:1})],['Bestimme den Marktpreis.',feld(26.555,'Marktpreis','',{t:1,st:1})],['Bestimme den Grenzgewinn bei einer Absatzmenge von 5,8\u00a0ME.',feld(21.4988,'Grenzgewinn','',{t:2,st:1})]],
 tipps:[['Übergang degressiv/progressiv $x_w$',"Tiefpunkt von $K'$"],['gewinnmaximale Menge $x_{Gmax}$',"Schnittstelle von $E'$ und $K'$"],['Marktpreis $p$ (Polypol)',"konstanter Wert von $E'$"],["Grenzgewinn $G'(x_0)$","$E'(x_0)-K'(x_0)$; positiv: Gewinn steigt, negativ: Gewinn fällt"]],
 log:['26,5−5'],ein:'26,5−5,1',notiz:'E′ ist hier konstant, also Polypol.'},
// mehrstufige-zufallsexperimente, Check 2, Aufgabe 2
baum:{name:'Baumdiagramm',lb:'Mehrstufige Zufallsexperimente',n:2,nr:2,titel:'Pfadmultiplikation indirekt',
 text:()=>`<p>Eine Zugbegleiterin kontrolliert die Fahrscheine und das Einhalten der Maskenpflicht in einem ICE von Hamburg nach München. Wir betrachten die Ereignisse:</p><ul class="ereig"><li>${m('$A$')}: Ein Passagier hat einen gültigen Fahrschein.</li><li>${m('$B$')}: Ein Passagier trägt eine Maske.</li></ul>`,
 auftrag:'Vervollständige das Baumdiagramm (auf 4 NKS gerundet).',
 baum:()=>baumf([[.67,'0,67'],[.33,'0,33'],[.64,'0,64'],[.36,'0,46'],[.73,''],.27,.4288,[.2412,''],[.2409,''],.0891]),
 tipps:[['an jedem Knoten','ausgehende Wahrscheinlichkeiten summieren sich zu 1'],['Pfadmultiplikationsregel','erste Pfadwahrscheinlichkeit mal zweite Pfadwahrscheinlichkeit = Endwahrscheinlichkeit'],['Pfadmultiplikationsregel umgeformt','gesuchte Pfadwahrscheinlichkeit = Endwahrscheinlichkeit geteilt durch gegebene Pfadwahrscheinlichkeit']],
 log:['0,0891:0,27','1−0,33'],ein:'0,4288:0,67',notiz:'Hinten anfangen: Endwahrscheinlichkeit durch zweiten Ast.'},
// bedingte-wahrscheinlichkeiten, Check 6, Aufgabe 1
text:{name:'Viel Text',lb:'Bedingte Wahrscheinlichkeiten',n:6,nr:1,titel:'Bedingte Wahrscheinlichkeiten aus Sachtext',
 text:()=>`<p>Ein Hersteller von Halbleitern erhält Aufträge von Groß- und Kleinkunden. Alle Kunden können zwischen Basis- und Premium-Qualität wählen. Wir betrachten die Ereignisse:</p><ul class="ereig"><li>${m('$A$')}: Ein Auftrag stammt von einem Großkunden.</li><li>${m('$B$')}: Ein Auftrag erfordert Premium-Qualität.</li></ul><p>Die Wahrscheinlichkeit, dass ein Auftrag Premium-Qualität erfordert, beträgt 59\u00a0%. Die Wahrscheinlichkeit, dass ein Auftrag von einem Großkunden stammt und Basis-Qualität erfordert, beträgt 14\u00a0%. Die Wahrscheinlichkeit, dass ein Auftrag eines Kleinkunden Premium-Qualität erfordert, beträgt 10\u00a0%. Stelle ein Baumdiagramm oder eine Vier-Felder-Tafel auf. Runde Ergebnisse auf 4\u00a0NKS.</p>`,
 fragen:()=>[['Gib an, welche Wahrscheinlichkeit in der Angabe „Die Wahrscheinlichkeit, dass ein Auftrag eines Kleinkunden Premium-Qualität erfordert, beträgt 10\u00a0%.“ beschrieben wird.',mcf(['$P_{\\overline{A}}(B)$','$P_{B}(\\overline{A})$','$P(\\overline{A}\\cap B)$','$P(B)$'],0,0)],['Bestimme die Wahrscheinlichkeit, dass ein Auftrag eines Großkunden Premium-Qualität erfordert.',feld(.8,'Grosskunde-Premium','0,8',P4)],['Bestimme die Wahrscheinlichkeit, dass ein Auftrag in Basis-Qualität von einem Kleinkunden stammt.',feld(.6585,'Basis-Kleinkunde','0,27',P4)],['Bestimme die Wahrscheinlichkeit, dass ein Auftrag von einem Kleinkunden stammt.',feld(.3,'Kleinkunde','',P4)],['Überprüfe die folgende Behauptung: Ob ein Auftrag von einem Groß- oder Kleinkunden stammt, hat keinen Einfluss auf die gewählte Qualität.',mcf(RF,1)],['Überprüfe die folgende Behauptung: Die Wahrscheinlichkeit, dass ein Auftrag in Premium-Qualität von einem Großkunden stammt, beträgt 80,0\u00a0%.',mcf(RF,1)]],
 tipps:[['„Von den A haben … B“','$P_A(B)$: Anteil innerhalb der Gruppe $A$'],['„… aller haben A und B“','$P(A\\cap B)$: Anteil an allen'],['„Insgesamt haben … B“','$P(B)$: Summe zweier Pfadendwahrscheinlichkeiten'],['$P_B(A)$','$\\frac{P(A\\cap B)}{P(B)}$'],['Unabhängigkeit','$P_A(B)=P_{\\overline{A}}(B)$ bzw. $P(A\\cap B)=P(A)\\cdot P(B)$']],
 log:['0,3·0,9','1−0,59'],ein:'0,27:0,41',notiz:'10 % ist eine bedingte Wahrscheinlichkeit, 14 % ein Pfadende.'}};
const A=()=>AUFGABEN[aufg];
// Welcher Check gehört zur Seite? Rechnerseiten von D und F bis I sind die Trainingsseite mit offenem Rechner
const aufgSeite=()=>seite=='training'||seite=='rechner'&&true;
const wo=()=>{const a=seite=='rechner'&&!aufgSeite()?AUFGABEN.rechnung:aufgSeite()?A():{lb:'Quadratische Funktionen',n:12},checks=LISTE[a.lb],g=GEBIETE.find(g=>g.lb.some(l=>l[0]==a.lb));return {lb:a.lb,n:a.n,checks,c:checks[a.n-1],g:g.n,k:g.k,fertig:checks.reduce((s,c)=>s+c.s.filter(x=>x==2).length,0),alle:checks.length*6}};
const woBild=()=>wo().checks==CHECKS?checkbild(wo().n):mini(wo().lb);
const tippsJetzt=()=>typ!='check'&&seite=='training'?A().tipps:DN().tipps;
const aNr=()=>`<p class="anr">Aufgabe ${A().nr} von 20</p>`;
const aText=()=>`<div class="atext">${aNr()}${A().text()}</div>`;
const aBild=()=>A().bild?`<div class="abild">${A().bild()}</div>`:'';
const aKern=()=>A().baum?`<div class="akern"><p class="btext">${A().auftrag}</p><div class="scroll">${A().baum()}</div></div>`:`<ol class="fragen v-${aufg}">${A().fragen().map(([f,e],i)=>`<li><b class="buchst">${'abcdef'[i]})</b><p>${m(f)}</p><div class="zeile antw">${e}</div></li>`).join('')}</ol>`;

// Koordinatensystem; x und y je [von, bis, Schritt], Kurven mit Beschriftung am Graphen
function dia(o){const W=640,H=380,[xa,xb,xd]=o.x,[ya,yb,yd]=o.y,L=ya<0?14:44,X=v=>L+(v-xa)/(xb-xa)*(W-L-16),Y=v=>H-(ya<0?14:44)-(v-ya)/(yb-ya)*(H-(ya<0?14:44)-34);let g='',z='',c='';const eng=v=>Math.abs(Math.round(v/xd))%2;
 for(let v=xa;v<=xb+1e-9;v+=xd){g+=`<path d="M${X(v)} ${Y(ya)}V${Y(yb)}"/>`;if(v||xa==0)z+=`<text class="${eng(v)?'eng':''}" x="${X(v)}" y="${Y(0)+20}" text-anchor="middle">${zahl(v)}</text>`}
 for(let v=ya;v<=yb+1e-9;v+=yd){g+=`<path d="M${X(xa)} ${Y(v)}H${X(xb)}"/>`;if(v&&((yb-ya)/yd<=12||Math.round(v/yd)%2==0))z+=`<text x="${X(0)-8}" y="${Y(v)+5}" text-anchor="end">${zahl(v)}</text>`}
 o.k.forEach((k,i)=>{let d='';for(let j=0;j<=240;j++){const x=xa+(xb-xa)*j/240,y=k.f(x);if(y<=yb&&y>=ya)d+=(d?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1)}c+=`<path d="${d}" fill="none" stroke="var(--kurve${i+1})" stroke-width="3.2" stroke-linejoin="round"/><text class="kn" x="${X(k.bei[0])}" y="${Y(k.bei[1])}" style="fill:var(--kurve${i+1})">${k.name}</text>`});
 (o.fn||[]).forEach((k,i)=>{const T=k.term.replace(/x/g,'(X)'),fx=x=>rechne(T.replace(/X/g,x<0?'0-'+(-x).toFixed(4):x.toFixed(4))),a=k.xmin??xa,b=k.xmax??xb;let d='',auf=0,mitte=null;for(let j=0;j<=120;j++){const x=a+(b-a)*j/120,y=fx(x),ok=y<=yb+1e-6&&y>=ya-1e-6;if(ok){d+=(auf?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);mitte=[x,y]}auf=ok}c+=`<path d="${d}" fill="none" stroke="var(--kurve${i%4+1})" stroke-width="3.2" stroke-linejoin="round"/>`});
 (o.punkte||[]).forEach(p=>{const px=X(p.x),py=Y(p.y);c+=(p.hilfslinie?`<path d="M${px} ${Y(0)}V${py}H${X(0)}" fill="none" stroke="var(--ink)" stroke-dasharray="4 4"/>`:'')+`<circle cx="${px}" cy="${py}" r="6" fill="var(--ink)" stroke="var(--pan)" stroke-width="2"/><text x="${px+(p.ax||0)}" y="${py+(p.ay||-16)+5}" text-anchor="middle" style="font-weight:600">${p.label||''}</text>`});
 return `<svg class="dia" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.was}"><g class="gitter">${g}</g><path d="M${X(0)} ${Y(yb)}V${Y(ya)}M${X(xa)} ${Y(0)}H${X(xb)}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>${z}<text x="${X(0)+(ya<0?10:-36)}" y="13">${o.yt}</text><text x="${X(xb)}" y="${ya<0?Y(0)-8:H-4}" text-anchor="end">${o.xt}</text>${c}</svg>`}
const pqBild=()=>dia({x:[-4,6,1],y:[-6,14,2],xt:'x',yt:'y',k:[{f:x=>-x*x+2*x+12,name:'f(x)',bei:[2.9,11.5]}],was:'Graph von f'});

// Baum mit A und B, Maße wie aufgaben/runtime/baum.css. w: zehn Werte in der Reihenfolge P(A), P(nicht A), P_A(B) …; [Lösung, Eingabe] ergibt ein Feld
// H und I setzen den Baum am Handy schmaler, damit er ohne Schieben passt
function baumf(w){const eng=innerWidth<=600&&'hi'.includes(RICHT),f=eng?84:104,h=44,d1=83,d2=33,xA=eng?106:150,xB=eng?208:298,xL=eng?228:326,yA=eng?84:76,B=eng?314:436,H=eng?348:332,yR=yA+d1,yN=yA+2*d1,nam=['P(A)','P(nicht A)','P_A(B)','P_A(nicht B)','P_nichtA(B)','P_nichtA(nicht B)','P(A und B)','P(A und nicht B)','P(nicht A und B)','P(nicht A und nicht B)'];
 const E=[[2,yR,xA,yA],[2,yR,xA,yN],[xA,yA,xB,yA-d2],[xA,yA,xB,yA+d2],[xA,yN,xB,yN-d2],[xA,yN,xB,yN+d2]];
 const wert=(i,x,y,c='')=>Array.isArray(w[i])?`<div class="bw" style="left:${x}px;top:${y}px;transform:translate(${c?'0':'-50%'},-50%)">${feld(w[i][0],nam[i].replace(/ /g,'-').replace(/[()]/g,'_'),w[i][1],P4)}</div>`:`<div class="bw fest" style="left:${x+(c?8:0)}px;top:${y}px;transform:translate(${c?'0':'-50%'},-50%)">${zahl(w[i],4)}</div>`;
 let s='',v='';E.forEach(([a,b,c,d],i)=>{s+=`<path d="M${a} ${b}L${c} ${d}"/>`;const auf=d<b?-1:1,st=eng?(i<2?.72:.3):i<2?.56:.22,feldq=Array.isArray(w[i]),o=feldq?f*st/2+4+h/2:54*st/2+2+12;v+=wert(i,(a+c)/2-(eng?10:0),(b+d)/2+auf*o)});
 [yA-d2,yA+d2,yN-d2,yN+d2].forEach((y,i)=>v+=wert(i+6,xL,y,'e'));
 const kn=(x,y,t)=>`<div class="bk" style="left:${x}px;top:${y}px">${m(t)}</div>`,nA='$\\overline{A}$',nB='$\\overline{B}$';
 return `<div class="baumf ${eng?'eng':''}" style="width:${B}px;height:${H}px"><svg viewBox="0 0 ${B} ${H}" aria-hidden="true"><g stroke="var(--ink)" stroke-width="1.8" opacity=".7">${s}</g></svg>${v}${kn(xA,yA,'$A$')}${kn(xA,yN,nA)}${kn(xB,yA-d2,'$B$')}${kn(xB,yA+d2,nB)}${kn(xB,yN-d2,'$B$')}${kn(xB,yN+d2,nB)}</div>`}
