"""Baut eine Seite, auf der der Fachautor Aufgaben beurteilt (nur lokal, _pilot/ ist nicht im Repo).

python pruefen/sichtung.py <name> <kennung> [<kennung> ...]
z. B. python pruefen/sichtung.py sichtung-2 fb30 fb31 va20   schreibt _pilot/sichtung/sichtung-2.html
Jeder Name hat seinen eigenen Speicher im Browser, deshalb je Sichtung einen neuen nehmen.
"""
import base64
import json
import re
import sys
from pathlib import Path

HIER = Path(__file__).resolve().parents[1]
name, *kennungen = sys.argv[1:]
js = (HIER / "daten.js").read_text(encoding="utf-8")
D = json.loads(js[js.index("{"):js.rindex("}") + 1])
GEBIET = {c["id"]: lb["titel"] for lb in D["lernbereiche"] for c in lb["checks"]}
NACH_KENNUNG = {a["id"].split("-")[1]: a for a in D["aufgaben"]}

liste, bild = [], {}
for k in kennungen:
    a = NACH_KENNUNG[k]
    gebiet = " und ".join(dict.fromkeys(GEBIET[c] for t in a["teilaufgaben"] for c in t["checks"]))
    liste.append({**a, "kennung": k, "gebiet": gebiet})
    for b in re.findall(r"!\[.*?\]\((.+?)\)", json.dumps(a, ensure_ascii=False)):
        bild[b] = "data:image/png;base64," + base64.b64encode((HIER / "aufgaben/waldkante" / b).read_bytes()).decode()
daten = json.dumps({"aufgaben": liste, "bild": bild, "firma": D["firma"], "einheiten": D["einheiten"]}, ensure_ascii=False).replace("</", "<\\/")

SEITE = r'''<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sichtung Probeklausur</title>
<script>MathJax={tex:{inlineMath:[['$','$']],displayMath:[['$$','$$']]}}</script><script async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js"></script>
<style>body{margin:0;background:#f4f4f8;color:#17181f;font:17px/1.5 system-ui,sans-serif}main{max-width:820px;margin:0 auto;padding:24px 16px 120px}h1{font-size:1.6rem;margin:0 0 6px}
article{background:#fff;border:1px solid #d9dae6;border-radius:12px;padding:22px 24px;margin:22px 0}article.fertig{border-color:#4b43c1}h2{font-size:1.2rem;margin:0}.meta{color:#5b5d70;font-size:.92rem;margin:2px 0 10px}ul{margin:0 0 9px;padding-left:1.3em}
p{margin:0 0 9px}img{display:block;width:min(100%,460px);margin:8px auto}.ta{display:grid;grid-template-columns:1.6em minmax(0,1fr) auto;gap:0 6px;margin:10px 0}.pkt{align-self:end;white-space:nowrap;color:#5b5d70;padding-bottom:9px}mjx-container[display=true]{overflow-x:auto;overflow-y:hidden}
.ta>div,article>p{min-width:0;overflow-x:auto;overflow-y:hidden}details{margin:12px 0}summary{cursor:pointer;color:#4b43c1}.urteil{display:flex;flex-wrap:wrap;gap:8px;border-top:1px solid #d9dae6;padding-top:14px}button{font:inherit;min-height:42px;padding:6px 14px;border:1.5px solid #b9bbcd;border-radius:8px;background:#fff;color:inherit;cursor:pointer}button[aria-pressed=true],#kopieren{background:#4b43c1;border-color:#4b43c1;color:#fff}
.urteil .extra{margin-left:auto}textarea{box-sizing:border-box;width:100%;min-height:64px;margin-top:10px;padding:8px 10px;font:inherit;border:1.5px solid #b9bbcd;border-radius:8px}footer{position:fixed;inset:auto 0 0;background:#fff;border-top:1px solid #d9dae6;padding:10px 16px;display:flex;gap:16px;align-items:center;justify-content:center}#aus{display:none}:focus-visible{outline:3px solid #8f89ea;outline-offset:2px}</style></head><body><main>
<h1>__ANZAHL__ Aufgaben zum Sichten</h1><p>Klick je Aufgabe an, wie schwer sie ist: 1 zu leicht, 3 passt, 5 zu schwer. „Gefällt nicht“ kannst du zusätzlich wählen. Ein Stichwort dazu hilft, zum Beispiel „c) zu schwer“. Alles wird in diesem Browser gespeichert, du kannst also unterbrechen. Am Ende kopierst du die Urteile und fügst sie im Chat ein.</p><div id="liste"></div><textarea id="aus" aria-label="Urteile zum Kopieren" readonly></textarea></main>
<footer><span id="stand" aria-live="polite"></span><button id="kopieren">Urteile kopieren</button></footer><script>
const D=__DATEN__,U=['1 zu leicht','2 eher leicht','3 passt','4 eher schwer','5 zu schwer'],M='__NAME__';let z={};try{z=JSON.parse(localStorage.getItem(M))||{}}catch{}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const stufen=a=>[['leicht','I'],['mittel','II'],['schwer','III']].map(([n,b])=>[n,a.teilaufgaben.reduce((s,t)=>s+(t.afb===b?t.punkte:0),0)]).filter(x=>x[1]).map(([n,p])=>`${n}: ${p} P`).join(', ');
const text=m=>m.trim().replace(/align\*/g,'aligned').split(/\n\s*\n/).map(a=>{const b=a.match(/^\s*!\[(.*?)\]\((.+?)\)/);if(/^\s*- /.test(a))return`<ul>${a.trim().split(/\n\s*- |^- /).filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;return b?`<img src="${D.bild[b[2]]}" alt="${esc(b[1]).replace(/[$"]/g,'')}">`:`<p>${esc(a).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')}</p>`}).join('');
document.getElementById('liste').innerHTML=D.aufgaben.map((a,i)=>{const p=a.teilaufgaben.reduce((s,t)=>s+t.punkte,0),f=a.firma===undefined?D.firma+' '+D.einheiten:a.firma==='kurz'?D.firma:'';
return `<article data-k="${a.kennung}"><h2>${i+1}. ${esc(a.kurz)}</h2><p class="meta">${esc(a.gebiet)}, Teil ${a.teil}, ${p} Punkte, etwa ${Math.round(p*90/40)} Minuten, Kennung ${a.kennung}<br>${stufen(a)}</p>${f?text(f):''}${text(a.einleitung)}${a.teilaufgaben.map((t,j)=>`<div class="ta"><span>${'abcdefgh'[j]})</span><div>${text(t.text)}</div><span class="pkt">/ ${t.punkte}</span></div>`).join('')}<details><summary>Lösung zeigen</summary>${a.teilaufgaben.map((t,j)=>`<div class="ta"><span>${'abcdefgh'[j]})</span><div>${text(t.loesung)}</div></div>`).join('')}</details><div class="urteil" role="group" aria-label="Urteil zu ${esc(a.kurz)}">${U.map(u=>`<button data-u="${u}">${u}</button>`).join('')}<button class="extra" data-g>gefällt nicht</button></div><textarea aria-label="Kommentar zu ${esc(a.kurz)}" placeholder="Stichwort (freiwillig)"></textarea></article>`}).join('');
function zeig(){let n=0;document.querySelectorAll('article').forEach(e=>{const s=z[e.dataset.k]||{};const f=!!(s.u||s.g);e.classList.toggle('fertig',f);if(f)n++;e.querySelector('[data-g]').setAttribute('aria-pressed',!!s.g);e.querySelectorAll('[data-u]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.u===s.u))});document.getElementById('stand').textContent=n+' von __ANZAHL__ beurteilt'}
const merke=()=>{try{localStorage.setItem(M,JSON.stringify(z))}catch{}zeig()};
document.querySelectorAll('article').forEach(e=>{const k=e.dataset.k,t=e.querySelector('textarea');t.value=(z[k]||{}).t||'';t.oninput=()=>{z[k]={...z[k],t:t.value};merke()};e.querySelector('[data-g]').onclick=()=>{z[k]={...z[k],g:!(z[k]||{}).g};merke()};e.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{z[k]={...z[k],u:(z[k]||{}).u===b.dataset.u?'':b.dataset.u};merke()})});
document.getElementById('kopieren').onclick=async e=>{const s='Urteile zur Sichtung:\n'+D.aufgaben.filter(a=>{const x=z[a.kennung]||{};return x.u||x.g||x.t}).map(a=>{const x=z[a.kennung];return `${a.kennung} ${a.kurz}: ${[x.u,x.g&&'gefällt nicht',x.t].filter(Boolean).join(' – ')}`}).join('\n');const b=e.target,t=document.getElementById('aus');t.value=s;try{await navigator.clipboard.writeText(s);b.textContent='Kopiert'}catch{t.style.display='block';t.focus();t.select();b.textContent='Bitte den markierten Text kopieren'}setTimeout(()=>b.textContent='Urteile kopieren',4000)};zeig();
</script></body></html>'''
ziel = HIER / "_pilot/sichtung" / f"{name}.html"
ziel.parent.mkdir(parents=True, exist_ok=True)
ziel.write_text(SEITE.replace("__ANZAHL__", str(len(liste))).replace("__NAME__", name).replace("__DATEN__", daten), encoding="utf-8")
print(len(liste), "Aufgaben,", len(bild), "Bilder:", ziel)
