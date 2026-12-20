"""Balancing der Bude nachrechnen: führt die Spiellogik aus index.html in einem Headless-Browser aus.

Die Logik wird nicht nachgebaut, sondern aus index.html herausgeschnitten (Block „Spiellogik“ bis „Schauplätze“).
Aufruf: python planspiele/bude/pruefe_logik.py
Browser: Edge oder Chrome an den üblichen Orten, sonst Pfad in der Umgebungsvariable BROWSER.
"""
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

HIER = Path(__file__).parent
KANDIDATEN = [
    os.environ.get("BROWSER", ""),
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    "/usr/bin/chromium",
    "/usr/bin/google-chrome",
]

TEST = r"""
const out = [], zeige = d => 'Einsatz ' + d.e + ' | ' + (d.cats.filter(c => c.n).map(c => c.n + ' x ' + c.a).join(', ') || 'nur Nieten');
const start = { e: 1, cats: [{ n: 4, a: 1 }, { n: 2, a: 2 }, { n: 0, a: 5 }] }, s0 = statsOf(start);
out.push('Startrad: E(X) ' + s0.EX.toFixed(4) + ', sigma ' + s0.sd.toFixed(4) + ', Zug je Gruppe ' + s0.zug.join(' / '));
const tage = [...SOLO.filter(d => d.type === 'bude').map(d => ['Woche', d]), ...DUEL.map(d => ['Duell', d])];
for (const [art, d] of tage) {
  const rv = d.rival ? statsOf(d.rival.design) : null;
  const b = bestDesign(d.mix, { minQuote: d.minQuote, rival: rv, kasse: START_KASSE });
  const x0 = expectDay(s0, rv, d.mix), r0 = riskOf(s0, x0.n, START_KASSE);
  let g = 0, ru = 0; const N = 2000, n = expectDay(b.stats, rv, d.mix).n;
  for (let i = 0; i < N; i++) {
    const bo = [{ stats: b.stats, kasse: START_KASSE }]; if (rv) bo.push({ stats: rv, kasse: 1e6 });
    const r = simulateDay(d.mix, bo); g += r.end[0].kasse - START_KASSE; ru += r.end[0].ruinAt >= 0;
  }
  out.push(art + ' ' + d.title + ' ' + JSON.stringify(d.mix));
  out.push('   bestes Angebot: ' + zeige(b.design) + ' | Zug ' + b.stats.zug.join(' / ') + ' | ' + n.toFixed(1) + ' Spiele');
  out.push('   erwartet ' + b.exp.toFixed(2) + ' | mit Pleite gerechnet ' + b.profit.toFixed(2) + ' (Risiko ' + (100 * b.ruin).toFixed(1) + ' %) | simuliert ' + (g / N).toFixed(2) + ' (Pleite ' + (100 * ru / N).toFixed(1) + ' %)');
  out.push('   Startrad: ' + r0.profit.toFixed(2) + ' = ' + (100 * r0.profit / b.profit).toFixed(0) + ' % davon');
}
const zeigeW = w => Object.entries(w).filter(([, v]) => v != null).map(([k, v]) => k + ' ' + (typeof v === 'number' ? +v.toFixed(4) : v)).join(', ');
for (const d of WIESN) {
  const L = rangliste(d), z = zielOf(d), best = L[0];
  out.push('Oktoberfest ' + d.nr + ' ' + d.title + ': Ziel ' + zeigeW(z) + (zeigeW(best.w) === zeigeW(z) ? ' = beste Wahl' : ' WEICHT AB von der besten Wahl ' + zeigeW(best.w)));
  out.push('   erwartet ' + best.wert.toFixed(2) + ' | naechste: ' + L.slice(1, 4).map(x => zeigeW(x.w) + ' -> ' + x.wert.toFixed(2)).join(' | '));
  let g = 0; const N = 4000; for (let i = 0; i < N; i++) g += abrechnungOf(d, best.w, simulateShow(d, best.w)).delta;
  out.push('   simuliert ' + (g / N).toFixed(2));
  if (d.type === 'show' || d.type === 'histo') { const F = binomCdf(d.n, d.hit / FELDER); out.push('   P(X <= ' + z.b + ') = ' + F[z.b].toFixed(4) + ', eine weniger: ' + F[z.b - 1].toFixed(4)); }
  if (d.type === 'histo') out.push('   Wette P(' + d.wette.a + ' <= X <= ' + d.wette.b + ') = ' + intervallP(d.n, d.hit / FELDER, d.wette.a, d.wette.b).toFixed(4));
  if (d.type === 'zelt') { const k = kennzahlen(d), P = c => intervallP(d.n, k.p, k.mu - c, k.mu + c); out.push('   mu ' + k.mu + ', sigma ' + k.sd.toFixed(4) + ', [' + (k.mu - z.c) + '; ' + (k.mu + z.c) + '] P = ' + P(z.c).toFixed(4) + ', c - 1: ' + P(z.c - 1).toFixed(4)); }
  if (d.type === 'live') { const q = 1 - d.hit / FELDER; out.push('   P(X >= 1) bei n = ' + z.n + ': ' + (1 - q ** z.n).toFixed(4) + ', bei n - 1: ' + (1 - q ** (z.n - 1)).toFixed(4)); }
}
const ohne = [...SOLO, ...WIESN, ...DUEL].flatMap(d => [...d.checks.zug, ...d.checks.vor]).filter(id => !CHECKS[id]);
out.push('Checks ohne Kurztext: ' + (ohne.join(', ') || 'keine'));
document.body.innerHTML = '<pre id="o">' + out.join('\n') + '</pre>';
"""


def main():
    browser = next((k for k in KANDIDATEN if k and Path(k).exists()), None)
    if not browser:
        sys.exit("Kein Browser gefunden. Pfad in BROWSER setzen.")
    html = (HIER / "index.html").read_text(encoding="utf-8")
    logik = html[html.index("/* ================= Spiellogik"):html.index("/* ================= Schauplätze")]
    with tempfile.TemporaryDirectory() as tmp:
        seite = Path(tmp) / "test.html"
        seite.write_text('<!doctype html><meta charset="utf-8"><body><script>' + logik + TEST + "</script></body>", encoding="utf-8")
        dom = subprocess.run(
            [browser, "--headless", "--disable-gpu", "--virtual-time-budget=120000", "--dump-dom", seite.as_uri()],
            capture_output=True, timeout=300,
        ).stdout.decode("utf-8", "replace")
    treffer = re.search(r'<pre id="o">(.*?)</pre>', dom, re.S)
    if not treffer:
        sys.exit("Keine Ausgabe: Die Spiellogik ist im Browser nicht durchgelaufen (Syntaxfehler?).")
    sys.stdout.reconfigure(encoding="utf-8")
    print(treffer.group(1).replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&"))


if __name__ == "__main__":
    main()
