"""Konvertiert die Test-JSONs in Moodle-XML (Fragetyp multichoice, single, shuffle).

Quelle:  test/<gebiet>/<lernbereich>/<check_id>.json
Ziel:    moodle/<gebiet>/<lernbereich>/<check_id>.xml (eine Datei pro Check)
         moodle/<gebiet>/<lernbereich>/alle_checks.xml (alle Checks eines Lernbereichs)
Vorlage: moodle/gebiet__lernbereich__01.xml

Aufruf: python moodle/test_to_moodle.py [FILTER ...]
FILTER: Teil von <gebiet>/<lernbereich> (z. B. quadratische-funktionen); ohne Filter alle Lernbereiche.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
TEST_ROOT = REPO_ROOT / "test"
OUT_ROOT = REPO_ROOT / "moodle"


def cdata(text: str) -> str:
    return "<![CDATA[" + str(text).replace("]]>", "]]]]><![CDATA[>") + "]]>"


FORMEL = re.compile(r"\\\(.*?\\\)|\\\[.*?\\\]", re.S)


def html_text(text: str) -> str:
    """Kleiner- und Größerzeichen in Formeln maskieren: Moodle liest p<k sonst als HTML-Tag."""
    return FORMEL.sub(lambda m: m.group().replace("<", "&lt;").replace(">", "&gt;"), str(text))


def xml_text(text: str) -> str:
    return (
        str(text)
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
    )


def render_category(path: str) -> str:
    return f"""  <question type="category">
    <category>
      <text>{xml_text(path)}</text>
    </category>
  </question>
"""


def render_answer(text: str, correct: bool, feedback: str = "") -> str:
    fraction = "100" if correct else "0"
    feedback_markup = cdata(f"<p>{html_text(feedback)}</p>") if feedback else ""
    return f"""    <answer fraction="{fraction}" format="html">
      <text>{cdata(f"<p>{html_text(text)}</p>")}</text>
      <feedback format="html">
        <text>{feedback_markup}</text>
      </feedback>
    </answer>
"""


def render_question(name: str, frage: str, antworten: list[str], fehler: list[str]) -> str:
    answers = [render_answer(antworten[0], correct=True)]
    for index, antwort in enumerate(antworten[1:]):
        feedback = fehler[index] if index < len(fehler) else ""
        answers.append(render_answer(antwort, correct=False, feedback=feedback))

    return f"""  <question type="multichoice">
    <name>
      <text>{xml_text(name)}</text>
    </name>
    <questiontext format="html">
      <text>{cdata(f"<p>{html_text(frage)}</p>")}</text>
    </questiontext>
    <generalfeedback format="html">
      <text></text>
    </generalfeedback>
    <defaultgrade>1.0000000</defaultgrade>
    <penalty>0.3333333</penalty>
    <hidden>0</hidden>
    <idnumber></idnumber>
    <single>true</single>
    <shuffleanswers>true</shuffleanswers>
    <answernumbering>abc</answernumbering>
    <showstandardinstruction>0</showstandardinstruction>
    <correctfeedback format="html">
      <text>{cdata("<p>Die Antwort ist richtig.</p>")}</text>
    </correctfeedback>
    <partiallycorrectfeedback format="html">
      <text>{cdata("<p>Die Antwort ist teilweise richtig.</p>")}</text>
    </partiallycorrectfeedback>
    <incorrectfeedback format="html">
      <text>{cdata("<p>Die Antwort ist falsch.</p>")}</text>
    </incorrectfeedback>
    <shownumcorrect/>
{"".join(answers)}  </question>
"""


def render_check(source: Path, gebiet: str, lernbereich: str) -> tuple[str, int]:
    """Kategorie und Fragen eines Checks, dazu die Anzahl der Fragen."""
    check_id = source.stem
    fragen = json.loads(source.read_text(encoding="utf-8")).get("fragen")
    if not isinstance(fragen, list) or not fragen:
        raise ValueError(f"{source}: 'fragen' fehlt oder ist leer")

    parts = [render_category(f"$course$/{gebiet}/{lernbereich}/{check_id}")]
    for index, frage in enumerate(fragen, start=1):
        text = str(frage.get("frage", "")).strip()
        antworten = frage.get("antworten")
        if not text or not isinstance(antworten, list) or len(antworten) != 4:
            raise ValueError(f"{source}: Frage {index} ist unvollständig")
        fehler = frage.get("fehler") if isinstance(frage.get("fehler"), list) else []
        parts.append(render_question(f"{check_id}-{index:02d}", text, antworten, fehler))
    return "".join(parts), len(fragen)


def write_quiz(name: str, checks: list[str], gebiet: str, lernbereich: str) -> None:
    target = OUT_ROOT / gebiet / lernbereich / f"{name}.xml"
    target.parent.mkdir(parents=True, exist_ok=True)
    kopf = render_category(f"$course$/{gebiet}") + render_category(f"$course$/{gebiet}/{lernbereich}")
    target.write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<quiz>\n' + kopf + "".join(checks) + "</quiz>\n", encoding="utf-8"
    )


def main() -> int:
    filters = sys.argv[1:]
    written = 0
    question_count = 0
    errors: list[str] = []

    sources_by_lernbereich: dict[tuple[str, str], list[Path]] = {}
    for source in sorted(TEST_ROOT.rglob("*.json")):
        relative = source.relative_to(TEST_ROOT)
        if len(relative.parts) == 3:
            gebiet, lernbereich = relative.parts[0], relative.parts[1]
            if filters and not any(f in f"{gebiet}/{lernbereich}" for f in filters):
                continue
            sources_by_lernbereich.setdefault((gebiet, lernbereich), []).append(source)

    for (gebiet, lernbereich), sources in sources_by_lernbereich.items():
        checks: list[str] = []
        for source in sources:
            try:
                xml, fragen_count = render_check(source, gebiet, lernbereich)
            except (ValueError, OSError) as error:
                errors.append(str(error))
                continue
            write_quiz(source.stem, [xml], gebiet, lernbereich)
            checks.append(xml)
            written += 1
            question_count += fragen_count
        # Sammeldatei nur, wenn alle Checks des Lernbereichs lesbar sind
        if len(checks) == len(sources):
            write_quiz("alle_checks", checks, gebiet, lernbereich)
            written += 1

    if not sources_by_lernbereich:
        errors.append("Keine Test-Dateien gefunden: " + " ".join(filters))
    print(f"Moodle-XMLs geschrieben: {written} ({question_count} Fragen)")
    if errors:
        print(f"\nFEHLER ({len(errors)}):")
        for error in errors:
            print(f"  - {error}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
