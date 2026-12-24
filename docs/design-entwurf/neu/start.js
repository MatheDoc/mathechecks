{const app=document.getElementById('app'),v=document.getElementById('vorschau'),R=document.documentElement;
const NAME={a:'A Lehrbuch',b:'B Werkbank',c:'C Farbfeld'},FARBE={gelb:'#ffd23f',blau:'#8fc8ff',koralle:'#ff9f8c',mint:'#93e0bd'},GEB={gelb:'Analysis',blau:'Lineare Algebra',koralle:'Stochastik',mint:'Finanzmathematik'};
let farbe='gelb',r='a';
const $=(s,e=app)=>e.querySelector(s),$$=(s,e=app)=>[...e.querySelectorAll(s)];
const dunkel=()=>R.dataset.theme?R.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;
function zeige(){const h=location.hash.slice(1).split('-');r=NAME[h[0]]?h[0]:'a';seite=SEITEN[h[1]]?h[1]:'uebersicht';R.dataset.r=r;R.dataset.farbe=farbe;
 const b=(k,x,t,an)=>`<button data-${k}="${x}" aria-pressed="${an}">${t}</button>`;
 v.innerHTML=`<div>${Object.entries(NAME).map(([k,t])=>b('r',k,t,k==r)).join('')}<a href="d/index.html" style="flex:none;padding:8px 10px;color:#cfcfcf;white-space:nowrap">D Nachtblau</a></div><div>${Object.entries(SEITEN).map(([k,t])=>b('go',k,t,k==seite)).join('')}</div>${r=='c'?`<div>${Object.entries(FARBE).map(([k,f])=>`<button class="farbe" data-farbe="${k}" style="background:${f}" title="${GEB[k]}" aria-label="Farbe ${GEB[k]}" aria-pressed="${k==farbe}"></button>`).join('')}</div>`:''}<div>${b('hell','',dunkel()?'Hell':'Dunkel',false)}</div>`;
 app.className='seite-'+seite;app.innerHTML=D[r][seite]();$$('.f').forEach(f=>pruefe(f))}
function pruefe(f){const i=$('input',f),z=lies(i.value);f.classList.remove('ok','no','zeig');if(i.value.trim())f.classList.add(Math.abs(z-i.dataset.l)<=.01?'ok':'no')}
function status(){const s=$('[data-status]');if(!s)return;const f=$$('.f'),ok=f.filter(x=>x.classList.contains('ok')).length,no=f.filter(x=>x.classList.contains('no')).length;s.textContent=ok==f.length?'Alles richtig.':no?'Noch nicht richtig: Schau dir das rote Feld an.':ok?'Bis hierhin richtig.':'Fülle ein Feld aus.'}
function rechnen(){const e=$('#ein'),z=rechne(e.value),a=$('#aus');if(!Number.isFinite(z)){a.textContent='Diese Rechnung ist noch unvollständig.';return}LOG.push(e.value.replace(/[<>&]/g,''));LOG=LOG.slice(-6);$('#verlauf').outerHTML=verlauf();e.value='';a.textContent='= '+zahl(z,6)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.r)location.hash=d.r+'-'+seite;else if(d.go){location.hash=r+'-'+d.go;scrollTo(0,0)}else if(d.farbe){farbe=d.farbe;zeige()}
 else if('hell' in d){R.dataset.theme=dunkel()?'light':'dark';zeige()}
 else if('auge' in d)b.closest('.f').classList.toggle('zeig');
 else if('pruefen' in d){$$('.f').forEach(pruefe);status()}
 else if('loesung' in d)$$('.f').forEach(f=>f.classList.contains('ok')||f.classList.toggle('zeig'));
 else if(d.wahl){$$('[data-wahl]').forEach(x=>x.className=x==b?(d.wahl==0?'ok':'no'):'');$('[data-rueck]').innerHTML=m(RUECK[[1,3,2][d.wahl]])}
 else if(d.check){D.c.wahl=+d.check;$$('[data-check]').forEach(x=>x.setAttribute('aria-pressed',x==b));$('#detail').innerHTML=D.c.detail()}
 else if('auswerten' in d)$$('.neu').forEach(x=>x.classList.remove('neu'));
 else if(d.k){const i=$('#ein'),k=d.k;if(k=='=')return rechnen();const p=document.activeElement==i?i.selectionStart:i.value.length;let v=i.value,c=p;
  if(k=='C')v='',c=0;else if(k=='⌫')v=v.slice(0,Math.max(0,p-1))+v.slice(p),c=Math.max(0,p-1);else{const t=k=='x²'?'²':/^(sin|cos|tan|ln|log|√)$/.test(k)?k+'(':k;v=v.slice(0,p)+t+v.slice(p);c=p+t.length}
  i.value=v;i.setSelectionRange(c,c);vorschauErg()}});
function vorschauErg(){const z=rechne($('#ein').value);$('#aus').textContent=Number.isFinite(z)?'= '+zahl(z,6):'\u00a0'}
document.addEventListener('input',e=>{const t=e.target;if(t.id=='tiefe'){const l=t.closest('[data-lab]'),x=+t.value;$('[data-beet]',l).innerHTML=beet(40,x);$('[data-kurve]',l).innerHTML=kurve(40,x);$('output',l).textContent=`${zahl(x)} m, ${zahl(x*(40-2*x))} m²`}
 else if(t.id=='ein')vorschauErg();else if('erkl' in t.dataset)t.closest('[data-teil]').classList.add('neu');else if(t.closest('.f'))t.closest('.f').classList.remove('ok','no','zeig')});
document.addEventListener('keydown',e=>{if(e.key!='Enter')return;if(e.target.id=='ein')rechnen();else if(e.target.closest('.f')){$$('.f').forEach(pruefe);status()}});
document.addEventListener('mousedown',e=>{if(e.target.closest('[data-k]'))e.preventDefault()});
addEventListener('hashchange',zeige);zeige()}
