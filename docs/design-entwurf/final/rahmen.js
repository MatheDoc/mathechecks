// Rahmen (Leiste, Kopf, Werkzeuge), Startseite, Übersicht, Adressen und alle Klicks
{const R=document.documentElement,app=document.getElementById('app'),v=document.getElementById('vorschau'),$=(s,e=app)=>e.querySelector(s),$$=(s,e=app)=>[...e.querySelectorAll(s)];
Object.assign(SEITEN,{video:'Video',warmup:'Warm-Up',training:'Training',test:'Test',recall:'Recall',feynman:'Feynman',skript:'Skript'});
const KEY={Video:'video','Warm-Up':'warmup',Training:'training',Test:'test',Recall:'recall',Feynman:'feynman'},TYPEN={check:'Aufgabe zum Check',diagramm:'Diagramm',baum:'Baumdiagramm',text:'Viel Text'};
const QF='Quadratische Funktionen',BREIT=1600,OBEN=900;
let wunsch=null,oben=false; // wunsch: vom Nutzer auf- oder zugeklappt, sonst entscheidet die Breite
const fremd=()=>seite=='training'&&typ!='check',ort=()=>fremd()?{lb:A().lb,n:A().n,liste:LISTE[A().lb]}:{lb:QF,n:CHECK,liste:CHECKS};
const nochNicht=t=>`data-nix="${t||'Im Entwurf nicht ausgearbeitet.'}"`;
const LOGO='<img src="logo.svg" alt=""><span>MatheChecks</span>';
const menue=()=>`<nav aria-label="Lernen"><p>Lernen</p><ul class="wege"><li><button data-zu="start" ${seite=='start'?'aria-current="page"':''}>${ic('house')}Startseite</button></li>${AUSSER.map(([i,t])=>`<li><button ${nochNicht()}>${ic(i)}${t}</button></li>`).join('')}</ul></nav>${seite=='start'?`<nav aria-label="Gebiete"><p>Gebiete</p><ul class="wege">${GEBIETE.map(g=>`<li><button ${nochNicht()}><i class="tupf" style="background:var(--g-${g.k})"></i>${g.n}</button></li>`).join('')}</ul></nav>`:`<nav aria-label="Analysis"><p>Analysis</p><ul class="wege">${GEBIETE[0].lb.map(([n])=>`<li><button ${n==QF?'data-zu="uebersicht" aria-current="page"':nochNicht('Ausgearbeitet ist nur „Quadratische Funktionen“.')}>${n}</button></li>`).join('')}</ul></nav>`}`;
const checks=()=>{const o=ort(),f=o.liste.reduce((s,c)=>s+c.s.filter(x=>x==2).length,0),a=o.liste.length*6;return `<div class="lbk">${ring(Math.round(f/a*100))}<div><b>${o.lb}</b><small>${f} von ${a} Modulen fertig</small></div></div><nav aria-label="Checks"><ol class="cliste">${o.liste.map(c=>`<li><button ${fremd()?c.n==o.n?'':nochNicht(`Aus „${o.lb}“ ist nur Check ${o.n} ausgearbeitet.`):`data-check="${c.n}"`} aria-label="Check ${c.n}: ${c.t}" ${c.n==o.n?'aria-current="true"':''}><b>${c.n}</b><em>${c.t}</em><i class="str">${c.s.map(s=>`<u class="s${s}"></u>`).join('')}</i></button></li>`).join('')}</ol></nav>`};
const istModul=()=>seite!='start'&&seite!='uebersicht';
const rahmen=(links,inhalt)=>`<div class="rahmen ${istModul()?'':'ohnewerk'}"><aside class="leiste"><div class="halt"><div class="kopfz"><button class="marke" data-zu="start" aria-label="MatheChecks, zur Startseite">${LOGO}</button><button class="lauf" data-leiste>${ic(istModul()?'list-ol':'bars')}<span>${istModul()?'Checks':'Menü'}</span></button></div><div class="sinh">${links}</div></div></aside><div class="schleier" data-zuklappen></div><div class="mitte">${inhalt}</div></div>`;
const werk=()=>`${werkzeugKnoepfe(1)}<button data-zu="skript" ${seite=='skript'?'aria-current="page"':''}>${ic('book-open')}<span>Skript</span></button>`;
const modulseite=()=>{const o=ort(),c=o.liste[o.n-1];return rahmen(checks(),`<header class="mk"><div><p class="pfad"><button data-zu="uebersicht">${ic('arrow-left')}${QF}</button><span>${fremd()?'Beispielaufgabe aus: '+o.lb:'Check '+o.n}</span></p><h1>${c.t}</h1></div><nav aria-label="Module">${MODULE.map((x,i)=>`<button class="mw s${c.s[i]}" data-zu="${KEY[x]}" ${KEY[x]==seite?'aria-current="page"':''}>${ic(MIC[x])}<span>${x}</span></button>`).join('')}</nav></header>
<main class="buehne ${BLATT?'offen':''}"><div class="cq">${MODUL[seite]()}</div><aside class="blatt" id="blatt" aria-label="Werkzeug">${blattHtml()}</aside><div class="werkz">${werk()}</div></main>`)};

// Karopapier mit Parabel
const band=inhalt=>{let g='';for(let x=0;x<=900;x+=36)g+=`M${x} 0V360`;for(let y=0;y<=360;y+=36)g+=`M0 ${y}H900`;const Y=x=>(54+(x-540)*(x-540)/324).toFixed(1);let d='';for(let x=216;x<=864;x+=12)d+=(d?'L':'M')+x+' '+Y(x);
 return `<section class="band"><svg class="papier" viewBox="0 0 900 360" preserveAspectRatio="xMaxYMin slice" aria-hidden="true"><path d="${g}" stroke="var(--karo)" fill="none"/><path d="${d}L864 360H216Z" fill="var(--leistef2)"/><path d="M180 288H900M540 0V360" stroke="var(--karo2)" stroke-width="2"/><path d="${d}" fill="none" stroke="var(--hauch)" stroke-width="7" stroke-linecap="round"/><circle cx="265" cy="288" r="9" fill="#fff"/><circle cx="815" cy="288" r="9" fill="#fff"/><circle cx="540" cy="54" r="12" fill="var(--signal)" stroke="var(--leistef)" stroke-width="5"/></svg><div class="bandt">${inhalt}</div></section>`};
const lbKnopf=(n,t,a='')=>`<button ${n==QF?'data-zu="uebersicht"':nochNicht('Ausgearbeitet ist nur „Quadratische Funktionen“.')} ${a}>${t}</button>`;
const QM={2:[92,88,100,84,96,81,90],1:[55,65,40,72]};
const zelle=(c,n,i)=>{const s=c.s[i],q=i==0||i>5?'–':s?QM[s][(c.n*3+i*5)%QM[s].length]:'',z=typeof q=='number',ziel=KEY[n]||(n=='Skript'?'skript':'');
 return `<button class="mz" ${ziel?`data-check="${c.n}" data-modul="${ziel}"`:nochNicht('Das Arbeitsblatt ist im Entwurf nicht ausgearbeitet.')} aria-label="${n} zu Check ${c.n}: ${c.t}${z?`, Quote ${q} %`:''}">${ic(MIC[n]||{Skript:'book-open',Arbeitsblatt:'file-lines'}[n])}<span class="na">${n=='Arbeitsblatt'?'Blatt':n}</span><span class="qu ${z?q>=80?'gut':q>=50?'mittel':'schwach':''}">${z?q+'\u00a0%':q}</span></button>`};
const SP=[...MODULE,'Skript','Arbeitsblatt'];
const BAU={
start:()=>rahmen(menue(),`${band(`<h1>Mathe checken.</h1><p>${SATZ}</p><div class="wt"><span><b>Check 12: Optimierung</b><small>Warm-Up angefangen</small></span><button class="haupt signal" data-check="12" data-modul="warmup">Weiter</button></div>`)}
<main class="start"><section><h2>Deine Lernbereiche</h2><ul class="lbs">${MEINE.map(l=>`<li>${lbKnopf(l.n,`<span class="bild">${mini(l.n)}</span><span class="tx"><b>${l.n}</b><small>${l.c} Checks</small></span><span class="fs"><i><u style="width:${l.p}%"></u></i><small>${l.p}\u00a0%</small></span>`,`style="--g:var(--g-${l.g})"`)}</li>`).join('')}</ul></section><section><h2>Alle Gebiete</h2><div class="geb">${GEBIETE.map(g=>`<div style="--g:var(--g-${g.k})"><h3><span class="bild">${mini(GEBBILD[g.k])}</span>${g.n}</h3><ul>${g.lb.map(([n,c])=>`<li>${lbKnopf(n,`<span>${n}</span><small>${c}</small>`)}</li>`).join('')}</ul></div>`).join('')}</div></section></main>`),
uebersicht:()=>rahmen(menue(),`${band(`<p class="geb-z">Analysis</p><h1>${QF}</h1><p>${LEAD}</p><p class="vk"><b>Vorkenntnisse:</b> Lineare Funktionen, Terme umformen, Quadratwurzeln</p><div class="akt"><button class="haupt signal" data-check="12" data-modul="warmup">Weiter mit Check 12</button><button class="leise" data-zu="skript">${ic('book-open')}Skript lesen</button><button class="leise pod" ${nochNicht('Der Podcast ist im Entwurf nicht ausgearbeitet.')}>${ic('play')}<i class="spur"></i><span>24:15</span></button></div>`)}
<main><section class="ueb"><header><h2>12 Checks</h2><div class="ra">${SP.map(x=>`<span>${x}</span>`).join('')}</div></header><ol>${CHECKS.map(c=>`<li class="${c.n==12?'jetzt':''}"><span class="nr">${c.n}</span><div class="ko"><h3>${c.t}</h3><p>Ich kann ${m(c.k)}</p></div><div class="ra">${SP.map((n,i)=>zelle(c,n,i)).join('')}</div></li>`).join('')}</ol></section></main>`)};

// Leiste: am Handy oben, sonst Nummern, ab BREIT ausgeschrieben; der Knopf übersteuert das
function form(){const r=$('.rahmen');if(!r)return;const w=innerWidth,neu=w<OBEN;if(neu!=oben)wunsch=null;oben=neu;const breit=!oben&&(!istModul()||(wunsch??w>=BREIT));r.classList.toggle('oben',oben);r.classList.toggle('breit',breit);r.classList.toggle('schmal',!oben&&!breit);
 const l=$('.leiste'),k=$('[data-leiste]');l.classList.toggle('auf',oben&&!!wunsch);k.hidden=!oben&&!istModul();k.style.display=k.hidden?'none':'';k.setAttribute('aria-expanded',oben?!!wunsch:breit);k.setAttribute('aria-label',`${istModul()?'Checks':'Menü'} ${(oben?wunsch:breit)?'einklappen':'ausklappen'}`);platz()}
let zweispaltig=null;
function platz(){const c=$('.cq'),p=$('.platz',v);if(!p)return;if(!c)return p.textContent='';const b=Math.round(c.clientWidth),k=$('.karte',c),i=$('.inhalt',c),sp=getComputedStyle(i).gridTemplateColumns.split(' ').length;p.textContent=`Platz fürs Modul: ${b} px, ${k.classList.contains('m-schmal')||sp<2?'eine Spalte':'zwei Spalten'}`;const s=b>0&&innerWidth<=600;if(zweispaltig!==null&&s!=zweispaltig&&$('.baumf'))karteNeu();zweispaltig=s}
let letzteB=0;const beob=new ResizeObserver(()=>{platz();const b=$('.cq')?.clientWidth;if(b!=letzteB){letzteB=b;klappen()}});
const dunkel=()=>R.dataset.theme?R.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;
function vorschau(){const b=(k,x,t,an)=>`<button data-${k}="${x}" aria-pressed="${an}">${t}</button>`;
 v.innerHTML=`${seite=='training'?`<div><span>Aufgabentyp</span>${Object.entries(TYPEN).map(([k,t])=>b('typ',k,t,k==typ)).join('')}</div>`:''}<div>${b('hell','',dunkel()?'Hell':'Dunkel',false)}</div><span class="platz"></span>`}
function leeren(){if(seite!='training')return;$$('#karte .f input').forEach(i=>{i.value='';i.placeholder=''});$$('#karte [data-mc]').forEach(b=>b.setAttribute('aria-pressed',false))}
function markiere(){$$('#karte .mcf[data-l]').forEach(f=>$$('[data-mc]',f)[f.dataset.l]?.classList.add('lsg'));klappen()}
// Auswahlfelder: angezeigte Wahl, Liste als Popover, Feld neben kurzen Fragen
const zeigeWahl=f=>{const w=$$('[data-mc]',f).find(x=>x.getAttribute('aria-pressed')=='true');$('.wahl span',f).innerHTML=w?w.innerHTML:'Auswählen';f.classList.toggle('leer',!w)};
function klappen(){$$('#karte .mcf[data-l]').forEach(f=>{const o=$('.opt',f);if(f.classList.contains('klapp')){if(!o.popover)o.popover='auto';else if(o.matches(':popover-open'))o.hidePopover();
  o.style.cssText='display:flex;visibility:hidden;width:max-content;max-width:none';f.breit=o.offsetWidth;o.style.cssText=''}zeigeWahl(f)});
 // kurze Frage: Feld daneben, sonst darunter; in einer Aufgabe einheitlich
 const li=$$('#karte .fragen li').filter(l=>$('.klapp',l));li.forEach(l=>l.classList.remove('langf'));const lang=li.some(l=>{const r=document.createRange();r.selectNodeContents(l.firstElementChild);return $$('.mcf,.f',l).length!=1||r.getBoundingClientRect().width+$('.mcf',l).breit+98>l.clientWidth});li.forEach(l=>l.classList.toggle('langf',lang))}
document.addEventListener('toggle',e=>{const o=e.target;if(!o.matches?.('.opt')||e.newState!='open')return;const w=o.previousElementSibling.getBoundingClientRect(),h=o.offsetHeight,fuss=innerWidth<=700?84:8,unten=innerHeight-fuss-w.bottom-4,oben=w.top-12;
 o.style.minWidth=w.width+'px';o.style.left=Math.max(8,Math.min(w.left,innerWidth-8-o.offsetWidth))+'px';o.style.top=(h<=unten||unten>=oben?w.bottom+4:Math.max(8,w.top-4-h))+'px';o.style.maxHeight=(h<=unten||unten>=oben?unten:oben)+'px';($('[aria-pressed=true]',o)||$('[data-mc]',o)).focus({preventScroll:true})},true);
addEventListener('scroll',()=>$$('.klapp .opt').forEach(o=>o.matches(':popover-open')&&o.hidePopover()),{passive:true});
document.addEventListener('keydown',e=>{const b=e.target.closest?.('.klapp .opt [data-mc]'),r={ArrowDown:1,ArrowUp:-1}[e.key];if(!b||!r)return;e.preventDefault();const l=$$('[data-mc]',b.parentElement);l[(l.indexOf(b)+r+l.length)%l.length].focus()});
function karteNeu(){$('.cq').innerHTML=MODUL[seite]();leeren();markiere();nachbau();platz()}
let uhr;function nachbau(){clearTimeout(uhr);const s=$('.sperr');if(s)uhr=setTimeout(()=>s.disabled=false,parseFloat(s.style.getPropertyValue('--dauer'))*1000);if(seite=='warmup')$$('.schritt').forEach((e,j)=>{const x=stand('wu').s[stand('wu').i][j];if(x?.gepr)$$('.f',e).forEach(pruefe)})}
function zeige(){const [s,n,t]=location.hash.slice(1).split('-');seite=BAU[s]||MODUL[s]?s:'start';if(+n>=1&&+n<=12)CHECK=+n;typ=TYPEN[t]&&seite=='training'?t:'check';if(typ!='check')aufg=typ;if(oben)wunsch=null;if(SPERRE[seite]?.[BLATT])BLATT=null;
 app.innerHTML=istModul()?modulseite():BAU[seite]();vorschau();if(istModul()){leeren();markiere();nachbau();beob.disconnect();beob.observe($('.cq'));if($('#notiz'))$('#notiz').value=Z['notiz'+CHECK]||''}form();scrollTo(0,0);document.title=(istModul()?`${SEITEN[seite]}, Check ${CHECK}`:seite=='start'?'Startseite':QF)+' – MatheChecks Entwurf'}
const zu=(s,n=CHECK,t)=>{const h='#'+s+(BAU[s]?'':'-'+n)+(t&&t!='check'?'-'+t:'');if(location.hash==h)zeige();else location.hash=h};

const felder=()=>$$('#karte .f,#karte .mcf[data-l]');
function pruefe(f){f.classList.remove('ok','no','zeig');if(f.matches('.mcf')){const w=$$('[data-mc]',f).findIndex(x=>x.getAttribute('aria-pressed')=='true');if(w>=0)f.classList.add(w==f.dataset.l?'ok':'no')}else{const i=$('input',f);if(i.dataset.l=='NaN'&&i.value.trim())f.classList.add(i.value=='keine'?'ok':'no');else if(i.value.trim())f.classList.add(Math.abs(lies(i.value)-i.dataset.l)<=+i.dataset.t+1e-9?'ok':'no')}return f.classList.contains('ok')}
const meld=(t,l='')=>{const s=$('[data-status]');s.textContent=t;s.dataset.lage=l};
function pruefen(){const f=felder();f.forEach(pruefe);const z=k=>f.filter(x=>x.classList.contains(k)).length,ok=z('ok'),no=z('no'),alles=ok==f.length;meld(alles?'Alles richtig.':no?'Schau dir an, was rot markiert ist.':ok?'Bis hierhin richtig.':'Fülle ein Feld aus.',alles?'ok':no?'no':'');
 if(alles){const b=$('[data-pruefen]');b.outerHTML='<button class="haupt" data-naechste>Nächste Aufgabe</button>';$('[data-loesung]').classList.add('unsicht')}}
const geaendert=()=>{if($('[data-status]')?.dataset.lage){meld('Geändert, noch nicht geprüft.');const n=$('[data-naechste]');if(n){n.outerHTML='<button class="haupt" data-pruefen>Prüfen</button>';$('[data-loesung]').classList.remove('unsicht')}}};
function rechnen(){const e=$('#ein'),z=rechne(e.value),a=$('#aus');if(!Number.isFinite(z)){a.textContent='Noch unvollständig';return}LOG.push(e.value.replace(/[<>&]/g,''));LOG=LOG.slice(-6);$('#verlauf').outerHTML=verlauf();EIN=e.value='';a.textContent='= '+zahl(z,6)}
function vorErg(){EIN=$('#ein').value;const z=rechne(EIN);$('#aus').textContent=Number.isFinite(z)?'= '+zahl(z,6):'\u00a0'}
function blatt(k){BLATT=BLATT==k?null:k;$('#blatt').innerHTML=blattHtml();if($('#ein'))vorErg();if($('#notiz'))$('#notiz').value=Z['notiz'+CHECK]||'';$('.buehne').classList.toggle('offen',!!BLATT);$$('[data-blatt][aria-pressed]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.blatt==BLATT))}
let hu;const sag=t=>{const h=document.getElementById('hinweis');h.textContent=t;h.classList.add('an');clearTimeout(hu);hu=setTimeout(()=>h.classList.remove('an'),2600)};
// Beispielauswertung statt KI: vergleicht nur die Wörter
const wie=(a,b)=>{const w=s=>new Set(klartext(s).toLowerCase().match(/[a-zäöüß]{4,}|[\d=+−²]+/g)||[]),A=w(a),B=[...w(b)];if(!a.trim())return 'no';const t=B.filter(x=>A.has(x)).length/(B.length||1);return t>=.5?'ok':t>0?'halb':'no'};
const TEST={start:z=>{z.i=0},weg:z=>{z.e[z.i]=null;z.w=null;z.fertig=1},antworten:z=>{z.e[z.i]=z.w;z.fertig=1},naechste:z=>{z.i++;z.w=null;z.fertig=0},neu:z=>Object.assign(z,{i:0,w:null,fertig:0,e:[]})};
const RECALL={start:z=>{z.p='frage'},vor:z=>{z.i++},zurueck:z=>{z.i--},werten:z=>{const t=DN().tipps;z.l.forEach(j=>z.u[j]=wie(z.txt[j],t[j][1]));z.p='liste'},luecken:z=>{z.l=z.u.map((u,j)=>u=='ok'?-1:j).filter(j=>j>=0);z.l.forEach(j=>z.txt[j]='');z.i=0;z.r++;z.p='frage'}};
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-zuklappen]');if(!b)return;const d=b.dataset;
 if('nix' in d)sag(d.nix);
 else if('zuklappen' in d){wunsch=null;form()}
 else if('leiste' in d){wunsch=oben?!wunsch:!$('.rahmen').classList.contains('breit');form()}
 else if(d.check)zu(d.modul||seite,+d.check);
 else if(d.zu)zu(d.zu);
 else if(d.typ)zu('training',CHECK,d.typ);
 else if('hell' in d){R.dataset.theme=dunkel()?'light':'dark';vorschau();platz()}
 else if(d.blatt)blatt(d.blatt);
 else if('auge' in d)b.closest('.f').classList.toggle('zeig');
 else if('keine' in d){const f=b.previousElementSibling,i=$('input',f);i.value=i.value=='keine'?'':'keine';f.classList.remove('ok','no','zeig');geaendert()}
 else if('pruefen' in d)pruefen();
 else if('naechste' in d){if(typ!='check'){const k=Object.keys(TYPEN);return zu('training',CHECK,k[(k.indexOf(typ)+1)%k.length])}const z=stand('auf');z.i=(z.i+1)%DN().aufgaben.length;karteNeu();$('.links').scrollIntoView({block:'nearest'})}
 else if('loesung' in d){felder().forEach(f=>f.classList.contains('ok')||f.classList.add('zeig'))}
 else if(d.wuwahl){const z=stand('wu'),s=z.s[z.i],j=+d.j,w=+d.wuwahl,ok=w==(DN().warmup[z.i].schritte[j].korrekt??0);s[j]={w,ok,hin:!ok};karteNeu()}
 else if('auf' in d){const z=stand('wu');z.s[z.i][+d.j]={ok:1};karteNeu()}
 else if('wupruef' in d){const z=stand('wu'),j=+d.j,fs=$$('.f',b.closest('.schritt')),val=fs.map(f=>$('input',f).value),ok=fs.map(pruefe).every(Boolean);z.s[z.i][j]={v:val,ok,hin:!ok,gepr:1};karteNeu()}
 else if(d.wu){stand('wu').i+=+d.wu;karteNeu()}
 else if('mc' in d){const f=b.closest('.mcf');f.classList.remove('ok','no','zeig');geaendert();$$('[data-mc]',f).forEach(x=>x.setAttribute('aria-pressed',x==b));zeigeWahl(f);if(f.classList.contains('klapp')){$('.opt',f).hidePopover();$('.wahl',f).focus({preventScroll:true})}}
 else if(d.antwort){stand('test').w=+d.antwort;$$('[data-antwort]').forEach(x=>x.setAttribute('aria-checked',x==b));$('[data-test=antworten]').disabled=false}
 else if(d.test){TEST[d.test](stand('test'));karteNeu();$('.antworten button,[data-test=naechste]')?.focus({preventScroll:true})}
 else if(d.recall){RECALL[d.recall](stand('recall'));karteNeu();$('[data-recalltext]')?.focus({preventScroll:true})}
 else if('feyn' in d){const z=stand('feyn');z.u=$$('[data-erkl]').map(t=>t.value.trim().length<1?'<b class="no">Noch leer.</b> Schreib auf, wie du anfängst.':t.value.trim().length<60?'<b class="halb">Teilweise richtig.</b> Dein Ansatz stimmt, begründe ihn noch.':'<b class="ok">Gut erklärt.</b> Vorgehen und Begründung passen zusammen.');karteNeu()}
 else if(d.k){const i=$('#ein'),k=d.k;if(k=='=')return rechnen();const p=document.activeElement==i?i.selectionStart:i.value.length;let w=i.value,c=p;
  if(k=='C')w='',c=0;else if(k=='⌫')w=w.slice(0,Math.max(0,p-1))+w.slice(p),c=Math.max(0,p-1);else{const t=k=='x²'?'²':/^(sin|cos|tan|ln|log|√)$/.test(k)?k+'(':k;w=w.slice(0,p)+t+w.slice(p);c=p+t.length}i.value=w;i.setSelectionRange(c,c);vorErg()}});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
 if(t.id=='tiefe'){const l=t.closest('[data-lab]'),x=+t.value;$('[data-beet]',l).innerHTML=beet(40,x);$('[data-kurve]',l).innerHTML=kurve(40,x);$('output',l).textContent=`${zahl(x)} m, ${zahl(x*(40-2*x))} m²`}
 else if(t.id=='ein')vorErg();else if(t.id=='notiz')Z['notiz'+CHECK]=t.value;
 else if('recalltext' in d){const z=stand('recall');z.txt[z.l[z.i]]=t.value}
 else if(d.erkl)stand('feyn').txt[+d.erkl]=t.value;
 else if(d.paar){const z=stand('wu'),s=z.s[z.i],j=+d.j,x=s[j]??={v:[]},n=DN().warmup[z.i].schritte[j].paare.length;x.v[+d.paar]=+t.value;x.ok=[...Array(n).keys()].every(i=>x.v[i]==i+1);karteNeu()}
 else if(t.closest('.f')){t.closest('.f').classList.remove('ok','no','zeig');geaendert()}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&oben&&wunsch){wunsch=null;form();$('[data-leiste]').focus()}if(e.key!='Enter')return;const t=e.target;if(t.id=='ein')rechnen();else if(t.closest('.f')&&t.tagName=='INPUT'){const w=t.closest('.schritt')?.querySelector('[data-wupruef]');w?w.click():pruefen()}});
document.addEventListener('mousedown',e=>{if(e.target.closest('[data-k]'))e.preventDefault()});
addEventListener('hashchange',zeige);addEventListener('resize',form);LOG=[];EIN='';zeige();document.fonts.ready.then(klappen)}
