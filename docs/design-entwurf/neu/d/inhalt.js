// Inhalte, Helfer und Grafiken für Richtung D. Die Seiten stehen in seiten.js, die Bedienung in start.js.
const tex=(s,d)=>window.katex?katex.renderToString(s,{displayMode:!!d,throwOnError:false}):s;
const m=s=>s.replace(/\$([^$]+)\$/g,(_,t)=>`<span class="nb">${tex(t)}</span>`);
const F=s=>`<div class="formel">${tex(s,1)}</div>`;
const ic=n=>`<i class="fa-solid fa-${n}" aria-hidden="true"></i>`;
const zahl=(z,st=2,fest=false)=>{const r=Math.round(z*10**st)/10**st;let [g,n]=(fest?Math.abs(r).toFixed(st):String(Math.abs(r))).split('.');if(g.length>3)g=g.replace(/\B(?=(\d{3})+$)/g,'\u00a0');return (r<0?'−':'')+g+(n?','+n:'')};
const lies=s=>{const t=s.replace(/[\s\u00a0]/g,'').replace('−','-').replace(',','.');return t===''?NaN:Number(t)};
let seite='start';
const go=(p,inner,k='',attr='')=>`<button class="${k}" data-go="${p}" ${attr}>${inner}</button>`;

const MODULE=[['video','Video','circle-play'],['warmup','Warm-Up','fire'],['training','Training','dumbbell'],['test','Test','bullseye'],['recall','Recall','brain'],['feynman','Feynman','chalkboard-user']];
const STAND=['offen','begonnen','fertig'];
const stand=s=>`<svg class="marke-s s${s}" viewBox="0 0 22 22" aria-hidden="true"><circle class="ring" cx="11" cy="11" r="9"/>${s==1?'<path class="halb" d="M11 4.5a6.5 6.5 0 0 1 0 13z"/>':s==2?'<path class="haken" d="M6.8 11.4l2.8 2.8 5.6-6"/>':''}</svg>`;

// Gebiete und Lernbereiche: Name, Anzahl Checks, erledigte Module (Beispielstand)
const GEBIETE=[
 {k:'analysis',n:'Analysis',lb:[['Lineare Funktionen',10,60],['Quadratische Funktionen',12,72],['Differentialrechnung ganzrationaler Funktionen',15,58],['Ganzrationale ökonomische Funktionen',6,14],['Ertragsgesetzliche Kostenfunktionen',6,0],['Marktgleichgewicht – Grundlagen',3,0],['Marktgleichgewicht – Vertiefung',6,0],['Produktlebenszyklus',5,0],['Regression',4,0]]},
 {k:'stochastik',n:'Stochastik',lb:[['Zufallsexperimente und Wahrscheinlichkeiten',6,36],['Mehrstufige Zufallsexperimente',5,30],['Bedingte Wahrscheinlichkeiten',7,33],['Zufallsgrößen',5,12],['Binomialverteilung',9,30],['Hypothesentests',3,0]]},
 {k:'la',n:'Lineare Algebra',lb:[['Lineare Gleichungssysteme',5,30],['Matrizenrechnung',6,21],['Mehrstufige Produktionsprozesse',6,0]]},
 {k:'finanz',n:'Finanzmathematik',lb:[['Zinseszinsrechnung',4,24],['Rentenrechnung',6,20],['Tilgungsrechnung',7,12]]}];
const KONTEXT={
 uebersicht:{g:'stochastik',gn:'Stochastik',lb:'Binomialverteilung'},recall:{g:'stochastik',gn:'Stochastik',lb:'Binomialverteilung'},
 video:{g:'analysis',gn:'Analysis',lb:'Quadratische Funktionen'},warmup:{g:'stochastik',gn:'Stochastik',lb:'Bedingte Wahrscheinlichkeiten'},
 training:{g:'finanz',gn:'Finanzmathematik',lb:'Tilgungsrechnung'},test:{g:'la',gn:'Lineare Algebra',lb:'Matrizenrechnung'},
 feynman:{g:'analysis',gn:'Analysis',lb:'Marktgleichgewicht – Grundlagen'},skript:{g:'analysis',gn:'Analysis',lb:'Differentialrechnung'}};

// Binomialverteilung: Schlagwort, Kompetenz, Stand je Modul (Video, Warm-Up, Training, Test, Recall, Feynman)
const CHECKS=[
 ['Eigenschaften der Binomialverteilung','die Bedingungen einer binomialverteilten Zufallsgröße überprüfen.','222222'],
 ['Bernoulli-Formel deuten','Rechnungen mit der Bernoulli-Formel im Sachzusammenhang interpretieren.','222222'],
 ['Intervallwahrscheinlichkeiten berechnen','Intervallwahrscheinlichkeiten der Binomialverteilung berechnen.','222222'],
 ['Histogramm der Einzelwahrscheinlichkeiten','Intervallwahrscheinlichkeiten mithilfe eines Histogramms der Einzelwahrscheinlichkeiten bestimmen.','222220'],
 ['Histogramm der kumulierten Wahrscheinlichkeiten','Intervallwahrscheinlichkeiten mithilfe eines Histogramms der kumulierten Wahrscheinlichkeiten bestimmen.','222210'],
 ['n, p oder k bestimmen','die Versuchsanzahl, die Trefferwahrscheinlichkeit oder eine Trefferanzahl so bestimmen, dass eine Intervallwahrscheinlichkeit eine vorgegebene Bedingung erfüllt.','221000'],
 ['Kenngrößen direkt berechnen','aus zwei der Größen Versuchsanzahl, Trefferwahrscheinlichkeit und Erwartungswert die übrigen Kenngrößen berechnen.','200000'],
 ['Kenngrößen aus σ berechnen','aus der Standardabweichung und der Trefferwahrscheinlichkeit oder dem Erwartungswert die übrigen Kenngrößen berechnen.','000000'],
 ['Umgebungen des Erwartungswerts','Wahrscheinlichkeiten für absolute, relative und Sigma-Umgebungen des Erwartungswerts berechnen.','000000']
].map(([t,k,s],i)=>({n:i+1,t,k,s:[...s].map(Number)}));
const JETZT=6;

// ---------- kleine Bilder (Kacheln) ----------
const kv=(fn,a,b,lo,hi,n=44)=>{let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?'L':'M')+(10+100*i/n).toFixed(1)+' '+(54-46*(fn(x)-lo)/(hi-lo)).toFixed(1)}return `<path d="${d}"/>`};
const px=(x,a,b)=>(10+100*(x-a)/(b-a)).toFixed(1),py=(y,lo,hi)=>(54-46*(y-lo)/(hi-lo)).toFixed(1);
const pt=(x,y)=>`<circle class="g" cx="${x}" cy="${y}" r="4.6"/>`;
const GRUND='<path class="d" d="M8 54H112"/>';
const bars=(v,hl=()=>0)=>{const w=100/v.length,mx=Math.max(...v);return v.map((h,i)=>`<rect class="${hl(i)?'f1':'f2'}" x="${(10+i*w+1).toFixed(1)}" y="${(54-44*h/mx).toFixed(1)}" width="${(w-2).toFixed(1)}" height="${(44*h/mx).toFixed(1)}" rx="1.5"/>`).join('')};
const binom=(n,p)=>{const r=[];let c=1;for(let k=0;k<=n;k++){r.push(c*p**k*(1-p)**(n-k));c=c*(n-k)/(k+1)}return r};
const kub=x=>x**3-6*x**2+9*x+1, kub1=x=>3*x**2-12*x+9;
const MINI={
 'Lineare Funktionen':()=>GRUND+kv(x=>.6*x+1,0,10,0,10)+kv(x=>-.5*x+8,0,10,0,10)+pt(px(70/11,0,10),py(.6*70/11+1,0,10)),
 'Quadratische Funktionen':()=>GRUND+kv(x=>8-.32*(x-5)**2,0,10,0,10)+pt(px(5,0,10),py(8,0,10)),
 'Differentialrechnung ganzrationaler Funktionen':()=>kv(kub,-.25,4.3,-1,7.6)+`<path class="d" d="M${px(.1,-.25,4.3)} ${py(5,-1,7.6)}H${px(1.9,-.25,4.3)}"/>`+pt(px(1,-.25,4.3),py(5,-1,7.6)),
 'Ganzrationale ökonomische Funktionen':()=>GRUND+kv(x=>-.4*x*x+4*x,0,10,0,11)+kv(x=>.5*x+2.5,0,10,0,11)+pt(px(.785,0,10),py(2.89,0,11))+pt(px(7.965,0,10),py(6.48,0,11)),
 'Ertragsgesetzliche Kostenfunktionen':()=>GRUND+kv(x=>.05*x**3-.75*x*x+4.5*x+2,0,10,0,24)+pt(px(5,0,10),py(12,0,24)),
 'Marktgleichgewicht – Grundlagen':()=>GRUND+kv(x=>-.5*x+10,0,14,0,11)+kv(x=>.5*x+2,0,14,0,11)+`<path class="d" d="M${px(8,0,14)} 54V${py(6,0,11)}H10"/>`+pt(px(8,0,14),py(6,0,11)),
 'Marktgleichgewicht – Vertiefung':()=>GRUND+kv(x=>10-.06*x*x,0,12,0,11)+kv(x=>.04*x*x+2,0,12,0,11)+`<path class="d" d="M${px(8.944,0,12)} 54V${py(5.2,0,11)}H10"/>`+pt(px(8.944,0,12),py(5.2,0,11)),
 'Produktlebenszyklus':()=>GRUND+kv(t=>6*t*Math.exp(-.5*t),0,12,0,5)+pt(px(2,0,12),py(12/Math.E,0,5)),
 'Regression':()=>GRUND+[[1,2.2],[2,3.4],[3,3.1],[4,4.9],[5,4.6],[6,6.3],[7,6.1],[8,7.9],[9,7.6]].map(([x,y])=>`<circle class="f1" cx="${px(x,0,10)}" cy="${py(y,0,10)}" r="2.8"/>`).join('')+`<path d="M${px(.3,0,10)} ${py(1.6,0,10)}L${px(9.7,0,10)} ${py(8.6,0,10)}"/>`,
 'Zufallsexperimente und Wahrscheinlichkeiten':()=>'<rect class="d" x="14" y="6" width="92" height="50" rx="3"/><circle cx="49" cy="31" r="19"/><circle cx="71" cy="31" r="19"/><path class="f2" d="M60 15.5a19 19 0 0 1 0 31a19 19 0 0 1 0-31z"/>',
 'Mehrstufige Zufallsexperimente':()=>'<path d="M16 31L54 17M16 31L54 45M54 17L102 9M54 17L102 24M54 45L102 38M54 45L102 53"/>'+[[16,31],[54,17],[54,45],[102,9],[102,24],[102,38]].map(([x,y])=>`<circle class="f1" cx="${x}" cy="${y}" r="3.6"/>`).join('')+pt(102,53),
 'Bedingte Wahrscheinlichkeiten':()=>'<rect class="f2" x="27" y="8" width="33" height="46"/><rect class="f1" x="27" y="8" width="33" height="23"/><path d="M27 8H93V54H27ZM60 8V54M27 31H93"/>',
 'Zufallsgrößen':()=>GRUND+bars([2,5,3,6,2,1],i=>i==3)+'<path class="d" d="M52 6V54"/>',
 'Binomialverteilung':()=>GRUND+bars(binom(12,.4),i=>i>=3&&i<=6),
 'Hypothesentests':()=>GRUND+bars(binom(14,.5),i=>i<=3||i>=11),
 'Lineare Gleichungssysteme':()=>'<path d="M12 48L108 14M12 12L108 50M40 58L78 4"/>'+pt(60,31),
 'Matrizenrechnung':()=>'<path d="M36 8H28V54H36M84 8H92V54H84"/>'+[0,1,2].map(i=>[0,1,2].map(j=>`<circle class="${i==j?'f1':'f2'}" cx="${44+j*16}" cy="${15+i*16}" r="4.4"/>`).join('')).join(''),
 'Mehrstufige Produktionsprozesse':()=>'<path class="d" d="M20 18L60 10M20 18L60 31M20 44L60 31M20 44L60 52M60 10L100 20M60 31L100 20M60 31L100 42M60 52L100 42"/>'+[[20,18],[20,44],[60,10],[60,31],[60,52]].map(([x,y])=>`<circle class="f1" cx="${x}" cy="${y}" r="5"/>`).join('')+pt(100,20)+pt(100,42),
 'Zinseszinsrechnung':()=>GRUND+kv(x=>1.25**x,0,8,0,6.2)+pt(px(8,0,8),py(1.25**8,0,6.2)),
 'Rentenrechnung':()=>GRUND+bars([1,2.05,3.15,4.31,5.53,6.8,8.14],i=>i==6),
 'Tilgungsrechnung':()=>GRUND+bars([10,9.17,8.3,7.4,6.46,5.49,4.47,3.42,2.33,1.19],i=>i==0)};
const mini=n=>`<svg class="mini" viewBox="0 0 120 62" aria-hidden="true">${(MINI[n]||MINI['Lineare Funktionen'])()}</svg>`;

// ---------- große Koordinatensysteme ----------
function koord({x0,x1,y0,y1,dx,dy,w=560,h=340,xl='x',yl='y'}){const L=44,R=16,T=18,B=36;
 const X=x=>+(L+(x-x0)/(x1-x0)*(w-L-R)).toFixed(1),Y=y=>+(h-B-(y-y0)/(y1-y0)*(h-T-B)).toFixed(1);let g='',t='';
 for(let x=Math.ceil(x0/dx)*dx;x<=x1+1e-9;x+=dx){g+=`<path class="gitter" d="M${X(x)} ${T}V${h-B}"/>`;t+=`<text x="${X(x)}" y="${h-B+19}" text-anchor="middle">${zahl(x)}</text>`}
 for(let y=Math.ceil(y0/dy)*dy;y<=y1+1e-9;y+=dy){g+=`<path class="gitter" d="M${L} ${Y(y)}H${w-R}"/>`;t+=`<text x="${L-9}" y="${Y(y)+4.5}" text-anchor="end">${zahl(y)}</text>`}
 const ax=`<path class="achse" d="M${L} ${Y(Math.max(0,y0))}H${w-R}M${X(Math.max(0,x0))} ${T}V${h-B}"/><text x="${w-R}" y="${Y(Math.max(0,y0))-8}" text-anchor="end">${xl}</text><text x="${X(Math.max(0,x0))+9}" y="${T+6}">${yl}</text>`;
 return {X,Y,w,h,grund:g+ax+t,clip:`<clipPath id="feld"><rect x="${L}" y="${T}" width="${w-L-R}" height="${h-T-B}"/></clipPath>`}}
const pfad=(K,fn,a,b,n=80)=>{let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?'L':'M')+K.X(x)+' '+K.Y(fn(x))}return d};

function tangentenbild(x0){const K=koord({x0:-.5,x1:4.5,y0:-1,y1:7,dx:1,dy:1});const y=kub(x0),s=kub1(x0),b=1.1/Math.sqrt(1+s*s)+.25;
 return `<svg class="bild-g" viewBox="0 0 ${K.w} ${K.h}" role="img" aria-label="Graph von f mit Tangente an der Stelle ${zahl(x0,1)}"><defs>${K.clip}</defs>${K.grund}<g clip-path="url(#feld)"><path class="kurve" d="${pfad(K,kub,-.5,4.5)}"/><path class="tang" d="M${K.X(x0-b)} ${K.Y(y-s*b)}L${K.X(x0+b)} ${K.Y(y+s*b)}"/></g><circle class="pkt" cx="${K.X(x0)}" cy="${K.Y(y)}" r="8"/></svg>`}
function marktbild(){const K=koord({x0:0,x1:16,y0:0,y1:11,dx:2,dy:2,xl:'x in ME',yl:'p in GE/ME'});
 return `<svg class="bild-g" viewBox="0 0 ${K.w} ${K.h}" role="img" aria-label="Angebots- und Nachfragegerade mit Mindestpreis 8">${K.grund}<path class="hilfe" d="M${K.X(0)} ${K.Y(8)}H${K.X(16)}"/><path class="kurve" d="M${K.X(0)} ${K.Y(10)}L${K.X(16)} ${K.Y(2)}"/><path class="kurve zwei" d="M${K.X(0)} ${K.Y(2)}L${K.X(16)} ${K.Y(10)}"/><path class="spanne" d="M${K.X(4)} ${K.Y(8)}H${K.X(12)}"/><circle class="pkt" cx="${K.X(8)}" cy="${K.Y(6)}" r="8"/><text class="name" x="${K.X(12.6)}" y="${K.Y(3.7)-14}">Nachfrage</text><text class="name" x="${K.X(13.4)}" y="${K.Y(8.7)-14}" text-anchor="end">Angebot</text><text class="name" x="${K.X(8)}" y="${K.Y(6)+26}" text-anchor="middle">G(8 | 6)</text><text x="${K.X(8)}" y="${K.Y(8)-11}" text-anchor="middle">Überschuss</text></svg>`}

// ---------- Eingabefeld ----------
const feld=(l,name,v='',z='',st=2,fest=false)=>`<span class="f ${z}"><input id="f-${name}" data-l="${l}" value="${v}" inputmode="decimal" autocomplete="off" aria-label="${name}"><button data-auge aria-label="Lösung zeigen">${ic('eye')}</button><b>${zahl(l,st,fest)}</b></span>`;

// ---------- Training: Tilgungsplan ----------
const TIPPS=[['Zinssatz aus Restschuld am Jahresanfang und Zinsen','$p=\\frac{Z_k}{RK_{k-1}}\\cdot 100$'],['Zinsen aus Restschuld am Jahresanfang und Zinssatz','$Z_k=RK_{k-1}\\cdot\\frac{p}{100}$'],['Tilgung aus Annuität und Zinsen','$T_k=A-Z_k$'],['Annuität aus Zinsen und Tilgung','$A=Z_k+T_k$'],['Restschuld am Jahresende','$RK_k=RK_{k-1}-T_k$']];
const PLANKOPF='<tr><th>Jahr</th><th>Restschuld<br>Jahresanfang</th><th>Zinsen</th><th>Tilgung</th><th>Annuität</th><th>Restschuld<br>Jahresende</th></tr>';

// ---------- Test: Matrizenrechnung, Check 3 ----------
const FRAGEN=[
 ['Wann ist das Produkt $AB$ definiert?',[['Zeilenzahl von $A$ = Spaltenzahl von $B$','Äußere statt innere Dimensionen verglichen'],['Spaltenzahl von $A$ = Zeilenzahl von $B$',0],['$A$ und $B$ haben dieselbe Dimension','Unnötig gleiche Dimensionen verlangt'],['$A$ und $B$ sind quadratisch','Unnötig quadratische Matrizen verlangt']]],
 ['$A$ hat die Dimension $2\\times3$, $B$ die Dimension $3\\times4$. Welche Dimension hat $AB$?',[['$3\\times3$','Innere Dimensionen als Ergebnis verwendet'],['$4\\times2$','Äußere Dimensionen vertauscht'],['$2\\times4$',0],['$2\\times3$','Dimension des ersten Faktors übernommen']]],
 ['$A$ ist eine $2\\times3$-Matrix und $B$ eine $2\\times2$-Matrix. Welche Aussage zu $AB$ stimmt?',[['$AB$ ist nicht definiert.',0],['$AB$ hat die Dimension $2\\times2$.','Nicht übereinstimmende innere Dimensionen übersehen'],['$AB$ hat die Dimension $3\\times2$.','Äußere Dimensionen trotz undefiniertem Produkt verwendet'],['$AB$ hat die Dimension $2\\times3$.','Dimension von $A$ trotz undefiniertem Produkt übernommen']]],
 ['Für $A=\\begin{pmatrix}1&2\\end{pmatrix}$ und $B=\\begin{pmatrix}3\\\\4\\end{pmatrix}$: Wie groß ist $AB$?',[['$10$','Einträge nur addiert'],['$8$','Nur zweites Produkt berücksichtigt'],['$11$',0],['$\\begin{pmatrix}3&8\\end{pmatrix}$','Elementweise Produkte nicht zum Skalarprodukt addiert']]]];

// ---------- Recall: Binomialverteilung, Check 7 ----------
const MERK=[['Erwartungswert','$\\mu=n\\cdot p$'],['Standardabweichung','$\\sigma=\\sqrt{n\\cdot p\\cdot (1-p)}$'],['Beachte','fehlende Größe zuerst aus $\\mu=n\\cdot p$, danach $\\sigma$']];
const ABRUF=[['μ = n · p','ok','Richtig.',''],['σ = n · p · (1 − p)','halb','Teilweise richtig.','Das ist die Varianz. Für die Standardabweichung fehlt die Wurzel.'],['erst σ ausrechnen, dann den Rest','no','Nicht richtig.','Umgekehrt: erst die fehlende Größe aus $\\mu=n\\cdot p$ bestimmen, danach $\\sigma$.']];

// ---------- Feynman: Marktgleichgewicht, Check 3 ----------
const FEYN=[
 ['Erkläre, warum bei diesem Mindestpreis ein Angebotsüberschuss entsteht.','Bei 8 GE lohnt sich das Produzieren, deshalb bieten die Hersteller 12 ME an. Den Käufern ist das zu teuer, sie wollen nur 4 ME. Also bleiben 8 ME liegen.','ok','Richtig.','Du begründest beide Marktseiten und nennst den Überschuss von 8 ME.'],
 ['Erkläre, woran du am Diagramm erkennst, welche Art von Überschuss vorliegt.','Man schaut, welche Gerade auf der Höhe des Preises weiter rechts liegt.','halb','Teilweise richtig.','Sag noch, was daraus folgt: Liegt der Preis über dem Gleichgewichtspreis, liegt die Angebotsgerade weiter rechts. Dann ist es ein Angebotsüberschuss.']];

// ---------- Rechner ----------
const TASTEN='sin cos tan ( ) x² √ ^ ln log 7 8 9 ⌫ C 4 5 6 · : 1 2 3 + − 0 , π e ='.split(' ');
const NAMEN={'⌫':'Zeichen löschen',C:'Alles löschen','=':'Berechnen','√':'Wurzel','·':'mal',':':'geteilt','^':'hoch'};
let LOG=['41504,32·0,04','6164,55−1660,17','41504,32−4504,38'];
function rechne(s){const T=s.replace(/[\s\u00a0]/g,'').replace(/,/g,'.').replace(/−/g,'-').match(/\d+\.?\d*|\.\d+|sin|cos|tan|ln|log|[-+·*:/^()²√πe]|./g)||[];let i=0;if(T[0]===undefined)return NaN;
 const fn={sin:Math.sin,cos:Math.cos,tan:Math.tan,ln:Math.log,log:Math.log10,'√':Math.sqrt};
 const start=t=>t!==undefined&&(/^[\d.(πe√]/.test(t)||t in fn);
 const summe=()=>{let a=prod();while(T[i]=='+'||T[i]=='-')a=T[i++]=='+'?a+prod():a-prod();return a};
 const prod=()=>{let a=vor();for(;;){if(/^[·*]$/.test(T[i]||'')){i++;a*=vor()}else if(/^[:/]$/.test(T[i]||'')){i++;a/=vor()}else if(start(T[i]))a*=hoch();else return a}};
 const vor=()=>T[i]=='-'?(i++,-vor()):T[i]=='+'?(i++,vor()):hoch();
 const hoch=()=>{let a=atom();while(T[i]=='²'){i++;a*=a}if(T[i]=='^'){i++;a=a**vor()}return a};
 const atom=()=>{const t=T[i++];if(t in fn)return fn[t](atom());if(t=='('){const a=summe();if(T[i]==')')i++;return a}if(t=='π')return Math.PI;if(t=='e')return Math.E;return /^[\d.]+$/.test(t||'')?Number(t):NaN};
 const r=summe();return i<T.length?NaN:r}
const ergebnis=s=>{const r=rechne(s);return Number.isFinite(r)?'= '+zahl(r,6):''};
