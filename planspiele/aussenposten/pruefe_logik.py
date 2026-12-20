"""Logik des Planspiels „Außenposten“ prüfen, in zwei unabhängigen Teilen.

1. Die Spiellogik aus index.html (Block „Spiellogik“ bis „Oberfläche“) läuft in einem Browser ohne Fenster.
   Für jedes Kapitel und viele Startwerte wird je Runde geprüft:
   - Das Ziel der Runde ist die beste Wahl: Optionen und einzelne Zahlen durch Durchprobieren des ganzen Rasters,
     mehrere Zahlen (Bestellungen) gegen Nachbarn, skalierte und zufällige Eingaben.
   - Beste gegen nächstbeste Wahl: Abstand zur zweitbesten Option, bei scharfen Runden zum besten anderen Rasterwert,
     dazu jede Falle der Runde. Der Abstand muss über der Meisterungsgrenze liegen (2 %, mindestens 2 Cr).
   - Kalkulationswerte, Texte ohne „undefined“, und das Rechenwerk liefert mit den Daten der Runde den Lösungsweg.
2. Python rechnet die Zahlensätze mit Brüchen nach (Matrizenprodukt, Inverse, Gleichungssystem, Optimum)
   und vergleicht Ziel, Betrag und Kalkulationswerte mit dem, was das Spiel behauptet.

Aufruf: python planspiele/aussenposten/pruefe_logik.py [Startwerte, Vorgabe 300] [-v]
Browser: Edge oder Chrome an den üblichen Orten, sonst Pfad in der Umgebungsvariable BROWSER.
"""
import html as htmlmod
import json
import math
import os
import re
import subprocess
import sys
import tempfile
from fractions import Fraction as F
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
const out = [], dump = []; let fehler = 0, pruefungen = 0;
const melde = (was, text) => { fehler++; if (fehler <= 60) out.push('FEHLER ' + was + ': ' + text); };
const stat = {};
for (const kap of KAPITEL) for (let seed = 1; seed <= SEEDS; seed++) {
  let R; try { R = runden(kap.key, seed); } catch (e) { melde(kap.key + ' #' + seed, e.message); continue; }
  R.forEach((r, ri) => {
    const was = `${kap.key} ${ri + 1} (${r.key}) #${seed}`, S = stat[`${stufeOf(kap).name} ${kap.nr}.${ri + 1} ${r.key}`] ||= { n: 0, minAbs: 1e9, minRel: 1e9, minFalle: 1e9, nFalle: 0, best: {}, bestG: [1e9, -1e9] };
    const zi = { o: r.ziel.o ?? null, v: r.ziel.v ?? null }, g = ein => gerechnet(r, ein), bG = g(zi), grenze = Math.max(0.02 * Math.abs(bG), 2);
    pruefungen++; if (!(bG > 0)) melde(was, 'beste Wahl bringt nichts: ' + bG);
    if (r.felder && !imRaster(r, zi.v)) melde(was, 'Ziel liegt nicht im Raster: ' + zi.v);
    /* 1. Ziel gegen Durchprobieren */
    let kand = [];
    if (r.optionen) kand = r.optionen.map((_, o) => ({ o, v: null }));
    else if (r.felder.length === 1) { const Fd = r.felder[0], n = Math.round((Fd.hi - Fd.lo) / Fd.schritt); for (let i = 0; i <= n; i++) kand.push({ o: null, v: [r6(Fd.lo + i * Fd.schritt)] }); }
    else { const z0 = zi.v, rnd = zufall(seed * 31 + ri).rnd;
      z0.forEach((_, i) => [-50, -10, -5, -2, -1, 1, 2, 5, 10, 50].forEach(d => { const v = z0.slice(); v[i] += d; if (v[i] >= 0) kand.push({ o: null, v }); }));
      [-1, 1].forEach(d => kand.push({ o: null, v: z0.map(x => Math.max(0, x + d)) }));
      for (let k = 0; k <= 30; k++) kand.push({ o: null, v: z0.map(x => Math.round(x * k / 20)) });
      for (let k = 0; k < 300; k++) kand.push({ o: null, v: z0.map(x => Math.max(0, Math.round((x + 20 * rnd()) * (0.3 + 1.4 * rnd())))) }); }
    let zweit = -1e9;
    kand.forEach(k => { if (gleich(r, k, zi)) return; const x = g(k); pruefungen++; if (x > bG + 1e-6) melde(was, `Eingabe ${JSON.stringify(k)} bringt ${x.toFixed(2)}, das Ziel ${JSON.stringify(zi)} nur ${bG.toFixed(2)}`); if (x > zweit) zweit = x; });
    if (Math.abs(beste(r).G - bG) > 1e-9) melde(was, 'beste() weicht ab');
    /* 2. beste gegen nächstbeste Wahl */
    if (r.optionen || r.scharf) { const a = bG - zweit; pruefungen++; if (a <= (r.optionen ? grenze : 1e-6)) melde(was, `nächstbeste Wahl liegt nur ${a.toFixed(2)} zurück (beste ${bG.toFixed(2)})`); S.minAbs = Math.min(S.minAbs, a); S.minRel = Math.min(S.minRel, a / Math.abs(bG)); }
    if (r.optionen && werte(r, zi).ok !== true) melde(was, 'Ziel gilt nicht als richtig');
    r.fallen.forEach(f => { const ein = { o: f.o ?? null, v: f.v ?? null }; pruefungen++;
      if (r.felder && !imRaster(r, ein.v)) return;   /* Falle außerhalb des Rasters: kann niemand eingeben */
      if (gleich(r, ein, zi)) return melde(was, 'Falle fällt mit dem Ziel zusammen: ' + JSON.stringify(ein));
      const x = g(ein); S.nFalle++; S.minFalle = Math.min(S.minFalle, bG - x);
      if (bG - x <= grenze || werte(r, ein).ok) melde(was, `Falle ${JSON.stringify(ein)} liegt nur ${(bG - x).toFixed(2)} unter der besten Wahl (${bG.toFixed(2)})`);
      if (!fehlerbild(r, ein)) melde(was, 'Falle ohne Rückmeldung'); });
    if (r.optionen) r.optionen.forEach((_, o) => { if (o !== zi.o && !fehlerbild(r, { o, v: null })) melde(was, 'Option ' + o + ' ohne Rückmeldung'); });
    S.n++; const bk = zi.o != null ? 'Option ' + 'ABCD'[zi.o] : 'Zahl'; S.best[bk] = (S.best[bk] || 0) + 1; S.bestG = [Math.min(S.bestG[0], bG), Math.max(S.bestG[1], bG)];
    /* 3. Kalkulation */
    r.kalk.forEach(k => { pruefungen++; if (!isFinite(k.soll)) return melde(was, 'Kalkulation ' + k.id + ': ' + k.soll);
      if (!kalkOk(k, zahl(k.soll, 2))) melde(was, `Kalkulation ${k.id}: gerundeter Sollwert ${zahl(k.soll, 2)} wird nicht anerkannt`);
      (k.fehler || []).forEach(f => { if (kalkOk(k, zahl(f.wert, 2))) melde(was, `Kalkulation ${k.id}: Fehlerbild ${f.wert} gilt als richtig`); }); });
    /* 4. Texte, Lauf, Probelauf */
    const alle = r.optionen ? r.optionen.map((_, o) => ({ o, v: null })) : [zi, ...r.fallen.filter(f => f.v && imRaster(r, f.v)).map(f => ({ o: null, v: f.v }))];
    const texte = [r.titel, r.lage, r.akte, r.frage, r.los, r.erklaere(), ...r.kalk.flatMap(k => [k.label, ...(k.fehler || []).map(f => f.text)]), ...r.fallen.map(f => f.text), ...(r.optionen || []).map(o => o.label + (o.text || '')),
      ...r.tafeln.map(t => matHtml(t.M, t) + t.info), ...(r.felder || []).map(f => f.label), ...alle.flatMap(ein => { const e = r.erg(ein); return [r.sag(ein), ...e.zeilen.map(x => x.label + x.betrag), JSON.stringify(e.lauf)]; }), r.probe ? r.probe.label + r.probe.fn(zi.v) : ''].join(' ¦ ');
    pruefungen++; if (/undefined|NaN|\[object|Infinity/.test(texte)) melde(was, 'Text mit undefined/NaN: ' + texte.match(/.{0,50}(undefined|NaN|\[object|Infinity).{0,20}/)[0]);
    alle.forEach(ein => { const e = r.erg(ein), L = e.lauf; pruefungen++; if (Math.abs(sum(e.zeilen.map(x => x.betrag)) - e.G) > 1e-6) melde(was, 'Posten summieren sich nicht zum Betrag');
      if (L.tanks && !(L.anteil >= 0 && L.anteil <= 1 + 1e-9)) melde(was, 'Lauf: Anteil ' + L.anteil); });
    /* 5. Das Rechenwerk kommt mit den Daten der Runde auf den Lösungsweg */
    if (r.werk) { const e = rechenwerk(r.werk.text, speicher(r)); pruefungen++;
      if (!e || e.art === 'fehler') melde(was, 'Rechenwerk: ' + r.werk.text + ' → ' + (e && e.text));
      else if (r.werk.soll) { const ist = zahlen(e.wert).flat(); if (ist.length !== r.werk.soll.length || ist.some((x, i) => Math.abs(x - r.werk.soll[i]) > 1e-9)) melde(was, `Rechenwerk: ${r.werk.text} = ${ist}, erwartet ${r.werk.soll}`); }
      else { const L = r.werk.lgs; if (e.typ !== L.typ || e.p.map(qNum).some((x, i) => Math.abs(x - L.p[i]) > 1e-9 && !L.frei) || (L.d && e.richtungen[0].map(qNum).some((x, i) => Math.abs(x - L.d[i]) > 1e-9))) melde(was, 'Rechenwerk: Lösung von ' + r.werk.text + ' weicht ab'); } }
    if (seed <= ROHN) dump.push({ kap: kap.key, runde: r.key, seed, roh: r.roh, ziel: zi, G: bG, kalk: r.kalk.map(k => k.soll), opt: r.optionen ? r.optionen.map((_, o) => g({ o, v: null })) : null });
  });
}
/* Rechenwerk für sich */
const SP = { A: matVon([[5, 2, 1], [0, 4, 0], [1, 0, 6]]), B: matVon([[2, 3], [1, 2], [1, 2]]), m: matVon([[100], [200]]), S: matVon([[1, 2, 3], [2, 4, 6], [1, 1, 1]]) };
const rw = (text, soll) => { pruefungen++; const e = rechenwerk(text, SP), ist = !e ? 'leer' : e.art === 'fehler' ? 'FEHLER' : e.art === 'lgs' ? e.typ + (e.p ? ' ' + e.p.map(qText).join(';') + (e.richtungen.length ? ' + t ' + e.richtungen[0].map(qText).join(';') : '') : '') : zahlen(e.wert).map(z => z.map(x => zk(x, 4)).join(' ')).join(';'); if (ist !== soll) melde('Rechenwerk', `${text} → ${ist}, erwartet ${soll}`); };
rw('A*B', '13 21;4 8;8 15'); rw('A·B·m', '5\u00a0500;2\u00a0000;3\u00a0800'); rw('B*A', 'FEHLER'); rw('A^-1*A', '1 0 0;0 1 0;0 0 1'); rw('inv(A)*(A*B)', '2 3;1 2;1 2'); rw('B^-1', 'FEHLER'); rw('S^-1', 'FEHLER');
rw('[1 2 3]*A', '8 10 19'); rw('2*B - B', '2 3;1 2;1 2'); rw('A + B', 'FEHLER'); rw('(300 - 182) / 8', '14,75'); rw('[2 1; 1 1]^-1', '1 −1;−1 2'); rw('0,5 * [4; 6]', '2;3'); rw('X*A', 'FEHLER'); rw('A*(B', 'FEHLER');
rw('A | A*[1; 2; 3]', 'eine 1;2;3'); rw('S | [1; 3; 3]', 'keine'); rw('S | [6; 12; 3]', 'viele 0;3;0 + t 1;−2;1'); rw('[1 2; 3 4] | [1; 2; 3]', 'FEHLER'); rw('[1 0 2; 0 1 3] | [4; 5]', 'viele 4;5;0 + t −2;−3;1'); rw('[3 1; 1 2] | [1; 1]', 'eine 0,2;0,4'); rw('[3 0; 0 7] | [1; 1]', 'eine 1/3;1/7');
pruefungen++; { const e = rechenwerk('x = A*B', SP); if (!e || e.name !== 'x') melde('Rechenwerk', 'Zuweisung'); }
KAPITEL.forEach(k => [...k.checks.zug, ...k.checks.vor].forEach(id => { pruefungen++; if (!CHECKS[id]) melde('Checks', id + ' ohne Kurztext'); }));
const fm = x => x > 1e8 ? '–' : x.toFixed(2);
out.push('Runde'.padEnd(38) + 'nächstbeste Wahl (kleinster Abstand)'.padEnd(40) + 'kleinste Falle'.padEnd(18) + 'bestes Ergebnis'.padEnd(22) + 'beste Wahl');
Object.entries(stat).forEach(([k, s]) => out.push(k.padEnd(38) + ((s.minAbs > 1e8 ? '–' : fm(s.minAbs) + ' Cr (' + (s.minRel * 100).toFixed(1) + ' %)')).padEnd(40) + (fm(s.minFalle) + (s.minFalle > 1e8 ? '' : ' Cr')).padEnd(18) + `${s.bestG[0].toFixed(0)} bis ${s.bestG[1].toFixed(0)} Cr`.padEnd(22) + Object.entries(s.best).sort().map(([a, b]) => `${a}: ${b}`).join(', ')));
if (LAUT) KAPITEL.forEach(k => runden(k.key, 1).forEach(r => out.push(`\n[${k.key}] ${r.titel}: ${r.sag({ o: r.ziel.o ?? null, v: r.ziel.v ?? null })} → ${beste(r).G.toFixed(2)} Cr\n  ${r.erklaere().replace(/<br>/g, '\n  ').replace(/<[^>]+>/g, ' ')}`)));
out.push(`\n${SEEDS} Startwerte je Kapitel, ${pruefungen} Prüfungen im Browser, ${fehler} Fehler`);
document.body.innerHTML = '<pre id="o"></pre><pre id="j"></pre>'; document.getElementById('o').textContent = out.join('\n'); document.getElementById('j').textContent = JSON.stringify(dump);
"""


# ---------- Teil 2: Nachrechnen mit Brüchen ----------
def mul(A, B):
    return [[sum(F(a) * F(b) for a, b in zip(z, s)) for s in zip(*B)] for z in A]


def mv(A, v):
    return [sum(F(a) * F(b) for a, b in zip(z, v)) for z in A]


def vm(v, A):
    return [sum(F(a) * F(b) for a, b in zip(v, s)) for s in zip(*A)]


def dot(a, b):
    return sum(F(x) * F(y) for x, y in zip(a, b))


def stufenform(M):
    """Reduzierte Stufenform; gibt Matrix und Pivotspalten zurück."""
    A = [[F(x) for x in z] for z in M]
    piv, z = [], 0
    for s in range(len(A[0])):
        p = next((i for i in range(z, len(A)) if A[i][s] != 0), None)
        if p is None:
            continue
        A[z], A[p] = A[p], A[z]
        A[z] = [x / A[z][s] for x in A[z]]
        for i in range(len(A)):
            if i != z and A[i][s] != 0:
                A[i] = [x - A[i][s] * y for x, y in zip(A[i], A[z])]
        piv.append(s)
        z += 1
        if z == len(A):
            break
    return A, piv


def inverse(M):
    n = len(M)
    A, piv = stufenform([list(z) + [1 if i == j else 0 for j in range(n)] for i, z in enumerate(M)])
    assert piv == list(range(n)), "nicht invertierbar"
    return [z[n:] for z in A]


def loese(M, b):
    """A·x = b: ('keine',), ('eine', x) oder ('viele', p, d) mit einer freien Unbekannten (der letzten ohne Pivot)."""
    n = len(M[0])
    A, piv = stufenform([list(z) + [b[i]] for i, z in enumerate(M)])
    if n in piv:
        return ("keine",)
    frei = [j for j in range(n) if j not in piv]
    p = [F(0)] * n
    for i, s in enumerate(piv):
        p[s] = A[i][n]
    if not frei:
        return ("eine", p)
    assert len(frei) == 1, "mehr als ein Parameter"
    d = [F(0)] * n
    d[frei[0]] = F(1)
    for i, s in enumerate(piv):
        d[s] = -A[i][frei[0]]
    return ("viele", p, d)


def bereich(p, d):
    """Zulässiges t-Intervall für p + t·d ≥ 0."""
    lo, hi = -math.inf, math.inf
    for a, b in zip(p, d):
        if b > 0:
            lo = max(lo, -a / b)
        elif b < 0:
            hi = min(hi, a / -b)
        elif a < 0:
            return None
    return (lo, hi) if lo <= hi else None


def ab2(x):
    return F(math.floor(x * 100 + F(1, 10**7)), 100)


def linie(lager, best, bed, W, f, S):
    da = [l + b for l, b in zip(lager, best)]
    anteil = min([F(1)] + [F(d) / F(b) for d, b in zip(da, bed) if b > 0])
    return W * anteil - f * sum(best) - (S if anteil < 1 else 0)


def nachrechnen(e):
    """Gibt (ziel, G, kalk, opt) zurück, wie Python sie aus den Rohdaten errechnet. None = nicht geprüft."""
    r, t = e["roh"], e["roh"]["typ"]
    if t == "stueckliste":
        ZE = r["ZE"]
        o = [i for i, M in enumerate(r["fassungen"]) if M == ZE]
        assert len(o) == 1
        return {"o": o[0]}, r["gew"], [ZE[r["ki"]][r["kj"]]], [r["gew"] if i == o[0] else -r["nach"] for i in range(3)]
    if t == "bausatz":
        RZ, j, kR, n, w = r["RZ"], r["j"], r["kR"], r["n"], r["wert"]
        sp = [z[j] for z in RZ]
        opt = [n * (w - dot(kR, v)) if all(x >= y for x, y in zip(v, sp)) else -F(n) * dot(kR, v) / 2 for v in r["pakete"]]
        o = [i for i, v in enumerate(r["pakete"]) if v == sp]
        assert len(o) == 1 and opt[o[0]] == max(opt)
        return {"o": o[0]}, opt[o[0]], [RZ[r["ii"]][j]], opt
    if t == "ladeliste":
        RE = mul(r["RZ"], r["ZE"])
        bed = mv(RE, r["m"])
        assert r["W"] > r["f"] * sum(bed), "Auftrag lohnt die Fracht nicht"
        return {"v": bed}, linie([0, 0, 0], bed, bed, r["W"], r["f"], r["S"]), [RE[0][0]], None
    if t == "nachbestellung":
        bed = mv(r["RE"], r["m"])
        ziel = [max(F(0), b - l) for b, l in zip(bed, r["L"])]
        assert r["W"] > r["f"] * sum(bed) and sum(r["L"]) >= sum(bed)
        return {"v": ziel}, linie(r["L"], ziel, bed, r["W"], r["f"], r["S"]), [ziel[r["kl"]], r["L"][r["s"]] - bed[r["s"]]], None
    if t == "ersatzteile":
        ZE = mul(inverse(r["RZ"]), r["RE"])
        teile = mv(ZE, r["m"])
        assert r["W"] > r["ft"] * sum(teile)
        return {"v": teile}, linie([0, 0, 0], teile, teile, r["W"], r["ft"], r["S"]), [ZE[r["ki"]][r["kj"]]], None
    if t == "sonden":
        RZ = mul(r["RE"], inverse(r["ZE"]))
        bed = mv(RZ, r["z"])
        assert r["W"] > r["fs"] * sum(bed)
        return {"v": bed}, linie([0, 0], bed, bed, r["W"], r["fs"], r["S"]), [RZ[0][0]], None
    if t == "paar":
        A, L, p = r["A"], r["L"], r["p"]
        v = [dot(p, a) for a in A]
        assert v == r["v"]
        opt, beds = [], []
        for a, b in [(0, 1), (0, 2), (1, 2)]:
            bed = mv(r["RE"], [A[a][0] + A[b][0], A[a][1] + A[b][1]])
            beds.append(bed)
            opt.append(v[a] + v[b] if all(x <= l for x, l in zip(bed, L)) else max(v[a], v[b]) - F(2, 5) * min(v[a], v[b]))
        o = max(range(3), key=lambda i: opt[i])
        return {"o": o}, opt[o], None, opt
    if t == "engpass":
        n = mv(r["RE"], r["verh"])
        xmax = min(F(l) / b for l, b in zip(r["L"], n))
        assert min(range(3), key=lambda i: F(r["L"][i]) / n[i]) != min(range(3), key=lambda i: r["L"][i]), "Engpass ist der kleinste Bestand"
        return {"v": [ab2(xmax)]}, r["w"] * ab2(xmax), [n[0]], None
    if t == "zukauf":
        eigen = [a + b for a, b in zip(vm(r["kR"], r["RZ"]), r["kZ"])]
        opt = [r["n"] * (e_ - q) for e_, q in zip(eigen, r["q"])] + [0]
        o = max(range(4), key=lambda i: opt[i])
        return {"o": o}, opt[o], eigen[:2], opt
    if t == "preis":
        if "RZ" in r:
            RE = mul(r["RZ"], r["ZE"])
            kv = [a + b + c for a, b, c in zip(vm(r["kR"], RE), vm(r["kZ"], r["ZE"]), r["kE"])]
        else:
            kv = [a + b for a, b in zip(vm(r["kR"], r["RE"]), r["kF"])]
        assert kv == r["kv"], "kv"
        fr, m, p = r["frei"], r["m"], r["p"]
        rest = sum((F(p[i]) - kv[i]) * m[i] for i in range(len(kv)) if i != fr)
        ps = kv[fr] + (F(r["Gd"]) + r["Kf"] - rest) / m[fr]
        zp = F(round(ps * 100), 100)
        return {"v": [zp]}, (zp - kv[fr]) * m[fr] + rest - r["Kf"], [kv[fr], rest], None
    if t == "limit":
        RE = mul(r["RZ"], r["ZE"])
        u = (vm(r["kR"], RE)[0] + vm(r["kZ"], r["ZE"])[0] + r["kE"][0])
        v = sum(z[0] for z in RE)
        a_s = (F(r["P"]) - u) / v
        G = lambda lim: sum(r["nW"] * (r["P"] - u - v * a) for a in r["kurse"] if a <= lim) + (40 if all((a <= lim) == (a < a_s) for a in r["kurse"]) else 0)
        za = ab2(a_s)
        assert all(G(za) >= G(F(l)) for l in range(0, 41)), "Limit nicht optimal"
        assert min(abs(a - a_s) for a in r["kurse"]) >= F(1, 5), "Kurs klebt an der Schwelle"
        return {"v": [za]}, G(za), [u, v], None
    if t == "claims":
        opt, gut = [], []
        for rr, pa in zip(r["r"], r["pacht"]):
            L = loese(r["RE"], rr)
            assert L[0] == "eine"
            ok = all(x >= 0 for x in L[1])
            gut.append(L[1] if ok else None)
            opt.append(dot(r["db"], L[1]) - pa if ok else -pa)
        o = [i for i, g in enumerate(gut) if g is not None]
        assert len(o) == 1, "nicht genau ein räumbarer Bestand"
        return {"o": o[0]}, opt[o[0]], [gut[o[0]][0]], opt
    if t == "kombi":
        opt, arten, tmax = [], [], None
        for rr, pa in zip(r["r"], r["pacht"]):
            L = loese(r["RE"], rr)
            b = bereich(L[1], L[2]) if L[0] == "viele" else None
            arten.append("kein" if L[0] == "keine" else "ok" if b else "leer")
            if b:
                tmax = b[1]
            opt.append(r["wO"] * sum(rr) - pa if b else -pa)
        assert sorted(arten) == ["kein", "leer", "ok"], arten
        o = arten.index("ok")
        return {"o": o}, opt[o], [tmax], opt
    if t in ("programm", "gestelle", "abschied"):
        L = loese(r["RE"], r["r"])
        assert L[0] == "viele" and L[2][3] == 1 and L[1][3] == 0
        p, d = L[1], L[2]
        lo, hi = bereich(p, d)
        mt = lambda tt: [a + b * tt for a, b in zip(p, d)]
        bau = lambda tt: all(x >= 0 for x in mt(tt))
        if t == "programm":
            G = lambda tt: dot(r["db"], mt(tt)) - r["Kf"] if bau(tt) else -200
            kalk = [math.floor(hi), dot(r["db"], d)]
        elif t == "gestelle":
            G = lambda tt: r["Bud"] - dot(r["kv"], mt(tt)) if bau(tt) and tt % r["g"] == 0 else -200
            kalk = [dot(r["kv"], d)]
        else:
            G = lambda tt: dot(r["db"], mt(tt)) - r["Kf"] if bau(tt) and mt(tt)[r["vi"]] >= r["q"] else -200
            kalk = [dot(r["db"], d), (F(r["q"]) - p[r["vi"]]) / d[r["vi"]]]
        werte = sorted(((G(tt), tt) for tt in range(0, 61)), reverse=True)
        assert werte[0][0] > werte[1][0], "Optimum nicht eindeutig"
        return {"v": [werte[0][1]]}, werte[0][0], kalk, None
    if t == "vorgaben":
        m0, n, kv = r["m0"], r["n"], r["kv"]
        lo, hi = bereich(m0, n)
        ok = []
        for V in r["V"]:
            if V["art"] == "menge":
                i = int(re.search(r"\(E(\d)\)", V["text"]).group(1)) - 1
                tt = (F(V["wert"]) - m0[i]) / n[i]
            elif V["art"] == "gesamt":
                tt = (F(V["wert"]) - sum(m0)) / sum(n)
            else:
                tt = (F(V["wert"]) - dot(kv, m0)) / dot(kv, n)
            ok.append(tt.denominator == 1 and lo <= tt <= hi)
        assert sum(ok) == 1, "nicht genau eine erfüllbare Bestellung"
        o = ok.index(True)
        return {"o": o}, r["bonus"][o], [hi], [r["bonus"][i] if ok[i] else -200 for i in range(3)]
    if t == "verhaeltnis":
        m0, n, i, j, k = r["m0"], r["n"], r["vi"], r["vj"], r["vk"]
        tt = (F(k * m0[j] - m0[i])) / (n[i] - k * n[j])
        lo, hi = bereich(m0, n)
        assert tt.denominator == 1 and lo <= tt <= hi
        return {"v": [tt]}, None, [m0[j] + n[j] * tt], None
    raise ValueError("unbekannter Typ " + t)


def gleich(a, b):
    return abs(F(a).limit_denominator(10**7) - F(b)) < F(1, 10**5)


def teil2(dump):
    fehler, n = 0, 0
    for e in dump:
        was = f"{e['kap']} ({e['runde']}) #{e['seed']}"
        try:
            ziel, G, kalk, opt = nachrechnen(e)
        except AssertionError as a:
            fehler += 1
            print("FEHLER", was, "Annahme verletzt:", a)
            continue
        soll = [("Ziel", ziel.get("o"), e["ziel"]["o"])] if "o" in ziel else [("Ziel " + str(i), x, e["ziel"]["v"][i]) for i, x in enumerate(ziel["v"])]
        if "v" in ziel and len(ziel["v"]) != len(e["ziel"]["v"]):
            soll.append(("Länge des Ziels", len(ziel["v"]), len(e["ziel"]["v"])))
        if G is not None:
            soll.append(("Betrag", G, e["G"]))
        if kalk is not None:
            if len(kalk) != len(e["kalk"]):
                soll.append(("Zahl der Kalkulationswerte", len(kalk), len(e["kalk"])))
            soll += [("Kalkulation " + str(i), x, e["kalk"][i]) for i, x in enumerate(kalk[: len(e["kalk"])])]
        if opt is not None:
            soll += [("Option " + str(i), x, e["opt"][i]) for i, x in enumerate(opt)]
        for name, py, js in soll:
            n += 1
            if not gleich(js, py):
                fehler += 1
                if fehler <= 40:
                    print("FEHLER", was, f"{name}: Python {float(py):.4f}, Spiel {js}")
    return n, fehler


def main():
    args = sys.argv[1:]
    seeds = next((int(a) for a in args if a.isdigit()), 300)
    browser = next((k for k in KANDIDATEN if k and Path(k).exists()), None)
    if not browser:
        sys.exit("Kein Browser gefunden. Pfad in BROWSER setzen.")
    seite_html = (HIER / "index.html").read_text(encoding="utf-8")
    logik = seite_html[seite_html.index("/* ================= Spiellogik"):seite_html.index("/* ================= Oberfläche")]
    kopf = f"const SEEDS = {seeds}, ROHN = {min(seeds, 150)}, LAUT = {'true' if '-v' in args else 'false'};\n"
    falle = "window.onerror = (m, q, z) => { document.body.innerHTML = '<pre id=\"o\">SKRIPTFEHLER ' + m + ' (Zeile ' + z + ')</pre>'; };"
    with tempfile.TemporaryDirectory() as tmp:
        seite = Path(tmp) / "test.html"
        seite.write_text('<!doctype html><meta charset="utf-8"><body><script>' + falle + "</script><script>" + logik + kopf + TEST + "</script></body>", encoding="utf-8")
        dom = subprocess.run(
            [browser, "--headless", "--disable-gpu", f"--user-data-dir={tmp}/profil", "--virtual-time-budget=900000", "--dump-dom", seite.as_uri()],
            capture_output=True, timeout=900,
        ).stdout.decode("utf-8", "replace")
    sys.stdout.reconfigure(encoding="utf-8")
    text = re.search(r'<pre id="o">(.*?)</pre>', dom, re.S)
    if not text:
        sys.exit("Keine Ausgabe: Die Spiellogik ist im Browser nicht durchgelaufen (Syntaxfehler?).")
    print(htmlmod.unescape(text.group(1)))
    daten = re.search(r'<pre id="j">(.*?)</pre>', dom, re.S)
    if not daten:
        sys.exit(1)
    dump = json.loads(htmlmod.unescape(daten.group(1)))
    n, fehler = teil2(dump)
    print(f"{len(dump)} Zahlensätze mit Python nachgerechnet, {n} Vergleiche, {fehler} Fehler")
    if fehler or "0 Fehler" not in text.group(1):
        sys.exit(1)


if __name__ == "__main__":
    main()
