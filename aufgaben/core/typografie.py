"""Geschützte Leerzeichen (U+00A0) im Fließtext.

Gesetzt werden sie zwischen Zahl und Einheit (5 %, 120 €, 3 ME, 2 h),
zwischen einer Formel und einer folgenden Einheit ($p = 3$ %), in
Tausendergruppen (10 000) und in mehrteiligen Abkürzungen (z. B., d. h.).

Nicht angefasst werden LaTeX-Bereiche, Code, HTML-Tags, Liquid-Tags, URLs
und CLOZE-Platzhalter. Die Funktion ist idempotent.
"""

import re

NBSP = " "

# JSON-Felder, deren Werte Bezeichner, Terme oder Dateinamen sind und unverändert bleiben.
UNVERAENDERTE_SCHLUESSEL = frozenset({
    "id", "check_id", "type", "term", "slug", "href", "src", "url", "video",
    "Gebiet", "Lernbereich", "LernbereichAnzeigename", "Sammlung", "Schlagwort", "skript_anchor",
})

# Einheiten nach einer Zahl. Längere Varianten zuerst, damit "min" nicht als "m" endet.
_EINHEITEN = [
    "Prozentpunkte", "Prozentpunkten", "Prozentpunkt", "Prozent", "Euro", "Cent",
    "GE/ME", "GE/ZE", "ME/ZE", "GE", "ME", "ZE", "%", "‰", "€",
    "km/h", "m/s", "kWh", "cm²", "cm³", "dm²", "dm³", "km²", "mm²", "m²", "m³",
    "min", "mm", "cm", "dm", "km", "kg", "ml", "m", "g", "t", "l", "h", "s", "°C",
]
_EINHEIT = "(?:" + "|".join(re.escape(e) for e in _EINHEITEN) + r")(?![\w²³])"

_ABKUERZUNGEN = [
    ("z", "B"), ("d", "h"), ("u", "a"), ("u", "Ä"), ("o", "Ä"), ("v", "a"),
    ("s", "o"), ("s", "u"), ("u", "U"), ("i", "d"), ("d", "R"),
]

# Bereiche, die unverändert bleiben (Reihenfolge = Maskierungsreihenfolge).
_SCHUTZ = [
    re.compile(r"\{\d+:[^{}]*\}"),                         # CLOZE-Platzhalter
    re.compile(r"```.*?```", re.S),                         # Codeblöcke
    re.compile(r"`[^`\n]*`"),                               # Inline-Code
    re.compile(r"<(script|style)\b.*?</\1>", re.S | re.I),  # Skripte, Styles
    re.compile(r"<!--.*?-->", re.S),                        # HTML-Kommentare
    re.compile(r"\{%.*?%\}|\{\{.*?\}\}", re.S),             # Liquid
    re.compile(r"<[A-Za-z/!][^<>]*>"),                      # HTML-Tags samt Attributen
    re.compile(r"\]\([^)\s]*\)"),                           # Markdown-Linkziele
    re.compile(r"https?://\S+"),                            # URLs
]
_MATHE = re.compile(
    r"\$\$.*?\$\$"
    r"|(?<![\\$])\$(?!\$)[^$]*?(?<!\\)\$"
    r"|\\\\?\(.*?\\\\?\)"
    r"|\\\\?\[.*?\\\\?\]",
    re.S,
)

_M_AUF, _M_ZU = "", ""   # maskierter Schutzbereich
_F_AUF, _F_ZU = "", ""   # maskierte Formel

_ZAHL_EINHEIT = re.compile(r"(?<=\d) (?=" + _EINHEIT + ")")
_FORMEL_EINHEIT = re.compile(_F_ZU + " (?=" + _EINHEIT + ")")
_ZAHL_PROZENT_OHNE = re.compile(r"(?<![\w,.])(\d+(?:,\d+)?)(?=%(?![\w]))")
_TAUSENDER = re.compile(r"(?<![\d,.])\d{1,3}(?: \d{3})+(?![\d])")
_ABKUERZUNG = re.compile(
    r"\b(" + "|".join(f"{a}\\. ?{b}" for a, b in _ABKUERZUNGEN) + r")\."
)
_MATHE_PROZENT = re.compile(r"(?<=\d)(?=\\\\?%)")   # \% bzw. in Markdown \\%


def _maskiere(text: str, muster: re.Pattern[str], auf: str, zu: str, ablage: list[str]) -> str:
    def _ersetze(m: re.Match[str]) -> str:
        ablage.append(m.group(0))
        return f"{auf}{len(ablage) - 1}{zu}"

    return muster.sub(_ersetze, text)


def _demaskiere(text: str, auf: str, zu: str, ablage: list[str]) -> str:
    # Schutzbereiche können ineinander maskiert sein (Liquid im HTML-Attribut): bis zum Fixpunkt.
    muster = re.compile(re.escape(auf) + r"(\d+)" + re.escape(zu))
    while muster.search(text):
        text = muster.sub(lambda m: ablage[int(m.group(1))], text)
    return text


def _formel(segment: str) -> str:
    """In Formeln: 63\\% -> 63\\,\\% (ein normales Leerzeichen verschluckt LaTeX)."""
    return _MATHE_PROZENT.sub(lambda m: "\\,", segment)


def schuetze_leerzeichen(text: str) -> str:
    if not text or not any(c.isdigit() or c == "." for c in text):
        return text
    geschuetzt: list[str] = []
    formeln: list[str] = []
    for muster in _SCHUTZ:
        text = _maskiere(text, muster, _M_AUF, _M_ZU, geschuetzt)
    text = _maskiere(text, _MATHE, _F_AUF, _F_ZU, formeln)

    text = _ZAHL_PROZENT_OHNE.sub(r"\1" + NBSP, text)
    text = _TAUSENDER.sub(lambda m: m.group(0).replace(" ", NBSP), text)
    text = _ZAHL_EINHEIT.sub(NBSP, text)
    text = _FORMEL_EINHEIT.sub(_F_ZU + NBSP, text)
    text = _ABKUERZUNG.sub(lambda m: m.group(0)[:2] + NBSP + m.group(0)[2:].lstrip(" "), text)

    formeln = [_formel(f) for f in formeln]
    text = _demaskiere(text, _F_AUF, _F_ZU, formeln)
    return _demaskiere(text, _M_AUF, _M_ZU, geschuetzt)
