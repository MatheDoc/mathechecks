"""Schreibwerkzeug für Varianten von Testfragen (Format: test/README.md, Abschnitt „Varianten“).

Trägt ``vorlage``/``rechnung``/``varianten`` textuell hinter einer bestehenden Frage ein, ohne die Datei
neu zu formatieren, und prüft jede Frage sofort mit ``fassungen.pruefe``. Die erste Wertezeile muss die
bestehende Frage exakt ergeben. Benutzung in einem Wegwerfskript je Lernbereich:

    import sys; sys.path.insert(0, "test")
    from varianten_eintragen import *
    GEBIET[0] = "analysis"
    D = "lineare-funktionen/analysis__lineare-funktionen__07.json"
    # P: Vorlage aus dem Original über Ersetzungspaare; m, r sind frei gewählt, der Term wird berechnet
    P(D, 1, [("f(x)=2x-6", "f(x)=[[T]]")], ("m", "r"), [(2, 3), (3, 2), (2, 4)],
      {"T": "term(m,-m*r)", "n": "-r", "p": "m*r"}, ap="x_0=", namen=("r", "n", "p", "m"),
      ep=[("\\(2\\)", "\\([[m]]\\)")])
    fertig(True)

- ``Q(datei, idx, vorlage_frage, basis, zeilen, rechnung, va=…, vfe=…)``: Vorlage ausgeschrieben.
- ``P(datei, idx, fp, basis, zeilen, rechnung, ap=…, ep=…, namen=…)``: Vorlage aus dem Original;
  ``ap`` = Präfix in Mathe-Klammern | (vor, nach) | Paare für alle Antworten | Liste je Antwort.
- ``U(datei_ab_test, idx, paare)`` / ``S(datei_ab_test, idx, {feld: neu})``: Frage umformulieren.
- Nennt ein Fehlertext Zahlen der Aufgabe, verlangt das Werkzeug ``vfe``/``ep`` oder ``fe_ok=True``.
- Der Ausgangsstand jeder Datei wird je Rechner im Temp-Ordner gesichert; jeder Lauf beginnt dort.
  Fragen, die schon Varianten tragen, werden nicht erneut angefasst.
"""
import json, math, io, glob, sys
import re as _re0
from fractions import Fraction
from pathlib import Path
import tempfile
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "test"))
from fassungen import pruefe, zahlwert, fuelle

J = lambda x: json.dumps(x, ensure_ascii=False)
L = lambda xs: "[" + ",".join(J(x) for x in xs) + "]"
ORIG = Path(tempfile.gettempdir()) / "mathechecks-varianten-orig"; ORIG.mkdir(exist_ok=True)
def lade(p):
    p = Path(p); sich = ORIG / p.name
    if not sich.exists(): sich.write_bytes(p.read_bytes())   # Ausgangsstand, jeder Lauf beginnt hier
    raw = io.open(sich, encoding="utf-8", newline="").read()
    return raw, json.loads(raw)
def _objekt_enden(raw):
    """Positionen der schließenden Klammer jeder Frage (Objekte der Tiefe 2)."""
    enden, tiefe, i, im_text = [], 0, 0, False
    while i < len(raw):
        c = raw[i]
        if im_text:
            if c == "\\": i += 1
            elif c == '"': im_text = False
        elif c == '"': im_text = True
        elif c in "{[": tiefe += 1
        elif c in "}]":
            if c == "}" and tiefe == 3: enden.append(i)
            tiefe -= 1
        i += 1
    return enden
def schreibe(p, raw, d):
    nl = "\r\n" if "\r\n" in raw else "\n"
    enden = _objekt_enden(raw); assert len(enden) == len(d["fragen"]), (p, len(enden))
    for i in range(len(enden) - 1, -1, -1):
        q = d["fragen"][i]
        if "_neu" not in q: continue
        z = ['            "vorlage": {', '                "frage": ' + J(q["vorlage"]["frage"]) + ',', '                "antworten": ' + L(q["vorlage"]["antworten"]) + ("," if "fehler" in q["vorlage"] else "")]
        if "fehler" in q["vorlage"]: z.append('                "fehler": ' + L(q["vorlage"]["fehler"]))
        z.append('            },')
        if "rechnung" in q: z.append('            "rechnung": ' + J(q["rechnung"]) + ',')
        z.append('            "varianten": [')
        z += ["                " + J(r) + ("," if k < len(q["varianten"]) - 1 else "") for k, r in enumerate(q["varianten"])]
        z.append('            ]')
        kopf = raw[:enden[i]].rstrip()
        raw = kopf + "," + nl + nl.join(z) + nl + "        " + raw[enden[i]:]
    chk = json.loads(raw)
    for q0, q1 in zip(d["fragen"], chk["fragen"]):
        assert {k: v for k, v in q0.items() if k != "_neu"} == q1
    io.open(p, "w", encoding="utf-8", newline="").write(raw)

def fmt(x, nk=None):
    if isinstance(x, str): return x
    x = round(float(x), 6)
    if nk is not None: t = f"{x:.{nk}f}"
    elif abs(x - round(x)) < 1e-9: t = str(int(round(x)))
    else: t = f"{x:.4f}".rstrip("0")
    g, _, d = t.partition(".")
    vz = "-" if g.startswith("-") else ""; g = g.lstrip("-")
    if len(g) > 3: g = _re0.sub(r"\B(?=(\d{3})+(?!\d))", r"\\,", g)
    return vz + g + ("{,}" + d if d else "")
def wz(v):
    v = round(float(v), 6); assert abs(v - round(v)) < 1e-9, v
    v = int(round(v)); r = math.isqrt(v)
    return str(r) if r * r == v else f"\\sqrt{{{v}}}"
def bruch(x):
    f = Fraction(x).limit_denominator(1000)
    return str(f.numerator) if f.denominator == 1 else f"\\frac{{{f.numerator}}}{{{f.denominator}}}"
def bruch_roh(z, n): return f"\\frac{{{z}}}{{{n}}}"
STD = ["\\([[r]]\\)", "\\([[f1]]\\)", "\\([[f2]]\\)", "\\([[f3]]\\)"]
ENV = {"sqrt": math.sqrt, "floor": math.floor, "ceil": math.ceil, "round": round, "abs": abs, "min": min, "max": max}
from fassungen import RECHENNAMEN
ENV.update(RECHENNAMEN)
GEBIET = ["stochastik"]
DATEIEN = {}
ZAHL = 0
def Q(datei, idx, vf, basis, rows, rech=None, va=None, fm=None, wurzel=(), vfe=None, fe_ok=False, abl=None):
    """rows: Tupel der Basiswerte (Zahl oder Text). rech: name -> Ausdruck. fm: name -> Formatierer/NK. wurzel: Namen, deren Ausdruck sqrt(...) exakt als Wurzel gesetzt wird."""
    p = ROOT / "test" / GEBIET[0] / datei
    global ZAHL; ZAHL += 1
    if p not in DATEIEN: DATEIEN[p] = lade(p)
    q = DATEIEN[p][1]["fragen"][idx]
    va = va or STD; rech = rech or {}; fm = fm or {}
    assert "vorlage" not in q or q.get("_neu"), f"{datei}#{idx}: trägt schon Varianten"
    zeilen = []
    for w in rows:
        if not isinstance(w, tuple): w = (w,)
        zeile = {}
        for b, v in zip(basis, w):
            f = fm.get(b)
            zeile[b] = f(v) if callable(f) else fmt(v, f)
        env = dict(ENV); env.update({k: zahlwert(v) for k, v in zeile.items() if _zahl(v)})
        for name, expr in rech.items():
            f = fm.get(name)
            if name in wurzel:
                assert expr.startswith("sqrt(") and expr.endswith(")")
                zeile[name] = wz(eval(expr[5:-1], {"__builtins__": {}}, env))
            else:
                val = eval(expr, {"__builtins__": {}}, env)
                zeile[name] = val if isinstance(val, str) else f(val) if callable(f) else fmt(val, f)
        for name, f in (abl or {}).items(): zeile[name] = f(zeile)
        zeilen.append(zeile)
    def passe(t, orig):   # "~" steht für das Leerzeichen des Originals (geschützt, schmal oder normal)
        for c in ("\u00a0", " ", "\u202f"):
            if fuelle(t.replace("~", c), zeilen[0]) == orig: return t.replace("~", c)
        return t.replace("~", "\u00a0")
    vf = passe(vf, q["frage"]); va = [passe(x, o) for x, o in zip(va, q["antworten"])]
    if vfe: vfe = [passe(x, o) for x, o in zip(vfe, q["fehler"])]
    a0 = [fuelle(a, zeilen[0]) for a in va]
    assert fuelle(vf, zeilen[0]) == q["frage"], f"{datei}#{idx}\n {fuelle(vf, zeilen[0])}\n {q['frage']}"
    assert a0 == q["antworten"], f"{datei}#{idx}\n {a0}\n {q['antworten']}"
    q["vorlage"] = {"frage": vf, "antworten": va}
    if vfe:
        assert [fuelle(f, zeilen[0]) for f in vfe] == q["fehler"], f"{datei}#{idx}\n {[fuelle(f, zeilen[0]) for f in vfe]}\n {q['fehler']}"
        q["vorlage"]["fehler"] = vfe
    elif not fe_ok:
        import re as _re
        assert not _re.search(r"\d\d|[2-9]|\d[,{]", " ".join(q.get("fehler", []))), f"{datei}#{idx}: Zahl im Fehlertext: {q.get('fehler')}"
    if rech: q["rechnung"] = rech
    else: q.pop("rechnung", None)
    q["varianten"] = zeilen; q["_neu"] = True
    pr = pruefe(q)
    assert not pr, f"{datei}#{idx}: {pr}"
def _zahl(v):
    try: zahlwert(v); return True
    except Exception: return False
def fertig(zeigen=False):
    for p, (raw, d) in DATEIEN.items():
        schreibe(p, raw, d)
        if zeigen:
            for i, q in enumerate(d["fragen"]):
                if "vorlage" in q:
                    print(p.name[-7:-5], i, q["vorlage"]["frage"])
                    for z in q["varianten"]: print("     ", " | ".join(fuelle(a, z) for a in q["vorlage"]["antworten"]), "  <-", {k: v for k, v in z.items() if k not in (q.get("rechnung") or {})})
    print("geschrieben:", len(DATEIEN), "Dateien,", ZAHL, "Fragen")


plain = lambda name: (lambda z: z[name].replace("{,}", ","))

def _ers(text, paare, streng=True):
    """Alle Ersetzungen gleichzeitig (längste zuerst), damit Platzhalternamen nicht erneut getroffen werden."""
    d = dict(paare)
    if streng:
        for alt in d: assert alt in text, f"nicht gefunden: {alt!r} in {text!r}"
    if not d: return text
    return _re0.sub("|".join(_re0.escape(a) for a in sorted(d, key=len, reverse=True)), lambda m: d[m.group(0)], text)
def P(datei, idx, fp, basis, rows, rech=None, ap="", ep=None, namen=("r", "f1", "f2", "f3"), **kw):
    """Vorlage aus dem Original: fp/ep = Ersetzungspaare; ap = Präfix | (vor, nach) | Paare für alle | Liste je Antwort (Text, Paare oder None)."""
    p = ROOT / "test" / GEBIET[0] / datei
    if p not in DATEIEN: DATEIEN[p] = lade(p)
    q = DATEIEN[p][1]["fragen"][idx]
    try:
        vf = _ers(q["frage"], fp)
        if isinstance(ap, str): va = ["\\(" + ap + "[[" + n + "]]\\)" for n in namen]
        elif isinstance(ap, tuple): va = [ap[0] + "[[" + n + "]]" + ap[1] for n in namen]
        elif ap and isinstance(ap[0], tuple): va = [_ers(a, ap, False) for a in q["antworten"]]
        else: va = [o if a is None else a if isinstance(a, str) else _ers(o, a) for a, o in zip(ap, q["antworten"])]
        vfe = None if not ep else list(ep) if isinstance(ep[0], str) else [_ers(f, ep, False) for f in q["fehler"]]
    except AssertionError as e:
        raise AssertionError(f"{datei}#{idx}: {e}\n  A: {q['antworten']}\n  E: {q.get('fehler')}")
    Q(datei, idx, vf, basis, rows, rech, va=va, vfe=vfe, **kw)


# ---- bestehende Fragen umformulieren
def enc(s, ascii_):
    return json.dumps(s, ensure_ascii=ascii_)[1:-1]
def U(datei, idx, paare):
    p = ROOT / "test" / datei
    raw = io.open(p, encoding="utf-8", newline="").read()
    enden = _objekt_enden(raw); a = enden[idx - 1] if idx else 0; e = enden[idx]
    teil = raw[a:e]
    for alt, neu in paare:
        for asc in (False, True):
            if enc(alt, asc) in teil: teil = teil.replace(enc(alt, asc), enc(neu, asc)); break
        else: raise AssertionError(f"{datei}#{idx}: nicht gefunden: {alt}")
    raw = raw[:a] + teil + raw[e:]
    json.loads(raw)
    io.open(p, "w", encoding="utf-8", newline="").write(raw)
def S(datei, idx, neu):
    """neu: {"frage": text, "antworten": [..], "fehler": [..]}; None-Einträge bleiben."""
    q = json.load(open(ROOT / "test" / datei, encoding="utf-8"))["fragen"][idx]
    paare = []
    for k, v in neu.items():
        if isinstance(v, str): paare.append((q[k], v))
        else: paare += [(a, n) for a, n in zip(q[k], v) if n is not None and a != n]
    U(datei, idx, paare)
