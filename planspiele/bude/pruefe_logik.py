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
const out = [], zeige = d => 'Einsatz ' + d.e + ' | ' + (d.t != null ? d.t + ' Sternfelder, 1 Stern ' + d.a1 + ', 2 Sterne ' + d.a2 : d.cats.filter(c => c.n).map(c => c.n + ' x ' + c.a).join(', ') || 'nur Nieten');
const alleVar = k => (k.varianten || [{}]).map((_, i) => varianteOf(k, i));
const tage = [...SOLO.filter(d => d.type === 'bude').flatMap(alleVar).map(d => ['Woche', d]), ...DUEL.map(d => ['Duell', d])];
for (const [art, d] of tage) {
  const rv = d.rival ? statsOf(d.rival.design) : null, s0 = statsOf(startDesign(d));
  const b = bestDesign(d.mix, tagOpt(d, { rival: rv, kasse: START_KASSE }));
  const x0 = expectDay(s0, rv, d.mix), r0 = riskOf(s0, x0.n, START_KASSE), p0 = r0.profit + (d.fest && sponsorOk(d.fest, s0) ? d.fest.zuschuss : 0);
  let g = 0, ru = 0; const N = 2000, n = expectDay(b.stats, rv, d.mix).n;
  for (let i = 0; i < N; i++) {
    const bo = [{ stats: b.stats, kasse: START_KASSE }]; if (rv) bo.push({ stats: rv, kasse: 1e6 });
    const r = simulateDay(d.mix, bo); g += r.end[0].kasse - START_KASSE + b.plus; ru += r.end[0].ruinAt >= 0;
  }
  out.push(art + ' ' + d.title + (d.varianten ? ' (Variante ' + d.variante + (d.fest ? ': ' + JSON.stringify(d.fest) : '') + (d.minQuote ? ', Quote ' + d.minQuote : '') + (d.rival ? ', Krause ' + zeige(d.rival.design) : '') + ')' : '') + ' ' + JSON.stringify(d.mix));
  out.push('   bestes Angebot: ' + zeige(b.design) + ' | Zug ' + b.stats.zug.join(' / ') + ' | ' + n.toFixed(1) + ' Spiele | E(X) ' + b.stats.EX.toFixed(4) + ', Quote ' + b.stats.quote.toFixed(4));
  out.push('   erwartet ' + b.exp.toFixed(2) + ' | mit Pleite gerechnet ' + b.profit.toFixed(2) + ' (Risiko ' + (100 * b.ruin).toFixed(1) + ' %) | simuliert ' + (g / N).toFixed(2) + ' (Pleite ' + (100 * ru / N).toFixed(1) + ' %)');
  out.push('   Start: ' + zeige(startDesign(d)) + ' | E(X) ' + s0.EX.toFixed(4) + ', sigma ' + s0.sd.toFixed(4) + ', Zug ' + s0.zug.join(' / ') + ' | ' + p0.toFixed(2) + ' = ' + (100 * p0 / b.profit).toFixed(0) + ' % davon');
  if (d.fest || d.doppel) {
    const L = bestDesign(d.mix, tagOpt(d, { kasse: START_KASSE, alle: true }));
    out.push('   naechste: ' + L.slice(1, 5).map(x => zeige(x.design) + ' -> ' + x.profit.toFixed(2)).join(' || '));
    if (d.fest) { const tr = L.filter(x => x.plus > 0), lo = festLoesung(d.fest); out.push('   Plakat getroffen von ' + tr.length + ' Aufteilung(en)' + (tr.length === 1 && L[0].plus > 0 && L[0].design.cats[0].n === lo[0] && L[0].design.cats[2].n === lo[1] ? ', das ist das beste Angebot und festLoesung' : ' FEHLER') + ' | Vorschlag trifft: ' + sponsorOk(d.fest, s0)); }
    if (d.doppel) {
      /* wer nicht rechnet: beste Wahl unter den Angeboten, die nach der Fehlvorstellung P(1 Stern) = p(1-p) genauso aussaehen */
      const st = b.stats, pv = st.aus.map(x => x.p);
      out.push('   Verteilung des besten Angebots: ' + pv.map(x => x.toFixed(4)).join(' / '));
      /* wer nur einen Pfad fuer "genau ein Stern" zaehlt, plant mit P(1 Stern) = p(1-p): bestes Angebot nach dieser Rechnung, bewertet mit der richtigen */
      const stufe = (v, g) => v >= GROUPS[g].stufen[1] - 1e-9 ? 1 : v >= GROUPS[g].stufen[0] - 1e-9 ? 0.6 : 0;
      let bn = null;
      for (const x of L) { const ds = x.design, p = ds.t / 12, P1 = p * (1 - p), P2 = p * p, EA = ds.a1 * P1 + ds.a2 * P2, top = Math.max(ds.a1, ds.a2);
        const ch = (ds.a1 > 0 && ds.a1 >= ds.e ? P1 : 0) + (ds.a2 >= ds.e ? P2 : 0), zug = [top / ds.e < 2 ? 0 : stufe(ch, 0), stufe(EA / ds.e, 1), stufe(top / ds.e, 2)];
        let val = 0; for (let g = 0; g < 3; g++) val += d.mix[g] * zug[g] * share(g, ds.e) * (ds.e - EA);
        if (!bn || val > bn.val + 1e-9) bn = { x, val }; }
      out.push('   mit nur einem Pfad fuer "genau ein Stern" geplant: ' + zeige(bn.x.design) + ' | vermeintlich ' + bn.val.toFixed(2) + ' -> tatsaechlich ' + bn.x.profit.toFixed(2) + ' (Quote ' + bn.x.stats.quote.toFixed(4) + ', Zug ' + bn.x.stats.zug.join(' / ') + ')');
    }
  }
}
const zeigeW = w => Object.entries(w).filter(([, v]) => v != null).map(([k, v]) => k + ' ' + (typeof v === 'number' ? +v.toFixed(4) : v)).join(', ');
for (const d of [...WIESN, ...VEGAS].flatMap(alleVar)) {
  const L = rangliste(d), z = zielOf(d), best = L[0];
  out.push(STUFEN.find(s => s.key === d.stufe).name + ' ' + d.nr + ' ' + d.title + ' (Variante ' + d.variante + ': ' + JSON.stringify(d.varianten[d.variante]) + '): Ziel ' + zeigeW(z) + (zeigeW(best.w) === zeigeW(z) ? ' = beste Wahl' : ' WEICHT AB von der besten Wahl ' + zeigeW(best.w)));
  out.push('   erwartet ' + best.wert.toFixed(2) + ' | naechste: ' + L.slice(1, 4).map(x => zeigeW(x.w) + ' -> ' + x.wert.toFixed(2)).join(' | '));
  let g = 0; const N = 4000; for (let i = 0; i < N; i++) g += abrechnungOf(d, best.w, simulateShow(d, best.w)).delta;
  out.push('   simuliert ' + (g / N).toFixed(2));
  if (d.type === 'show' || d.type === 'histo') { const F = binomCdf(d.n, d.hit / FELDER); out.push('   P(X <= ' + z.b + ') = ' + F[z.b].toFixed(4) + ', eine weniger: ' + F[z.b - 1].toFixed(4)); }
  if (d.type === 'histo') out.push('   Wette P(' + d.wette.a + ' <= X <= ' + d.wette.b + ') = ' + intervallP(d.n, d.hit / FELDER, d.wette.a, d.wette.b).toFixed(4));
  if (d.type === 'zelt') { const k = kennzahlen(d), P = c => intervallP(d.n, k.p, k.mu - c, k.mu + c); out.push('   mu ' + k.mu + ', sigma ' + k.sd.toFixed(4) + ', [' + (k.mu - z.c) + '; ' + (k.mu + z.c) + '] P = ' + P(z.c).toFixed(4) + ', c - 1: ' + P(z.c - 1).toFixed(4)); }
  if (d.type === 'live') { const q = 1 - d.hit / FELDER; out.push('   P(X >= 1) bei n = ' + z.n + ': ' + (1 - q ** z.n).toFixed(4) + ', bei n - 1: ' + (1 - q ** (z.n - 1)).toFixed(4)); }
  if (TEST.includes(d.type)) {
    const zeile = w => { const r = regelOf(d, w), f = fehlerOf(d, r); return (d.type === 'umfang' ? 'n ' + r.n + ', ' : '') + (r.seite === 'l' ? 'bis ' : 'ab ') + r.k + ': alpha ' + f.alpha.toFixed(4) + ', beta ' + f.beta.toFixed(4) + ', ohne Praemien ' + testGrund(d, w).toFixed(2); };
    const nachbarn = d.type === 'umfang' ? [-2, -1, 0, 1, 2].map(i => ({ n: z.n + i * d.nStep })) : [-2, -1, 0, 1, 2].map(i => ({ ...z, k: z.k + i }));
    nachbarn.forEach(w => out.push('   ' + zeile(w)));
    if (d.type === 'niveau') out.push('   bestes linksseitiges: ' + zeigeW(L.find(x => x.w.seite === 'l').w) + ' -> ' + L.find(x => x.w.seite === 'l').wert.toFixed(2));
  }
}
const ohne = STUFEN.flatMap(s => s.kapitel).concat(DUEL).flatMap(d => [...d.checks.zug, ...d.checks.vor]).filter(id => !CHECKS[id]);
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
            [browser, "--headless", "--disable-gpu", "--virtual-time-budget=400000", "--dump-dom", seite.as_uri()],
            capture_output=True, timeout=600,
        ).stdout.decode("utf-8", "replace")
    treffer = re.search(r'<pre id="o">(.*?)</pre>', dom, re.S)
    if not treffer:
        sys.exit("Keine Ausgabe: Die Spiellogik ist im Browser nicht durchgelaufen (Syntaxfehler?).")
    sys.stdout.reconfigure(encoding="utf-8")
    print(treffer.group(1).replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&"))


if __name__ == "__main__":
    main()
