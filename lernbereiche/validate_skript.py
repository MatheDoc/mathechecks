"""Prüft die Gliederung der Skripte nach Checks (Regeln: docs/inhalte.md, „Gliederung nach Checks“).

Aufruf: python lernbereiche/validate_skript.py [<filter>]
  <filter>: Teilstring des Pfads, z. B. "stochastik" oder "rentenrechnung".

Struktur: # Seitentitel, optional ## Einführung (ohne ###), dann ##-Themenblöcke mit
###-Check-Abschnitten (enden mit ihrem Anker) und ### Exkurs: … (ohne Anker).

Fehler (Exit-Code 1): Überschriftenebenen, Anker (Anzahl, Lage, Reihenfolge, fehlend),
### ohne Anker, die kein Exkurs sind, Widgets in Blockeinleitungen.
Hinweise: Lesezeit außerhalb des Richtwerts, lange Blockeinleitungen, Beispiele im Skripttext,
Widgets mehrfach ohne id.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WOERTER_PRO_MINUTE = 130            # Lesetempo für Mathetext mit Formeln
MIN_HINWEIS, MAX_HINWEIS = 1.0, 8.0  # Richtwert 3–6 min; Wortzählung unterschätzt Formeln, daher Hinweis erst bei deutlicher Abweichung
MAX_EINLEITUNG = 0.6                 # Minuten (~80 Wörter), Richtwert 1–3 Sätze

RE_ANKER = re.compile(r'\{%\s*include\s+check-anker\.html\s+nummer="?(\d+)"?\s*%\}')
RE_WIDGET = re.compile(r'\{%\s*include\s+widgets/([\w-]+)\.html([^%]*)%\}')
RE_HEADING = re.compile(r'^(#+)\s+(.*)$')
EXKURS = 'Exkurs:'


def lesezeit(text):
    text = re.sub(r'\{%.*?%\}', ' ', text, flags=re.S)
    text = re.sub(r'</?[A-Za-z][^<>$]*>', ' ', text)
    return len(text.split()) / WOERTER_PRO_MINUTE


def vorbereiten(md):
    md = re.sub(r'\A---\n.*?\n---\n', '', md, flags=re.S)
    return re.sub(r'<!--.*?-->', '', md, flags=re.S)


def gliedern(md):
    """Liefert (vorspann, blöcke, fehler); Block = {titel, einleitung, unter: [(titel, text)]}."""
    fehler, bloecke, vorspann = [], [], []
    ziel = vorspann            # Liste, in die die nächste Zeile kommt
    titel_gesehen = False
    im_code = False
    for zeile in md.splitlines():
        if zeile.lstrip().startswith('```'):
            im_code = not im_code
        m = None if im_code else RE_HEADING.match(zeile)
        if not m:
            ziel.append(zeile)
            continue
        ebene, text = len(m.group(1)), m.group(2).strip()
        if ebene == 1:
            if titel_gesehen or bloecke or ''.join(vorspann).strip():
                fehler.append(f'„{text}“: # nur einmal als Seitentitel ganz oben')
            titel_gesehen = True
        elif ebene == 2:
            bloecke.append({'titel': text, 'einleitung': [], 'unter': []})
            ziel = bloecke[-1]['einleitung']
        elif ebene == 3:
            if not bloecke:
                fehler.append(f'„{text}“: ### vor der ersten ##-Überschrift')
                bloecke.append({'titel': '(ohne ##)', 'einleitung': [], 'unter': []})
            bloecke[-1]['unter'].append((text, []))
            ziel = bloecke[-1]['unter'][-1][1]
        else:
            fehler.append(f'„{text}“: {"#" * ebene} nicht verwenden (fettgedruckte Einstiege statt Unterüberschriften)')
            ziel.append(zeile)
    for b in bloecke:
        b['einleitung'] = '\n'.join(b['einleitung'])
        b['unter'] = [(t, '\n'.join(z)) for t, z in b['unter']]
    return '\n'.join(vorspann), bloecke, fehler


def beispiel_hinweise(ort, text):
    return [f'{ort}: „{z.strip()[:60]}“ – eigenes Beispiel im Skripttext? (Rechenwege gehören ins Beispiel)'
            for z in text.splitlines() if re.match(r'\s*\*\*Beispiel', z)]


def pruefe(pfad, nummern):
    md = vorbereiten(pfad.read_text(encoding='utf-8-sig'))
    vorspann, bloecke, fehler = gliedern(md)
    hinweise, baum, gefunden = [], [], []

    if vorspann.strip():
        fehler.append('Text vor der ersten ##-Überschrift')
    if not bloecke or bloecke[0]['unter']:
        fehler.append('Einführung fehlt (erster ##-Abschnitt ohne ###)')

    for i, b in enumerate(bloecke):
        titel, einleitung, unter = b['titel'], b['einleitung'], b['unter']
        if not unter:
            if i == 0:
                baum.append(('Einführung', titel, lesezeit(einleitung)))
            else:
                baum.append(('FEHLER', titel, lesezeit(einleitung)))
                fehler.append(f'„{titel}“: ## ohne ### (nur die Einführung am Anfang hat keine ###-Abschnitte)')
            if RE_ANKER.search(einleitung):
                fehler.append(f'„{titel}“: Anker außerhalb eines ###-Check-Abschnitts')
            hinweise += beispiel_hinweise(f'„{titel}“', einleitung)
            continue

        baum.append(('Block', titel, lesezeit(einleitung)))
        if RE_ANKER.search(einleitung):
            fehler.append(f'„{titel}“: Anker in der Blockeinleitung')
        if RE_WIDGET.search(einleitung):
            fehler.append(f'„{titel}“: Widget in der Blockeinleitung (gehört in einen Check-Abschnitt)')
        if lesezeit(einleitung) > MAX_EINLEITUNG:
            hinweise.append(f'„{titel}“: Blockeinleitung {lesezeit(einleitung):.1f} min (Richtwert 1–3 Sätze)')
        hinweise += beispiel_hinweise(f'„{titel}“', einleitung)

        for utitel, text in unter:
            anker = [int(n) for n in RE_ANKER.findall(text)]
            widgets = [w for w, _ in RE_WIDGET.findall(text)]
            minuten = lesezeit(text)
            ort = f'„{titel}“ › „{utitel}“'
            if utitel.startswith(EXKURS):
                baum.append(('  Exkurs', utitel, minuten, widgets))
                if anker:
                    fehler.append(f'{ort}: Exkurs mit Anker (Exkurse gehören zu keinem Check)')
                continue

            baum.append((f'  Check {",".join(map(str, anker)) or "?"}', utitel, minuten, widgets))
            gefunden.extend(anker)
            if not anker:
                fehler.append(f'{ort}: ### ohne Anker (Check-Anker ergänzen oder als „Exkurs: …“ kennzeichnen)')
            elif len(anker) > 1:
                fehler.append(f'{ort}: {len(anker)} Anker in einem Check-Abschnitt ({anker})')
            if anker and RE_ANKER.split(text)[-1].strip():
                fehler.append(f'{ort}: Text nach dem Anker (Anker muss letztes Element sein)')
            if anker and (minuten < MIN_HINWEIS or minuten > MAX_HINWEIS):
                hinweise.append(f'{ort}: Lesezeit {minuten:.1f} min (Richtwert 3–6)')
            if 'beispiel' in utitel.lower():
                hinweise.append(f'{ort}: Überschrift nennt ein Beispiel (Rechenwege gehören ins Beispiel des Checks)')
            hinweise += beispiel_hinweise(ort, text)

    alle_widgets = RE_WIDGET.findall(md)
    for w in sorted({n for n, _ in alle_widgets}):
        params = [p for n, p in alle_widgets if n == w]
        if len(params) > 1 and not all(re.search(r'\bid\s*=', p) for p in params):
            hinweise.append(f'Widget {w} mehrfach eingebunden, nicht jede Instanz mit id')

    if gefunden != sorted(gefunden):
        fehler.append(f'Anker nicht in Nummernfolge: {gefunden}')
    for n in sorted(set(nummern) - set(gefunden)):
        fehler.append(f'Check {n} ohne Anker')
    for n in sorted(set(gefunden) - set(nummern)):
        fehler.append(f'Anker {n} ohne Check in checks.json')
    for n in sorted({n for n in gefunden if gefunden.count(n) > 1}):
        fehler.append(f'Anker {n} mehrfach')

    return baum, fehler, hinweise


def main():
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    filt = sys.argv[1] if len(sys.argv) > 1 else ''
    checks = json.loads((ROOT / '_data' / 'checks.json').read_text(encoding='utf-8'))
    nummern = {}
    for c in checks:
        nummern.setdefault((c['Gebiet'], c['Lernbereich']), []).append(c['Nummer'])

    gesamt_fehler = 0
    for pfad in sorted((ROOT / 'lernbereiche').glob('*/*/skript.md')):
        rel = pfad.relative_to(ROOT).as_posix()
        if filt not in rel:
            continue
        gebiet, lb = pfad.parent.parent.name, pfad.parent.name
        baum, fehler, hinweise = pruefe(pfad, nummern.get((gebiet, lb), []))
        gesamt_fehler += len(fehler)
        print(f'\n=== {gebiet}/{lb}  ({len(fehler)} Fehler, {len(hinweise)} Hinweise)')
        for art, titel, minuten, *rest in baum:
            w = f'  [{", ".join(rest[0])}]' if rest and rest[0] else ''
            print(f'  {art:<12} {minuten:4.1f} min  {titel}{w}')
        for f in fehler:
            print(f'  FEHLER  {f}')
        for h in hinweise:
            print(f'  Hinweis {h}')

    print(f'\nFehler gesamt: {gesamt_fehler}')
    sys.exit(1 if gesamt_fehler else 0)


if __name__ == '__main__':
    main()
