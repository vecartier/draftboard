#!/bin/bash
# Helps set up the person's private engine artifact without Claude (used by the plugin's /draftboard command).
# Usage: engine-files.sh copy <folder>      prints "files <folder>/engine <version> <current engine url or ->"
#        engine-files.sh record <url> <version>   writes ~/.claude/draftboard/engine.json, prints "recorded"
#        engine-files.sh check     prints "current" when the recorded engine is this version or newer, else "needed"
#        engine-files.sh hash      prints "hash <version> <first 32 hex of draftboard.js sha256>"
set -u
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
RECORD="$HOME/.claude/draftboard/engine.json"
# uuidgen isn't in Git Bash on Windows.
new_id() { if command -v uuidgen >/dev/null 2>&1; then uuidgen | tr '[:upper:]' '[:lower:]'; else od -An -N16 -tx1 /dev/urandom | tr -d ' \n' | sed 's/^\(.\{8\}\)\(.\{4\}\)\(.\{4\}\)\(.\{4\}\)/\1-\2-\3-\4-/'; fi; }
case "${1:-}" in
  copy)
    OUT="${2:-}"
    [ -n "$OUT" ] || { echo "error Give a folder to copy into."; exit 1; }
    DIR="$OUT/draftboard-engine-$(new_id)"
    mkdir -p "$DIR" && cp "$HERE/engine/index.html" "$HERE/engine/draftboard.js" "$HERE/engine/draftboard.css" "$DIR/" || { echo "error Copying the editor failed."; exit 1; }
    URL="-"
    [ -f "$RECORD" ] && URL="$(sed -n 's/.*"url"[^"]*"\([^"]*\)".*/\1/p' "$RECORD")"
    echo "files $DIR $(tr -d '[:space:]' < "$HERE/engine/VERSION") ${URL:--}"
    ;;
  record)
    [ -n "${2:-}" ] && [ -n "${3:-}" ] || { echo "error Give the url and version."; exit 1; }
    mkdir -p "$(dirname "$RECORD")" && printf '{"url": "%s", "version": "%s"}\n' "$2" "$3" > "$RECORD" && echo "recorded"
    ;;
  check)
    WANT="$(tr -d '[:space:]' < "$HERE/engine/VERSION")"
    HAVE=""
    [ -f "$RECORD" ] && grep -q '"url"[^"]*"[^"]' "$RECORD" && HAVE="$(sed -n 's/.*"version"[^"]*"\([^"]*\)".*/\1/p' "$RECORD")"
    [ -n "$HAVE" ] && [ "$(printf '%s\n%s\n' "$WANT" "$HAVE" | sort -V | tail -1)" = "$HAVE" ] && echo "current" || echo "needed"
    ;;
  hash)
    SUM="$( (sha256sum "$HERE/engine/draftboard.js" 2>/dev/null || shasum -a 256 "$HERE/engine/draftboard.js") | cut -c1-32)"
    [ -n "$SUM" ] || { echo "error Hashing the editor failed."; exit 1; }
    echo "hash $(tr -d '[:space:]' < "$HERE/engine/VERSION") $SUM"
    ;;
  *) echo "error Unknown mode."; exit 1 ;;
esac
