{const FK={analysis:'gelb',la:'blau',stochastik:'koralle',finanz:'mint'};
const app=document.getElementById('app'),v=document.getElementById('vorschau'),R=document.documentElement;
const NAME={a:['A Lehrbuch','Satz wie im Fachbuch, Randspalte statt Karten'],b:['B Werkbank','Sachliche Software-Oberfläche, Checks links'],c:['C Farbfeld','Große Farbfläche je Gebiet, große Schrift'],d:['D Nachtblau','Dunkles Kopfband, helle Arbeitsflächen'],e:['E Werkbank Plus','B weitergedacht: mit Farbe, Bildern und kräftigen Knöpfen'],f:['F Bühne','Knöpfe und Bildkarten der Planspiele, auf hellem Grund'],g:['G Fokus','Führt Schritt für Schritt, eine Sache je Bildschirm'],h:['H Werkbank Fokus','E mit ruhigerem Training, Werkzeuge auf Knopfdruck, Übersicht wie heute'],i:['I Werkbank Indigo','Wie H, in Blau-Lila: Grün bleibt den richtigen Antworten vorbehalten']};
const FARBE={gelb:'#ffd23f',blau:'#8fc8ff',koralle:'#ff9f8c',mint:'#93e0bd'},GEB={gelb:'Analysis',blau:'Lineare Algebra',koralle:'Stochastik',mint:'Finanzmathematik'},KEYS=Object.keys(NAME);
let farbe='gelb',r='alle',letzte='';
const $=(s,e=app)=>e.querySelector(s),$$=(s,e=app)=>[...e.querySelectorAll(s)];
const dunkel=()=>R.dataset.theme?R.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;
const adr=(k,s)=>k+'-'+s+(s=='training'?'-'+aufg:'');
const setzeAufg=k=>{aufg=k;LOG=[...A().log];EIN=A().ein};
const baue=k=>{r=RICHT=k;BLATT=seite=='rechner'?'rechner':D[k].fest||null;return D[k][seite]()};
const passe=()=>$$('.rahmen-klein').forEach(x=>{const k=x.firstElementChild;k.style.width=innerWidth+'px';k.style.transform=`scale(${x.clientWidth/innerWidth})`});
function leiste(){const b=(k,x,t,an,c='')=>`<button class="${c}" data-${k}="${x}" aria-pressed="${an}">${t}</button>`;
 v.innerHTML=`<div>${b('zu','alle','Alle nebeneinander',r=='alle')}${KEYS.map(k=>b('zu',k,NAME[k][0],k==r,'hi'.includes(k)?'neu':'')).join('')}</div>${r=='alle'?'':`<div><button data-dreh="-1" aria-label="Vorige Richtung" title="Vorige Richtung (Pfeiltaste links)">‹ vorige</button><button data-dreh="1" aria-label="Nächste Richtung" title="Nächste Richtung (Pfeiltaste rechts)">nächste ›</button></div>`}<div>${Object.entries(SEITEN).map(([k,t])=>b('go',k,t,k==seite)).join('')}</div>${aufgSeite()&&r!='alle'||seite=='training'?`<div class="typ"><span>Aufgabe</span>${Object.entries(AUFGABEN).map(([k,a])=>b('aufg',k,a.name,k==aufg)).join('')}</div>`:''}${r=='c'&&seite!='training'?`<div>${Object.entries(FARBE).map(([k,f])=>`<button class="farbe" data-farbe="${k}" style="background:${f}" title="${GEB[k]}" aria-label="Farbe ${GEB[k]}" aria-pressed="${k==farbe}"></button>`).join('')}</div>`:''}<div>${b('hell','',dunkel()?'Hell':'Dunkel',false)}</div>`;
 hoehe();v.querySelectorAll('[aria-pressed=true]').forEach(x=>x.parentElement.scrollLeft=x.offsetLeft-60)}
const hoehe=()=>R.style.setProperty('--leiste',(innerWidth>700?v.offsetHeight:0)+'px');
function zeige(){const h=location.hash.slice(1).split('-'),k=NAME[h[0]]?h[0]:'alle',y=scrollY;seite=SEITEN[h[1]]?h[1]:'start';if(AUFGABEN[h[2]]&&h[2]!=aufg)setzeAufg(h[2]);const fb=seite=='training'?FK[wo2()]:farbe;
 if(k=='alle'){delete R.dataset.r;app.className='alle';app.innerHTML=KEYS.map(x=>`<figure><div class="rahmen-klein"><div class="klein-seite seite-${seite}" data-r="${x}" data-farbe="${fb}" inert>${baue(x)}</div></div><button class="drauf" data-zu="${x}" aria-label="${NAME[x][0]} öffnen"></button><figcaption><b>${NAME[x][0]}</b>${NAME[x][1]}</figcaption></figure>`).join('');r='alle';passe()}
 else{R.dataset.r=k;R.dataset.farbe=fb;app.className='seite-'+seite;app.innerHTML=baue(k)}
 felder().forEach(f=>pruefe(f));leiste();scrollTo(0,letzte==seite&&k!='alle'?y:0);letzte=seite}
const dreh=n=>{location.hash=adr(KEYS[(KEYS.indexOf(r)+n+KEYS.length)%KEYS.length],seite)};
const felder=()=>$$('.f,.mcf'),wo2=()=>GEBIETE.find(g=>g.lb.some(l=>l[0]==A().lb)).k;
function pruefe(f){if(f.className.includes('mcf')){const b=$$('button',f),w=b.findIndex(x=>x.getAttribute('aria-pressed')=='true');f.classList.remove('ok','no','zeig');b[f.dataset.l].classList.add('lsg');if(w>=0)f.classList.add(w==f.dataset.l?'ok':'no');return}
 const i=$('input',f),z=lies(i.value);f.classList.remove('ok','no','zeig');if(i.value.trim())f.classList.add(Math.abs(z-i.dataset.l)<=+i.dataset.t+1e-9?'ok':'no')}
// Nach einer Änderung gilt die letzte Rückmeldung nicht mehr (nur H und I zeigen sie farbig)
const lageWeg=()=>{const s=$('[data-status][data-lage]');if(s&&s.dataset.lage){s.dataset.lage='';s.textContent='Geändert, noch nicht geprüft.'}};
function status(){const s=$('[data-status]');if(!s)return;const f=felder(),ok=f.filter(x=>x.classList.contains('ok')).length,no=f.filter(x=>x.classList.contains('no')).length;s.dataset.lage=ok==f.length?'ok':no?'no':'';s.textContent=ok==f.length?'Alles richtig.':no?'Noch nicht richtig: Schau dir an, was rot markiert ist.':ok?'Bis hierhin richtig.':'Fülle ein Feld aus.'}
function rechnen(){const e=$('#ein'),z=rechne(e.value),a=$('#aus');if(!Number.isFinite(z)){a.textContent='Diese Rechnung ist noch unvollständig.';return}LOG.push(e.value.replace(/[<>&]/g,''));LOG=LOG.slice(-6);$('#verlauf').outerHTML=verlauf();e.value='';a.textContent='= '+zahl(z,6)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.zu)location.hash=adr(d.zu,seite);else if(d.aufg){setzeAufg(d.aufg);if(seite=='training')location.hash=adr(r,seite);else zeige()}else if('mc' in d){const f=b.closest('.mcf');f.classList.remove('ok','no','zeig');lageWeg();$$('button',f).forEach(x=>x.setAttribute('aria-pressed',x==b))}else if(d.dreh)dreh(+d.dreh);else if(d.blatt)blatt(d.blatt);else if(d.go){location.hash=adr(r,d.go);scrollTo(0,0)}else if(d.farbe){farbe=d.farbe;zeige()}
 else if('hell' in d){R.dataset.theme=dunkel()?'light':'dark';zeige()}
 else if('links' in d){LINKS=$('.rahmen').classList.toggle('breit');b.setAttribute('aria-expanded',LINKS)}
 else if('auge' in d)b.closest('.f').classList.toggle('zeig');
 else if('pruefen' in d){felder().forEach(pruefe);status()}
 else if('loesung' in d)felder().forEach(f=>f.classList.contains('ok')||f.classList.toggle('zeig'));
 else if(d.wahl){$$('[data-wahl]').forEach(x=>x.className=x==b?(d.wahl==0?'ok':'no'):'');$('[data-rueck]').innerHTML=m(RUECK[[1,3,2][d.wahl]])}
 else if(d.check){D.c.wahl=+d.check;$$('[data-check]').forEach(x=>x.setAttribute('aria-pressed',x==b));$('#detail').innerHTML=D.c.detail()}
 else if('auswerten' in d)$$('.neu').forEach(x=>x.classList.remove('neu'));
 else if(d.k){const i=$('#ein'),k=d.k;if(k=='=')return rechnen();const p=document.activeElement==i?i.selectionStart:i.value.length;let v=i.value,c=p;
  if(k=='C')v='',c=0;else if(k=='⌫')v=v.slice(0,Math.max(0,p-1))+v.slice(p),c=Math.max(0,p-1);else{const t=k=='x²'?'²':/^(sin|cos|tan|ln|log|√)$/.test(k)?k+'(':k;v=v.slice(0,p)+t+v.slice(p);c=p+t.length}
  i.value=v;i.setSelectionRange(c,c);vorschauErg()}});
// Werkzeug auf- und zuklappen, ohne die Seite neu aufzubauen (Eingaben bleiben stehen)
function blatt(k){BLATT=BLATT==k&&!D[r].fest?null:k;$('#blatt').innerHTML=D[r].fest?werkzeug(BLATT):blattHtml();$('[data-blattrahmen]').classList.toggle('offen',!!BLATT);$$('[data-blatt][aria-pressed]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.blatt==BLATT))}
function vorschauErg(){const z=rechne($('#ein').value);$('#aus').textContent=Number.isFinite(z)?'= '+zahl(z,6):'\u00a0'}
document.addEventListener('input',e=>{const t=e.target;if(t.id=='tiefe'){const l=t.closest('[data-lab]'),x=+t.value;$('[data-beet]',l).innerHTML=beet(40,x);$('[data-kurve]',l).innerHTML=kurve(40,x);$('output',l).textContent=`${zahl(x)} m, ${zahl(x*(40-2*x))} m²`}
 else if(t.id=='ein')vorschauErg();else if('erkl' in t.dataset)t.closest('[data-teil]').classList.add('neu');else if(t.closest('.f')){t.closest('.f').classList.remove('ok','no','zeig');lageWeg()}});
document.addEventListener('keydown',e=>{if(/^Arrow(Left|Right)$/.test(e.key)&&r!='alle'&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA/.test(e.target.tagName))return dreh(e.key=='ArrowLeft'?-1:1);if(e.key!='Enter')return;if(e.target.id=='ein')rechnen();else if(e.target.closest('.f')){felder().forEach(pruefe);status()}});
document.addEventListener('mousedown',e=>{if(e.target.closest('[data-k]'))e.preventDefault()});
addEventListener('hashchange',zeige);addEventListener('resize',()=>{passe();hoehe()});setzeAufg(aufg);zeige()}
