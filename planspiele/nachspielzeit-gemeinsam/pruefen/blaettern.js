// node blaettern.js handgeld kaffee …
// Blättern: jedes Kapitel echt durchspielen, vor jeder Karte ganz zurück und wieder vor; Höhe, Eingaben, Reihenfolge prüfen
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all(process.argv.slice(2).map(async k=>{let n=0,max=0,F=[];const c=await b.newContext({viewport:{width:1366,height:768}});await c.route('https://**',r=>r.abort());
for(const seed of [3,8,14,21]){const p=await c.newPage();p.on('pageerror',e=>F.push('Fehler '+e.message));const wahl=await (async()=>{await p.goto('file://'+require('path').resolve(__dirname,'../../nachspielzeit-1')+'/'+k+'/index.html?fast&frei&seed='+seed);await p.waitForTimeout(200);return p.evaluate(s=>{const b=[...document.querySelectorAll('[data-act=start]')];b[s%b.length].click()},seed)})();
const r=await p.evaluate(async()=>{const $=q=>document.querySelector(q),K=Kapitel,F=[];let n=0,max=0;const pf=i=>{const e=document.querySelectorAll('.blaettern button')[i];return e&&!e.style.visibility?e:null},hoehe=w=>{const h=document.documentElement.scrollHeight;n++;if(h>max)max=h;if(h>768)F.push(w+' '+h)};
 const rund=w=>{if($('#ein-0'))K.setzeFeld($('#ein-0'),'17');if($('#r-t'))K.setzeFeld($('#r-t'),'2*3');const z=()=>[...document.querySelectorAll('input[type=text]')].map(e=>e.value).join('|')+$('.punkte').textContent+$('.mitte').textContent,vor=z(),T=[],seite=$('.buero').firstChild.textContent;let g=0;
  while(pf(0)&&g++<20){pf(0).click();hoehe(w+' zurück');T.push($('.rede').textContent);if($('.buero').firstChild.textContent!==seite)F.push(w+' links anders');if($('#ein-0')||$('[data-act=antwort]'))F.push(w+' Eingabe im Rückblick')}
  let h=T.slice(0,-1).reverse(),i=0;while(pf(1)&&g-->0){pf(1).click();if(i<h.length&&$('.rede').textContent!==h[i])F.push(w+' Reihenfolge');i++}if(z()!==vor)F.push(w+' Eingaben verloren');return T.length};
 const Z=[];for(let t=0;t<60&&K.schritt.typ!=='bilanz';t++){const a=K.schritt,w=a.typ+a.was;if(a.typ==='lauf'){if($('.blaettern'))F.push('Pfeil im Bericht');$('#weiter').click();continue}
  hoehe(w);Z.push(w+($('[data-act=gelesen]')?'m':'')+':'+rund(w));if($('[data-act=gelesen]')){$('#weiter').click();continue}
  if(a.typ==='entscheidung'){K.setzeFeld($('#ein-0'),String(a.e.beste(K.S.s).toFixed(2)).replace('.',','));$('[data-act=los]').click();continue}
  const q=K.frageJetzt(),so=[].concat(q.soll),g=x=>x.forEach((v,i)=>K.setzeFeld(document.getElementById('ein-'+i),String(+v.toFixed(4)).replace('.',',')));
  if(a.was%3!==1){g(so.map(v=>v*1.37+3));$('[data-act=antwort]').click();hoehe(w+' falsch');rund(w+' falsch')} if(a.was===3)$('[data-act=kauf]')&&$('[data-act=kauf]').click();else{g(so);$('[data-act=antwort]').click()}
  hoehe(w+' gelöst');rund(w+' gelöst');if(!$('#weiter')){F.push(w+' nicht gelöst');break}$('#weiter').click()}
 return{n,max,F:[...new Set(F)],Z:Z.join(' ')}});n+=r.n;max=Math.max(max,r.max);F.push(...r.F.map(f=>seed+' '+f));if(seed===3)console.log(k,r.Z);await p.close()}
console.log(k,n,'Karten, höchste',max,F.length?F.slice(0,8):'ok')}));await b.close()})();
