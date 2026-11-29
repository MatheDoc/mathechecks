"""PostToolUse-Hook (Edit/Write): prüft geänderte Datendateien sofort.

- _data/warmup/**/*.yml  -> _data/warmup/validate_warmup.py (Fehler dieser Datei)
- *.json in _data/, test/, aufgaben/exports/json/ -> JSON muss parsen

Bei Fehlern: Meldung auf stderr und Exit-Code 2, damit Claude sie sieht.
Sonst still mit Exit-Code 0.
"""

import json
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]


def rel_path(raw: str) -> str | None:
    try:
        return Path(raw).resolve().relative_to(REPO).as_posix()
    except (ValueError, OSError):
        return None


def check_warmup(rel: str) -> str | None:
    result = subprocess.run(
        [sys.executable, str(REPO / "_data/warmup/validate_warmup.py")],
        cwd=REPO,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if result.returncode == 0:
        return None
    lines = result.stdout.splitlines()
    out, inside = [], False
    for line in lines:
        if line.startswith("FEHLER"):
            inside = rel in line
            if inside:
                out.append(line)
        elif inside and line.startswith("  - "):
            out.append(line)
        else:
            inside = False
    if not out:
        return None  # Fehler betreffen andere Dateien
    return "validate_warmup.py meldet Fehler:\n" + "\n".join(out)


def check_json(path: Path) -> str | None:
    try:
        json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        return f"Ungültiges JSON in {path.name}: {exc}"
    return None


def main() -> int:
    sys.stderr.reconfigure(encoding="utf-8")
    try:
        data = json.load(sys.stdin)
    except json.JSONDecodeError:
        return 0
    raw = (data.get("tool_input") or {}).get("file_path")
    if not raw:
        return 0
    rel = rel_path(raw)
    if rel is None:
        return 0

    message = None
    if rel.startswith("_data/warmup/") and rel.endswith((".yml", ".yaml")):
        message = check_warmup(rel)
    elif rel.endswith(".json") and rel.startswith(("_data/", "test/", "aufgaben/exports/json/")):
        message = check_json(REPO / rel)

    if message:
        print(message, file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
