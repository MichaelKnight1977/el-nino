#!/bin/bash
# Legt im Obsidian-Vault (01-Projects/<Projekt>) Symlinks auf die Projektdokumente eines
# Repositorys an, wie bei RAG-Learn, Code-Lokal und Grey-Box.
#
# Aufruf:  vault_verlinken.sh <repo-pfad> <Projektname> [weitere Dateien oder Ordner ...]
#
# Muss aus einem Prozess laufen, der Zugriff auf iCloud Drive hat (Terminal-Panel der
# Claude-App oder Terminal.app). Überschreibt nie eine im Vault geänderte Datei.
set -euo pipefail

if [ $# -lt 2 ]; then
  echo "Aufruf: $0 <repo-pfad> <Projektname> [weitere Dateien ...]" >&2
  exit 2
fi

REPO="$(cd "$1" && pwd)"
PROJEKT="$2"
shift 2
V="${VAULT:-$HOME/Library/Mobile Documents/iCloud~md~obsidian/Documents/v-research}/01-Projects/$PROJEKT"
mkdir -p "$V"

verlinke() {  # $1 Pfad im Repository, $2 Name im Vault
  local ziel="$REPO/$1" name="$V/$2"
  if [ ! -e "$ziel" ]; then
    return 0                                  # im Repo nicht vorhanden: nichts verlinken
  elif [ -L "$name" ]; then
    if [ "$(readlink "$name")" = "$ziel" ]; then
      echo "vorhanden: $2"
    else
      echo "ABBRUCH: $2 zeigt auf $(readlink "$name"), erwartet $ziel" >&2
      exit 1
    fi
  elif [ -e "$name" ]; then
    echo "ABBRUCH: $2 liegt im Vault als echte Datei. Bitte erst abgleichen." >&2
    exit 1
  else
    ln -s "$ziel" "$name" && echo "angelegt: $2 -> $ziel"
  fi
}

# Übersicht: liegt im Repo unter vault/<Projekt>/Übersicht.md. Eine Kopie im Vault wird
# nur ersetzt, wenn sie einer Fassung aus der Git-Historie entspricht.
UEB_REPO="vault/$PROJEKT/Übersicht.md"
UEB_VAULT="$V/Übersicht.md"
if [ -f "$REPO/$UEB_REPO" ]; then
  if [ -f "$UEB_VAULT" ] && [ ! -L "$UEB_VAULT" ]; then
    bekannt=0
    for rev in $(git -C "$REPO" log --format=%H -- "$UEB_REPO" 2>/dev/null); do
      if git -C "$REPO" show "$rev:$UEB_REPO" | cmp -s - "$UEB_VAULT"; then bekannt=1; break; fi
    done
    if [ "$bekannt" = 1 ] || cmp -s "$REPO/$UEB_REPO" "$UEB_VAULT"; then
      rm "$UEB_VAULT"
      echo "Kopie der Übersicht entfernt (entsprach einer Fassung im Repository)"
    else
      echo "ABBRUCH: Übersicht.md wurde im Vault geändert. Bitte erst ins Repo übernehmen." >&2
      exit 1
    fi
  fi
  verlinke "$UEB_REPO" "Übersicht.md"
else
  echo "Hinweis: $UEB_REPO fehlt im Repo, Übersicht wird nicht verlinkt."
fi

for f in README.md ANLEITUNG.md STATUS.md IDEEN.md docs "$@"; do
  verlinke "$f" "$(basename "$f")"
done

echo
ls -la "$V"
