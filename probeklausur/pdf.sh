#!/usr/bin/env bash
# PDFs der Pilot-Klausuren erzeugen, höchstens 6 gleichzeitig (braucht klausuren/export-pdf.ps1, privates Repo)
# bash pdf.sh          alle
# bash pdf.sh 9 1?     nur diese Nummern
cd "$(dirname "$0")"
[ $# = 0 ] && set -- '*'
for n in "$@"; do ls -d _pilot/$n-*/; done | sort -u | xargs -P 6 -I{} sh -c \
  'powershell.exe -NoProfile -ExecutionPolicy Bypass -File ../klausuren/export-pdf.ps1 "$1/klausur.md" > "$1/log.txt" 2>&1; echo "$1 $(grep -c "PDF erstellt" "$1/log.txt")"' _ {}
