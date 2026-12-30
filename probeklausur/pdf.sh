#!/usr/bin/env bash
# PDFs aller Pilot-Klausuren parallel erzeugen (braucht klausuren/export-pdf.ps1, privates Repo)
cd "$(dirname "$0")"
for d in _pilot/*/; do
  powershell.exe -NoProfile -ExecutionPolicy Bypass -File ../klausuren/export-pdf.ps1 "$d/klausur.md" > "$d/log.txt" 2>&1 &
done
wait
grep -c "PDF erstellt" _pilot/*/log.txt
