// Spielt ein Kapitel in der Ein-Datei-Fassung durch, als Datei und im abgeschotteten Rahmen: node testfassung_spielen.js datei.html kaffee
const {chromium}=require('playwright'),fs=require('fs');const KAP=process.argv[3]||'handgeld';(async()=>{const b=await chromium.launch(),L=[];
const spiel=async(p,f,n)=>{await f.waitForSelector('.modell');await f.click(`a.modell[data-kapitel=${KAP}]`);await f.waitForSelector('[data-act=start]');await f.locator('[data-act=start]').nth(1).click();
 for(let i=0;i<40;i++){await p.waitForTimeout(150);if(await f.locator('.kopfbilanz, a.btn:has-text("Zur Übersicht")').count())break;if(await f.locator('[data-act=gelesen]').count()){await f.click('[data-act=gelesen]');continue}
  if(await f.locator('#weiter').count()){await f.click('#weiter');continue}
  if(await f.locator('[data-act=los]').count()){await f.fill('#ein-0','20000');await f.click('[data-act=los]');await f.waitForSelector('#weiter',{timeout:12000});continue}
  if(await f.locator('[data-act=kauf]').count()){await f.click('[data-act=kauf]');continue}if(await f.locator('[data-act=tipp]').count()){await f.click('[data-act=tipp]');continue}}
 await p.waitForTimeout(500);console.log(n||'sandbox','Flächen',await f.locator('#app').count(),await f.locator('#kulisse').count(),'Höhe',await f.evaluate('document.documentElement.scrollHeight'));const m=await f.locator('mjx-container').count();await f.click('a.btn:has-text("Zur Übersicht")');await f.waitForSelector('.modell');console.log('Flächen am Ende',await f.locator('#app').count());console.log(n||'sandbox','durchgespielt, zurück auf der Startseite')};
const neu=async t=>{const c=await b.newContext({viewport:{width:1366,height:768}});const p=await c.newPage();p.on('pageerror',e=>console.log(t,'FEHLER',e.message));p.on('request',r=>/^http/.test(r.url())&&!/lokal/.test(r.url())&&console.log(t,'NETZ',r.url()));return p};
const datei=require('path').resolve(process.argv[2]);
await Promise.all([(async()=>{const p=await neu('datei');await p.goto('file://'+datei);await spiel(p,p.mainFrame(),'datei')})(),
(async()=>{const p=await neu('sandbox');await p.route('http://lokal/**',r=>r.fulfill(r.request().url().endsWith('x')?{contentType:'text/html',body:fs.readFileSync(datei)}:{contentType:'text/html',body:'<iframe sandbox="allow-scripts" src="/x" style="width:1340px;height:740px"></iframe>'}));await p.goto('http://lokal/');await p.waitForTimeout(500);await spiel(p,p.frames()[1])})()]);
await b.close()})().catch(e=>{console.log(e.message.slice(0,400));process.exit(1)})
