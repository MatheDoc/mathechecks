"""Lokaler Server der Testseite Spracheingabe (Aufbau: README.md in diesem Ordner).

Start:  python docs/prototypen/sprachtest/server.py
Seite:  http://localhost:8020

Hält den Gemini-Schlüssel auf diesem Rechner (Zeile GEMINI_API_KEY=... in der Datei .env
im Projektordner, von Git ausgeschlossen) und reicht die Bewertung an Google weiter.
Der Server ist nur von diesem Rechner aus erreichbar.
"""

import json
import os
import sys
import time
import urllib.error
import urllib.request
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ORDNER = Path(__file__).resolve().parent
PROJEKT = ORDNER.parents[2]
PORT = 8020
MAX_BYTES = 15_000_000

# denken: None = Standard des Modells. Preise in Dollar je 1 Mio. Token (Stand 2027-01-02).
VARIANTEN = {
    "flash-lite": {"modell": "gemini-3.5-flash-lite", "denken": None, "ein": 0.30, "aus": 2.50},
    "flash-kurz": {"modell": "gemini-3.8-flash", "denken": "low", "ein": 1.50, "aus": 7.50},
    "flash": {"modell": "gemini-3.8-flash", "denken": None, "ein": 1.50, "aus": 7.50},
}

MASSSTAB = """Maßstab:
- "gewusst" ist true, wenn die Antwort die fachliche Kernaussage der erwarteten Antwort trifft. Kleine Ungenauigkeiten sind erlaubt.
- Verlange nie mehr Detail, als die erwartete Antwort enthält. Sinngemäße Formulierungen, Synonyme und gesprochene Formeln zählen ("f Strich von x null gleich null", "p mal eins minus p").
- Ergänzungen, die fachlich stimmen, schaden nicht.
- "gewusst" ist false, wenn ein zentraler Teil fehlt oder falsch ist, Symbole oder Bedingungen verwechselt sind, nichts Verwertbares gesagt wurde oder die Person sagt, dass sie es nicht weiß."""


def schluessel():
    if os.environ.get("GEMINI_API_KEY"):
        return os.environ["GEMINI_API_KEY"].strip()
    datei = PROJEKT / ".env"
    if datei.exists():
        for zeile in datei.read_text(encoding="utf-8-sig").splitlines():
            name, _, wert = zeile.partition("=")
            if name.strip() == "GEMINI_API_KEY":
                return wert.strip().strip("\"'")
    return ""


def baue_teile(anfrage):
    """Beide Wege bekommen dieselbe Karte und denselben Maßstab, nur die Antwort kommt als Text oder als Ton."""
    karte = f"Frage auf der Karteikarte: {anfrage['frage']}\nErwartete Antwort: {anfrage['antwort']}\n"
    kopf = "Du bewertest eine mündliche Antwort auf eine Mathematik-Karteikarte (Oberstufe).\n\n"
    if anfrage.get("audio"):
        prompt = (
            kopf + karte + "\nDie Antwort liegt als Tonaufnahme bei.\n"
            "Schritt 1: Schreibe in \"gehoert\" genau das auf, was gesagt wurde, auch wenn es falsch oder unvollständig ist. "
            "Gleiche es nicht an die erwartete Antwort an und ergänze nichts. Ist nichts zu verstehen, bleibt das Feld leer. "
            "Formeln schreibst du lesbar ohne LaTeX, z. B. f'(x0) = 0.\n"
            "Schritt 2: Bewerte nur, was in \"gehoert\" steht.\n\n" + MASSSTAB
            + '\n\nAntworte nur mit JSON: {"gehoert": "...", "gewusst": true, "grund": "ein kurzer Satz"}'
        )
        return [
            {"text": prompt},
            {"inlineData": {"mimeType": "audio/wav", "data": anfrage["audio"]}},
        ]
    prompt = (
        kopf + karte + f"\nAntwort laut Spracherkennung des Browsers: {json.dumps(anfrage.get('text', ''), ensure_ascii=False)}\n"
        "Rechne mit Hörfehlern der Spracherkennung.\n\n" + MASSSTAB
        + '\n\nAntworte nur mit JSON: {"gewusst": true, "grund": "ein kurzer Satz"}'
    )
    return [{"text": prompt}]


def frage_gemini(key, variante, teile):
    config = {"temperature": 0.1, "maxOutputTokens": 2048, "responseMimeType": "application/json"}
    if variante["denken"]:
        config["thinkingConfig"] = {"thinkingLevel": variante["denken"]}
    anfrage = urllib.request.Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{variante['modell']}:generateContent",
        data=json.dumps({"contents": [{"parts": teile}], "generationConfig": config}).encode(),
        headers={"Content-Type": "application/json", "x-goog-api-key": key},
    )
    with urllib.request.urlopen(anfrage, timeout=40) as antwort:
        return json.load(antwort)


def werte_aus(daten, variante):
    teile = daten["candidates"][0]["content"]["parts"]
    text = "".join(t.get("text", "") for t in teile if not t.get("thought"))
    ergebnis = json.loads(text.replace("```json", "").replace("```", "").strip())
    if isinstance(ergebnis, list):
        ergebnis = ergebnis[0]
    nutzung = daten.get("usageMetadata", {})
    ein = nutzung.get("promptTokenCount", 0)
    aus = nutzung.get("candidatesTokenCount", 0) + nutzung.get("thoughtsTokenCount", 0)
    return {
        "gehoert": str(ergebnis.get("gehoert", "")),
        "gewusst": ergebnis.get("gewusst") is True,
        "grund": str(ergebnis.get("grund", "")),
        "kosten": (ein * variante["ein"] + aus * variante["aus"]) / 1e6,
    }


class Handler(SimpleHTTPRequestHandler):
    def json(self, daten, status=200):
        inhalt = json.dumps(daten, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(inhalt)))
        self.end_headers()
        self.wfile.write(inhalt)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        if self.path == "/status":
            return self.json({"schluessel": bool(schluessel())})
        return super().do_GET()

    def do_POST(self):
        # Nur die eigene Seite darf den Schlüssel benutzen, keine fremde Website im selben Browser.
        eigene = {f"localhost:{PORT}", f"127.0.0.1:{PORT}"}
        if self.headers.get("Host") not in eigene or self.headers.get("Content-Type") != "application/json":
            return self.json({"fehler": "Anfrage nicht erlaubt."}, 403)
        laenge = int(self.headers.get("Content-Length") or 0)
        if self.path != "/bewerte" or not 0 < laenge <= MAX_BYTES:
            return self.json({"fehler": "Ungültige Anfrage."}, 400)
        anfrage = json.loads(self.rfile.read(laenge))
        variante = VARIANTEN.get(anfrage.get("variante"))
        if not variante or not anfrage.get("frage") or not anfrage.get("antwort"):
            return self.json({"fehler": "Ungültige Anfrage."}, 400)
        key = schluessel()
        if not key:
            return self.json({"fehler": "Kein Gemini-Schlüssel gefunden."}, 500)
        start = time.perf_counter()
        try:
            ergebnis = werte_aus(frage_gemini(key, variante, baue_teile(anfrage)), variante)
        except urllib.error.HTTPError as fehler:
            try:
                meldung = json.load(fehler)["error"]["message"]
            except Exception:
                meldung = ""
            return self.json({"fehler": f"Google meldet {fehler.code}. {meldung[:200]}".strip()}, 502)
        except (urllib.error.URLError, TimeoutError):
            return self.json({"fehler": "Google nicht erreichbar oder zu langsam."}, 502)
        except (KeyError, IndexError, ValueError, TypeError, AttributeError):
            return self.json({"fehler": "Antwort von Google nicht lesbar."}, 502)
        ergebnis["google_ms"] = round((time.perf_counter() - start) * 1000)
        return self.json(ergebnis)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    print(f"Testseite: http://localhost:{PORT}  (beenden mit Strg+C)")
    if not schluessel():
        print("Hinweis: kein GEMINI_API_KEY gefunden, siehe README.md in diesem Ordner.")
    ThreadingHTTPServer(("127.0.0.1", PORT), partial(Handler, directory=str(ORDNER))).serve_forever()
