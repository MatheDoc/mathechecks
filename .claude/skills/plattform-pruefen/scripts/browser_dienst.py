"""Ein Browser je Prüfer, der zwischen Aufrufen offen bleibt.
python browser_dienst.py <port> <handy|desktop> <ausgabeordner> <basis-url>
POST / mit JSON {"tu": ..., ...}; Antwort JSON.
"""
import json, sys, time
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

port, geraet, out, basis = int(sys.argv[1]), sys.argv[2], Path(sys.argv[3]).resolve(), sys.argv[4]
out.mkdir(parents=True, exist_ok=True)
handy = geraet == "handy"
pw = sync_playwright().start()
br = pw.chromium.launch(channel="msedge", headless=True)
ctx = br.new_context(viewport={"width": 390, "height": 700} if handy else {"width": 1366, "height": 768},
                     is_mobile=handy, has_touch=handy, device_scale_factor=1.5 if handy else 1, locale="de-DE", accept_downloads=True,
                     **({"user_agent": pw.devices["Pixel 5"]["user_agent"]} if handy else {}))
protokoll, gesperrt, nr = [], [], 0
SPERRE = ("supabase.co", "google-analytics", "googletagmanager", "doubleclick")

def route(r):
    if any(s in r.request.url for s in SPERRE):
        gesperrt.append(r.request.method + " " + r.request.url[:120])
        return r.abort()
    r.continue_()

ctx.route("**/*", route)

def neu(p):
    p.on("pageerror", lambda e: protokoll.append("Skriptfehler: " + str(e)[:300]))
    p.on("console", lambda m: protokoll.append("Konsole: " + m.text[:300]) if m.type == "error" else None)
    p.on("dialog", lambda d: (protokoll.append("Dialog: " + d.message), d.accept()))
    p.on("download", lambda d: protokoll.append("Download: " + d.suggested_filename))
    p.on("response", lambda r: protokoll.append(f"HTTP {r.status} {r.url[:150]}") if r.status >= 400 else None)

ctx.on("page", neu)
seite = ctx.new_page()

ELEMENTE = """() => { const a=[]; let i=0;
 document.querySelectorAll('[data-pruef]').forEach(e=>e.removeAttribute('data-pruef'));
 for (const e of document.querySelectorAll('a,button,input,select,textarea,summary,[role=button],[role=option],[role=tab],[onclick],[tabindex="0"]')) {
  if (!e.checkVisibility({visibilityProperty:true,opacityProperty:true,contentVisibilityAuto:true})) continue; const r=e.getBoundingClientRect(), s=getComputedStyle(e);
  if (r.width<2||r.height<2||s.visibility=='hidden'||s.display=='none'||r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth) continue;
  i++; e.setAttribute('data-pruef', i);
  a.push(`${i}: ${e.tagName.toLowerCase()}${e.type&&e.tagName=='INPUT'?'['+e.type+']':''} "${(e.innerText||e.value||e.placeholder||e.getAttribute('aria-label')||e.title||'').trim().replace(/\\s+/g,' ').slice(0,80)}" @${Math.round(r.left+r.width/2)},${Math.round(r.top+r.height/2)}${e.disabled?' (gesperrt)':''}`);
 } return a; }"""

def tue(b):
    global seite, nr
    t, vorher = b["tu"], len(ctx.pages)
    if t == "oeffne": seite.goto(basis + b.get("pfad", "/"), wait_until="load", timeout=30000)
    elif t == "klick":
        if "nr" in b: seite.locator(f'[data-pruef="{b["nr"]}"]').click(timeout=5000)
        elif "text" in b: seite.get_by_text(b["text"]).first.click(timeout=5000)
        elif handy: seite.touchscreen.tap(b["x"], b["y"])
        else: seite.mouse.click(b["x"], b["y"])
    elif t == "tippe": seite.keyboard.type(b["text"], delay=30)
    elif t == "taste": seite.keyboard.press(b["taste"])
    elif t == "waehle": seite.locator(f'[data-pruef="{b["nr"]}"]').select_option(label=b["text"])
    elif t == "zeige": seite.mouse.move(b["x"], b["y"])
    elif t == "scrolle":
        # am Zeiger scrollen, damit auch Scrollbereiche innerhalb der Seite gehen
        v = seite.viewport_size
        seite.mouse.move(b.get("x", v["width"] // 2), b.get("y", v["height"] // 2))
        seite.mouse.wheel(0, b.get("um", 500))
    elif t == "zurueck": seite.go_back(timeout=15000)
    elif t == "tab": seite = ctx.pages[b["nr"]]; seite.bring_to_front()
    elif t != "sieh": raise ValueError("unbekannt: " + t)
    seite.wait_for_timeout(b.get("warte", 900))
    if len(ctx.pages) > vorher: seite = ctx.pages[-1]; seite.wait_for_timeout(1500)
    nr += 1
    bild = out / f"{nr:03d}.png"
    seite.screenshot(path=str(bild), timeout=20000)
    text = seite.evaluate("() => document.body.innerText")
    meld = protokoll[:]; protokoll.clear()
    return {"bild": str(bild).replace("\\", "/"), "adresse": seite.url.replace(basis, ""), "titel": seite.title(),
            "tabs": len(ctx.pages), "elemente_im_bild": seite.evaluate(ELEMENTE), "meldungen": meld,
            **({"seitentext": text[:15000]} if b.get("text_lesen") else {})}

class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_POST(self):
        b = {}
        try:
            b = json.loads(self.rfile.read(int(self.headers["Content-Length"])).decode("utf-8"))
            a = tue(b)
        except Exception as e:
            a = {"fehler": str(e)[:600]}
        with open(out / "verlauf.jsonl", "a", encoding="utf-8") as f:
            f.write(json.dumps({"zeit": time.strftime("%H:%M:%S"), "befehl": b, "adresse": a.get("adresse"), "bild": a.get("bild"),
                                "meldungen": a.get("meldungen"), "fehler": a.get("fehler"), "gesperrt": gesperrt[:]}, ensure_ascii=False) + "\n")
        gesperrt.clear()
        d = json.dumps(a, ensure_ascii=False, indent=1).encode("utf-8")
        self.send_response(200); self.send_header("Content-Type", "application/json; charset=utf-8"); self.end_headers(); self.wfile.write(d)

HTTPServer(("127.0.0.1", port), H).serve_forever()
