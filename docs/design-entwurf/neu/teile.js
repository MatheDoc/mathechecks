// Gemeinsame Inhalte und Bausteine. Die Richtungen bauen daraus eigene Seiten.
const D = {}; let seite="uebersicht";
const SEITEN = {start:'Startseite',uebersicht:'Übersicht',skript:'Skript',warmup:'Warm-up',training:'Training',feynman:'Feynman',rechner:'Rechner'};
const MODULE = ['Video','Warm-up','Training','Test','Recall','Feynman'];
const ZIEL = {'Warm-up':'warmup',Training:'training',Feynman:'feynman'};
const CHECKS = [
 ['Quadratische Zusammenhänge erkennen','222222'],['Graphen zuordnen','222222'],['Gleichung aus dem Graphen','222220'],
 ['Wertetabelle und Gleichung','222200'],['Nullstellen mit der pq-Formel','222222'],['Nullstellen ohne pq-Formel','222210'],
 ['Funktionswerte und Punktprobe','222200'],['Schnittpunkte','222100'],['Scheitelpunktform und faktorisierte Form','221000'],
 ['Gleichung aufstellen','221000'],['Bögen und Flugbahnen','210000'],['Optimierung','210000']
].map(([t,s],i)=>({n:i+1,t,s:[...s].map(Number)}));
// Kompetenzen aus _data/checks.json (Ich kann …)
[
 "quadratische, lineare und andere Zusammenhänge an Funktionsterm, Wertetabelle und Sachsituation unterscheiden.",
 "Graphen quadratischer Funktionen den zugehörigen Funktionsgleichungen zuordnen.",
 "die Gleichung einer quadratischen Funktion aus ihrem Graphen in Scheitelpunktform und in faktorisierter Form angeben.",
 "Wertetabellen quadratischer Funktionen aus der Gleichung erstellen und aus einer Wertetabelle mit Scheitelpunkt oder Nullstellen die Gleichung bestimmen.",
 "die Nullstellen einer quadratischen Funktion in Normalform mit der pq-Formel berechnen.",
 "die Nullstellen quadratischer Funktionen in faktorisierter Form, in Scheitelpunktform und in den Sonderfällen ohne $x$-Glied oder ohne Absolutglied ohne pq-Formel bestimmen und den schnellsten Lösungsweg wählen.",
 "Funktionswerte quadratischer Funktionen berechnen, alle Stellen zu einem gegebenen Funktionswert bestimmen und die Lage eines Punktes zum Graphen angeben.",
 "die Schnittpunkte einer Parabel mit einer Geraden oder einer weiteren Parabel berechnen.",
 "den Scheitelpunkt einer quadratischen Funktion bestimmen und zwischen Normalform, Scheitelpunktform und faktorisierter Form umwandeln.",
 "aus Scheitelpunkt, Nullstellen oder drei Punkten die Gleichung einer quadratischen Funktion bestimmen.",
 "Bögen, Flugbahnen und ähnliche Formen in einem vorgegebenen Koordinatensystem durch eine quadratische Funktion beschreiben und Fragen zu Höhen und Breiten beantworten.",
 "in Sachsituationen eine quadratische Zielfunktion aufstellen oder verwenden und mithilfe des Scheitelpunkts einen größten oder kleinsten Wert bestimmen."
].forEach((k,i)=>CHECKS[i].k=k);
const GRUPPEN = [['Quadratische Zusammenhänge',1,1],['Darstellungsformen',2,4],['Nullstellen',5,6],['Rechnen mit quadratischen Funktionen',7,10],['Anwendungen',11,12]];
const FERTIG = CHECKS.reduce((a,c)=>a+c.s.filter(s=>s==2).length,0), ALLE = CHECKS.length*6;
const STAND = ['offen','begonnen','fertig'];
const TIPPS = [['Zielgröße','Größe festlegen, die möglichst groß oder klein werden soll'],['Zielfunktion','Zielgröße in Abhängigkeit von einer Variablen ausdrücken, Nebenbedingung einsetzen'],['Scheitelpunkt','Scheitelstelle $d=-\\frac{b}{2a}$ oder quadratische Ergänzung'],['Antwort','beide Größen angeben, Ergebnis im Sachzusammenhang deuten']];
const FEYN = ['Jemand behauptet: „Das größte Beet ist immer quadratisch.“ Erkläre, warum das an der Hauswand nicht stimmt.','Erkläre, woran du an der Zielfunktion erkennst, ob der Scheitelpunkt den größten oder den kleinsten Wert liefert.'];
const ANTW = ['An der Hauswand braucht man keinen Zaun. Deshalb lohnt es sich, die Seite an der Wand länger zu machen als die beiden anderen.','Man schaut auf den Faktor vor x². Wenn er negativ ist, hat man den größten Wert.'];
const URTEIL = [['ok','Richtig','Du nennst den entscheidenden Grund: Die Wandseite kostet keinen Zaun.'],['halb','Teilweise richtig','Der Fall $a>0$ fehlt noch, und warum das Vorzeichen entscheidet: Es bestimmt, wie die Parabel geöffnet ist.']];

const tex=(s,d)=>window.katex?katex.renderToString(s,{displayMode:!!d,throwOnError:false}):s;
const m=s=>s.replace(/\$([^$]+)\$/g,(_,t)=>`<span class="nb">${tex(t)}</span>`);
const F=s=>`<div class="formel">${tex(s,1)}</div>`;
const zahl=(z,st=2)=>{const r=Math.round(z*10**st)/10**st;let [g,n]=String(Math.abs(r)).split('.');if(g.length>3)g=g.replace(/\B(?=(\d{3})+$)/g,'\u00a0');return (r<0?'−':'')+g+(n?','+n:'')};
const lies=s=>{const t=s.replace(/[\s\u00a0]/g,'').replace('−','-').replace(',','.');return t===''?NaN:Number(t)};
const go=(p,t,k='')=>`<button class="${k}" data-go="${p}"${p==seite?' aria-current="page"':''}>${t}</button>`;
const mod=(n,t,k='')=>ZIEL[n]?go(ZIEL[n],t,k):`<span class="${k}" title="im Entwurf nicht ausgearbeitet">${t}</span>`;
const AUGE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const feld=(l,name,v='',{t=.01,st=2}={})=>`<span class="f"><input id="f-${name}" data-l="${l}" data-t="${t}" value="${v}" inputmode="text" autocomplete="off" aria-label="${name}"><button data-auge aria-label="Lösung zeigen">${AUGE}</button><b>${zahl(l,st)}</b></span>`;

// Beet an der Hauswand; t = Zaunlänge, x = Tiefe
function beet(t,x,frei){const s=350/t,b=(t-2*x)*s,h=x*s,l=210-b/2;let p='';
 for(let j=0;j<Math.floor(h/24);j++)for(let i=0;i<Math.floor(b/24);i++)p+=`<circle cx="${l+(b-(Math.floor(b/24)-1)*24)/2+i*24}" cy="${44+(h-(Math.floor(h/24)-1)*24)/2+j*24}" r="4.5"/>`;
 return `<svg viewBox="0 0 420 ${frei?72+h:240}" role="img" aria-label="Beet an der Hauswand, von oben gesehen"><rect x="0" y="40" width="420" height="230" fill="var(--boden)"/><rect x="0" y="0" width="420" height="40" fill="var(--wand)"/><path d="M0 20H420M35 0V20M105 0V20M175 0V20M245 0V20M315 0V20M385 0V20M0 20V40M70 20V40M140 20V40M210 20V40M280 20V40M350 20V40" stroke="var(--fuge)" stroke-width="1.5"/><rect x="${l}" y="44" width="${b}" height="${h}" fill="var(--beet)"/><g fill="var(--pfl)">${p}</g><path d="M${l} 42V${44+h}H${l+b}V42" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/><text x="${Math.max(l-8,46)}" y="${Math.max(48+h/2,62)}" text-anchor="end" class="${frei?'gr':''}">${frei?'x':zahl(x)+' m'}</text><text x="210" y="${(frei?69:63)+h}" text-anchor="middle" class="${frei?'gr':''}">${frei?'50 − 2x':zahl(t-2*x)+' m'}</text></svg>`}
function kurve(t,x,punkt=true){const X=v=>44+v/(t/2)*356,ym=t*t/8*1.12,Y=v=>232-v/ym*216,A=v=>v*(t-2*v),dy=t>45?100:50;let d='',g='';
 for(let i=0;i<=60;i++){const v=i/60*t/2;d+=(i?'L':'M')+X(v).toFixed(1)+' '+Y(A(v)).toFixed(1)}
 for(let v=0;v<=t/2;v+=5)g+=`<path d="M${X(v)} 16V232"/>`;for(let v=0;v<ym;v+=dy)g+=`<path d="M44 ${Y(v)}H400"/>`;
 let z='';for(let v=0;v<=t/2;v+=5)z+=`<text x="${X(v)}" y="250" text-anchor="middle">${v}</text>`;for(let v=dy;v<ym;v+=dy)z+=`<text x="38" y="${Y(v)+4}" text-anchor="end">${v}</text>`;
 return `<svg viewBox="0 0 420 274" role="img" aria-label="Graph des Flächeninhalts"><g stroke="var(--line)">${g}</g><path d="M44 10V232H408" fill="none" stroke="var(--ink)" stroke-width="1.5"/>${z}<text x="52" y="14">A(x) in m²</text><text x="404" y="269" text-anchor="end">x in m</text><path d="${d}" fill="none" stroke="var(--kurve)" stroke-width="3.5"/>${punkt?`<path d="M${X(x)} 232V${Y(A(x))}H44" fill="none" stroke="var(--ink)" stroke-dasharray="4 4"/><circle cx="${X(x)}" cy="${Y(A(x))}" r="7" fill="var(--ink)" stroke="var(--bg)" stroke-width="2"/>`:''}</svg>`}
const labor=(x=6)=>`<div class="lab" data-lab><div class="lab-bild"><div data-beet>${beet(40,x)}</div><div data-kurve>${kurve(40,x)}</div></div><label><span>Tiefe ${m('$x$')}</span><input id="tiefe" type="range" min="1" max="19" step="0.5" value="${x}"><output>${zahl(x)} m, ${zahl(x*(40-2*x))} m²</output></label></div>`;

// Rechner
const TASTEN='sin cos tan ( ) x² √ ^ ln log 7 8 9 ⌫ C 4 5 6 · : 1 2 3 + − 0 , π e ='.split(' ');
const NAMEN={'⌫':'Zeichen löschen',C:'Alles löschen','=':'Berechnen','√':'Wurzel','·':'mal',':':'geteilt','^':'hoch'};
const tasten=()=>`<div class="tasten">${TASTEN.map(k=>`<button data-k="${k}" ${NAMEN[k]?`aria-label="${NAMEN[k]}"`:''} class="${/^[\d,]$/.test(k)?'z':k=='='?'gleich':/[C⌫]/.test(k)?'weg':/^[·:+−]$/.test(k)?'op':'fn'}">${k}</button>`).join('')}</div>`;
let LOG=[];
const verlauf=()=>`<ol class="verlauf" id="verlauf">${LOG.map(z=>`<li><span>${z}</span><b>= ${zahl(rechne(z),6)}</b></li>`).join('')}</ol>`;
let EIN='';
const eingabe=()=>`<input id="ein" aria-label="Rechnung" autocomplete="off" value="${EIN}"><p id="aus" aria-live="polite">= ${zahl(rechne(EIN),6)}</p>`;
const MODI=['Verlauf','Operationen','Gleichungssystem','Binomialverteilung','Graph','Matrizen'];
const modi=()=>`<div class="modi scroll">${MODI.map((x,i)=>`<span ${i?'title="im Entwurf nicht ausgearbeitet"':'aria-current="true"'}>${x}</span>`).join('')}</div>`;
function rechne(s){const T=s.replace(/[\s\u00a0]/g,'').replace(/,/g,'.').replace(/−/g,'-').match(/\d+\.?\d*|\.\d+|sin|cos|tan|ln|log|[-+·*:/^()²√πe]|./g)||[];let i=0;const P=T[0]===undefined;if(P)return NaN;
 const fn={sin:Math.sin,cos:Math.cos,tan:Math.tan,ln:Math.log,log:Math.log10,'√':Math.sqrt};
 const start=t=>t!==undefined&&(/^[\d.(πe√]/.test(t)||t in fn);
 const summe=()=>{let a=prod();while(T[i]=='+'||T[i]=='-')a=T[i++]=='+'?a+prod():a-prod();return a};
 const prod=()=>{let a=vor();for(;;){if(/^[·*]$/.test(T[i]||'')){i++;a*=vor()}else if(/^[:/]$/.test(T[i]||'')){i++;a/=vor()}else if(start(T[i]))a*=hoch();else return a}};
 const vor=()=>T[i]=='-'?(i++,-vor()):T[i]=='+'?(i++,vor()):hoch();
 const hoch=()=>{let a=atom();while(T[i]=='²'){i++;a*=a}if(T[i]=='^'){i++;a=a**vor()}return a};
 const atom=()=>{const t=T[i++];if(t in fn)return fn[t](atom());if(t=='('){const a=summe();if(T[i]==')')i++;return a}if(t=='π')return Math.PI;if(t=='e')return Math.E;return /^[\d.]+$/.test(t||'')?Number(t):NaN};
 const r=summe();return i<T.length?NaN:r}
const urteil=i=>`<div class="urteil ${URTEIL[i][0]}"><b>${URTEIL[i][1]}</b><p>${m(URTEIL[i][2])}</p></div>`;
const frei=i=>`<textarea id="erkl-${i}" rows="4" data-erkl aria-label="Deine Erklärung">${ANTW[i]}</textarea>`;
const wahl=()=>['$x=10$','$x=20$','$x=200$'].map((t,i)=>`<button data-wahl="${i}">${m(t)}</button>`).join('');
const RUECK=['Schieb die Tiefe hin und her und beobachte den Punkt.','Richtig. Bei $x=10$ m ist das Beet mit 200\u00a0m² am größten.','Gesucht ist die Stelle des höchsten Punkts, nicht seine Höhe.','Bei $x=20$ bleibt für die Seite an der Wand nichts mehr übrig.'];
