// Gemeinsame Bilder und Daten: Gebiete mit Lernbereichen (Beispielstand), Kachelbilder, Checkbilder
const GEBIETE=[
 {k:'analysis',n:'Analysis',lb:[['Lineare Funktionen',10,60],['Quadratische Funktionen',12,44],['Differentialrechnung ganzrationaler Funktionen',15,58],['Ganzrationale ökonomische Funktionen',6,14],['Ertragsgesetzliche Kostenfunktionen',6,0],['Marktgleichgewicht – Grundlagen',3,0],['Marktgleichgewicht – Vertiefung',6,0],['Produktlebenszyklus',5,0],['Regression',4,0]]},
 {k:'stochastik',n:'Stochastik',lb:[['Zufallsexperimente und Wahrscheinlichkeiten',6,36],['Mehrstufige Zufallsexperimente',5,30],['Bedingte Wahrscheinlichkeiten',7,33],['Zufallsgrößen',5,12],['Binomialverteilung',9,30],['Hypothesentests',3,0]]},
 {k:'la',n:'Lineare Algebra',lb:[['Lineare Gleichungssysteme',5,30],['Matrizenrechnung',6,21],['Mehrstufige Produktionsprozesse',6,0]]},
 {k:'finanz',n:'Finanzmathematik',lb:[['Zinseszinsrechnung',4,24],['Rentenrechnung',6,20],['Tilgungsrechnung',7,12]]}];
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

let checkbild;
{const P=(a,d,e,x0=0,x1=100)=>{let s='';for(let x=x0;x<=x1;x+=4)s+=(s?'L':'M')+x+' '+(e+a*(x-d)*(x-d)).toFixed(1);return `<path d="${s}"/>`};
const k=(x,y)=>`<circle cx="${x}" cy="${y}" r="5"/>`,ax='<path class="d" d="M0 52H100"/>';
const BILD=['<path class="d" d="M10 62V56M30 62V48M50 62V36M70 62V20M90 62V2"/>'+P(-.0085,0,62),P(-.03,30,60)+P(.03,72,8),'<path class="d" d="M50 0V70"/>'+P(-.028,50,60)+k(50,60),'<path class="d" d="M0 24H100M25 4V66M50 4V66M75 4V66M0 4H100V66H0Z"/>'+k(12,46)+k(37,46)+k(62,46)+k(87,46),ax+P(-.028,50,66)+k(28,52)+k(72,52),ax+'<path d="M20 12V52M80 12V52" class="d"/>'+P(.03,50,25)+k(20,52)+k(80,52),P(-.025,40,60)+'<path class="d" d="M72 70V34.4H0"/>'+k(72,34.4),P(-.028,40,62)+'<path d="M0 50L100 14"/>'+k(18.8,43.2)+k(74,23.4),P(.028,50,10)+k(50,10)+'<path class="d" d="M50 10V70"/>',P(-.028,50,62)+k(14,25.7)+k(50,62)+k(78,40),P(.026,50,12,4,96)+'<path d="M0 67H100"/>',P(.026,50,14)+k(50,14)+'<path class="d" d="M20 14H80"/>'];
checkbild=n=>`<svg viewBox="-6 -4 112 78" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${BILD[n-1].replace(/<circle/g,'<circle class="pkt"')}</g></svg>`;}
