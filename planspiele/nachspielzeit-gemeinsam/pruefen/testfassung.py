"""Alle Kapitel von Nachspielzeit in einer HTML-Datei, für die Vorschau in der App (öffnet nur eine Datei).
MATHJAX=<…/es5> python testfassung.py ziel.html"""
import os,re,json,sys
from pathlib import Path
W=Path(__file__).resolve().parents[2]/'nachspielzeit-1'
mj=(Path(os.environ['MATHJAX'])/'tex-svg.js').read_text(encoding='utf-8').replace('</script','<\\/script')
def seite(p):
    h=p.read_text(encoding='utf-8'); js=[]; css=[]
    for m in re.finditer(r'<link rel="stylesheet" href="([^"]+)">|<style>(.*?)</style>',h,re.S): css.append((p.parent/m[1]).read_text(encoding='utf-8') if m[1] else m[2])
    for m in re.finditer(r'<script(?: src="([^"]+)")?>(.*?)</script>',h,re.S): js.append((p.parent/m[1]).read_text(encoding='utf-8') if m[1] else m[2])
    body=re.sub(r'<script.*?</script>','',re.search(r'<body[^>]*>(.*)</body>',h,re.S)[1],flags=re.S)
    j='\n;\n'.join(js); a="document.head.append(Object.assign(document.createElement('script'), { src: 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js', async: true }));"
    assert a in j; j=j.replace(a,'ladeFormeln();').replace('location.replace(START)',"zeige('start')")
    assert j.count('window.MathJax = {')==1; j=j.replace('window.MathJax = {','window.MathJax = window.MathJax && window.MathJax.typesetPromise ? window.MathJax : {')
    a='let frei = m ? m[1] !== \'0\' : false;'; assert a in j; i=j.index(a); j=j.replace(a,'let frei = true;').replace('if (!m && speicher) try { frei = !!speicher','if (false) try { frei = !!speicher')
    assert '</script' not in j.lower()
    return '\n'.join(css),body,j
K={'start':seite(W/'index.html'),**{p.parent.name:seite(p) for p in sorted(W.glob('*/index.html'))}}
kopf='''const nr = ++lauf, lebt = () => nr === lauf, requestAnimationFrame = f => window.requestAnimationFrame(t => { if (lebt()) f(t); }), setTimeout = (f, ms) => window.setTimeout(() => { if (lebt()) f(); }, ms), addEventListener = (t, f, o) => window.addEventListener(t, e => { if (lebt()) f(e); }, o);\n'''
STARTER=',\n'.join(f'{k}() {{ {kopf}{v[2]}\n}}' for k,v in K.items())
html=f'''<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Nachspielzeit</title>
<style id="stil"></style></head><body>
<script type="text/plain" id="mj">{mj}</script>
<div id="seite"></div>
<script>
let lauf = 0, formeln = false;
const SEITEN = {json.dumps({k:v[:2] for k,v in K.items()},ensure_ascii=False).replace('</','<\\/')};
function ladeFormeln() {{ if (formeln) return; formeln = true; const s = document.createElement('script'); s.textContent = document.getElementById('mj').textContent.replaceAll('<\\\\/script', '</' + 'script'); document.head.append(s); }}
const START_ = {{ {STARTER} }};
function zeige(name) {{ [...document.body.children].forEach(e => {{ if (e.tagName !== 'SCRIPT' && e.id !== 'seite') e.remove(); }}); document.body.removeAttribute('style'); document.body.className = ''; document.getElementById('stil').textContent = SEITEN[name][0]; document.getElementById('seite').innerHTML = SEITEN[name][1]; scrollTo(0, 0); START_[name](); }}
document.addEventListener('click', e => {{ const a = e.target.closest('a[href]'); if (!a) return; e.preventDefault(); const h = a.getAttribute('href'); const n = Object.keys(START_).find(k => k !== 'start' && h.includes(k)); if (n) zeige(n); else if (/index\\.html$|^\\.\\.\\/$/.test(h)) zeige('start'); }}, true);
zeige('start');
</script></body></html>'''
o=Path(sys.argv[1]); o.write_text(html,encoding='utf-8'); print(len(html)//1024,'KB')
