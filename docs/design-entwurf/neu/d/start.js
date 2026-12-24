// Bedienung: Seitenwechsel über den Hash, Prüfen, Aufdecken, Beiblatt, Rechner.
const NAMEN_S={start:'Startseite',lernbereiche:'Lernbereiche',uebersicht:'Übersicht',video:'Video',warmup:'Warm-Up',training:'Training',beispiel:'Beispiel',rechner:'Rechner',test:'Test',recall:'Recall',feynman:'Feynman',skript:'Skript'};
const app=document.getElementById('app'),vor=document.getElementById('vorschau'),wurzel=document.documentElement;
const dunkel=()=>wurzel.dataset.theme?wurzel.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;
function leisteOben(){vor.innerHTML=`<b>Entwurf D „Nachtblau“</b><div>${Object.entries(NAMEN_S).map(([k,n])=>`<button data-go="${k}" ${k==seite?'aria-current="page"':''}>${n}</button>`).join('')}</div><div class="rechts"><a href="../index.html" style="padding:7px 9px;color:#d6d6dc;white-space:nowrap">Richtungen A bis C</a><button data-hell aria-pressed="${!dunkel()}">Hell</button><button data-dunkel aria-pressed="${dunkel()}">Dunkel</button></div>`}
function zeig(behalte){const y=scrollY;app.innerHTML=S[seite]();leisteOben();document.title='MatheChecks Entwurf Nachtblau';if(behalte)scrollTo(0,y);else scrollTo(0,0)}
function wechsel(p){if(!S[p])p='start';seite=p;Z.blatt=p=='beispiel'?'beispiel':p=='rechner'?'rechner':null;if(location.hash.slice(1)!=p)history.replaceState(null,'','#'+p);zeig()}
function blattNeu(){const a=document.getElementById('arbeit');if(!a)return;a.classList.toggle('offen',!!Z.blatt);document.getElementById('blatt').innerHTML=blatt();a.querySelectorAll('.leiste [data-blatt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.blatt==Z.blatt))}
function pruefe(){let falsch=0,neu=0;app.querySelectorAll('.karte .f').forEach(f=>{const i=f.querySelector('input');if(i.value.trim()===''||f.classList.contains('zeig'))return;const ok=Math.abs(lies(i.value)-Number(i.dataset.l))<.006;f.classList.toggle('ok',ok);f.classList.toggle('no',!ok);neu++;if(!ok)falsch++});
 const s=app.querySelector('[data-status]');if(s)s.textContent=!neu?'Trag zuerst einen Wert ein.':falsch?'Schau dir die roten Felder noch einmal an.':'Alles richtig, was du eingetragen hast.'}
function taste(k){const e=document.getElementById('ein'),a=document.getElementById('aus');if(!e)return;
 if(k=='C')e.value='';else if(k=='⌫')e.value=e.value.slice(0,-1);else if(k=='='){if(ergebnis(e.value)){LOG.push(e.value);const v=document.getElementById('verlauf');v.innerHTML=LOG.map(z=>`<li><span>${z}</span><b>${ergebnis(z)}</b></li>`).join('');v.scrollTop=v.scrollHeight;e.value=''}}
 else e.value+=k=='x²'?'²':/^(sin|cos|tan|ln|log|√)$/.test(k)?k+'(':k;a.textContent=ergebnis(e.value)}

document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.go)return wechsel(d.go);
 if('hell' in d||'dunkel' in d){wurzel.dataset.theme='hell' in d?'light':'dark';return leisteOben()}
 if('thema' in d){wurzel.dataset.theme=dunkel()?'light':'dark';return leisteOben()}
 if(d.blatt){Z.blatt=Z.blatt==d.blatt?null:d.blatt;return blattNeu()}
 if(d.k)return taste(d.k);
 if('auge' in d){b.parentElement.classList.add('zeig');const s=app.querySelector('[data-status]');if(s)s.textContent='Eingeblendete Lösungen zählen nicht.';return}
 if('loesung' in d){app.querySelectorAll('.karte .f:not(.ok)').forEach(f=>f.classList.add('zeig'));app.querySelector('[data-status]').textContent='Eingeblendete Lösungen zählen nicht.';return}
 if('pruefen' in d)return pruefe();
 if(d.phase!==undefined){Z.wu.phase=Math.min(2,+d.phase);return zeig(1)}
 if('auf' in d){Z.wu.auf++;return zeig(1)}
 if(d.wahl!==undefined&&!Z.test.fest){Z.test.wahl=+d.wahl;return zeig(1)}
 if('antworten' in d){const t=Z.test;if(!t.fest){t.fest=true;t.erg[t.i]=FRAGEN[t.i%4][1][t.wahl][1]===0?'ok':'no'}else{t.i=(t.i+1)%10;if(!t.i)t.erg=[];t.wahl=null;t.fest=false}return zeig(1)}
 if('ueberspringen' in d){const t=Z.test;t.erg[t.i]='no';t.i=(t.i+1)%10;if(!t.i)t.erg=[];t.wahl=null;return zeig(1)}
 if(d.rphase!==undefined){Z.recall.phase=+d.rphase;return zeig(1)}
 if('rneu' in d){app.querySelectorAll('.frei[data-z]').forEach(f=>{f.className='frei neu';f.querySelector('textarea').value=''});return}
 if('auswerten' in d){app.querySelectorAll('.frei[data-z]').forEach(f=>{f.className='frei '+(f.querySelector('textarea').value.trim()?f.dataset.z:'no')});return}
});
document.addEventListener('input',ev=>{const t=ev.target;
 if(t.id=='ein')document.getElementById('aus').textContent=ergebnis(t.value);
 if(t.id=='stelle'){const x=+t.value;document.getElementById('tbild').innerHTML=tangentenbild(x);document.getElementById('twerte').innerHTML=twerte(x)}
 if(t.closest('.f')&&t.tagName=='INPUT')t.closest('.f').classList.remove('ok','no','zeig')});
document.addEventListener('keydown',ev=>{if(ev.key!='Enter')return;if(ev.target.id=='ein')taste('=');else if(ev.target.closest('.karte .f'))pruefe()});
addEventListener('hashchange',()=>wechsel(location.hash.slice(1)));
if(/dunkel/.test(location.search))wurzel.dataset.theme='dark';
wechsel(location.hash.slice(1)||'start');
